import { motion } from 'framer-motion';
import { Check, Type } from 'lucide-react';
import { FONTS, type FontEntry } from '../../constants/portfolio';
import type { ThemeModeClasses } from '../../hooks/useThemeMode';

type Props = {
  fontIndex: number;
  onSelect: (index: number) => void;
  tc: ThemeModeClasses;
};

const FontPickerPanel = ({ fontIndex, onSelect, tc }: Props) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[min(52vh,360px)] overflow-y-auto scrollbar-none pr-0.5">
    {FONTS.map((font: FontEntry, i) => {
      const active = fontIndex === i;
      return (
        <motion.button
          key={font.id}
          type="button"
          onClick={() => onSelect(i)}
          data-cursor="interactive"
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.03 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`relative flex items-center gap-3 rounded-2xl px-3 py-2.5 text-left border touch-manipulation overflow-hidden ${
            active
              ? 'border-indigo-400/50 bg-indigo-500/10 shadow-[0_0_20px_rgba(99,102,241,0.2)]'
              : `${tc.border} ${tc.hoverSurface}`
          }`}
        >
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${tc.border} ${
              active ? 'bg-indigo-500/20' : 'bg-black/5'
            }`}
          >
            <Type size={16} className={active ? 'text-indigo-400' : tc.textSubtle} />
          </span>
          <span className="min-w-0 flex-1">
            <span className={`block text-[10px] font-mono uppercase tracking-widest ${tc.textFaint}`}>
              {font.category}
            </span>
            <span
              className={`block text-sm font-semibold truncate ${tc.text}`}
              style={{ fontFamily: font.family }}
            >
              {font.name}
            </span>
            <span
              className={`block text-lg leading-tight mt-0.5 ${tc.textMuted}`}
              style={{ fontFamily: font.family }}
            >
              Aa Bb 123
            </span>
          </span>
          {active && (
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="shrink-0 text-indigo-400">
              <Check size={16} strokeWidth={2.5} />
            </motion.span>
          )}
        </motion.button>
      );
    })}
  </div>
);

export default FontPickerPanel;
