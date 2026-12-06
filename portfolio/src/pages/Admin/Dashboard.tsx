import { useState, useEffect, useCallback } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Sun, Moon, Type as TypeIcon, LogOut } from 'lucide-react';
import {
  API_URL,
  checkHealth,
  fetchHome,
  saveHome,
  fetchAbout,
  saveAbout,
  fetchContact,
  saveContact,
  fetchSkills,
  saveSkill,
  deleteSkill,
  fetchProjects,
  saveProject,
  deleteProject,
  fetchExperience,
  saveExperience,
  deleteExperience,
  fetchMessages,
  deleteMessage,
} from '../../utils/api';
import { useAutoSave } from '../../hooks/useAutoSave';
import { HOME_DEFAULTS, ABOUT_DEFAULTS, CONTACT_DEFAULTS } from '../../constants/site';
import CvUpload from '../../components/admin/CvUpload';
import HomeImageUpload from '../../components/admin/HomeImageUpload';
import AboutImageUpload from '../../components/admin/AboutImageUpload';
import ProjectImageUpload from '../../components/admin/ProjectImageUpload';
import { API_ORIGIN } from '../../utils/api';
import { THEMES, FONTS } from '../../constants/portfolio';
import { useAppearance, type ThemeKey } from '../../hooks/useAppearance';

// --- Shared UI ---
const Input = ({ label, value, onChange, placeholder, type = 'text' }: any) => (
  <div className="space-y-1.5 flex-1">
    {label && <label className="text-[10px] font-mono uppercase tracking-widest text-white/40">{label}</label>}
    <input
      type={type}
      value={value ?? ''}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-indigo-500 focus:bg-indigo-500/5 outline-none transition-all placeholder:text-white/20"
    />
  </div>
);

const TextArea = ({ label, value, onChange, placeholder, rows = 4 }: any) => (
  <div className="space-y-1.5 w-full">
    {label && <label className="text-[10px] font-mono uppercase tracking-widest text-white/40">{label}</label>}
    <textarea
      value={value ?? ''}
      onChange={onChange}
      placeholder={placeholder}
      rows={rows}
      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-indigo-500 focus:bg-indigo-500/5 outline-none transition-all resize-none placeholder:text-white/20"
    />
  </div>
);

