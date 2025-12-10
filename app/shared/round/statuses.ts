export enum RoundStatus {
  InProgress = 'in-progress',
  Cooldown = 'cooldown',
  Finished = 'finished',
}

export const ROUND_NAME: Record<RoundStatus, string> = {
  [RoundStatus.InProgress]: 'Игра идет!',
  [RoundStatus.Cooldown]: 'Скоро начнется',
  [RoundStatus.Finished]: 'Раунд завершен',
};
