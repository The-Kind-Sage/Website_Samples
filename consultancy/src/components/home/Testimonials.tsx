import { useState } from "react";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { TESTIMONIALS } from "@/lib/site-data";
import { Reveal } from "@/components/site/Reveal";
import gradImg from "@/assets/trust-graduation.jpg";
import departureImg from "@/assets/hero-image-nepali-guy-graduated-foreign-university.jpg";
import visaImg from "@/assets/hero-image-nepali-girl-studying-university-garden.jpg";
import offerImg from "@/assets/trust-offer-letter.jpg";

const PHOTOS = [gradImg, departureImg, visaImg, offerImg];

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = TESTIMONIALS[i];
  const photo = PHOTOS[i % PHOTOS.length];
  const next = () => setI((v) => (v + 1) % TESTIMONIALS.length);
  const prev = () => setI((v) => (v - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section id="stories" className="relative bg-background py-24 md:py-32">
      <div className="container-xl">
        <Reveal className="mb-16 grid items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-foreground/55">
              <span className="h-px w-8 bg-foreground/40" />
              In their words
            </div>
            <h2 className="mt-5 font-display text-4xl font-normal leading-[1.02] tracking-[-0.02em] md:text-5xl lg:text-6xl">
              Students who <em className="italic text-foreground/75">made it</em>.
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-foreground/65 md:col-span-5">
            Four of the 15,000 students we have placed since 2010 — every one
            of them with the offer letter, the visa stamp, and the boarding
            pass to prove it.
          </p>
        </Reveal>

        <div className="overflow-hidden rounded-3xl border border-foreground/10">
          <AnimatePresence mode="wait">
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-12"
            >
              {/* Photo */}
              <div className="relative col-span-12 aspect-[4/3] md:col-span-5 md:aspect-auto">
                <img
                  src={photo}
                  alt={`Photograph of ${t.name}`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent md:hidden" />
                <div className="absolute left-5 top-5 rounded-full bg-background/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-foreground backdrop-blur">
                  {t.year} · {t.to.split(",")[1]?.trim() ?? "Abroad"}
                </div>
              </div>

              {/* Quote */}
              <figure className="col-span-12 flex flex-col justify-between gap-10 bg-background p-8 md:col-span-7 md:p-14">
                <div>
                  <Quote className="h-8 w-8 text-foreground/25" />
                  <div className="mt-4 flex gap-0.5 text-amber-500">
                    {[...Array(5)].map((_, k) => (
                      <Star key={k} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-6 font-display text-2xl font-normal leading-[1.25] tracking-[-0.01em] text-foreground md:text-[2rem]">
                    "{t.quote}"
                  </blockquote>
                </div>
                <figcaption className="flex items-center justify-between gap-6 border-t border-foreground/10 pt-6">
                  <div>
                    <div className="font-display text-lg italic">{t.name}</div>
                    <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/55">
                      {t.to}
                    </div>
                  </div>
                  <div className="text-right text-[10px] font-bold uppercase tracking-[0.22em] text-foreground/40">
                    Student
                    <br />
                    №{String(i + 1).padStart(2, "0")} / {String(TESTIMONIALS.length).padStart(2, "0")}
                  </div>
                </figcaption>
              </figure>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="mt-8 flex items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                aria-label={`Story ${k + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  k === i ? "w-10 bg-foreground" : "w-4 bg-foreground/20 hover:bg-foreground/40"
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              aria-label="Previous story"
              className="grid h-11 w-11 place-items-center rounded-full border border-foreground/15 text-foreground/70 transition hover:border-foreground/50 hover:text-foreground"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              aria-label="Next story"
              className="grid h-11 w-11 place-items-center rounded-full border border-foreground/15 text-foreground/70 transition hover:border-foreground/50 hover:text-foreground"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