const Select = ({ label, value, onChange, options }: any) => (
  <div className="space-y-1.5 flex-1">
    {label && <label className="text-[10px] font-mono uppercase tracking-widest text-white/40">{label}</label>}
    <select
      value={value ?? ''}
      onChange={onChange}
      className="w-full bg-[#0A0A14] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-indigo-500 outline-none"
    >
      {options.map((opt: any) => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
  </div>
);

const Card = ({ children, className = '' }: any) => (
  <div className={`bg-[#0A0A14] border border-white/5 rounded-2xl p-6 ${className}`}>{children}</div>
);

const PageHeader = ({ title, subtitle }: any) => (
  <div className="mb-8">
    <h2 className="text-3xl font-black tracking-tighter text-white uppercase">{title}</h2>
    {subtitle && <p className="text-xs font-mono text-white/30 mt-1">{subtitle}</p>}
  </div>
);

const DeleteButton = ({ onClick }: any) => (
  <button onClick={onClick} className="p-2.5 bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded-xl transition-all">
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  </button>
);

const AddButton = ({ onClick, label = 'ADD NEW' }: any) => (
  <button onClick={onClick} className="flex items-center gap-2 border border-dashed border-white/20 hover:border-indigo-500 text-white/50 hover:text-indigo-400 px-5 py-2.5 rounded-xl text-sm transition-all">
    + {label}
  </button>
);

const Toast = ({ message, type }: any) => (
  <div className={`fixed bottom-6 right-6 z-50 px-6 py-4 rounded-2xl text-sm font-bold shadow-xl ${type === 'success' ? 'bg-emerald-600' : 'bg-red-600'}`}>
    {type === 'success' ? '✓' : '✕'} {message}
  </div>
);

const useToast = () => {
  const [toast, setToast] = useState<any>(null);
  const show = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };
  return { toast, show };
};

const GRADIENT_OPTIONS = [
  'from-violet-600 to-indigo-600',
  'from-cyan-600 to-teal-600',
  'from-amber-600 to-orange-600',
  'from-pink-600 to-rose-600',
  'from-violet-600 to-fuchsia-600',
  'from-emerald-600 to-green-600',
];

const ICON_OPTIONS = ['Code2', 'Rocket', 'Sparkles', 'Brain', 'Layers', 'Zap', 'Mail', 'Globe', 'Share2'];
const SOCIAL_ICON_OPTIONS = ['github', 'linkedin', 'twitter', 'website', 'email'];

// --- Appearance editor ---
const AppearanceEditor = () => {
  const { theme, fontIndex, isDark, setTheme, setFontIndex, setIsDark } = useAppearance();

  return (
    <div className="p-10 max-w-6xl space-y-8">
      <PageHeader title="APPEARANCE" subtitle="Theme, font & mode — saved to browser" />

      <Card>
        <h3 className="text-xs font-mono text-indigo-400 uppercase tracking-widest mb-4">Dark / Light Mode</h3>
        <div className="flex gap-4">
          <button
            onClick={() => setIsDark(true)}
            className={`flex-1 flex items-center gap-4 p-5 rounded-2xl border transition-all ${
              isDark ? 'border-indigo-500 bg-indigo-500/10' : 'border-white/10 bg-white/5'
            }`}
          >
            <Moon size={24} className={isDark ? 'text-indigo-400' : 'text-white/40'} />
            <div className="text-left">
              <div className="font-bold text-sm">Dark Mode</div>
              <div className="text-[10px] text-white/30 font-mono">Deep background</div>
            </div>
            {isDark && <Check size={18} className="ml-auto text-indigo-400" />}
          </button>
          <button
            onClick={() => setIsDark(false)}
            className={`flex-1 flex items-center gap-4 p-5 rounded-2xl border transition-all ${
              !isDark ? 'border-indigo-500 bg-indigo-500/10' : 'border-white/10 bg-white/5'
            }`}
          >
            <Sun size={24} className={!isDark ? 'text-amber-400' : 'text-white/40'} />
            <div className="text-left">
              <div className="font-bold text-sm">Light Mode</div>
              <div className="text-[10px] text-white/30 font-mono">Clean & bright</div>
            </div>
            {!isDark && <Check size={18} className="ml-auto text-indigo-400" />}
          </button>
        </div>
      </Card>

      <Card>
        <h3 className="text-xs font-mono text-indigo-400 uppercase tracking-widest mb-4">Accent Color Theme</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {(Object.entries(THEMES) as [ThemeKey, (typeof THEMES)[ThemeKey]][]).map(([key, t]) => {
            const active = theme === key;
            return (
              <button
                key={key}
                onClick={() => setTheme(key)}
                className={`relative overflow-hidden rounded-2xl p-4 text-left border transition-all ${
                  active ? 'border-indigo-500 bg-indigo-500/10 shadow-lg' : 'border-white/10 hover:border-white/20'
                }`}
              >
                <div className={`h-10 rounded-xl bg-gradient-to-br ${t.primary} mb-3`} />
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">{t.name}</span>
                  {active && <Check size={16} className="text-indigo-400" />}
                </div>
              </button>
            );
          })}
        </div>
      </Card>

      <Card>
        <h3 className="text-xs font-mono text-indigo-400 uppercase tracking-widest mb-4">Typography</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[400px] overflow-y-auto">
          {FONTS.map((font, i) => {
            const active = fontIndex === i;
            return (
              <button
                key={font.id}
                onClick={() => setFontIndex(i)}
                className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-left border transition-all ${
                  active ? 'border-indigo-500 bg-indigo-500/10' : 'border-white/10 hover:border-white/20'
                }`}
              >
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 ${active ? 'bg-indigo-500/20' : 'bg-white/5'}`}>
                  <TypeIcon size={16} className={active ? 'text-indigo-400' : 'text-white/40'} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] font-mono uppercase tracking-widest text-white/30">{font.category}</span>
                  <span className="block text-sm font-semibold" style={{ fontFamily: font.family }}>{font.name}</span>
                  <span className="block text-lg leading-tight mt-0.5 text-white/50" style={{ fontFamily: font.family }}>Aa Bb 123</span>
                </span>
                {active && <Check size={16} className="shrink-0 text-indigo-400" />}
              </button>
            );
          })}
        </div>
      </Card>

      <Card>
        <p className="text-xs text-white/30 font-mono">Changes save instantly to your browser. Open the portfolio in another tab to see the live preview.</p>
      </Card>
    </div>
  );
};

