import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "./Logo";
import { NAV, BRAND } from "@/lib/site-data";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-border/60 bg-background/85 py-3 backdrop-blur-xl"
            : "py-5 bg-background/40 backdrop-blur-sm"
        }`}
      >
        <div className="container-xl flex items-center justify-between gap-4">
          <Link to="/" aria-label="EduThru home" className="shrink-0">
            <Logo className="text-foreground" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="group relative rounded-full px-3.5 py-2 text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
                activeProps={{ className: "text-foreground" }}
              >
                <span>{item.label}</span>
                <span className="pointer-events-none absolute inset-x-3 -bottom-px h-px origin-center scale-x-0 bg-foreground transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA + phone */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${BRAND.phone}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground/70 transition hover:text-foreground"
            >
              <Phone className="h-4 w-4" />
              {BRAND.phone}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5"
            >
              <span>Free Counseling</span>
              <span>→</span>
            </Link>
          </div>

          {/* Hamburger — mobile & tablet */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="lg:hidden inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden fixed inset-0 z-40 bg-background/95 backdrop-blur-2xl"
          >
            <div className="container-xl pt-24 pb-8">
              <nav className="flex flex-col gap-1">
                {NAV.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.04, duration: 0.3 }}
                  >
                    <Link
                      to={item.href}
                      onClick={() => setOpen(false)}
                      className="block border-b border-border/60 py-3.5 font-display text-xl font-semibold text-foreground transition hover:text-foreground/70"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.35 }}
                className="mt-8 flex flex-col gap-4"
              >
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full items-center justify-center rounded-full bg-foreground px-6 py-4 font-semibold text-background"
                >
                  Book Free Counseling →
                </Link>
                <a
                  href={`tel:${BRAND.phone}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground"
                >
                  <Phone className="h-4 w-4" />
                  {BRAND.phone}
                </a>
                <p className="text-center text-xs text-muted-foreground">
                  {BRAND.address}
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
