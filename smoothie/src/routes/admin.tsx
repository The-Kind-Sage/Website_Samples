import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

const API = import.meta.env.VITE_API_URL || "http://localhost:3002";

// ── helpers ───────────────────────────────────────────────────────────────────

function token() {
  return localStorage.getItem("ff_token") ?? "";
}

async function apiGet(path: string) {
  const r = await fetch(`${API}${path}`, {
    headers: { Authorization: `Bearer ${token()}` },
  });
  if (!r.ok) throw new Error(await r.text());
  return r.json();
}

async function apiPost(path: string, body: unknown) {
  const r = await fetch(`${API}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token()}`,
    },
    body: JSON.stringify(body),
  });
  if (!r.ok) throw new Error(await r.text());
  return r.json();
}

// ── types ─────────────────────────────────────────────────────────────────────

type ContentMap = Record<string, string>;
type Tab = "bowls" | "about" | "footer" | "password";

const FLAVOURS = ["blueberry", "strawberry", "chocolate", "blackberry"] as const;
const FLAVOUR_LABELS: Record<string, string> = {
  blueberry: "Blueberry",
  strawberry: "Strawberry",
  chocolate: "Chocolate",
  blackberry: "Blackberry",
};

// ── main ──────────────────────────────────────────────────────────────────────

function AdminPage() {
  const [authed, setAuthed] = useState(() => !!localStorage.getItem("ff_token"));
  return authed ? (
    <Dashboard onLogout={() => { localStorage.removeItem("ff_token"); setAuthed(false); }} />
  ) : (
    <AuthScreen onLogin={() => setAuthed(true)} />
  );
}

// ── Auth screen (login + signup tabs) ────────────────────────────────────────

function AuthScreen({ onLogin }: { onLogin: () => void }) {
  const [mode, setMode]         = useState<"login" | "signup">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm,  setConfirm]  = useState("");
  const [error,    setError]    = useState("");
  const [info,     setInfo]     = useState("");
  const [loading,  setLoading]  = useState(false);

  function switchMode(m: "login" | "signup") {
    setMode(m); setError(""); setInfo("");
    setUsername(""); setPassword(""); setConfirm("");
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setInfo(""); setLoading(true);
    try {
      const data = await apiPost("/api/auth/login", { username, password });
      localStorage.setItem("ff_token", data.token);
      onLogin();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      // Parse JSON error body if present
      try { const j = JSON.parse(msg); setError(j.error ?? msg); }
      catch { setError(msg); }
    } finally { setLoading(false); }
  }

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setInfo("");
    if (password !== confirm) { setError("Passwords don't match."); return; }
    if (password.length < 6)  { setError("Min 6 characters for password."); return; }
    setLoading(true);
    try {
      await apiPost("/api/auth/signup", { username, password });
      setInfo("Account created! Signing you in…");
      const data = await apiPost("/api/auth/login", { username, password });
      localStorage.setItem("ff_token", data.token);
      onLogin();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      try { const j = JSON.parse(msg); setError(j.error ?? msg); }
      catch { setError(msg); }
    } finally { setLoading(false); }
  }

  return (
    <>
      <style>{LOGIN_CSS}</style>
      <div className="login-wrap">
        <div className="login-card">
          <div className="login-logo">FRESHFRU</div>
          <p className="login-sub">Admin Panel</p>

          <div className="login-tabs">
            <button className={mode === "login"  ? "ltab active" : "ltab"} onClick={() => switchMode("login")}>Sign in</button>
            <button className={mode === "signup" ? "ltab active" : "ltab"} onClick={() => switchMode("signup")}>Create account</button>
          </div>

          {mode === "login" ? (
            <form onSubmit={handleLogin} className="login-form">
              <label>Username
                <input type="text" value={username} onChange={e => setUsername(e.target.value)} autoComplete="username" required />
              </label>
              <label>Password
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" required />
              </label>
              {error && <p className="login-error">{error}</p>}
              <button type="submit" disabled={loading}>{loading ? "Signing in…" : "Sign in"}</button>
            </form>
          ) : (
            <form onSubmit={handleSignup} className="login-form">
              <label>Username
                <input type="text" value={username} onChange={e => setUsername(e.target.value)} autoComplete="username" required />
              </label>
              <label>Password
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="new-password" required />
              </label>
              <label>Confirm password
                <input type="password" value={confirm} onChange={e => setConfirm(e.target.value)} autoComplete="new-password" required />
              </label>
              {error && <p className="login-error">{error}</p>}
              {info  && <p className="login-info">{info}</p>}
              <button type="submit" disabled={loading}>{loading ? "Creating…" : "Create account"}</button>
            </form>
          )}

          <a href="/" className="login-back">← Back to site</a>
        </div>
      </div>
    </>
  );
}

