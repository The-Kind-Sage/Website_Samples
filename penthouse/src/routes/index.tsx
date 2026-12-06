import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, type Variants } from "framer-motion";
import {
  MapPin, Phone, Mail, Star, Wifi, Tv, Snowflake, Utensils, Refrigerator,
  WashingMachine, Wind, Briefcase, Droplets, Zap, ShieldCheck, ArrowUpDown,
  Car, MessageCircle, ArrowRight, Users, Bed, Square,
  Sparkles, Mountain, Instagram, Facebook,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

import heroImg from "@/assets/hero.jpg";
import aptStudio from "@/assets/apt-studio.jpg";
import aptExec from "@/assets/apt-executive.jpg";
import aptFamily from "@/assets/apt-family.jpg";
import aptPent from "@/assets/apt-penthouse.jpg";
import whyImg from "@/assets/why-choose.jpg";
import lifeNomad from "@/assets/life-nomad.jpg";
import lifeBalcony from "@/assets/life-balcony.jpg";
import galBedroom from "@/assets/gal-bedroom.jpg";
import galKitchen from "@/assets/gal-kitchen.jpg";
import galBath from "@/assets/gal-bath.jpg";
import galLake from "@/assets/gal-lake.jpg";
import ctaImg from "@/assets/cta.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "POM'S Penthouse — Luxury Serviced Apartments in Lakeside, Pokhara" },
      { name: "description", content: "Premium serviced apartments in Lakeside, Pokhara. Daily, weekly and monthly stays with hotel comfort and home privacy — overlooking Phewa Lake and the Annapurnas." },
      { name: "keywords", content: "Pokhara serviced apartments, Lakeside Pokhara accommodation, luxury apartments Nepal, Phewa Lake stay, long-term rental Pokhara, digital nomad Pokhara, penthouse Pokhara" },
      { property: "og:title", content: "POM'S Penthouse — Luxury Serviced Apartments in Lakeside, Pokhara" },
      { property: "og:description", content: "Hotel comfort. Home privacy. Designed for modern travelers, families and digital nomads." },
      { property: "og:image", content: heroImg },
      { property: "og:image:alt", content: "POM'S Penthouse — luxury living with views of Phewa Lake and the Annapurnas" },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "POM'S Penthouse — Luxury Serviced Apartments in Lakeside, Pokhara" },
      { name: "twitter:description", content: "Hotel comfort. Home privacy. Premium stays in Lakeside, Pokhara." },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: heroImg },
    ],
    links: [
      { rel: "canonical", href: "/" },
      // Use existing favicon under /public/favicon/ so browser doesn't 404 /favicon.ico
      { rel: "icon", href: "/favicon/favicon-32x32.png", type: "image/png" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LodgingBusiness",
          name: "POM'S Penthouse",
          description:
            "Luxury serviced apartments in Lakeside, Pokhara, Nepal. Daily, weekly and monthly stays with hotel comfort and home privacy.",
          image: heroImg,
          priceRange: "$$$",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Lakeside",
            addressLocality: "Pokhara",
            addressCountry: "NP",
          },
          amenityFeature: [
            { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
            { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
            { "@type": "LocationFeatureSpecification", name: "Kitchen", value: true },
            { "@type": "LocationFeatureSpecification", name: "Washing Machine", value: true },
            { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
            { "@type": "LocationFeatureSpecification", name: "Backup Power", value: true },
          ],
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            reviewCount: "120",
          },
        }),
      },
    ],
  }),
  component: PomsLanding,
});

/* ---------- Motion presets ---------- */
function openBooking(apartment?: string) {
  window.dispatchEvent(new CustomEvent("poms:open-booking", { detail: apartment }));
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as any } },
};
const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

