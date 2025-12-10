import { ROUNDS } from '@/shared/api';
import { mutate } from 'swr';
import type { Response } from './get-round';

type NewResponse = Response & { updated?: number };
export const changeStatus = async (id?: string) => {
  mutate<NewResponse>(
    `${ROUNDS}/${id}`,
    (prev) => {
      if (!prev) return;
      return {
        ...prev,
        updated: (prev?.updated ?? 0) + 1,
      };
    },
    { revalidate: true },
  );
};
