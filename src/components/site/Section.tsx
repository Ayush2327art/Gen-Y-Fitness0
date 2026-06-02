import type { ReactNode } from "react";

export function SectionHeader({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro?: string }) {
  return (
    <div className="max-w-2xl mb-14">
      <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-accent mb-4">
        <span className="w-8 h-px bg-accent" /> {eyebrow}
      </div>
      <h2 className="font-display text-5xl lg:text-7xl">{title}</h2>
      {intro && <p className="mt-5 text-muted-foreground text-lg">{intro}</p>}
    </div>
  );
}
