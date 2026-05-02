import { useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from "recharts";
import { TrendingUp, TrendingDown, Percent } from "lucide-react";

// India Consulting revenue mix in ₹ '000 Cr (illustrative)
const data = [
  { year: "FY25", legacy: 7.85, outcome: 0.0, subscription: 0.0, valueShare: 0.0, margin: 8.1 },
  { year: "FY26", legacy: 6.05, outcome: 0.68, subscription: 0.18, valueShare: 0.10, margin: 8.4 },
  { year: "FY27", legacy: 4.20, outcome: 1.55, subscription: 0.89, valueShare: 0.38, margin: 11.2 },
  { year: "FY28", legacy: 2.50, outcome: 2.24, subscription: 1.95, valueShare: 0.98, margin: 14.6 },
];

const tabs = [
  { id: "revenue", label: "Revenue mix" },
  { id: "margin", label: "Margin %" },
  { id: "headcount", label: "Headcount shape" },
] as const;

const headcountData = [
  { year: "FY25", delivery: 4.90, productAi: 0.08, commercial: 0.01 },
  { year: "FY26", delivery: 4.65, productAi: 0.24, commercial: 0.04 },
  { year: "FY27", delivery: 4.20, productAi: 0.56, commercial: 0.06 },
  { year: "FY28", delivery: 3.75, productAi: 0.92, commercial: 0.08 },
];

export const Projections = () => {
  const [tab, setTab] = useState<typeof tabs[number]["id"]>("revenue");

  return (
    <section id="projections" className="relative py-28 md:py-36 border-t border-border/60 bg-gradient-to-b from-background to-secondary/20">
      <div className="container">
        <div className="max-w-3xl">
          <div className="chip mb-6">05 · The 3-Year P&L</div>
          <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight">
            What it does to the
            <br />
            <span className="text-gradient-primary">number.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Projected impact on EY India Consulting across FY26–FY28. Legacy rate-card revenue declines by design — replaced by recurring, outcome-linked, and value-share streams that grow practice gross margin from 8.1% to 14.6%.
          </p>
        </div>

        <div className="mt-12 surface-elevated p-6 md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex gap-1 p-1 rounded-xl bg-secondary/60 border border-border/60">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                    tab === t.id ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="text-xs text-muted-foreground font-mono">Source: EY India Strategy model · Apr 2026 · Illustrative</div>
          </div>

          <div className="h-[420px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              {tab === "revenue" ? (
                <AreaChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gLegacy" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(0 75% 58%)" stopOpacity={0.7} />
                      <stop offset="100%" stopColor="hsl(0 75% 58%)" stopOpacity={0.05} />
                    </linearGradient>
                    <linearGradient id="gOutcome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(48 100% 55%)" stopOpacity={0.85} />
                      <stop offset="100%" stopColor="hsl(48 100% 55%)" stopOpacity={0.05} />
                    </linearGradient>
                    <linearGradient id="gSub" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(195 100% 55%)" stopOpacity={0.85} />
                      <stop offset="100%" stopColor="hsl(195 100% 55%)" stopOpacity={0.05} />
                    </linearGradient>
                    <linearGradient id="gVS" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(152 70% 45%)" stopOpacity={0.85} />
                      <stop offset="100%" stopColor="hsl(152 70% 45%)" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(v) => `₹${v}k Cr`} />
                  <Tooltip content={<CustomTooltip suffix="k Cr" prefix="₹" />} />
                  <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
                  <Area type="monotone" dataKey="legacy" name="Legacy rate-card" stackId="1" stroke="hsl(0 75% 58%)" fill="url(#gLegacy)" strokeWidth={2} />
                  <Area type="monotone" dataKey="outcome" name="Outcome bonds" stackId="1" stroke="hsl(48 100% 55%)" fill="url(#gOutcome)" strokeWidth={2} />
                  <Area type="monotone" dataKey="subscription" name="Subscriptions" stackId="1" stroke="hsl(195 100% 55%)" fill="url(#gSub)" strokeWidth={2} />
                  <Area type="monotone" dataKey="valueShare" name="Value-share" stackId="1" stroke="hsl(152 70% 45%)" fill="url(#gVS)" strokeWidth={2} />
                </AreaChart>
              ) : tab === "margin" ? (
                <AreaChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gMargin" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(48 100% 55%)" stopOpacity={0.6} />
                      <stop offset="100%" stopColor="hsl(48 100% 55%)" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(v) => `${v}%`} domain={[6, 16]} />
                  <Tooltip content={<CustomTooltip suffix="%" />} />
                  <Area type="monotone" dataKey="margin" name="Firm gross margin" stroke="hsl(48 100% 55%)" fill="url(#gMargin)" strokeWidth={3} />
                </AreaChart>
              ) : (
                <AreaChart data={headcountData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gDel" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(220 10% 65%)" stopOpacity={0.6} />
                      <stop offset="100%" stopColor="hsl(220 10% 65%)" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="gAi" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(195 100% 55%)" stopOpacity={0.7} />
                      <stop offset="100%" stopColor="hsl(195 100% 55%)" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="gCom" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(48 100% 55%)" stopOpacity={0.8} />
                      <stop offset="100%" stopColor="hsl(48 100% 55%)" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                  <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(v) => `${v}k`} />
                  <Tooltip content={<CustomTooltip suffix="k FTE" />} />
                  <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
                  <Area type="monotone" dataKey="delivery" name="Delivery (legacy)" stackId="1" stroke="hsl(220 10% 65%)" fill="url(#gDel)" strokeWidth={2} />
                  <Area type="monotone" dataKey="productAi" name="Product & AI engineering" stackId="1" stroke="hsl(195 100% 55%)" fill="url(#gAi)" strokeWidth={2} />
                  <Area type="monotone" dataKey="commercial" name="Commercial Architecture" stackId="1" stroke="hsl(48 100% 55%)" fill="url(#gCom)" strokeWidth={2} />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-3 gap-4">
          <KpiCard
            icon={TrendingDown}
            tone="danger"
            label="Legacy rate-card revenue"
            value="−68%"
            sub="₹7,850 Cr → ₹2,500 Cr by FY28. Planned compression — protected by transition incentives for India partners."
          />
          <KpiCard
            icon={TrendingUp}
            tone="primary"
            label="New-model ARR + outcome book"
            value="₹5,170 Cr"
            sub="From near-zero today to ~₹5,170 Cr by FY28. Subscription line alone reaches ₹1,950 Cr at 71% GM."
          />
          <KpiCard
            icon={Percent}
            tone="success"
            label="India Consulting gross margin"
            value="+650 bps"
            sub="8.1% → 14.6%. Single biggest driver: capitalised AI IP resold via subscription tier across India BFSI and GCC accounts."
          />
        </div>
      </div>
    </section>
  );
};

const CustomTooltip = ({ active, payload, label, prefix = "", suffix = "" }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="surface-elevated p-4 text-xs">
      <div className="font-display font-semibold text-foreground mb-2">{label}</div>
      <div className="space-y-1">
        {payload.map((p: any) => (
          <div key={p.dataKey} className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-sm" style={{ background: p.color }} />
              <span className="text-muted-foreground">{p.name}</span>
            </div>
            <span className="font-mono font-semibold text-foreground">
              {prefix}
              {p.value}
              {suffix}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const KpiCard = ({ icon: Icon, tone, label, value, sub }: any) => {
  const toneClass =
    tone === "danger"
      ? "text-destructive border-destructive/30 bg-destructive/10"
      : tone === "success"
      ? "text-success border-success/30 bg-success/10"
      : "text-primary border-primary/30 bg-primary/10";
  return (
    <div className="surface-card p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-9 h-9 rounded-lg border flex items-center justify-center ${toneClass}`}>
          <Icon className="h-4 w-4" />
        </div>
        <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
      </div>
      <div className="font-display text-4xl font-bold text-foreground mb-2">{value}</div>
      <p className="text-sm text-muted-foreground leading-relaxed">{sub}</p>
    </div>
  );
};
