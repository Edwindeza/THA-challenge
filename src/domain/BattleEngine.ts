import { Character } from './Character.js';
import { BattleResult } from './BattleResult.js';
import { Round } from './Round.js';
import { BattleLogFormatter } from './BattleLogFormatter.js';
import { RandomService } from '../infrastructure/services/RandomService.js';

interface TurnOrder {
  attacker: Character;
  defender: Character;
  attackerSpeed: number;
  defenderSpeed: number;
}

export class BattleEngine {
  static startBattle(
    character1: Character,
    character2: Character,
    randomService: RandomService
  ): BattleResult {
    const log: string[] = [];
    const rounds: Round[] = [];

    log.push(BattleLogFormatter.formatBattleStart(character1, character2));

    let char1 = character1;
    let char2 = character2;

    while (char1.isAlive() && char2.isAlive()) {
      const turnOrder = BattleEngine.determineTurnOrder(
        char1,
        char2,
        randomService
      );

      log.push(
        BattleLogFormatter.formatTurnOrder(
          turnOrder.attacker,
          turnOrder.defender,
          turnOrder.attackerSpeed,
          turnOrder.defenderSpeed
        )
      );

      const attackResult = BattleEngine.executeTurn(
        turnOrder.attacker,
        turnOrder.defender,
        randomService
      );

      log.push(
        BattleLogFormatter.formatAttack(
          attackResult.attacker,
          attackResult.defender,
          attackResult.damage,
          attackResult.defender.currentHP
        )
      );

      rounds.push(
        new Round(
          attackResult.attacker,
          attackResult.defender,
          attackResult.damage,
          attackResult.defender.currentHP
        )
      );

      if (turnOrder.attacker.id === char1.id) {
        char2 = attackResult.defender;
        if (!char2.isAlive()) {
          break;
        }
      } else {
        char1 = attackResult.defender;
        if (!char1.isAlive()) {
          break;
        }
      }

      if (char1.isAlive() && char2.isAlive()) {
        const counterAttackResult = BattleEngine.executeTurn(
          attackResult.defender,
          attackResult.attacker,
          randomService
        );

        log.push(
          BattleLogFormatter.formatAttack(
            counterAttackResult.attacker,
            counterAttackResult.defender,
            counterAttackResult.damage,
            counterAttackResult.defender.currentHP
          )
        );

        rounds.push(
          new Round(
            counterAttackResult.attacker,
            counterAttackResult.defender,
            counterAttackResult.damage,
            counterAttackResult.defender.currentHP
          )
        );

        if (counterAttackResult.defender.id === char1.id) {
          char1 = counterAttackResult.defender;
        } else if (counterAttackResult.defender.id === char2.id) {
          char2 = counterAttackResult.defender;
        }
      }
    }

    const winner = char1.isAlive() ? char1 : char2;
    const loser = char1.isAlive() ? char2 : char1;

    log.push(BattleLogFormatter.formatBattleEnd(winner));

    return new BattleResult(winner, loser, rounds, log);
  }

  static determineTurnOrder(
    character1: Character,
    character2: Character,
    randomService: RandomService
  ): TurnOrder {
    const maxIterations = 100;
    let iterations = 0;

    while (iterations < maxIterations) {
      const speed1 = randomService.randomInt(0, character1.speedModifier);
      const speed2 = randomService.randomInt(0, character2.speedModifier);

      if (speed1 > speed2) {
        return {
          attacker: character1,
          defender: character2,
          attackerSpeed: speed1,
          defenderSpeed: speed2
        };
      } else if (speed2 > speed1) {
        return {
          attacker: character2,
          defender: character1,
          attackerSpeed: speed2,
          defenderSpeed: speed1
        };
      }

      iterations++;
    }

    throw new Error(
      'Unable to determine turn order after maximum iterations (tie-breaking failed)'
    );
  }

  static executeTurn(
    attacker: Character,
    defender: Character,
    randomService: RandomService
  ): { attacker: Character; defender: Character; damage: number } {
    const damage = randomService.randomInt(0, attacker.attackModifier);
    const defenderAfterDamage = defender.takeDamage(damage);

    return {
      attacker,
      defender: defenderAfterDamage,
      damage
    };
  }
}

