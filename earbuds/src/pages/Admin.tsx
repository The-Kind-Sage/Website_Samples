import { useEffect, useMemo, useState } from 'react';

type AdminMeResponse =
  | { ok: true; admin: { email: string; role: string } }
  | { ok: false; error: string };

type AdminSummaryResponse =
  | { ok: true; summary: Record<string, unknown> }
  | { ok: false; error: string };

function getApiBaseUrl() {
  return (import.meta as any).env?.VITE_API_BASE_URL ?? '';
}

export default function Admin() {
  const apiBase = getApiBaseUrl();

  const [token, setToken] = useState<string>(() => {
    try {
      return localStorage.getItem('admin_token') || '';
    } catch {
      return '';
    }
  });

  const [me, setMe] = useState<AdminMeResponse | null>(null);
  const [summary, setSummary] = useState<AdminSummaryResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const authHeader = useMemo(() => {
    if (!token) return null;
    return { Authorization: `Bearer ${token}` };
  }, [token]);

  useEffect(() => {
    async function load() {
      if (!token) return;
      setLoading(true);
      try {
        const meRes = await fetch(`${apiBase}/api/admin/me`, {
          headers: { ...(authHeader || {}) },
        });
        const meJson = (await meRes.json()) as AdminMeResponse;
        setMe(meJson);

        const sRes = await fetch(`${apiBase}/api/admin/summary`, {
          headers: { ...(authHeader || {}) },
        });
        const sJson = (await sRes.json()) as AdminSummaryResponse;
        setSummary(sJson);
      } catch (e) {
        setMe({ ok: false, error: 'Failed to load' });
        setSummary({ ok: false, error: 'Failed to load' });
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [apiBase, authHeader, token]);

  function logout() {
    try {
      localStorage.removeItem('admin_token');
    } catch {
      // ignore
    }
    setToken('');
    setMe(null);
    setSummary(null);
  }

  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden w-full">
      <div className="pt-28 pb-20 px-6 sm:px-8 lg:px-12 max-w-3xl mx-auto">
        <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-transparent p-6 sm:p-8 shadow-[0_0_40px_rgba(0,212,170,0.08)]">
          <h1 className="text-3xl sm:text-4xl font-bold font-[Space_Grotesk]">
            Admin
          </h1>
          <p className="mt-2 text-white/40">
            Protected area. Login token is stored in your browser.
          </p>

          {!token ? (
            <div className="mt-8 rounded-xl border border-white/[0.08] bg-black/40 p-6">
              <h2 className="text-lg font-semibold">Not logged in</h2>
              <p className="text-white/40 mt-2">
                Use the login page: <span className="text-teal">/admin</span>
              </p>
            </div>
          ) : (
            <div className="mt-8 space-y-6">
              <div className="rounded-xl border border-white/[0.08] bg-black/40 p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold">Session</h2>
                    {me?.ok ? (
                      <p className="text-white/60 mt-2">
                        {me.admin.email} · {me.admin.role}
                      </p>
                    ) : (
                      <p className="text-white/40 mt-2">
                        {loading ? 'Loading...' : (me && 'error' in me ? me.error : '—')}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={logout}
                    className="px-4 py-2 rounded-full border border-white/10 text-white/70 hover:text-white hover:border-white/20 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-black/40 p-6">
                <h2 className="text-lg font-semibold">Summary</h2>
                <div className="mt-3 text-sm text-white/50">
                  {summary?.ok ? (
                    <pre className="whitespace-pre-wrap break-words">{JSON.stringify(summary.summary, null, 2)}</pre>
                  ) : (
                    <p>
                      {loading ? 'Loading...' : (summary && 'error' in summary ? summary.error : '—')}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

