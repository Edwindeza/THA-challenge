export class HP {
  private constructor(
    public readonly current: number,
    public readonly max: number
  ) {
    this.validate();
  }

  static create(max: number): HP {
    return new HP(max, max);
  }

  static fromValues(current: number, max: number): HP {
    return new HP(current, max);
  }

  private validate(): void {
    if (this.max < 0) {
      throw new Error('Max HP cannot be negative');
    }
    if (this.current < 0) {
      throw new Error('Current HP cannot be negative');
    }
    if (this.current > this.max) {
      throw new Error('Current HP cannot exceed max HP');
    }
  }

  takeDamage(amount: number): HP {
    if (amount < 0) {
      throw new Error('Damage amount cannot be negative');
    }
    const newCurrent = Math.max(0, this.current - amount);
    return new HP(newCurrent, this.max);
  }

  isAlive(): boolean {
    return this.current > 0;
  }

  isDead(): boolean {
    return this.current === 0;
  }

  equals(other: HP): boolean {
    return this.current === other.current && this.max === other.max;
  }
}

