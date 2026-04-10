import type { AxiosRequestConfig, AxiosResponse } from 'axios';

export type Adapter = (
  config: AxiosRequestConfig
) => Promise<AxiosResponse>;