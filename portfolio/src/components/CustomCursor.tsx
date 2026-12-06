import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useIsTouchDevice } from '../hooks/useMediaQuery';

const CustomCursor: React.FC<{ theme: string; isDark: boolean }> = ({ theme, isDark }) => {
  const isTouch = useIsTouchDevice();
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);
  const trailingXSpring = useSpring(cursorX, { damping: 30, stiffness: 200 });
  const trailingYSpring = useSpring(cursorY, { damping: 30, stiffness: 200 });

  useEffect(() => {
    if (isTouch) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setIsHovering(!!target.closest('button, a, [data-cursor="interactive"]'));
    };

    const handleMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget || !(e.relatedTarget as HTMLElement).closest('button, a, [data-cursor="interactive"]')) {
        setIsHovering(false);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOut);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [cursorX, cursorY, isTouch]);

  if (isTouch) return null;

  const themeColors = {
    cosmic: isDark ? 'rgba(139, 92, 246, 0.9)' : 'rgba(99, 102, 241, 0.9)',
    neon: isDark ? 'rgba(6, 182, 212, 0.9)' : 'rgba(14, 165, 233, 0.9)',
    golden: isDark ? 'rgba(251, 191, 36, 0.9)' : 'rgba(245, 158, 11, 0.9)',
    pink: isDark ? 'rgba(236, 72, 153, 0.9)' : 'rgba(219, 39, 119, 0.9)',
  };

  const cursorColor = themeColors[theme as keyof typeof themeColors] || themeColors.cosmic;

  return (
    <>
      {/* Main cursor ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          borderColor: cursorColor,
          borderWidth: isHovering ? '3px' : '2px',
          scale: isClicking ? 0.8 : isHovering ? 1.5 : 1,
        }}
        animate={{
          borderWidth: isHovering ? '3px' : '2px',
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      >
        <div className="absolute inset-2 rounded-full bg-white" style={{ opacity: 0.9 }} />
      </motion.div>

      {/* Trailing glow */}
      <motion.div
        className="fixed top-0 left-0 w-16 h-16 rounded-full pointer-events-none z-[9998] blur-xl"
        style={{
          x: trailingXSpring,
          y: trailingYSpring,
          background: `radial-gradient(circle, ${cursorColor} 0%, transparent 70%)`,
          scale: isHovering ? 2 : 1.2,
          opacity: isHovering ? 0.6 : 0.3,
        }}
      />

      {/* Dot in center */}
      <motion.div
        className="fixed top-0 left-0 w-1 h-1 bg-white rounded-full pointer-events-none z-[10000] mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: 15,
          translateY: 15,
          opacity: 1,
        }}
      />
    </>
  );
};

export default CustomCursor;
