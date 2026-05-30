import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Type, Settings, X, Sparkles } from 'lucide-react';
import type { PortfolioSection } from '../constants/portfolio';
import { THEMES } from '../constants/portfolio';
import type { ThemeModeClasses } from '../hooks/useThemeMode';
import OrbitModeToggle from './switchers/OrbitModeToggle';
import ThemePickerPanel from './switchers/ThemePickerPanel';
import FontPickerPanel from './switchers/FontPickerPanel';

type ThemeKey = keyof typeof THEMES;

type Panel = 'theme' | 'font' | null;

type Props = {
  sections: PortfolioSection[];
  activeSection: number;
  onNavigate: (index: number) => void;
  brand: string;
  isDark: boolean;
  onToggleDark: () => void;
  theme: ThemeKey;
  onThemeChange: (key: ThemeKey) => void;
  currentTheme: (typeof THEMES)[ThemeKey];
  fontIndex: number;
  fontName: string;
  onFontSelect: (index: number) => void;
  tc: ThemeModeClasses;
  accentGradient: string;
};

const SwitcherChip = ({
  active,
  onClick,
  label,
  icon: Icon,
  accent,
  tc,
  ariaLabel,
}: {
  active: boolean;
  onClick: () => void;
  label?: string;
  icon: typeof Palette;
  accent?: string;
  tc: ThemeModeClasses;
  ariaLabel: string;
}) => (
  <motion.button
    type="button"
    onClick={onClick}
    data-cursor="interactive"
    aria-label={ariaLabel}
    aria-expanded={active}
    whileHover={{ scale: 1.06, y: -1 }}
    whileTap={{ scale: 0.94 }}
    className={`switcher-chip relative flex items-center gap-2 rounded-xl sm:rounded-2xl px-2.5 sm:px-3 py-2.5 sm:py-3 glass touch-manipulation transition-shadow ${
      active
        ? 'ring-2 ring-violet-500/40 shadow-[0_0_24px_rgba(139,92,246,0.25)]'
        : tc.hoverSurface
    }`}
  >
    {active && (
      <motion.span
        layoutId="switcher-glow"
        className="absolute inset-0 rounded-xl sm:rounded-2xl opacity-30"
        style={{
          background: accent || 'linear-gradient(135deg, rgba(139,92,246,0.5), rgba(6,182,212,0.3))',
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
      />
    )}
    <Icon size={18} className={`relative z-10 ${active ? 'text-violet-400' : tc.text}`} strokeWidth={active ? 2.25 : 1.75} />
    {label && (
      <span className={`relative z-10 hidden md:block text-[11px] font-semibold tracking-wide ${tc.text}`}>
        {label}
      </span>
    )}
  </motion.button>
);

const PortfolioNav = ({
  sections,
  activeSection,
  onNavigate,
  brand,
  isDark,
  onToggleDark,
  theme,
  onThemeChange,
  currentTheme,
  fontIndex,
  fontName,
  onFontSelect,
  tc,
  accentGradient,
}: Props) => {
  const [panel, setPanel] = useState<Panel>(null);
  const hubRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!panel) return;
    const close = (e: MouseEvent) => {
      if (hubRef.current && !hubRef.current.contains(e.target as Node)) {
        setPanel(null);
      }
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [panel]);

  const togglePanel = (p: Panel) => setPanel((cur) => (cur === p ? null : p));

  const panelTitle = panel === 'theme' ? 'Accent color' : panel === 'font' ? 'Typography' : '';

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] sm:w-[calc(100%-2rem)] max-w-7xl glass rounded-2xl sm:rounded-[24px] px-3 sm:px-6 py-2.5 sm:py-4`}
      >
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onNavigate(0)}
            className="flex items-center gap-2 sm:gap-3 min-w-0 touch-manipulation"
          >
            <motion.div
              whileHover={{ rotate: 12, scale: 1.05 }}
              className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-xl sm:rounded-2xl bg-gradient-to-br ${accentGradient} flex items-center justify-center font-bold text-white text-sm shadow-lg`}
            >
              RC
            </motion.div>
            <span className={`font-futuristic font-bold tracking-widest text-xs sm:text-sm truncate ${tc.text}`}>
              {brand}
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-0.5 flex-1 justify-center max-w-2xl" aria-label="Main">
            {sections.map((section, i) => {
              const Icon = section.icon;
              const active = activeSection === i;
              return (
                <motion.button
                  key={section.id}
                  type="button"
                  onClick={() => onNavigate(i)}
                  data-cursor="interactive"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                  className={`relative px-3 py-2 rounded-2xl font-medium text-[11px] tracking-[0.1em] transition-colors touch-manipulation ${
                    active ? tc.navActive : tc.navIdle
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="nav-active"
                      className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${section.color} ${isDark ? 'opacity-20' : 'opacity-25'}`}
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative flex items-center gap-2">
                    <Icon size={16} strokeWidth={active ? 2.25 : 1.75} className="shrink-0" />
                    {section.label}
                  </span>
                </motion.button>
              );
            })}
          </nav>

          <div className="relative flex items-center gap-1.5 sm:gap-2 shrink-0" ref={hubRef}>
            <OrbitModeToggle isDark={isDark} onToggle={onToggleDark} />

            <SwitcherChip
              active={panel === 'theme'}
              onClick={() => togglePanel('theme')}
              label={currentTheme.name}
              icon={Palette}
              accent={`linear-gradient(135deg, ${currentTheme.accent}55, transparent)`}
              tc={tc}
              ariaLabel="Color themes"
            />

            <SwitcherChip
              active={panel === 'font'}
              onClick={() => togglePanel('font')}
              label={fontName}
              icon={Type}
              tc={tc}
              ariaLabel="Font picker"
            />

            <Link
              to="/admin"
              data-cursor="interactive"
              className={`switcher-chip p-2.5 sm:p-3 rounded-xl sm:rounded-2xl glass inline-flex touch-manipulation ${tc.hoverSurface}`}
              aria-label="Admin panel"
            >
              <Settings size={18} className={tc.text} />
            </Link>

            {/* Desktop dropdown hub */}
            <AnimatePresence>
              {panel && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                  className={`hidden lg:block absolute top-[calc(100%+0.5rem)] right-0 z-[60] glass rounded-2xl p-4 shadow-2xl border min-w-[300px] max-w-[380px] ${tc.border}`}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles size={14} className="text-violet-400" />
                    <p className={`text-[10px] font-mono uppercase tracking-widest ${tc.textSubtle}`}>{panelTitle}</p>
                  </div>
                  {panel === 'theme' && (
                    <ThemePickerPanel theme={theme} onSelect={(k) => { onThemeChange(k); setPanel(null); }} tc={tc} />
                  )}
                  {panel === 'font' && (
                    <FontPickerPanel fontIndex={fontIndex} onSelect={(i) => { onFontSelect(i); setPanel(null); }} tc={tc} />
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.header>

      {/* Mobile bottom sheet for theme + font */}
      <AnimatePresence>
        {panel && (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={`fixed inset-0 z-[55] lg:hidden ${tc.overlay}`}
              aria-label="Close panel"
              onClick={() => setPanel(null)}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className={`fixed bottom-0 left-0 right-0 z-[56] lg:hidden glass rounded-t-3xl p-6 pb-28 safe-bottom border-t ${tc.border}`}
            >
              <div className="flex justify-between items-center mb-4">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setPanel('theme')}
                    className={`px-3 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-widest ${
                      panel === 'theme' ? 'bg-violet-600/30 text-violet-300' : tc.textSubtle
                    }`}
                  >
                    Theme
                  </button>
                  <button
                    type="button"
                    onClick={() => setPanel('font')}
                    className={`px-3 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-widest ${
                      panel === 'font' ? 'bg-indigo-600/30 text-indigo-300' : tc.textSubtle
                    }`}
                  >
                    Font
                  </button>
                </div>
                <button type="button" onClick={() => setPanel(null)} aria-label="Close" className={tc.text}>
                  <X size={20} />
                </button>
              </div>
              {panel === 'theme' && (
                <ThemePickerPanel
                  theme={theme}
                  onSelect={(k) => {
                    onThemeChange(k);
                    setPanel(null);
                  }}
                  tc={tc}
                />
              )}
              {panel === 'font' && (
                <FontPickerPanel
                  fontIndex={fontIndex}
                  onSelect={(i) => {
                    onFontSelect(i);
                    setPanel(null);
                  }}
                  tc={tc}
                />
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default PortfolioNav;
