import React, { useState } from 'react';
import { Market } from '../types';
import TradeModal from './TradeModal';
interface Props { market: Market; onAuth: () => void; }
export default function MarketCard({ market, onAuth }: Props) {
  const [showTrade, setShowTrade] = useState(false);
  const yp = Math.round(market.yes_price * 100);
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-indigo-700 transition">
      <span className="text-xs text-indigo-400 font-medium">{market.category}</span>
      <h3 className="mt-1 font-semibold text-sm leading-snug">{market.title}</h3>
      <div className="mt-3 flex items-center gap-3">
        <div className="flex-1 bg-gray-800 rounded-full h-2 overflow-hidden">
          <div className="bg-indigo-500 h-2 rounded-full" style={{ width: `${yp}%` }} />
        </div>
        <span className="text-indigo-300 font-bold text-sm">{yp}%</span>
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
        <span>Vol: ${market.volume.toLocaleString()}</span>
        <span>Closes {new Date(market.closes_at).toLocaleDateString()}</span>
      </div>
      <div className="mt-3 flex gap-2">
        <button onClick={() => setShowTrade(true)}
          className="flex-1 bg-green-700 hover:bg-green-600 text-white text-xs font-bold py-1.5 rounded-lg">YES {yp}¢</button>
        <button onClick={() => setShowTrade(true)}
          className="flex-1 bg-red-800 hover:bg-red-700 text-white text-xs font-bold py-1.5 rounded-lg">NO {100-yp}¢</button>
      </div>
      {showTrade && <TradeModal market={market} onClose={() => setShowTrade(false)} onAuth={onAuth} />}
    </div>
  );
}
