import { useRef } from 'react';
import { motion } from 'framer-motion';
import type { PortfolioSection } from '../constants/portfolio';
import type { ThemeModeClasses } from '../hooks/useThemeMode';
import OrbitModeToggle from './switchers/OrbitModeToggle';

type Props = {
  sections: PortfolioSection[];
  activeSection: number;
  onNavigate: (index: number) => void;
  brand: string;
  isDark: boolean;
  onToggleDark: () => void;
  tc: ThemeModeClasses;
  accentGradient: string;
};

const PortfolioNav = ({
  sections,
  activeSection,
  onNavigate,
  brand,
  isDark,
  onToggleDark,
  tc,
  accentGradient,
}: Props) => {
  const hubRef = useRef<HTMLDivElement>(null);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] sm:w-[calc(100%-2rem)] max-w-7xl glass rounded-2xl sm:rounded-[24px] px-3 sm:px-6 py-2.5 sm:py-4"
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
          <span className={`font-futuristic font-bold tracking-wide text-xs sm:text-sm truncate ${tc.text}`}>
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
        </div>
      </div>
    </motion.header>
  );
};

export default PortfolioNav;
