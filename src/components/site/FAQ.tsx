import { useState } from "react";
import { SectionHeader } from "./Section";
import { Plus } from "lucide-react";

const faqs = [
  { q: "What membership plans do you offer?", a: "We offer three plans: Starter (₹1,499/mo), Pro (₹2,499/mo) and Elite (₹3,999/mo). Each plan can be billed monthly, quarterly or annually with discounts on longer commitments." },
  { q: "Do you offer free trial sessions?", a: "Yes! We offer a complimentary 1-day trial that includes a tour, a fitness assessment and a guided workout. Just book through the form below or WhatsApp us." },
  { q: "Are trainers available for everyone?", a: "All members get access to floor coaches. Personal training is included in the Elite plan and available as an add-on for Starter & Pro members." },
  { q: "What are your operating hours?", a: "We are open daily from 5:00 AM to 11:00 PM, including weekends and most holidays." },
  { q: "Do you have specialized programs?", a: "Yes — weight loss, muscle gain, strength, functional fitness, sports performance and rehabilitation programs are all available." },
  { q: "Is there parking available?", a: "Yes, we offer dedicated parking for both 2-wheelers and 4-wheelers right at the facility." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 lg:py-32 bg-charcoal">
      <div className="max-w-4xl mx-auto px-5 lg:px-8">
        <SectionHeader eyebrow="FAQ" title={<>Frequently asked <span className="text-gradient">questions.</span></>} />
        <div className="border-t border-border">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-border">
                <button onClick={() => setOpen(isOpen ? null : i)} className="w-full flex items-center justify-between py-6 text-left gap-6 group">
                  <span className="font-display text-xl lg:text-2xl group-hover:text-accent transition-colors">{f.q}</span>
                  <Plus className={`w-5 h-5 text-primary shrink-0 transition-transform ${isOpen ? "rotate-45" : ""}`} />
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className="text-muted-foreground pr-12">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
