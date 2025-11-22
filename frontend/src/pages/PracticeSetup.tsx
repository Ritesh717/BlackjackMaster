import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DEFAULT_RULES, GameRules } from 'shared';

export const PracticeSetup: React.FC = () => {
  const navigate = useNavigate();
  const [rules, setRules] = useState<GameRules>(DEFAULT_RULES);

  const handleStart = () => {
    // For MVP, we'll just pass state or start local engine
    navigate('/game', { state: { rules } });
  };

  return (
    <div className="max-w-2xl mx-auto bg-gray-800 rounded-xl border border-white/10 p-8">
      <h2 className="text-3xl font-bold text-white mb-6">Practice Setup</h2>
      
      <div className="space-y-6">
        <div>
          <label className="block text-gray-400 mb-2">Number of Decks</label>
          <select 
            value={rules.decks}
            onChange={(e) => setRules({...rules, decks: parseInt(e.target.value)})}
            className="w-full bg-gray-900 border border-gray-700 rounded p-3 text-white focus:border-gold-accent outline-none"
          >
            {[1, 2, 4, 6, 8].map(n => (
              <option key={n} value={n}>{n} Decks</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-gray-400 mb-2">Blackjack Payout</label>
          <div className="flex space-x-4">
            <button 
              onClick={() => setRules({...rules, blackjackPayout: 1.5})}
              className={`flex-1 p-3 rounded border ${rules.blackjackPayout === 1.5 ? 'bg-gold-accent/20 border-gold-accent text-gold-accent' : 'bg-gray-900 border-gray-700 text-gray-500'}`}
            >
              3:2
            </button>
            <button 
              onClick={() => setRules({...rules, blackjackPayout: 1.2})}
              className={`flex-1 p-3 rounded border ${rules.blackjackPayout === 1.2 ? 'bg-gold-accent/20 border-gold-accent text-gold-accent' : 'bg-gray-900 border-gray-700 text-gray-500'}`}
            >
              6:5
            </button>
          </div>
        </div>

        <button 
          onClick={handleStart}
          className="w-full bg-gold-accent text-black font-bold py-4 rounded-lg hover:bg-yellow-400 transition-colors mt-8"
        >
          Start Session
        </button>
      </div>
    </div>
  );
};
