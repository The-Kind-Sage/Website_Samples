import { motion } from 'framer-motion';

const footerLinks = {
  product: [
    { label: 'AeroPulse Neo', href: '#' },
    { label: 'AeroPulse Pro', href: '#' },
    { label: 'AeroPulse Sport', href: '#' },
    { label: 'Accessories', href: '#' },
    { label: 'Compare Models', href: '#' },
  ],
  support: [
    { label: 'Help Center', href: '#' },
    { label: 'Setup Guide', href: '#' },
    { label: 'Warranty', href: '#' },
    { label: 'Returns', href: '#' },
    { label: 'Contact Us', href: '#' },
  ],
  company: [
    { label: 'About AeroPulse', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
    { label: 'Sustainability', href: '#' },
    { label: 'Investors', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-gradient-to-b from-black to-obsidian">
      {/* Newsletter / CTA strip */}
      <div className="border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col lg:flex-row items-center justify-between gap-8"
          >
            <div className="text-center lg:text-left">
              <h3 className="text-2xl sm:text-3xl font-bold font-[Space_Grotesk] tracking-tight text-white">
                Ready to go <span className="bg-gradient-to-r from-teal to-teal-glow bg-clip-text text-transparent">wireless</span>?
              </h3>
              <p className="mt-2 text-sm sm:text-base text-white/40 max-w-md">
                Be the first to experience AeroPulse Neo. Pre-order now and get free express shipping.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: '0 0 40px rgba(0,212,170,0.25)' }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-teal to-teal-dark text-black font-bold text-sm tracking-wide whitespace-nowrap"
              >
                Pre-Order — $299
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-3.5 rounded-full border border-white/10 text-white/50 font-medium text-sm hover:bg-white/[0.04] transition-colors whitespace-nowrap"
              >
                Join Waitlist
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Brand column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="col-span-2 sm:col-span-2 lg:col-span-2"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal to-cyber-orange flex items-center justify-center shrink-0">
                <span className="text-sm font-bold text-black font-[Space_Grotesk]">AP</span>
              </div>
              <div>
                <p className="text-white font-bold text-lg font-[Space_Grotesk] leading-tight">AeroPulse</p>
                <p className="text-white/30 text-xs leading-tight tracking-wide">Sound Unbound</p>
              </div>
            </div>
            <p className="text-sm text-white/35 leading-relaxed max-w-xs mb-6">
              Premium wireless earbuds crafted with matte obsidian casing, copper-coiled drivers, and translucent smoked-glass design.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-4">
              {['X', 'IG', 'YT', 'IN'].map((social, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.15, backgroundColor: 'rgba(0,212,170,0.15)' }}
                  className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-[10px] font-bold text-white/40 hover:text-teal transition-colors"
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
              <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-white/50 mb-5 font-[Space_Grotesk]">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link, li) => (
                  <li key={li}>
                    <a
                      href={link.href}
                      className="text-sm text-white/30 hover:text-teal transition-colors duration-200 leading-relaxed"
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

      {/* Bottom bar */}
      <div className="border-t border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/20 text-center sm:text-left">
              © 2026 AeroPulse Audio Inc. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              {['Privacy Policy', 'Terms of Service', 'Cookie Settings'].map((item, i) => (
                <a
                  key={i}
                  href="#"
                  className="text-xs text-white/20 hover:text-white/40 transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-teal/50 animate-pulse" />
              <span className="text-[10px] text-white/20 font-mono">
                Photorealistic · Ray Traced · 60fps
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
