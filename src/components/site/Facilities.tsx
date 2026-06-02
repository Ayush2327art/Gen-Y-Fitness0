import { SectionHeader } from "./Section";
import gym from "@/assets/gym-interior.jpg";
import weights from "@/assets/weights.jpg";
import cardio from "@/assets/cardio.jpg";
import group from "@/assets/group.jpg";

const items = [
  "Modern workout machines",
  "Free weights section",
  "Cardio area with city view",
  "Personal training studio",
  "Premium locker facilities",
  "Sanitized & hygienic environment",
];

export function Facilities() {
  return (
    <section id="facilities" className="py-24 lg:py-32 bg-charcoal">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <SectionHeader eyebrow="Facilities" title={<>A facility built to <span className="text-gradient">perform.</span></>} />
        <div className="grid lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 lg:row-span-2 relative aspect-[4/3] overflow-hidden">
            <img src={gym} alt="Main floor" loading="lazy" className="w-full h-full object-cover" />
            <div className="absolute bottom-6 left-6 font-display text-3xl">MAIN FLOOR</div>
          </div>
          <div className="lg:col-span-5 relative aspect-[4/3] overflow-hidden">
            <img src={weights} alt="Free weights" loading="lazy" className="w-full h-full object-cover" />
            <div className="absolute bottom-6 left-6 font-display text-2xl">FREE WEIGHTS</div>
          </div>
          <div className="lg:col-span-5 relative aspect-[4/3] overflow-hidden">
            <img src={cardio} alt="Cardio zone" loading="lazy" className="w-full h-full object-cover" />
            <div className="absolute bottom-6 left-6 font-display text-2xl">CARDIO ZONE</div>
          </div>
          <div className="lg:col-span-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border mt-4">
            {items.map((i) => (
              <div key={i} className="bg-charcoal p-6 flex items-center gap-3">
                <span className="w-2 h-2 bg-primary" />
                <span className="text-sm font-medium uppercase tracking-wider">{i}</span>
              </div>
            ))}
          </div>
          <div className="lg:col-span-12 relative aspect-[21/9] overflow-hidden mt-4">
            <img src={group} alt="Functional training space" loading="lazy" className="w-full h-full object-cover" />
            <div className="absolute bottom-6 left-6 font-display text-3xl">FUNCTIONAL ARENA</div>
          </div>
        </div>
      </div>
    </section>
  );
}
