import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useRef, useState } from 'react';

const features = [
  {
    number: '01',
    icon: '🎵',
    title: 'Adaptive ANC',
    description: 'AI-powered noise cancellation that learns your environment and adjusts in real-time for pure, uninterrupted sound.',
    stat: '40dB',
    statLabel: 'Noise Reduction',
    accentColor: 'rgba(0,212,170,1)',
    accentGlow: 'rgba(0,212,170,0.15)',
    borderGlow: 'rgba(0,212,170,0.3)',
    gradient: 'from-teal/20 to-teal-glow/5',
    tag: 'Industry Leading',
  },
  {
    number: '02',
    icon: '⚡',
    title: '8-Hour Playback',
    description: 'All-day battery life with 32 extra hours in the case. 10-minute fast charge gives you 2 hours of listening.',
    stat: '40h',
    statLabel: 'Total Battery',
    accentColor: 'rgba(255,107,44,1)',
    accentGlow: 'rgba(255,107,44,0.15)',
    borderGlow: 'rgba(255,107,44,0.3)',
    gradient: 'from-cyber-orange/20 to-copper/5',
    tag: 'Fast Charge',
  },
  {
    number: '03',
    icon: '🔊',
    title: 'Spatial Audio 360°',
    description: 'Head-tracked spatial audio with dynamic head tracking for an immersive, cinema-grade listening experience.',
    stat: '360°',
    statLabel: 'Spatial Sound',
    accentColor: 'rgba(0,255,213,1)',
    accentGlow: 'rgba(0,255,213,0.15)',
    borderGlow: 'rgba(0,255,213,0.3)',
    gradient: 'from-teal-glow/20 to-teal/5',
    tag: 'Cinema Grade',
  },
  {
    number: '04',
    icon: '📱',
    title: 'Seamless Multi-Connect',
    description: 'Bluetooth 5.4 LE Audio with instant switching between phone, laptop, and tablet — zero lag, zero hassle.',
    stat: '5.4',
    statLabel: 'Bluetooth LE',
    accentColor: 'rgba(184,115,51,1)',
    accentGlow: 'rgba(184,115,51,0.15)',
    borderGlow: 'rgba(184,115,51,0.3)',
    gradient: 'from-copper/20 to-cyber-orange/5',
    tag: 'Multi-Device',
  },
  {
    number: '05',
    icon: '💧',
    title: 'IPX5 Rated',
    description: 'Built to handle sweat, rain, and intense workouts. Sealed precision engineering meets everyday durability.',
    stat: 'IPX5',
    statLabel: 'Water Resistant',
    accentColor: 'rgba(0,155,125,1)',
    accentGlow: 'rgba(0,155,125,0.15)',
    borderGlow: 'rgba(0,155,125,0.3)',
    gradient: 'from-teal-dark/20 to-teal/5',
    tag: 'All-Weather',
  },
  {
    number: '06',
    icon: '🎙️',
    title: 'Crystal Voice Calls',
    description: '6-mic array with AI noise suppression ensures your voice comes through clear, even in noisy environments.',
    stat: '6-Mic',
    statLabel: 'Array System',
    accentColor: 'rgba(255,143,94,1)',
    accentGlow: 'rgba(255,143,94,0.15)',
    borderGlow: 'rgba(255,143,94,0.3)',
    gradient: 'from-cyber-orange-light/20 to-cyber-orange/5',
    tag: 'AI Enhanced',
  },
];

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 300, damping: 30 });
  const glowX = useTransform(mouseX, [-0.5, 0.5], ['0%', '100%']);
  const glowY = useTransform(mouseY, [-0.5, 0.5], ['0%', '100%']);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="group relative cursor-default"
    >
      {/* Outer glow ring on hover */}
      <motion.div
        className="absolute -inset-px rounded-2xl transition-opacity duration-500"
        style={{
          background: `linear-gradient(135deg, ${feature.borderGlow}, transparent 50%, ${feature.borderGlow})`,
          opacity: isHovered ? 1 : 0,
        }}
      />

      {/* Card body */}
      <div
        className="relative rounded-2xl overflow-hidden border border-white/[0.07] bg-[#0d0d0d] transition-all duration-500"
        style={{
          boxShadow: isHovered
            ? `0 0 0 1px ${feature.borderGlow}, 0 20px 60px -10px ${feature.accentGlow}, inset 0 1px 0 rgba(255,255,255,0.05)`
            : '0 0 0 0 transparent, 0 4px 24px -4px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.03)',
        }}
      >
        {/* Dynamic spotlight that follows mouse */}
        <motion.div
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${glowX} ${glowY}, ${feature.accentGlow} 0%, transparent 60%)`,
          }}
        />

        {/* Top accent bar */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${feature.accentColor} 50%, transparent 100%)`,
            opacity: isHovered ? 1 : 0,
            transition: 'opacity 0.4s ease',
          }}
        />

        {/* Corner number + tag */}
        <div className="absolute top-5 right-5 flex flex-col items-end gap-1">
          <span
            className="text-[10px] font-mono font-bold tracking-[0.15em] transition-all duration-300"
            style={{ color: isHovered ? feature.accentColor : 'rgba(255,255,255,0.1)' }}
          >
            {feature.number}
          </span>
          <span
            className="text-[9px] uppercase tracking-[0.1em] px-2 py-0.5 rounded-full border transition-all duration-300"
            style={{
              color: isHovered ? feature.accentColor : 'rgba(255,255,255,0.2)',
              borderColor: isHovered ? feature.borderGlow : 'rgba(255,255,255,0.06)',
              background: isHovered ? feature.accentGlow : 'transparent',
            }}
          >
            {feature.tag}
          </span>
        </div>

        {/* Inner content */}
        <div className="relative z-10 p-7 sm:p-8">
          {/* Icon with animated ring */}
          <div className="relative mb-6 w-14 h-14">
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: `radial-gradient(circle, ${feature.accentGlow} 0%, transparent 70%)`,
                opacity: isHovered ? 1 : 0,
                transition: 'opacity 0.4s ease',
              }}
              animate={isHovered ? { scale: [1, 1.3, 1] } : {}}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div
              className="relative w-14 h-14 rounded-full flex items-center justify-center text-2xl transition-all duration-300"
              style={{
                background: isHovered
                  ? `radial-gradient(circle, ${feature.accentGlow} 0%, rgba(255,255,255,0.04) 100%)`
                  : 'rgba(255,255,255,0.04)',
                border: `1px solid ${isHovered ? feature.borderGlow : 'rgba(255,255,255,0.06)'}`,
              }}
            >
              {feature.icon}
            </div>
          </div>

          {/* Title */}
          <h3
            className="text-lg sm:text-xl font-bold font-[Space_Grotesk] mb-3 transition-colors duration-300"
            style={{ color: isHovered ? '#fff' : 'rgba(255,255,255,0.8)' }}
          >
            {feature.title}
          </h3>

          {/* Description */}
          <p
            className="text-sm leading-relaxed transition-colors duration-300 mb-6"
            style={{ color: isHovered ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.32)' }}
          >
            {feature.description}
          </p>

          {/* Divider */}
          <div
            className="h-px mb-5 transition-all duration-500"
            style={{
              background: isHovered
                ? `linear-gradient(90deg, ${feature.accentColor}40, transparent)`
                : 'rgba(255,255,255,0.05)',
            }}
          />

          {/* Stat callout */}
          <div className="flex items-end gap-2">
            <span
              className="text-3xl sm:text-4xl font-bold font-[Space_Grotesk] leading-none transition-all duration-300"
              style={{ color: isHovered ? feature.accentColor : 'rgba(255,255,255,0.2)' }}
            >
              {feature.stat}
            </span>
            <span
              className="text-[11px] uppercase tracking-[0.1em] mb-1 transition-colors duration-300"
              style={{ color: isHovered ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.2)' }}
            >
              {feature.statLabel}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturesSection() {
  return (
    <section className="relative w-full py-32 sm:py-48 overflow-hidden">
      {/* Background atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal/10 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[900px] max-h-[900px] bg-teal/[0.025] rounded-full blur-[250px]" />
        <div className="absolute top-1/4 right-0 w-[40vw] h-[40vw] max-w-[500px] bg-cyber-orange/[0.015] rounded-full blur-[200px]" />
        {/* Subtle dot-grid */}
        <div
          className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8" style={{ margin: '0 auto' }}>

        {/* ── Header block ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-6 sm:mb-8"
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-teal/50" />
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-teal/60 font-medium font-[Space_Grotesk]">
              Why AeroPulse Neo
            </span>
            <div className="h-px w-10 bg-gradient-to-l from-transparent to-teal/50" />
          </div>

          {/* Main headline */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-[Space_Grotesk] tracking-tight leading-[0.92] text-white mb-6">
            Premium in Every
            <br />
            <span className="relative inline-block mt-1">
              <span className="bg-gradient-to-r from-teal via-teal-glow to-teal bg-clip-text text-transparent">
                Detail
              </span>
              {/* Underline glow */}
              <motion.span
                className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full"
                style={{ background: 'linear-gradient(90deg, #00d4aa, #00ffd5, #00d4aa)' }}
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              />
            </span>
          </h2>
        </motion.div>

        {/* ── The "Six reasons" sentence — HERO TREATMENT ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative flex flex-col items-center mb-20 sm:mb-28"
        >
          {/* Glowing backdrop pill */}
          <div className="relative px-6 sm:px-10 py-5 sm:py-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] max-w-3xl text-center overflow-hidden">
            {/* Corner accent lines */}
            <span className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-teal/30 rounded-tl-2xl" />
            <span className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-teal/30 rounded-tr-2xl" />
            <span className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-teal/30 rounded-bl-2xl" />
            <span className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-teal/30 rounded-br-2xl" />

            {/* Subtle inner glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-teal/[0.04] via-transparent to-transparent rounded-2xl pointer-events-none" />

            <p className="relative z-10 text-base sm:text-lg md:text-xl leading-relaxed font-[Space_Grotesk]">
              <AnimatedSentence />
            </p>
          </div>

          {/* Scroll-down cue */}
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex flex-col items-center gap-2"
          >
            <div className="flex gap-1.5">
              {[0, 1, 2].map(i => (
                <motion.span
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-teal/40"
                  animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
                  transition={{ duration: 1.6, delay: i * 0.2, repeat: Infinity }}
                />
              ))}
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/20 font-[Space_Grotesk]">
              Six reasons below
            </span>
          </motion.div>
        </motion.div>

        {/* ── Feature cards grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {features.map((feature, i) => (
            <FeatureCard key={i} feature={feature} index={i} />
          ))}
        </div>

        {/* ── Bottom CTA strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 sm:mt-28 flex flex-col items-center gap-5"
        >
          <div className="h-px w-32 bg-gradient-to-r from-transparent via-teal/30 to-transparent" />
          <p className="text-sm text-white/30 text-center font-[Space_Grotesk] tracking-wide">
            All features. Zero compromise.
          </p>
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 0 50px rgba(0,212,170,0.25)' }}
            whileTap={{ scale: 0.97 }}
            className="mt-1 px-10 py-4 rounded-full bg-gradient-to-r from-teal to-teal-dark text-black font-bold text-sm tracking-wide"
          >
            Pre-Order Now — $299
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

/* Word-by-word animated sentence */
function AnimatedSentence() {
  const words = [
    { text: 'Six', highlight: false },
    { text: 'reasons', highlight: false },
    { text: 'why', highlight: false },
    { text: 'AeroPulse', highlight: true },
    { text: 'Neo', highlight: true },
    { text: 'redefines', highlight: false },
    { text: 'what', highlight: false },
    { text: 'wireless', highlight: false },
    { text: 'earbuds', highlight: false },
    { text: 'can', highlight: false },
    { text: 'be.', highlight: false },
  ];

  return (
    <span className="flex flex-wrap justify-center gap-x-[0.35em] gap-y-1">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 + i * 0.07, ease: 'easeOut' }}
          className={
            word.highlight
              ? 'bg-gradient-to-r from-teal to-teal-glow bg-clip-text text-transparent font-bold'
              : 'text-white/60'
          }
        >
          {word.text}
        </motion.span>
      ))}
    </span>
  );
}
