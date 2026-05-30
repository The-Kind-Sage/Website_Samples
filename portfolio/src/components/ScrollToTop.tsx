import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import Magnetic from './interactive/Magnetic';

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <Magnetic strength={0.4} hoverScale={1.1} className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-4 z-[45] lg:bottom-8">
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            data-cursor="interactive"
            className="w-12 h-12 rounded-full glass border border-[var(--glass-border)] flex items-center justify-center hover:opacity-90 shadow-xl touch-manipulation text-[var(--text-primary)]"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        </Magnetic>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;
