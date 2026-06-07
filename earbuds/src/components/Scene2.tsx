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
      className="relative w-full min-h-[110vh] py-32 sm:py-48 flex flex-col items-center justify-center overflow-hidden"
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
          className="mb-5 sm:mb-8 flex items-center gap-3 justify-center"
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
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-[Space_Grotesk] tracking-tight text-center mb-5 sm:mb-8"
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
          className="text-white/40 text-sm sm:text-base leading-relaxed text-center max-w-xl mx-auto mb-16 sm:mb-24 px-4"
        >
          Driven by invisible magnetic force, the earbuds levitate from the case.
          The translucent shell separates mid-air, revealing copper drivers and precision microchips.
        </motion.p>

        {/* Two-panel layout */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mt-2">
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
                  alt="AeroPulse Neo Earbuds Levitating"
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
                  alt="AeroPulse Neo Deconstructed View"
                  className="w-full max-w-lg xl:max-w-xl mx-auto h-auto object-contain drop-shadow-[0_25px_60px_rgba(255,107,44,0.12)]"
                />
              </div>

              {/* Component labels */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="absolute top-[18%] left-[5%] sm:left-[8%]"
              >
                <div className="flex items-center gap-2">
                  <div className="w-6 sm:w-10 h-px bg-copper" />
                  <span className="text-[9px] sm:text-[11px] uppercase tracking-[0.15em] text-copper/80 whitespace-nowrap font-medium">Copper Drivers</span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1, duration: 0.6 }}
                className="absolute top-[45%] right-[5%] sm:right-[8%]"
              >
                <div className="flex items-center gap-2">
                  <span className="text-[9px] sm:text-[11px] uppercase tracking-[0.15em] text-teal/80 whitespace-nowrap font-medium">Smoked Glass</span>
                  <div className="w-6 sm:w-10 h-px bg-teal" />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="absolute bottom-[22%] left-[5%] sm:left-[8%]"
              >
                <div className="flex items-center gap-2">
                  <div className="w-6 sm:w-10 h-px bg-cyber-orange" />
                  <span className="text-[9px] sm:text-[11px] uppercase tracking-[0.15em] text-cyber-orange/80 whitespace-nowrap font-medium">Microchips</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Camera metadata strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-16 sm:mt-24 flex flex-wrap items-center justify-center gap-3 sm:gap-6"
        >
          {[
            { icon: '◉', label: '45° Orbital', color: 'text-cyber-orange/60' },
            { icon: '↻', label: '180° Rotation', color: 'text-teal/60' },
            { icon: '◈', label: 'Ray Traced', color: 'text-white/40' },
            { icon: '◷', label: '0:03 — 0:07', color: 'text-copper/60' },
          ].map((item, i) => (
            <span key={i} className={`flex items-center gap-1.5 text-[10px] sm:text-xs ${item.color} font-mono`}>
              <span>{item.icon}</span>
              {item.label}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
