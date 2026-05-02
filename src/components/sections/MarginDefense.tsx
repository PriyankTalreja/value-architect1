import { Shield, Lock, Gauge, Layers, Zap, FileSearch } from "lucide-react";

const moves = [
  {
    icon: Lock,
    title: "Decouple price from cost",
    body: "Publish price lists tied to client outcomes and entity counts — never to internal hours. The cost curve drops behind the wall; the price holds.",
  },
  {
    icon: Gauge,
    title: "Margin telemetry, real-time",
    body: "Every engagement instrumented with a live margin & efficiency-leak dashboard. Partners can no longer absorb AI savings silently — the system surfaces them weekly.",
  },
  {
    icon: Layers,
    title: "IP capitalisation",
    body: "AI workflows built on engagements get versioned, owned, and resold. Every delivery feeds the subscription catalogue — one build, n revenue streams.",
  },
  {
    icon: Zap,
    title: "Speed premium",
    body: "Charge a 30-50% urgency multiplier. AI's true value to clients is time-to-answer, not labour saved. Price the calendar, not the timesheet.",
  },
  {
    icon: FileSearch,
    title: "Audit-grade trust moat",
    body: "Bundle every AI output with EY's defensibility signature — methodology, lineage, sign-off. Indian clients pay 2-3x for the same answer when it stands up to a regulator or board.",
  },
  {
    icon: Shield,
    title: "Outcome insurance reserves",
    body: "Build a 4-6% portfolio reserve against outcome-model claw-backs. Treats variable-pricing risk like a balance-sheet item, not a P&L surprise.",
  },
];

export const MarginDefense = () => {
  return (
    <section id="defense" className="relative py-28 md:py-36 border-t border-border/60 bg-gradient-to-b from-background via-secondary/20 to-background">
      <div className="container">
        <div className="max-w-3xl">
          <div className="chip mb-6">03 · The Margin Doctrine</div>
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight">
            Input cost falls.
            <br />
            <span className="text-gradient-primary">Output value holds.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Six structural moves that protect the gap between what AI now costs EY India to deliver and what the answer is worth to the Indian client.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {moves.map((m) => (
            <div key={m.title} className="surface-card p-7 hover:border-primary/30 transition-colors">
              <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5">
                <m.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">{m.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{m.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
