import { Crown, Network, Workflow, BadgeDollarSign } from "lucide-react";
import { PersonaCard, type Persona } from "@/components/PersonaCard";

const responsibilities = [
  { icon: BadgeDollarSign, title: "Owns India SL pricing P&L", body: "Sets list prices, outcome multipliers, subscription tiers and deal floors across the India SL — AI copilots draft, humans approve." },
  { icon: Workflow, title: "Routes every deal in <60 seconds", body: "AI deal-router classifies India opportunities into outcome / subscription / value-share / legacy and proposes a price band before the partner picks up the phone." },
  { icon: Network, title: "Plugged into DRR & Engagement Economics", body: "Live wiring into the Daily Run Rate and Engagement Economics stack — every booking, burn-rate and margin leak surfaces in the same telemetry layer the partners already trust." },
  { icon: Crown, title: "Reports to the India Region Managing Partner", body: "Peer to the India COO and Service Line Leaders. Margin defense is now a region-board function, not a finance back-office." },
];

const chiefArchitect: Persona = {
  name: "Vikram Iyer",
  role: "Chief Commercial Architect, India",
  initials: "VI",
  seed: "Vikram-Iyer-EY-CAO",
  blurb: "Ex-Strategy Partner · Former CFO Advisor to NIFTY 50 boards",
};

// Lean 10-person squad — every seat amplified by AI copilots, wired into
// the DRR (Daily Run Rate) and Engagement Economics monitoring stack.
const facePool: Record<string, Persona[]> = {
  pricing: [
    { name: "Anjali Rao", role: "Sector pricing", initials: "AR", seed: "Anjali-Rao-Pricing" },
    { name: "Kabir Shah", role: "Sector pricing", initials: "KS", seed: "Kabir-Shah-Pricing" },
  ],
  underwriters: [
    { name: "Sanjay Kapoor", role: "Outcome quant", initials: "SK", seed: "Sanjay-Kapoor-Quant" },
    { name: "Divya Pillai", role: "Outcome quant", initials: "DP", seed: "Divya-Pillai-Quant" },
  ],
  product: [
    { name: "Neha Gupta", role: "Subscription PM", initials: "NG", seed: "Neha-Gupta-PM" },
    { name: "Rahul Joshi", role: "Deal-desk eng.", initials: "RJ", seed: "Rahul-Joshi-DD" },
  ],
  telemetry: [
    { name: "Tanvi Shetty", role: "DRR analyst", initials: "TS", seed: "Tanvi-Shetty-DRR" },
    { name: "Imran Sayed", role: "Engagement econ.", initials: "IS", seed: "Imran-Sayed-EE" },
  ],
};

const team = [
  { role: "Chief Commercial Architect, India", count: "1", note: "Region-board reporting · owns the P&L", faces: [chiefArchitect], extra: 0 },
  { role: "Sector Pricing Leads", count: "2", note: "BFSI + GCC focus · AI-copiloted across all 6 sectors", faces: facePool.pricing, extra: 0 },
  { role: "Engagement Partners", count: "2", note: "Senior client-facing partners · co-own every value-share & outcome bond with delivery", faces: facePool.underwriters, extra: 0 },
  { role: "Engagement Managers", count: "2", note: "Run subscription + bespoke contract motions end-to-end · client-facing", faces: facePool.product, extra: 0 },
  { role: "DRR & Engagement Economics Pod", count: "2", note: "Live wiring into Daily Run Rate + margin telemetry", faces: facePool.telemetry, extra: 0 },
  { role: "Chief of Staff · AI Ops", count: "1", note: "Runs the workflow library + LLM tooling", faces: [], extra: 0 },
];

export const NewFunction = () => {
  return (
    <section id="function" className="relative py-28 md:py-36 border-t border-border/60">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="chip mb-6">04 · The New Function</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
              Introducing the
              <br />
              <span className="text-gradient-primary">India Commercial Architecture Office.</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              A lean <span className="text-foreground font-semibold">10-person, AI-tool-enabled India function</span> reporting directly to the India Region Managing Partner. It owns pricing, productises AI workflows, and plugs straight into the <span className="text-foreground font-semibold">DRR</span> and <span className="text-foreground font-semibold">Engagement Economics</span> monitoring stack — replacing what would otherwise be a 100-seat back-office.
            </p>
            <div className="mt-8 surface-elevated p-6">
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Total investment</div>
              <div className="font-display text-5xl font-bold text-gradient-primary">₹38 Cr</div>
              <div className="mt-2 text-sm text-muted-foreground">FY26 stand-up cost · 10 senior FTEs + AI tooling stack · ~6-month payback at projected FY27 margin uplift</div>
            </div>

            <PersonaCard
              variant="featured"
              persona={chiefArchitect}
              badge="Led by"
              className="mt-4"
            />
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              {responsibilities.map((r) => (
                <div key={r.title} className="surface-card p-6">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                    <r.icon className="h-4 w-4 text-primary" />
                  </div>
                  <h3 className="font-display text-base font-semibold mb-2">{r.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{r.body}</p>
                </div>
              ))}
            </div>

            <div className="surface-elevated p-7 mt-6">
              <h3 className="font-display text-lg font-semibold mb-5 flex items-center gap-2">
                <span className="w-1 h-5 bg-primary rounded-full" /> Org build-out
              </h3>
              <div className="divide-y divide-border/60">
                {team.map((t) => (
                  <div key={t.role} className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium text-foreground">{t.role}</div>
                      <div className="text-xs text-muted-foreground">{t.note}</div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      {t.faces.length > 0 && (
                        <PersonaCard
                          variant="stack"
                          personas={t.faces}
                          extra={t.extra}
                        />
                      )}
                      <div className="font-mono text-lg font-semibold text-primary tabular-nums w-8 text-right">
                        {t.count}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
