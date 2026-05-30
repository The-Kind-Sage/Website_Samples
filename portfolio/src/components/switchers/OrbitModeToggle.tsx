import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';

type Props = {
  isDark: boolean;
  onToggle: () => void;
  className?: string;
};

/** Animated sun / moon orbital toggle */
const OrbitModeToggle = ({ isDark, onToggle, className = '' }: Props) => (
  <motion.button
    type="button"
    onClick={onToggle}
    data-cursor="interactive"
    aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    whileHover={{ scale: 1.06 }}
    whileTap={{ scale: 0.92 }}
    className={`group relative h-11 w-[4.25rem] shrink-0 rounded-full p-1 touch-manipulation switcher-orbit ${className}`}
  >
    <motion.div
      className="absolute inset-0 rounded-full opacity-60"
      animate={{
        background: isDark
          ? 'linear-gradient(135deg, rgba(251,191,36,0.35), rgba(245,158,11,0.15))'
          : 'linear-gradient(135deg, rgba(99,102,241,0.35), rgba(139,92,246,0.2))',
      }}
      transition={{ duration: 0.5 }}
    />
    <motion.div
      className="absolute inset-[2px] rounded-full border border-white/10"
      style={{
        background: isDark ? 'rgba(15,23,42,0.85)' : 'rgba(255,255,255,0.92)',
      }}
    />
    <motion.span
      className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full shadow-lg"
      animate={{
        x: isDark ? 0 : 28,
        background: isDark
          ? 'linear-gradient(145deg, #fbbf24, #f59e0b)'
          : 'linear-gradient(145deg, #818cf8, #6366f1)',
        boxShadow: isDark
          ? '0 0 20px rgba(251,191,36,0.55), 0 4px 12px rgba(0,0,0,0.25)'
          : '0 0 20px rgba(99,102,241,0.45), 0 4px 12px rgba(99,102,241,0.2)',
      }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
    >
      <motion.span
        key={isDark ? 'sun' : 'moon'}
        initial={{ rotate: -40, opacity: 0, scale: 0.6 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 500, damping: 22 }}
        className="text-white"
      >
        {isDark ? <Sun size={17} strokeWidth={2.25} /> : <Moon size={17} strokeWidth={2.25} />}
      </motion.span>
    </motion.span>
    <motion.span
      className="pointer-events-none absolute inset-0 rounded-full"
      animate={{ rotate: isDark ? 0 : 180 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      style={{
        background:
          'conic-gradient(from 0deg, transparent, rgba(255,255,255,0.15), transparent, rgba(255,255,255,0.08), transparent)',
      }}
    />
  </motion.button>
);

export default OrbitModeToggle;
