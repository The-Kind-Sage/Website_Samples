/** Public-site fallbacks */

export const DEFAULT_ABOUT_IMAGE =
  'https://images.unsplash.com/photo-1498050108023-c5249fa4b8e0?w=900&h=1100&fit=crop&q=85';

export const DEFAULT_TRAITS = [
  { icon: 'Brain', label: 'PROBLEM SOLVER', desc: 'Logical thinking' },
  { icon: 'Sparkles', label: 'FAST LEARNER', desc: 'Picks up new stacks quickly' },
  { icon: 'Zap', label: 'DETAIL-ORIENTED', desc: 'Quality-first work' },
  { icon: 'Code2', label: 'CLEAN CODE', desc: 'Maintainable projects' },
];

export const TRAIT_ICON_STYLES: Record<string, { gradient: string; glow: string }> = {
  Brain: {
    gradient: 'from-fuchsia-500 to-violet-600',
    glow: 'shadow-[0_8px_28px_rgba(192,38,211,0.5)]',
  },
  Sparkles: {
    gradient: 'from-sky-400 to-blue-600',
    glow: 'shadow-[0_8px_28px_rgba(56,189,248,0.5)]',
  },
  Zap: {
    gradient: 'from-yellow-400 to-orange-500',
    glow: 'shadow-[0_8px_28px_rgba(251,191,36,0.5)]',
  },
  Code2: {
    gradient: 'from-emerald-400 to-cyan-500',
    glow: 'shadow-[0_8px_28px_rgba(52,211,153,0.5)]',
  },
  Layers: {
    gradient: 'from-violet-500 to-indigo-600',
    glow: 'shadow-[0_8px_28px_rgba(139,92,246,0.5)]',
  },
  Rocket: {
    gradient: 'from-orange-400 to-amber-500',
    glow: 'shadow-[0_8px_28px_rgba(251,146,60,0.5)]',
  },
};

export const DEFAULT_SKILLS = [
  {
    category: 'FRONTEND',
    icon: '◈',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'HTML/CSS'],
    gradient: 'from-violet-500 via-fuchsia-500 to-purple-600',
    ring: 'ring-violet-500/30',
    glow: 'shadow-[0_0_48px_-8px_rgba(139,92,246,0.55)]',
  },
  {
    category: 'BACKEND',
    icon: '◆',
    skills: ['Node.js', 'Express', 'MongoDB', 'REST APIs', 'JWT'],
    gradient: 'from-cyan-500 via-teal-500 to-emerald-600',
    ring: 'ring-cyan-500/30',
    glow: 'shadow-[0_0_48px_-8px_rgba(6,182,212,0.5)]',
  },
  {
    category: 'TOOLS',
    icon: '◇',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Figma'],
    gradient: 'from-orange-500 via-red-500 to-rose-600',
    ring: 'ring-orange-500/30',
    glow: 'shadow-[0_0_48px_-8px_rgba(249,115,22,0.5)]',
  },
  {
    category: 'FUNDAMENTALS',
    icon: '◎',
    skills: ['DSA', 'OOP', 'DBMS', 'OS basics', 'Networking'],
    gradient: 'from-blue-500 via-indigo-500 to-violet-600',
    ring: 'ring-blue-500/30',
    glow: 'shadow-[0_0_48px_-8px_rgba(59,130,246,0.5)]',
  },
];

export const SKILL_GLOW_FALLBACK = 'shadow-[0_0_40px_-10px_rgba(139,92,246,0.4)]';
export const SKILL_RING_FALLBACK = 'ring-white/10';
