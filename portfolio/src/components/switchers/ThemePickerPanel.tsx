import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { THEMES } from '../../constants/portfolio';
import type { ThemeModeClasses } from '../../hooks/useThemeMode';

type ThemeKey = keyof typeof THEMES;

type Props = {
  theme: ThemeKey;
  onSelect: (key: ThemeKey) => void;
  tc: ThemeModeClasses;
};

const ThemePickerPanel = ({ theme, onSelect, tc }: Props) => (
  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
    {(Object.entries(THEMES) as [ThemeKey, (typeof THEMES)[ThemeKey]][]).map(([key, t], i) => {
      const active = theme === key;
      return (
        <motion.button
          key={key}
          type="button"
          onClick={() => onSelect(key)}
          data-cursor="interactive"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.04, type: 'spring', stiffness: 300, damping: 22 }}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.96 }}
          className={`relative overflow-hidden rounded-2xl p-3 text-left touch-manipulation border transition-shadow ${
            active
              ? 'border-violet-400/60 shadow-[0_0_28px_rgba(139,92,246,0.35)]'
              : `${tc.border} ${tc.hoverSurface}`
          }`}
        >
          <motion.div
            className={`absolute inset-0 bg-gradient-to-br ${t.primary} opacity-20`}
            animate={{ opacity: active ? 0.35 : 0.18 }}
          />
          <div className={`relative h-9 rounded-xl bg-gradient-to-br ${t.primary} mb-2 shadow-inner`} />
          <div className={`relative flex items-center justify-between gap-1 ${tc.text}`}>
            <span className="text-[11px] font-semibold tracking-wide">{t.name}</span>
            {active && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20"
              >
                <Check size={12} className="text-white" strokeWidth={3} />
              </motion.span>
            )}
          </div>
          {active && (
            <motion.span
              layoutId="theme-picker-glow"
              className="pointer-events-none absolute -inset-px rounded-2xl ring-2 ring-violet-400/50"
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
        </motion.button>
      );
    })}
  </div>
);

export default ThemePickerPanel;
