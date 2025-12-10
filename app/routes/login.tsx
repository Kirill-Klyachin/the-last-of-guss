import { useNavigate } from 'react-router';
import { useEffect } from 'react';
import { LoginPage } from '@/pages/login';
import { getMe } from '@/shared/user';

export default function Login() {
  const navigate = useNavigate();
  const { data, isLoading } = getMe();

  useEffect(() => {
    if (data && !isLoading) navigate('/');
  }, [data, isLoading]);

  return isLoading ? null : <LoginPage />;
}
