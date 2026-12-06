import { ArrowUpRight, Phone, MapPin, Clock } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { BRAND } from "@/lib/site-data";
import deptImg from "@/assets/hero-image-nepali-girl-airport-bye.jpg";

export function CTA() {
  return (
    <section className="relative overflow-hidden bg-background py-24 md:py-32">
      <div className="container-xl">
        <div className="relative grid overflow-hidden rounded-3xl border border-foreground/10 bg-foreground text-background md:grid-cols-12">
          {/* Photo half */}
          <div className="relative md:col-span-5">
            <img
              src={deptImg}
              alt="Student at Tribhuvan International Airport, ready to depart"
              className="h-full min-h-[320px] w-full object-cover md:absolute md:inset-0"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-foreground/95 md:to-foreground" />
            <div className="absolute left-6 top-6 rounded-full bg-background/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-foreground backdrop-blur">
              Departure · TIA Kathmandu
            </div>
          </div>

          {/* Copy half */}
          <div className="relative md:col-span-7">
            <Reveal className="p-8 md:p-14 lg:p-16">
              <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-background/65">
                <span className="h-px w-8 bg-background/40" />
                Free · No obligation · 45 minutes
              </div>
              <h2 className="mt-5 font-display text-4xl font-normal leading-[1.02] tracking-[-0.02em] md:text-5xl lg:text-6xl">
                Let's plan your <em className="italic text-background/80">first flight out.</em>
              </h2>
              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-background/70">
                Sit down with a licensed counselor at our Putalisadak office, or
                join us on a call. You leave with a country shortlist, a budget,
                and a clear next step — whether or not you choose to work with us.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-background px-6 py-3.5 text-sm font-semibold text-foreground transition-transform hover:-translate-y-0.5"
                >
                  Book free counseling
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <a
                  href={`tel:${BRAND.phone}`}
                  className="inline-flex items-center gap-2.5 rounded-full border border-background/25 px-5 py-3 text-sm font-medium text-background transition hover:border-background/60"
                >
                  <Phone className="h-4 w-4" />
                  {BRAND.phone}
                </a>
              </div>

              <dl className="mt-10 grid gap-6 border-t border-background/15 pt-8 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-background/60" />
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-[0.22em] text-background/55">
                      Visit us
                    </dt>
                    <dd className="mt-1 text-sm text-background/85">{BRAND.address}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 text-background/60" />
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-[0.22em] text-background/55">
                      Counseling hours
                    </dt>
                    <dd className="mt-1 text-sm text-background/85">{BRAND.hours}</dd>
                  </div>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
