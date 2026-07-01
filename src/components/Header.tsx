import React, { useEffect, useState } from 'react';
import { supabase } from '../supabase';
interface Props { tab: string; setTab: (t: any) => void; onAuth: () => void; }
export default function Header({ tab, setTab, onAuth }: Props) {
  const [user, setUser] = useState<any>(null);
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    supabase.auth.onAuthStateChange((_, s) => setUser(s?.user ?? null));
  }, []);
  return (
    <header className="bg-gray-900 border-b border-gray-800 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-6">
        <span className="text-xl font-bold text-indigo-400">PredictX</span>
        {['markets','portfolio'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`capitalize text-sm font-medium px-3 py-1 rounded-full transition ${
              tab===t ? 'bg-indigo-600 text-white' : 'text-gray-400 hover:text-white'}`}>{t}</button>
        ))}
      </div>
      {user ? <span className="text-xs text-gray-400">{user.email}</span>
        : <button onClick={onAuth} className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm px-4 py-1.5 rounded-lg">Sign In</button>}
    </header>
  );
}