// ── Dashboard ─────────────────────────────────────────────────────────────────

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab]         = useState<Tab>("bowls");
  const [content, setContent] = useState<ContentMap>({});
  const [loading, setLoading] = useState(true);
  const [toast, setToast]     = useState("");

  useEffect(() => {
    apiGet("/api/admin/content")
      .then((rows: { key: string; value: string }[]) => {
        const map: ContentMap = {};
        for (const r of rows) map[r.key] = r.value;
        setContent(map);
      })
      .catch(() => onLogout())
      .finally(() => setLoading(false));
  }, []);

  function set(key: string, value: string) {
    setContent(c => ({ ...c, [key]: value }));
  }

  async function save(key: string, value: string) {
    try {
      await apiPost("/api/admin/content", { key, value });
      showToast("Saved ✓");
    } catch {
      showToast("Save failed ✗");
    }
  }

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  }

  const TABS: { id: Tab; label: string }[] = [
    { id: "bowls",    label: "Bowls" },
    { id: "about",    label: "About" },
    { id: "footer",   label: "Footer" },
    { id: "password", label: "Password" },
  ];

  return (
    <>
      <style>{DASH_CSS}</style>
      <div className="dash-wrap">
        <aside className="dash-side">
          <div className="dash-brand">FRESHFRU</div>
          <nav className="dash-nav">
            {TABS.map(t => (
              <button key={t.id} className={tab === t.id ? "dash-nav-item active" : "dash-nav-item"} onClick={() => setTab(t.id)}>
                {t.label}
              </button>
            ))}
          </nav>
          <button className="dash-logout" onClick={onLogout}>Sign out</button>
        </aside>

        <main className="dash-main">
          <div className="dash-header">
            <h1>{TABS.find(t => t.id === tab)?.label}</h1>
          </div>
          {loading ? (
            <div className="dash-loading">Loading…</div>
          ) : (
            <div className="dash-body">
              {tab === "bowls"    && <BowlsTab    content={content} set={set} save={save} />}
              {tab === "about"    && <AboutTab    content={content} set={set} save={save} />}
              {tab === "footer"   && <FooterTab   content={content} set={set} save={save} />}
              {tab === "password" && <PasswordTab showToast={showToast} onLogout={onLogout} />}
            </div>
          )}
        </main>

        {toast && <div className="dash-toast">{toast}</div>}
      </div>
    </>
  );
}

// ── Bowls tab ─────────────────────────────────────────────────────────────────

function BowlsTab({ content, set, save }: { content: ContentMap; set: (k: string, v: string) => void; save: (k: string, v: string) => void }) {
  return (
    <div className="tab-grid">
      {FLAVOURS.map(f => (
        <div key={f} className="tab-card">
          <div className="tab-card-title">{FLAVOUR_LABELS[f]}</div>
          <Field label="Name"        value={content[`slide.${f}.name`]  ?? ""} onChange={v => set(`slide.${f}.name`,  v)} onSave={v => save(`slide.${f}.name`,  v)} />
          <Field label="Description" textarea value={content[`slide.${f}.desc`]  ?? ""} onChange={v => set(`slide.${f}.desc`,  v)} onSave={v => save(`slide.${f}.desc`,  v)} />
          <Field label="Price"       value={content[`slide.${f}.price`] ?? ""} onChange={v => set(`slide.${f}.price`, v)} onSave={v => save(`slide.${f}.price`, v)} />
        </div>
      ))}
    </div>
  );
}

