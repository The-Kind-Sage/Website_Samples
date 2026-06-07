import { motion } from 'framer-motion';

const specs = [
  {
    category: 'Audio Performance',
    items: [
      { label: 'Drivers', value: '13mm Copper', detail: 'Custom copper-coiled dynamic drivers' },
      { label: 'Frequency Response', value: '5Hz – 40kHz', detail: 'Extended range, Hi-Res certified' },
      { label: 'ANC', value: '40dB Reduction', detail: 'Adaptive active noise cancellation' },
      { label: 'Codec Support', value: 'LDAC / aptX', detail: '24-bit / 96kHz Hi-Res audio' },
    ],
  },
  {
    category: 'Design & Build',
    items: [
      { label: 'Casing', value: 'Matte Obsidian', detail: 'Premium anodized finish' },
      { label: 'Stem', value: 'Smoked Glass', detail: 'Translucent with visible circuitry' },
      { label: 'Weight', value: '5.2g / bud', detail: 'Ultra-light for all-day comfort' },
      { label: 'IP Rating', value: 'IPX5', detail: 'Sweat & splash resistant' },
    ],
  },
  {
    category: 'Battery & Connectivity',
    items: [
      { label: 'Battery Life', value: '8h + 32h', detail: 'Earbuds + charging case total' },
      { label: 'Fast Charge', value: '10 min = 2h', detail: 'Quick boost when you need it' },
      { label: 'Bluetooth', value: '5.4 LE Audio', detail: 'Ultra-low latency, multi-device' },
      { label: 'Wireless Charge', value: 'Qi2 / MagSafe', detail: 'Magnetic alignment charging' },
    ],
  },
];

const storyboardScenes = [
  { time: '0:00 – 0:03', name: 'Monolith Rise', shot: 'ECU, Macro, Low-angle', color: 'from-teal to-teal-dark' },
  { time: '0:03 – 0:07', name: 'Levitation & Split', shot: 'Medium, 45° Orbital', color: 'from-cyber-orange to-copper' },
  { time: '0:07 – 0:11', name: 'Sonic Blast', shot: 'Frontal Macro, Locked', color: 'from-teal-glow to-teal' },
  { time: '0:11 – 0:15', name: 'Hero Lineup', shot: 'Wide, Eye-level, Symmetrical', color: 'from-white/50 to-white/20' },
];

export default function SpecsSection() {
  return (
    <section id="specs" className="relative w-full overflow-hidden" style={{ paddingTop: '140px', paddingBottom: '160px' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-obsidian/50 to-black" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] bg-teal/[0.025] rounded-full blur-[250px]" />
      </div>

      <div className="relative z-10 w-full max-w-6xl px-6 sm:px-8 lg:px-12" style={{ margin: '0 auto' }}>

        {/* ── Section header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
          style={{ marginBottom: '96px' }}
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px w-10 bg-gradient-to-r from-transparent to-teal/40" />
            <span className="text-xs uppercase tracking-[0.3em] text-teal/60 font-medium font-[Space_Grotesk]">
              Technical Details
            </span>
            <div className="h-px w-10 bg-gradient-to-l from-transparent to-teal/40" />
          </div>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold font-[Space_Grotesk] tracking-tight text-white" style={{ marginBottom: '24px' }}>
            Specifications
          </h2>
          <p className="text-base sm:text-lg text-white/40 max-w-xl mx-auto leading-relaxed">
            Every detail engineered for uncompromising audio quality and premium craftsmanship.
          </p>
        </motion.div>

        {/* ── Storyboard timeline ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ marginBottom: '100px' }}
        >
          <p className="text-xs uppercase tracking-[0.25em] text-white/25 text-center font-[Space_Grotesk]" style={{ marginBottom: '40px' }}>
            Animation Storyboard
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {storyboardScenes.map((scene, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group"
              >
                <div className="p-7 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] transition-colors duration-500">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${scene.color} flex items-center justify-center`} style={{ marginBottom: '20px' }}>
                    <span className="text-sm font-bold text-black">{i + 1}</span>
                  </div>
                  <p className="text-[11px] font-mono text-white/30" style={{ marginBottom: '8px' }}>{scene.time}</p>
                  <h4 className="text-base font-semibold text-white/75 font-[Space_Grotesk]" style={{ marginBottom: '8px' }}>{scene.name}</h4>
                  <p className="text-sm text-white/30 leading-relaxed" style={{ marginBottom: '20px' }}>{scene.shot}</p>
                  <div className="h-[2px] rounded-full bg-white/[0.05] overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full bg-gradient-to-r ${scene.color}`}
                      initial={{ width: '0%' }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.5 + i * 0.15, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Specs grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          {specs.map((group, gi) => (
            <motion.div
              key={gi}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: gi * 0.15 }}
            >
              {/* Category heading */}
              <div className="flex items-center gap-3" style={{ marginBottom: '28px' }}>
                <div className="w-1 h-5 rounded-full bg-gradient-to-b from-teal to-teal-dark" />
                <h3 className="text-xs uppercase tracking-[0.2em] text-white/40 font-[Space_Grotesk] font-semibold">
                  {group.category}
                </h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {group.items.map((item, ii) => (
                  <motion.div
                    key={ii}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: gi * 0.15 + ii * 0.08 }}
                    className="group flex items-center justify-between rounded-xl border border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.1] transition-all duration-300"
                    style={{ padding: '18px 20px' }}
                  >
                    <div>
                      <p className="text-sm sm:text-base text-white/70 font-medium" style={{ marginBottom: '4px' }}>{item.label}</p>
                      <p className="text-xs text-white/30 leading-snug">{item.detail}</p>
                    </div>
                    <span className="text-sm sm:text-base font-bold text-teal/70 font-[Space_Grotesk] group-hover:text-teal transition-colors shrink-0 ml-4">
                      {item.value}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
