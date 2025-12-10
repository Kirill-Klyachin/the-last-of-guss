import { Method } from './constants';
import { getToken } from './token';

type FetcherParams = {
  url: string;
  method?: Method;
  body?: unknown;
};

export const fetcher = async <T>({ url, method = Method.Get, body }: FetcherParams): Promise<T> => {
  try {
    const token = getToken();
    const options: RequestInit = {
      method,
      headers: {
        Authorization: token ? `Bearer ${token}` : '',
      },
    };

    if (body) {
      options.body = JSON.stringify(body);
      options.headers = {
        ...options.headers,
        accept: 'application/json',
        'Content-Type': 'application/json',
      };
    }

    const response = await fetch(`${import.meta.env.VITE_API}${url}`, options);
    const data = ((await response.json()) ?? {}) as T;

    if (!response.ok) {
      const error = { ...data, status: response.status };
      console.error(error);
      throw error;
    }

    return data;
  } catch (error: unknown) {
    console.error(error);

    throw error;
  }
};
