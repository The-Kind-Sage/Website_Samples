import {
  Compass, Stamp, BookOpen, Trophy, GraduationCap, FileEdit, Plane, ShieldCheck,
} from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { SERVICES } from "@/lib/site-data";
import counselingImg from "@/assets/trust-counseling.jpg";

const iconMap = {
  compass: Compass, stamp: Stamp, book: BookOpen, trophy: Trophy,
  graduation: GraduationCap, edit: FileEdit, plane: Plane, shield: ShieldCheck,
} as const;

export function Services() {
  return (
    <section id="services" className="relative bg-background py-24 md:py-32">
      <div className="container-xl">
        {/* Editorial header */}
        <Reveal className="mb-16 grid items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-foreground/55">
              <span className="h-px w-8 bg-foreground/40" />
              What we do
            </div>
            <h2 className="mt-5 font-display text-4xl font-normal leading-[1.02] tracking-[-0.02em] md:text-5xl lg:text-6xl">
              Eight services. <em className="italic text-foreground/75">One team</em> that
              <br className="hidden md:block" /> sees you through.
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-foreground/65 md:col-span-5">
            From the first counseling conversation to your first week on campus —
            handled by the same people, in the same building, accountable to the
            same name on the door.
          </p>
        </Reveal>

        {/* Service grid + anchor photo */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Anchor portrait — adds human trust */}
          <Reveal className="relative overflow-hidden rounded-3xl lg:col-span-4 lg:row-span-2">
            <div className="relative h-full min-h-[420px] w-full">
              <img
                src={counselingImg}
                alt="Counselor with a student at EduThru's Putalisadak office"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute inset-x-6 bottom-6 text-white">
                <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/75">
                  Counseling floor · Putalisadak
                </div>
                <p className="mt-3 font-display text-2xl italic leading-snug">
                  "Every student we take on is a name, not a number — and a counselor's reputation."
                </p>
                <div className="mt-4 text-[11px] uppercase tracking-[0.18em] text-white/70">
                  Aakash Shrestha · Founder
                </div>
              </div>
            </div>
          </Reveal>

          {/* Services list — calm bordered grid */}
          <div className="grid gap-px overflow-hidden rounded-3xl border border-foreground/10 bg-foreground/10 sm:grid-cols-2 lg:col-span-8">
            {SERVICES.map((s, i) => {
              const Icon = iconMap[s.icon as keyof typeof iconMap] ?? Compass;
              return (
                <article
                  key={s.title}
                  className="group relative bg-background p-7 transition-colors hover:bg-foreground/[0.025]"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-foreground/15 text-foreground/80 transition group-hover:border-foreground/40 group-hover:text-foreground">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                    </span>
                    <span className="font-display text-xs italic text-foreground/30">
                      №{String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-[1.35rem] font-normal leading-snug tracking-[-0.01em]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-foreground/65">
                    {s.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
