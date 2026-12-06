import { ArrowRight } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/Reveal";
import { DESTINATIONS } from "@/lib/site-data";
import { Overline } from "./About";

export function Destinations() {
  return (
    <section id="destinations" className="relative overflow-hidden bg-gradient-navy py-24 text-white md:py-32">
      <div className="absolute inset-0 bg-aurora opacity-30" aria-hidden />
      <div className="relative container-xl">
        <Reveal className="max-w-2xl">
          <Overline>
            <span className="text-[oklch(0.78_0.13_85)]">Where will you go?</span>
          </Overline>
          <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl">
            Explore your <span className="text-gradient-warm">dream destinations.</span>
          </h2>
          <p className="mt-5 text-lg text-white/70">
            Twenty-five countries. Five hundred universities. One counselor who knows them like a local.
          </p>
        </Reveal>

        <StaggerGroup className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((d) => (
            <StaggerItem key={d.name}>
              <a href="#" className="group relative block aspect-[4/5] overflow-hidden rounded-3xl ring-1 ring-white/10">
                <img
                  src={d.img}
                  alt={d.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                <span className="absolute right-4 top-4 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider backdrop-blur">
                  {d.tag}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-3xl font-bold tracking-tight">{d.name}</h3>
                  <div className="mt-2 flex flex-wrap gap-x-4 text-sm text-white/75">
                    <span>{d.universities}</span>
                    <span>· {d.cost}</span>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 translate-y-2">
                    Explore <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </a>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
