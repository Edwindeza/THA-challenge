import { Router, Request, Response } from 'express';
import { BattleService } from '../application/BattleService.js';
import { BattlePreconditionError } from './errors.js';

export function createBattleRoutes(battleService: BattleService): Router {
  const router = Router();

  router.post('/', (req: Request, res: Response) => {
    try {
      const { characterId1, characterId2 } = req.body;

      if (!characterId1 || typeof characterId1 !== 'string') {
        return res.status(400).json({
          error: 'InvalidRequestError',
          message: 'characterId1 is required and must be a string'
        });
      }

      if (!characterId2 || typeof characterId2 !== 'string') {
        return res.status(400).json({
          error: 'InvalidRequestError',
          message: 'characterId2 is required and must be a string'
        });
      }

      const battleResult = battleService.startBattle(characterId1, characterId2);

      return res.json({
        winner: {
          id: battleResult.winner.id,
          name: battleResult.winner.name,
          job: battleResult.winner.getJobType(),
          currentHP: battleResult.winner.currentHP,
          maxHP: battleResult.winner.maxHP
        },
        loser: {
          id: battleResult.loser.id,
          name: battleResult.loser.name,
          job: battleResult.loser.getJobType(),
          currentHP: battleResult.loser.currentHP,
          maxHP: battleResult.loser.maxHP
        },
        log: battleResult.log
      });
    } catch (error) {
      if (error instanceof BattlePreconditionError) {
        return res.status(400).json({
          error: error.name,
          message: error.message
        });
      }
      throw error;
    }
  });

  return router;
}

