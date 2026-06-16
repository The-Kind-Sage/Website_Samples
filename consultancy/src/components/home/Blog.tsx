import { ArrowUpRight } from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/Reveal";
import { BLOG } from "@/lib/site-data";
import { Overline } from "./About";

export function Blog() {
  const [featured, ...rest] = BLOG;
  return (
    <section id="blog" className="relative bg-muted/40 py-24 md:py-32">
      <div className="container-xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <Overline>Resources &amp; insights</Overline>
            <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl">
              Latest from <span className="text-gradient-cool">our blog.</span>
            </h2>
          </div>
          <a href="#" className="inline-flex items-center gap-2 font-semibold text-foreground">
            View all articles <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>

        <StaggerGroup className="mt-12 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <StaggerItem>
            <article className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-xl">
              <div className="relative aspect-[16/10] overflow-hidden bg-gradient-navy">
                <div className="absolute inset-0 bg-aurora opacity-70" />
                <div className="absolute inset-0 grid place-items-center font-display text-5xl font-bold text-white/80">
                  {featured.tag}
                </div>
              </div>
              <div className="p-7">
                <span className="rounded-full bg-[oklch(0.7_0.16_230)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[oklch(0.7_0.16_230)]">
                  {featured.tag}
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
                  {featured.title}
                </h3>
                <p className="mt-3 text-base text-muted-foreground">{featured.excerpt}</p>
                <div className="mt-6 text-xs text-muted-foreground">{featured.date} · {featured.read} read</div>
              </div>
            </article>
          </StaggerItem>

          <div className="grid gap-6">
            {rest.map((p) => (
              <StaggerItem key={p.title}>
                <article className="group flex h-full gap-5 rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:shadow-lg">
                  <div className="relative grid h-24 w-24 shrink-0 place-items-center rounded-xl bg-gradient-warm font-display text-xs font-bold uppercase text-white">
                    {p.tag.split(" ")[0]}
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{p.tag}</span>
                    <h3 className="mt-1 font-display text-lg font-semibold leading-snug line-clamp-2">{p.title}</h3>
                    <div className="mt-2 text-xs text-muted-foreground">{p.date} · {p.read} read</div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </div>
        </StaggerGroup>
      </div>
    </section>
  );
}
