import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#why", label: "Why Us" },
  { href: "#programs", label: "Programs" },
  { href: "#trainers", label: "Trainers" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/85 backdrop-blur-lg border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-18 flex items-center justify-between py-4">
        <a href="#top" className="flex items-center gap-2 group">
          <span className="w-9 h-9 grid place-items-center bg-primary text-primary-foreground font-display text-xl rotate-3 group-hover:rotate-0 transition-transform">G</span>
          <span className="font-display text-xl tracking-wider">GEN Y <span className="text-gradient">FITNESS</span></span>
        </a>
        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wider">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#trial" className="hidden lg:inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3 text-sm font-bold uppercase tracking-wider hover:glow-red transition-shadow">
          Free Trial
        </a>
        <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          <div className="w-6 h-0.5 bg-foreground mb-1.5" />
          <div className="w-6 h-0.5 bg-foreground mb-1.5" />
          <div className="w-4 h-0.5 bg-foreground" />
        </button>
      </div>
      {open && (
        <div className="lg:hidden bg-background border-t border-border px-5 py-6 space-y-4">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block text-sm font-medium uppercase tracking-wider">
              {l.label}
            </a>
          ))}
          <a href="#trial" onClick={() => setOpen(false)} className="block bg-primary text-primary-foreground px-5 py-3 text-sm font-bold uppercase text-center">Free Trial</a>
        </div>
      )}
    </header>
  );
}
