import { motion } from 'framer-motion';

const footerLinks = {
  Product: [
    { label: 'AeroPulse Neo', href: '#' },
    { label: 'AeroPulse Pro', href: '#' },
    { label: 'AeroPulse Sport', href: '#' },
    { label: 'Accessories', href: '#' },
    { label: 'Compare Models', href: '#' },
  ],
  Support: [
    { label: 'Help Center', href: '#' },
    { label: 'Setup Guide', href: '#' },
    { label: 'Warranty', href: '#' },
    { label: 'Returns', href: '#' },
    { label: 'Contact Us', href: '#' },
  ],
  Company: [
    { label: 'About AeroPulse', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
    { label: 'Sustainability', href: '#' },
    { label: 'Investors', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.07] bg-gradient-to-b from-black to-obsidian">

      {/* ── CTA strip ── */}
      <div className="border-b border-white/[0.07]">
        <div className="w-full max-w-6xl px-6 sm:px-8 lg:px-12" style={{ margin: '0 auto', paddingTop: '100px', paddingBottom: '100px' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center gap-8"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-3">
              <div className="h-px w-10 bg-gradient-to-r from-transparent to-teal/40" />
              <span className="text-xs uppercase tracking-[0.3em] text-teal/60 font-[Space_Grotesk]">
                Ready to experience it
              </span>
              <div className="h-px w-10 bg-gradient-to-l from-transparent to-teal/40" />
            </div>

            <h3 className="text-4xl sm:text-5xl md:text-6xl font-bold font-[Space_Grotesk] tracking-tight text-white leading-[1.05]">
              Ready to go{' '}
              <span className="bg-gradient-to-r from-teal to-teal-glow bg-clip-text text-transparent">
                wireless
              </span>
              ?
            </h3>

            <p className="text-base sm:text-lg text-white/40 max-w-lg leading-relaxed">
              Be the first to experience AeroPulse Neo. Pre-order now and get free express shipping worldwide.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto" style={{ marginTop: '8px' }}>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: '0 0 50px rgba(0,212,170,0.3)' }}
                whileTap={{ scale: 0.97 }}
                className="px-10 py-4 rounded-full bg-gradient-to-r from-teal to-teal-dark text-black font-bold text-base tracking-wide whitespace-nowrap"
              >
                Pre-Order — $299
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-10 py-4 rounded-full border border-white/10 text-white/50 font-medium text-base hover:bg-white/[0.05] transition-colors whitespace-nowrap"
              >
                Join Waitlist
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Main footer grid ── */}
      <div className="w-full max-w-6xl px-6 sm:px-8 lg:px-12" style={{ margin: '0 auto', paddingTop: '88px', paddingBottom: '88px' }}>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

          {/* Brand column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-3" style={{ marginBottom: '24px' }}>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal to-cyber-orange flex items-center justify-center shrink-0">
                <span className="text-base font-bold text-black font-[Space_Grotesk]">AP</span>
              </div>
              <div>
                <p className="text-white font-bold text-xl font-[Space_Grotesk] leading-tight">AeroPulse</p>
                <p className="text-white/30 text-sm leading-tight tracking-wide" style={{ marginTop: '2px' }}>Sound Unbound</p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-white/35 leading-relaxed max-w-xs" style={{ marginBottom: '32px' }}>
              Premium wireless earbuds crafted with matte obsidian casing, copper-coiled drivers, and translucent smoked-glass design.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {['X', 'IG', 'YT', 'IN'].map((social, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.15, backgroundColor: 'rgba(0,212,170,0.12)' }}
                  className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-xs font-bold text-white/40 hover:text-teal transition-colors"
                >
                  {social}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links], ci) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * (ci + 1) }}
            >
              <h4
                className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50 font-[Space_Grotesk]"
                style={{ marginBottom: '24px' }}
              >
                {category}
              </h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {links.map((link, li) => (
                  <li key={li}>
                    <a
                      href={link.href}
                      className="text-sm sm:text-base text-white/35 hover:text-teal transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/[0.05]">
        <div className="w-full max-w-6xl px-6 sm:px-8 lg:px-12" style={{ margin: '0 auto', paddingTop: '32px', paddingBottom: '32px' }}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
            <p className="text-sm text-white/20 text-center sm:text-left">
              © 2026 AeroPulse Audio Inc. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              {['Privacy Policy', 'Terms of Service', 'Cookie Settings'].map((item, i) => (
                <a
                  key={i}
                  href="#"
                  className="text-sm text-white/25 hover:text-white/50 transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-teal/50 animate-pulse" />
              <span className="text-xs text-white/20 font-mono">
                Photorealistic · Ray Traced · 60fps
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
