import { TrendingDown, AlertTriangle, EyeOff, Scale } from "lucide-react";

const leaks = [
  {
    icon: TrendingDown,
    title: "The hour-rate trap",
    body: "When AI compresses 200 hours into 2, revenue collapses 99% on identical scope. India's rate card — already 4-6x lower than global — has zero further headroom to absorb the shock.",
    metric: "−₹680 Cr",
    metricLabel: "FY25 India Consulting revenue at risk",
  },
  {
    icon: Scale,
    title: "SaaS-priced expectations",
    body: "Indian CXOs and GCC heads no longer benchmark EY against the Big 4. They benchmark a finance-close workflow against a ₹3,000/seat/month SaaS license.",
    metric: "−72%",
    metricLabel: "Avg. fee compression on AI-replicable scopes",
  },
  {
    icon: AlertTriangle,
    title: "No outcome infrastructure",
    body: "Engagement systems, partner comp and India-region finance are all wired for time × rate. Outcome, subscription and equity-linked deals have no rails in the India practice.",
    metric: "0",
    metricLabel: "Standardised outcome contracts in India PSA today",
  },
  {
    icon: EyeOff,
    title: "Hidden margin leak",
    body: "India partners absorb AI-driven efficiency as 'realisation slippage'. Nobody sees that EY India Consulting is now delivering ~30% of value entirely for free.",
    metric: "₹1,100 Cr",
    metricLabel: "Estimated invisible give-away in FY25",
  },
];

export const Problem = () => {
  return (
    <section id="problem" className="relative py-28 md:py-36">
      <div className="container">
        <div className="max-w-3xl">
          <div className="chip mb-6">01 · The Diagnosis</div>
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight">
            EY's pricing model was built for <span className="text-destructive">effort</span>.
            <br />
            AI deleted the <span className="text-gradient-primary">effort</span>.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Four structural leaks are bleeding margin in real time. None of them are visible on the rate card.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-5">
          {leaks.map((l, i) => (
            <div key={l.title} className="surface-card p-7 group hover:border-primary/40 transition-colors duration-500" style={{ animationDelay: `${i * 80}ms` }}>
              <div className="flex items-start justify-between gap-6">
                <div className="flex-1">
                  <div className="w-11 h-11 rounded-xl bg-destructive/10 border border-destructive/20 flex items-center justify-center mb-5">
                    <l.icon className="h-5 w-5 text-destructive" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-3">{l.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{l.body}</p>
                </div>
                <div className="text-right shrink-0 border-l border-border/60 pl-6">
                  <div className="font-display text-3xl font-bold text-destructive">{l.metric}</div>
                  <div className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground max-w-[120px]">{l.metricLabel}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
