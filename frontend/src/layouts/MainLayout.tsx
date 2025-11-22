import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col">
      <header className="bg-black/30 backdrop-blur-md border-b border-white/10 p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold text-gold-accent">Blackjack Master</h1>
          <nav>
            {/* Navigation links will go here */}
          </nav>
        </div>
      </header>
      
      <main className="flex-grow container mx-auto p-4">
        {children}
      </main>
      
      <footer className="bg-black/50 p-4 text-center text-gray-500 text-sm">
        <p>© 2023 Blackjack Master. Educational use only.</p>
      </footer>
    </div>
  );
};
