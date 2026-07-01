import React, { useState } from 'react';
import { supabase } from '../supabase';
interface Props { onClose: () => void; }
export default function AuthModal({ onClose }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'login'|'signup'>('login');
  const [msg, setMsg] = useState('');
  async function submit() {
    const fn = mode === 'login' ? supabase.auth.signInWithPassword : supabase.auth.signUp;
    const { error } = await fn.call(supabase.auth, { email, password });
    if (error) setMsg(error.message);
    else { setMsg(mode==='signup' ? 'Check your email!' : 'Signed in!'); setTimeout(onClose, 1000); }
  }
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-80" onClick={e => e.stopPropagation()}>
        <h2 className="font-bold text-lg mb-4">{mode==='login'?'Sign In':'Create Account'}</h2>
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)}
          className="w-full mb-3 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm" />
        <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)}
          className="w-full mb-4 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm" />
        {msg && <p className="text-xs text-indigo-300 mb-3">{msg}</p>}
        <button onClick={submit} className="w-full bg-indigo-600 hover:bg-indigo-500 py-2 rounded-lg font-bold text-sm mb-3">
          {mode==='login'?'Sign In':'Sign Up'}
        </button>
        <p className="text-xs text-center text-gray-400">
          {mode==='login'?'No account?':'Have an account?'}{' '}
          <button onClick={() => setMode(mode==='login'?'signup':'login')} className="text-indigo-400 underline">
            {mode==='login'?'Sign Up':'Sign In'}
          </button>
        </p>
      </div>
    </div>
  );
}
