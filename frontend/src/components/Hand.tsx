import React from 'react';
import { Hand as HandType, calculateHandValue } from 'shared';
import { Card } from './Card';

interface HandProps {
  hand: HandType;
  isDealer?: boolean;
  isActive?: boolean;
}

export const Hand: React.FC<HandProps> = ({ hand, isDealer = false, isActive = false }) => {
  const value = calculateHandValue(hand);

  return (
    <div className={`flex flex-col items-center space-y-2 ${isActive ? 'opacity-100 scale-105' : 'opacity-80'}`}>
      <div className="relative h-36 w-full flex justify-center min-w-[120px]">
        {hand.cards.map((card, index) => (
          <div 
            key={index} 
            className="absolute"
            style={{ 
              left: `${index * 30}px`, 
              zIndex: index,
              transform: `rotate(${(index - (hand.cards.length - 1) / 2) * 5}deg)`
            }}
          >
            <Card card={card} />
          </div>
        ))}
      </div>
      
      <div className="bg-black/60 px-3 py-1 rounded-full backdrop-blur-sm border border-white/10">
        <span className={`font-bold ${value.isBusted ? 'text-red-500' : 'text-white'}`}>
          {value.isBlackjack ? 'BJ' : value.total}
        </span>
      </div>
      
      {!isDealer && hand.bet > 0 && (
        <div className="bg-gold-accent/90 text-black font-bold px-2 py-0.5 rounded text-sm shadow-lg">
          ${hand.bet}
        </div>
      )}
    </div>
  );
};
