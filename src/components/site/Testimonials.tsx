import { SectionHeader } from "./Section";
import { Star } from "lucide-react";

const reviews = [
  { n: "Sourav Das", r: "Easily the best gym in Howrah. Equipment is top-notch and the trainers genuinely push you to be better." },
  { n: "Neha Sharma", r: "I lost 15kg in 7 months under their guidance. The community here keeps you accountable every single day." },
  { n: "Karan Mehta", r: "Clean, modern, and the personal training program is worth every rupee. Highly recommended." },
  { n: "Pooja Bose", r: "From beginner to deadlifting my bodyweight — Gen Y made it possible. Love the energy here." },
  { n: "Aman Verma", r: "Tried multiple gyms before this. Nothing comes close in terms of facilities and coaching quality." },
  { n: "Ritika Sen", r: "The nutrition guidance plus training combo really works. Best decision for my health." },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-charcoal">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <SectionHeader eyebrow="Testimonials" title={<>What our <span className="text-gradient">members</span> say.</>} />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((rv) => (
            <div key={rv.n} className="border border-border bg-card p-7 hover:border-accent transition-colors">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">&ldquo;{rv.r}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent grid place-items-center font-display text-lg">
                  {rv.n.split(" ").map((p) => p[0]).join("")}
                </div>
                <div>
                  <div className="font-bold text-sm">{rv.n}</div>
                  <div className="text-xs text-muted-foreground">Verified member</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
