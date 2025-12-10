import { useFormStatus } from 'react-dom';
import { useNavigate } from 'react-router';
import { Button, Field, Input, Label } from '@headlessui/react';
import { PageLayout } from '@/pages/page-layout';
import { login } from './api';

const Submit = () => {
  const { pending } = useFormStatus();
  return (
    <Button
      className="rounded-lg bg-blue-600 px-20 py-3 text-xl text-white cursor-pointer data-hover:bg-blue-500 w-fit disabled:bg-zinc-600 disabled:cursor-default"
      disabled={pending}
      type="submit"
    >
      Войти
    </Button>
  );
};

export const LoginPage = () => {
  const navigate = useNavigate();

  const handleLogin = async (formData: FormData) => {
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;
    await login({ username, password });
    navigate('/');
  };

  return (
    <PageLayout title="ВОЙТИ">
      <form className="p-10 flex flex-col gap-7" action={handleLogin}>
        <Field>
          <Label className="">Имя пользователя</Label>
          <Input
            className="w-full h-13 rounded-lg outline-none border-2 p-4 border-blue-950 mt-1"
            autoComplete="username"
            name="username"
            required
          />
        </Field>
        <Field>
          <Label className="">Пароль</Label>
          <Input
            className="w-full h-13 rounded-lg outline-none border-2 p-4 border-blue-950 mt-1"
            type="password"
            autoComplete="current-password"
            name="password"
            required
          />
        </Field>
        <Submit />
      </form>
    </PageLayout>
  );
};
