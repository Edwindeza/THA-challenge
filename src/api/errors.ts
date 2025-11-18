export class InvalidNameError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidNameError';
  }
}

export class InvalidJobError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidJobError';
  }
}

export class CharacterNotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CharacterNotFoundError';
  }
}

export class BattlePreconditionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'BattlePreconditionError';
  }
}

