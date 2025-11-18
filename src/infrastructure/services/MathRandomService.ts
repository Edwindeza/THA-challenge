import { RandomService } from './RandomService.js';

export class MathRandomService implements RandomService {
  randomInt(min: number, max: number): number {
    if (min > max) {
      throw new Error('Min cannot be greater than max');
    }
    if (min < 0 || max < 0) {
      throw new Error('Min and max must be non-negative');
    }
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
}

