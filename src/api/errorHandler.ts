import { Request, Response, NextFunction } from 'express';
import {
  InvalidNameError,
  InvalidJobError,
  CharacterNotFoundError,
  BattlePreconditionError
} from './errors.js';

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof InvalidNameError || err instanceof InvalidJobError) {
    res.status(400).json({ error: err.name, message: err.message });
    return;
  }

  if (err instanceof CharacterNotFoundError) {
    res.status(404).json({ error: err.name, message: err.message });
    return;
  }

  if (err instanceof BattlePreconditionError) {
    res.status(400).json({ error: err.name, message: err.message });
    return;
  }

  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'InternalServerError', message: 'An unexpected error occurred' });
}

