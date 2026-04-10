import http from 'http';
import https from 'https';
import type { InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import { buildResponse } from './response.js';

export function http1Request(config: InternalAxiosRequestConfig): Promise<AxiosResponse> {
  if (!config.url) throw new Error("Missing URL in Axios config");
  
  const fullUrl = config.baseURL
    ? new URL(config.url, config.baseURL)
    : new URL(config.url);

  const isHttps = fullUrl.protocol === 'https:';
  const lib = isHttps ? https : http;
  
  const headers: Record<string, string> = {};
  if (config.headers) {
  for (const [key, value] of Object.entries(config.headers)) {
    if (value !== undefined) {
      headers[key] = String(value);
    }
  }
}

  return new Promise((resolve, reject) => {
    const req = lib.request(
      {
        hostname: fullUrl.hostname,
        port: fullUrl.port || (isHttps ? 443 : 80),
        path: fullUrl.pathname + fullUrl.search,
        method: (config.method || 'GET').toUpperCase(),
        headers: headers,
      },
      (res) => {
        let data = '';
        res.on('data', (chunk: Buffer) => (data += chunk.toString()));
        res.on('end', () => resolve(buildResponse(data, res, config)));
      }
    );

    req.on('error', reject);
    req.end();
  });
}