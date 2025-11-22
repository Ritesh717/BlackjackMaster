import React from 'react';
import { Card as CardType, Suit } from 'shared';

interface CardProps {
  card: CardType;
  hidden?: boolean;
  className?: string;
}

const suitSymbols: Record<Suit, string> = {
  hearts: '♥',
  diamonds: '♦',
  clubs: '♣',
  spades: '♠',
};

const suitColors: Record<Suit, string> = {
  hearts: 'text-red-600',
  diamonds: 'text-red-600',
  clubs: 'text-black',
  spades: 'text-black',
};

export const Card: React.FC<CardProps> = ({ card, hidden = false, className = '' }) => {
  if (hidden) {
    return (
      <div className={`w-24 h-36 bg-blue-900 rounded-lg border-2 border-white shadow-lg flex items-center justify-center ${className}`}>
        <div className="w-20 h-32 border border-blue-400/30 rounded flex items-center justify-center">
          <span className="text-2xl text-blue-400/50 font-bold">BM</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`w-24 h-36 bg-white rounded-lg shadow-xl flex flex-col justify-between p-2 select-none transform transition-transform hover:-translate-y-2 ${className}`}>
      <div className={`text-lg font-bold ${suitColors[card.suit]}`}>
        {card.rank}
        <div className="text-sm">{suitSymbols[card.suit]}</div>
      </div>
      <div className={`text-4xl self-center ${suitColors[card.suit]}`}>
        {suitSymbols[card.suit]}
      </div>
      <div className={`text-lg font-bold self-end transform rotate-180 ${suitColors[card.suit]}`}>
        {card.rank}
        <div className="text-sm">{suitSymbols[card.suit]}</div>
      </div>
    </div>
  );
};
