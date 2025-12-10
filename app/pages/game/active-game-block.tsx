import { useParams } from 'react-router';
import { Timer } from './timer';
import { useRef } from 'react';
import { changeStatus } from './api/change-status';

type ActiveGameBlockProps = { score: number; endTime: string };
export const ActiveGameBlock = ({ score, endTime }: ActiveGameBlockProps) => {
  const { id } = useParams();
  const nowTime = useRef(new Date().toString());

  return (
    <>
      <div>Раунд активен!</div>
      <div>
        До конца осталось: <Timer from={nowTime.current} to={endTime} callback={() => changeStatus(id)} />
      </div>
      <div>
        Мои очки - <span className="font-mono">{score}</span>
      </div>
    </>
  );
};
