import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, Phone, Mail, Clock, Check, Loader2, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { BRAND, SERVICES, DESTINATIONS } from "@/lib/site-data";
import { Overline } from "@/components/home/About";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact EduThru — Free Counseling in Kathmandu" },
      { name: "description", content: "Book a free 45-minute counseling session with EduThru. Visit our Putalisadak office or reach us by phone, email or WhatsApp." },
      { property: "og:title", content: "Contact EduThru — Free Counseling" },
      { property: "og:description", content: "Book a free 45-minute counseling session with EduThru in Kathmandu." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone number"),
  service: z.string().min(1, "Please choose a service"),
  destination: z.string().optional(),
  message: z.string().min(10, "Tell us a bit more (10+ characters)"),
  consent: z.literal(true, { errorMap: () => ({ message: "Please accept to continue" }) }),
});

type FormData = z.infer<typeof schema>;

function ContactPage() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (_data: FormData) => {
    await new Promise((r) => setTimeout(r, 900));
    setSent(true);
    reset();
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-navy pt-40 pb-24 text-white">
        <div className="absolute inset-0 bg-aurora opacity-40" aria-hidden />
        <div className="relative container-xl">
          <Reveal className="max-w-3xl">
            <Overline><span className="text-[oklch(0.78_0.13_85)]">Get in touch</span></Overline>
            <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              Let's plan your <span className="text-gradient-cool">global future</span> — together.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/75">
              Tell us where you'd like to go. A licensed counselor will reply within one working day with a tailored 45-minute consultation slot.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Form + info */}
      <section className="relative -mt-16 pb-28">
        <div className="container-xl grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          {/* Form */}
          <Reveal>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="relative overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-xl md:p-10"
            >
              <h2 className="font-display text-2xl font-bold">Send us a message</h2>
              <p className="mt-1 text-sm text-muted-foreground">Required fields marked *</p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <Field label="Full name *" error={errors.name?.message}>
                  <input {...register("name")} className={inputCls} placeholder="Anisha Shrestha" />
                </Field>
                <Field label="Email *" error={errors.email?.message}>
                  <input type="email" {...register("email")} className={inputCls} placeholder="you@example.com" />
                </Field>
                <Field label="Phone *" error={errors.phone?.message}>
                  <input {...register("phone")} className={inputCls} placeholder="+977-98XXXXXXXX" />
                </Field>
                <Field label="Interested service *" error={errors.service?.message}>
                  <select {...register("service")} className={inputCls} defaultValue="">
                    <option value="" disabled>Choose a service…</option>
                    {SERVICES.map((s) => <option key={s.title} value={s.title}>{s.title}</option>)}
                  </select>
                </Field>
                <Field label="Preferred destination" error={errors.destination?.message} className="sm:col-span-2">
                  <select {...register("destination")} className={inputCls} defaultValue="">
                    <option value="">No preference yet</option>
                    {DESTINATIONS.map((d) => <option key={d.name} value={d.name}>{d.name}</option>)}
                  </select>
                </Field>
                <Field label="Your message *" error={errors.message?.message} className="sm:col-span-2">
                  <textarea {...register("message")} rows={5} className={inputCls} placeholder="Tell us about your goals, intended intake, current scores…" />
                </Field>
              </div>

              <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm text-muted-foreground">
                <input type="checkbox" {...register("consent")} className="mt-0.5 h-4 w-4 rounded border-border accent-[oklch(0.7_0.16_230)]" />
                <span>I agree to be contacted by EduThru about my enquiry and related updates. {errors.consent && <span className="block text-destructive">{errors.consent.message}</span>}</span>
              </label>

              <button
                type="submit"
                disabled={isSubmitting || sent}
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-cool px-7 py-4 font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5 disabled:opacity-70"
              >
                {sent ? (
                  <><Check className="h-4 w-4" /> Message sent</>
                ) : isSubmitting ? (
                  <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</>
                ) : (
                  <>Send message <span className="transition-transform group-hover:translate-x-1">→</span></>
                )}
              </button>
            </form>
          </Reveal>

          {/* Info */}
          <Reveal delay={1} className="flex flex-col gap-4">
            <InfoCard icon={MapPin} label="Visit our office" value={BRAND.address} />
            <InfoCard icon={Phone} label="Call us" value={BRAND.phone} href={`tel:${BRAND.phone}`} />
            <InfoCard icon={Mail} label="Email" value={BRAND.email} href={`mailto:${BRAND.email}`} />
            <InfoCard icon={Clock} label="Office hours" value={BRAND.hours} />
            <a
              href="#"
              className="group relative overflow-hidden rounded-2xl bg-gradient-warm p-6 text-white shadow-glow-gold"
            >
              <MessageCircle className="h-7 w-7" />
              <div className="mt-4 font-display text-xl font-bold">Chat on WhatsApp</div>
              <p className="mt-1 text-sm text-white/85">Instant replies during office hours.</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold">
                Start chat <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}

const inputCls =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition focus:border-[oklch(0.7_0.16_230)] focus:ring-2 focus:ring-[oklch(0.7_0.16_230)]/20";

function Field({
  label, error, children, className = "",
}: { label: string; error?: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}

function InfoCard({
  icon: Icon, label, value, href,
}: { icon: typeof MapPin; label: string; value: string; href?: string }) {
  const inner = (
    <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-0.5 hover:shadow-lg">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-cool/10 text-[oklch(0.7_0.16_230)] ring-1 ring-[oklch(0.7_0.16_230)]/20">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</div>
        <div className="mt-1 font-display text-base font-medium text-foreground">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href}>{inner}</a> : inner;
}
