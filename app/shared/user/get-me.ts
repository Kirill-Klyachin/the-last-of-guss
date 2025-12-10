import useSWR, { type SWRConfiguration } from 'swr';
import { ME } from '@/shared/api';

export type UserRole = 'SURVIVOR' | 'NIKITA' | 'ADMIN';

type Response = {
  username: string;
  role: UserRole;
};

export const getMe = (options?: SWRConfiguration<Response>) => useSWR<Response>(ME, options);
