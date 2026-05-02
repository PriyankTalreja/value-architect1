import { Play } from "lucide-react";

export const NorthStarStory = () => {
  return (
    <section
      id="northstar-story"
      className="relative py-24 md:py-32 border-t border-border/40 bg-gradient-to-b from-background to-background/60"
      aria-label="Project NorthStar — case film"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-foreground/80">
              Project NorthStar · Case film
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
            From <span className="text-foreground/60">2,000-store retailer</span> to{" "}
            <span className="text-gradient-primary">AGI retail platform.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl leading-relaxed">
            A 36-second walkthrough of the operating-model shift, the per-store revenue lift,
            the market re-rate, and EY's 5.8x fee envelope expansion.
          </p>
        </div>

        <figure className="relative rounded-2xl overflow-hidden border border-border/60 shadow-[0_30px_80px_-20px_hsl(48_100%_55%/0.25)] surface-elevated">
          <div className="absolute top-0 inset-x-0 z-10 flex items-center justify-between px-5 py-3 bg-gradient-to-b from-background/80 to-transparent pointer-events-none">
            <div className="flex items-center gap-2">
              <Play className="w-3 h-3 text-primary fill-primary" />
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-foreground/80">
                NorthStar story · 6 chapters · 36s
              </span>
            </div>
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground">
              Cinematic · Data-driven
            </span>
          </div>
          <video
            src="/video/northstar-story.mp4"
            controls
            playsInline
            preload="metadata"
            className="w-full h-auto block bg-black"
            aria-label="Project NorthStar case film: legacy ops, AGI agentic shift, store revenue lift, market re-rate, EY fee growth, commercial pricing summary"
          />
        </figure>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-6 gap-4">
          {[
            { c: "01", k: "Legacy ops" },
            { c: "02", k: "AGI shift" },
            { c: "03", k: "Store lift" },
            { c: "04", k: "Re-rate" },
            { c: "05", k: "EY fee" },
            { c: "06", k: "Pricing" },
          ].map((ch) => (
            <div key={ch.c} className="surface-card p-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
                {ch.c}
              </div>
              <div className="mt-1 text-sm text-foreground/80">{ch.k}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
