import * as admin from "firebase-admin";
import { v4 as uuidv4 } from 'uuid';
import { DEFAULT_RULES, ShoeConfig, createInitialGameState, GameState, Shoe, calculateHandValue } from "shared";

const db = admin.firestore();

export async function createSessionLogic(userId: string, displayName: string, decks: number = 6): Promise<{ sessionId: string, shoeSeed: string }> {
  const shoeConfig: ShoeConfig = {
    decks,
    penetration: 0.75
  };

  const shoeSeed = uuidv4();
  const sessionId = uuidv4();
  const gameState = createInitialGameState(
    sessionId,
    DEFAULT_RULES,
    shoeConfig,
    shoeSeed
  );

  gameState.seats.push({
    id: 'seat0',
    userId: userId,
    isBot: false,
    displayName: displayName,
    hands: [],
    currentHandIndex: 0
  });

  await db.collection('sessions').doc(sessionId).set(gameState);

  return { sessionId, shoeSeed };
}

export async function submitActionLogic(sessionId: string, action: string, bet?: number): Promise<void> {
  const sessionRef = db.collection('sessions').doc(sessionId);
  
  await db.runTransaction(async (transaction) => {
    const sessionDoc = await transaction.get(sessionRef);
    if (!sessionDoc.exists) {
      throw new Error('Session not found');
    }

    const gameState = sessionDoc.data() as GameState;
    const shoe = new Shoe(gameState.shoeConfig, gameState.shoeSeed);
    
    // Fast-forward shoe
    for (let i = 0; i < gameState.shoePosition; i++) {
      shoe.draw();
    }

    // --- GAME LOGIC (Simplified Copy from submitPlayerAction) ---
    // In a real refactor, this logic block would be shared perfectly.
    
    if (action === 'deal') {
        if (gameState.phase !== 'betting' && gameState.phase !== 'settled') {
             throw new Error('Cannot deal in current phase');
        }
        
        gameState.seats.forEach(seat => {
            seat.hands = [{ cards: [], bet: bet || 10, isDoubled: false, isSurrendered: false, isSplit: false }];
            seat.currentHandIndex = 0;
        });
        gameState.dealerHand = { cards: [], bet: 0, isDoubled: false, isSurrendered: false, isSplit: false };
        
        gameState.seats.forEach(seat => {
            seat.hands[0].cards.push(shoe.draw()!);
            gameState.shoePosition++;
            seat.hands[0].cards.push(shoe.draw()!);
            gameState.shoePosition++;
        });
        
        gameState.dealerHand.cards.push(shoe.draw()!);
        gameState.shoePosition++;
        gameState.dealerHand.cards.push(shoe.draw()!);
        gameState.shoePosition++;
        
        gameState.phase = 'playerTurn';
        gameState.currentSeatIndex = 0;
    }
    else if (action === 'hit') {
        const seat = gameState.seats[gameState.currentSeatIndex];
        const hand = seat.hands[seat.currentHandIndex];
        
        hand.cards.push(shoe.draw()!);
        gameState.shoePosition++;
        
        const value = calculateHandValue(hand);
        if (value.isBusted) {
            gameState.phase = 'dealerTurn';
        }
    }
    else if (action === 'stand') {
        gameState.phase = 'dealerTurn';
    }
    
    if (gameState.phase === 'dealerTurn') {
        let dealerValue = calculateHandValue(gameState.dealerHand);
        while (dealerValue.total < 17) {
            gameState.dealerHand.cards.push(shoe.draw()!);
            gameState.shoePosition++;
            dealerValue = calculateHandValue(gameState.dealerHand);
        }
        gameState.phase = 'settled';
    }

    transaction.set(sessionRef, gameState);
  });
}
