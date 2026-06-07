import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Scene2() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={ref}
      id="scene2"
      className="relative w-full min-h-[110vh] py-40 sm:py-56 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Ambient lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] right-0 w-[45vw] h-[45vw] max-w-[600px] max-h-[600px] bg-teal/[0.05] rounded-full blur-[200px]" />
        <div className="absolute bottom-[20%] left-0 w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-cyber-orange/[0.05] rounded-full blur-[200px]" />
      </div>

      <motion.div style={{ y, opacity, marginLeft: 'auto', marginRight: 'auto' }} className="relative z-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        {/* Scene label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-8 sm:mb-12 flex items-center gap-3 justify-center"
        >
          <div className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent to-cyber-orange" />
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-cyber-orange/70 font-medium font-[Space_Grotesk]">
            Scene 02 — The Levitation & Split
          </span>
          <div className="h-px w-8 sm:w-12 bg-gradient-to-l from-transparent to-cyber-orange" />
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-[Space_Grotesk] tracking-tight text-center mb-8 sm:mb-12"
        >
          <span className="text-white">Engineered </span>
          <span className="bg-gradient-to-r from-cyber-orange to-copper-light bg-clip-text text-transparent">Beyond</span>
          <br className="hidden sm:block" />
          <span className="text-white"> the Surface</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-white/40 text-sm sm:text-base leading-relaxed text-center max-w-xl mx-auto mb-20 sm:mb-28 px-4"
        >
          Driven by invisible magnetic force, the earbuds levitate from the case.
          The translucent shell separates mid-air, revealing copper drivers and precision microchips.
        </motion.p>

        {/* Two-panel layout */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center mt-4">
          {/* Left — Floating earbuds (LARGE) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex justify-center"
          >
            <div className="relative w-full">
              {/* Glow */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[60%] h-[60%] bg-teal/[0.06] rounded-full blur-[80px]" />
              </div>

              {/* Floating animation */}
              <div style={{ animation: 'float 6s ease-in-out infinite' }}>
                <img
                  src="/images/earbuds-floating.png"
                  alt="AURORA Earbuds Levitating"
                  className="w-full max-w-lg xl:max-w-xl mx-auto h-auto object-contain drop-shadow-[0_25px_60px_rgba(0,212,170,0.2)]"
                />
              </div>

              {/* Magnetic field rings */}
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-teal/[0.08]"
                  animate={{
                    width: [120 + i * 80, 160 + i * 80, 120 + i * 80],
                    height: [120 + i * 80, 160 + i * 80, 120 + i * 80],
                    opacity: [0.4, 0.1, 0.4],
                  }}
                  transition={{ duration: 4, delay: i * 0.6, repeat: Infinity, ease: 'easeInOut' }}
                />
              ))}
            </div>
          </motion.div>

          {/* Right — Exploded view (LARGE) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="relative w-full">
              {/* Glow */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[60%] h-[60%] bg-cyber-orange/[0.05] rounded-full blur-[80px]" />
              </div>

              <div style={{ animation: 'float 8s ease-in-out infinite' }}>
                <img
                  src="/images/earbud-exploded.png"
                  alt="AURORA Deconstructed View"
                  className="w-full max-w-lg xl:max-w-xl mx-auto h-auto object-contain drop-shadow-[0_25px_60px_rgba(255,107,44,0.12)]"
                />
              </div>


            </div>
          </motion.div>
        </div>

        {/* Camera metadata strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-20 sm:mt-28 flex flex-wrap items-center justify-center gap-4 sm:gap-8"
        >
          {[
            { icon: (<svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 11-6.219-8.56"/><polyline points="21 3 21 9 15 9"/></svg>), label: '45° Orbital', color: 'text-cyber-orange/60' },
            { icon: (<svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 4v6h6"/><path d="M3.51 15a9 9 0 102.13-9.36L1 10"/></svg>), label: '180° Rotation', color: 'text-teal/60' },
            { icon: (<svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="12" cy="12" r="4"/></svg>), label: 'Ray Traced', color: 'text-white/40' },
            { icon: (<svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>), label: '0:03 — 0:07', color: 'text-copper/60' },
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
