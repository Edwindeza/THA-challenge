export class Stats {
  private constructor(
    public readonly hp: number,
    public readonly strength: number,
    public readonly dexterity: number,
    public readonly intelligence: number
  ) {
    this.validate();
  }

  static create(
    hp: number,
    strength: number,
    dexterity: number,
    intelligence: number
  ): Stats {
    return new Stats(hp, strength, dexterity, intelligence);
  }

  private validate(): void {
    if (this.hp < 0) {
      throw new Error('HP cannot be negative');
    }
    if (this.strength < 0) {
      throw new Error('Strength cannot be negative');
    }
    if (this.dexterity < 0) {
      throw new Error('Dexterity cannot be negative');
    }
    if (this.intelligence < 0) {
      throw new Error('Intelligence cannot be negative');
    }
  }

  equals(other: Stats): boolean {
    return (
      this.hp === other.hp &&
      this.strength === other.strength &&
      this.dexterity === other.dexterity &&
      this.intelligence === other.intelligence
    );
  }
}

