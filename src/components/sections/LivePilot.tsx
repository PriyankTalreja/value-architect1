import {
  Store,
  Bot,
  TrendingUp,
  LineChart as LineChartIcon,
  Scale,
  CheckCircle2,
  XCircle,
  ArrowUpRight,
  Sparkles,
  AlertTriangle,
  Building2,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from "recharts";
import { PersonaCard, type Persona } from "@/components/PersonaCard";

// ---------- Personas ----------

const eyPartner: Persona = {
  name: "Nikhil Ranganathan",
  role: "Partner · EY India · NorthStar Engagement Sponsor",
  initials: "NR",
  seed: "Nikhil-Ranganathan-EY-Partner",
};

const clientCFO: Persona = {
  name: "Shalini Desai",
  role: "Group CFO · NorthStar Retail",
  initials: "SD",
  seed: "Shalini-Desai-CFO-NorthStar",
};

const legacyPartner: Persona = {
  name: "Anand Krishnamurthy",
  role: "Legacy Engagement Partner (counterfactual)",
  initials: "AK",
  seed: "Anand-Krishnamurthy-Legacy",
};

// Reuse the 3 model leads from PricingModels — same faces, same seeds —
// so the visual link between models and plays is unmistakable.
const subscriptionLead: Persona = {
  name: "Rohan Mehta",
  role: "Subscription Product Head · Bengaluru",
  initials: "RM",
  seed: "Rohan-Mehta-EY",
};

const valueShareLead: Persona = {
  name: "Priya Krishnan",
  role: "MD · EY India Capital Partners",
  initials: "PK",
  seed: "Priya-Krishnan-EY",
};

const outcomeLead: Persona = {
  name: "Aarti Subramanian",
  role: "Lead Outcome Underwriter · Mumbai",
  initials: "AS",
  seed: "Aarti-Subramanian-EY",
};

// ---------- Act 3 plays ----------

const plays = [
  {
    code: "PLAY A",
    play: "Store Manager Decision Agent",
    model: "M02 · Subscription",
    icon: Bot,
    accent: "from-accent to-primary",
    what:
      "AI agent deployed to every one of the 2,000 store captains. The 80 daily commercial decisions a captain makes today (assortment, markdowns, staffing, local promos, replenishment) collapse to just 6 human-in-the-loop calls — the rest run autonomously, fed by central pricing, supply and demand levers. EY operates the agent; NorthStar consumes it as a service.",
    economics: [
      { k: "Decisions / captain / day", v: "80 → 6 (autonomous rest)" },
      { k: "Unit price", v: "₹15,000 / store / month" },
      { k: "Footprint", v: "2,000 stores · 100% coverage by Q3" },
      { k: "Annual run-rate", v: "₹36 Cr ARR" },
      { k: "Gross margin", v: "71%" },
      { k: "Term", v: "5-yr subscription · auto-renew" },
    ],
    lead: subscriptionLead,
  },
  {
    code: "PLAY B",
    play: "Store Revenue Accelerator",
    model: "M03 · Value-Share",
    icon: TrendingUp,
    accent: "from-success to-accent",
    what:
      "Five commercial AI levers co-designed with the CXO team — dynamic pricing, cross-sell engine, footfall-to-conversion, basket optimisation, local-event demand sensing. Piloted in 3 lighthouse stores, then 2 agents (revenue + cost) deployed to every store. Baseline locked at 5% CAGR; EY paid only on the incremental rupee above it.",
    economics: [
      { k: "Levers co-designed with CXO", v: "5 (3 revenue · 2 cost)" },
      { k: "Pilot", v: "3 lighthouse stores · 90 days" },
      { k: "Roll-out", v: "2 agents / store × 2,000" },
      { k: "Baseline", v: "₹20,000 Cr · 5% CAGR locked" },
      { k: "EY share", v: "9% of incremental revenue" },
      { k: "Audit", v: "Independent firm · quarterly true-up" },
      { k: "24-mo fee envelope", v: "₹165 Cr (modelled at 8% CAGR)" },
    ],
    lead: valueShareLead,
  },
  {
    code: "PLAY C",
    play: 'Valuation Repositioning — "AGI-Enabled Retail Platform"',
    model: "M01 · Outcome (market-cap linked)",
    icon: Sparkles,
    accent: "from-primary to-primary-glow",
    what:
      "EY rebuilds the equity narrative — investor deck, analyst day, AGI-platform proof points, governance disclosures — to re-rate NorthStar from legacy retail (~12× P/E) toward an AI-platform multiple. As the market leader, NorthStar has the most to gain on valuation if it can prove the turnaround. Fee tied to 12-month audited market-cap delta.",
    economics: [
      { k: "Baseline market cap", v: "₹26,400 Cr · day-zero floor" },
      { k: "Window", v: "12 months from analyst day" },
      { k: "EY share", v: "2.5% of uplift above floor" },
      { k: "Modelled re-rate", v: "₹26.4k Cr → ₹38k Cr (~14× → 18×)" },
      { k: "12-mo outcome tranche", v: "₹290 Cr (modelled)" },
      { k: "Underwriter", v: "EY Outcome Bond · base + multiplier" },
    ],
    lead: outcomeLead,
  },
];

// ---------- Act 4 comparison ----------

const comparison: { dim: string; old: string; nu: string; tone?: "win" | "neutral" }[] = [
  { dim: "Shape of work", old: "Analyse → Design → Strategy → Pilot → Implement", nu: "Three live agentic plays running in parallel", tone: "win" },
  { dim: "Fee structure", old: "Fixed fee + small success kicker", nu: "Subscription + value-share + market-cap outcome", tone: "win" },
  { dim: "EY headcount", old: "60-80 consultants on-site", nu: "12 EY operators + AI fleet", tone: "win" },
  { dim: "Engagement length", old: "24 months · one-shot", nu: "36+ months · continuous renewals" },
  { dim: "Total EY fees (24-mo)", old: "₹25 Cr", nu: "₹491 Cr (36 sub + 165 VS + 290 outcome)", tone: "win" },
  { dim: "Growth committed", old: "Best-effort, not underwritten", nu: "5% → 8% CAGR · contractually locked", tone: "win" },
  { dim: "Client risk profile", old: "100% on client", nu: "Shared · EY underwrites outcome", tone: "win" },
  { dim: "Equity-story upside", old: "Not captured", nu: "Captured via M01 outcome bond", tone: "win" },
];

// Stacked bar data for the fee chart (₹ Cr, 24-month engagement)
const feeData = [
  {
    name: "Traditional",
    Subscription: 0,
    "Value-Share": 0,
    Outcome: 0,
    "Fixed + success fee": 25,
  },
  {
    name: "New Commercial",
    Subscription: 36,
    "Value-Share": 165,
    Outcome: 290,
    "Fixed + success fee": 0,
  },
];

// ---------- Act 5 milestones ----------

const milestones = [
  { tag: "Q1", title: "3-store lighthouse pilot live", body: "5 commercial AI levers co-designed with NorthStar CXOs. Piloted in 3 stores: +11% revenue, -6% shrink in 90 days. Subscription contract signed.", state: "done" as const },
  { tag: "Q2", title: "Decision Agent rolled to wave 1", body: "200 stores onboarded. Captains using the agent for daily ops; 80 decisions collapsed to 6 human-in-the-loop calls. SLA & uptime contracts active.", state: "done" as const },
  { tag: "Q3", title: "Value-share baseline locked", body: "₹20,000 Cr revenue / 5% CAGR / 14.2% EBITDA hard-coded. Independent audit firm engaged for quarterly true-up. First value-share invoice raised.", state: "done" as const },
  { tag: "Y1", title: "All 2,000 stores live", body: "Decision Agent + 2 commercial agents per store deployed chain-wide. ARR at ₹36 Cr. Captain decision quality up 28% vs. baseline.", state: "done" as const },
  { tag: "Y1+", title: "8% CAGR achieved · analyst day", body: "Revenue trajectory crosses ₹21,600 Cr run-rate. Analyst day frames NorthStar as an AGI-enabled retail platform. Market cap baseline locked at ₹26,400 Cr.", state: "active" as const },
  { tag: "Y2", title: "Outcome tranche unlocks (T+12 mo)", body: "Market cap re-rates from ₹26,400 Cr to ~₹38,000 Cr (14× → 18× P/E). 2.5% of ₹11,600 Cr uplift = ₹290 Cr. Independent equity-research opinion attached.", state: "todo" as const },
  { tag: "Y3", title: "Renewal at equity tier", body: "Client converts to equity-linked extension. EY India Capital Partners takes a 0.4% warrant in NorthStar, vesting against next-cycle EBITDA + market-cap targets.", state: "todo" as const },
];

// ============================================================================
//  Component
// ============================================================================

export const LivePilot = () => {
  return (
    <section id="pilot" className="relative py-28 md:py-36 border-t border-border/60">
      <div className="container">
        {/* ────────── Section header ────────── */}
        <div className="max-w-3xl mb-16">
          <div className="chip mb-6">06 · The Live Pilot · Project NorthStar</div>
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight">
            One client.
            <br />
            <span className="text-gradient-primary">Three pricing models. One story.</span>
          </h2>
          <p className="text-muted-foreground mt-6 text-lg leading-relaxed">
            Project NorthStar is the canonical example of the new commercial architecture in motion —
            a ₹20,000 Cr Indian retailer with 2,000 stores and 2,000 store captains, stuck at 5% growth
            and trying to break out to 8%. Every play below is priced under one of the three new
            models. Read top-to-bottom: it's a five-act story.
          </p>
        </div>

        {/* ────────── ACT 1 — Client & problem ────────── */}
        <Act
          number="Act 1"
          kicker="The client & the problem"
          title="NorthStar Retail · ₹20,000 Cr · stuck at 5% growth"
        >
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="surface-elevated p-7 lg:col-span-1">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center">
                  <Store className="h-5 w-5 text-primary" />
                </div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">
                  Listed · India Retail · Market leader
                </div>
              </div>
              <h3 className="font-display text-2xl font-bold mb-4">"NorthStar"</h3>
              <div className="space-y-2.5">
                <Row label="Footprint" value="2,000 physical stores" />
                <Row label="People at the edge" value="2,000 store captains" />
                <Row label="Revenue base (FY25)" value="₹20,000 Cr" />
                <Row label="Growth today" value="5% CAGR · 7 quarters flat" />
                <Row label="EBITDA" value="14.2%" />
                <Row label="Market cap" value="₹26,400 Cr (~14× P/E)" />
                <Row label="Position" value="Category leader · most to gain on re-rate" highlight />
              </div>
            </div>

            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4 content-start">
              <PainPoint
                title="Captains decide blind"
                body="Each store captain takes 80 commercial decisions a day — assortment, markdowns, staffing, local promos, replenishment — on instinct + Excel. ₹4-12 L of margin moves daily, with no AI in the loop."
              />
              <PainPoint
                title="Same-store growth flat"
                body="Same-store growth has averaged 1.8% across the last 7 quarters. Footfall is stable; conversion and basket size are not improving."
              />
              <PainPoint
                title="Equity story is broken"
                body="The Street prices NorthStar as legacy retail (~14× P/E). As the category leader, it stands to gain the most on valuation if it can credibly prove a turnaround — but the Street needs proof, not narrative."
              />
              <PainPoint
                title="Client ask"
                body="Lift growth from 5% → 8% CAGR to unlock true market-leading valuation. Modernise the operating model. And re-rate the equity story to an AI-platform multiple — without proportionally scaling EY headcount."
                accent
              />
            </div>
          </div>
        </Act>

        {/* ────────── ACT 2 — Normal EY solution ────────── */}
        <Act
          number="Act 2"
          kicker="What the old EY would have sold"
          title="The anti-pattern · ₹25 Cr of effort over 24 months, with the risk on the client"
          tone="muted"
        >
          <div className="surface-card p-7 md:p-9 border-dashed">
            <div className="flex items-start gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-destructive/10 border border-destructive/30 flex items-center justify-center shrink-0">
                <AlertTriangle className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-widest text-destructive font-semibold mb-1">
                  Effort-priced · Risk on client
                </div>
                <h3 className="font-display text-xl font-bold">
                  Linear consulting motion · 5 phases · 24 months
                </h3>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-x-10 gap-y-3 mb-7">
              <LegacyLine label="Phase 1 · Analyse" value="Diagnostic of growth drag · 8 weeks" />
              <LegacyLine label="Phase 2 · Design" value="Target operating model · 10 weeks" />
              <LegacyLine label="Phase 3 · Strategy for growth" value="Channel + assortment + pricing strategy · 12 weeks" />
              <LegacyLine label="Phase 4 · Pilot" value="3-store pilot · 16 weeks" />
              <LegacyLine label="Phase 5 · Implementation" value="Chain-wide rollout · 60+ weeks" />
              <LegacyLine label="Commercial model" value="Fixed fee + small success kicker" />
              <LegacyLine label="EY headcount" value="60-80 consultants on-site for 24 months" />
              <LegacyLine label="Outcome posture" value='"Uplift expected, not underwritten"' />
              <LegacyLine label="Total fees (24 mo)" value="~₹25 Cr" strikethrough />
              <LegacyLine label="Growth committed" value="None — best-effort only" strikethrough />
            </div>

            <div className="flex items-center justify-between flex-wrap gap-4 pt-5 border-t border-border/60">
              <PersonaCard persona={legacyPartner} />
              <div className="text-xs text-muted-foreground italic max-w-md">
                "We mobilise next month, run the diagnostic, then steer." — Statement of Work, January 2025.
                The work would be done. The needle would not move. EY would still get paid.
              </div>
            </div>
          </div>
        </Act>

        {/* ────────── ACT 3 — Proposed EY solution (3 plays) ────────── */}
        <Act
          number="Act 3"
          kicker="What EY proposed instead"
          title="Three plays. Three pricing models. One client."
        >
          <div className="grid lg:grid-cols-3 gap-6">
            {plays.map((p) => (
              <article
                key={p.code}
                className="surface-elevated p-7 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-500"
              >
                <div
                  className={`absolute -top-24 -right-24 w-56 h-56 rounded-full bg-gradient-to-br ${p.accent} opacity-[0.08] blur-3xl group-hover:opacity-20 transition-opacity duration-700`}
                />
                <div className="relative">
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-[10px] text-muted-foreground tracking-widest">
                      {p.code}
                    </span>
                    <div
                      className={`w-10 h-10 rounded-xl bg-gradient-to-br ${p.accent} flex items-center justify-center shadow-lg`}
                    >
                      <p.icon className="h-5 w-5 text-primary-foreground" />
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-bold mb-1.5 leading-snug">
                    {p.play}
                  </h3>
                  <p className="text-xs text-primary font-semibold uppercase tracking-widest mb-4">
                    {p.model}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                    {p.what}
                  </p>

                  <div className="space-y-2 mb-6 pt-4 border-t border-border/60">
                    {p.economics.map((e) => (
                      <div key={e.k} className="flex items-start justify-between gap-3 text-xs">
                        <span className="text-muted-foreground uppercase tracking-wider text-[10px] pt-0.5">
                          {e.k}
                        </span>
                        <span className="text-foreground font-semibold text-right">{e.v}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-5 border-t border-border/60">
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-3">
                      Play lead
                    </div>
                    <PersonaCard persona={p.lead} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Act>

        {/* ────────── ACT 4 — Traditional vs New ────────── */}
        <Act
          number="Act 4"
          kicker="The money shot"
          title="Same client, same problem. Two commercial worlds."
        >
          <div className="grid lg:grid-cols-5 gap-6">
            {/* Comparison table */}
            <div className="lg:col-span-3 surface-elevated p-6 md:p-8">
              <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-5 flex items-center gap-2">
                <Scale className="h-4 w-4 text-primary" /> Engagement-level comparison
              </h4>
              <div className="divide-y divide-border/60">
                <div className="grid grid-cols-3 gap-4 pb-3 text-[10px] uppercase tracking-widest text-muted-foreground">
                  <div>Dimension</div>
                  <div className="flex items-center gap-1.5">
                    <XCircle className="h-3 w-3 text-destructive" /> Traditional T&M
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3 w-3 text-success" /> New Commercial
                  </div>
                </div>
                {comparison.map((c) => (
                  <div key={c.dim} className="grid grid-cols-3 gap-4 py-3 text-sm">
                    <div className="text-muted-foreground">{c.dim}</div>
                    <div className="text-foreground/70 line-through decoration-destructive/40 decoration-1">
                      {c.old}
                    </div>
                    <div
                      className={
                        c.tone === "win"
                          ? "text-foreground font-semibold"
                          : "text-foreground"
                      }
                    >
                      {c.nu}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Fee composition chart */}
            <div className="lg:col-span-2 surface-elevated p-6 md:p-8 flex flex-col">
              <h4 className="font-display text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-2 flex items-center gap-2">
                <LineChartIcon className="h-4 w-4 text-primary" /> EY fee composition · 24 months
              </h4>
              <p className="text-xs text-muted-foreground mb-5">
                Same client, same 24-month window. ~20× the fee envelope, with risk and upside shared.
              </p>

              <div className="flex-1 min-h-[260px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={feeData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                    <defs>
                      <linearGradient id="gTM" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="hsl(0 75% 58%)" stopOpacity={0.85} />
                        <stop offset="100%" stopColor="hsl(0 75% 58%)" stopOpacity={0.45} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={11} />
                    <YAxis
                      stroke="hsl(var(--muted-foreground))"
                      fontSize={11}
                      tickFormatter={(v) => `₹${v}Cr`}
                    />
                    <Tooltip
                      cursor={{ fill: "hsl(var(--secondary) / 0.4)" }}
                      content={<FeeTooltip />}
                    />
                    <Bar dataKey="Fixed + success fee" stackId="a" fill="url(#gTM)" radius={[0, 0, 0, 0]} />
                    <Bar dataKey="Subscription" stackId="a" fill="hsl(195 100% 55%)" />
                    <Bar dataKey="Value-Share" stackId="a" fill="hsl(152 70% 45%)" />
                    <Bar dataKey="Outcome" stackId="a" radius={[8, 8, 0, 0]}>
                      {feeData.map((_, i) => (
                        <Cell key={i} fill="hsl(48 100% 55%)" />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-5 pt-5 border-t border-border/60 grid grid-cols-2 gap-4">
                <FeeStat label="Traditional (24 mo)" value="₹25 Cr" tone="muted" />
                <FeeStat label="New Commercial (24 mo)" value="₹491 Cr" tone="primary" />
              </div>
            </div>
          </div>

          {/* Headline strip */}
          <div className="mt-6 surface-elevated p-6 md:p-7 bg-gradient-to-br from-primary/10 via-transparent to-success/10 border-primary/20">
            <div className="grid md:grid-cols-3 gap-6 md:gap-10">
              <BigStat value="~20×" label="Fee envelope" sub="₹25 Cr → ₹491 Cr on the same client, same 24 months" />
              <BigStat value="5% → 8%" label="Growth contractually unlocked" sub="Locked in the value-share baseline · audited quarterly" />
              <BigStat
                value="₹290 Cr"
                label="Outcome tranche"
                sub="2.5% of the modelled ₹11,600 Cr market-cap re-rate · invisible under the legacy model"
              />
            </div>
          </div>
        </Act>

        {/* ────────── ACT 5 — Live milestones ────────── */}
        <Act
          number="Act 5"
          kicker="Live · in production"
          title="What's already happened — and what unlocks next"
        >
          <div className="surface-elevated overflow-hidden">
            <div className="flex items-center justify-between p-6 md:p-7 border-b border-border/60">
              <div className="flex items-center gap-2 text-xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
                </span>
                <span className="text-success font-semibold uppercase tracking-widest">
                  Live · Year 2 in motion
                </span>
              </div>
              <a
                href="#"
                className="inline-flex items-center gap-1.5 text-xs text-primary font-medium hover:gap-2 transition-all"
              >
                Full pilot teardown <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid lg:grid-cols-3 gap-0">
              <div className="lg:col-span-2 p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-border/60">
                <div className="space-y-5">
                  {milestones.map((m) => (
                    <Milestone key={m.tag} {...m} />
                  ))}
                </div>
              </div>

              <div className="lg:col-span-1 p-6 md:p-8 bg-gradient-to-br from-primary/10 via-transparent to-accent/10">
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-4">
                  Joint engagement leadership
                </div>
                <PersonaCard
                  variant="pair"
                  personas={[eyPartner, clientCFO]}
                  caption="Weekly margin & telemetry review. EY paid quarterly across three pricing models, audited by an independent firm."
                />

                <div className="mt-7 pt-6 border-t border-border/60 space-y-3">
                  <Row label="Pricing models in play" value="M01 + M02 + M03" />
                  <Row label="Total contract value" value="₹491 Cr (24-mo modelled)" highlight />
                  <Row label="EY headcount" value="12 operators + AI fleet" />
                  <Row label="Renewal trigger" value="Y3 · equity warrant" />
                </div>
              </div>
            </div>
          </div>
        </Act>
      </div>
    </section>
  );
};

// ============================================================================
//  Helpers
// ============================================================================

const Act = ({
  number,
  kicker,
  title,
  tone = "primary",
  children,
}: {
  number: string;
  kicker: string;
  title: string;
  tone?: "primary" | "muted";
  children: React.ReactNode;
}) => (
  <div className="mt-16 first:mt-0 md:mt-20">
    <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 mb-7">
      <div className="lg:col-span-3">
        <div
          className={`text-[10px] font-mono uppercase tracking-[0.25em] mb-2 ${
            tone === "muted" ? "text-muted-foreground/70" : "text-primary"
          }`}
        >
          {number}
        </div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground">{kicker}</div>
      </div>
      <div className="lg:col-span-9">
        <h3
          className={`font-display text-2xl md:text-3xl font-bold tracking-tight leading-tight ${
            tone === "muted" ? "text-muted-foreground" : "text-foreground"
          }`}
        >
          {title}
        </h3>
      </div>
    </div>
    <div className="lg:pl-[calc(25%+2.5rem)]">{children}</div>
  </div>
);

const Row = ({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) => (
  <div className="flex items-center justify-between gap-3 py-1.5 border-b border-border/40 last:border-0">
    <span className="text-[10.5px] text-muted-foreground uppercase tracking-wider">{label}</span>
    <span
      className={`text-sm font-semibold text-right ${
        highlight ? "text-primary" : "text-foreground"
      }`}
    >
      {value}
    </span>
  </div>
);

const PainPoint = ({
  title,
  body,
  accent,
}: {
  title: string;
  body: string;
  accent?: boolean;
}) => (
  <div
    className={`surface-card p-5 ${
      accent ? "border-primary/40 bg-primary/[0.04]" : ""
    }`}
  >
    <div
      className={`text-xs font-semibold uppercase tracking-widest mb-2 ${
        accent ? "text-primary" : "text-foreground"
      }`}
    >
      {title}
    </div>
    <p className="text-sm text-muted-foreground leading-relaxed">{body}</p>
  </div>
);

const LegacyLine = ({
  label,
  value,
  strikethrough,
}: {
  label: string;
  value: string;
  strikethrough?: boolean;
}) => (
  <div className="flex flex-col gap-0.5">
    <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</span>
    <span
      className={`text-sm ${
        strikethrough
          ? "text-muted-foreground line-through decoration-destructive/40"
          : "text-foreground"
      }`}
    >
      {value}
    </span>
  </div>
);

const BigStat = ({
  value,
  label,
  sub,
}: {
  value: string;
  label: string;
  sub: string;
}) => (
  <div>
    <div className="font-display text-4xl md:text-5xl font-bold text-gradient-primary leading-none">
      {value}
    </div>
    <div className="mt-2 text-xs uppercase tracking-widest text-foreground font-semibold">
      {label}
    </div>
    <div className="mt-1 text-xs text-muted-foreground leading-relaxed">{sub}</div>
  </div>
);

const FeeStat = ({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "muted" | "primary";
}) => (
  <div>
    <div className="text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
      {label}
    </div>
    <div
      className={`font-display text-xl font-bold ${
        tone === "primary" ? "text-gradient-primary" : "text-muted-foreground"
      }`}
    >
      {value}
    </div>
  </div>
);

const FeeTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  const total = payload.reduce((s: number, p: any) => s + (p.value || 0), 0);
  return (
    <div className="surface-elevated p-3 text-xs min-w-[180px]">
      <div className="font-display font-semibold text-foreground mb-2">{label}</div>
      <div className="space-y-1">
        {payload
          .filter((p: any) => p.value > 0)
          .map((p: any) => (
            <div key={p.dataKey} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-sm" style={{ background: p.color }} />
                <span className="text-muted-foreground">{p.dataKey}</span>
              </div>
              <span className="font-mono font-semibold text-foreground">₹{p.value} Cr</span>
            </div>
          ))}
        <div className="flex items-center justify-between pt-2 mt-1 border-t border-border/60 gap-4">
          <span className="text-muted-foreground uppercase text-[10px] tracking-widest">Total</span>
          <span className="font-mono font-bold text-primary">₹{total} Cr</span>
        </div>
      </div>
    </div>
  );
};

const Milestone = ({
  tag,
  title,
  body,
  state,
}: {
  tag: string;
  title: string;
  body: string;
  state: "done" | "active" | "todo";
}) => (
  <div className="flex gap-4">
    <div className="flex flex-col items-center shrink-0">
      <div
        className={`min-w-[44px] h-8 px-2 rounded-full flex items-center justify-center text-[10px] font-mono font-bold ${
          state === "done"
            ? "bg-success/15 text-success border border-success/40"
            : state === "active"
            ? "bg-primary text-primary-foreground border border-primary animate-pulse-glow"
            : "bg-secondary/60 text-muted-foreground border border-border"
        }`}
      >
        {tag}
      </div>
      <div className="w-px flex-1 bg-border/60 my-1.5" />
    </div>
    <div className="pb-2 min-w-0">
      <h4
        className={`text-sm font-semibold mb-1 ${
          state === "active"
            ? "text-primary"
            : state === "todo"
            ? "text-muted-foreground"
            : "text-foreground"
        }`}
      >
        {title}
      </h4>
      <p className="text-xs text-muted-foreground leading-relaxed">{body}</p>
    </div>
  </div>
);
