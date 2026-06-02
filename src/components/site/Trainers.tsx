import { SectionHeader } from "./Section";
import t1 from "@/assets/trainer1.jpg";
import t2 from "@/assets/trainer2.jpg";
import t3 from "@/assets/trainer3.jpg";

const trainers = [
  { img: t1, name: "Vikram Singh", spec: "Strength & Hypertrophy", exp: "8+ years", cert: "ACE, NSCA-CPT" },
  { img: t2, name: "Anjali Roy", spec: "Fat Loss & Nutrition", exp: "6+ years", cert: "ACSM, Precision Nutrition" },
  { img: t3, name: "Imran Khan", spec: "Powerlifting & Athletics", exp: "10+ years", cert: "NSCA-CSCS, K11" },
];

export function Trainers() {
  return (
    <section id="trainers" className="py-24 lg:py-32 bg-charcoal">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <SectionHeader
          eyebrow="Meet the Team"
          title={<>Coaches who actually <span className="text-gradient">care.</span></>}
        />
        <div className="grid md:grid-cols-3 gap-6">
          {trainers.map((t) => (
            <div key={t.name} className="group relative overflow-hidden border border-border">
              <div className="aspect-[4/5] relative overflow-hidden">
                <img src={t.img} alt={t.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              </div>
              <div className="absolute bottom-0 inset-x-0 p-6">
                <div className="text-xs uppercase tracking-[0.2em] text-accent mb-2">{t.spec}</div>
                <h3 className="font-display text-3xl">{t.name}</h3>
                <div className="mt-3 flex gap-4 text-xs text-muted-foreground">
                  <div><span className="text-foreground font-bold">{t.exp}</span> experience</div>
                  <div className="border-l border-border pl-4"><span className="text-foreground font-bold">{t.cert}</span></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