// ── About tab ─────────────────────────────────────────────────────────────────

function AboutTab({ content, set, save }: { content: ContentMap; set: (k: string, v: string) => void; save: (k: string, v: string) => void }) {
  return (
    <div className="tab-single">
      <Field label="Section Title" textarea value={content["about.title"] ?? ""} onChange={v => set("about.title", v)} onSave={v => save("about.title", v)} />
      <Field label="Body Text"     textarea value={content["about.body"]  ?? ""} onChange={v => set("about.body",  v)} onSave={v => save("about.body",  v)} />
      <div className="field-row">
        <Field label='Stat 1' value={content["about.stat1"] ?? ""} onChange={v => set("about.stat1", v)} onSave={v => save("about.stat1", v)} />
        <Field label='Stat 2' value={content["about.stat2"] ?? ""} onChange={v => set("about.stat2", v)} onSave={v => save("about.stat2", v)} />
        <Field label='Stat 3' value={content["about.stat3"] ?? ""} onChange={v => set("about.stat3", v)} onSave={v => save("about.stat3", v)} />
      </div>
    </div>
  );
}

// ── Footer tab ────────────────────────────────────────────────────────────────

function FooterTab({ content, set, save }: { content: ContentMap; set: (k: string, v: string) => void; save: (k: string, v: string) => void }) {
  return (
    <div className="tab-single">
      <Field label="Brand Name" value={content["footer.brand"]   ?? ""} onChange={v => set("footer.brand",   v)} onSave={v => save("footer.brand",   v)} />
      <Field label="Tagline"    value={content["footer.tagline"] ?? ""} onChange={v => set("footer.tagline", v)} onSave={v => save("footer.tagline", v)} />
      <Field label="Copyright"  value={content["footer.copy"]    ?? ""} onChange={v => set("footer.copy",    v)} onSave={v => save("footer.copy",    v)} />
    </div>
  );
}

// ── Password tab ──────────────────────────────────────────────────────────────

