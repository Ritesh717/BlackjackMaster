import { describe, it, expect } from 'vitest';
import { Shoe } from './shoe';
import { ShoeConfig } from './state';

describe('Shoe', () => {
  const config: ShoeConfig = { decks: 1, penetration: 0.75 };
  const seed = 'test-seed-123';

  it('should initialize with correct number of cards', () => {
    const shoe = new Shoe(config, seed);
    // 1 deck = 52 cards
    expect(shoe.remaining).toBe(52);
  });

  it('should be deterministic with the same seed', () => {
    const shoe1 = new Shoe(config, seed);
    const shoe2 = new Shoe(config, seed);

    const cards1 = [];
    const cards2 = [];

    for (let i = 0; i < 10; i++) {
      cards1.push(shoe1.draw());
      cards2.push(shoe2.draw());
    }

    expect(cards1).toEqual(cards2);
  });

  it('should produce different order with different seeds', () => {
    const shoe1 = new Shoe(config, 'seed-a');
    const shoe2 = new Shoe(config, 'seed-b');

    const card1 = shoe1.draw();
    const card2 = shoe2.draw();

    // Highly unlikely to be same, but theoretically possible. 
    // For this test, we assume they differ.
    expect(card1).not.toEqual(card2);
  });

  it('should reduce count when drawing', () => {
    const shoe = new Shoe(config, seed);
    shoe.draw();
    expect(shoe.remaining).toBe(51);
  });
});
