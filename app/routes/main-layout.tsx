import { Outlet } from 'react-router';
import { SWRConfig } from 'swr';
import { fetcher } from '@/shared/api';

export default function MainLayout() {
  return (
    <SWRConfig
      value={{
        revalidateOnFocus: false,
        refreshInterval: 0,
        shouldRetryOnError: false,
        //errorRetryCount: 3,
        fetcher: (url: string) => fetcher({ url }),
      }}
    >
      <Outlet />
    </SWRConfig>
  );
}
