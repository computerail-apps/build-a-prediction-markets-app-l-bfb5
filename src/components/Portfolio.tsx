import React, { useEffect, useState } from 'react';
import { supabase } from '../supabase';
import { Position } from '../types';
export default function Portfolio() {
  const [positions, setPositions] = useState<Position[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (!user) { setLoading(false); return; }
      const { data } = await supabase.from('positions').select('*').eq('user_id', user.id);
      setPositions(data || []);
      setLoading(false);
    });
  }, []);
  if (loading) return <p className="text-gray-400">Loading...</p>;
  if (!positions.length) return <p className="text-gray-400">No positions yet. Start trading!</p>;
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Your Portfolio</h2>
      <div className="space-y-3">
        {positions.map(p => (
          <div key={p.id} className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex justify-between items-center">
            <div>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                p.side==='YES' ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'}`}>{p.side}</span>
              <p className="text-sm mt-1 text-gray-300">{p.shares} shares</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">Avg price</p>
              <p className="font-bold text-indigo-300">{Math.round(p.avg_price*100)}¢</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
