import { randomUUID } from 'crypto';
import { IdGenerator } from './IdGenerator.js';

export class UUIDGenerator implements IdGenerator {
  generate(): string {
    return randomUUID();
  }
}

