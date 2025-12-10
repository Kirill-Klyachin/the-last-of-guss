import { Suspense, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '@headlessui/react';
import { PageLayout } from '@/pages/page-layout';
import { getMe } from '@/shared/user';
import { RoundCard } from './round-card';
import { useCreateRound, useInfinityGetRoundsList } from './api';
import { useCheckIntersection } from './use-check-intersection';

const HomePageContent = () => {
  const navigate = useNavigate();
  const { data } = getMe({ suspense: true });
  const { data: roundsListData, setSize } = useInfinityGetRoundsList();
  const { trigger, isMutating } = useCreateRound();

  const lastItemRef = useRef<HTMLAnchorElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isVisible = useCheckIntersection(lastItemRef, {
    root: containerRef.current,
  });

  useEffect(() => {
    if (!isVisible) return;
    setSize((state) => ++state);
  }, [isVisible]);

  const roundsList = useMemo(() => {
    if (!roundsListData) return [];
    return roundsListData.flatMap((page) => page.data);
  }, [roundsListData]);

  const createRound = async () => {
    try {
      const res = await trigger();
      navigate(`${res.id}`);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <PageLayout title="Список РАУНДОВ" subTitle={data!.username}>
      <div className="grow flex flex-col min-h-0">
        {data?.role === 'ADMIN' && (
          <div className="p-7 pb-0">
            <Button
              className="rounded-lg bg-blue-600 px-10 py-2 text-xl text-white cursor-pointer data-hover:bg-blue-500 w-fit disabled:bg-zinc-600 disabled:cursor-default"
              disabled={isMutating}
              onClick={createRound}
            >
              Создать раунд
            </Button>
          </div>
        )}
        <div className="px-7 mt-7 grow overflow-auto" ref={containerRef}>
          <div className="flex flex-col gap-4 mb-7">
            {roundsList?.map(({ id, startTime, endTime }, index) => (
              <RoundCard
                key={id}
                ref={index === roundsList.length - 1 ? lastItemRef : undefined}
                id={id}
                startTime={startTime}
                endTime={endTime}
              />
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export const HomePage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomePageContent />
    </Suspense>
  );
};
