import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import { createSessionLogic, submitActionLogic } from "./logic/gameLogic";
import { GameState, calculateHandValue } from "shared";

// We need to call the logic directly, not via https.onCall wrapper if possible, 
// or just reuse the logic. For MVP, we'll invoke the logic by refactoring or just calling the handler if exported.
// Better: Extract logic from createSession/submitPlayerAction into pure async functions.

const db = admin.firestore();

export const whatsappWebhook = functions.https.onRequest(async (req, res) => {
  const body = req.body.Body || "";
  const from = req.body.From || "";
  
  const command = body.trim().toLowerCase();
  
  let responseText = "Welcome to Blackjack Master! Type 'deal' to start.";

  try {
    // 1. Resolve User Session
    const userRef = db.collection('users').doc(from);
    const userDoc = await userRef.get();
    let sessionId = userDoc.exists ? userDoc.data()?.currentSessionId : null;

    // 2. Handle Commands
    if (command === 'deal' || command === 'start') {
      if (!sessionId) {
          const result = await createSessionLogic(from, "WhatsApp User");
          sessionId = result.sessionId;
          await userRef.set({ currentSessionId: sessionId }, { merge: true });
          // Auto-deal for first game? Or wait for next 'deal'?
          // Let's assume 'deal' creates AND deals if new.
          await submitActionLogic(sessionId, 'deal');
          responseText = "New game started! Cards dealt.";
      } else {
          await submitActionLogic(sessionId, 'deal');
          responseText = "Cards dealt.";
      }
    } 
    else if (['hit', 'stand', 'double'].includes(command)) {
      if (!sessionId) {
        responseText = "No active game. Type 'deal' to start.";
      } else {
        await submitActionLogic(sessionId, command);
        responseText = `You chose to ${command}.`;
      }
    }
    else {
      responseText = "Unknown command. Try: deal, hit, stand.";
    }

    // Fetch updated state to generate response
    if (sessionId) {
        const sessionDoc = await db.collection('sessions').doc(sessionId).get();
        const gameState = sessionDoc.data() as GameState;
        // Simple text formatter
        const dealerCard = gameState.dealerHand.cards[0]; // Show upcard
        const playerHand = gameState.seats[0].hands[0];
        const playerValue = calculateHandValue(playerHand);
        
        responseText += `\nDealer: [${dealerCard.rank}${dealerCard.suit[0]}]`;
        responseText += `\nYou: [${playerHand.cards.map(c => c.rank + c.suit[0]).join(' ')}] (${playerValue.total})`;
        
        if (gameState.phase === 'settled') {
            responseText += "\nRound Over.";
        }
    }

  } catch (error) {
    console.error(error);
    responseText = "Error processing command.";
  }

  // 3. Respond (Twilio TwiML format)
  res.set('Content-Type', 'text/xml');
  res.send(`
    <Response>
      <Message>${responseText}</Message>
    </Response>
  `);
});
