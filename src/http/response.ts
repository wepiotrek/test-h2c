import type { InternalAxiosRequestConfig, AxiosResponse, AxiosRequestHeaders } from 'axios';

export function buildResponse(
  data: string,
  res: any,
  config: InternalAxiosRequestConfig,
  h2stream: any = null
): AxiosResponse {
  let parsed: unknown;
  try { parsed = JSON.parse(data); } catch { parsed = data; }

  const headers: AxiosRequestHeaders = (res.headers ?? {}) as AxiosRequestHeaders;

  return {
    data: parsed,
    status: res.statusCode ?? res.status ?? 0,
    statusText: '',
    headers,
    config,
    request: h2stream ? { res: { stream: h2stream } } : res
  };
}