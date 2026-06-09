import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useRef, useState } from 'react';

const features = [
  {
    number: '01',
    icon: (<svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>),
    title: 'Adaptive ANC',
    description: 'AI-powered noise cancellation that learns your environment and adjusts in real-time for pure, uninterrupted sound.',
    stat: '40dB',
    statLabel: 'Noise Reduction',
    tag: 'Industry Leading',
    accent: '#00d4aa',
    glow: 'rgba(0,212,170,0.18)',
    border: 'rgba(0,212,170,0.25)',
    bgGlow: 'radial-gradient(ellipse at top left, rgba(0,212,170,0.12) 0%, transparent 65%)',
  },
  {
    number: '02',
    icon: (<svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>),
    title: '8-Hour Playback',
    description: 'All-day battery with 32 extra hours in the case. 10-minute fast charge = 2 hours of playback.',
    stat: '40h',
    statLabel: 'Total Battery',
    tag: 'Fast Charge',
    accent: '#ff6b2c',
    glow: 'rgba(255,107,44,0.18)',
    border: 'rgba(255,107,44,0.25)',
    bgGlow: 'radial-gradient(ellipse at bottom right, rgba(255,107,44,0.12) 0%, transparent 65%)',
  },
  {
    number: '03',
    icon: (<svg className= "w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/><path d="M2 12h20"/></svg>),
    title: 'Spatial Audio 360°',
    description: 'Head-tracked spatial audio with dynamic positioning for a cinema-grade immersive experience.',
    stat: '360°',
    statLabel: 'Spatial Sound',
    tag: 'Cinema Grade',
    accent: '#00ffd5',
    glow: 'rgba(0,255,213,0.18)',
    border: 'rgba(0,255,213,0.25)',
    bgGlow: 'radial-gradient(ellipse at top right, rgba(0,255,213,0.12) 0%, transparent 65%)',
  },
  {
    number: '04',
    icon: (<svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6.5 6.5l11 11"/><path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/><path d="M8.5 8.5l7 7"/><circle cx="12" cy="12" r="1"/></svg>),
    title: 'Seamless Multi-Connect',
    description: 'Bluetooth 5.4 LE Audio — instant switching between phone, laptop, and tablet with zero lag.',
    stat: '5.4',
    statLabel: 'BT LE Audio',
    tag: 'Multi-Device',
    accent: '#b87333',
    glow: 'rgba(184,115,51,0.18)',
    border: 'rgba(184,115,51,0.25)',
    bgGlow: 'radial-gradient(ellipse at bottom left, rgba(184,115,51,0.12) 0%, transparent 65%)',
  },
  {
    number: '05',
    icon: (<svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"/></svg>),
    title: 'IPX5 Rated',
    description: 'Sweat, rain, intense workouts — sealed precision engineering built for every environment.',
    stat: 'IPX5',
    statLabel: 'Water Resistant',
    tag: 'All-Weather',
    accent: '#009b7d',
    glow: 'rgba(0,155,125,0.18)',
    border: 'rgba(0,155,125,0.25)',
    bgGlow: 'radial-gradient(ellipse at top left, rgba(0,155,125,0.12) 0%, transparent 65%)',
  },
  {
    number: '06',
    icon: (<svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>),
    title: 'Crystal Voice Calls',
    description: '6-mic array with AI suppression — your voice cuts through clearly even in the loudest environments.',
    stat: '6×',
    statLabel: 'Mic Array',
    tag: 'AI Enhanced',
    accent: '#ff8f5e',
    glow: 'rgba(255,143,94,0.18)',
    border: 'rgba(255,143,94,0.25)',
    bgGlow: 'radial-gradient(ellipse at bottom right, rgba(255,143,94,0.12) 0%, transparent 65%)',
  },
];

/* ── Tilt card ── */
function FeatureCard({
  feature,
  index,
  large = false,
}: {
  feature: (typeof features)[0];
  index: number;
  large?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 400, damping: 40 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 400, damping: 40 });
  const gx = useTransform(mx, [-0.5, 0.5], ['10%', '90%']);
  const gy = useTransform(my, [-0.5, 0.5], ['10%', '90%']);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.8, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d', height: '100%' }}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onLeave}
      className={`relative group cursor-default ${large ? 'row-span-2' : ''}`}
    >      {/* Outer glow border */}
      <motion.div
        className="absolute -inset-[1px] rounded-3xl pointer-events-none"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ background: `linear-gradient(135deg, ${feature.border}, transparent 40%, ${feature.border})` }}
      />

      {/* Card */}
      <div
        className="relative h-full rounded-3xl overflow-hidden"        style={{
          background: hovered
            ? `${feature.bgGlow}, linear-gradient(135deg, #0f0f0f 0%, #0a0a0a 100%)`
            : 'linear-gradient(135deg, #0d0d0d 0%, #0a0a0a 100%)',
          border: `1px solid ${hovered ? feature.border : 'rgba(255,255,255,0.06)'}`,
          boxShadow: hovered
            ? `0 30px 80px -20px ${feature.glow}, inset 0 1px 0 rgba(255,255,255,0.06)`
            : `0 8px 32px -8px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)`,
          transition: 'background 0.5s ease, border-color 0.3s ease, box-shadow 0.5s ease',
        }}
      >
        {/* Mouse-follow spotlight */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${gx} ${gy}, ${feature.glow} 0%, transparent 55%)`,
            opacity: hovered ? 1 : 0,
            transition: 'opacity 0.3s ease',
          }}
        />

        {/* Top shimmer bar */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-[1px]"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ background: `linear-gradient(90deg, transparent, ${feature.accent}, transparent)` }}
        />

        <div className={`relative z-10 flex flex-col items-center justify-center h-full text-center ${large ? 'p-11 sm:p-14 gap-6' : 'p-9 sm:p-11 gap-5'}`}>

          {/* Icon bubble — centered */}
          <motion.div
            className="flex items-center justify-center rounded-2xl mb-2"
            animate={{
              background: hovered
                ? `radial-gradient(circle, ${feature.glow}, rgba(255,255,255,0.08))`
                : `${feature.glow.replace('0.18', '0.08')}`,
              borderColor: hovered ? feature.border : `${feature.border.replace('0.25', '0.15')}`,
              color: hovered ? '#fff' : feature.accent,
            }}
            transition={{ duration: 0.4 }}
            style={{
              width: large ? 60 : 48,
              height: large ? 60 : 48,
              border: '1px solid',
            }}
          >
            {feature.icon}
          </motion.div>

          {/* Tag — centered */}
          <span
            className="text-[10px] uppercase tracking-[0.12em] px-3 py-1 rounded-full border"
            style={{
              color: hovered ? feature.accent : 'rgba(255,255,255,0.25)',
              borderColor: hovered ? feature.border : 'rgba(255,255,255,0.08)',
              background: hovered ? feature.glow : 'transparent',
              transition: 'all 0.3s ease',
            }}
          >
            {feature.tag}
          </span>

          {/* Title — centered */}
          <h3
            className={`font-bold font-[Space_Grotesk] leading-tight transition-colors duration-300 ${large ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'}`}
            style={{ color: hovered ? '#fff' : 'rgba(255,255,255,0.88)' }}
          >
            {feature.title}
          </h3>

          {/* Description — centered */}
          <p
            className={`leading-relaxed max-w-[260px] transition-colors duration-300 ${large ? 'text-sm' : 'text-[13px]'}`}
            style={{ color: hovered ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.32)' }}
          >
            {feature.description}
          </p>

          {/* Stat block — centered */}
          <div className="mt-auto flex flex-col items-center gap-1 pt-4">
            <div
              className="w-12 h-px"
              style={{
                background: hovered
                  ? `linear-gradient(90deg, transparent, ${feature.accent}60, transparent)`
                  : 'rgba(255,255,255,0.06)',
                transition: 'background 0.4s ease',
              }}
            />
            <span
              className={`font-bold font-[Space_Grotesk] leading-none transition-all duration-300 ${large ? 'text-4xl sm:text-5xl' : 'text-3xl sm:text-4xl'}`}
              style={{ color: hovered ? feature.accent : 'rgba(255,255,255,0.12)' }}
            >
              {feature.stat}
            </span>
            <span
              className="text-[11px] sm:text-xs uppercase tracking-[0.12em] transition-colors duration-300"
              style={{ color: hovered ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.15)' }}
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
    <section className="relative w-full overflow-hidden" style={{ padding: '160px 0 180px' }}>

      {/* ── Background ── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Dot grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            opacity: 0.7,
          }}
        />
        {/* Central teal glow */}
        <div className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[800px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(0,212,170,0.08) 0%, transparent 60%)', filter: 'blur(80px)' }} />
        {/* Bottom orange accent */}
        <div className="absolute bottom-[10%] right-[15%] w-[600px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(255,107,44,0.05) 0%, transparent 65%)', filter: 'blur(60px)' }} />
        {/* Top line accent */}
        <div className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(0,212,170,0.25), transparent)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(0,212,170,0.12), transparent)' }} />
      </div>

      <div className="relative z-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8" style={{ margin: '0 auto' }}>

        {/* ── Section header ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
          style={{ marginBottom: '100px' }}
        >
          <div className="inline-flex items-center gap-3" style={{ marginBottom: '24px' }}>
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-teal/50" />
            <span className="text-xs uppercase tracking-[0.3em] text-teal/60 font-medium font-[Space_Grotesk] leading-none">
              Why AURORA
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-teal/50" />
          </div>

          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold font-[Space_Grotesk] tracking-tight text-white leading-[0.92]" style={{ marginBottom: '32px' }}>
            Premium in Every
            <br />
            <span className="relative inline-block" style={{ marginTop: '6px' }}>
              <span className="bg-gradient-to-r from-teal via-teal-glow to-teal bg-clip-text text-transparent">Detail</span>
              <motion.span
                className="absolute left-0 right-0 rounded-full"
                style={{ bottom: '-4px', height: '3px', background: 'linear-gradient(90deg, #00d4aa, #00ffd5, #00d4aa)' }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />
            </span>
          </h2>

          {/* Animated subtitle sentence */}
          <div className="flex flex-wrap justify-center gap-x-[0.3em] gap-y-1" style={{ maxWidth: '640px', margin: '0 auto' }}>
            {[
              { t: 'Six', hi: false }, { t: 'reasons', hi: false }, { t: 'why', hi: false },
              { t: 'AURORA', hi: true }, { t: 'redefines', hi: false }, { t: 'what', hi: false },
              { t: 'wireless', hi: false }, { t: 'earbuds', hi: false },
              { t: 'can', hi: false }, { t: 'be.', hi: false },
            ].map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.06 }}
                className={`text-lg sm:text-xl font-[Space_Grotesk] ${w.hi ? 'font-bold bg-gradient-to-r from-teal to-teal-glow bg-clip-text text-transparent' : 'text-white/45 font-light'}`}
              >
                {w.t}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* ── Bento grid ── */}
        {/*
          Desktop (≥768px): 3-col bento
          Mobile: single column stack
        */}
        {/* Desktop bento */}
        <div
          className="hidden md:grid gap-6 sm:gap-7"
          style={{ gridTemplateColumns: 'repeat(3, 1fr)', gridAutoRows: 'minmax(300px, 1fr)' }}
        >
          {/* Card 01 — tall hero card (col 1, rows 1-2) */}
          <div style={{ gridColumn: '1', gridRow: '1 / 3' }}>
            <div style={{ height: '100%' }}>
              <FeatureCard feature={features[0]} index={0} large />
            </div>
          </div>

          {/* Card 02 — col 2 row 1 */}
          <div style={{ gridColumn: '2', gridRow: '1' }}>
            <FeatureCard feature={features[1]} index={1} />
          </div>

          {/* Card 03 — col 3 row 1 */}
          <div style={{ gridColumn: '3', gridRow: '1' }}>
            <FeatureCard feature={features[2]} index={2} />
          </div>

          {/* Card 04 — col 2 row 2 */}
          <div style={{ gridColumn: '2', gridRow: '2' }}>
            <FeatureCard feature={features[3]} index={3} />
          </div>

          {/* Card 05 — col 3 row 2 */}
          <div style={{ gridColumn: '3', gridRow: '2' }}>
            <FeatureCard feature={features[4]} index={4} />
          </div>

          {/* Card 06 — full-width banner */}
          <div style={{ gridColumn: '1 / 4', gridRow: '3' }}>
            <WideFeatureCard feature={features[5]} index={5} />
          </div>
        </div>

        {/* Mobile: simple 1-col stack */}
        <div className="flex flex-col gap-6 md:hidden">
          {features.map((f, i) => (
            <div key={i} style={{ minHeight: '320px' }}>
              <FeatureCard feature={f} index={i} />
            </div>
          ))}
        </div>

        {/* ── Bottom CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col items-center"
          style={{ marginTop: '100px', gap: '24px' }}
        >
          <div className="h-px w-40" style={{ background: 'linear-gradient(90deg, transparent, rgba(0,212,170,0.3), transparent)' }} />
          <p className="text-sm text-white/30 font-[Space_Grotesk] tracking-widest uppercase leading-none">
            All features. Zero compromise.
          </p>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 60px rgba(0,212,170,0.3)' }}
            whileTap={{ scale: 0.97 }}
            className="px-14 py-5 rounded-full bg-gradient-to-r from-teal to-teal-dark text-black font-bold text-base tracking-wide leading-none"
          >
            Pre-Order Now — $299
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

/* ── Wide banner card for feature 06 ── */
function WideFeatureCard({ feature, index }: { feature: (typeof features)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const mx = useMotionValue(0);
  const gx = useTransform(mx, [-0.5, 0.5], ['20%', '80%']);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.8, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { mx.set(0); setHovered(false); }}
      className="relative cursor-default"
    >
      {/* Border glow */}
      <motion.div
        className="absolute -inset-[1px] rounded-3xl pointer-events-none"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ background: `linear-gradient(90deg, ${feature.border}, transparent 30%, ${feature.border} 70%, transparent)` }}
      />

      <div
        className="relative rounded-3xl overflow-hidden"
        style={{
          background: hovered ? `${feature.bgGlow}, #0f0f0f` : '#0c0c0c',
          border: `1px solid ${hovered ? feature.border : 'rgba(255,255,255,0.06)'}`,
          boxShadow: hovered ? `0 30px 80px -20px ${feature.glow}` : 'none',
          transition: 'all 0.4s ease',
          padding: '48px 56px',
        }}
      >
        {/* Spotlight */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 40% 100% at ${gx} 50%, ${feature.glow} 0%, transparent 70%)`,
            opacity: hovered ? 1 : 0,
            transition: 'opacity 0.3s',
          }}
        />
        <motion.div
          className="absolute top-0 left-0 right-0 h-[1px] pointer-events-none"
          animate={{ opacity: hovered ? 1 : 0 }}
          style={{ background: `linear-gradient(90deg, transparent 10%, ${feature.accent}, transparent 90%)` }}
        />

        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12 text-center">
          {/* Icon */}
          <motion.div
            className="shrink-0 flex items-center justify-center rounded-2xl"
            animate={{
              background: hovered ? `radial-gradient(circle, ${feature.glow}, rgba(255,255,255,0.06))` : `${feature.glow.replace('0.18', '0.08')}`,
              borderColor: hovered ? feature.border : `${feature.border.replace('0.25', '0.15')}`,
              color: hovered ? '#fff' : feature.accent,
            }}
            style={{ width: 56, height: 56, border: '1px solid' }}
          >
            {feature.icon}
          </motion.div>

          {/* Text content */}
          <div className="flex-1">
            <div className="flex items-center justify-center gap-3 mb-2">
              <h3
                className="text-xl sm:text-2xl font-bold font-[Space_Grotesk] transition-colors duration-300"
                style={{ color: hovered ? '#fff' : 'rgba(255,255,255,0.88)' }}
              >
                {feature.title}
              </h3>
              <span
                className="text-[10px] uppercase tracking-[0.1em] px-2.5 py-1 rounded-full border"
                style={{
                  color: hovered ? feature.accent : 'rgba(255,255,255,0.25)',
                  borderColor: hovered ? feature.border : 'rgba(255,255,255,0.08)',
                  background: hovered ? feature.glow : 'transparent',
                  transition: 'all 0.3s',
                }}
              >
                {feature.tag}
              </span>
            </div>
            <p
              className="text-[13px] leading-relaxed max-w-xl mx-auto transition-colors duration-300"
              style={{ color: hovered ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.32)' }}
            >
              {feature.description}
            </p>
          </div>

          {/* Stat */}
          <div className="shrink-0">
            <div
              className="text-5xl sm:text-6xl font-bold font-[Space_Grotesk] leading-none transition-all duration-300"
              style={{ color: hovered ? feature.accent : 'rgba(255,255,255,0.12)' }}
            >
              {feature.stat}
            </div>
            <div
              className="text-xs uppercase tracking-[0.15em] mt-2 transition-colors duration-300"
              style={{ color: hovered ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.15)' }}
            >
              {feature.statLabel}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
