import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

// Scene 6: Commercial Pricing Summary — final card with all three modules + impact recap
export const NSScene6Pricing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const labelPop = spring({ frame, fps, config: { damping: 22 } });
  const titlePop = spring({ frame: frame - 12, fps, config: { damping: 18, stiffness: 130 } });

  const cards = [
    {
      code: "M01",
      name: "Outcome Fee",
      v: "₹116 Cr",
      sub: "1% of audited market-cap re-rate",
      accent: "#FFE600",
    },
    {
      code: "M02",
      name: "Subscription",
      v: "₹36 Cr",
      sub: "Always-on AGI agent fleet",
      accent: "#00D9FF",
    },
    {
      code: "M03",
      name: "Value-Share",
      v: "₹165 Cr",
      sub: "Paid on the incremental rupee",
      accent: "#5EE7A0",
    },
  ];

  const totalPop = spring({ frame: frame - 130, fps, config: { damping: 14, stiffness: 120 } });
  const stripPop = spring({ frame: frame - 165, fps, config: { damping: 22 } });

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
        CHAPTER 06 · COMMERCIAL SUMMARY
      </div>
      <div
        style={{
          opacity: titlePop,
          transform: `translateY(${interpolate(titlePop, [0, 1], [30, 0])}px)`,
          fontFamily: "Space Grotesk, sans-serif",
          color: "#F5F2E8",
          fontSize: 78,
          fontWeight: 700,
          lineHeight: 1,
          letterSpacing: -2.5,
          marginBottom: 18,
          maxWidth: 1600,
        }}
      >
        NorthStar · <span style={{ color: "#FFE600" }}>FY26 deal architecture.</span>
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
        One client. Three modules. AI-led, not effort-led.
      </div>

      {/* Three module cards */}
      <div style={{ display: "flex", gap: 24 }}>
        {cards.map((c, i) => {
          const pop = spring({
            frame: frame - (50 + i * 18),
            fps,
            config: { damping: 18, stiffness: 130 },
          });
          return (
            <div
              key={c.code}
              style={{
                flex: 1,
                opacity: pop,
                transform: `translateY(${interpolate(pop, [0, 1], [40, 0])}px)`,
                background: "rgba(245,242,232,0.04)",
                border: `1px solid ${c.accent}55`,
                borderTop: `3px solid ${c.accent}`,
                padding: "32px 32px 36px",
                borderRadius: 4,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  color: c.accent,
                  fontSize: 13,
                  letterSpacing: 6,
                  marginBottom: 18,
                }}
              >
                {c.code}
              </div>
              <div
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  color: "#F5F2E8",
                  fontSize: 32,
                  fontWeight: 600,
                  marginBottom: 18,
                }}
              >
                {c.name}
              </div>
              <div
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  color: c.accent,
                  fontSize: 64,
                  fontWeight: 700,
                  lineHeight: 1,
                  letterSpacing: -2,
                  marginBottom: 14,
                }}
              >
                {c.v}
              </div>
              <div
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  color: "rgba(245,242,232,0.65)",
                  fontSize: 18,
                  lineHeight: 1.4,
                  maxWidth: 280,
                }}
              >
                {c.sub}
              </div>
            </div>
          );
        })}
      </div>

      {/* Total */}
      <div
        style={{
          marginTop: 36,
          opacity: totalPop,
          transform: `translateY(${interpolate(totalPop, [0, 1], [20, 0])}px)`,
          display: "flex",
          alignItems: "baseline",
          gap: 20,
        }}
      >
        <div
          style={{
            fontFamily: "JetBrains Mono, monospace",
            color: "rgba(245,242,232,0.5)",
            fontSize: 14,
            letterSpacing: 5,
          }}
        >
          TOTAL EY ENVELOPE →
        </div>
        <div
          style={{
            fontFamily: "Space Grotesk, sans-serif",
            color: "#FFE600",
            fontSize: 100,
            fontWeight: 700,
            letterSpacing: -3,
            lineHeight: 1,
          }}
        >
          ₹317 Cr
        </div>
        <div
          style={{
            fontFamily: "JetBrains Mono, monospace",
            color: "#5EE7A0",
            fontSize: 18,
            letterSpacing: 4,
          }}
        >
          5.8x LEGACY
        </div>
      </div>

      {/* Client benefit recap strip */}
      <div
        style={{
          marginTop: 28,
          opacity: stripPop,
          transform: `translateY(${interpolate(stripPop, [0, 1], [16, 0])}px)`,
          display: "flex",
          gap: 36,
          padding: "22px 28px",
          background: "rgba(94,231,160,0.06)",
          border: "1px solid rgba(94,231,160,0.25)",
          borderRadius: 4,
        }}
      >
        <div
          style={{
            fontFamily: "JetBrains Mono, monospace",
            color: "#5EE7A0",
            fontSize: 12,
            letterSpacing: 4,
            alignSelf: "center",
            minWidth: 140,
          }}
        >
          CLIENT BENEFIT
        </div>
        {[
          { k: "+₹11.6k Cr", v: "Valuation" },
          { k: "+6 pp", v: "EBITDA" },
          { k: "+31%", v: "Rev / store" },
          { k: "−22%", v: "Store opex" },
        ].map((m) => (
          <div key={m.v} style={{ flex: 1 }}>
            <div
              style={{
                fontFamily: "Space Grotesk, sans-serif",
                color: "#5EE7A0",
                fontSize: 28,
                fontWeight: 700,
                lineHeight: 1,
              }}
            >
              {m.k}
            </div>
            <div
              style={{
                fontFamily: "JetBrains Mono, monospace",
                color: "rgba(245,242,232,0.55)",
                fontSize: 11,
                letterSpacing: 3,
                marginTop: 4,
              }}
            >
              {m.v.toUpperCase()}
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
