import { Stats } from './Stats.js';

export type JobType = 'Warrior' | 'Thief' | 'Mage';

export interface Job {
  readonly type: JobType;
  getBaseStats(): Stats;
  calculateAttackModifier(stats: Stats): number;
  calculateSpeedModifier(stats: Stats): number;
}

