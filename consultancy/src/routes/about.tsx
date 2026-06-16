import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { BRAND, STATS } from "@/lib/site-data";
import { CountUp } from "@/components/site/CountUp";
import team from "@/assets/team-office.jpg";
import counseling from "@/assets/trust-counseling.jpg";
import grad from "@/assets/trust-graduation.jpg";
import pratikshaImg from "@/assets/consultancy-employee-nepali-woman-2.jpg";
import sushilaImg from "@/assets/consultancy-employee-nepali-woman-1-clean.jpg";
import aakashImg from "@/assets/consultancy-employee-nepali-man-1.jpg";
import bibekImg from "@/assets/consultancy-employee-nepali-man-2.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About EduThru — 15 Years of Honest Counseling in Kathmandu" },
      { name: "description", content: "We are a Nepal-rooted education consultancy that has placed 15,000+ students into 500+ universities since 2010. Meet the team behind the 98% visa success rate." },
      { property: "og:title", content: "About EduThru — Education Consultancy in Kathmandu" },
      { property: "og:description", content: "Meet the counselors, alumni and process behind 15,000+ student placements." },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  { t: "Honest counseling", d: "We will tell you when a program is wrong for you — even if it costs us a placement." },
  { t: "Built on outcomes", d: "Every counselor is measured on visa approvals and student satisfaction, not signups." },
  { t: "Nepali to the core", d: "Our team studied abroad and came home. We know exactly what Kathmandu families need to hear." },
  { t: "Forever in your corner", d: "From your first visit to your graduation party, we stay in touch. Always." },
];

const TEAM = [
  { name: "Aakash Shrestha", role: "Founder · Senior Counselor", bio: "15 years in international admissions. MSc, University of Sydney." },
  { name: "Pratiksha Karki", role: "Head of Visa Services", bio: "Former embassy liaison. 1,800+ approved visas across 12 countries." },
  { name: "Bibek Tamang", role: "Head of Test Prep", bio: "British Council certified IELTS trainer. Average band: 7.8." },
  { name: "Sushila Joshi", role: "Head of Counseling", bio: "Specialist in US & UK admissions. Reads 600+ SOPs every season." },
];

function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="container-xl pt-32 pb-16">
        <Reveal>
          <div className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-foreground/55">
            <span className="h-px w-10 bg-foreground/30" />
            About EduThru · Est. 2010
          </div>
          <h1 className="font-display font-normal leading-[0.95] tracking-tight" style={{ fontSize: "clamp(2.4rem, 6vw, 5rem)" }}>
            We help Nepali students <br />
            land where they belong — <span className="italic">honestly.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-foreground/70">
            EduThru started in a one-room office in Putalisadak in 2010. Fifteen years later we have placed
            more than 15,000 students into universities across 25 countries — and we still answer every
            counseling call ourselves.
          </p>
        </Reveal>
      </section>

      <section className="container-xl grid gap-6 md:grid-cols-3 pb-20">
        {[counseling, team, grad].map((src, i) => (
          <div key={i} className="aspect-[4/5] overflow-hidden rounded-2xl">
            <img src={src} alt="" className="h-full w-full object-cover" />
          </div>
        ))}
      </section>

      <section className="border-y border-foreground/10 py-20">
        <div className="container-xl">
          <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-foreground/55 mb-6">By the numbers</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="font-display text-5xl"><CountUp to={s.value} suffix={s.suffix} /></div>
                <div className="mt-3 text-sm text-foreground/65">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-xl py-24">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-foreground/55 mb-4">What we believe</div>
            <h2 className="font-display text-4xl leading-tight">Four rules we will not break.</h2>
          </div>
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-6">
            {VALUES.map((v) => (
              <div key={v.t} className="rounded-2xl border border-foreground/10 p-7">
                <div className="font-display text-xl">{v.t}</div>
                <p className="mt-3 text-foreground/70">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-foreground/10 py-24">
        <div className="container-xl">
          <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-foreground/55 mb-4">The team</div>
          <h2 className="font-display text-4xl mb-12">People who pick up the phone.</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM.map((p) => {
              const imgSrc =
                p.name === "Pratiksha Karki"
                  ? pratikshaImg
                  : p.name === "Sushila Joshi"
                    ? sushilaImg
                    : p.name === "Aakash Shrestha"
                      ? aakashImg
                      : p.name === "Bibek Tamang"
                        ? bibekImg
                        : null;

              return (
                <div key={p.name}>
                  <div className="aspect-square overflow-hidden rounded-2xl bg-foreground/5">
                    {imgSrc ? (
                      <img
                        src={imgSrc}
                        alt={`${p.name} portrait`}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    ) : null}
                  </div>
                  <div className="mt-4 font-display text-lg">{p.name}</div>
                  <div className="text-sm uppercase tracking-wider text-foreground/55">{p.role}</div>
                  <p className="mt-2 text-sm text-foreground/70">{p.bio}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-xl py-20">
        <div className="rounded-3xl bg-foreground p-10 md:p-14 text-background flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
          <div>
            <div className="font-display text-3xl md:text-4xl max-w-xl">Come visit our office in Putalisadak.</div>
            <div className="mt-3 text-background/70">{BRAND.address} · {BRAND.hours}</div>
          </div>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-background text-foreground px-6 py-3.5 font-semibold">Book free counseling →</Link>
        </div>
      </section>
    </div>
  );
}
