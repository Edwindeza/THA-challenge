import { BattleResult } from '../domain/BattleResult.js';
import { BattleEngine } from '../domain/BattleEngine.js';
import { CharacterRepository } from '../infrastructure/repository/CharacterRepository.js';
import { RandomService } from '../infrastructure/services/RandomService.js';

export class BattlePreconditionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'BattlePreconditionError';
  }
}

export class BattleService {
  constructor(
    private characterRepository: CharacterRepository,
    private randomService: RandomService
  ) {}

  startBattle(characterId1: string, characterId2: string): BattleResult {
    const char1 = this.characterRepository.findById(characterId1);
    const char2 = this.characterRepository.findById(characterId2);

    if (!char1) {
      throw new BattlePreconditionError(
        `Character with id ${characterId1} not found`
      );
    }

    if (!char2) {
      throw new BattlePreconditionError(
        `Character with id ${characterId2} not found`
      );
    }

    if (char1.id === char2.id) {
      throw new BattlePreconditionError(
        'Cannot start battle: both characters are the same'
      );
    }

    if (!char1.isAlive()) {
      throw new BattlePreconditionError(
        `Character ${char1.name} is dead and cannot participate in battle`
      );
    }

    if (!char2.isAlive()) {
      throw new BattlePreconditionError(
        `Character ${char2.name} is dead and cannot participate in battle`
      );
    }

    const battleResult = BattleEngine.startBattle(
      char1,
      char2,
      this.randomService
    );

    this.characterRepository.update(battleResult.winner);
    this.characterRepository.update(battleResult.loser);

    return battleResult;
  }
}

