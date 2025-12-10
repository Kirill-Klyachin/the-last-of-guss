import { mutate } from 'swr';
import { fetcher, LOGIN, ME, Method } from '@/shared/api';
import type { UserRole } from '@/shared/user';
import { setToken } from '@/shared/api/token';

type Body = {
  username: string;
  password: string;
};
type Response = {
  username: string;
  role: UserRole;
  token: string;
};

export const login = async (body: Body) => {
  const res = await fetcher<Response>({
    url: LOGIN,
    method: Method.Post,
    body,
  });
  setToken(res.token);
  await mutate((key) => typeof key === 'string' && key.startsWith(ME));
  return res;
};
