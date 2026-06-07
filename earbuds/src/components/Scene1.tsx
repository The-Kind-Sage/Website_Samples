import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Scene1() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.85, 1, 1, 0.95]);

  return (
    <section
      ref={ref}
      id="scene1"
      className="relative w-full min-h-[110vh] py-40 sm:py-56 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Ambient lighting effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-[10%] w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] bg-teal/[0.06] rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-[10%] w-[35vw] h-[35vw] max-w-[500px] max-h-[500px] bg-cyber-orange/[0.04] rounded-full blur-[150px]" />
      </div>

      {/* Reflective floor */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-obsidian-light/20 to-transparent" />

      <motion.div style={{ y, opacity, scale, marginLeft: 'auto', marginRight: 'auto' }} className="relative z-10 flex flex-col items-center w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Scene label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-8 sm:mb-12 flex items-center justify-center gap-3"
        >
          <div className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent to-teal" />
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-teal/70 font-medium font-[Space_Grotesk]">
            Scene 01 — The Monolith Rise
          </span>
          <div className="h-px w-8 sm:w-12 bg-gradient-to-l from-transparent to-teal" />
        </motion.div>

        {/* Scene heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-[Space_Grotesk] tracking-tight text-center mb-8 sm:mb-12"
        >
          <span className="text-white">From </span>
          <span className="bg-gradient-to-r from-teal to-teal-glow bg-clip-text text-transparent">Darkness,</span>
          <br className="hidden sm:block" />
          <span className="text-white"> Precision Emerges</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-white/40 text-sm sm:text-base leading-relaxed text-center max-w-xl mx-auto mb-20 sm:mb-28 px-4"
        >
          The charging case sits on a dark, reflective surface. The lid snaps open in slow motion
          as a faint teal LED light pulses from inside, casting sharp shadows.
        </motion.p>

        {/* Product image — FULL WIDTH */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0, rotateX: 10 }}
          whileInView={{ scale: 1, opacity: 1, rotateX: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full"
        >
          {/* Glow behind product */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[70%] h-[50%] bg-teal/[0.08] rounded-full blur-[100px]" />
          </div>

          <motion.img
            src="/images/case-closed.png"
            alt="AURORA Charging Case"
            className="relative w-full max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto h-auto object-contain drop-shadow-[0_30px_80px_rgba(0,212,170,0.15)]"
            whileInView={{
              filter: ['brightness(0.2)', 'brightness(1)'],
            }}
            viewport={{ once: true }}
            transition={{ duration: 2.5, ease: 'easeOut' }}
          />

          {/* LED pulse indicator */}
          <motion.div
            className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-teal"
            animate={{
              boxShadow: [
                '0 0 10px rgba(0, 212, 170, 0.3)',
                '0 0 50px rgba(0, 212, 170, 0.8)',
                '0 0 10px rgba(0, 212, 170, 0.3)',
              ],
              scale: [1, 1.4, 1],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Shimmer */}
          <div className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, transparent 40%, rgba(0,212,170,0.06) 50%, transparent 60%)',
              animation: 'shimmer 4s ease-in-out infinite',
              backgroundSize: '200% 100%',
            }}
          />
        </motion.div>

        {/* Camera metadata strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-20 sm:mt-28 flex flex-wrap items-center justify-center gap-4 sm:gap-8"
        >
          {[
            { icon: (<svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>), label: 'ECU Macro', color: 'text-teal/60' },
            { icon: (<svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>), label: '85mm f/1.4', color: 'text-white/40' },
            { icon: (<svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>), label: '60fps', color: 'text-cyber-orange/60' },
            { icon: (<svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>), label: '0:00 — 0:03', color: 'text-copper/60' },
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