/* ---------- Navbar ---------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    ["Home", "#home"], ["Apartments", "#apartments"], ["Amenities", "#amenities"],
    ["Rooms", "#rooms"], ["Gallery", "#gallery"], ["About", "#about"], ["Contact", "#contact"],
  ] as const;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border shadow-[0_4px_30px_-15px_rgba(0,0,0,0.15)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        {/* Logo */}
        <a href="#home" className={`flex shrink-0 items-center gap-2 ${scrolled ? "text-luxury-black" : "text-white"}`}>
          <span className="font-display text-2xl font-bold tracking-tight">POM&apos;S</span>
          <span className="hidden text-[10px] uppercase tracking-[0.3em] opacity-70 sm:inline">Penthouse</span>
        </a>

        {/* Desktop Nav */}
        <nav className={`hidden items-center gap-5 text-[13px] xl:flex ${scrolled ? "text-luxury-black/80" : "text-white/85"}`}>
          {links.map(([label, href]) => (
            <a key={href} href={href} className="relative whitespace-nowrap transition hover:text-gold after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full">
              {label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href="tel:+9779800000000"
            className={`hidden items-center gap-1.5 whitespace-nowrap text-xs font-medium transition lg:inline-flex ${
              scrolled ? "text-luxury-black hover:text-gold" : "text-white hover:text-gold"
            }`}
          >
            <Phone className="size-3.5 shrink-0" />
            <span className="hidden xl:inline">+977 980-000-0000</span>
            <span className="xl:hidden">Call</span>
          </a>
          <a
            href="https://wa.me/9779800000000"
            target="_blank" rel="noreferrer"
            className={`hidden items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-medium transition sm:inline-flex ${
              scrolled
                ? "border-luxury-black/15 text-luxury-black hover:border-gold hover:text-gold"
                : "border-white/30 text-white hover:border-gold hover:text-gold"
            }`}
          >
            <MessageCircle className="size-3.5 shrink-0" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => openBooking()}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-luxury-black transition hover:brightness-110"
          >
            Book Now <ArrowRight className="size-3.5 shrink-0" />
          </button>

          {/* Mobile hamburger for nav on smaller screens */}
          <MobileMenu scrolled={scrolled} links={links} />
        </div>
      </div>
    </header>
  );
}

/* ---------- Mobile Menu ---------- */
function MobileMenu({ scrolled, links }: { scrolled: boolean; links: readonly (readonly [string, string])[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`inline-flex flex-col items-center justify-center gap-1 rounded-md p-2 transition ${
          scrolled ? "text-luxury-black" : "text-white"
        }`}
        aria-label="Toggle menu"
      >
        <span className={`block h-px w-5 bg-current transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`} />
        <span className={`block h-px w-5 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
        <span className={`block h-px w-5 bg-current transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
      </button>
      {open && (
        <div className="absolute right-4 top-full mt-2 w-52 overflow-hidden rounded-xl border border-border bg-background/95 p-2 shadow-xl backdrop-blur-xl">
          <nav className="flex flex-col">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-luxury-black/80 transition hover:bg-muted hover:text-gold"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="mt-2 border-t border-border pt-2">
            <a href="tel:+9779800000000" className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-luxury-black/80 transition hover:bg-muted hover:text-gold">
              <Phone className="size-4" /> +977 980-000-0000
            </a>
            <a href="https://wa.me/9779800000000" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-luxury-black/80 transition hover:bg-muted hover:text-gold">
              <MessageCircle className="size-4" /> WhatsApp
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section id="home" className="relative isolate h-[100svh] min-h-[680px] w-full overflow-hidden">
      <img src={heroImg} alt="Luxury penthouse overlooking Phewa Lake, Pokhara" className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/80" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />

      <motion.div
        initial="hidden" animate="show" variants={stagger}
        className="relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-6 text-center text-white"
      >
        <motion.div variants={fadeUp} className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-gold">
          <span className="h-px w-10 bg-gold" />
          Luxury Serviced Apartments in Pokhara
          <span className="h-px w-10 bg-gold" />
        </motion.div>
        <motion.h1 variants={fadeUp} className="font-display text-5xl font-medium leading-[1.05] sm:text-6xl md:text-7xl lg:text-[88px]">
          Experience Luxury Living<br className="hidden sm:block" /> in the Heart of <span className="italic text-gold">Lakeside</span>
        </motion.h1>
        <motion.p variants={fadeUp} className="mt-7 max-w-2xl text-base text-white/80 sm:text-lg">
          Stay in beautifully designed serviced apartments offering premium comfort, privacy
          and stunning mountain views — for daily, weekly and monthly stays.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#apartments" className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-luxury-black transition hover:brightness-110">
            Explore Apartments <ArrowRight className="size-4" />
          </a>
          <button type="button" onClick={() => openBooking()} className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-7 py-3.5 text-sm font-medium uppercase tracking-wider text-white backdrop-blur-md transition hover:bg-white hover:text-luxury-black">
            Book Your Stay
          </button>
        </motion.div>

        {/* Trust badges */}
        <motion.div variants={fadeUp} className="absolute inset-x-4 bottom-10 mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-3 sm:bottom-16">
          {([
            ["Daily Rentals", Sparkles],
            ["Weekly Packages", Star],
            ["Monthly Stays", Bed],
            ["Prime Lakeside Location", MapPin],
          ] as const).map(([label, Icon]) => (
            <span key={label} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-white/90 backdrop-blur-md">
              <Icon className="size-3.5 text-gold" /> {label}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ---------- Section header helper ---------- */
function SectionEyebrow({ label, title, kicker, light = false }: { label: string; title: React.ReactNode; kicker?: string; light?: boolean }) {
  return (
    <motion.div
      initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={stagger}
      className="mx-auto max-w-3xl text-center"
    >
      <motion.div variants={fadeUp} className={`mb-4 flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.4em] ${light ? "text-gold" : "text-gold"}`}>
        <span className="h-px w-8 bg-gold" />{label}<span className="h-px w-8 bg-gold" />
      </motion.div>
      <motion.h2 variants={fadeUp} className={`font-display text-4xl font-medium leading-tight sm:text-5xl ${light ? "text-white" : "text-luxury-black"}`}>
        {title}
      </motion.h2>
      {kicker && (
        <motion.p variants={fadeUp} className={`mt-5 text-base ${light ? "text-white/70" : "text-muted-foreground"}`}>
          {kicker}
        </motion.p>
      )}
    </motion.div>
  );
}

/* ---------- Featured Apartments ---------- */
const APARTMENTS = [
  { name: "Deluxe Studio", img: aptStudio, price: "$65", desc: "An elegant studio retreat with mountain views, perfect for solo travelers and couples.", capacity: "1–2 Guests", area: "38 m²", features: ["Queen Bed", "Kitchenette", "Smart TV", "Mountain View"] },
  { name: "Executive Suite", img: aptExec, price: "$95", desc: "Refined one-bedroom suite tailored for the business traveler who refuses to compromise.", capacity: "1–3 Guests", area: "55 m²", features: ["King Bed", "Workspace", "Lounge Area", "Lake Glimpse"] },
  { name: "Family Apartment", img: aptFamily, price: "$140", desc: "Spacious two-bedroom apartment with a full kitchen and dining — a true home away from home.", capacity: "3–5 Guests", area: "82 m²", features: ["2 Bedrooms", "Full Kitchen", "Dining Area", "Washer"] },
  { name: "Penthouse Suite", img: aptPent, price: "$220", desc: "Our signature residence: double-height ceilings, panoramic Annapurna views and a private terrace.", capacity: "2–4 Guests", area: "120 m²", features: ["Private Terrace", "Fireplace", "Panorama View", "Premium Service"] },
];

function Apartments() {
  return (
    <section id="apartments" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionEyebrow
          label="The Residences"
          title={<>Featured <span className="italic text-gold">Apartments</span></>}
          kicker="Four signature residences, each designed with curated materials, considered light and the warmth of home."
        />
        <motion.div
          initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={stagger}
          className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-2"
        >
          {APARTMENTS.map((a) => (
            <motion.article
              key={a.name} variants={fadeUp}
              className="group relative flex flex-col overflow-hidden rounded-[2px] border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_40px_80px_-30px_rgba(17,17,17,0.4)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={a.img} alt={a.name} loading="lazy" className="size-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/80 via-luxury-black/10 to-transparent" />
                <span className="absolute left-5 top-5 rounded-full bg-gold/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-luxury-black">
                  Available
                </span>
                <span className="absolute right-5 top-5 flex items-baseline gap-1 rounded-full border border-white/30 bg-luxury-black/40 px-3 py-1 text-white backdrop-blur-md">
                  <span className="font-display text-base">{a.price}</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-white/70">/ night</span>
                </span>
                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between text-white">
                  <h3 className="font-display text-2xl font-medium sm:text-3xl">{a.name}</h3>
                  <div className="flex items-center gap-3 text-xs text-white/85">
                    <span className="inline-flex items-center gap-1"><Users className="size-3.5 text-gold" />{a.capacity}</span>
                    <span className="inline-flex items-center gap-1"><Square className="size-3.5 text-gold" />{a.area}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <p className="text-sm leading-relaxed text-muted-foreground">{a.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {a.features.map((f) => (
                    <span key={f} className="rounded-full border border-border bg-muted px-3 py-1 text-[11px] text-luxury-black/80">{f}</span>
                  ))}
                </div>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-5">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">From</span>
                    <span className="font-display text-xl text-luxury-black">{a.price}<span className="ml-1 text-xs text-muted-foreground">/ night</span></span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openBooking(a.name)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-luxury-black px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-gold hover:text-luxury-black"
                  >
                    Book Now <ArrowRight className="size-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Why Choose ---------- */
const WHY = [
  ["Fully Furnished", "Designer interiors, every detail considered."],
  ["High-Speed WiFi", "Fibre-grade connectivity, ideal for remote work."],
  ["Housekeeping", "Daily service to keep your stay effortless."],
  ["Secure Parking", "Private, 24/7 monitored parking on premises."],
  ["Elevator Access", "Every floor reached in quiet comfort."],
  ["Flexible Packages", "Daily, weekly and monthly stays — your way."],
  ["Mountain Views", "Wake up to the Annapurnas from your window."],
  ["Lakeside Location", "Steps from Phewa Lake and Lakeside Marg."],
];

/* ---------- Rooms ---------- */
const ROOMS = [
  { name: "Mountain View King Room", img: aptExec, price: "$55", size: "26 m²", beds: "1 King Bed", view: "Annapurna View", features: ["King Bed", "Smart TV", "Workspace", "En-suite Bath"] },
  { name: "Twin Comfort Room", img: aptStudio, price: "$48", size: "24 m²", beds: "2 Single Beds", view: "Garden View", features: ["2 Singles", "Mini Fridge", "Smart TV", "AC"] },
  { name: "Deluxe Double Room", img: aptFamily, price: "$70", size: "30 m²", beds: "1 Queen Bed", view: "Lakeside View", features: ["Queen Bed", "Lounge Chair", "Smart TV", "Rain Shower"] },
  { name: "Premier Lake View Room", img: aptPent, price: "$90", size: "34 m²", beds: "1 King Bed", view: "Phewa Lake View", features: ["King Bed", "Balcony", "Bathtub", "Premium Linen"] },
  { name: "Family Triple Room", img: aptFamily, price: "$110", size: "40 m²", beds: "1 Queen + 1 Single", view: "Mountain View", features: ["Sleeps 3", "Wardrobe", "Tea/Coffee", "AC"] },
  { name: "Penthouse Master Room", img: aptPent, price: "$160", size: "46 m²", beds: "1 King Bed", view: "Panoramic View", features: ["Private Terrace", "Soaking Tub", "Lounge", "Premium Service"] },
];

function Rooms() {
  return (
    <section id="rooms" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionEyebrow
          label="Our Rooms"
          title={<>Choose Your <span className="italic text-gold">Room</span></>}
          kicker="Individual rooms for shorter stays — refined, comfortable, and ready when you are."
        />
        <motion.div
          initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={stagger}
          className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          {ROOMS.map((r) => (
            <motion.article
              key={r.name} variants={fadeUp}
              className="group flex flex-col overflow-hidden border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_30px_60px_-25px_rgba(17,17,17,0.35)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={r.img} alt={r.name} loading="lazy" className="size-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/75 via-luxury-black/10 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-luxury-black/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold backdrop-blur-md">
                  {r.view}
                </span>
                <div className="absolute inset-x-4 bottom-4 text-white">
                  <h3 className="font-display text-xl font-medium">{r.name}</h3>
                  <div className="mt-1 flex items-center gap-3 text-[11px] text-white/85">
                    <span className="inline-flex items-center gap-1"><Bed className="size-3 text-gold" />{r.beds}</span>
                    <span className="inline-flex items-center gap-1"><Square className="size-3 text-gold" />{r.size}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap gap-1.5">
                  {r.features.map((f) => (
                    <span key={f} className="rounded-full border border-border bg-muted px-2.5 py-1 text-[10px] text-luxury-black/75">{f}</span>
                  ))}
                </div>
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-5">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">From</span>
                    <span className="font-display text-lg text-luxury-black">{r.price}<span className="ml-1 text-xs text-muted-foreground">/ night</span></span>
                  </div>
                  <button
                    type="button"
                    onClick={() => openBooking(r.name)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-luxury-black px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-gold hover:text-luxury-black"
                  >
                    Book Now <ArrowRight className="size-3" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function WhyChoose() {
  return (
    <section className="bg-muted py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.9, ease: [0.22,1,0.36,1] }}
          className="relative"
        >
          <div className="relative overflow-hidden">
            <img src={whyImg} alt="POM'S Penthouse building exterior" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden h-32 w-32 border border-gold bg-background p-5 sm:block">
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="font-display text-3xl text-gold">12+</span>
              <span className="mt-1 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Premium Units</span>
            </div>
          </div>
        </motion.div>

        <div>
          <div className="mb-4 flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-gold">
            <span className="h-px w-8 bg-gold" />Why POM&apos;S Penthouse
          </div>
          <h2 className="font-display text-4xl font-medium leading-tight text-luxury-black sm:text-5xl">
            A new standard for <span className="italic text-gold">serviced living</span> in Pokhara.
          </h2>
          <p className="mt-5 max-w-xl text-muted-foreground">
            Designed for travelers who expect the consistency of a five-star hotel and the
            soul of a private residence.
          </p>

          <motion.div
            initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger}
            className="mt-10 grid gap-x-6 gap-y-5 sm:grid-cols-2"
          >
            {WHY.map(([t, d]) => (
              <motion.div key={t} variants={fadeUp} className="group flex gap-4 border-l border-border pl-4 transition hover:border-gold">
                <div className="mt-1 size-1.5 shrink-0 rounded-full bg-gold" />
                <div>
                  <h4 className="font-display text-base font-semibold text-luxury-black">{t}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{d}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Amenities ---------- */
const AMENITIES = [
  ["Smart TV", Tv], ["Air Conditioning", Snowflake], ["Equipped Kitchen", Utensils],
  ["Refrigerator", Refrigerator], ["Washing Machine", WashingMachine], ["Private Balcony", Wind],
  ["Workspace", Briefcase], ["Hot Water", Droplets], ["Backup Power", Zap],
  ["Security Cameras", ShieldCheck], ["Elevator Access", ArrowUpDown], ["Free Parking", Car],
] as const;

function Amenities() {
  return (
    <section id="amenities" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionEyebrow
          label="In-Residence"
          title={<>Luxury <span className="italic text-gold">Amenities</span></>}
          kicker="Everything you'd expect from a premium hotel — quietly built into every apartment."
        />
        <motion.div
          initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={stagger}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden border border-border bg-border sm:grid-cols-3 lg:grid-cols-4"
        >
          {AMENITIES.map(([label, Icon]) => (
            <motion.div
              key={label} variants={fadeUp}
              className="group flex flex-col items-center justify-center gap-4 bg-background p-8 text-center transition-all duration-500 hover:bg-luxury-black hover:text-white"
            >
              <div className="grid size-14 place-items-center rounded-full border border-gold/40 text-gold transition group-hover:scale-110 group-hover:border-gold">
                <Icon className="size-6" />
              </div>
              <span className="text-sm font-medium tracking-wide">{label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Lifestyle showcase ---------- */
const LIFESTYLE = [
  { title: "Hotel comfort. Home privacy.", body: "Crisp linens, daily housekeeping and a concierge that anticipates — without ever knocking unannounced.", img: galBedroom, tag: "The Experience" },
  { title: "Perfect for digital nomads.", body: "Quiet workspaces, fibre WiFi and backup power so deadlines never depend on the city grid.", img: lifeNomad, tag: "Work From Pokhara" },
  { title: "Ideal for long-term living.", body: "Monthly rates, utilities included, flexible contracts — designed for stays measured in months, not nights.", img: lifeBalcony, tag: "Extended Stays" },
  { title: "Designed for modern travelers.", body: "From late check-ins to airport pickups, every touchpoint is curated to feel effortless and discreet.", img: aptExec, tag: "Signature Service" },
];

function Lifestyle() {
  return (
    <section className="bg-muted py-24 sm:py-32">
      <div className="mx-auto max-w-7xl space-y-24 px-6 sm:space-y-32">
        {LIFESTYLE.map((item, i) => {
          const reverse = i % 2 === 1;
          return (
            <div key={item.title} className={`grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <motion.div
                initial={{ opacity: 0, scale: 1.05 }} whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.1, ease: [0.22,1,0.36,1] }}
                className="overflow-hidden"
              >
                <img src={item.img} alt={item.title} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              </motion.div>
              <motion.div
                initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={stagger}
              >
                <motion.span variants={fadeUp} className="text-[10px] uppercase tracking-[0.4em] text-gold">{item.tag}</motion.span>
                <motion.h3 variants={fadeUp} className="mt-4 font-display text-3xl font-medium leading-tight text-luxury-black sm:text-4xl lg:text-5xl">
                  {item.title}
                </motion.h3>
                <motion.p variants={fadeUp} className="mt-5 max-w-lg text-muted-foreground">{item.body}</motion.p>
                <motion.a variants={fadeUp} href="#contact" className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-luxury-black transition hover:text-gold">
                  Enquire Now <ArrowRight className="size-4" />
                </motion.a>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------- Gallery (masonry) ---------- */
const GALLERY = [
  { src: aptPent, label: "Living Room", span: "row-span-2" },
  { src: galBedroom, label: "Bedroom", span: "" },
  { src: galKitchen, label: "Kitchen", span: "" },
  { src: lifeBalcony, label: "Balcony View", span: "row-span-2" },
  { src: galLake, label: "Phewa Lake", span: "" },
  { src: galBath, label: "Bathroom", span: "" },
  { src: whyImg, label: "Exterior", span: "" },
  { src: aptExec, label: "Suite", span: "" },
];

function Gallery() {
  return (
    <section id="gallery" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionEyebrow
          label="The Gallery"
          title={<>Inside <span className="italic text-gold">POM&apos;S Penthouse</span></>}
          kicker="A look through the residences, the building and the views that frame them."
        />
        <motion.div
          initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={stagger}
          className="mt-16 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:grid-cols-3 lg:grid-cols-4 lg:gap-4"
        >
          {GALLERY.map((g, i) => (
            <motion.figure
              key={i} variants={fadeUp}
              className={`group relative overflow-hidden bg-muted ${g.span}`}
            >
              <img src={g.src} alt={g.label} loading="lazy" className="size-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
              <div className="absolute inset-0 bg-luxury-black/0 transition group-hover:bg-luxury-black/40" />
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-full p-4 text-white transition-transform duration-500 group-hover:translate-y-0">
                <span className="text-[10px] uppercase tracking-[0.3em] text-gold">View</span>
                <div className="font-display text-lg">{g.label}</div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
        <div className="mt-12 text-center">
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-luxury-black/15 px-7 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-luxury-black transition hover:border-gold hover:text-gold">
            View Full Gallery <ArrowRight className="size-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Location ---------- */
const NEARBY = [
  ["Phewa Lake", "200 m"], ["Lakeside Market", "350 m"],
  ["Tal Barahi Temple", "1.2 km"], ["Restaurants & Cafes", "300 m"],
  ["Sarangkot Viewpoint", "12 km"], ["Pokhara Airport", "4 km"],
];

function Location() {
  return (
    <section className="bg-luxury-black py-24 text-white sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionEyebrow
          light
          label="The Location"
          title={<>Lakeside, <span className="italic text-gold">Pokhara</span></>}
          kicker="Tucked between the lake and the mountains — moments from the city's best dining, boating and trails."
        />
        <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.9 }}
            className="relative overflow-hidden border border-white/10"
          >
            <iframe
              title="POM'S Penthouse — Lakeside, Pokhara"
              src="https://www.google.com/maps?q=Lakeside,+Pokhara,+Nepal&output=embed"
              className="aspect-[4/3] w-full grayscale invert-[0.92] hue-rotate-180"
              loading="lazy"
            />
          </motion.div>
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger}>
            <motion.h3 variants={fadeUp} className="font-display text-3xl text-white sm:text-4xl">Nearby Attractions</motion.h3>
            <motion.p variants={fadeUp} className="mt-4 max-w-lg text-white/65">
              Step out of the building and you're already where everyone else came to be.
            </motion.p>
            <motion.ul variants={stagger} className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {NEARBY.map(([name, dist]) => (
                <motion.li key={name} variants={fadeUp} className="flex items-center justify-between py-5">
                  <div className="flex items-center gap-4">
                    <MapPin className="size-4 text-gold" />
                    <span className="font-display text-lg">{name}</span>
                  </div>
                  <span className="rounded-full border border-gold/40 px-3 py-1 text-xs text-gold">{dist}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */
const TESTIMONIALS = [
  { name: "Sophie Laurent", country: "France", text: "The most thoughtful stay I've had in Asia. The view of Phewa from the balcony alone is worth the trip — but the service is what brings you back.", img: "https://i.pravatar.cc/120?img=47" },
  { name: "James Whitaker", country: "United Kingdom", text: "I worked from POM'S for two months. Fast WiFi, quiet apartments, and a team that genuinely cares. It set a new bar for me.", img: "https://i.pravatar.cc/120?img=12" },
  { name: "Priya Sharma", country: "India", text: "Travelled with my family — children, in-laws, the lot. The space, the kitchen, the calm. We've already booked again.", img: "https://i.pravatar.cc/120?img=45" },
];

function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(t);
  }, []);
  const current = TESTIMONIALS[i];
  return (
    <section className="bg-muted py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <SectionEyebrow label="Guest Stories" title={<>Loved by guests <span className="italic text-gold">worldwide</span></>} />
        <motion.blockquote
          key={current.name}
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
          className="mt-14"
        >
          <div className="flex items-center justify-center gap-1 text-gold">
            {Array.from({ length: 5 }).map((_, n) => <Star key={n} className="size-4 fill-gold" />)}
          </div>
          <p className="mt-6 font-display text-2xl leading-relaxed text-luxury-black sm:text-3xl">
            &ldquo;{current.text}&rdquo;
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <img src={current.img} alt={current.name} className="size-12 rounded-full object-cover" />
            <div className="text-left">
              <div className="font-semibold text-luxury-black">{current.name}</div>
              <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">{current.country}</div>
            </div>
          </div>
        </motion.blockquote>
        <div className="mt-10 flex items-center justify-center gap-2">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx} onClick={() => setI(idx)} aria-label={`Testimonial ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${idx === i ? "w-8 bg-gold" : "w-2 bg-luxury-black/20"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Long-term packages ---------- */
function LongTerm() {
  return (
    <section className="bg-luxury-black py-24 text-white sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20">
        <div>
          <div className="mb-4 flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-gold">
            <span className="h-px w-8 bg-gold" />Stay Longer, Live Better
          </div>
          <h2 className="font-display text-4xl font-medium leading-tight sm:text-5xl">
            Weekly & Monthly <span className="italic text-gold">Stay Packages</span>
          </h2>
          <p className="mt-5 max-w-lg text-white/70">
            Built for those who treat Pokhara as more than a stopover. Better monthly rates,
            utilities included, flexible contracts and a residence that feels like yours.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {["Fully Furnished", "Utilities Included", "Flexible Contracts", "Better Monthly Rates"].map((b) => (
              <li key={b} className="flex items-center gap-3 border border-white/10 px-4 py-3">
                <Sparkles className="size-4 text-gold" /><span className="text-sm">{b}</span>
              </li>
            ))}
          </ul>
          <a href="#contact" className="mt-10 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.25em] text-luxury-black transition hover:brightness-110">
            Request Long-Term Pricing <ArrowRight className="size-4" />
          </a>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {([
            ["Remote Workers", Briefcase],
            ["Digital Nomads", Wifi],
            ["Business Travelers", Star],
            ["Relocating Families", Bed],
          ] as const).map(([t, Icon]) => (
            <div key={t} className="group flex flex-col gap-4 border border-white/10 bg-white/[0.03] p-6 transition hover:border-gold/40 hover:bg-white/[0.06]">
              <Icon className="size-6 text-gold" />
              <div className="font-display text-xl">{t}</div>
              <div className="text-xs text-white/55">Tailored stay packages and rates available on request.</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */
function About() {
  return (
    <section id="about" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <div className="mb-4 flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.4em] text-gold">
          <span className="h-px w-8 bg-gold" />About Us<span className="h-px w-8 bg-gold" />
        </div>
        <h2 className="font-display text-4xl font-medium leading-tight text-luxury-black sm:text-5xl">
          About <span className="italic text-gold">POM&apos;S Penthouse</span>
        </h2>
        <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
          POM&apos;S Penthouse provides luxury serviced apartments in Lakeside, Pokhara — offering
          hotel-level comfort with the privacy and convenience of home. Whether staying for a
          few days or several months, guests enjoy premium accommodations, modern amenities,
          and exceptional service.
        </p>
        <div className="mt-12 grid grid-cols-3 divide-x divide-border border-y border-border py-8">
          {[["12+", "Residences"], ["4.9★", "Guest Rating"], ["50+", "Countries Hosted"]].map(([n, l]) => (
            <div key={l}>
              <div className="font-display text-3xl text-gold sm:text-4xl">{n}</div>
              <div className="mt-1 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA ---------- */
function CTA() {
  return (
    <section id="contact" className="relative isolate overflow-hidden">
      <img
        src={ctaImg}
        alt=""
        className="absolute inset-0 size-full object-cover blur-[2px]"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-luxury-black/80" />
      {/* Extra contrast layer so text always stands out over the blurred background image */}
      <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/85 via-luxury-black/55 to-luxury-black/40" />
      <div className="relative mx-auto max-w-4xl px-6 py-28 text-center text-white sm:py-36">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={stagger}>
          <motion.div variants={fadeUp} className="mb-5 flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.4em] text-gold">
            <span className="h-px w-8 bg-gold" />Reserve Your Stay<span className="h-px w-8 bg-gold" />
          </motion.div>
          <motion.h2 variants={fadeUp} className="font-display text-4xl font-medium leading-tight sm:text-6xl">
            Ready to Experience <span className="italic text-gold">Premium Living?</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-xl text-white/75">
            Book your luxury serviced apartment today. Our team will respond within the hour.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button type="button" onClick={() => openBooking()} className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.25em] text-luxury-black transition hover:brightness-110">
              Book Now <ArrowRight className="size-4" />
            </button>
            <a href="https://wa.me/9779800000000" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.25em] text-white backdrop-blur-md transition hover:bg-white hover:text-luxury-black">
              <MessageCircle className="size-4" /> WhatsApp Us
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Booking Dialog ---------- */
function BookingDialog() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", checkin: "", checkout: "",
    guests: "2", apartment: "Deluxe Studio", message: "",
  });
  const [sent, setSent] = useState(false);

  function update<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  useEffect(() => {
    function onOpen(e: Event) {
      const name = (e as CustomEvent<string>).detail;
      if (typeof name === "string" && name) {
        setForm((f) => ({ ...f, apartment: name }));
      }
      setSent(false);
      setOpen(true);
    }
    window.addEventListener("poms:open-booking", onOpen);
    return () => window.removeEventListener("poms:open-booking", onOpen);
  }, []);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.checkin || !form.checkout) return;
    const msg = encodeURIComponent(
      `New Booking Inquiry — POM'S Penthouse\n\n` +
        `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n` +
        `Apartment: ${form.apartment}\nGuests: ${form.guests}\n` +
        `Check-in: ${form.checkin}\nCheck-out: ${form.checkout}\n\n` +
        `Message: ${form.message}`
    );
    window.open(`https://wa.me/9779800000000?text=${msg}`, "_blank");
    setSent(true);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[92vh] max-w-3xl overflow-y-auto border-gold/30 p-0">
        <div className="border-b border-border bg-luxury-black px-8 py-6 text-white">
          <div className="mb-2 flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-gold">
            <span className="h-px w-8 bg-gold" />Booking Inquiry
          </div>
          <DialogHeader className="space-y-2 text-left">
            <DialogTitle className="font-display text-3xl font-medium text-white sm:text-4xl">
              Reserve Your <span className="italic text-gold">Stay</span>
            </DialogTitle>
            <DialogDescription className="text-sm text-white/70">
              Tell us your dates and preferences. Our team replies within the hour.
            </DialogDescription>
          </DialogHeader>
        </div>
        <form onSubmit={onSubmit} className="grid gap-5 p-8 md:grid-cols-2">
          <Field label="Full Name *">
            <Input required value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Your name" maxLength={100} />
          </Field>
          <Field label="Email *">
            <Input required type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" maxLength={255} />
          </Field>
          <Field label="Phone / WhatsApp">
            <Input value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+977 …" maxLength={30} />
          </Field>
          <Field label="Apartment / Room">
            <select
              value={form.apartment}
              onChange={(e) => update("apartment", e.target.value)}
              className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:border-gold"
            >
              <optgroup label="Apartments">
                {APARTMENTS.map((a) => <option key={a.name}>{a.name}</option>)}
              </optgroup>
              <optgroup label="Rooms">
                {ROOMS.map((r) => <option key={r.name}>{r.name}</option>)}
              </optgroup>
              {![...APARTMENTS, ...ROOMS].some((x) => x.name === form.apartment) && (
                <option value={form.apartment}>{form.apartment}</option>
              )}
            </select>
          </Field>
          <Field label="Check-in *">
            <Input required type="date" value={form.checkin} onChange={(e) => update("checkin", e.target.value)} />
          </Field>
          <Field label="Check-out *">
            <Input required type="date" value={form.checkout} onChange={(e) => update("checkout", e.target.value)} />
          </Field>
          <Field label="Guests">
            <Input type="number" min={1} max={10} value={form.guests} onChange={(e) => update("guests", e.target.value)} />
          </Field>
          <div className="md:col-span-2">
            <Field label="Message">
              <Textarea rows={4} value={form.message} onChange={(e) => update("message", e.target.value)} placeholder="Anything we should know?" maxLength={1000} />
            </Field>
          </div>
          <div className="flex flex-col items-start gap-3 md:col-span-2 md:flex-row md:items-center md:justify-between">
            <p className="text-xs text-muted-foreground">
              Submitting opens WhatsApp with your inquiry pre-filled. You can also email{" "}
              <a href="mailto:stay@pomspenthouse.com" className="text-gold hover:underline">stay@pomspenthouse.com</a>.
            </p>
            <Button type="submit" className="rounded-full bg-gold px-7 py-6 text-xs font-semibold uppercase tracking-[0.25em] text-luxury-black hover:brightness-110">
              Send Booking Inquiry <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
          {sent && (
            <p className="rounded-md border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-luxury-black md:col-span-2">
              Thank you! Your inquiry has been opened in WhatsApp — we&apos;ll reply within the hour.
            </p>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.25em] text-luxury-black/70">{label}</span>
      {children}
    </label>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="bg-luxury-black pt-20 pb-10 text-white/70">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-4">
        <div>
          <div className="flex items-baseline gap-2 text-white">
            <span className="font-display text-2xl font-bold">POM&apos;S</span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-gold">Penthouse</span>
          </div>
          <p className="mt-5 text-sm leading-relaxed">
            Luxury serviced apartments in Lakeside, Pokhara — hotel comfort with home privacy.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, MessageCircle].map((Icon, idx) => (
              <a key={idx} href="#" className="grid size-9 place-items-center rounded-full border border-white/15 transition hover:border-gold hover:text-gold">
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display text-sm uppercase tracking-[0.3em] text-gold">Explore</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {["Apartments", "Amenities", "Gallery", "About", "Contact"].map((l) => (
              <li key={l}><a href={`#${l.toLowerCase()}`} className="transition hover:text-gold">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm uppercase tracking-[0.3em] text-gold">Residences</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {APARTMENTS.map((a) => <li key={a.name}><a href="#apartments" className="transition hover:text-gold">{a.name}</a></li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm uppercase tracking-[0.3em] text-gold">Contact</h4>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex gap-3"><MapPin className="mt-0.5 size-4 text-gold" /> Lakeside, Pokhara, Nepal</li>
            <li className="flex gap-3"><Phone className="mt-0.5 size-4 text-gold" /> +977 980-000-0000</li>
            <li className="flex gap-3"><Mail className="mt-0.5 size-4 text-gold" /> stay@pomspenthouse.com</li>
            <li className="flex gap-3"><Mountain className="mt-0.5 size-4 text-gold" /> Views of Phewa & Annapurna</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 px-6 pt-6 text-xs text-white/40 sm:flex-row">
        <span>© {new Date().getFullYear()} POM&apos;S Penthouse. All rights reserved.</span>
        <span>Crafted with care in Pokhara, Nepal.</span>
      </div>
    </footer>
  );
}

/* ---------- Floating WhatsApp ---------- */
function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/9779800000000" target="_blank" rel="noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-40 grid size-14 place-items-center rounded-full bg-gold text-luxury-black shadow-[0_18px_40px_-10px_rgba(201,162,39,0.6)] transition hover:scale-105"
    >
      <MessageCircle className="size-6" />
    </a>
  );
}

/* ---------- Page ---------- */
function PomsLanding() {
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Apartments />
        <Rooms />
        <WhyChoose />
        <Amenities />
        <Lifestyle />
        <Gallery />
        <Location />
        <Testimonials />
        <LongTerm />
        <About />
        <CTA />
      </main>
      <Footer />
      <WhatsAppFab />
      <BookingDialog />
    </div>
  );
}

