import { describe, it, expect } from 'vitest';
import { BattleEngine } from '../src/domain/BattleEngine.js';
import { CharacterBuilder } from './utils/characterBuilder.js';
import { createMockRandomService } from './utils/mockRandomService.js';
import { BattleLogFormatter } from '../src/domain/BattleLogFormatter.js';

describe('F4 - Battle System', () => {
  describe('Turn Order Determination', () => {
    it('should determine attacker based on higher speed', () => {
      const char1 = CharacterBuilder.warrior('Warrior');
      const char2 = CharacterBuilder.thief('Thief');
      const randomService = createMockRandomService(2, 5);
      const turnOrder = BattleEngine.determineTurnOrder(
        char1,
        char2,
        randomService
      );

      expect(turnOrder.attacker.id).toBe(char2.id);
      expect(turnOrder.defender.id).toBe(char1.id);
      expect(turnOrder.attackerSpeed).toBe(5);
      expect(turnOrder.defenderSpeed).toBe(2);
    });

    it('should handle tie-breaking when speeds are equal', () => {
      const char1 = CharacterBuilder.warrior('WarriorA');
      const char2 = CharacterBuilder.warrior('WarriorB');

      const randomService = createMockRandomService(3, 3, 4, 2);
      const turnOrder = BattleEngine.determineTurnOrder(
        char1,
        char2,
        randomService
      );

      expect(turnOrder.attacker.id).toBe(char1.id);
      expect(turnOrder.attackerSpeed).toBe(4);
      expect(turnOrder.defenderSpeed).toBe(2);
    });

    it('should determine attacker when first character has higher speed', () => {
      const char1 = CharacterBuilder.thief('Thief');
      const char2 = CharacterBuilder.warrior('Warrior');
      const randomService = createMockRandomService(7, 2);
      const turnOrder = BattleEngine.determineTurnOrder(
        char1,
        char2,
        randomService
      );

      expect(turnOrder.attacker.id).toBe(char1.id);
      expect(turnOrder.defender.id).toBe(char2.id);
    });
  });

  describe('Damage Calculation', () => {
    it('should calculate damage within attack modifier range', () => {
      const attacker = CharacterBuilder.warrior('Warrior');
      const defender = CharacterBuilder.thief('Thief');
      const randomService = createMockRandomService(5);
      const result = BattleEngine.executeTurn(
        attacker,
        defender,
        randomService
      );

      expect(result.damage).toBe(5);
      expect(result.defender.currentHP).toBe(10);
      expect(result.attacker.id).toBe(attacker.id);
    });

    it('should allow damage of 0', () => {
      const attacker = CharacterBuilder.warrior('Warrior');
      const defender = CharacterBuilder.thief('Thief');

      const randomService = createMockRandomService(0);
      const result = BattleEngine.executeTurn(
        attacker,
        defender,
        randomService
      );

      expect(result.damage).toBe(0);
      expect(result.defender.currentHP).toBe(defender.currentHP);
    });

    it('should allow maximum damage (attackModifier)', () => {
      const attacker = CharacterBuilder.warrior('Warrior');
      const defender = CharacterBuilder.thief('Thief');
      const randomService = createMockRandomService(9);
      const result = BattleEngine.executeTurn(
        attacker,
        defender,
        randomService
      );

      expect(result.damage).toBe(9);
      expect(result.defender.currentHP).toBe(6);
    });
  });

  describe('HP Boundaries', () => {
    it('should not allow HP to go below 0', () => {
      const attacker = CharacterBuilder.warrior('Warrior');
      const defender = CharacterBuilder.thief('Thief').takeDamage(14);
      const randomService = createMockRandomService(9);
      const result = BattleEngine.executeTurn(
        attacker,
        defender,
        randomService
      );

      expect(result.defender.currentHP).toBe(0);
      expect(result.defender.isDead()).toBe(true);
      expect(result.defender.isAlive()).toBe(false);
    });

    it('should handle exact kill (damage equals remaining HP)', () => {
      const attacker = CharacterBuilder.warrior('Warrior');
      const defender = CharacterBuilder.thief('Thief').takeDamage(10);
      const randomService = createMockRandomService(5);
      const result = BattleEngine.executeTurn(
        attacker,
        defender,
        randomService
      );

      expect(result.defender.currentHP).toBe(0);
      expect(result.defender.isDead()).toBe(true);
    });
  });

  describe('Battle End Logic', () => {
    it('should end battle when one character dies', () => {
      const char1 = CharacterBuilder.warrior('Warrior');
      const char2 = CharacterBuilder.thief('Thief').takeDamage(6);

      const randomService = createMockRandomService(4, 2, 9);

      const battleResult = BattleEngine.startBattle(char1, char2, randomService);

      expect(battleResult.winner.id).toBe(char1.id);
      expect(battleResult.loser.id).toBe(char2.id);
      expect(battleResult.loser.currentHP).toBe(0);
      expect(battleResult.loser.isDead()).toBe(true);
      expect(battleResult.winner.isAlive()).toBe(true);
    });

    it('should end battle after multiple rounds', () => {
      const char1 = CharacterBuilder.warrior('Warrior');
      const char2 = CharacterBuilder.thief('Thief');

      const randomService = createMockRandomService(2, 7, 9, 8, 1, 6, 7, 7);

      const battleResult = BattleEngine.startBattle(char1, char2, randomService);

      expect(battleResult.winner.id).toBe(char1.id);
      expect(battleResult.loser.id).toBe(char2.id);
      expect(battleResult.winner.currentHP).toBe(4);
      expect(battleResult.loser.currentHP).toBe(0);
    });

    it('should have correct number of rounds', () => {
      const char1 = CharacterBuilder.warrior('WarriorA');
      const char2 = CharacterBuilder.thief('ThiefB').takeDamage(6);

      const randomService = createMockRandomService(4, 2, 9);

      const battleResult = BattleEngine.startBattle(char1, char2, randomService);
      expect(battleResult.rounds.length).toBe(1);
      expect(battleResult.winner.id).toBe(char1.id);
      expect(battleResult.loser.id).toBe(char2.id);
    });
  });

  describe('Battle Log Format', () => {
    it('should format battle start correctly', () => {
      const char1 = CharacterBuilder.warrior('Aragorn');
      const char2 = CharacterBuilder.thief('Legolas');

      const log = BattleLogFormatter.formatBattleStart(char1, char2);

      expect(log).toBe(
        'Battle between Aragorn (Warrior) - 20 HP and Legolas (Thief) - 15 HP begins!'
      );
    });

    it('should format turn order correctly', () => {
      const attacker = CharacterBuilder.warrior('Aragorn');
      const defender = CharacterBuilder.thief('Legolas');

      const log = BattleLogFormatter.formatTurnOrder(
        attacker,
        defender,
        5,
        3
      );

      expect(log).toBe(
        'Aragorn 5 speed was faster than Legolas 3 speed and will begin this round.'
      );
    });

    it('should format attack correctly', () => {
      const attacker = CharacterBuilder.warrior('Aragorn');
      const defender = CharacterBuilder.thief('Legolas').takeDamage(5);

      const log = BattleLogFormatter.formatAttack(
        attacker,
        defender,
        5,
        defender.currentHP
      );

      expect(log).toBe(
        'Aragorn attacks Legolas for 5, Legolas has 10 HP remaining.'
      );
    });

    it('should format battle end correctly', () => {
      const winner = CharacterBuilder.warrior('Aragorn').takeDamage(5);

      const log = BattleLogFormatter.formatBattleEnd(winner);

      expect(log).toBe(
        'Aragorn wins the battle! Aragorn still has 15 HP remaining!'
      );
    });

    it('should generate complete battle log with correct format', () => {
      const char1 = CharacterBuilder.warrior('Aragorn');
      const char2 = CharacterBuilder.thief('Legolas').takeDamage(6);

      const randomService = createMockRandomService(4, 2, 9);

      const battleResult = BattleEngine.startBattle(char1, char2, randomService);

      expect(battleResult.log.length).toBeGreaterThan(0);
      expect(battleResult.log[0]).toContain('Battle between');
      expect(battleResult.log[0]).toContain('begins!');
      expect(battleResult.log[battleResult.log.length - 1]).toContain(
        'wins the battle!'
      );
      expect(battleResult.log[battleResult.log.length - 1]).toContain(
        'HP remaining!'
      );

      battleResult.log.forEach((entry) => {
        expect(typeof entry).toBe('string');
        expect(entry.length).toBeGreaterThan(0);
      });
    });
  });

  describe('Complete Battle Flow', () => {
    it('should execute a complete battle with multiple rounds', () => {
      const char1 = CharacterBuilder.warrior('Warrior');
      const char2 = CharacterBuilder.thief('Thief');

      const randomService = createMockRandomService(3, 7, 5, 4, 2, 6, 9, 9, 1, 5, 2, 2);

      const battleResult = BattleEngine.startBattle(char1, char2, randomService);

      expect(battleResult.winner).toBeDefined();
      expect(battleResult.loser).toBeDefined();
      expect(battleResult.winner.id).not.toBe(battleResult.loser.id);
      expect(battleResult.loser.currentHP).toBe(0);
      expect(battleResult.winner.id).toBe(char1.id);
      expect(battleResult.loser.id).toBe(char2.id);
      expect(battleResult.rounds.length).toBeGreaterThan(0);
      expect(battleResult.log.length).toBeGreaterThan(0);
    });
  });
});

