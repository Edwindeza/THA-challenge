import { Job, JobType } from '../../domain/Job.js';
import { Stats } from '../../domain/Stats.js';

export const Thief: Job = {
  type: 'Thief' as JobType,

  getBaseStats(): Stats {
    return Stats.create(15, 4, 10, 4);
  },

  calculateAttackModifier(stats: Stats): number {
    return 0.25 * stats.strength + 1.0 * stats.dexterity + 0.25 * stats.intelligence;
  },

  calculateSpeedModifier(stats: Stats): number {
    return 0.8 * stats.dexterity;
  }
};

