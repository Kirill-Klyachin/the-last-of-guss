import { type PropsWithChildren } from 'react';
import { getMe } from '@/shared/user';

type PageLayoutProps = PropsWithChildren & { title: string; subTitle?: string };
export const PageLayout = ({ children, title, subTitle }: PageLayoutProps) => {
  return (
    <div className="bg-blue-100 w-[700px] h-full rounded-r-2xl overflow-hidden flex flex-col">
      <div className="bg-blue-200 w-full h-[100px] flex items-center px-7 shrink-0">
        <div className="w-full flex items-end justify-between">
          <div className="text-4xl">{title}</div>
          <div className="text-xl">{subTitle}</div>
        </div>
      </div>
      {children}
    </div>
  );
};
