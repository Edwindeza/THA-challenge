import { Job, JobType } from './Job.js';
import { Stats } from './Stats.js';
import { HP } from './HP.js';

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

export class Character {
  private constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly job: Job,
    public readonly stats: Stats,
    private _hp: HP,
    public readonly attackModifier: number,
    public readonly speedModifier: number
  ) {}

  static validateName(name: string): ValidationResult {
    if (!name || typeof name !== 'string') {
      return { isValid: false, error: 'Name must be a non-empty string' };
    }

    if (name.length < 4 || name.length > 15) {
      return {
        isValid: false,
        error: 'Name must be between 4 and 15 characters long'
      };
    }

    const nameRegex = /^[a-zA-Z_]+$/;
    if (!nameRegex.test(name)) {
      return {
        isValid: false,
        error: 'Name can only contain letters (a-z, A-Z) and underscore (_)'
      };
    }

    return { isValid: true };
  }

  static create(name: string, job: Job, id: string): Character {
    const validation = Character.validateName(name);
    if (!validation.isValid) {
      throw new Error(validation.error || 'Invalid name');
    }

    const baseStats = job.getBaseStats();
    const attackModifier = job.calculateAttackModifier(baseStats);
    const speedModifier = job.calculateSpeedModifier(baseStats);
    const hp = HP.create(baseStats.hp);

    return new Character(id, name, job, baseStats, hp, attackModifier, speedModifier);
  }

  get hp(): HP {
    return this._hp;
  }

  get currentHP(): number {
    return this._hp.current;
  }

  get maxHP(): number {
    return this._hp.max;
  }

  isAlive(): boolean {
    return this._hp.isAlive();
  }

  isDead(): boolean {
    return this._hp.isDead();
  }

  takeDamage(amount: number): Character {
    const newHP = this._hp.takeDamage(amount);
    return new Character(
      this.id,
      this.name,
      this.job,
      this.stats,
      newHP,
      this.attackModifier,
      this.speedModifier
    );
  }

  die(): Character {
    const deadHP = HP.fromValues(0, this._hp.max);
    return new Character(
      this.id,
      this.name,
      this.job,
      this.stats,
      deadHP,
      this.attackModifier,
      this.speedModifier
    );
  }

  getJobType(): JobType {
    return this.job.type;
  }
}

