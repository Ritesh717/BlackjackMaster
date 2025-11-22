import { Card, createDeck } from './types';
import seedrandom from 'seedrandom';

export interface ShoeConfig {
  decks: number; // 1-8
  penetration: number; // 0.5 - 0.9 (percentage of shoe to deal before shuffle)
}

export class Shoe {
  private cards: Card[] = [];
  private seed: string;
  private rng: seedrandom.PRNG;

  constructor(config: ShoeConfig, seed: string) {
    this.seed = seed;
    this.rng = seedrandom(seed);
    this.initialize(config.decks);
  }

  private initialize(deckCount: number) {
    this.cards = [];
    for (let i = 0; i < deckCount; i++) {
      this.cards.push(...createDeck());
    }
    this.shuffle();
  }

  private shuffle() {
    // Fisher-Yates shuffle using seeded RNG
    for (let i = this.cards.length - 1; i > 0; i--) {
      const j = Math.floor(this.rng() * (i + 1));
      [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
    }
  }

  public draw(): Card | undefined {
    return this.cards.pop();
  }

  public get remaining(): number {
    return this.cards.length;
  }
}
