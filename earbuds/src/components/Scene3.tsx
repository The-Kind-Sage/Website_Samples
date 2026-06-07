import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import SoundwaveRing from './SoundwaveRing';

export default function Scene3() {
  const ref = useRef<HTMLDivElement>(null);
  const [hasBlasted, setHasBlasted] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={ref}
      id="scene3"
      className="relative w-full min-h-[110vh] py-40 sm:py-56 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Orange strobe flash */}
      <motion.div
        className="absolute inset-0 bg-cyber-orange/10 z-0 pointer-events-none"
        animate={hasBlasted ? { opacity: [0, 0.25, 0] } : { opacity: 0 }}
        transition={{ duration: 0.6 }}
      />

      {/* Ambient lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] bg-cyber-orange/[0.04] rounded-full blur-[200px]" />
        <div className="absolute top-1/3 left-1/3 w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-teal/[0.03] rounded-full blur-[150px]" />
      </div>

      <motion.div style={{ y, opacity, marginLeft: 'auto', marginRight: 'auto' }} className="relative z-10 flex flex-col items-center w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Scene label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-8 sm:mb-12 flex items-center justify-center gap-3"
        >
          <div className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent to-teal-glow" />
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-teal-glow/70 font-medium font-[Space_Grotesk]">
            Scene 03 — The Sonic Blast
          </span>
          <div className="h-px w-8 sm:w-12 bg-gradient-to-l from-transparent to-teal-glow" />
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-[Space_Grotesk] tracking-tight text-center mb-8 sm:mb-12"
        >
          <span className="bg-gradient-to-r from-teal via-teal-glow to-cyber-orange bg-clip-text text-transparent">
            Feel the Impact
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-white/40 text-sm sm:text-base leading-relaxed text-center max-w-lg mx-auto mb-20 sm:mb-28 px-4"
        >
          A visible, geometric 3D soundwave pulses from the earbud tip directly toward you.
          The camera reacts with a violent shake to simulate raw bass impact.
        </motion.p>

        {/* Earbud with soundwave — FULL WIDTH */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          onAnimationComplete={() => setHasBlasted(true)}
          className="relative w-full flex items-center justify-center"
        >
          {/* Soundwave rings */}
          <SoundwaveRing />

          {/* Orange backlight */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{ margin: '-10%' }}
            animate={{
              background: [
                'radial-gradient(circle, rgba(255,107,44,0) 0%, rgba(255,107,44,0) 100%)',
                'radial-gradient(circle, rgba(255,107,44,0.1) 0%, rgba(255,107,44,0) 60%)',
                'radial-gradient(circle, rgba(255,107,44,0) 0%, rgba(255,107,44,0) 100%)',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Earbud image — LARGE */}
          <motion.img
            src="/images/earbud-front.png"
            alt="AURORA Sonic Blast"
            className="relative w-full max-w-xl sm:max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto h-auto object-contain z-10 drop-shadow-[0_20px_60px_rgba(0,212,170,0.12)]"
            animate={hasBlasted ? {
              x: [0, -4, 4, -2, 2, 0],
              y: [0, -2, 2, -1, 1, 0],
            } : {}}
            transition={{
              duration: 0.4,
              repeat: hasBlasted ? Infinity : 0,
              repeatDelay: 3,
            }}
          />

          {/* Geometric soundwave overlay */}
          <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute border border-teal/[0.12] rounded-sm"
                style={{
                  width: `${8 + i * 6}%`,
                  height: `${8 + i * 6}%`,
                  rotate: i * 15,
                }}
                animate={{
                  rotate: [i * 15, i * 15 + 360],
                  scale: [1, 1.08, 1],
                  opacity: [0.25, 0.08, 0.25],
                }}
                transition={{
                  rotate: { duration: 25 + i * 5, repeat: Infinity, ease: 'linear' },
                  scale: { duration: 4, delay: i * 0.4, repeat: Infinity, ease: 'easeInOut' },
                  opacity: { duration: 4, delay: i * 0.4, repeat: Infinity, ease: 'easeInOut' },
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Feature highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-20 sm:mt-28 grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-8 w-full max-w-3xl mx-auto"
        >
          {[
            { value: '40dB', label: 'Active Noise Cancellation' },
            { value: '13mm', label: 'Custom Copper Drivers' },
            { value: '24-bit', label: 'Hi-Res Audio' },
            { value: '360°', label: 'Spatial Audio' },
          ].map((feat, i) => (
            <div key={i} className="text-center p-4 sm:p-6 rounded-xl border border-white/[0.04] bg-white/[0.01]">
              <p className="text-xl sm:text-2xl font-bold font-[Space_Grotesk] bg-gradient-to-r from-teal to-teal-glow bg-clip-text text-transparent">
                {feat.value}
              </p>
              <p className="text-[10px] sm:text-xs text-white/35 mt-1 leading-tight">{feat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Camera metadata */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-20 sm:mt-28 flex flex-wrap items-center justify-center gap-4 sm:gap-8"
        >
          {[
            { icon: (<svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>), label: 'Strobe Flash', color: 'text-cyber-orange/60' },
            { icon: (<svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>), label: 'Frontal Macro', color: 'text-teal/60' },
            { icon: (<svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12c0 0 2-4 5-4s4 4 5 4 2-4 5-4 5 4 5 4"/></svg>), label: 'Bass Impact', color: 'text-white/40' },
            { icon: (<svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>), label: '0:07 — 0:11', color: 'text-copper/60' },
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
