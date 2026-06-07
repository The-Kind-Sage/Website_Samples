import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Scene4() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.85, 1], [0, 1, 1, 0]);
  const spotlightOpacity = useTransform(scrollYProgress, [0.2, 0.5], [0, 1]);

  return (
    <section
      ref={ref}
      className="relative w-full min-h-[110vh] py-40 sm:py-56 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Spotlight cone */}
      <motion.div
        style={{ opacity: spotlightOpacity }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[50vw] max-w-[500px] h-full pointer-events-none"
      >
        <div
          className="w-full h-full"
          style={{
            background: 'linear-gradient(180deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 40%, transparent 80%)',
            clipPath: 'polygon(30% 0%, 70% 0%, 85% 100%, 15% 100%)',
          }}
        />
      </motion.div>

      <motion.div style={{ y, opacity, marginLeft: 'auto', marginRight: 'auto' }} className="relative z-10 flex flex-col items-center w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Scene label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-8 sm:mb-12 flex items-center justify-center gap-3"
        >
          <div className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent to-white/30" />
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-white/50 font-medium font-[Space_Grotesk]">
            Scene 04 — The Hero Lineup
          </span>
          <div className="h-px w-8 sm:w-12 bg-gradient-to-l from-transparent to-white/30" />
        </motion.div>

        {/* Hero product — FULL WIDTH */}
        <motion.div
          initial={{ y: 60, opacity: 0, scale: 0.85 }}
          whileInView={{ y: 0, opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full"
        >
          {/* Premium spotlight glow */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[50%] h-[40%] bg-white/[0.02] rounded-full blur-[100px]" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[30%] h-[30%] bg-teal/[0.04] rounded-full blur-[80px]" />
          </div>

          <img
            src="/images/hero-final.jpeg"
            alt="AURORA Hero Shot"
            className="w-full max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto h-auto object-contain drop-shadow-[0_40px_100px_rgba(0,0,0,0.8)]"
          />

          {/* Reflection */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[70%] h-16 sm:h-24 bg-gradient-to-b from-white/[0.02] to-transparent blur-sm rounded-full" />
        </motion.div>

        {/* Brand typography */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 sm:mt-28 text-center"
        >
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold font-[Space_Grotesk] tracking-tighter text-white leading-[0.9]">
            <span className="bg-gradient-to-r from-teal to-teal-glow bg-clip-text text-transparent">
              AURORA
            </span>
          </h1>
          <motion.p
            initial={{ opacity: 0, letterSpacing: '0.6em' }}
            whileInView={{ opacity: 1, letterSpacing: '0.3em' }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.8 }}
            className="text-base sm:text-lg md:text-xl text-white/45 font-light mt-4 sm:mt-6 uppercase tracking-[0.3em] font-[Space_Grotesk]"
          >
            Sound Unbound
          </motion.p>
        </motion.div>

        {/* Pre-order CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-12 sm:mt-20 flex flex-col sm:flex-row gap-4 sm:gap-5 items-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 50px rgba(0,212,170,0.3)' }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-10 py-4 rounded-full bg-gradient-to-r from-teal to-teal-dark text-black font-bold text-sm sm:text-base tracking-wide"
          >
            Pre-Order Now — $299
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-10 py-4 rounded-full border border-white/10 text-white/50 font-medium text-sm sm:text-base hover:bg-white/5 transition-colors"
          >
            Watch Full Animation
          </motion.button>
        </motion.div>

        {/* Camera metadata */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2 }}
          className="mt-20 sm:mt-28 flex flex-wrap items-center justify-center gap-4 sm:gap-8"
        >
          {[
            { icon: (<svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/></svg>), label: 'Premium Spotlight', color: 'text-white/30' },
            { icon: (<svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>), label: 'Symmetrical', color: 'text-white/30' },
            { icon: (<svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>), label: 'Eye-Level', color: 'text-white/30' },
            { icon: (<svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>), label: '0:11 — 0:15', color: 'text-white/30' },
          ].map((item, i) => (
            <span key={i} className={`flex items-center gap-2 text-[10px] sm:text-xs ${item.color} font-mono`}>
              {item.icon}
              {item.label}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
