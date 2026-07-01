import React, { useState } from 'react';
import { supabase } from '../supabase';
import { Market } from '../types';
interface Props { market: Market; onClose: () => void; onAuth: () => void; }
export default function TradeModal({ market, onClose, onAuth }: Props) {
  const [side, setSide] = useState<'YES'|'NO'>('YES');
  const [amount, setAmount] = useState(10);
  const price = side === 'YES' ? market.yes_price : market.no_price;
  const shares = +(amount / price).toFixed(2);
  async function trade() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { onClose(); onAuth(); return; }
    await supabase.from('positions').insert({ market_id: market.id, user_id: user.id, side, shares, avg_price: price });
    onClose();
  }
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-80" onClick={e => e.stopPropagation()}>
        <h2 className="font-bold text-lg mb-1">{market.title}</h2>
        <p className="text-xs text-gray-400 mb-4">Place your prediction</p>
        <div className="flex gap-2 mb-4">
          {(['YES','NO'] as const).map(s => (
            <button key={s} onClick={() => setSide(s)}
              className={`flex-1 py-2 rounded-lg font-bold text-sm transition ${
                side===s ? (s==='YES'?'bg-green-600':'bg-red-700') : 'bg-gray-800 text-gray-400'}`}>{s}</button>
          ))}
        </div>
        <label className="text-xs text-gray-400">Amount ($)</label>
        <input type="number" value={amount} onChange={e => setAmount(+e.target.value)} min={1}
          className="w-full mt-1 mb-3 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm" />
        <p className="text-xs text-gray-400 mb-4">≈ {shares} shares @ {Math.round(price*100)}¢</p>
        <button onClick={trade} className="w-full bg-indigo-600 hover:bg-indigo-500 py-2 rounded-lg font-bold text-sm">Confirm Trade</button>
      </div>
    </div>
  );
}
