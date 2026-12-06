import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

const SectionBadge = ({
  dotClass,
  children,
}: {
  dotClass: string;
  children: ReactNode;
}) => (
  <motion.div
    className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full glass text-[10px] sm:text-[11px] font-mono tracking-widest max-w-full border border-[var(--glass-border)]"
    whileHover={{ scale: 1.04 }}
    transition={{ type: 'spring', stiffness: 400, damping: 22 }}
  >
    <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotClass}`} />
    <span className="truncate">{children}</span>
  </motion.div>
);

export default SectionBadge;