function PasswordTab({ showToast, onLogout }: { showToast: (m: string) => void; onLogout: () => void }) {
  const [current, setCurrent] = useState("");
  const [next,    setNext]    = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (next !== confirm) { showToast("Passwords don't match"); return; }
    if (next.length < 6)  { showToast("Min 6 characters"); return; }
    setLoading(true);
    try {
      await apiPost("/api/admin/change-password", { currentPassword: current, newPassword: next });
      showToast("Password changed. Please sign in again.");
      setTimeout(onLogout, 2000);
    } catch {
      showToast("Current password incorrect.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="tab-single" style={{ maxWidth: 420 }}>
      <form onSubmit={submit} className="pw-form">
        <label className="pw-label">Current password
          <input type="password" value={current} onChange={e => setCurrent(e.target.value)} required />
        </label>
        <label className="pw-label">New password
          <input type="password" value={next} onChange={e => setNext(e.target.value)} required minLength={6} />
        </label>
        <label className="pw-label">Confirm new password
          <input type="password" value={confirm} onChange={e => setConfirm(e.target.value)} required />
        </label>
        <button type="submit" className="pw-btn" disabled={loading}>{loading ? "Saving…" : "Update password"}</button>
      </form>
    </div>
  );
}

// ── Field ─────────────────────────────────────────────────────────────────────

function Field({ label, value, onChange, onSave, textarea = false }: {
  label: string; value: string;
  onChange: (v: string) => void; onSave: (v: string) => void;
  textarea?: boolean;
}) {
  const [dirty, setDirty] = useState(false);
  const orig = useRef(value);

  function handleChange(v: string) { onChange(v); setDirty(v !== orig.current); }
  async function handleSave() { await onSave(value); orig.current = value; setDirty(false); }

  return (
    <div className="field">
      <div className="field-label">{label}</div>
      {textarea
        ? <textarea value={value} onChange={e => handleChange(e.target.value)} rows={3} />
        : <input type="text" value={value} onChange={e => handleChange(e.target.value)} />
      }
      <button className={`field-save${dirty ? " dirty" : ""}`} onClick={handleSave} disabled={!dirty}>
        {dirty ? "Save" : "Saved"}
      </button>
    </div>
  );
}

// ── CSS ───────────────────────────────────────────────────────────────────────

const LOGIN_CSS = `
*, *::before, *::after { box-sizing: border-box; margin: 0; }
html, body { height: 100%; background: #0d0a1e; }

.login-wrap {
  min-height: 100vh; display: flex; align-items: center; justify-content: center;
  background: radial-gradient(ellipse at 50% 40%, #2e2055 0%, #0d0a1e 70%);
  font-family: 'Inter', system-ui, sans-serif;
}
.login-card {
  width: 100%; max-width: 400px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 20px; padding: 40px 36px;
  backdrop-filter: blur(20px);
}
.login-logo { font-weight: 700; font-size: 22px; letter-spacing: 0.2em; color: #fff; margin-bottom: 4px; text-align: center; }
.login-sub  { font-size: 13px; color: rgba(255,255,255,0.4); text-align: center; margin-bottom: 24px; }

.login-tabs {
  display: flex; gap: 4px;
  background: rgba(255,255,255,0.05); border-radius: 12px; padding: 4px;
  margin-bottom: 24px;
}
.ltab {
  flex: 1; padding: 9px; border: none; background: none; cursor: pointer;
  border-radius: 9px; font-size: 13px; font-weight: 500; color: rgba(255,255,255,0.45);
  transition: background 0.2s, color 0.2s;
}
.ltab:hover  { color: #fff; }
.ltab.active { background: rgba(255,255,255,0.12); color: #fff; }

.login-form { display: flex; flex-direction: column; gap: 14px; }
.login-form label { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: rgba(255,255,255,0.65); }
.login-form input {
  background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12);
  border-radius: 10px; padding: 11px 14px; color: #fff; font-size: 14px;
  outline: none; transition: border-color 0.2s;
}
.login-form input:focus { border-color: rgba(255,255,255,0.35); }
.login-error { font-size: 13px; color: #ff7b7b; word-break: break-word; }
.login-info  { font-size: 13px; color: #7bffb0; }
.login-form button {
  margin-top: 4px; padding: 13px; border-radius: 12px; border: none; cursor: pointer;
  background: #fff; color: #1c1840; font-size: 14px; font-weight: 600;
  transition: opacity 0.2s;
}
.login-form button:hover    { opacity: 0.9; }
.login-form button:disabled { opacity: 0.5; cursor: not-allowed; }
.login-back {
  display: block; text-align: center; margin-top: 20px;
  font-size: 13px; color: rgba(255,255,255,0.35); text-decoration: none;
}
.login-back:hover { color: rgba(255,255,255,0.65); }
`;

const DASH_CSS = `
*, *::before, *::after { box-sizing: border-box; margin: 0; }
html, body { height: 100%; background: #0d0a1e; }

.dash-wrap { display: flex; min-height: 100vh; font-family: 'Inter', system-ui, sans-serif; color: #fff; background: #0d0a1e; }

.dash-side {
  width: 220px; flex-shrink: 0;
  background: rgba(255,255,255,0.03);
  border-right: 1px solid rgba(255,255,255,0.07);
  display: flex; flex-direction: column; padding: 32px 16px 24px;
}
.dash-brand { font-size: 16px; font-weight: 700; letter-spacing: 0.2em; color: #fff; padding: 0 8px; margin-bottom: 32px; }
.dash-nav { display: flex; flex-direction: column; gap: 4px; flex: 1; }
.dash-nav-item {
  background: none; border: none; cursor: pointer; text-align: left;
  padding: 10px 12px; border-radius: 10px; font-size: 14px; color: rgba(255,255,255,0.55);
  transition: background 0.2s, color 0.2s;
}
.dash-nav-item:hover  { background: rgba(255,255,255,0.06); color: #fff; }
.dash-nav-item.active { background: rgba(255,255,255,0.1); color: #fff; font-weight: 500; }
.dash-logout {
  background: none; border: 1px solid rgba(255,255,255,0.1); cursor: pointer;
  color: rgba(255,255,255,0.4); font-size: 13px; padding: 9px 12px;
  border-radius: 10px; text-align: left; transition: color 0.2s, border-color 0.2s;
}
.dash-logout:hover { color: #fff; border-color: rgba(255,255,255,0.3); }

.dash-main { flex: 1; overflow-y: auto; padding: 40px 48px; }
.dash-header { margin-bottom: 32px; border-bottom: 1px solid rgba(255,255,255,0.07); padding-bottom: 20px; }
.dash-header h1 { font-size: 22px; font-weight: 600; }
.dash-loading { color: rgba(255,255,255,0.4); padding: 40px 0; }

.tab-grid   { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 20px; }
.tab-single { display: flex; flex-direction: column; gap: 20px; max-width: 680px; }
.tab-card   { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 22px 24px; display: flex; flex-direction: column; gap: 16px; }
.tab-card-title { font-size: 13px; font-weight: 600; letter-spacing: 0.12em; color: rgba(255,255,255,0.5); text-transform: uppercase; margin-bottom: 4px; }

.field { display: flex; flex-direction: column; gap: 6px; }
.field-label { font-size: 12px; color: rgba(255,255,255,0.5); letter-spacing: 0.04em; }
.field input, .field textarea {
  background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
  border-radius: 10px; padding: 10px 12px; color: #fff; font-size: 14px;
  outline: none; resize: vertical; font-family: inherit; transition: border-color 0.2s;
}
.field input:focus, .field textarea:focus { border-color: rgba(255,255,255,0.3); }
.field-save {
  align-self: flex-end; padding: 7px 18px; border-radius: 8px;
  background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.12);
  color: rgba(255,255,255,0.45); font-size: 12px; cursor: pointer;
  transition: background 0.2s, color 0.2s;
}
.field-save.dirty { background: #fff; color: #1c1840; border-color: #fff; font-weight: 600; }
.field-save:disabled { cursor: default; }

.field-row { display: flex; gap: 16px; flex-wrap: wrap; }
.field-row .field { flex: 1; min-width: 120px; }

.pw-form { display: flex; flex-direction: column; gap: 16px; }
.pw-label { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: rgba(255,255,255,0.6); }
.pw-label input { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 11px 14px; color: #fff; font-size: 14px; outline: none; }
.pw-label input:focus { border-color: rgba(255,255,255,0.3); }
.pw-btn { padding: 12px; border-radius: 12px; border: none; cursor: pointer; background: #fff; color: #1c1840; font-size: 14px; font-weight: 600; transition: opacity 0.2s; }
.pw-btn:hover    { opacity: 0.9; }
.pw-btn:disabled { opacity: 0.5; cursor: not-allowed; }

.dash-toast {
  position: fixed; bottom: 28px; left: 50%; transform: translateX(-50%);
  background: rgba(255,255,255,0.12); backdrop-filter: blur(16px);
  border: 1px solid rgba(255,255,255,0.15); border-radius: 999px;
  padding: 10px 22px; font-size: 13px; color: #fff;
  animation: fadeup 0.25s ease; z-index: 9999;
}
@keyframes fadeup { from { opacity: 0; transform: translateX(-50%) translateY(8px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }

@media (max-width: 640px) {
  .dash-side { width: 100%; flex-direction: row; flex-wrap: wrap; padding: 16px; }
  .dash-nav  { flex-direction: row; flex-wrap: wrap; }
  .dash-main { padding: 20px 16px; }
  .tab-grid  { grid-template-columns: 1fr; }
}
`;
