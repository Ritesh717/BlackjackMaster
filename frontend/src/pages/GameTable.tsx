import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { GameRules, GameState, createInitialGameState, ShoeConfig, Shoe } from 'shared';
import { Hand } from '../components/Hand';
import { v4 as uuidv4 } from 'uuid';

export const GameTable: React.FC = () => {
  const location = useLocation();
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [shoe, setShoe] = useState<Shoe | null>(null);
  
  useEffect(() => {
    // Initialize local game state for MVP
    const rules = location.state?.rules as GameRules;
    if (rules) {
      const shoeConfig: ShoeConfig = { decks: rules.decks, penetration: 0.75 };
      const seed = uuidv4();
      const newShoe = new Shoe(shoeConfig, seed);
      setShoe(newShoe);

      const initialState = createInitialGameState(uuidv4(), rules, shoeConfig, seed);
      
      // Add player seat
      initialState.seats.push({
        id: 'seat0',
        isBot: false,
        displayName: 'Player',
        hands: [{ cards: [], bet: 0, isDoubled: false, isSurrendered: false, isSplit: false }],
        currentHandIndex: 0
      });
      
      setGameState(initialState);
    }
  }, [location.state]);

  const deal = () => {
    if (!gameState || !shoe) return;
    
    // Simple deal logic for MVP (not fully robust)
    const newGameState = { ...gameState };
    newGameState.phase = 'playerTurn';
    
    // Deal 2 cards to player and dealer
    const playerHand = newGameState.seats[0].hands[0];
    playerHand.cards = [shoe.draw()!, shoe.draw()!];
    playerHand.bet = 10; // Default bet
    
    newGameState.dealerHand.cards = [shoe.draw()!, shoe.draw()!];
    
    setGameState(newGameState);
  };

  const hit = () => {
    if (!gameState || !shoe) return;
    const newGameState = { ...gameState };
    const playerHand = newGameState.seats[0].hands[0];
    playerHand.cards.push(shoe.draw()!);
    
    // Check bust
    // (In real app, use shared engine logic to validate and transition state)
    
    setGameState(newGameState);
  };

  const stand = () => {
     if (!gameState) return;
     const newGameState = { ...gameState };
     newGameState.phase = 'dealerTurn';
     // Dealer play logic would go here
     setGameState(newGameState);
  };

  if (!gameState) return <div className="text-white text-center mt-20">Loading Table...</div>;

  return (
    <div className="relative w-full h-[calc(100vh-100px)] bg-table-green rounded-xl border-8 border-table-felt shadow-2xl overflow-hidden flex flex-col items-center justify-between py-10">
      {/* Dealer Area */}
      <div className="flex flex-col items-center">
        <div className="text-white/50 text-sm mb-2 font-bold tracking-widest uppercase">Dealer</div>
        <Hand hand={gameState.dealerHand} isDealer={true} />
      </div>

      {/* Center Info */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
        <h2 className="text-4xl font-bold text-white/10 uppercase tracking-widest">Blackjack<br/>Pays 3 to 2</h2>
        <p className="text-white/10 mt-2 font-bold">Dealer must stand on 17</p>
      </div>

      {/* Player Seats */}
      <div className="flex justify-center items-end space-x-8 w-full px-10">
        {gameState.seats.map((seat, index) => (
          <div key={seat.id} className="flex flex-col items-center">
             {/* For MVP, just show first hand */}
             {seat.hands.length > 0 && (
               <Hand hand={seat.hands[0]} isActive={gameState.currentSeatIndex === index} />
             )}
             <div className="mt-4 bg-black/40 px-4 py-2 rounded text-white font-bold border border-white/10">
               {seat.displayName}
             </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="absolute bottom-4 right-4 flex space-x-2">
        {gameState.phase === 'betting' && (
            <button onClick={deal} className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded">Deal</button>
        )}
        {gameState.phase === 'playerTurn' && (
            <>
                <button onClick={hit} className="bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-4 rounded">Hit</button>
                <button onClick={stand} className="bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-4 rounded">Stand</button>
            </>
        )}
      </div>
    </div>
  );
};
