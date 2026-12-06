import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { SERVICES } from "@/lib/site-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Counseling, Visa, Test Prep, SOPs | EduThru" },
      { name: "description", content: "End-to-end study abroad services from EduThru: counseling, university placement, visa processing, IELTS/PTE/GRE prep, scholarship guidance, SOP and pre-departure support." },
      { property: "og:title", content: "Our Services — EduThru" },
      { property: "og:description", content: "Eight services. One honest team. From counseling to airport drop." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="container-xl pt-32 pb-12">
        <Reveal>
          <div className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-foreground/55">
            <span className="h-px w-10 bg-foreground/30" />
            What we do
          </div>
          <h1 className="font-display font-normal leading-[0.95] tracking-tight" style={{ fontSize: "clamp(2.4rem, 6vw, 5rem)" }}>
            Every step from <span className="italic">"maybe abroad"</span><br />
            to your first lecture.
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-foreground/70">
            Eight integrated services run by specialists who only do that one thing — well.
          </p>
        </Reveal>
      </section>

      <section className="container-xl py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-foreground/10 border border-foreground/10 rounded-2xl overflow-hidden">
          {SERVICES.map((s, i) => (
            <div key={s.title} className="bg-background p-7 hover:bg-foreground/[0.02] transition">
              <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-foreground/45">{String(i + 1).padStart(2, "0")}</div>
              <div className="mt-3 font-display text-xl leading-tight">{s.title}</div>
              <p className="mt-3 text-sm text-foreground/65 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-xl py-20">
        <div className="rounded-3xl bg-foreground text-background p-10 md:p-14 flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
          <div>
            <div className="font-display text-3xl md:text-4xl max-w-xl">Not sure where to start?</div>
            <div className="mt-3 text-background/70">The free 45-minute counseling session usually answers it.</div>
          </div>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-background text-foreground px-6 py-3.5 font-semibold">Book free counseling →</Link>
        </div>
      </section>
    </div>
  );
}
