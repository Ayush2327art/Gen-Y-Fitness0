import { motion } from "framer-motion";
import hero from "@/assets/hero.jpg";

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden">
      <img src={hero} alt="Athlete deadlifting in dramatic light" width={1920} height={1280} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
      <div className="absolute inset-0 bg-grid opacity-40" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-32 pb-20 w-full">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-border bg-card/60 backdrop-blur text-xs uppercase tracking-[0.2em] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            #1 Premium Gym in Howrah
          </div>
          <h1 className="font-display text-6xl sm:text-7xl lg:text-9xl leading-[0.85]">
            TRAIN <span className="text-gradient">STRONG.</span><br />
            LIVE <span className="italic font-light font-sans">better.</span>
          </h1>
          <p className="mt-8 text-lg text-muted-foreground max-w-xl leading-relaxed">
            State-of-the-art equipment, expert trainers, personalized fitness plans, and a motivating environment to help you achieve your goals.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#trial" className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 font-bold uppercase tracking-wider hover:glow-red transition-all">
              Book Free Trial
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
            <a href="#pricing" className="inline-flex items-center gap-3 border border-border bg-card/60 backdrop-blur px-8 py-4 font-bold uppercase tracking-wider hover:border-accent hover:text-accent transition-colors">
              Join Today
            </a>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg">
            {[
              { v: "2000+", l: "Members" },
              { v: "15+", l: "Trainers" },
              { v: "98%", l: "Success" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-4xl text-gradient">{s.v}</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-muted-foreground animate-bounce">scroll ↓</div>
    </section>
  );
}
