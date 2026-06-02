import { SectionHeader } from "./Section";

const stories = [
  { name: "Rahul S.", goal: "Lost 22 kg", time: "6 months", q: "I never thought I'd run 5K. Gen Y changed my body and my mind." },
  { name: "Priya M.", goal: "Gained 8 kg lean mass", time: "9 months", q: "The structured plan and coaches kept me on track every single week." },
  { name: "Arjun K.", goal: "Lost 18 kg", time: "5 months", q: "Best decision I made for my health. The energy here is unmatched." },
];

export function Transformations() {
  return (
    <section id="transformations" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <SectionHeader
          eyebrow="Member Transformations"
          title={<>Real people. <span className="text-gradient">Real results.</span></>}
        />
        <div className="grid lg:grid-cols-3 gap-6">
          {stories.map((s) => (
            <div key={s.name} className="border border-border bg-card overflow-hidden group">
              <div className="grid grid-cols-2 aspect-[2/1.2]">
                <div className="relative bg-secondary grid place-items-center">
                  <div className="absolute top-3 left-3 text-xs uppercase tracking-wider font-bold text-muted-foreground">Before</div>
                  <div className="font-display text-6xl text-muted-foreground/30">B</div>
                </div>
                <div className="relative bg-gradient-to-br from-primary/30 to-accent/30 grid place-items-center">
                  <div className="absolute top-3 left-3 text-xs uppercase tracking-wider font-bold text-foreground">After</div>
                  <div className="font-display text-6xl text-foreground/40">A</div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-baseline justify-between mb-3">
                  <h3 className="font-display text-2xl">{s.name}</h3>
                  <span className="text-xs uppercase tracking-wider text-accent">{s.time}</span>
                </div>
                <div className="inline-block bg-primary/15 text-primary text-xs font-bold uppercase tracking-wider px-2 py-1 mb-4">{s.goal}</div>
                <p className="text-muted-foreground italic">&ldquo;{s.q}&rdquo;</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
