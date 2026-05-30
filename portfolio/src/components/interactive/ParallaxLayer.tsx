import { useRef, type ReactNode, type CSSProperties } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useIsTouchDevice } from '../../hooks/useMediaQuery';

type Props = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  depth?: number;
};

/** Subtle float toward cursor — good for hero badges */
const ParallaxLayer = ({ children, className = '', style, depth = 0.04 }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouchDevice();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xSpring = useSpring(x, { stiffness: 120, damping: 20 });
  const ySpring = useSpring(y, { stiffness: 120, damping: 20 });

  if (isTouch) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ ...style, x: xSpring, y: ySpring }}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        x.set((e.clientX - cx) * depth);
        y.set((e.clientY - cy) * depth);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
};

export default ParallaxLayer;
