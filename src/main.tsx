import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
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
import "./styles.css";

function App() {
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

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
