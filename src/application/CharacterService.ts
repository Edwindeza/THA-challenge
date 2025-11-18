import { Character } from '../domain/Character.js';
import { JobType, isValidJobType } from '../infrastructure/jobs/index.js';
import { getJob } from '../infrastructure/jobs/index.js';
import { CharacterRepository } from '../infrastructure/repository/CharacterRepository.js';
import { IdGenerator } from '../infrastructure/services/IdGenerator.js';

export class CharacterService {
  constructor(
    private characterRepository: CharacterRepository,
    private idGenerator: IdGenerator
  ) {}

  createCharacter(name: string, jobType: JobType): Character {
    if (!isValidJobType(jobType)) {
      throw new Error(`Invalid job type: ${jobType}`);
    }

    const existingCharacter = this.characterRepository.findByName(name);
    if (existingCharacter) {
      throw new Error(`Character with name "${name}" already exists`);
    }

    const job = getJob(jobType);
    const id = this.idGenerator.generate();
    const character = Character.create(name, job, id);

    return this.characterRepository.create(character);
  }

  getAllCharacters(): Character[] {
    return this.characterRepository.findAll();
  }

  getCharacterById(id: string): Character | null {
    return this.characterRepository.findById(id);
  }
}

