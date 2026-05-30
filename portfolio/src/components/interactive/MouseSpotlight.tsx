import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useIsTouchDevice } from '../../hooks/useMediaQuery';

type Props = {
  color?: string;
};

const MouseSpotlight = ({ color = 'rgba(139, 92, 246, 0.15)' }: Props) => {
  const isTouch = useIsTouchDevice();
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const xSpring = useSpring(x, { stiffness: 80, damping: 28 });
  const ySpring = useSpring(y, { stiffness: 80, damping: 28 });

  useEffect(() => {
    if (isTouch) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, [isTouch, x, y]);

  if (isTouch) return null;

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-[1]"
      aria-hidden
      style={{ x: xSpring, y: ySpring }}
    >
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 w-[min(90vw,720px)] h-[min(90vw,720px)] rounded-full blur-[100px]"
        style={{ background: `radial-gradient(circle, ${color} 0%, transparent 65%)` }}
      />
    </motion.div>
  );
};

export default MouseSpotlight;