// --- Dashboard ---
const Dashboard = () => {
  const [stats, setStats] = useState({ projects: 0, skills: 0, experience: 0, messages: 0 });
  const [dbOk, setDbOk] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }

    checkHealth().then((h) => setDbOk(h.database === 'connected')).catch(() => setDbOk(false));
    Promise.all([fetchProjects(), fetchSkills(), fetchExperience(), fetchMessages()])
      .then(([p, s, e, m]) => {
        const pa = Array.isArray(p) ? p : [];
        const sa = Array.isArray(s) ? s : [];
        const ea = Array.isArray(e) ? e : [];
        const ma = Array.isArray(m) ? m : [];
        setStats({ projects: pa.length, skills: sa.length, experience: ea.length, messages: ma.length });
      })
      .catch(() => {});
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUsername');
    navigate('/admin/login');
  };

  const statCards = [
    { label: 'Projects', value: stats.projects, icon: '🚀' },
    { label: 'Skill Categories', value: stats.skills, icon: '⚡' },
    { label: 'Experience', value: stats.experience, icon: '💼' },
    { label: 'Messages', value: stats.messages, icon: '✉️' },
  ];

  return (
    <div className="p-10 space-y-10">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-5xl font-black tracking-tighter text-white">ROHIT CMS</h1>
          <p className="text-white/30 font-mono text-sm mt-2">Full CMS • Edits save automatically</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded-xl transition-all"
        >
          <LogOut size={18} />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-6">
        {statCards.map((s, i) => (
          <div key={i} className="bg-[#0A0A14] border border-white/5 rounded-3xl p-8">
            <div className="text-3xl mb-4">{s.icon}</div>
            <div className="text-4xl font-black text-white">{s.value}</div>
            <div className="text-[10px] font-mono text-white/30 uppercase tracking-widest mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        <Card>
          <h3 className="font-mono text-xs text-indigo-400 uppercase tracking-widest mb-4">Sections</h3>
          <div className="space-y-2">
            {[
              { label: 'Hero', path: '/admin/home' },
              { label: 'About', path: '/admin/about' },
              { label: 'Skills', path: '/admin/skills' },
              { label: 'Projects', path: '/admin/projects' },
              { label: 'Experience', path: '/admin/experience' },
              { label: 'Contact Page', path: '/admin/contact' },
              { label: 'Inbox', path: '/admin/messages' },
              { label: 'Appearance', path: '/admin/appearance' },
            ].map((item) => (
              <Link key={item.path} to={item.path} className="flex justify-between p-3 bg-white/5 rounded-xl hover:bg-white/10 text-sm text-white/60 hover:text-white">
                {item.label} <span>→</span>
              </Link>
            ))}
          </div>
        </Card>
        <Card>
          <h3 className="font-mono text-xs text-indigo-400 uppercase tracking-widest mb-4">System</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between p-3 bg-white/5 rounded-xl">
              <span className="text-white/60">API</span>
              <span className="text-emerald-500 font-mono text-[10px]">ONLINE</span>
            </div>
            <div className="flex justify-between p-3 bg-white/5 rounded-xl">
              <span className="text-white/60">MongoDB</span>
              <span className={`font-mono text-[10px] ${dbOk ? 'text-emerald-500' : 'text-amber-500'}`}>
                {dbOk ? 'CONNECTED' : 'DISCONNECTED'}
              </span>
            </div>
            <p className="text-[10px] font-mono text-white/20 pt-2">{API_URL}</p>
          </div>
        </Card>
      </div>
    </div>
  );
};

// --- Home ---
const defaultHome = { ...HOME_DEFAULTS, cvUrl: '', homeImage: '' };

const HomeEditor = () => {
  const [data, setData] = useState<any>(null);
  const { toast, show } = useToast();
  const persist = useCallback(async (d: any) => {
    const res = await saveHome(d);
    setData(res.data);
  }, []);
  useAutoSave(data, persist);

  useEffect(() => {
    fetchHome()
      .then((d) => setData(d || defaultHome))
      .catch(() => setData(defaultHome));
  }, []);

  if (!data) return <div className="p-10 text-indigo-400 font-mono animate-pulse">LOADING…</div>;

  return (
    <div className="p-10 max-w-6xl space-y-8">
      {toast && <Toast {...toast} />}
      <PageHeader title="HERO" subtitle="Hero section on the home page" />

      <Card>
        <Input label="Navbar Brand" value={data.navbarBrand} onChange={(e: any) => setData({ ...data, navbarBrand: e.target.value })} />
      </Card>

      <Card>
        <div className="grid grid-cols-2 gap-4">
          <Input label="Title Line 1" value={data.title} onChange={(e: any) => setData({ ...data, title: e.target.value })} />
          <Input label="Title Line 2 (gradient)" value={data.subtitle} onChange={(e: any) => setData({ ...data, subtitle: e.target.value })} />
        </div>
        <div className="mt-4">
          <TextArea label="Description" value={data.description} onChange={(e: any) => setData({ ...data, description: e.target.value })} />
        </div>
      </Card>

      <Card>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <Input label="Primary CTA" value={data.ctaPrimary} onChange={(e: any) => setData({ ...data, ctaPrimary: e.target.value })} />
          <Input label="Secondary CTA" value={data.ctaSecondary} onChange={(e: any) => setData({ ...data, ctaSecondary: e.target.value })} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div>
            <h3 className="text-xs font-mono text-indigo-400 uppercase tracking-widest mb-3">Homepage hero image</h3>
            <HomeImageUpload
              currentUrl={data.homeImage ? (data.homeImage.startsWith('http') ? data.homeImage : `${API_ORIGIN}${data.homeImage}`) : undefined}
              onUploaded={(imageUrl) => setData({ ...data, homeImage: imageUrl })}
              showToast={show}
            />
          </div>
          <div>
            <h3 className="text-xs font-mono text-indigo-400 uppercase tracking-widest mb-3">Resume / CV</h3>
            <CvUpload
              currentUrl={data.cvUrl ? (data.cvUrl.startsWith('http') ? data.cvUrl : `${API_ORIGIN}${data.cvUrl}`) : undefined}
              onUploaded={(cvUrl) => setData({ ...data, cvUrl })}
              showToast={show}
            />
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-white/5">
          <Input
            label="Or paste CV URL manually"
            value={data.cvUrl}
            onChange={(e: any) => setData({ ...data, cvUrl: e.target.value })}
            placeholder="https://... or /uploads/cv/resume.pdf"
          />
        </div>
      </Card>

      <Card>
        <div className="flex justify-between mb-4">
          <h3 className="text-xs font-mono text-indigo-400 uppercase">Stats</h3>
          <AddButton label="STAT" onClick={() => setData({ ...data, stats: [...(data.stats || []), { value: '0', label: 'NEW' }] })} />
        </div>
        <div className="grid grid-cols-3 gap-4">
          {(data.stats || []).map((stat: any, i: number) => (
            <div key={i} className="bg-white/5 p-4 rounded-xl space-y-2">
              <DeleteButton onClick={() => setData({ ...data, stats: data.stats.filter((_: any, idx: number) => idx !== i) })} />
              <Input label="Value" value={stat.value} onChange={(e: any) => { const s = [...data.stats]; s[i] = { ...s[i], value: e.target.value }; setData({ ...data, stats: s }); }} />
              <Input label="Label" value={stat.label} onChange={(e: any) => { const s = [...data.stats]; s[i] = { ...s[i], label: e.target.value }; setData({ ...data, stats: s }); }} />
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <div className="flex justify-between mb-4">
          <h3 className="text-xs font-mono text-indigo-400 uppercase">Floating Tech Badges</h3>
          <AddButton label="BADGE" onClick={() => setData({ ...data, techStack: [...(data.techStack || []), { icon: 'Code2', label: 'NEW', top: '50%', left: '50%', delay: 0 }] })} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          {(data.techStack || []).map((badge: any, i: number) => (
            <div key={i} className="bg-white/5 p-4 rounded-xl space-y-2 border border-white/5">
              <DeleteButton onClick={() => setData({ ...data, techStack: data.techStack.filter((_: any, idx: number) => idx !== i) })} />
              <Select label="Icon (Lucide)" value={badge.icon} onChange={(e: any) => { const t = [...data.techStack]; t[i] = { ...t[i], icon: e.target.value }; setData({ ...data, techStack: t }); }}
                options={ICON_OPTIONS.map((ic) => ({ value: ic, label: ic }))} />
              <Input label="Label" value={badge.label} onChange={(e: any) => { const t = [...data.techStack]; t[i] = { ...t[i], label: e.target.value }; setData({ ...data, techStack: t }); }} />
              <div className="flex gap-2">
                <Input label="Top" value={badge.top} onChange={(e: any) => { const t = [...data.techStack]; t[i] = { ...t[i], top: e.target.value }; setData({ ...data, techStack: t }); }} />
                <Input label="Left" value={badge.left} onChange={(e: any) => { const t = [...data.techStack]; t[i] = { ...t[i], left: e.target.value }; setData({ ...data, techStack: t }); }} />
                <Input label="Right" value={badge.right} onChange={(e: any) => { const t = [...data.techStack]; t[i] = { ...t[i], right: e.target.value }; setData({ ...data, techStack: t }); }} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

// --- About ---
const defaultAbout = {
  ...ABOUT_DEFAULTS,
  image: 'https://images.unsplash.com/photo-1498050108023-c5249fa4b8e0?w=900&h=1100&fit=crop&q=85',
};

const AboutEditor = () => {
  const [data, setData] = useState<any>(null);
  const { toast, show } = useToast();
  const persist = useCallback(async (d: any) => {
    const res = await saveAbout(d);
    const saved = (res as { data?: unknown })?.data ?? res;
    setData(saved);
  }, []);
  useAutoSave(data, persist);

  useEffect(() => {
    fetchAbout()
      .then((d) => setData(d && Object.keys(d).length ? { ...defaultAbout, ...d } : defaultAbout))
      .catch(() => setData(defaultAbout));
  }, []);

  if (!data) return <div className="p-10 text-indigo-400 font-mono animate-pulse">LOADING…</div>;

  return (
    <div className="p-10 max-w-6xl space-y-8">
      {toast && <Toast {...toast} />}
      <PageHeader title="ABOUT" subtitle="Public about section" />

      <div className="grid grid-cols-3 gap-8">
        <Card>
          <AboutImageUpload
            currentUrl={data.image}
            onUploaded={(imageUrl) => setData({ ...data, image: imageUrl })}
            showToast={show}
          />
          <div className="mt-4 pt-4 border-t border-white/5">
            <Input
              label="Or image URL"
              value={data.image}
              onChange={(e: any) => setData({ ...data, image: e.target.value })}
              placeholder="/uploads/images/about.jpg or https://..."
            />
            <p className="text-[10px] font-mono text-white/30 mt-2">
              Local file: put <code className="text-violet-400">coding.jpg</code> in{' '}
              <code className="text-violet-400">backend/uploads/images/</code> then use{' '}
              <code className="text-violet-400">/uploads/images/coding.jpg</code>
            </p>
          </div>
          <div className="mt-4 space-y-2">
            <Input label="Image Caption" value={data.imageCaption} onChange={(e: any) => setData({ ...data, imageCaption: e.target.value })} />
            <Input label="Image Subcaption" value={data.imageSubcaption} onChange={(e: any) => setData({ ...data, imageSubcaption: e.target.value })} />
          </div>
        </Card>

        <div className="col-span-2 space-y-6">
          <Card>
            <Input label="Section Badge" value={data.badge} onChange={(e: any) => setData({ ...data, badge: e.target.value })} />
            <div className="grid grid-cols-2 gap-4 mt-4">
              <Input label="Headline" value={data.headline} onChange={(e: any) => setData({ ...data, headline: e.target.value })} />
              <Input label="Headline Accent" value={data.headlineAccent} onChange={(e: any) => setData({ ...data, headlineAccent: e.target.value })} />
            </div>
            <div className="mt-4">
              <TextArea label="Bio" value={data.bio} onChange={(e: any) => setData({ ...data, bio: e.target.value })} rows={5} />
            </div>
          </Card>

          <Card>
            <div className="flex justify-between mb-4">
              <h3 className="text-xs font-mono text-indigo-400 uppercase">Trait Cards</h3>
              <AddButton label="TRAIT" onClick={() => setData({ ...data, traits: [...(data.traits || []), { icon: 'Code2', label: 'NEW', desc: '' }] })} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              {(data.traits || []).map((t: any, i: number) => (
                <div key={i} className="bg-white/5 p-4 rounded-xl space-y-2">
                  <DeleteButton onClick={() => setData({ ...data, traits: data.traits.filter((_: any, idx: number) => idx !== i) })} />
                  <Select label="Icon" value={t.icon} onChange={(e: any) => { const tr = [...data.traits]; tr[i] = { ...tr[i], icon: e.target.value }; setData({ ...data, traits: tr }); }}
                    options={ICON_OPTIONS.map((ic) => ({ value: ic, label: ic }))} />
                  <Input label="Label" value={t.label} onChange={(e: any) => { const tr = [...data.traits]; tr[i] = { ...tr[i], label: e.target.value }; setData({ ...data, traits: tr }); }} />
                  <Input label="Description" value={t.desc} onChange={(e: any) => { const tr = [...data.traits]; tr[i] = { ...tr[i], desc: e.target.value }; setData({ ...data, traits: tr }); }} />
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="text-xs font-mono text-indigo-400 uppercase mb-4">Profile Meta (optional)</h3>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Name" value={data.name} onChange={(e: any) => setData({ ...data, name: e.target.value })} />
              <Input label="Role" value={data.role} onChange={(e: any) => setData({ ...data, role: e.target.value })} />
              <Input label="Email" value={data.email} onChange={(e: any) => setData({ ...data, email: e.target.value })} />
              <Input label="Location" value={data.location} onChange={(e: any) => setData({ ...data, location: e.target.value })} />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

// --- Contact settings ---
const defaultContact = {
  ...CONTACT_DEFAULTS,
  socialLinks: [...CONTACT_DEFAULTS.socialLinks],
  stats: [...CONTACT_DEFAULTS.stats],
};

const ContactEditor = () => {
  const [data, setData] = useState<any>(null);
  const persist = useCallback(async (d: any) => {
    const res = await saveContact(d);
    setData(res.data);
  }, []);
  useAutoSave(data, persist);

  useEffect(() => {
    fetchContact().then((d) => setData(d || defaultContact)).catch(() => setData(defaultContact));
  }, []);

  if (!data) return <div className="p-10 text-indigo-400 font-mono animate-pulse">LOADING…</div>;

  return (
    <div className="p-10 max-w-6xl space-y-8">
      <PageHeader title="CONTACT PAGE" subtitle="Headline, CTA, social links, stats" />

      <Card>
        <Input label="Badge" value={data.badge} onChange={(e: any) => setData({ ...data, badge: e.target.value })} />
        <div className="grid grid-cols-2 gap-4 mt-4">
          <Input label="Title" value={data.title} onChange={(e: any) => setData({ ...data, title: e.target.value })} />
          <Input label="Title Accent" value={data.titleAccent} onChange={(e: any) => setData({ ...data, titleAccent: e.target.value })} />
        </div>
        <div className="mt-4">
          <TextArea label="Description" value={data.description} onChange={(e: any) => setData({ ...data, description: e.target.value })} />
        </div>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <Input label="Email" value={data.email} onChange={(e: any) => setData({ ...data, email: e.target.value })} />
          <Input label="CTA Button Text" value={data.ctaText} onChange={(e: any) => setData({ ...data, ctaText: e.target.value })} />
        </div>
      </Card>

      <Card>
        <div className="flex justify-between mb-4">
          <h3 className="text-xs font-mono text-indigo-400 uppercase">Social Links</h3>
          <AddButton label="LINK" onClick={() => setData({ ...data, socialLinks: [...(data.socialLinks || []), { label: 'GitHub', href: '', icon: 'github' }] })} />
        </div>
        <div className="space-y-4">
          {(data.socialLinks || []).map((link: any, i: number) => (
            <div key={i} className="flex gap-2 items-end bg-white/5 p-4 rounded-xl">
              <Input label="Label" value={link.label} onChange={(e: any) => { const l = [...data.socialLinks]; l[i] = { ...l[i], label: e.target.value }; setData({ ...data, socialLinks: l }); }} />
              <Input label="URL" value={link.href} onChange={(e: any) => { const l = [...data.socialLinks]; l[i] = { ...l[i], href: e.target.value }; setData({ ...data, socialLinks: l }); }} />
              <Select label="Platform" value={link.icon} onChange={(e: any) => { const l = [...data.socialLinks]; l[i] = { ...l[i], icon: e.target.value }; setData({ ...data, socialLinks: l }); }}
                options={SOCIAL_ICON_OPTIONS.map((ic) => ({ value: ic, label: ic }))} />
              <DeleteButton onClick={() => setData({ ...data, socialLinks: data.socialLinks.filter((_: any, idx: number) => idx !== i) })} />
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <div className="flex justify-between mb-4">
          <h3 className="text-xs font-mono text-indigo-400 uppercase">Contact Stats</h3>
          <AddButton label="STAT" onClick={() => setData({ ...data, stats: [...(data.stats || []), { label: 'NEW', value: '0', icon: 'Zap' }] })} />
        </div>
        <div className="grid grid-cols-3 gap-4">
          {(data.stats || []).map((s: any, i: number) => (
            <div key={i} className="bg-white/5 p-4 rounded-xl space-y-2">
              <DeleteButton onClick={() => setData({ ...data, stats: data.stats.filter((_: any, idx: number) => idx !== i) })} />
              <Select label="Icon" value={s.icon} onChange={(e: any) => { const st = [...data.stats]; st[i] = { ...st[i], icon: e.target.value }; setData({ ...data, stats: st }); }}
                options={ICON_OPTIONS.map((ic) => ({ value: ic, label: ic }))} />
              <Input label="Value" value={s.value} onChange={(e: any) => { const st = [...data.stats]; st[i] = { ...st[i], value: e.target.value }; setData({ ...data, stats: st }); }} />
              <Input label="Label" value={s.label} onChange={(e: any) => { const st = [...data.stats]; st[i] = { ...st[i], label: e.target.value }; setData({ ...data, stats: st }); }} />
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

// --- Skills ---
const SkillsEditor = () => {
  const [categories, setCategories] = useState<any[]>([]);

  const load = () => fetchSkills()
    .then((res) => setCategories(Array.isArray(res) ? res : []))
    .catch(() => setCategories([]));
  useEffect(() => { load(); }, []);

  return (
    <div className="p-10 max-w-6xl space-y-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-black text-white uppercase">SKILLS</h2>
          <p className="text-xs font-mono text-white/30 mt-1">Edit fields — each card saves automatically after you stop typing</p>
        </div>
        <AddButton label="CATEGORY" onClick={() => setCategories([...categories, { category: 'NEW', icon: '◈', skills: [], gradient: GRADIENT_OPTIONS[0] }])} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {categories.map((cat, cidx) => (
          <SkillCard
            key={cat._id || `new-${cidx}`}
            cat={cat}
            cidx={cidx}
            setCategories={setCategories}
            onDelete={async () => {
              if (cat._id) await deleteSkill(cat._id);
              setCategories((p) => p.filter((_, i) => i !== cidx));
            }}
          />
        ))}
      </div>
    </div>
  );
};

const SkillCard = ({ cat, cidx, setCategories, onDelete }: any) => {
  const [local, setLocal] = useState(cat);
  useEffect(() => setLocal(cat), [cat]);

  useAutoSave(local, async (d) => {
    const payload = { ...d, category: d.category || d.title };
    const res = await saveSkill(payload);
    setLocal(res.data);
    setCategories((prev: any[]) => prev.map((c, i) => (i === cidx ? res.data : c)));
  }, { enabled: !!(local.category || local.title) });

  const patch = (partial: any) => {
    const next = { ...local, ...partial };
    setLocal(next);
    setCategories((prev: any[]) => prev.map((c, i) => (i === cidx ? next : c)));
  };

  return (
    <Card>
      <div className="flex justify-end mb-2">
        <DeleteButton onClick={onDelete} />
      </div>
      <Input label="Icon" value={local.icon} onChange={(e: any) => patch({ icon: e.target.value })} />
      <Input label="Category" value={local.category} onChange={(e: any) => patch({ category: e.target.value })} />
      <Select label="Gradient" value={local.gradient} onChange={(e: any) => patch({ gradient: e.target.value })}
        options={GRADIENT_OPTIONS.map((g) => ({ value: g, label: g }))} />
      <div className="flex flex-wrap gap-2 mt-3 p-3 bg-white/5 rounded-xl min-h-[60px]">
        {(local.skills || []).map((skill: string, sidx: number) => (
          <span key={sidx} className="flex items-center gap-1 bg-white/10 px-3 py-1 rounded-lg text-xs">
            {skill}
            <button type="button" onClick={() => patch({ skills: local.skills.filter((_: any, i: number) => i !== sidx) })} className="text-red-400">✕</button>
          </span>
        ))}
      </div>
      <input
        placeholder="Add skill + Enter"
        className="w-full mt-2 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white outline-none"
        onKeyDown={(e: any) => {
          if (e.key === 'Enter' && e.target.value.trim()) {
            patch({ skills: [...(local.skills || []), e.target.value.trim()] });
            e.target.value = '';
          }
        }}
      />
    </Card>
  );
};

// --- Projects ---
const ProjectsEditor = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<any>({});
  const { toast, show } = useToast();

  const load = () => fetchProjects()
    .then((res) => setProjects(Array.isArray(res) ? res : []))
    .catch(() => setProjects([]));
  useEffect(() => { load(); }, []);

  const persist = useCallback(async (f: any) => {
    const res = await saveProject(f);
    return res.data;
  }, []);
  useAutoSave(editingId ? form : null, async (f) => {
    const saved = await persist(f);
    setForm(saved);
    if (editingId === 'new') {
      setEditingId(saved._id);
      load();
    }
  }, { enabled: !!editingId });

  const openNew = () => {
    setEditingId('new');
    setForm({ title: '', desc: '', image: '', tags: [], github: '', demo: '', gradient: GRADIENT_OPTIONS[0], featured: false });
  };

  return (
    <div className="p-10 max-w-6xl space-y-8">
      {toast && <Toast {...toast} />}
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-black text-white uppercase">PROJECTS</h2>
        <button onClick={openNew} className="bg-indigo-600 px-5 py-2.5 rounded-full text-sm font-bold">+ NEW PROJECT</button>
      </div>

      {editingId && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6">
          <div className="bg-[#0A0A14] border border-white/10 rounded-3xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex justify-between">
              <h3 className="text-xl font-black">{editingId === 'new' ? 'NEW PROJECT' : 'EDIT PROJECT'}</h3>
              <button onClick={() => { setEditingId(null); load(); }} className="text-white/40 hover:text-white">✕</button>
            </div>
            <Input label="Title" value={form.title} onChange={(e: any) => setForm({ ...form, title: e.target.value })} />
            <TextArea label="Description" value={form.desc} onChange={(e: any) => setForm({ ...form, desc: e.target.value })} />
            <div className="space-y-2 border border-white/5 bg-white/5 p-4 rounded-2xl">
              <label className="text-[10px] font-mono uppercase tracking-widest text-white/40 block">Project Cover Image</label>
              <ProjectImageUpload
                currentUrl={form.image ? (form.image.startsWith('http') ? form.image : `${API_ORIGIN}${form.image}`) : undefined}
                onUploaded={(imageUrl) => setForm({ ...form, image: imageUrl })}
                showToast={show}
              />
              <div className="mt-2 pt-2 border-t border-white/5">
                <Input label="Or enter Image URL manually" value={form.image} onChange={(e: any) => setForm({ ...form, image: e.target.value })} placeholder="https://... or /uploads/images/..." />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input label="GitHub" value={form.github} onChange={(e: any) => setForm({ ...form, github: e.target.value })} />
              <Input label="Live Demo URL" value={form.demo} onChange={(e: any) => setForm({ ...form, demo: e.target.value })} />
            </div>
            <Select label="Gradient" value={form.gradient} onChange={(e: any) => setForm({ ...form, gradient: e.target.value })}
              options={GRADIENT_OPTIONS.map((g) => ({ value: g, label: g }))} />
            <label className="flex items-center gap-2 text-sm text-white/60">
              <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="accent-indigo-500" />
              Featured project
            </label>
            <input
              placeholder="Tag + Enter"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white"
              onKeyDown={(e: any) => {
                if (e.key === 'Enter' && e.target.value.trim()) {
                  setForm({ ...form, tags: [...(form.tags || []), e.target.value.trim()] });
                  e.target.value = '';
                }
              }}
            />
            <div className="flex flex-wrap gap-2">
              {(form.tags || []).map((t: string, i: number) => (
                <span key={i} className="bg-indigo-500/20 px-3 py-1 rounded-lg text-xs flex gap-1">
                  {t}
                  <button type="button" onClick={() => setForm({ ...form, tags: form.tags.filter((_: any, idx: number) => idx !== i) })}>✕</button>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {projects.map((p) => (
          <div key={p._id} className="bg-[#0A0A14] border border-white/5 rounded-3xl overflow-hidden">
            {p.image && <img src={p.image} alt="" className="h-40 w-full object-cover" />}
            <div className="p-6">
              <h3 className="font-black text-lg">{p.title}</h3>
              <p className="text-white/40 text-sm line-clamp-2">{p.desc}</p>
              <div className="flex gap-2 mt-4">
                <button onClick={() => { setEditingId(p._id); setForm({ ...p }); }} className="flex-1 py-2 bg-indigo-600/20 text-indigo-400 rounded-xl text-sm font-bold">EDIT</button>
                <DeleteButton onClick={async () => { if (confirm('Delete?')) { await deleteProject(p._id); load(); show('Deleted', 'success'); } }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Experience ---
const ExperienceEditor = () => {
  const [list, setList] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<any>({});
  const { toast } = useToast();

  const load = () => fetchExperience()
    .then((res) => setList(Array.isArray(res) ? res : []))
    .catch(() => setList([]));
  useEffect(() => { load(); }, []);

  useAutoSave(editingId ? form : null, async (f) => {
    const res = await saveExperience(f);
    setForm(res.data);
    if (editingId === 'new') { setEditingId(res.data._id); load(); }
  }, { enabled: !!editingId });

  return (
    <div className="p-10 max-w-6xl space-y-8">
      {toast && <Toast {...toast} />}
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-black text-white uppercase">EXPERIENCE</h2>
        <button onClick={() => { setEditingId('new'); setForm({ company: '', role: '', duration: '', description: '', gradient: GRADIENT_OPTIONS[0], bullets: [], tech: [], stats: [] }); }} className="bg-indigo-600 px-5 py-2.5 rounded-full text-sm font-bold">+ ADD</button>
      </div>

      {editingId && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6">
          <div className="bg-[#0A0A14] border border-white/10 rounded-3xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-black">EXPERIENCE</h3>
              <button onClick={() => { setEditingId(null); load(); }} className="text-white/40 hover:text-white">✕</button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Company" value={form.company} onChange={(e: any) => setForm({ ...form, company: e.target.value })} />
              <Input label="Role" value={form.role} onChange={(e: any) => setForm({ ...form, role: e.target.value })} />
              <Input label="Duration" value={form.duration} onChange={(e: any) => setForm({ ...form, duration: e.target.value, year: e.target.value })} />
              <Select label="Gradient" value={form.gradient} onChange={(e: any) => setForm({ ...form, gradient: e.target.value })}
                options={GRADIENT_OPTIONS.map((g) => ({ value: g, label: g }))} />
            </div>
            <TextArea label="Description" value={form.description} onChange={(e: any) => setForm({ ...form, description: e.target.value })} />
            <AddButton label="STAT" onClick={() => setForm({ ...form, stats: [...(form.stats || []), { label: 'NEW', value: '0' }] })} />
            {(form.stats || []).map((s: any, i: number) => (
              <div key={i} className="flex gap-2">
                <Input label="Value" value={s.value} onChange={(e: any) => { const st = [...form.stats]; st[i].value = e.target.value; setForm({ ...form, stats: st }); }} />
                <Input label="Label" value={s.label} onChange={(e: any) => { const st = [...form.stats]; st[i].label = e.target.value; setForm({ ...form, stats: st }); }} />
                <DeleteButton onClick={() => setForm({ ...form, stats: form.stats.filter((_: any, idx: number) => idx !== i) })} />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-4">
        {list.map((item) => (
          <div key={item._id} className="bg-[#0A0A14] border border-white/5 rounded-2xl p-6 flex justify-between">
            <div>
              <h3 className="font-black">{item.role}</h3>
              <p className="text-indigo-400 text-sm">{item.company}</p>
              <p className="text-white/30 text-[10px] font-mono mt-1">{item.duration || item.year}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => { setEditingId(item._id); setForm({ ...item }); }} className="px-4 py-2 bg-indigo-600/20 text-indigo-400 rounded-xl text-sm font-bold">EDIT</button>
              <DeleteButton onClick={async () => { if (confirm('Delete?')) { await deleteExperience(item._id); load(); } }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Messages inbox ---
const MessagesManager = () => {
  const [msgs, setMsgs] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const { toast, show } = useToast();

  const load = () => fetchMessages()
    .then((res) => setMsgs(Array.isArray(res) ? res : []))
    .catch(() => setMsgs([]));
  useEffect(() => { load(); }, []);

  return (
    <div className="p-10 max-w-6xl space-y-8">
      {toast && <Toast {...toast} />}
      <PageHeader title="INBOX" subtitle={`${msgs.length} message(s)`} />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="space-y-3">
          {msgs.length === 0 && <p className="text-white/20 font-mono text-sm">No messages yet</p>}
          {msgs.map((m) => (
            <button key={m._id} onClick={() => setSelected(m)} className={`w-full text-left p-4 rounded-2xl border ${selected?._id === m._id ? 'border-indigo-500 bg-indigo-600/10' : 'border-white/5 bg-[#0A0A14]'}`}>
              <p className="font-bold text-sm">{m.name}</p>
              <p className="text-[10px] text-white/30">{m.email}</p>
              <p className="text-xs text-white/40 line-clamp-2 mt-2">{m.message}</p>
            </button>
          ))}
        </div>
        <div className="col-span-2">
          {selected ? (
            <Card>
              <h3 className="text-xl font-black">{selected.name}</h3>
              <p className="text-indigo-400 text-sm">{selected.email}</p>
              <p className="mt-4 text-white/70 whitespace-pre-wrap">{selected.message}</p>
              <div className="flex gap-3 mt-6">
                <a href={`mailto:${selected.email}`} className="flex-1 py-3 bg-indigo-600 rounded-xl text-center text-sm font-bold">REPLY</a>
                <button onClick={async () => { await deleteMessage(selected._id); setSelected(null); load(); show('Deleted', 'success'); }} className="px-6 py-3 bg-red-500/10 text-red-500 rounded-xl text-sm font-bold">DELETE</button>
              </div>
            </Card>
          ) : (
            <div className="h-48 flex items-center justify-center text-white/10 font-mono text-sm">SELECT A MESSAGE</div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Sidebar & layout ---
const Sidebar = () => {
  const location = useLocation();
  const links = [
    { path: '/admin', label: 'Dashboard', emoji: '⬡' },
    { path: '/admin/home', label: 'Hero', emoji: '⌂' },
    { path: '/admin/about', label: 'About', emoji: '◎' },
    { path: '/admin/skills', label: 'Skills', emoji: '⚡' },
    { path: '/admin/projects', label: 'Projects', emoji: '🚀' },
    { path: '/admin/experience', label: 'Experience', emoji: '💼' },
    { path: '/admin/contact', label: 'Contact Page', emoji: '📡' },
    { path: '/admin/messages', label: 'Inbox', emoji: '✉' },
    { path: '/admin/appearance', label: 'Appearance', emoji: '🎨' },
  ];

  return (
    <div className="w-72 bg-[#050508] border-r border-white/5 p-8 flex flex-col h-screen sticky top-0 shrink-0">
      <div className="mb-6">
        <h1 className="text-xs font-black tracking-[0.3em] text-white">ROHIT CMS</h1>
        <p className="text-[9px] font-mono text-white/30">Edits save automatically</p>
      </div>

      <Link
        to="/"
        className="flex items-center gap-3 px-4 py-3 mb-6 rounded-2xl text-sm font-bold bg-gradient-to-r from-violet-600/20 to-indigo-600/20 border border-violet-500/30 text-violet-200 hover:text-white hover:border-violet-400/50 hover:bg-violet-600/25 transition-all"
      >
        <ArrowLeft size={18} strokeWidth={2.5} />
        Back to portfolio
      </Link>

      <nav className="space-y-1 flex-1">
        {links.map((link) => {
          const active = location.pathname === link.path;
          return (
            <Link key={link.path} to={link.path} className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm ${active ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30' : 'text-white/40 hover:bg-white/5'}`}>
              <span>{link.emoji}</span>
              {link.label}
            </Link>
          );
        })}
      </nav>
      <p className="text-[10px] font-mono text-white/20">{API_URL}</p>
    </div>
  );
};

const AdminDashboard = () => (
  <div className="min-h-screen bg-[#030305] text-white flex flex-col lg:flex-row">
    <Sidebar />
    <div className="flex-1 min-h-0 flex flex-col">
      <div className="lg:hidden sticky top-0 z-20 flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#030305]/95 backdrop-blur-md">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-violet-300 hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to portfolio
        </Link>
      </div>
      <div className="flex-1 overflow-y-auto">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/home" element={<HomeEditor />} />
        <Route path="/about" element={<AboutEditor />} />
        <Route path="/skills" element={<SkillsEditor />} />
        <Route path="/projects" element={<ProjectsEditor />} />
        <Route path="/experience" element={<ExperienceEditor />} />
        <Route path="/contact" element={<ContactEditor />} />
        <Route path="/messages" element={<MessagesManager />} />
        <Route path="/appearance" element={<AppearanceEditor />} />
      </Routes>
      </div>
    </div>
  </div>
);

export default AdminDashboard;
