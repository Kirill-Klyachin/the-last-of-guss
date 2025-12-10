import { type PropsWithChildren } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '@headlessui/react';
import { logout } from './logout';

export const AuthedLayout = ({ children }: PropsWithChildren) => {
  const navigate = useNavigate();
  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="w-full h-full flex justify-between">
      {children}
      <Button
        className="h-fit rounded-lg bg-red-600 px-20 py-3 text-xl text-white cursor-pointer data-hover:bg-red-500 w-fit disabled:bg-zinc-600 disabled:cursor-default m-7"
        onClick={handleLogout}
      >
        Выйти
      </Button>
    </div>
  );
};
