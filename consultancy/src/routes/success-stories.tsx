import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { TESTIMONIALS } from "@/lib/site-data";
import grad from "@/assets/trust-graduation.jpg";
import visa from "@/assets/hero-image-nepali-guy-graduated-foreign-university.jpg";
import dept from "@/assets/hero-image-nepali-girl-studying-university-garden.jpg";
import offer from "@/assets/trust-offer-letter.jpg";

const IMGS = [grad, visa, dept, offer];

export const Route = createFileRoute("/success-stories")({
  head: () => ({
    meta: [
      { title: "Success Stories — Real Nepali Students Abroad | EduThru" },
      { name: "description", content: "Read stories from EduThru alumni now studying at Melbourne, Toronto, NYU, TU Munich and more. Real scholarships, real visa journeys, real outcomes." },
      { property: "og:title", content: "Success Stories — EduThru Alumni" },
      { property: "og:description", content: "From Putalisadak to global campuses — alumni share what really happened." },
    ],
  }),
  component: StoriesPage,
});

function StoriesPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="container-xl pt-32 pb-12">
        <Reveal>
          <div className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-foreground/55">
            <span className="h-px w-10 bg-foreground/30" />
            Success Stories
          </div>
          <h1 className="font-display font-normal leading-[0.95] tracking-tight" style={{ fontSize: "clamp(2.4rem, 6vw, 5rem)" }}>
            The proof is on<br />
            <span className="italic">15,000 boarding passes.</span>
          </h1>
        </Reveal>
      </section>

      <section className="container-xl py-12 space-y-16">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={t.name}>
            <div className={`grid lg:grid-cols-12 gap-8 items-center ${i % 2 ? "lg:[&>div:first-child]:order-2" : ""}`}>
              <div className="lg:col-span-5">
                <div className="aspect-[4/5] overflow-hidden rounded-2xl">
                  <img src={IMGS[i % IMGS.length]} alt={t.name} className="h-full w-full object-cover" />
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-foreground/55">{t.year}</div>
                <blockquote className="mt-4 font-display text-3xl md:text-4xl leading-tight">
                  "{t.quote}"
                </blockquote>
                <div className="mt-6 text-foreground">{t.name}</div>
                <div className="text-sm text-foreground/65">{t.to}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="container-xl py-20">
        <div className="rounded-3xl bg-foreground text-background p-10 md:p-14 flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
          <div className="font-display text-3xl md:text-4xl max-w-xl">Be the next story we publish.</div>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-background text-foreground px-6 py-3.5 font-semibold">Start your application →</Link>
        </div>
      </section>
    </div>
  );
}
