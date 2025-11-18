import { Character } from '../../src/domain/Character.js';
import { getJob } from '../../src/infrastructure/jobs/index.js';
import { JobType } from '../../src/domain/Job.js';

let idCounter = 0;

export class CharacterBuilder {
  private name = 'TestCharacter';
  private jobType: JobType = 'Warrior';
  private id = `test-id-${++idCounter}`;
  private damageToTake = 0;

  static warrior(name: string = 'TestWarrior'): Character {
    return new CharacterBuilder()
      .withName(name)
      .withJob('Warrior')
      .build();
  }

  static thief(name: string = 'TestThief'): Character {
    return new CharacterBuilder()
      .withName(name)
      .withJob('Thief')
      .build();
  }

  static mage(name: string = 'TestMage'): Character {
    return new CharacterBuilder()
      .withName(name)
      .withJob('Mage')
      .build();
  }

  withName(name: string): CharacterBuilder {
    this.name = name;
    return this;
  }

  withJob(jobType: JobType): CharacterBuilder {
    this.jobType = jobType;
    return this;
  }

  withId(id: string): CharacterBuilder {
    this.id = id;
    return this;
  }

  withDamage(damage: number): CharacterBuilder {
    this.damageToTake = damage;
    return this;
  }

  build(): Character {
    const job = getJob(this.jobType);
    let character = Character.create(this.name, job, this.id);

    if (this.damageToTake > 0) {
      character = character.takeDamage(this.damageToTake);
    }

    return character;
  }
}

