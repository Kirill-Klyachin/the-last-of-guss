import { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router';
import { AuthedLayout as Layout } from '@/pages/authed-layout';
import { getMe } from '@/shared/user';

export default function AuthedLayout() {
  const navigate = useNavigate();
  const { data, isLoading } = getMe();

  useEffect(() => {
    // TODO: вынести в обработку ошибки в конфиге SWR, обрабатывать 401
    if (!data && !isLoading) navigate('/login');
  }, [data, isLoading]);

  if (isLoading || !data) return null;

  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}
