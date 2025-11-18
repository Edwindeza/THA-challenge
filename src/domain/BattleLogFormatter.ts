import { Character } from './Character.js';

export class BattleLogFormatter {
  static formatBattleStart(character1: Character, character2: Character): string {
    return `Battle between ${character1.name} (${character1.getJobType()}) - ${character1.currentHP} HP and ${character2.name} (${character2.getJobType()}) - ${character2.currentHP} HP begins!`;
  }

  static formatTurnOrder(
    attacker: Character,
    defender: Character,
    attackerSpeed: number,
    defenderSpeed: number
  ): string {
    return `${attacker.name} ${attackerSpeed} speed was faster than ${defender.name} ${defenderSpeed} speed and will begin this round.`;
  }

  static formatAttack(
    attacker: Character,
    defender: Character,
    damage: number,
    defenderHPAfter: number
  ): string {
    return `${attacker.name} attacks ${defender.name} for ${damage}, ${defender.name} has ${defenderHPAfter} HP remaining.`;
  }

  static formatBattleEnd(winner: Character): string {
    return `${winner.name} wins the battle! ${winner.name} still has ${winner.currentHP} HP remaining!`;
  }
}

