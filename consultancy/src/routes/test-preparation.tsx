import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/test-preparation")({
  head: () => ({
    meta: [
      { title: "Test Preparation — IELTS, PTE, TOEFL, GRE, SAT | EduThru" },
      { name: "description", content: "Small-batch test prep in Kathmandu for IELTS, PTE, TOEFL, GRE and SAT. British Council certified trainers, weekly mocks, average IELTS band 7.8." },
      { property: "og:title", content: "Test Prep — IELTS · PTE · GRE · SAT" },
      { property: "og:description", content: "Average IELTS band 7.8. Small batches. Real materials. Measurable score gains." },
    ],
  }),
  component: TestPrepPage,
});

const TESTS = [
  { name: "IELTS", desc: "Academic & General. Average student band: 7.8.", duration: "6–10 weeks", fee: "NPR 12,000" },
  { name: "PTE Academic", desc: "Computer-based. Fastest results — 24 to 48 hours.", duration: "4–8 weeks", fee: "NPR 14,000" },
  { name: "TOEFL iBT", desc: "Required by most US universities.", duration: "6–10 weeks", fee: "NPR 13,000" },
  { name: "GRE", desc: "Quant + Verbal + AWA for US grad school.", duration: "10–14 weeks", fee: "NPR 22,000" },
  { name: "SAT", desc: "US undergraduate admissions.", duration: "10–14 weeks", fee: "NPR 20,000" },
  { name: "Duolingo English", desc: "Online, accepted by 4,000+ universities.", duration: "3–5 weeks", fee: "NPR 8,000" },
];

function TestPrepPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="container-xl pt-32 pb-12">
        <Reveal>
          <div className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-foreground/55">
            <span className="h-px w-10 bg-foreground/30" />
            Test Preparation
          </div>
          <h1 className="font-display font-normal leading-[0.95] tracking-tight" style={{ fontSize: "clamp(2.4rem, 6vw, 5rem)" }}>
            Score targets, not just<br />
            <span className="italic">vocabulary lists.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-foreground/70">
            Small-batch coaching (max 12 per class), weekly full-length mocks, one-to-one writing
            and speaking reviews. Most students hit their target band on the first attempt.
          </p>
        </Reveal>
      </section>

      <section className="container-xl py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-foreground/10 border border-foreground/10 rounded-2xl overflow-hidden">
          {TESTS.map((t) => (
            <div key={t.name} className="bg-background p-8">
              <div className="font-display text-3xl">{t.name}</div>
              <p className="mt-3 text-sm text-foreground/65">{t.desc}</p>
              <div className="mt-6 flex items-center justify-between text-[11px] uppercase tracking-wider text-foreground/55">
                <span>{t.duration}</span>
                <span className="text-foreground">{t.fee}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-xl py-20">
        <div className="rounded-3xl bg-foreground text-background p-10 md:p-14 flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
          <div className="font-display text-3xl md:text-4xl max-w-xl">Take a free diagnostic test.</div>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-background text-foreground px-6 py-3.5 font-semibold">Book a slot →</Link>
        </div>
      </section>
    </div>
  );
}
