import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Youtube, MapPin, Phone, Mail, Clock } from "lucide-react";
import { Logo } from "./Logo";
import { BRAND, NAV, SERVICES, DESTINATIONS } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[oklch(0.13_0.04_258)] text-white">
      <div className="absolute inset-0 bg-aurora opacity-30" aria-hidden />
      <div className="relative container-xl py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
          <div>
            <Logo variant="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              Nepal's most trusted education consultancy — guiding ambitious students to world-class
              universities across 25+ countries since 2010.
            </p>
            <div className="mt-6 flex gap-2">
              {[Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 transition hover:bg-white/10 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Explore" links={NAV.map((n) => ({ label: n.label, href: n.href }))} />
          <FooterCol
            title="Services"
            links={SERVICES.slice(0, 6).map((s) => ({ label: s.title, href: "/services" }))}
          />
          <FooterCol
            title="Destinations"
            links={DESTINATIONS.map((d) => ({ label: d.name, href: "/destinations" }))}
          />

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-white/50">
              Visit us
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[oklch(0.78_0.13_85)]" />{BRAND.address}</li>
              <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-[oklch(0.78_0.13_85)]" /><a href={`tel:${BRAND.phone}`}>{BRAND.phone}</a></li>
              <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-[oklch(0.78_0.13_85)]" /><a href={`mailto:${BRAND.email}`}>{BRAND.email}</a></li>
              <li className="flex gap-3"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-[oklch(0.78_0.13_85)]" />{BRAND.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/55 md:flex-row">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p>Designed &amp; developed with <span className="text-[oklch(0.78_0.13_85)]">♥</span> in Kathmandu, Nepal</p>
          <div className="flex gap-5">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-white/50">{title}</h4>
      <ul className="mt-5 space-y-2.5 text-sm text-white/75">
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.href} className="transition hover:text-white">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
