import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

// Scene 3: Per-store revenue lift — animated line chart climbing from 6.2 to 8.1 Cr
export const NSScene3Revenue: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const labelPop = spring({ frame, fps, config: { damping: 22 } });
  const titlePop = spring({ frame: frame - 12, fps, config: { damping: 18, stiffness: 130 } });

  // Chart dimensions
  const W = 1200;
  const H = 420;
  const padding = 60;

  // Quarterly data: legacy plateau then AGI uplift
  const points = [
    6.2, 6.25, 6.18, 6.3, 6.22, 6.4, 6.85, 7.25, 7.55, 7.78, 7.95, 8.1,
  ];
  const minY = 5.8;
  const maxY = 8.5;

  const drawProgress = interpolate(frame, [40, 150], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const visibleCount = Math.max(1, Math.floor(drawProgress * points.length));

  const xFor = (i: number) => padding + (i / (points.length - 1)) * (W - padding * 2);
  const yFor = (v: number) => H - padding - ((v - minY) / (maxY - minY)) * (H - padding * 2);

  // Build path
  let pathD = "";
  let areaD = `M ${xFor(0)} ${H - padding}`;
  for (let i = 0; i < visibleCount; i++) {
    const x = xFor(i);
    const y = yFor(points[i]);
    pathD += i === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`;
    areaD += ` L ${x} ${y}`;
  }
  areaD += ` L ${xFor(visibleCount - 1)} ${H - padding} Z`;

  // Big metric counters
  const revVal = interpolate(drawProgress, [0, 1], [6.2, 8.1]);
  const liftPct = Math.round(((revVal - 6.2) / 6.2) * 100);

  return (
    <AbsoluteFill style={{ padding: "120px 120px 100px" }}>
      <div
        style={{
          opacity: labelPop,
          fontFamily: "JetBrains Mono, monospace",
          color: "#FFE600",
          fontSize: 14,
          letterSpacing: 8,
          marginBottom: 20,
        }}
      >
        CHAPTER 03 · STORE LIFT
      </div>
      <div
        style={{
          opacity: titlePop,
          transform: `translateY(${interpolate(titlePop, [0, 1], [30, 0])}px)`,
          fontFamily: "Space Grotesk, sans-serif",
          color: "#F5F2E8",
          fontSize: 76,
          fontWeight: 700,
          lineHeight: 1,
          letterSpacing: -2.5,
          marginBottom: 18,
          maxWidth: 1500,
        }}
      >
        Revenue per store: <span style={{ color: "#FFE600" }}>+31%</span>
      </div>
      <div
        style={{
          opacity: interpolate(frame, [30, 60], [0, 1], { extrapolateRight: "clamp" }),
          fontFamily: "Space Grotesk, sans-serif",
          color: "rgba(245,242,232,0.65)",
          fontSize: 22,
          lineHeight: 1.4,
          maxWidth: 1100,
          marginBottom: 36,
        }}
      >
        Central agents continuously re-price, re-stock, re-staff. Same footprint, more rupees.
      </div>

      <div style={{ display: "flex", alignItems: "flex-start", gap: 48 }}>
        {/* Chart */}
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: 1200, height: 420 }}>
          <defs>
            <linearGradient id="rev-grad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#FFE600" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FFE600" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[6, 6.5, 7, 7.5, 8].map((v) => (
            <g key={v}>
              <line
                x1={padding}
                x2={W - padding}
                y1={yFor(v)}
                y2={yFor(v)}
                stroke="rgba(255,255,255,0.07)"
                strokeWidth={1}
              />
              <text
                x={padding - 12}
                y={yFor(v) + 4}
                textAnchor="end"
                fill="rgba(245,242,232,0.4)"
                fontFamily="JetBrains Mono, monospace"
                fontSize="13"
              >
                ₹{v.toFixed(1)}Cr
              </text>
            </g>
          ))}

          {/* Quarterly axis */}
          {points.map((_, i) => (
            <text
              key={i}
              x={xFor(i)}
              y={H - padding + 22}
              textAnchor="middle"
              fill="rgba(245,242,232,0.35)"
              fontFamily="JetBrains Mono, monospace"
              fontSize="11"
            >
              Q{(i % 4) + 1}
            </text>
          ))}

          {/* Area fill */}
          {visibleCount > 1 && <path d={areaD} fill="url(#rev-grad)" />}
          {/* Line */}
          <path d={pathD} stroke="#FFE600" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />

          {/* End dot */}
          {visibleCount > 0 && (
            <g>
              <circle
                cx={xFor(visibleCount - 1)}
                cy={yFor(points[visibleCount - 1])}
                r={10 + 3 * Math.sin(frame / 8)}
                fill="rgba(255,230,0,0.25)"
              />
              <circle
                cx={xFor(visibleCount - 1)}
                cy={yFor(points[visibleCount - 1])}
                r={6}
                fill="#FFE600"
              />
            </g>
          )}

          {/* Annotation marker for AGI go-live */}
          <g opacity={interpolate(frame, [80, 110], [0, 1], { extrapolateRight: "clamp" })}>
            <line
              x1={xFor(5)}
              x2={xFor(5)}
              y1={padding}
              y2={H - padding}
              stroke="#5EE7A0"
              strokeWidth={1}
              strokeDasharray="4 4"
            />
            <text
              x={xFor(5) + 8}
              y={padding + 16}
              fill="#5EE7A0"
              fontFamily="JetBrains Mono, monospace"
              fontSize="12"
              letterSpacing="3"
            >
              AGI GO-LIVE
            </text>
          </g>
        </svg>

        {/* Side metric */}
        <div style={{ paddingTop: 40 }}>
          <div
            style={{
              fontFamily: "JetBrains Mono, monospace",
              color: "rgba(245,242,232,0.5)",
              fontSize: 12,
              letterSpacing: 4,
              marginBottom: 10,
            }}
          >
            REVENUE / STORE
          </div>
          <div
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              color: "#FFE600",
              fontSize: 96,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: -3,
            }}
          >
            ₹{revVal.toFixed(1)}<span style={{ fontSize: 40 }}> Cr</span>
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: "JetBrains Mono, monospace",
              color: "#5EE7A0",
              fontSize: 16,
              letterSpacing: 4,
            }}
          >
            ↑ {liftPct}% vs LEGACY
          </div>

          <div style={{ marginTop: 36, display: "grid", gap: 18 }}>
            {[
              { k: "−22%", v: "Store opex" },
              { k: "+6 pp", v: "EBITDA margin" },
              { k: "8%", v: "Like-for-like growth" },
            ].map((m, i) => (
              <div
                key={m.k}
                style={{
                  opacity: interpolate(frame, [110 + i * 14, 140 + i * 14], [0, 1], {
                    extrapolateRight: "clamp",
                  }),
                  display: "flex",
                  alignItems: "baseline",
                  gap: 14,
                }}
              >
                <div
                  style={{
                    fontFamily: "Space Grotesk, sans-serif",
                    color: "#5EE7A0",
                    fontSize: 32,
                    fontWeight: 700,
                    minWidth: 90,
                  }}
                >
                  {m.k}
                </div>
                <div
                  style={{
                    fontFamily: "Space Grotesk, sans-serif",
                    color: "rgba(245,242,232,0.7)",
                    fontSize: 18,
                  }}
                >
                  {m.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
