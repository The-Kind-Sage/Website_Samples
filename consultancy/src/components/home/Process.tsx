import { Reveal } from "@/components/site/Reveal";
import { PROCESS } from "@/lib/site-data";

export function Process() {
  return (
    <section id="process" className="relative bg-[oklch(0.965_0.01_80)] py-24 md:py-32">
      <div className="container-xl">
        <Reveal className="mb-16 grid items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-foreground/55">
              <span className="h-px w-8 bg-foreground/40" />
              How it works
            </div>
            <h2 className="mt-5 font-display text-4xl font-normal leading-[1.02] tracking-[-0.02em] md:text-5xl lg:text-6xl">
              Six steps. <em className="italic text-foreground/75">No surprises.</em>
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-foreground/65 md:col-span-5">
            An eighteen-week journey, mapped to the week. You always know what
            we're working on, what's due next, and who is responsible for it.
          </p>
        </Reveal>

        {/* Numbered editorial rows */}
        <ol className="overflow-hidden rounded-3xl border border-foreground/10 bg-background">
          {PROCESS.map((p, i) => (
            <Reveal key={p.n} delay={i % 3}>
              <li
                className={`grid grid-cols-12 items-start gap-6 px-6 py-8 md:gap-10 md:px-10 md:py-10 ${
                  i < PROCESS.length - 1 ? "border-b border-foreground/10" : ""
                }`}
              >
                <div className="col-span-12 flex items-baseline gap-4 md:col-span-3">
                  <span className="font-display text-[3.5rem] font-normal leading-none tracking-[-0.02em] text-foreground/85 md:text-[4.5rem]">
                    {p.n}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-foreground/50">
                    {p.when}
                  </span>
                </div>
                <div className="col-span-12 md:col-span-6">
                  <h3 className="font-display text-2xl font-normal leading-tight md:text-3xl">
                    {p.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-foreground/65">
                    {p.desc}
                  </p>
                </div>
                <div className="col-span-12 hidden md:col-span-3 md:block">
                  <div className="h-px w-full bg-foreground/15" />
                  <div className="mt-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/45">
                    Step {i + 1} of {PROCESS.length}
                  </div>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
