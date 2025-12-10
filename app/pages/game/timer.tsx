import { useEffect, useState } from 'react';

const formatTimeRemaining = (from: string, to: string): string => {
  const diff = Math.max(0, new Date(to).getTime() - new Date(from).getTime());
  const totalSeconds = Math.floor(diff / 1000);
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');

  return `${minutes}:${seconds}`;
};

const minusOneSecond = (time: string) => {
  let [mm, ss] = time.split(':').map(Number);
  if (mm === 0 && ss === 0) return '00:00';
  if (ss === 0) {
    mm -= 1;
    ss = 59;
  } else {
    ss -= 1;
  }

  return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
};

const ZERO_TIME = '00:00';

type TimerProps = {
  from: string;
  to: string;
  callback?: () => void;
};
export const Timer = ({ from, to, callback }: TimerProps) => {
  const [time, setTime] = useState('');

  useEffect(() => {
    if (!from || !to) return;
    const time = formatTimeRemaining(from, to);
    setTime(time);
  }, [from, to]);

  useEffect(() => {
    if (!time) return;
    const timeoutId = setTimeout(() => {
      const newTime = minusOneSecond(time);
      setTime(newTime);
      if (newTime === ZERO_TIME) {
        clearTimeout(timeoutId);
      }
    }, 1000);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [time]);

  useEffect(() => {
    if (time === ZERO_TIME) callback?.();
  }, [time]);

  return <span className="font-mono">{time}</span>;
};
