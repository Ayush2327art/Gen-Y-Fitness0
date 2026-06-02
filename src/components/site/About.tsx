import { SectionHeader } from "./Section";
import gym from "@/assets/gym-interior.jpg";

const stats = [
  { v: "2,000+", l: "Happy Members" },
  { v: "15+", l: "Expert Trainers" },
  { v: "20+", l: "Training Programs" },
  { v: "500+", l: "Success Stories" },
];

export function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <img src={gym} alt="Gen Y Fitness gym interior" width={1600} height={1067} loading="lazy" className="w-full aspect-[4/5] object-cover" />
          <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 max-w-[200px] hidden lg:block">
            <div className="font-display text-5xl">10+</div>
            <div className="text-xs uppercase tracking-wider mt-1">Years transforming Howrah</div>
          </div>
          <div className="absolute top-6 -left-6 hidden lg:flex flex-col gap-1 bg-card border border-border p-4">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Open now</div>
            <div className="font-display text-2xl text-accent">5AM — 11PM</div>
          </div>
        </div>

        <div>
          <SectionHeader
            eyebrow="About Us"
            title={<>Howrah&apos;s most <span className="text-gradient">trusted</span> fitness destination.</>}
            intro="Gen Y Fitness is built for people serious about results. We combine elite-grade equipment, certified coaches and personalized programming so every member — beginner or athlete — trains with confidence."
          />
          <p className="text-muted-foreground mb-10">
            From weight loss transformations to competition prep, our team has guided thousands of members to lasting change. This is more than a gym — it&apos;s a community engineered for your strongest self.
          </p>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((s) => (
              <div key={s.l} className="border-l-2 border-primary pl-4">
                <div className="font-display text-4xl">{s.v}</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
