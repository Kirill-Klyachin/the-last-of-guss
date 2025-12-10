import { useRef } from 'react';
import { Timer } from './timer';
import { useParams } from 'react-router';
import { changeStatus } from './api/change-status';

type CooldownGameBlockProps = { startTime: string };
export const CooldownGameBlock = ({ startTime }: CooldownGameBlockProps) => {
  const { id } = useParams();
  const nowTime = useRef(new Date().toString());

  return (
    <>
      <div>Cooldown</div>
      <div>
        До начала раунда: <Timer from={nowTime.current} to={startTime} callback={() => changeStatus(id)} />
      </div>
    </>
  );
};
