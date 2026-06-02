import { SectionHeader } from "./Section";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "1,499",
    period: "/month",
    desc: "Perfect for getting started.",
    features: ["Full gym access", "Locker access", "Basic fitness assessment", "Mon-Sat training hours"],
  },
  {
    name: "Pro",
    price: "2,499",
    period: "/month",
    desc: "Our most popular plan.",
    features: ["Everything in Starter", "Group classes included", "Personalised workout plan", "Monthly progress review", "Nutrition basics"],
    popular: true,
  },
  {
    name: "Elite",
    price: "3,999",
    period: "/month",
    desc: "Maximum results, maximum support.",
    features: ["Everything in Pro", "1-on-1 personal training (8x)", "Custom diet plan", "Body composition analysis", "Priority booking"],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <SectionHeader
          eyebrow="Membership Plans"
          title={<>Invest in <span className="text-gradient">yourself.</span></>}
          intro="Transparent pricing. No hidden charges. Cancel anytime."
        />
        <div className="grid lg:grid-cols-3 gap-6">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative border bg-card p-8 flex flex-col ${
                p.popular ? "border-primary scale-105 lg:scale-110 glow-red z-10" : "border-border"
              }`}
            >
              {p.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider px-3 py-1">Most Popular</div>
              )}
              <div className="font-display text-3xl">{p.name}</div>
              <p className="text-sm text-muted-foreground mt-1 mb-6">{p.desc}</p>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-lg text-muted-foreground">₹</span>
                <span className="font-display text-6xl">{p.price}</span>
                <span className="text-muted-foreground text-sm">{p.period}</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#trial"
                className={`text-center py-4 font-bold uppercase tracking-wider text-sm transition-all ${
                  p.popular ? "bg-primary text-primary-foreground hover:glow-red" : "border border-border hover:border-accent hover:text-accent"
                }`}
              >
                Choose {p.name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
