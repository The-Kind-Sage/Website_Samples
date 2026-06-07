import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 pb-8">
      {/* Background gradients */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-obsidian to-black" />
        <motion.div
          className="absolute top-0 left-0 w-full h-full opacity-40"
          animate={{
            background: [
              'radial-gradient(ellipse 60% 50% at 30% 40%, rgba(0,212,170,0.08) 0%, transparent 70%)',
              'radial-gradient(ellipse 60% 50% at 30% 40%, rgba(0,212,170,0.14) 0%, transparent 70%)',
              'radial-gradient(ellipse 60% 50% at 30% 40%, rgba(0,212,170,0.08) 0%, transparent 70%)',
            ],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-0 left-0 w-full h-full opacity-40"
          animate={{
            background: [
              'radial-gradient(ellipse 50% 60% at 70% 60%, rgba(255,107,44,0.06) 0%, transparent 70%)',
              'radial-gradient(ellipse 50% 60% at 70% 60%, rgba(255,107,44,0.12) 0%, transparent 70%)',
              'radial-gradient(ellipse 50% 60% at 70% 60%, rgba(255,107,44,0.06) 0%, transparent 70%)',
            ],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center w-full max-w-5xl pt-24 sm:pt-28 px-4 sm:px-6" style={{ margin: '0 auto' }}>
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-6 sm:mb-8 inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-sm"
        >
          <span className="w-2 h-2 rounded-full bg-teal animate-pulse" />
          <span className="text-[10px] sm:text-xs text-white/50 uppercase tracking-[0.2em] font-[Space_Grotesk]">
            Premium Wireless Earbuds
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold font-[Space_Grotesk] tracking-tighter leading-[0.9]"
        >
          <span className="text-white">Aero</span>
          <span className="bg-gradient-to-r from-teal via-teal-glow to-teal bg-clip-text text-transparent">Pulse</span>
          <br />
          <motion.span
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="text-white/90"
          >
            Neo
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-5 sm:mt-6 text-base sm:text-lg md:text-xl text-white/40 font-light max-w-md sm:max-w-xl mx-auto leading-relaxed px-4"
        >
          Matte obsidian. Copper circuitry. Sound unbound.
          <br className="hidden sm:block" />
          A cinematic product reveal in four acts.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
        >
          <motion.a
            href="#scene1"
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(0,212,170,0.3)' }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-teal to-teal-dark text-black font-semibold text-sm tracking-wide inline-flex items-center justify-center gap-2"
          >
            <span>Experience the Reveal</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.a>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-white/10 text-white/60 font-medium text-sm tracking-wide hover:bg-white/5 transition-colors"
          >
            Pre-Order — $299
          </motion.button>
        </motion.div>

        {/* Hero Product Image — LARGE */}
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.6, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-12 sm:mt-16 w-full"
        >
          {/* Glow behind image */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[80%] h-[60%] bg-teal/[0.06] rounded-full blur-[120px]" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[50%] h-[50%] bg-cyber-orange/[0.04] rounded-full blur-[100px] translate-x-[20%]" />
          </div>

          <img
            src="/images/case-open.png"
            alt="AeroPulse Neo"
            className="relative w-full max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto h-auto object-contain drop-shadow-[0_40px_100px_rgba(0,212,170,0.15)]"
          />

          {/* Reflective floor */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black via-black/80 to-transparent" />
        </motion.div>
      </div>

      {/* Timeline bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.8 }}
        className="relative z-10 mt-6 sm:mt-10 flex items-center justify-center gap-3 w-full max-w-sm px-4"
      >
        <span className="text-[10px] text-white/30 font-mono shrink-0">0:00</span>
        <div className="relative flex-1 h-0.5 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="absolute left-0 top-0 h-full bg-gradient-to-r from-teal to-cyber-orange rounded-full"
            animate={{ width: ['0%', '100%'] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          />
        </div>
        <span className="text-[10px] text-white/30 font-mono shrink-0">0:15</span>
      </motion.div>

      {/* Scene indicators */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 3 }}
        className="relative z-10 mt-4 flex justify-center gap-4 sm:gap-8 text-[9px] sm:text-[10px] text-white/20 uppercase tracking-[0.15em] sm:tracking-widest"
      >
        <span>Monolith</span>
        <span className="text-white/10">·</span>
        <span>Levitation</span>
        <span className="text-white/10">·</span>
        <span>Sonic Blast</span>
        <span className="text-white/10">·</span>
        <span>Hero</span>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5 }}
        className="relative z-10 mt-8 sm:mt-10 mb-4 flex flex-col items-center gap-2"
      >
        <span className="text-[9px] text-white/25 uppercase tracking-[0.3em]">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-white/15 flex justify-center pt-1.5"
        >
          <motion.div
            animate={{ opacity: [1, 0], y: [0, 10] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-1.5 rounded-full bg-teal"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
