import hero from "@/assets/hero.jpg";
export function CTABanner() {
  return (
    <section className="relative py-24 overflow-hidden">
      <img src={hero} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background" />
      <div className="relative max-w-5xl mx-auto px-5 lg:px-8 text-center">
        <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">Limited time offer</div>
        <h2 className="font-display text-5xl lg:text-7xl">
          Your transformation <br /><span className="text-gradient">starts this week.</span>
        </h2>
        <p className="text-muted-foreground mt-5 max-w-xl mx-auto">Book a free trial session this week and unlock 15% off any annual membership plan.</p>
        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <a href="#trial" className="bg-primary text-primary-foreground px-8 py-4 font-bold uppercase tracking-wider hover:glow-red transition-shadow">Claim Free Trial</a>
          <a href="tel:+919999999999" className="border border-border px-8 py-4 font-bold uppercase tracking-wider hover:border-accent hover:text-accent transition-colors">Call: +91 99999 99999</a>
        </div>
      </div>
    </section>
  );
}
