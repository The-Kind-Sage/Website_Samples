import { motion } from 'framer-motion';

const features = [
  {
    icon: '🎵',
    title: 'Adaptive ANC',
    description: 'AI-powered noise cancellation that learns your environment and adjusts in real-time for pure, uninterrupted sound.',
    accent: 'from-teal to-teal-glow',
  },
  {
    icon: '⚡',
    title: '8-Hour Playback',
    description: 'All-day battery life with 32 extra hours in the case. 10-minute fast charge gives you 2 hours of listening.',
    accent: 'from-cyber-orange to-copper-light',
  },
  {
    icon: '🔊',
    title: 'Spatial Audio 360°',
    description: 'Head-tracked spatial audio with dynamic head tracking for an immersive, cinema-grade listening experience.',
    accent: 'from-teal-glow to-teal',
  },
  {
    icon: '📱',
    title: 'Seamless Multi-Connect',
    description: 'Bluetooth 5.4 LE Audio with instant switching between phone, laptop, and tablet — zero lag, zero hassle.',
    accent: 'from-copper to-cyber-orange',
  },
  {
    icon: '💧',
    title: 'IPX5 Rated',
    description: 'Built to handle sweat, rain, and intense workouts. Sealed precision engineering meets everyday durability.',
    accent: 'from-teal to-teal-dark',
  },
  {
    icon: '🎙️',
    title: 'Crystal Voice Calls',
    description: '6-mic array with AI noise suppression ensures your voice comes through clear, even in noisy environments.',
    accent: 'from-cyber-orange-light to-cyber-orange',
  },
];

export default function FeaturesSection() {
  return (
    <section className="relative py-24 sm:py-36 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] bg-teal/[0.03] rounded-full blur-[200px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-teal/60 font-medium font-[Space_Grotesk]">
            Why AeroPulse Neo
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-[Space_Grotesk] tracking-tight mt-3 text-white">
            Premium in Every{' '}
            <span className="bg-gradient-to-r from-teal to-teal-glow bg-clip-text text-transparent">Detail</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/35 max-w-lg mx-auto">
            Six reasons why AeroPulse Neo redefines what wireless earbuds can be.
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative p-6 sm:p-7 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.1] transition-all duration-500"
            >
              {/* Hover glow */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.accent} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`} />

              <span className="text-2xl sm:text-3xl block mb-4">{feature.icon}</span>
              <h3 className="text-base sm:text-lg font-bold text-white/80 font-[Space_Grotesk] mb-2 group-hover:text-white transition-colors">
                {feature.title}
              </h3>
              <p className="text-xs sm:text-sm text-white/30 leading-relaxed group-hover:text-white/45 transition-colors">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
