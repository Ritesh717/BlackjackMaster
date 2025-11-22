import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import { GameState, Shoe, calculateHandValue } from "shared";

const db = admin.firestore();

export const submitPlayerAction = functions.https.onCall(async (data, context) => {
  // Basic validation
  // if (!context.auth) {
  //   throw new functions.https.HttpsError('unauthenticated', 'The function must be called while authenticated.');
  // }

  const { sessionId, action, bet } = data;
  
  if (!sessionId || !action) {
    throw new functions.https.HttpsError('invalid-argument', 'Missing sessionId or action');
  }

  const sessionRef = db.collection('sessions').doc(sessionId);
  
  await db.runTransaction(async (transaction) => {
    const sessionDoc = await transaction.get(sessionRef);
    if (!sessionDoc.exists) {
      throw new functions.https.HttpsError('not-found', 'Session not found');
    }

    const gameState = sessionDoc.data() as GameState;
    
    // Reconstruct Shoe (in a real app, we'd need to persist shoe state more granularly or replay)
    // For this MVP, we'll just create a new shoe with the same seed and fast-forward
    // Optimization: Store 'remainingCards' or 'shoeIndex' and only shuffle if needed.
    // Actually, we stored shoeSeed and shoePosition.
    const shoe = new Shoe(gameState.shoeConfig, gameState.shoeSeed);
    
    // Fast-forward shoe to current position
    // This is inefficient for long games, but ensures determinism. 
    // Better approach: Store remaining cards in Firestore or use a PRNG that supports seeking.
    for (let i = 0; i < gameState.shoePosition; i++) {
      shoe.draw();
    }

    // --- GAME LOGIC ---
    // This should ideally be in the 'shared' package as a pure function:
    // nextState = processAction(currentState, action, shoe)
    
    if (action === 'deal') {
        if (gameState.phase !== 'betting' && gameState.phase !== 'settled') {
            throw new functions.https.HttpsError('failed-precondition', 'Cannot deal in current phase');
        }
        
        // Reset hands
        gameState.seats.forEach(seat => {
            seat.hands = [{ cards: [], bet: bet || 10, isDoubled: false, isSurrendered: false, isSplit: false }];
            seat.currentHandIndex = 0;
        });
        gameState.dealerHand = { cards: [], bet: 0, isDoubled: false, isSurrendered: false, isSplit: false };
        
        // Deal initial cards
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
            // Move to next hand or seat
            // Simple logic for MVP:
            gameState.phase = 'dealerTurn'; // End turn immediately for single player
        }
    }
    else if (action === 'stand') {
        gameState.phase = 'dealerTurn';
    }
    
    // Dealer Turn Logic (Simplified)
    if (gameState.phase === 'dealerTurn') {
        let dealerValue = calculateHandValue(gameState.dealerHand);
        while (dealerValue.total < 17) {
            gameState.dealerHand.cards.push(shoe.draw()!);
            gameState.shoePosition++;
            dealerValue = calculateHandValue(gameState.dealerHand);
        }
        gameState.phase = 'settled';
    }

    // Save updated state
    transaction.set(sessionRef, gameState);
  });

  return { success: true };
});
