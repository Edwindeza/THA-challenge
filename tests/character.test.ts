import { describe, it, expect } from 'vitest';
import { Character } from '../src/domain/Character.js';
import { getJob } from '../src/infrastructure/jobs/index.js';
import { CharacterBuilder } from './utils/characterBuilder.js';

describe('F1 - Character Creation', () => {
  describe('Name Validation', () => {
    it('should validate valid names', () => {
      const validNames = [
        'Test',
        'Test_ABC',
        'ABCDEFGHIJKLMNO',
        'Warrior',
        'A_B_C_D_E'
      ];

      validNames.forEach((name) => {
        const result = Character.validateName(name);
        expect(result.isValid).toBe(true);
        expect(result.error).toBeUndefined();
      });
    });

    it('should reject names shorter than 4 characters', () => {
      const invalidNames = ['Ab', 'A', 'ABC'];

      invalidNames.forEach((name) => {
        const result = Character.validateName(name);
        expect(result.isValid).toBe(false);
        expect(result.error).toContain('between 4 and 15 characters');
      });
    });

    it('should reject empty string', () => {
      const result = Character.validateName('');
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('non-empty string');
    });

    it('should reject names longer than 15 characters', () => {
      const invalidNames = [
        'ABCDEFGHIJKLMNOP',
        'ThisNameIsTooLong123456'
      ];

      invalidNames.forEach((name) => {
        const result = Character.validateName(name);
        expect(result.isValid).toBe(false);
        expect(result.error).toContain('between 4 and 15 characters');
      });
    });

    it('should reject names with invalid characters', () => {
      const invalidNames = [
        'Test@123',
        'Test-123',
        'Test 123',
        'Test.123',
        'Test#123',
        'Test123!'
      ];

      invalidNames.forEach((name) => {
        const result = Character.validateName(name);
        expect(result.isValid).toBe(false);
        expect(result.error).toContain('only contain letters');
      });
    });

    it('should reject non-string names', () => {
      const result = Character.validateName(null as any);
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('non-empty string');
    });
  });

  describe('Job Validation', () => {
    it('should create character with valid jobs', () => {
      const warrior = CharacterBuilder.warrior('Warrior');
      expect(warrior.getJobType()).toBe('Warrior');

      const thief = CharacterBuilder.thief('Thief');
      expect(thief.getJobType()).toBe('Thief');

      const mage = CharacterBuilder.mage('Mage');
      expect(mage.getJobType()).toBe('Mage');
    });

    it('should throw error for invalid job type', () => {
      expect(() => {
        getJob('InvalidJob' as any);
      }).toThrow('Invalid job type');
    });
  });

  describe('Initial Stats by Job', () => {
    it('should create Warrior with correct base stats', () => {
      const warrior = CharacterBuilder.warrior('Warrior');

      expect(warrior.stats.hp).toBe(20);
      expect(warrior.stats.strength).toBe(10);
      expect(warrior.stats.dexterity).toBe(5);
      expect(warrior.stats.intelligence).toBe(5);
      expect(warrior.currentHP).toBe(20);
      expect(warrior.maxHP).toBe(20);
    });

    it('should create Thief with correct base stats', () => {
      const thief = CharacterBuilder.thief('Thief');

      expect(thief.stats.hp).toBe(15);
      expect(thief.stats.strength).toBe(4);
      expect(thief.stats.dexterity).toBe(10);
      expect(thief.stats.intelligence).toBe(4);
      expect(thief.currentHP).toBe(15);
      expect(thief.maxHP).toBe(15);
    });

    it('should create Mage with correct base stats', () => {
      const mage = CharacterBuilder.mage('Mage');

      expect(mage.stats.hp).toBe(12);
      expect(mage.stats.strength).toBe(5);
      expect(mage.stats.dexterity).toBe(6);
      expect(mage.stats.intelligence).toBe(10);
      expect(mage.currentHP).toBe(12);
      expect(mage.maxHP).toBe(12);
    });
  });

  describe('Attack and Speed Modifiers Calculation', () => {
    it('should calculate Warrior modifiers correctly', () => {
      const warrior = CharacterBuilder.warrior('Warrior');
      expect(warrior.attackModifier).toBe(9);
      expect(warrior.speedModifier).toBe(4);
    });

    it('should calculate Thief modifiers correctly', () => {
      const thief = CharacterBuilder.thief('Thief');
      expect(thief.attackModifier).toBe(12);
      expect(thief.speedModifier).toBe(8);
    });

    it('should calculate Mage modifiers correctly', () => {
      const mage = CharacterBuilder.mage('Mage');
      expect(mage.attackModifier).toBeCloseTo(14.2, 5);
      expect(mage.speedModifier).toBeCloseTo(2.9, 5);
    });
  });

  describe('Character Creation', () => {
    it('should create character with valid name and job', () => {
      const character = CharacterBuilder.warrior('ValidName');

      expect(character.name).toBe('ValidName');
      expect(character.getJobType()).toBe('Warrior');
      expect(character.isAlive()).toBe(true);
    });

    it('should throw error when creating character with invalid name', () => {
      const job = getJob('Warrior');
      expect(() => {
        Character.create('Ab', job, 'test-id');
      }).toThrow();
    });
  });
});

