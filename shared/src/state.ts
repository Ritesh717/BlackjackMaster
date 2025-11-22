import { Hand } from './hand';
import { ShoeConfig } from './shoe';
import { GameRules } from './rules';

export type GamePhase = 'betting' | 'dealing' | 'playerTurn' | 'dealerTurn' | 'settled';

export interface PlayerSeat {
  id: string; // 'seat0', 'seat1', etc.
  userId?: string; // null if bot
  isBot: boolean;
  displayName: string;
  hands: Hand[];
  currentHandIndex: number; // which hand is being played (for splits)
}

export interface GameState {
  id: string;
  phase: GamePhase;
  rules: GameRules;
  shoeConfig: ShoeConfig;
  shoeSeed: string;
  shoePosition: number; // How many cards have been dealt
  
  dealerHand: Hand;
  seats: PlayerSeat[];
  
  currentSeatIndex: number; // Index in seats array
  
  history: GameEvent[];
}

export interface GameEvent {
  type: string;
  timestamp: number;
  payload: any;
}

export function createInitialGameState(
  id: string,
  rules: GameRules,
  shoeConfig: ShoeConfig,
  shoeSeed: string
): GameState {
  return {
    id,
    phase: 'betting',
    rules,
    shoeConfig,
    shoeSeed,
    shoePosition: 0,
    dealerHand: { cards: [], bet: 0, isDoubled: false, isSurrendered: false, isSplit: false },
    seats: [],
    currentSeatIndex: 0,
    history: [],
  };
}
