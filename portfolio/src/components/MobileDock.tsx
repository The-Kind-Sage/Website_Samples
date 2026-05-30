import { motion } from 'framer-motion';
import type { PortfolioSection } from '../constants/portfolio';

type Props = {
  sections: PortfolioSection[];
  activeIndex: number;
  onNavigate: (index: number) => void;
  isDark: boolean;
};

const MobileDock = ({ sections, activeIndex, onNavigate, isDark }: Props) => (
  <nav
    className={`fixed bottom-0 inset-x-0 z-[60] lg:hidden border-t glass safe-bottom ${isDark ? 'border-white/10' : 'border-slate-200/90'}`}
    aria-label="Section navigation"
  >
    <div className="flex items-stretch justify-around max-w-lg mx-auto px-1 pt-1">
      {sections.map((section, i) => {
        const Icon = section.icon;
        const active = activeIndex === i;
        return (
          <motion.button
            key={section.id}
            type="button"
            onClick={() => onNavigate(i)}
            aria-label={section.label}
            aria-current={active ? 'true' : undefined}
            whileTap={{ scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 500, damping: 28 }}
            className="relative flex flex-1 flex-col items-center justify-center gap-0.5 py-2 min-h-[56px] min-w-0 touch-manipulation"
          >
            {active && (
              <motion.div
                layoutId="dock-active"
                className={`absolute inset-x-1 inset-y-1 rounded-2xl bg-gradient-to-r ${section.color} ${isDark ? 'opacity-20' : 'opacity-30'}`}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <Icon
              size={22}
              strokeWidth={active ? 2.25 : 1.75}
              className={`relative z-10 transition-colors ${
                active
                  ? isDark
                    ? 'text-white'
                    : 'text-slate-900'
                  : isDark
                    ? 'text-white/45'
                    : 'text-slate-500'
              }`}
            />
            <span
              className={`relative z-10 text-[9px] font-medium tracking-wide truncate max-w-full px-0.5 ${
                active
                  ? isDark
                    ? 'text-white'
                    : 'text-slate-900'
                  : isDark
                    ? 'text-white/40'
                    : 'text-slate-500'
              }`}
            >
              {section.shortLabel}
            </span>
          </motion.button>
        );
      })}
    </div>
  </nav>
);

export default MobileDock;
