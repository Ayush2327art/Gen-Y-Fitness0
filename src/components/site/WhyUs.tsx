import { SectionHeader } from "./Section";
import { Award, Dumbbell, Flame, Activity, UserCheck, Zap, HeartPulse, Wallet } from "lucide-react";

const features = [
  { i: Award, t: "Certified Trainers", d: "Internationally certified coaches with years of hands-on experience." },
  { i: Dumbbell, t: "Modern Equipment", d: "Premium imported machines and free weights — every rep dialed in." },
  { i: Flame, t: "Weight Loss Programs", d: "Sustainable fat-loss systems backed by nutrition and accountability." },
  { i: Activity, t: "Muscle Building", d: "Progressive overload programs to add quality lean mass." },
  { i: UserCheck, t: "Personal Training", d: "1-on-1 coaching tailored to your body, goal and lifestyle." },
  { i: Zap, t: "Functional Training", d: "Real-world strength, mobility and explosive conditioning." },
  { i: HeartPulse, t: "Cardio Zone", d: "Treadmills, ellipticals, bikes — your heart-rate command center." },
  { i: Wallet, t: "Flexible Plans", d: "Memberships that match your schedule and budget. No hidden fees." },
];

export function WhyUs() {
  return (
    <section id="why" className="relative py-24 lg:py-32 bg-charcoal">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <SectionHeader
          eyebrow="Why Choose Us"
          title={<>Built different. <br /><span className="text-gradient">Designed for results.</span></>}
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
          {features.map(({ i: Icon, t, d }) => (
            <div key={t} className="group bg-charcoal p-8 hover:bg-card transition-colors relative">
              <Icon className="w-10 h-10 text-primary mb-5 group-hover:text-accent transition-colors" strokeWidth={1.5} />
              <h3 className="font-display text-2xl mb-2">{t}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{d}</p>
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-primary group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
