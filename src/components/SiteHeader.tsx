import { useEffect, useState } from "react";

const links = [
  { href: "#problem", label: "Problem" },
  { href: "#models", label: "Models" },
  { href: "#defense", label: "Margin" },
  { href: "#function", label: "Governance" },
  { href: "#projections", label: "Projections" },
  { href: "#pilot", label: "Pilot" },
];

export const SiteHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-xl border-b border-border/60" : ""
      }`}
    >
      <div className="container flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="font-display font-bold text-primary-foreground text-sm">EY</span>
          </div>
          <div className="leading-tight hidden sm:block">
            <div className="font-display text-sm font-semibold">India Consulting · Commercial Architecture</div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-widest">FY26 Blueprint</div>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-1 p-1 rounded-full border border-border/60 bg-secondary/40 backdrop-blur">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-secondary rounded-full transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#pilot"
          className="text-xs font-semibold px-4 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary-glow transition-colors"
        >
          Live pilot →
        </a>
      </div>
    </header>
  );
};
