import { motion } from 'framer-motion';

const footerLinks = {
  Product: [
    { label: 'AURORA', href: '#' },
    { label: 'AURORA Pro', href: '#' },
    { label: 'AURORA Sport', href: '#' },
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
    { label: 'About AURORA', href: '#' },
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
        <div className="w-full max-w-6xl px-6 sm:px-8 lg:px-12" style={{ margin: '0 auto', paddingTop: '120px', paddingBottom: '120px' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center gap-10"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-3">
              <div className="h-px w-10 bg-gradient-to-r from-transparent to-teal/40" />
              <span className="text-xs uppercase tracking-[0.3em] text-teal/60 font-[Space_Grotesk] leading-none">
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
              Be the first to experience AURORA. Pre-order now and get free express shipping worldwide.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto" style={{ marginTop: '12px' }}>
              <motion.button
                whileHover={{ scale: 1.04, boxShadow: '0 0 50px rgba(0,212,170,0.3)' }}
                whileTap={{ scale: 0.97 }}
                className="px-12 py-5 rounded-full bg-gradient-to-r from-teal to-teal-dark text-black font-bold text-base tracking-wide leading-none whitespace-nowrap"
              >
                Pre-Order — $299
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-12 py-5 rounded-full border border-white/10 text-white/50 font-medium text-base leading-none hover:bg-white/[0.05] transition-colors whitespace-nowrap"
              >
                Join Waitlist
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Main footer grid ── */}
      <div className="w-full max-w-6xl px-6 sm:px-8 lg:px-12" style={{ margin: '0 auto', paddingTop: '100px', paddingBottom: '100px' }}>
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
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal to-teal-glow flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(0,212,170,0.15)]">
                <svg className="w-6 h-6 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 19h20L12 2z" />
                  <circle cx="12" cy="14" r="2" fill="currentColor" />
                </svg>
              </div>
              <div>
                <p className="text-white font-bold text-xl font-[Space_Grotesk] leading-tight tracking-[0.1em]">AURORA</p>
                <p className="text-white/30 text-sm leading-tight tracking-wide" style={{ marginTop: '2px' }}>Sound Unbound</p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-white/35 leading-relaxed max-w-xs" style={{ marginBottom: '36px' }}>
              Premium wireless earbuds crafted with matte obsidian casing, copper-coiled drivers, and translucent smoked-glass design.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {[
                { name: 'X', svg: (<svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>) },
                { name: 'IG', svg: (<svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg>) },
                { name: 'YT', svg: (<svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>) },
                { name: 'IN', svg: (<svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>) },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.15, backgroundColor: 'rgba(0,212,170,0.12)' }}
                  className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-white/40 hover:text-teal transition-colors"
                >
                  {social.svg}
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
                className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50 font-[Space_Grotesk] leading-none"
                style={{ marginBottom: '28px' }}
              >
                {category}
              </h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                {links.map((link, li) => (
                  <li key={li}>
                    <a
                      href={link.href}
                      className="text-sm sm:text-base text-white/35 leading-relaxed hover:text-teal transition-colors duration-200"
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
        <div className="w-full max-w-6xl px-6 sm:px-8 lg:px-12" style={{ margin: '0 auto', paddingTop: '36px', paddingBottom: '36px' }}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
            <p className="text-sm text-white/20 text-center sm:text-left">
              © 2026 AURORA Audio Inc. All rights reserved.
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
              <span className="text-xs text-white/20 font-[Space_Grotesk] leading-none">
                Photorealistic · Ray Traced · 60fps
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
