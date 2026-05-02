import { ArrowDown, Sparkles, Volume2, VolumeX } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";


export const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    const next = !muted;
    v.muted = next;
    if (!next) {
      v.currentTime = 0;
      v.volume = 1;
      v.play().catch(() => {});
    }
    setMuted(next);
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-primary/10 blur-3xl pointer-events-none" />

      <div className="container relative z-10 py-24">
        <div className="max-w-5xl">
          {/* Need-of-the-hour motion piece — opening statement */}
          <figure
            className="mb-12 animate-fade-up"
            aria-label="The need of the hour — EY India FY26 commercial architecture motion piece"
          >
            <div className="relative rounded-2xl overflow-hidden border border-border/60 shadow-[0_30px_80px_-20px_hsl(48_100%_55%/0.35)] surface-elevated">
              {/* Top label strip */}
              <div className="absolute top-0 inset-x-0 z-10 flex items-center justify-between px-5 py-3 bg-gradient-to-b from-background/80 to-transparent pointer-events-none">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-foreground/80">
                    The need of the hour
                  </span>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground">
                  Motion piece · 00:16 {muted ? "· tap for sound" : "· sound on"}
                </span>
              </div>

              <video
                ref={videoRef}
                src="/video/need-of-the-hour.mp4"
                autoPlay
                muted
                loop
                playsInline
                controls
                preload="metadata"
                className="w-full aspect-video block"
              />

              {/* Unmute affordance — only visible while muted */}
              {muted && (
                <button
                  type="button"
                  onClick={toggleSound}
                  aria-label="Enable sound"
                  className="absolute bottom-16 right-5 z-20 flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-mono uppercase tracking-[0.2em] font-semibold shadow-[0_0_30px_hsl(48_100%_55%/0.5)] hover:scale-105 transition-transform"
                >
                  <VolumeX className="h-3.5 w-3.5" />
                  Tap for sound
                </button>
              )}
              {!muted && (
                <button
                  type="button"
                  onClick={toggleSound}
                  aria-label="Mute"
                  className="absolute bottom-16 right-5 z-20 flex items-center justify-center w-9 h-9 rounded-full bg-background/70 text-foreground border border-border/60 backdrop-blur-sm hover:bg-background/90"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              )}
            </div>
            <figcaption className="mt-3 text-xs text-muted-foreground leading-relaxed max-w-2xl">
              Designed motion piece on the urgency facing India Consulting in FY26 — typography,
              brand system and a funky synth bed. A statement of intent, not a recorded address.
              Click "Tap for sound" to unmute — browsers block audio autoplay until you interact.
            </figcaption>
          </figure>

          <div className="chip mb-8 animate-fade-up" style={{ animationDelay: '80ms' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            EY India Consulting · FY26 Commercial Blueprint
          </div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight animate-fade-up" style={{ animationDelay: '160ms' }}>
            Pricing beyond
            <br />
            <span className="text-gradient-primary">the billable hour.</span>
          </h1>

          <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed animate-fade-up" style={{ animationDelay: '240ms' }}>
            AI just did in <span className="text-foreground font-semibold">2 hours</span> what used to take <span className="text-foreground font-semibold">200</span>. The rate card is dead. This is EY India Consulting's new commercial architecture — three pricing models, one defended margin, one new function — modelled across FY26–FY28 for the India market.
          </p>

          <div className="mt-10 flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: '320ms' }}>
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary-glow font-semibold h-12 px-7 rounded-xl shadow-[0_0_40px_hsl(48_100%_55%/0.35)]" asChild>
              <a href="#models">
                See the three models
                <Sparkles className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-7 rounded-xl border-border/80 bg-secondary/30 hover:bg-secondary" asChild>
              <a href="#projections">3-year P&L impact</a>
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-up" style={{ animationDelay: '420ms' }}>
            {[
              { v: "100x", l: "Productivity uplift on AI-led India engagements" },
              { v: "−68%", l: "Billable hours on legacy rate-card work by FY28" },
              { v: "+14pp", l: "Gross margin defended through value-share" },
              { v: "2,000", l: "Stores live on EY-operated AI fleet (Project NorthStar)" },
            ].map((s) => (
              <div key={s.v} className="surface-card p-5">
                <div className="font-display text-3xl md:text-4xl font-bold text-gradient-primary">{s.v}</div>
                <div className="mt-2 text-xs text-muted-foreground leading-snug">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a href="#problem" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors">
        <ArrowDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
};
