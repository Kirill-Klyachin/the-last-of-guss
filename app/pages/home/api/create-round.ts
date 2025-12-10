import useSWRMutation from 'swr/mutation';
import { fetcher, Method, ROUNDS } from '@/shared/api';
import { mutate } from 'swr';

type Response = {
  id: string;
  totalScore: number;
  startTime: string;
  endTime: string;
  createdAt: string;
};

const createRound = async (url: string) => fetcher<Response>({ url, method: Method.Post });

export const useCreateRound = () =>
  useSWRMutation(ROUNDS, createRound, {
    onSuccess: () => mutate((key) => typeof key === 'string' && key.startsWith(ROUNDS)),
  });
