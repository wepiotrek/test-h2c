import http2 from 'http2-wrapper';
import type { InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import { buildResponse } from './response.js';

export async function h2cRequest(
  config: InternalAxiosRequestConfig
): Promise<AxiosResponse> {
  if (!config.url) throw new Error("Missing URL in Axios config");
  
  const fullUrl = config.baseURL
    ? new URL(config.url, config.baseURL)
    : new URL(config.url);
  const client = http2.connect(fullUrl.origin);

  return new Promise((resolve, reject) => {
    const req = client.request({
      ':method': (config.method || 'GET').toUpperCase(),
      ':path': fullUrl.pathname + fullUrl.search
    });

    let data = '';
    let headers: Record<string, any> = {};

    req.on('response', (h: Record<string, any>) => (headers = h));
    req.on('data', (chunk: Buffer) => (data += chunk.toString()));

    req.on('end', () => {
      client.close();

      resolve(
        buildResponse(
          data,
          { headers, statusCode: headers[':status'] },
          config,
          req
        )
      );
    });

    req.on('error', (err: Error) => {
      client.close();
      reject(err);
    });

    req.end();
  });
}