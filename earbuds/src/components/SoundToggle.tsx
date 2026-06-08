import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SoundToggle() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [showHint, setShowHint] = useState(true);

  // Auto-hide hint after 6 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 6000);
    return () => clearTimeout(timer);
  }, []);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
    setShowHint(false);
  }

  return (
    <>
      <audio ref={audioRef} src="/music/music.mp3" loop preload="none" />

      <motion.button
        onClick={toggle}
        onMouseEnter={() => setShowHint(true)}
        onMouseLeave={() => { if (playing) setShowHint(false); }}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 2 }}
        className="fixed right-4 sm:right-6 top-1/2 -translate-y-1/2 z-50 flex items-center gap-2.5 group cursor-pointer"
      >
        {/* Label */}
        <AnimatePresence>
          {showHint && !playing && (
            <motion.span
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.3 }}
              className="text-[10px] sm:text-[11px] text-white/40 font-[Space_Grotesk] leading-none whitespace-nowrap hidden sm:block"
            >
              Click here to play music
            </motion.span>
          )}
        </AnimatePresence>

        {/* Icon container */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="relative w-10 h-10 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-sm flex items-center justify-center transition-colors duration-300 hover:border-teal/30 hover:bg-teal/[0.06]"
        >
          {/* Animated pulse ring when playing */}
          {playing && (
            <motion.div
              className="absolute inset-0 rounded-full border border-teal/30"
              animate={{ scale: [1, 1.4], opacity: [0.5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}

          {/* Sound on icon */}
          {playing ? (
            <svg className="w-4 h-4 text-teal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 010 7.07" />
              <path d="M19.07 4.93a10 10 0 010 14.14" />
            </svg>
          ) : (
            /* Muted icon */
            <svg className="w-4 h-4 text-white/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          )}
        </motion.div>
      </motion.button>
    </>
  );
}
