import { motion } from "framer-motion";
import { ArrowUpRight, Play, Clock, Users, ShieldCheck } from "lucide-react";
import { Link } from "@tanstack/react-router";
import students from "@/assets/students-celebrating.jpg";
import visa from "@/assets/hero-image-nepali.jpg";
import offer from "@/assets/trust-offer-letter.jpg";

const COUNTRIES = [
  { name: "USA", code: "us" },
  { name: "UK", code: "gb" },
  { name: "Canada", code: "ca" },
  { name: "Australia", code: "au" },
  { name: "Germany", code: "de" },
  { name: "New Zealand", code: "nz" },
  { name: "Japan", code: "jp" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background text-foreground">
      {/* faded world-map paper wash */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 85% 0%, oklch(0.94 0.03 230 / 0.5), transparent 60%), radial-gradient(ellipse 60% 45% at 0% 100%, oklch(0.95 0.03 70 / 0.5), transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='600' viewBox='0 0 1200 600'><g fill='none' stroke='%23222' stroke-width='0.8' opacity='0.5'><circle cx='200' cy='180' r='60'/><circle cx='420' cy='240' r='90'/><circle cx='650' cy='190' r='75'/><circle cx='880' cy='220' r='65'/><circle cx='1050' cy='320' r='55'/><circle cx='320' cy='400' r='70'/><circle cx='560' cy='430' r='80'/><circle cx='780' cy='420' r='60'/></g></svg>\")",
          backgroundSize: "cover",
        }}
      />

      <div className="relative container-xl pt-24 pb-12 md:pt-28">
        {/* meta line */}
        <div className="mb-8 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-foreground/55">
          <span className="h-px w-10 bg-foreground/30" />
          Education Consultancy · Kathmandu · Est. 2010
        </div>

        <div className="grid grid-cols-12 gap-8 lg:gap-12">
          {/* LEFT */}
          <div className="col-span-12 lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-display font-normal leading-[0.98] tracking-[-0.025em] text-foreground"
              style={{ fontSize: "clamp(2.4rem, 6.2vw, 5.25rem)" }}
            >
              Study abroad, with<br />
              someone who has<br />
              <span className="italic">actually been there.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-foreground/70"
            >
              For fifteen years we've helped Nepali students choose the right
              university, write a real application, and land at the airport with
              the visa in hand. No hype. No shortcuts. Just the unglamorous work
              done well.
            </motion.p>

            {/* inline trust stats */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-foreground/80">
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-foreground/55" />
                <strong className="font-semibold text-foreground">15+ Years</strong>
              </span>
              <span className="text-foreground/20">|</span>
              <span className="inline-flex items-center gap-2">
                <Users className="h-4 w-4 text-foreground/55" />
                <strong className="font-semibold text-foreground">500+</strong> Students Placed
              </span>
              <span className="text-foreground/20">|</span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-foreground/55" />
                <strong className="font-semibold text-foreground">98%</strong> Visa Success
              </span>
            </div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5"
              >
                Book a free counseling
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <button
                type="button"
                className="inline-flex items-center gap-2.5 rounded-full border border-foreground/25 px-5 py-3 text-sm font-medium text-foreground transition hover:border-foreground/60"
              >
                Watch how we work
                <span className="grid h-6 w-6 place-items-center rounded-full bg-foreground text-background">
                  <Play className="h-3 w-3 fill-current" />
                </span>
              </button>
            </motion.div>
          </div>

          {/* RIGHT — photo composition */}
          <div className="col-span-12 lg:col-span-5">
            <div className="relative grid grid-cols-5 gap-3">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="col-span-3 row-span-2 aspect-[3/4] overflow-hidden rounded-2xl ring-1 ring-foreground/10"
              >
                <img src={visa} alt="Student with approved visa" className="h-full w-full object-cover" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35 }}
                className="col-span-2 aspect-square overflow-hidden rounded-2xl ring-1 ring-foreground/10"
              >
                <img src={offer} alt="University offer letter" className="h-full w-full object-cover" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="col-span-2 aspect-square overflow-hidden rounded-2xl ring-1 ring-foreground/10"
              >
                <img src={students} alt="Students celebrating departure" className="h-full w-full object-cover" />
              </motion.div>

              <div className="absolute -bottom-4 left-3 rounded-full border border-foreground/15 bg-background/95 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] shadow-sm backdrop-blur">
                <span className="mr-2 inline-block h-1.5 w-1.5 translate-y-[-1px] rounded-full bg-emerald-500" />
                Visa approved · Spring intake
              </div>
            </div>

            {/* country flag circles — directly below hero images */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-3"
            >
              {COUNTRIES.map((c) => (
                <div key={c.name} className="flex flex-col items-center gap-1.5">
                  <span className="grid h-11 w-11 place-items-center overflow-hidden rounded-full border border-foreground/15 bg-background shadow-sm">
                    <img
                      src={`https://flagcdn.com/w40/${c.code}.png`}
                      alt={`${c.name} flag`}
                      className="h-6 w-6 rounded-sm object-cover"
                      loading="lazy"
                    />
                  </span>
                  <span className="text-[10px] font-medium text-foreground/60">{c.name}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
