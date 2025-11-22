import { Card } from './types';

export interface Hand {
  cards: Card[];
  bet: number;
  isDoubled: boolean;
  isSurrendered: boolean;
  isSplit: boolean;
}

export interface HandValue {
  total: number;
  isSoft: boolean;
  isBlackjack: boolean;
  isBusted: boolean;
}

export function createHand(bet: number = 0): Hand {
  return {
    cards: [],
    bet,
    isDoubled: false,
    isSurrendered: false,
    isSplit: false,
  };
}

export function calculateHandValue(hand: Hand): HandValue {
  let total = 0;
  let aces = 0;

  for (const card of hand.cards) {
    total += card.value;
    if (card.rank === 'A') {
      aces += 1;
    }
  }

  // Adjust for Aces
  while (total > 21 && aces > 0) {
    total -= 10;
    aces -= 1;
  }

  const isSoft = aces > 0 && total <= 21; // If we still have an Ace counted as 11
  // Note: A "soft" hand usually means you can hit without busting. 
  // If total is 21 with an Ace (e.g. A, 10), it's soft 21, but practically you stand.
  // If total is > 21, it's busted (and aces would be 0 by loop above).
  
  const isBlackjack = hand.cards.length === 2 && total === 21 && !hand.isSplit;
  const isBusted = total > 21;

  return {
    total,
    isSoft,
    isBlackjack,
    isBusted,
  };
}
