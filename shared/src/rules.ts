export interface GameRules {
  decks: number; // 1-8
  blackjackPayout: 1.5 | 1.2; // 3:2 (1.5) or 6:5 (1.2)
  dealerHitsSoft17: boolean;
  doubleAfterSplit: boolean;
  surrender: 'early' | 'late' | 'none';
  maxSplitHands: number; // usually 4
}

export const DEFAULT_RULES: GameRules = {
  decks: 6,
  blackjackPayout: 1.5,
  dealerHitsSoft17: true,
  doubleAfterSplit: true,
  surrender: 'late',
  maxSplitHands: 4,
};
