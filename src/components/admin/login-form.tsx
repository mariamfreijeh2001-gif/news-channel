'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserSupabase } from '@/lib/supabase/client';

export function LoginForm({ next }: { next: string }) {
  const router = useRouter();
  const [mode, setMode] = useState<'password' | 'magic'>('password');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [state, setState] = useState<'idle' | 'busy' | 'sent' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState('busy');
    const supabase = createBrowserSupabase();
    if (mode === 'password') {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setState('error');
        setMessage(error.message);
        return;
      }
      router.replace(next.startsWith('/admin') ? next : '/admin');
      router.refresh();
    } else {
      const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: `${window.location.origin}/admin/auth/callback?next=${encodeURIComponent(next)}` } });
      if (error) {
        setState('error');
        setMessage(error.message);
        return;
      }
      setState('sent');
    }
  }

  if (state === 'sent') return <p className="mt-6 border border-success p-3 text-sm text-success">Check your inbox for a sign-in link.</p>;
  const input = 'mt-1 w-full border border-rule bg-paper px-3 py-2 text-sm focus:border-ink focus:outline-none';
  return (
    <form onSubmit={submit} className="mt-6 space-y-4">
      <label className="block text-sm">
        <span className="font-semibold">Email</span>
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={input} autoComplete="username" />
      </label>
      {mode === 'password' ? (
        <label className="block text-sm">
          <span className="font-semibold">Password</span>
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className={input} autoComplete="current-password" />
        </label>
      ) : null}
      {state === 'error' ? <p className="text-sm text-accent">{message}</p> : null}
      <button type="submit" disabled={state === 'busy'} className="w-full bg-ink px-4 py-2 text-sm font-semibold text-paper hover:bg-accent disabled:opacity-60">
        {state === 'busy' ? 'Please wait…' : mode === 'password' ? 'Sign in' : 'Email me a link'}
      </button>
      <button type="button" onClick={() => setMode(mode === 'password' ? 'magic' : 'password')} className="w-full text-center text-sm text-muted hover:text-accent">
        {mode === 'password' ? 'Use a magic link instead' : 'Use a password instead'}
      </button>
    </form>
  );
}
