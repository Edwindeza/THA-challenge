import { Character } from './Character.js';

export class Round {
  constructor(
    public readonly attacker: Character,
    public readonly defender: Character,
    public readonly damage: number,
    public readonly defenderHPAfter: number
  ) {
    if (damage < 0) {
      throw new Error('Damage cannot be negative');
    }
    if (defenderHPAfter < 0) {
      throw new Error('Defender HP after cannot be negative');
    }
  }
}

