export function Footer() {
  return (
    <footer className="border-t border-border bg-charcoal">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-9 h-9 grid place-items-center bg-primary text-primary-foreground font-display text-xl">G</span>
              <span className="font-display text-2xl">GEN Y <span className="text-gradient">FITNESS</span></span>
            </div>
            <p className="text-muted-foreground max-w-md">
              Howrah&apos;s premium fitness destination. State-of-the-art equipment, expert coaches, and a community engineered for your strongest self.
            </p>
            <div className="flex gap-3 mt-6">
              {["IG", "FB", "YT", "X"].map((s) => (
                <a key={s} href="#" className="w-10 h-10 grid place-items-center border border-border hover:bg-primary hover:border-primary transition-colors text-xs font-bold">
                  {s}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display text-lg mb-4 text-accent">QUICK LINKS</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {["About", "Programs", "Trainers", "Pricing", "Gallery", "Contact"].map((l) => (
                <li key={l}><a href={`#${l.toLowerCase()}`} className="hover:text-foreground transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display text-lg mb-4 text-accent">CONTACT</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>123 GT Road, Howrah</li>
              <li>West Bengal 711101</li>
              <li><a href="tel:+919999999999" className="hover:text-foreground">+91 99999 99999</a></li>
              <li><a href="mailto:hello@genyfitness.in" className="hover:text-foreground">hello@genyfitness.in</a></li>
              <li>5 AM — 11 PM Daily</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between gap-4 text-xs text-muted-foreground uppercase tracking-wider">
          <div>© {new Date().getFullYear()} Gen Y Fitness. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Best Gym in Howrah</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
