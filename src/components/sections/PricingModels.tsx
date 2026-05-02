import { Target, Repeat, Handshake, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PersonaCard, type Persona } from "@/components/PersonaCard";

const models = [
  {
    code: "M01",
    icon: Target,
    name: "Outcome Bonds",
    tagline: "We get paid when the number moves.",
    summary:
      "Fixed base fee + tiered bonus tied to a single, audited client KPI (cash released, cost taken out, fraud avoided, headcount avoided). EY India underwrites the outcome; AI does the work.",
    mechanics: [
      "Base covers 60% of cost-to-serve",
      "Outcome multiplier up to 4.0x on verified KPI delivery",
      "Joint baseline & measurement contract signed at SOW",
      "Independently verified by EY India Consulting's measurement cell",
    ],
    bestFor: "M&A synergies · Working capital · Cost transformation · Fraud & risk",
    economics: { gm: "62%", price: "Variable · 2-12x effort", cycle: "9 mo" },
    accent: "from-primary to-primary-glow",
    lead: {
      name: "Aarti Subramanian",
      role: "Lead Outcome Underwriter · Mumbai",
      initials: "AS",
      seed: "Aarti-Subramanian-EY",
    } satisfies Persona,
  },
  {
    code: "M02",
    icon: Repeat,
    name: "Always-On Subscriptions",
    tagline: "Audit-grade intelligence, on tap.",
    summary:
      "Per-entity, per-month subscription to an EY-operated AI workflow (continuous controls monitoring, finance close acceleration, supply-chain risk, customer ops intelligence). Humans only on exception. Renewals, not engagements.",
    mechanics: [
      "₹6L–₹95L / entity / month tiered by complexity",
      "SLA-backed: 99.5% workflow uptime, named partner escalation",
      "Net revenue retention target: 118%",
      "Replaces 70% of recurring advisory hours in India BFSI, GCC and manufacturing accounts",
    ],
    bestFor: "Finance ops · Risk & controls · Supply chain · Customer ops",
    economics: { gm: "71%", price: "Recurring ARR", cycle: "Monthly" },
    accent: "from-accent to-primary",
    lead: {
      name: "Rohan Mehta",
      role: "Subscription Product Head · Bengaluru",
      initials: "RM",
      seed: "Rohan-Mehta-EY",
    } satisfies Persona,
  },
  {
    code: "M03",
    icon: Handshake,
    name: "Value-Share Equity",
    tagline: "We build it with you, we own a slice.",
    summary:
      "For high-stakes Indian transformations EY India co-invests delivery cost in exchange for revenue share, equity warrants, or carried interest. Aligns EY to enterprise value, not invoice value.",
    mechanics: [
      "EY India funds 40-70% of transformation cost",
      "Returns via 3-7yr revenue share OR 0.5-3% equity warrant",
      "Governed by new EY India Capital Partners vehicle",
      "Capped portfolio: max 8% of India Consulting revenue at risk",
    ],
    bestFor: "PE-backed transformations · Carve-outs · GenAI build-outs · Pre-IPO India",
    economics: { gm: "40% → 180%", price: "Equity / rev-share", cycle: "3-7 yr" },
    accent: "from-success to-accent",
    lead: {
      name: "Priya Krishnan",
      role: "MD, EY India Capital Partners",
      initials: "PK",
      seed: "Priya-Krishnan-EY",
    } satisfies Persona,
  },
];

export const PricingModels = () => {
  return (
    <section id="models" className="relative py-28 md:py-36 border-t border-border/60">
      <div className="absolute inset-0 bg-grid opacity-20 [mask-image:linear-gradient(180deg,transparent,black_20%,black_80%,transparent)]" />
      <div className="container relative">
        <div className="max-w-3xl">
          <div className="chip mb-6">02 · The Three New Models</div>
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight">
            Three margin engines.
            <br />
            <span className="text-gradient-primary">One unified architecture.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            EY India Consulting launches all three in FY26 under a single governance layer. Every engagement gets routed to the model that protects margin best — and Indian clients pick from a menu they already understand.
          </p>
        </div>

        <div className="mt-16 grid lg:grid-cols-3 gap-6">
          {models.map((m, i) => (
            <article
              key={m.code}
              className="surface-elevated p-8 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-500"
            >
              <div className={`absolute -top-24 -right-24 w-64 h-64 rounded-full bg-gradient-to-br ${m.accent} opacity-[0.08] blur-3xl group-hover:opacity-20 transition-opacity duration-700`} />

              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs text-muted-foreground tracking-widest">{m.code}</span>
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${m.accent} flex items-center justify-center shadow-lg`}>
                    <m.icon className="h-5 w-5 text-primary-foreground" />
                  </div>
                </div>

                <h3 className="font-display text-2xl font-bold mb-2">{m.name}</h3>
                <p className="text-sm text-primary font-medium mb-5">{m.tagline}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">{m.summary}</p>

                <div className="space-y-2.5 mb-6">
                  {m.mechanics.map((mech) => (
                    <div key={mech} className="flex items-start gap-2.5 text-sm">
                      <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      <span className="text-foreground/85">{mech}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-2 pt-5 border-t border-border/60 mb-5">
                  <Stat label="Gross margin" value={m.economics.gm} />
                  <Stat label="Pricing logic" value={m.economics.price} />
                  <Stat label="Deal cycle" value={m.economics.cycle} />
                </div>

                <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Best for</div>
                <div className="text-sm text-foreground/90 mt-1">{m.bestFor}</div>

                <div className="mt-6 pt-5 border-t border-border/60">
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-3">
                    Model lead
                  </div>
                  <PersonaCard persona={m.lead} />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button variant="outline" size="lg" className="rounded-xl border-border/80 bg-secondary/30 hover:bg-secondary" asChild>
            <a href="#defense">How we defend the margin <ArrowRight className="ml-2 h-4 w-4" /></a>
          </Button>
        </div>
      </div>
    </section>
  );
};

const Stat = ({ label, value }: { label: string; value: string }) => (
  <div>
    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
    <div className="text-sm font-semibold text-foreground mt-0.5 leading-tight">{value}</div>
  </div>
);
