import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import visaImg from "@/assets/hero-image-nepali-girl-airport-luggage.jpg";
import offerImg from "@/assets/trust-offer-letter.jpg";
import counselingImg from "@/assets/trust-counseling.jpg";
import departureImg from "@/assets/hero-image-nepali-guy-airport-bye.jpg";
import flatlayImg from "@/assets/trust-passport-flatlay.jpg";
import gradImg from "@/assets/trust-graduation.jpg";

type Card = {
  img: string;
  tag: string;
  name: string;
  detail: string;
  span?: string;
  ratio?: string;
};

const CARDS: Card[] = [
  { img: visaImg,      tag: "F1 Visa · Approved",          name: "Sujan K.",   detail: "USA · 2024",   span: "md:col-span-4 md:row-span-2", ratio: "aspect-[3/4]" },
  { img: offerImg,     tag: "Offer letter received",        name: "Priya S.",   detail: "King's College London", span: "md:col-span-4", ratio: "aspect-[4/3]" },
  { img: counselingImg,tag: "Counseling session",           name: "EduThru HQ", detail: "Putalisadak, Kathmandu", span: "md:col-span-4", ratio: "aspect-[4/3]" },
  { img: gradImg,      tag: "Graduated",                    name: "Bibek T.",   detail: "University of Toronto",   span: "md:col-span-4", ratio: "aspect-[4/3]" },
  { img: flatlayImg,   tag: "10 country stamps",            name: "Our wall",   detail: "Last 90 days",            span: "md:col-span-4", ratio: "aspect-[4/3]" },
  { img: departureImg, tag: "Departure day · TIA",          name: "Rajan P.",   detail: "Sydney, Australia",       span: "md:col-span-4", ratio: "aspect-[4/3]" },
];

export function TrustWall() {
  return (
    <section id="success" className="relative bg-background py-24 md:py-32">
      <div className="container-xl">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-foreground/60">
              <span className="h-px w-6 bg-foreground/60" />
              Real students · Real visas · Real outcomes
            </div>
            <h2 className="mt-4 font-display text-4xl font-normal leading-[1.05] tracking-[-0.02em] md:text-5xl lg:text-6xl">
              Trust, <em className="italic text-foreground/80">documented</em>.
            </h2>
          </div>
          <p className="max-w-md text-foreground/65 md:text-right">
            Every photograph below is a student we counseled — from their first session at our
            Putalisadak office to the moment they walked across a foreign stage.
          </p>
        </Reveal>

        {/* Bento mosaic */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:grid-rows-2 md:auto-rows-[minmax(0,1fr)]">
          {CARDS.map((c, i) => (
            <motion.figure
              key={c.tag + i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.05 }}
              className={`group relative overflow-hidden rounded-3xl border border-foreground/10 bg-foreground/5 ${c.span ?? "md:col-span-4"}`}
            >
              <div className={`relative ${c.ratio ?? "aspect-[4/3]"} h-full w-full`}>
                <img
                  src={c.img}
                  alt={c.tag}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/65 to-transparent" />
                <div className="absolute left-4 top-4">
                  <span className="rounded-full bg-background/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-foreground backdrop-blur">
                    {c.tag}
                  </span>
                </div>
                <figcaption className="absolute inset-x-4 bottom-4 text-white">
                  <div className="font-display text-xl italic leading-none">{c.name}</div>
                  <div className="mt-1 text-[11px] uppercase tracking-[0.16em] opacity-85">{c.detail}</div>
                </figcaption>
              </div>
            </motion.figure>
          ))}
        </div>

        {/* Quote band */}
        <Reveal delay={2} className="mt-16 grid items-center gap-8 rounded-3xl border border-foreground/10 bg-foreground p-8 text-background md:grid-cols-[auto_1fr_auto] md:p-12">
          <Quote className="h-10 w-10 text-background/40" />
          <p className="font-display text-2xl italic leading-snug md:text-3xl">
            "We refuse to send a single student to a university we wouldn't send our own siblings to.
            That's the entire business — and the only reason we've lasted fifteen years."
          </p>
          <div className="text-right text-[11px] uppercase tracking-[0.18em] text-background/65">
            <div className="font-display text-base normal-case italic text-background">Aakash Shrestha</div>
            <div>Founder · EduThru</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
