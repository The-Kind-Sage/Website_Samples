import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";
import { BLOG } from "@/lib/site-data";
import blogHeroImg from "@/assets/blog-hero-australia-student-visa-2025.jpg";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Visa Guides, IELTS Tips & Scholarships | EduThru" },
      { name: "description", content: "Practical, Nepal-specific guides on student visas, IELTS scores, scholarships and cost of living abroad. Updated weekly by EduThru counselors." },
      { property: "og:title", content: "EduThru Blog — Study Abroad Guides for Nepali Students" },
      { property: "og:description", content: "Visa walkthroughs, IELTS plans, scholarship lists and country cost guides." },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  const [feature, ...rest] = BLOG;
  return (
    <div className="bg-background text-foreground">
      <section className="container-xl pt-32 pb-12">
        <Reveal>
          <div className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-foreground/55">
            <span className="h-px w-10 bg-foreground/30" />
            Journal
          </div>
          <h1 className="font-display font-normal leading-[0.95] tracking-tight" style={{ fontSize: "clamp(2.4rem, 6vw, 5rem)" }}>
            Field notes from<br />
            <span className="italic">counselors who care.</span>
          </h1>
        </Reveal>
      </section>

      <section className="container-xl py-10">
        <article className="grid lg:grid-cols-12 gap-8 items-end border-b border-foreground/10 pb-12">
          <div className="lg:col-span-7">
            <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-foreground/55">{feature.tag} · {feature.date}</div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight">{feature.title}</h2>
            <p className="mt-4 text-foreground/70 max-w-xl">{feature.excerpt}</p>
            <div className="mt-6 text-sm text-foreground/55">{feature.read} read</div>
          </div>
          <div className="lg:col-span-5 aspect-[4/3] rounded-2xl bg-foreground/10 overflow-hidden">
            <img
              src={blogHeroImg}
              alt={feature.title}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </article>
      </section>

      <section className="container-xl py-12 grid md:grid-cols-3 gap-10">
        {rest.map((p) => (
          <article key={p.title} className="border-t border-foreground/15 pt-6">
            <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-foreground/55">{p.tag} · {p.date}</div>
            <h3 className="mt-3 font-display text-xl leading-tight">{p.title}</h3>
            <p className="mt-3 text-sm text-foreground/65">{p.excerpt}</p>
            <div className="mt-4 text-xs text-foreground/55">{p.read} read</div>
          </article>
        ))}
      </section>

      <section className="container-xl py-20">
        <div className="rounded-3xl bg-foreground text-background p-10 md:p-14 flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
          <div className="font-display text-3xl md:text-4xl max-w-xl">Got a question we should answer next?</div>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-background text-foreground px-6 py-3.5 font-semibold">Ask a counselor →</Link>
        </div>
      </section>
    </div>
  );
}
