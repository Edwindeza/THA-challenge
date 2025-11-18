import express, { Express } from 'express';
import { createCharacterRoutes } from './character.routes.js';
import { createBattleRoutes } from './battle.routes.js';
import { errorHandler } from './errorHandler.js';
import { CharacterService } from '../application/CharacterService.js';
import { BattleService } from '../application/BattleService.js';
import { InMemoryCharacterRepository } from '../infrastructure/repository/InMemoryCharacterRepository.js';
import { UUIDGenerator } from '../infrastructure/services/UUIDGenerator.js';
import { MathRandomService } from '../infrastructure/services/MathRandomService.js';

export function createApp(): Express {
  const app = express();

  app.use(express.json());

  const characterRepository = new InMemoryCharacterRepository();
  const idGenerator = new UUIDGenerator();
  const randomService = new MathRandomService();

  const characterService = new CharacterService(
    characterRepository,
    idGenerator
  );

  const battleService = new BattleService(characterRepository, randomService);

  app.use('/characters', createCharacterRoutes(characterService));
  app.use('/battle', createBattleRoutes(battleService));

  app.use(errorHandler);

  return app;
}

