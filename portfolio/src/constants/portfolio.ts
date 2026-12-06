import {
  Home,
  User,
  Zap,
  FolderKanban,
  Briefcase,
  Mail,
  type LucideIcon,
} from 'lucide-react';

export type PortfolioSection = {
  id: string;
  label: string;
  shortLabel: string;
  color: string;
  icon: LucideIcon;
};

export const PORTFOLIO_SECTIONS: PortfolioSection[] = [
  { id: 'home', label: 'HOME', shortLabel: 'Home', color: 'from-violet-500 to-indigo-600', icon: Home },
  { id: 'about', label: 'ABOUT', shortLabel: 'About', color: 'from-slate-500 to-slate-600', icon: User },
  { id: 'skills', label: 'SKILLS', shortLabel: 'Skills', color: 'from-cyan-500 to-teal-600', icon: Zap },
  { id: 'projects', label: 'PROJECTS', shortLabel: 'Work', color: 'from-amber-500 to-orange-600', icon: FolderKanban },
  { id: 'experience', label: 'EXPERIENCE', shortLabel: 'Jobs', color: 'from-emerald-500 to-green-600', icon: Briefcase },
  { id: 'contact', label: 'CONTACT', shortLabel: 'Contact', color: 'from-indigo-500 to-purple-600', icon: Mail },
];

export const THEMES = {
  cosmic: { name: 'Violet', primary: 'from-violet-600 via-fuchsia-600 to-indigo-600', accent: '#8b5cf6', glow: 'shadow-[0_0_50px_rgba(139,92,246,0.5)]' },
  neon: { name: 'Cyan', primary: 'from-cyan-500 via-teal-500 to-emerald-500', accent: '#06b6d4', glow: 'shadow-[0_0_50px_rgba(6,182,212,0.5)]' },
  golden: { name: 'Amber', primary: 'from-amber-500 via-yellow-500 to-orange-500', accent: '#f59e0b', glow: 'shadow-[0_0_50px_rgba(245,158,11,0.5)]' },
  pink: { name: 'Rose', primary: 'from-pink-500 via-rose-500 to-purple-500', accent: '#ec4899', glow: 'shadow-[0_0_50px_rgba(236,72,153,0.5)]' },
  emerald: { name: 'Emerald', primary: 'from-emerald-600 via-green-600 to-teal-600', accent: '#059669', glow: 'shadow-[0_0_50px_rgba(5,150,105,0.5)]' },
  silver: { name: 'Slate', primary: 'from-slate-400 via-gray-500 to-zinc-600', accent: '#6b7280', glow: 'shadow-[0_0_50px_rgba(107,114,128,0.5)]' },
} as const;

export type FontEntry = {
  id: string;
  name: string;
  category: string;
  family: string;
  class: string;
};

export const HERO_HEADLINE_FONT = "'Space Grotesk', system-ui, sans-serif";

export const FONTS: FontEntry[] = [
  { id: 'inter', name: 'Inter', category: 'Sans', family: "'Inter', system-ui, sans-serif", class: 'font-sans' },
  { id: 'space', name: 'Space Grotesk', category: 'Display', family: "'Space Grotesk', sans-serif", class: 'font-display' },
  { id: 'orbitron', name: 'Inter Tight', category: 'Modern', family: "'Inter', system-ui, sans-serif", class: 'font-futuristic tracking-wide' },
  { id: 'jetbrains', name: 'JetBrains Mono', category: 'Mono', family: "'JetBrains Mono', monospace", class: 'font-mono' },
  { id: 'playfair', name: 'Playfair Display', category: 'Serif', family: "'Playfair Display', Georgia, serif", class: 'font-serif-display' },
  { id: 'poppins', name: 'Poppins', category: 'Sans', family: "'Poppins', sans-serif", class: 'font-poppins' },
  { id: 'rajdhani', name: 'Rajdhani', category: 'Tech', family: "'Rajdhani', sans-serif", class: 'font-rajdhani' },
  { id: 'outfit', name: 'Outfit', category: 'Modern', family: "'Outfit', sans-serif", class: 'font-outfit' },
  { id: 'cinzel', name: 'Cinzel', category: 'Elegant', family: "'Cinzel', serif", class: 'font-cinzel' },
];
