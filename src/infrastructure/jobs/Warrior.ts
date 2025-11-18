import { Job, JobType } from '../../domain/Job.js';
import { Stats } from '../../domain/Stats.js';

export const Warrior: Job = {
  type: 'Warrior' as JobType,

  getBaseStats(): Stats {
    return Stats.create(20, 10, 5, 5);
  },

  calculateAttackModifier(stats: Stats): number {
    return 0.8 * stats.strength + 0.2 * stats.dexterity;
  },

  calculateSpeedModifier(stats: Stats): number {
    return 0.6 * stats.dexterity + 0.2 * stats.intelligence;
  }
};

