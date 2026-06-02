import { SectionHeader } from "./Section";
import training from "@/assets/training.jpg";
import cardio from "@/assets/cardio.jpg";
import group from "@/assets/group.jpg";
import weights from "@/assets/weights.jpg";

const programs = [
  { t: "Personal Training", d: "1-on-1 expert coaching", img: training, tag: "01" },
  { t: "Fat Loss Transformation", d: "12-week shred protocol", img: cardio, tag: "02" },
  { t: "Muscle Gain Program", d: "Hypertrophy + nutrition", img: weights, tag: "03" },
  { t: "Strength Training", d: "Powerlifting fundamentals", img: weights, tag: "04" },
  { t: "Functional Fitness", d: "Athletic conditioning", img: group, tag: "05" },
  { t: "Group Workouts", d: "High-energy team training", img: group, tag: "06" },
  { t: "Cardio Training", d: "HIIT + steady-state", img: cardio, tag: "07" },
  { t: "Nutrition Guidance", d: "Custom diet planning", img: training, tag: "08" },
];

export function Programs() {
  return (
    <section id="programs" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <SectionHeader
          eyebrow="Programs & Services"
          title={<>Pick your <span className="text-gradient">battle.</span></>}
          intro="Every program is engineered around proven sports science and adapted to your level. Train with intent, not guesswork."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {programs.map((p) => (
            <a key={p.t} href="#trial" className="group relative aspect-[3/4] overflow-hidden border border-border block">
              <img src={p.img} alt={p.t} loading="lazy" className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <div className="absolute top-4 right-4 font-display text-sm text-accent">{p.tag}</div>
              <div className="absolute bottom-0 inset-x-0 p-6">
                <h3 className="font-display text-2xl">{p.t}</h3>
                <p className="text-sm text-muted-foreground mt-1">{p.d}</p>
                <div className="mt-4 text-xs uppercase tracking-wider text-primary opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">Enroll now →</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
