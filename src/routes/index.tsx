import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { WhyUs } from "@/components/site/WhyUs";
import { Programs } from "@/components/site/Programs";
import { Facilities } from "@/components/site/Facilities";
import { Transformations } from "@/components/site/Transformations";
import { Trainers } from "@/components/site/Trainers";
import { Pricing } from "@/components/site/Pricing";
import { Testimonials } from "@/components/site/Testimonials";
import { Gallery } from "@/components/site/Gallery";
import { FAQ } from "@/components/site/FAQ";
import { CTABanner } from "@/components/site/CTABanner";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { StickyCTA } from "@/components/site/StickyCTA";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gen Y Fitness — Best Gym in Howrah | Premium Fitness Center" },
      { name: "description", content: "Gen Y Fitness is the best gym in Howrah. State-of-the-art equipment, certified personal trainers, weight loss & muscle building programs. Book a free trial today." },
      { name: "keywords", content: "best gym in howrah, gym near me, fitness center howrah, personal trainer howrah, weight loss gym howrah, fitness training howrah" },
      { property: "og:title", content: "Gen Y Fitness — Best Gym in Howrah" },
      { property: "og:description", content: "Premium fitness center in Howrah. Train strong. Live better." },
      { property: "og:type", content: "website" },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "HealthClub",
        name: "Gen Y Fitness",
        description: "Premium gym and fitness center in Howrah, West Bengal.",
        address: { "@type": "PostalAddress", streetAddress: "123 GT Road", addressLocality: "Howrah", addressRegion: "West Bengal", postalCode: "711101", addressCountry: "IN" },
        telephone: "+919999999999",
        openingHours: "Mo-Su 05:00-23:00",
      }),
    }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <About />
        <WhyUs />
        <Programs />
        <Facilities />
        <Transformations />
        <Trainers />
        <Pricing />
        <Testimonials />
        <Gallery />
        <FAQ />
        <CTABanner />
        <Contact />
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
}
