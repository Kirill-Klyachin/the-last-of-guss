import { fetcher, Method, ROUNDS } from '@/shared/api';

type Response = {
  taps: number;
  score: number;
};

export const setTab = async (id?: string) => {
  const res = await fetcher<Response>({
    url: `${ROUNDS}/${id}/tap`,
    method: Method.Post,
  });
  return res;
};
