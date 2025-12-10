import { ROUNDS } from '@/shared/api';
import useSWR, { type SWRConfiguration } from 'swr';

export type Response = {
  round: {
    id: string;
    startTime: string;
    endTime: string;
    totalScore: number;
    createdAt: string;
  };
  topStats: {
    taps: number;
    score: number;
    user: {
      username: string;
    };
  }[];
  myStats: {
    taps: number;
    score: number;
  };
};

export const useGetRound = (id?: string, options?: SWRConfiguration<Response>) =>
  useSWR<Response>(id ? `${ROUNDS}/${id}` : null, options);
