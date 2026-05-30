import { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useIsTouchDevice } from '../../hooks/useMediaQuery';

type Props = {
  children: ReactNode;
  className?: string;
  /** Pull strength toward cursor (0–1) */
  strength?: number;
  /** Extra scale on hover */
  hoverScale?: number;
};

const Magnetic = ({ children, className = '', strength = 0.32, hoverScale = 1.05 }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouchDevice();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xSpring = useSpring(x, { stiffness: 260, damping: 22 });
  const ySpring = useSpring(y, { stiffness: 260, damping: 22 });

  if (isTouch) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x: xSpring, y: ySpring }}
      data-cursor="interactive"
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
        y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileHover={{ scale: hoverScale }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 380, damping: 24 }}
    >
      {children}
    </motion.div>
  );
};

export default Magnetic;
