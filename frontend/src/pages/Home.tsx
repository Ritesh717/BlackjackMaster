import React from 'react';
import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full py-20 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold text-white tracking-tight">
          Master the <span className="text-gold-accent">Table</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl">
          The most advanced Blackjack training platform. Practice basic strategy, card counting, and table dynamics in a realistic simulation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        <Link to="/practice" className="group relative p-6 bg-gray-800 rounded-xl border border-white/10 hover:border-gold-accent/50 transition-all hover:shadow-[0_0_30px_rgba(212,175,55,0.1)]">
          <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-gold-accent">Single Player Practice</h3>
          <p className="text-gray-400">Hone your skills against the dealer with instant feedback and EV analysis.</p>
        </Link>

        <div className="p-6 bg-gray-800/50 rounded-xl border border-white/5 opacity-75 cursor-not-allowed">
          <h3 className="text-2xl font-bold text-gray-500 mb-2">Multiplayer Lobby <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded ml-2">Coming Soon</span></h3>
          <p className="text-gray-600">Join friends or bots in a multi-seat simulation.</p>
        </div>
      </div>
    </div>
  );
};
