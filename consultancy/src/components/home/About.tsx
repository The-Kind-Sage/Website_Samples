import { Award, ShieldCheck, Users2, Sparkles, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import teamImg from "@/assets/team-office.jpg";
import studentsImg from "@/assets/students-celebrating.jpg";

const features = [
  { Icon: Users2, title: "Expert licensed counselors", desc: "50+ certified counselors with international training." },
  { Icon: ShieldCheck, title: "End-to-end support", desc: "From shortlist to landing — one team, one accountability." },
  { Icon: Sparkles, title: "Transparent process", desc: "Real timelines, real costs. Zero hidden fees, ever." },
  { Icon: Award, title: "Post-arrival assistance", desc: "On-ground partners in every destination country." },
];

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container-xl grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <Reveal className="order-2 lg:order-1">
          <Overline>Who we are</Overline>
          <h2 className="mt-4 font-display text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl">
            Transforming dreams into{" "}
            <span className="text-gradient-warm">destinations</span> since 2010.
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
            <p>
              EduThru began with a simple frustration — Nepali students were paying premium fees for
              generic advice. We built a consultancy that treats every student like the protagonist of their
              own story, not a number on a placement target.
            </p>
            <p>
              Thirteen years later, we run the country's largest licensed counseling team, with direct
              relationships at 500+ universities and an in-house test-prep faculty trusted by 8,000+ score
              improvers.
            </p>
          </div>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {features.map(({ Icon, title, desc }) => (
              <li key={title} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-foreground/15 bg-background text-foreground">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-display text-lg italic">{title}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
                </div>
              </li>
            ))}
          </ul>

          <a href="#" className="group mt-10 inline-flex items-center gap-2 font-semibold text-foreground">
            Learn more about us
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>

        <Reveal delay={1} className="relative order-1 lg:order-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-xl">
            <img src={teamImg} alt="EduThru team in Kathmandu office" className="h-full w-full object-cover" loading="lazy" />
          </div>
          <div className="absolute -bottom-10 -left-8 hidden h-48 w-64 overflow-hidden rounded-2xl shadow-2xl ring-4 ring-background md:block">
            <img src={studentsImg} alt="Students celebrating graduation" className="h-full w-full object-cover" loading="lazy" />
          </div>
          <div className="absolute -top-5 -right-4 flex items-center gap-3 rounded-2xl bg-gradient-warm px-5 py-4 text-white shadow-glow-gold">
            <Award className="h-7 w-7" />
            <div>
              <div className="font-display text-xl font-bold leading-none">13+ years</div>
              <div className="text-xs opacity-90">of excellence</div>
            </div>
          </div>
          {/* dotted pattern */}
          <svg className="absolute -right-10 -bottom-10 -z-10 h-48 w-48 text-muted-foreground/20" aria-hidden>
            <defs>
              <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.2" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </Reveal>
      </div>
    </section>
  );
}

export function Overline({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-foreground/60">
      <span className="h-px w-6 bg-foreground/60" />
      {children}
    </div>
  );
}
