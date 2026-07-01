import React, { useState } from 'react';
import Header from './components/Header';
import MarketList from './components/MarketList';
import Portfolio from './components/Portfolio';
import AuthModal from './components/AuthModal';

export default function App() {
  const [tab, setTab] = useState<'markets'|'portfolio'>('markets');
  const [showAuth, setShowAuth] = useState(false);
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Header tab={tab} setTab={setTab} onAuth={() => setShowAuth(true)} />
      <main className="max-w-5xl mx-auto px-4 py-8">
        {tab === 'markets' ? <MarketList onAuth={() => setShowAuth(true)} /> : <Portfolio />}
      </main>
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </div>
  );
}
