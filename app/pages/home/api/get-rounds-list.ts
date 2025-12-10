import { fetcher, getQueryString, Method, ROUNDS } from '@/shared/api';
import useSWR from 'swr';
import useSWRInfinite from 'swr/infinite';

type Params = {
  cursor?: string;
  limit?: number;
  status?: 'active' | 'cooldown' | 'finished';
};

type Response = {
  data: {
    id: string;
    startTime: string;
    endTime: string;
    totalScore: number;
    createdAt: string;
  }[];
  pagination: {
    limit: number;
    nextCursor: string;
    hasMore: boolean;
  };
};

export const useGetRoundsList = (params?: Params) => useSWR<Response>(`${ROUNDS}?${getQueryString(params)}`);

export const useInfinityGetRoundsList = (params?: Omit<Params, 'cursor'>) =>
  useSWRInfinite(
    (_, previousPageData: Response | undefined) => {
      if (previousPageData && (!previousPageData.data.length || !previousPageData.pagination.hasMore)) {
        return null;
      }

      return `${ROUNDS}?${getQueryString({ ...params, cursor: previousPageData?.pagination?.nextCursor })}`;
    },
    (url: string) => fetcher<Response>({ url }),
  );
