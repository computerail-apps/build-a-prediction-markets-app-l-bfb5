import React, { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import { Market } from '../types';
import MarketCard from './MarketCard';
import { DEMO_MARKETS } from '../demoData';
interface Props { onAuth: () => void; }
export default function MarketList({ onAuth }: Props) {
  const [markets, setMarkets] = useState<Market[]>([]);
  const [filter, setFilter] = useState('All');
  useEffect(() => {
    supabase.from('markets').select('*').order('volume', { ascending: false })
      .then(({ data }) => setMarkets(data?.length ? data : DEMO_MARKETS));
  }, []);
  const cats = ['All', ...Array.from(new Set(markets.map(m => m.category)))];
  const filtered = filter === 'All' ? markets : markets.filter(m => m.category === filter);
  return (
    <div>
      <div className="flex gap-2 mb-6 flex-wrap">
        {cats.map(c => (
          <button key={c} onClick={() => setFilter(c)}
            className={`text-xs px-3 py-1 rounded-full border transition ${
              filter===c ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-gray-700 text-gray-400 hover:border-indigo-500'}`}>{c}</button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map(m => <MarketCard key={m.id} market={m} onAuth={onAuth} />)}
      </div>
    </div>
  );
}
