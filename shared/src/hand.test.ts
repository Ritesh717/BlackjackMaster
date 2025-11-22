import { describe, it, expect } from 'vitest';
import { calculateHandValue, Hand } from './hand';
import { Card } from './types';

describe('calculateHandValue', () => {
  it('should calculate simple totals correctly', () => {
    const hand: Hand = {
      cards: [
        { suit: 'hearts', rank: '2', value: 2 },
        { suit: 'clubs', rank: '5', value: 5 },
      ],
      bet: 10, isDoubled: false, isSurrendered: false, isSplit: false
    };
    const result = calculateHandValue(hand);
    expect(result.total).toBe(7);
    expect(result.isSoft).toBe(false);
    expect(result.isBusted).toBe(false);
    expect(result.isBlackjack).toBe(false);
  });

  it('should handle face cards as 10', () => {
    const hand: Hand = {
      cards: [
        { suit: 'hearts', rank: 'K', value: 10 },
        { suit: 'clubs', rank: 'Q', value: 10 },
      ],
      bet: 10, isDoubled: false, isSurrendered: false, isSplit: false
    };
    const result = calculateHandValue(hand);
    expect(result.total).toBe(20);
  });

  it('should handle Aces as 11 (Soft)', () => {
    const hand: Hand = {
      cards: [
        { suit: 'hearts', rank: 'A', value: 11 },
        { suit: 'clubs', rank: '6', value: 6 },
      ],
      bet: 10, isDoubled: false, isSurrendered: false, isSplit: false
    };
    const result = calculateHandValue(hand);
    expect(result.total).toBe(17);
    expect(result.isSoft).toBe(true);
  });

  it('should handle Aces as 1 (Hard) when total > 21', () => {
    const hand: Hand = {
      cards: [
        { suit: 'hearts', rank: 'A', value: 11 },
        { suit: 'clubs', rank: '8', value: 8 },
        { suit: 'spades', rank: '5', value: 5 },
      ],
      bet: 10, isDoubled: false, isSurrendered: false, isSplit: false
    };
    // 11 + 8 + 5 = 24 -> Ace becomes 1 -> 1 + 8 + 5 = 14
    const result = calculateHandValue(hand);
    expect(result.total).toBe(14);
    expect(result.isSoft).toBe(false);
  });

  it('should identify Blackjack', () => {
    const hand: Hand = {
      cards: [
        { suit: 'hearts', rank: 'A', value: 11 },
        { suit: 'clubs', rank: 'K', value: 10 },
      ],
      bet: 10, isDoubled: false, isSurrendered: false, isSplit: false
    };
    const result = calculateHandValue(hand);
    expect(result.isBlackjack).toBe(true);
    expect(result.total).toBe(21);
  });

  it('should identify Bust', () => {
    const hand: Hand = {
      cards: [
        { suit: 'hearts', rank: '10', value: 10 },
        { suit: 'clubs', rank: 'K', value: 10 },
        { suit: 'spades', rank: '5', value: 5 },
      ],
      bet: 10, isDoubled: false, isSurrendered: false, isSplit: false
    };
    const result = calculateHandValue(hand);
    expect(result.isBusted).toBe(true);
    expect(result.total).toBe(25);
  });
});
