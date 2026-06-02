import { useState } from "react";
import { SectionHeader } from "./Section";
import { Phone, MessageCircle, MapPin, Clock, Mail } from "lucide-react";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section id="contact" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title={<>Start your <span className="text-gradient">transformation</span> today.</>}
          intro="Book a free trial, ask about plans, or just drop by. We'd love to meet you."
        />

        <div className="grid lg:grid-cols-5 gap-6">
          <div id="trial" className="lg:col-span-3 bg-card border border-border p-8">
            <h3 className="font-display text-3xl mb-2">Claim your free trial</h3>
            <p className="text-muted-foreground text-sm mb-6">Fill the form and our team will reach out within 24 hours.</p>
            {submitted ? (
              <div className="py-12 text-center">
                <div className="font-display text-4xl text-gradient mb-2">YOU&apos;RE IN.</div>
                <p className="text-muted-foreground">We&apos;ll WhatsApp you shortly to schedule your free session.</p>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                className="grid sm:grid-cols-2 gap-4"
              >
                <input required placeholder="Full name" className="sm:col-span-2 bg-secondary border border-border px-4 py-3 focus:border-accent outline-none" />
                <input required type="tel" placeholder="Phone number" className="bg-secondary border border-border px-4 py-3 focus:border-accent outline-none" />
                <input required type="email" placeholder="Email" className="bg-secondary border border-border px-4 py-3 focus:border-accent outline-none" />
                <select className="sm:col-span-2 bg-secondary border border-border px-4 py-3 focus:border-accent outline-none">
                  <option>I&apos;m interested in… Free Trial</option>
                  <option>Membership Plans</option>
                  <option>Personal Training</option>
                  <option>Weight Loss Program</option>
                  <option>Muscle Gain Program</option>
                </select>
                <textarea rows={3} placeholder="Tell us about your goals" className="sm:col-span-2 bg-secondary border border-border px-4 py-3 focus:border-accent outline-none" />
                <button type="submit" className="sm:col-span-2 bg-primary text-primary-foreground py-4 font-bold uppercase tracking-wider hover:glow-red transition-shadow">
                  Book My Free Trial
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-2 space-y-4">
            <a href="tel:+919999999999" className="flex items-center gap-4 bg-card border border-border p-5 hover:border-primary transition-colors">
              <div className="w-12 h-12 grid place-items-center bg-primary text-primary-foreground"><Phone className="w-5 h-5" /></div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Call us</div>
                <div className="font-display text-xl">+91 99999 99999</div>
              </div>
            </a>
            <a href="https://wa.me/919999999999" target="_blank" rel="noopener" className="flex items-center gap-4 bg-card border border-border p-5 hover:border-accent transition-colors">
              <div className="w-12 h-12 grid place-items-center bg-[#25D366] text-white"><MessageCircle className="w-5 h-5" /></div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">WhatsApp</div>
                <div className="font-display text-xl">Chat with us</div>
              </div>
            </a>
            <div className="bg-card border border-border p-5 flex items-start gap-4">
              <div className="w-12 h-12 grid place-items-center bg-accent text-accent-foreground"><MapPin className="w-5 h-5" /></div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Address</div>
                <div className="font-medium">123 GT Road, Howrah,<br />West Bengal 711101</div>
              </div>
            </div>
            <div className="bg-card border border-border p-5 flex items-start gap-4">
              <div className="w-12 h-12 grid place-items-center bg-secondary border border-border"><Clock className="w-5 h-5" /></div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Hours</div>
                <div className="font-medium">Mon — Sun: 5:00 AM — 11:00 PM</div>
              </div>
            </div>
            <div className="bg-card border border-border p-5 flex items-start gap-4">
              <div className="w-12 h-12 grid place-items-center bg-secondary border border-border"><Mail className="w-5 h-5" /></div>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Email</div>
                <div className="font-medium">hello@genyfitness.in</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border border-border overflow-hidden aspect-[21/9]">
          <iframe
            title="Gen Y Fitness location"
            src="https://maps.google.com/maps?q=Howrah%20West%20Bengal&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full grayscale contrast-125 invert"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
