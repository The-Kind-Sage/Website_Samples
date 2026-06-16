import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { DESTINATIONS } from "@/lib/site-data";

export const Route = createFileRoute("/destinations")({
  head: () => ({
    meta: [
      { title: "Study Destinations — 25 Countries, 500+ Universities | EduThru" },
      { name: "description", content: "Explore tuition, scholarships, visa rules and program options across Australia, USA, UK, Canada, Germany, Japan and more — curated for Nepali students." },
      { property: "og:title", content: "Study Destinations — EduThru" },
      { property: "og:description", content: "Side-by-side numbers from our top destinations for Nepali students." },
    ],
  }),
  component: DestinationsPage,
});

function DestinationsPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="container-xl pt-32 pb-12">
        <Reveal>
          <div className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-foreground/55">
            <span className="h-px w-10 bg-foreground/30" />
            Destinations
          </div>
          <h1 className="font-display font-normal leading-[0.95] tracking-tight" style={{ fontSize: "clamp(2.4rem, 6vw, 5rem)" }}>
            Pick a country.<br />
            <span className="italic">We've sent students there.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-foreground/70">
            Honest numbers on tuition, living costs and visa difficulty — collected from the 15,000 students we have placed since 2010.
          </p>
        </Reveal>
      </section>

      <section className="container-xl py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DESTINATIONS.map((d) => (
            <div key={d.name} className="group overflow-hidden rounded-2xl border border-foreground/10">
              <div className="aspect-[5/4] overflow-hidden">
                <img src={d.img} alt={d.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="font-display text-2xl">{d.name}</div>
                  <span className="text-[10px] font-bold uppercase tracking-wider rounded-full border border-foreground/15 px-2.5 py-1">{d.tag}</span>
                </div>
                <div className="mt-4 text-sm text-foreground/70 flex flex-col gap-1">
                  <div>{d.universities}</div>
                  <div>{d.cost}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-xl py-20">
        <div className="rounded-3xl bg-foreground text-background p-10 md:p-14 flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
          <div className="font-display text-3xl md:text-4xl max-w-xl">Not sure which country fits?</div>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-background text-foreground px-6 py-3.5 font-semibold">Talk to a counselor →</Link>
        </div>
      </section>
    </div>
  );
}
