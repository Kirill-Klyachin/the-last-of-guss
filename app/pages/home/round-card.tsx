import { getRoundStatus, ROUND_NAME } from '@/shared/round';
import type { RefObject } from 'react';
import { Link } from 'react-router';

const formatDate = (date: string) => {
  const d = new Date(date);

  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();

  const hh = String(d.getHours()).padStart(2, '0');
  const min = String(d.getMinutes()).padStart(2, '0');
  const ss = String(d.getSeconds()).padStart(2, '0');

  return `${dd}.${mm}.${yyyy}, ${hh}:${min}:${ss}`;
};

type RoundCardProps = {
  id: string;
  startTime: string;
  endTime: string;
  ref?: RefObject<HTMLAnchorElement | null>;
};
export const RoundCard = ({ id, startTime, endTime, ref }: RoundCardProps) => {
  return (
    <Link className="w-full p-6 border-blue-600 border rounded-2xl" to={`/${id}`} ref={ref}>
      <div className="flex items-center text-l">
        <div className="w-2.5 h-2.5 bg-blue-600 rounded-full mr-2"></div>
        <div>Round ID: {id}</div>
      </div>
      <div className="text-l mt-4">Start: {formatDate(startTime)}</div>
      <div className="text-l mt-1">End: {formatDate(endTime)}</div>
      <div className="w-full h-px bg-blue-600 mt-8"></div>
      <div className="text-l mt-3">Статус: {ROUND_NAME[getRoundStatus(startTime, endTime)]}</div>
    </Link>
  );
};
