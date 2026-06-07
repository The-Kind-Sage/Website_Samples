import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const navLinks = [
  { label: 'Experience', href: '#scene1' },
  { label: 'Technology', href: '#scene2' },
  { label: 'Sound', href: '#scene3' },
  { label: 'Specs', href: '#specs' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-10 lg:px-12 py-4 sm:py-5 bg-gradient-to-b from-black/90 via-black/60 to-transparent backdrop-blur-md"
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal to-teal-glow flex items-center justify-center shadow-[0_0_20px_rgba(0,212,170,0.2)]">
            <svg className="w-5 h-5 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 19h20L12 2z" />
              <circle cx="12" cy="14" r="2" fill="currentColor" />
            </svg>
          </div>
          <span className="text-white font-bold text-base sm:text-lg tracking-[0.15em] font-[Space_Grotesk] leading-none">
            AURORA
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm text-white/50 font-medium">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-teal transition-colors duration-300 relative py-1"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="hidden md:block px-5 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-teal to-teal-dark text-black leading-none hover:shadow-[0_0_30px_rgba(0,212,170,0.3)] transition-shadow duration-300"
        >
          Pre-Order
        </motion.button>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex flex-col items-center justify-center w-9 h-9 gap-1.5 rounded-lg bg-white/[0.05] border border-white/[0.08]"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block w-4 h-0.5 bg-white/60 rounded-full origin-center"
          />
          <motion.span
            animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block w-4 h-0.5 bg-white/60 rounded-full"
          />
          <motion.span
            animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block w-4 h-0.5 bg-white/60 rounded-full origin-center"
          />
        </button>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl md:hidden flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => setMobileOpen(false)}
                  className="text-2xl font-semibold text-white/70 hover:text-teal transition-colors font-[Space_Grotesk] tracking-tight"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: 0.35 }}
                onClick={() => setMobileOpen(false)}
                className="mt-4 px-8 py-3 rounded-full bg-gradient-to-r from-teal to-teal-dark text-black font-bold text-base"
              >
                Pre-Order — $299
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
