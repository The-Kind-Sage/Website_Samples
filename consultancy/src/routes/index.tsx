import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { PartnersMarquee } from "@/components/site/Marquee";
import { TrustWall } from "@/components/home/TrustWall";
import { Services } from "@/components/home/Services";
import { Process } from "@/components/home/Process";
import { Testimonials } from "@/components/home/Testimonials";
import { CTA } from "@/components/home/CTA";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EduThru — Nepal's Most Trusted Education Consultancy" },
      { name: "description", content: "Study abroad with EduThru. 15,000+ students placed across 25+ countries, 98% visa success, 500+ partner universities. Free counseling in Kathmandu." },
      { property: "og:title", content: "EduThru — Nepal's Most Trusted Education Consultancy" },
      { property: "og:description", content: "Study abroad with EduThru. 15,000+ students placed across 25+ countries, 98% visa success rate." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <PartnersMarquee />
      <TrustWall />
      <Services />
      <Process />
      <Testimonials />
      <CTA />
    </>
  );
}
