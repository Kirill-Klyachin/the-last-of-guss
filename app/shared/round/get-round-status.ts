import { RoundStatus } from './statuses';

export const getRoundStatus = (startISO: string, endISO: string): RoundStatus => {
  const now = new Date();
  const start = new Date(startISO);
  const end = new Date(endISO);

  if (now < start) return RoundStatus.Cooldown;
  if (now >= start && now <= end) return RoundStatus.InProgress;
  return RoundStatus.Finished;
};
