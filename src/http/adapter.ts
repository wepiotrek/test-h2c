import http2 from 'http2-wrapper';
import type { InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import { buildResponse } from './response.js';
import { h2cRequest } from './h2c.js';
import { http1Request } from './http1.js';

export async function autoAdapter(
  config: InternalAxiosRequestConfig
): Promise<AxiosResponse> {
    if (!config.url) {
        throw new Error("Missing URL in Axios config");
    }

    const url = config.baseURL
    ? new URL(config.url, config.baseURL)
    : new URL(config.url);


  if (url.protocol === 'https:') {
    return new Promise(async (resolve, reject) => {
      try {
        const req = await http2.auto({
          hostname: url.hostname,
          port: url.port,
          path: url.pathname + url.search,
          method: (config.method || 'GET').toUpperCase(),
          rejectUnauthorized: false
        });

        let data = '';
        req.on('data', (chunk: Buffer) => (data += chunk.toString()));
        req.on('end', () => {
          resolve(buildResponse(data, req, config));
        });

        req.on('error', reject);
      } catch (err) {
        reject(err);
      }
    });
  }

  try {
    return await h2cRequest(config);
  } catch {
    console.warn('H2C request failed, falling back to HTTP/1.1');
    return http1Request(config);
  }
}