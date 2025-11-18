import { Router, Request, Response } from 'express';
import { CharacterService } from '../application/CharacterService.js';
import { JobType, isValidJobType } from '../infrastructure/jobs/index.js';
import { InvalidJobError } from './errors.js';

export function createCharacterRoutes(
  characterService: CharacterService
): Router {
  const router = Router();

  router.post('/', (req: Request, res: Response) => {
    try {
      const { name, job } = req.body;

      if (!name || typeof name !== 'string') {
        return res.status(400).json({
          error: 'InvalidNameError',
          message: 'Name is required and must be a string'
        });
      }

      if (!job || typeof job !== 'string') {
        return res.status(400).json({
          error: 'InvalidJobError',
          message: 'Job is required and must be a string'
        });
      }

      if (!isValidJobType(job)) {
        throw new InvalidJobError(`Invalid job type: ${job}. Valid types are: Warrior, Thief, Mage`);
      }

      const character = characterService.createCharacter(name, job as JobType);

      return res.status(201).json({
        id: character.id,
        name: character.name,
        job: character.getJobType(),
        stats: {
          hp: character.stats.hp,
          strength: character.stats.strength,
          dexterity: character.stats.dexterity,
          intelligence: character.stats.intelligence
        },
        currentHP: character.currentHP,
        maxHP: character.maxHP,
        attackModifier: character.attackModifier,
        speedModifier: character.speedModifier,
        alive: character.isAlive()
      });
    } catch (error) {
      if (error instanceof InvalidJobError) {
        return res.status(400).json({
          error: error.name,
          message: error.message
        });
      }
      throw error;
    }
  });

  router.get('/', (_req: Request, res: Response) => {
    const characters = characterService.getAllCharacters();

    return res.json(
      characters.map((char) => ({
        id: char.id,
        name: char.name,
        job: char.getJobType(),
        alive: char.isAlive()
      }))
    );
  });

  router.get('/:id', (req: Request, res: Response) => {
    const { id } = req.params;
    const character = characterService.getCharacterById(id);

    if (!character) {
      return res.status(404).json({
        error: 'CharacterNotFoundError',
        message: `Character with id ${id} not found`
      });
    }

    return res.json({
      id: character.id,
      name: character.name,
      job: character.getJobType(),
      stats: {
        hp: character.stats.hp,
        strength: character.stats.strength,
        dexterity: character.stats.dexterity,
        intelligence: character.stats.intelligence
      },
      currentHP: character.currentHP,
      maxHP: character.maxHP,
      attackModifier: character.attackModifier,
      speedModifier: character.speedModifier,
      alive: character.isAlive()
    });
  });

  return router;
}

