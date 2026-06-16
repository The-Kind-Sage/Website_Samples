import { CountUp } from "@/components/site/CountUp";
import { STATS } from "@/lib/site-data";
import { Reveal } from "@/components/site/Reveal";
import { Overline } from "./About";

export function Stats() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-xl">
        <Reveal className="max-w-2xl">
          <Overline>Real impact</Overline>
          <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl">
            Numbers we are <span className="text-gradient-warm">proud of.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card p-8 transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="font-display text-5xl font-bold tracking-tight text-foreground md:text-6xl">
                <CountUp to={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-3 text-sm font-medium text-muted-foreground">{s.label}</div>
              <span className="pointer-events-none absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-gradient-cool opacity-0 blur-3xl transition-opacity group-hover:opacity-40" />
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm text-muted-foreground">
          <span>★ 4.9 / 5 Google rating</span>
          <span>· 13+ years experience</span>
          <span>· 50+ expert counselors</span>
          <span>· 100% free initial counseling</span>
        </div>
      </div>
    </section>
  );
}
