import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import { 
  createInitialGameState, 
  DEFAULT_RULES, 
  ShoeConfig
} from "shared";
import { v4 as uuidv4 } from 'uuid';

admin.initializeApp();
const db = admin.firestore();

export const createSession = functions.https.onCall(async (data, context) => {
  // Basic validation (in real app, check auth)
  // if (!context.auth) {
  //   throw new functions.https.HttpsError('unauthenticated', 'The function must be called while authenticated.');
  // }

  const decks = data.decks || 6;
  const penetration = data.penetration || 0.75;
  
  const shoeConfig: ShoeConfig = {
    decks,
    penetration
  };

  // Generate a random seed for the shoe
  const shoeSeed = uuidv4();
  
  // Create initial state
  const sessionId = uuidv4();
  const gameState = createInitialGameState(
    sessionId,
    DEFAULT_RULES,
    shoeConfig,
    shoeSeed
  );

  // Add host as first player (if provided)
  if (data.displayName) {
    gameState.seats.push({
      id: 'seat0',
      userId: context.auth?.uid || 'host',
      isBot: false,
      displayName: data.displayName,
      hands: [],
      currentHandIndex: 0
    });
  }

  // Save to Firestore
  await db.collection('sessions').doc(sessionId).set(gameState);

  return {
    sessionId,
    shoeSeed
  };
});
