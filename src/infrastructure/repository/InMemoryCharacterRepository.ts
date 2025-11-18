import { Character } from '../../domain/Character.js';
import { CharacterRepository } from './CharacterRepository.js';

export class InMemoryCharacterRepository implements CharacterRepository {
  private characters: Map<string, Character> = new Map();

  create(character: Character): Character {
    if (this.characters.has(character.id)) {
      throw new Error(`Character with id ${character.id} already exists`);
    }
    this.characters.set(character.id, character);
    return character;
  }

  findAll(): Character[] {
    return Array.from(this.characters.values());
  }

  findById(id: string): Character | null {
    return this.characters.get(id) || null;
  }

  findByName(name: string): Character | null {
    for (const character of this.characters.values()) {
      if (character.name === name) {
        return character;
      }
    }
    return null;
  }

  update(character: Character): Character {
    if (!this.characters.has(character.id)) {
      throw new Error(`Character with id ${character.id} not found`);
    }
    this.characters.set(character.id, character);
    return character;
  }
}

