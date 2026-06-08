import { useState } from 'react';

type LoginResponse =
  | { ok: true; token: string }
  | { ok: false; error: string };

function getApiBaseUrl() {
  return (import.meta as any).env?.VITE_API_BASE_URL ?? '';
}

export default function AdminLogin() {
  const apiBase = getApiBaseUrl();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${apiBase}/api/admin/login`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const json = (await res.json()) as LoginResponse;
      if (!json.ok) {
        setError(json.error || 'Login failed');
        return;
      }
      localStorage.setItem('admin_token', json.token);
      window.location.pathname = '/admin';
    } catch {
      setError('Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden w-full">
      <div className="pt-28 pb-20 px-6 sm:px-8 lg:px-12 max-w-3xl mx-auto">
        <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-transparent p-6 sm:p-8 shadow-[0_0_40px_rgba(0,212,170,0.08)]">
          <h1 className="text-3xl sm:text-4xl font-bold font-[Space_Grotesk]">Admin Login</h1>
          <p className="mt-2 text-white/40">Sign in to access admin features.</p>

          <form onSubmit={onSubmit} className="mt-8 space-y-4">
            <label className="block">
              <span className="text-sm text-white/60">Email</span>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
                className="mt-2 w-full rounded-xl border border-white/[0.10] bg-black/40 px-4 py-3 text-white outline-none focus:border-teal/40"
              />
            </label>

            <label className="block">
              <span className="text-sm text-white/60">Password</span>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                required
                className="mt-2 w-full rounded-xl border border-white/[0.10] bg-black/40 px-4 py-3 text-white outline-none focus:border-teal/40"
              />
            </label>

            {error ? (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                {error}
              </div>
            ) : null}

            <button
              disabled={loading}
              className="w-full px-5 py-3 rounded-full bg-gradient-to-r from-teal to-teal-dark text-black font-bold text-base tracking-wide leading-none hover:shadow-[0_0_30px_rgba(0,212,170,0.35)] transition-shadow duration-300 disabled:opacity-60"
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </button>

            <p className="text-xs text-white/35 pt-2">
              Admin credentials are configured on the server via environment variables.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

