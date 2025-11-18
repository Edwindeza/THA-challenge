import { MockRandomService } from '../../src/infrastructure/services/MockRandomService.js';

export function createMockRandomService(...values: number[]): MockRandomService {
  const service = new MockRandomService();
  service.setNextValues(...values);
  return service;
}


