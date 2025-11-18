import { Character } from './Character.js';
import { Round } from './Round.js';

export class BattleResult {
  constructor(
    public readonly winner: Character,
    public readonly loser: Character,
    public readonly rounds: readonly Round[],
    public readonly log: readonly string[]
  ) {
    if (!winner || !loser) {
      throw new Error('Winner and loser must be provided');
    }
    if (winner.id === loser.id) {
      throw new Error('Winner and loser must be different characters');
    }
  }
}

