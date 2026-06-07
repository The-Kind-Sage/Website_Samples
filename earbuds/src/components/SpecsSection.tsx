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


export default function SpecsSection() {
  return (
    <section id="specs" className="relative w-full overflow-hidden" style={{ paddingTop: '160px', paddingBottom: '180px' }}>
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
            <span className="text-xs uppercase tracking-[0.3em] text-teal/60 font-medium font-[Space_Grotesk] leading-none">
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

        {/* ── Specs grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {specs.map((group, gi) => (
            <motion.div
              key={gi}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: gi * 0.15 }}
            >
              {/* Category heading */}
              <div className="flex items-center gap-3" style={{ marginBottom: '32px' }}>
                <div className="w-1 h-5 rounded-full bg-gradient-to-b from-teal to-teal-dark" />
                <h3 className="text-xs uppercase tracking-[0.2em] text-white/40 font-[Space_Grotesk] font-semibold leading-none">
                  {group.category}
                </h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {group.items.map((item, ii) => (
                  <motion.div
                    key={ii}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: gi * 0.15 + ii * 0.08 }}
                    className="group flex items-center justify-between rounded-xl border border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.1] transition-all duration-300"
                    style={{ padding: '22px 24px' }}
                  >
                    <div>
                      <p className="text-sm sm:text-base text-white/70 font-medium" style={{ marginBottom: '6px' }}>{item.label}</p>
                      <p className="text-xs text-white/30 leading-relaxed">{item.detail}</p>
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
