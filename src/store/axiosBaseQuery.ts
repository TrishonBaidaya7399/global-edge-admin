import instance from '@/axios/axios';
import { BaseQueryFn } from '@reduxjs/toolkit/query';
import axios, { AxiosError, AxiosRequestConfig } from 'axios';

export const axiosBaseQuery =
  (
    { baseUrl }: { baseUrl: string } = { baseUrl: '' },
  ): BaseQueryFn<
    {
      url: string;
      method?: AxiosRequestConfig['method'];
      data?: AxiosRequestConfig['data'];
      params?: AxiosRequestConfig['params'];
      headers?: AxiosRequestConfig['headers'];
      contentType?: string;
    },
    unknown,
    unknown
  > =>
  async ({ url, method, data, params, headers, contentType }) => {
    try {
      const requestHeaders: AxiosRequestConfig['headers'] = { ...headers };

      // Only set Content-Type if explicitly provided AND data is not FormData
      if (contentType && !(data instanceof FormData)) {
        requestHeaders['Content-Type'] = contentType;
      } else if (!(data instanceof FormData)) {
        requestHeaders['Content-Type'] = 'application/json';
      }

      const result = await instance({
        url: baseUrl + url,
        method,
        data,
        params,
        headers: {
          ...headers,
          'Content-Type': contentType || 'application/json',
        },
      });
      return { data: result.data };
    } catch (axiosError) {
      const err = axiosError as AxiosError;
      return {
        error: {
          status: err.response?.status,
          data: err.response?.data || err.message,
        },
      };
    }
  };
