type EndGameBlockProps = {
  totalScore: number;
  winnerName: string;
  winnerScore: number;
  myScore: number;
};

export const EndGameBlock = ({ totalScore, winnerName, winnerScore, myScore }: EndGameBlockProps) => {
  return (
    <>
      <div className="flex justify-between">
        <div>Всего</div>
        <div>{totalScore}</div>
      </div>
      <div className="flex justify-between">
        <div>Победитель - {winnerName}</div>
        <div>{winnerScore}</div>
      </div>
      <div className="flex justify-between">
        <div>Мои очки</div>
        <div>{myScore}</div>
      </div>
    </>
  );
};
