import { Character } from '../../domain/Character.js';

export interface CharacterRepository {
  create(character: Character): Character;
  findAll(): Character[];
  findById(id: string): Character | null;
  findByName(name: string): Character | null;
  update(character: Character): Character;
}

