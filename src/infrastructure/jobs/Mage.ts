import { Job, JobType } from '../../domain/Job.js';
import { Stats } from '../../domain/Stats.js';

export const Mage: Job = {
  type: 'Mage' as JobType,

  getBaseStats(): Stats {
    return Stats.create(12, 5, 6, 10);
  },

  calculateAttackModifier(stats: Stats): number {
    return 0.2 * stats.strength + 0.2 * stats.dexterity + 1.2 * stats.intelligence;
  },

  calculateSpeedModifier(stats: Stats): number {
    return 0.4 * stats.dexterity + 0.1 * stats.strength;
  }
};

