import { PARTNERS } from "@/lib/site-data";

export function PartnersMarquee({ reverse = false }: { reverse?: boolean }) {
  const items = [...PARTNERS, ...PARTNERS];
  return (
    <div className="relative overflow-hidden border-y border-border/60 bg-muted/40 py-8">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
      <div className={`flex w-max gap-12 ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}>
        {items.map((name, i) => (
          <div
            key={`${name}-${i}`}
            className="flex h-12 min-w-[180px] items-center justify-center rounded-md border border-border/50 bg-card/60 px-6 font-display text-base font-semibold tracking-tight text-muted-foreground transition hover:text-foreground"
          >
            <span className="opacity-80">University of {name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
