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
    <section id="specs" className="relative py-24 sm:py-36 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-obsidian/50 to-black" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-teal/60 font-medium font-[Space_Grotesk]">
            Technical Details
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-[Space_Grotesk] tracking-tight mt-3 text-white">
            Specifications
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/35 max-w-lg mx-auto">
            Every detail engineered for uncompromising audio quality and premium craftsmanship.
          </p>
        </motion.div>

        {/* Storyboard timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-14 sm:mb-18"
        >
          <h3 className="text-[10px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-widest text-white/25 mb-6 sm:mb-8 text-center font-[Space_Grotesk]">
            Animation Storyboard
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {storyboardScenes.map((scene, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group"
              >
                <div className="p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.04] transition-colors duration-500">
                  <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-br ${scene.color} flex items-center justify-center mb-3 sm:mb-4`}>
                    <span className="text-[10px] sm:text-xs font-bold text-black">{i + 1}</span>
                  </div>
                  <p className="text-[9px] sm:text-[10px] font-mono text-white/25 mb-1">{scene.time}</p>
                  <h4 className="text-xs sm:text-sm font-semibold text-white/70 font-[Space_Grotesk] leading-tight">{scene.name}</h4>
                  <p className="text-[9px] sm:text-[11px] text-white/25 mt-1.5 sm:mt-2 leading-relaxed">{scene.shot}</p>

                  <div className="mt-3 sm:mt-4 h-0.5 rounded-full bg-white/[0.04] overflow-hidden">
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

        {/* Specs grid — 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {specs.map((group, gi) => (
            <motion.div
              key={gi}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: gi * 0.15 }}
            >
              <h3 className="text-[10px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-widest text-white/30 mb-4 sm:mb-5 font-[Space_Grotesk] font-semibold">
                {group.category}
              </h3>
              <div className="space-y-3">
                {group.items.map((item, ii) => (
                  <motion.div
                    key={ii}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: gi * 0.15 + ii * 0.08 }}
                    className="flex items-center justify-between p-3.5 sm:p-4 rounded-xl border border-white/[0.04] bg-white/[0.015] hover:bg-white/[0.035] hover:border-white/[0.08] transition-all duration-300 group"
                  >
                    <div className="min-w-0 mr-3">
                      <p className="text-xs sm:text-sm text-white/60 font-medium leading-tight">{item.label}</p>
                      <p className="text-[10px] sm:text-[11px] text-white/25 mt-0.5 leading-tight truncate">{item.detail}</p>
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-teal/70 font-[Space_Grotesk] group-hover:text-teal transition-colors shrink-0">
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
