import { RandomService } from './RandomService.js';

export class MockRandomService implements RandomService {
  private values: number[] = [];
  private currentIndex = 0;

  setNextValues(...values: number[]): void {
    this.values = values;
    this.currentIndex = 0;
  }

  randomInt(min: number, max: number): number {
    if (this.currentIndex >= this.values.length) {
      throw new Error(
        `MockRandomService: No more values available. Requested value ${this.currentIndex + 1} but only ${this.values.length} values provided.`
      );
    }

    const value = this.values[this.currentIndex];
    this.currentIndex++;

    if (value < min || value > max) {
      throw new Error(
        `MockRandomService: Value ${value} is outside range [${min}, ${max}]`
      );
    }

    return value;
  }

  reset(): void {
    this.currentIndex = 0;
  }
}

