import { Suspense, useMemo, useState } from 'react';
import { useParams } from 'react-router';
import { PageLayout } from '@/pages/page-layout';
import { getMe } from '@/shared/user';
import { getRoundStatus, ROUND_NAME, RoundStatus } from '@/shared/round';
import { ActiveGameBlock } from './active-game-block';
import { CooldownGameBlock } from './cooldown-game-block';
import { EndGameBlock } from './end-game-block';
import { setTab, useGetRound } from './api';

export const GamePageContent = () => {
  const { id } = useParams();
  const { data: roundData } = useGetRound(id, { suspense: true });
  const { round, myStats, topStats } = roundData!;
  const { data } = getMe({ suspense: true });
  const [clicked, setClicked] = useState(false);
  const [score, setScore] = useState(myStats.score);

  const handleMouseDown = () => {
    setClicked(true);
  };
  const handleMouseUp = () => {
    setClicked(false);
  };
  const handleClick = async () => {
    try {
      setScore((score) => (score += 1));
      const res = await setTab(id);
      setScore((score) => {
        if (score < res.score) return res.score;
        return score;
      });
    } catch (e) {
      console.error(e);
    }
  };

  const roundStatus = useMemo(() => getRoundStatus(round.startTime, round.endTime), [round]);

  return (
    <PageLayout title={ROUND_NAME[roundStatus]} subTitle={data!.username}>
      <div className="grow flex flex-col p-7">
        <div className="grow flex justify-center items-center">
          <button
            className="text-[200px] cursor-pointer select-none active:scale-120 disabled:active:scale-100 transition-transform ease-in-out disabled:cursor-default"
            disabled={roundStatus !== RoundStatus.InProgress}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onClick={handleClick}
          >
            {clicked ? '😃' : '😶'}
          </button>
        </div>
        <div className="h-[180px] border-t border-blue-600 text-2xl flex flex-col gap-2 pt-9 pr-30">
          {roundStatus === RoundStatus.Cooldown && <CooldownGameBlock startTime={round.startTime} />}
          {roundStatus === RoundStatus.InProgress && <ActiveGameBlock score={score} endTime={round.endTime} />}
          {roundStatus === RoundStatus.Finished && (
            <EndGameBlock
              totalScore={round.totalScore}
              winnerName={topStats[0]?.user.username ?? ''}
              winnerScore={topStats[0]?.score ?? 0}
              myScore={myStats.score}
            />
          )}
        </div>
      </div>
    </PageLayout>
  );
};

export const GamePage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <GamePageContent />
    </Suspense>
  );
};
