import { mutate } from 'swr';
import { fetcher, LOGOUT, Method, removeToken } from '@/shared/api';

export const logout = async () => {
  try {
    await fetcher({ url: LOGOUT, method: Method.Post });
    removeToken();
    mutate(() => true, undefined, { revalidate: false });
  } catch (e) {
    console.error(e);
  }
};
