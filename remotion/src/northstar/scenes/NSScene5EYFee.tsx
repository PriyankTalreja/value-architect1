import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

// Scene 5: EY Fee Growth — legacy ₹55 Cr vs new ₹317 Cr architecture, stacked breakdown
export const NSScene5EYFee: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const labelPop = spring({ frame, fps, config: { damping: 22 } });
  const titlePop = spring({ frame: frame - 12, fps, config: { damping: 18, stiffness: 130 } });

  const totalNew = 317;
  const totalOld = 55;
  const barMax = 420;

  // Old bar segments
  const oldGrow = interpolate(frame, [40, 80], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const oldH = (totalOld / totalNew) * barMax * oldGrow;

  // New stacked segments — animate one at a time
  const seg1 = interpolate(frame, [70, 95], [0, 36], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const seg2 = interpolate(frame, [95, 125], [0, 165], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const seg3 = interpolate(frame, [125, 160], [0, 116], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const newSum = seg1 + seg2 + seg3;
  const seg1H = (seg1 / totalNew) * barMax;
  const seg2H = (seg2 / totalNew) * barMax;
  const seg3H = (seg3 / totalNew) * barMax;

  const multiplierPop = spring({ frame: frame - 165, fps, config: { damping: 16 } });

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
        CHAPTER 05 · EY FEE GROWTH
      </div>
      <div
        style={{
          opacity: titlePop,
          transform: `translateY(${interpolate(titlePop, [0, 1], [30, 0])}px)`,
          fontFamily: "Space Grotesk, sans-serif",
          color: "#F5F2E8",
          fontSize: 72,
          fontWeight: 700,
          lineHeight: 1,
          letterSpacing: -2.5,
          marginBottom: 16,
          maxWidth: 1600,
        }}
      >
        Fee envelope: <span style={{ color: "#FFE600" }}>5.8x</span> the legacy engagement.
      </div>
      <div
        style={{
          opacity: interpolate(frame, [30, 60], [0, 1], { extrapolateRight: "clamp" }),
          fontFamily: "Space Grotesk, sans-serif",
          color: "rgba(245,242,232,0.65)",
          fontSize: 22,
          lineHeight: 1.4,
          maxWidth: 1100,
          marginBottom: 32,
        }}
      >
        Same client. New commercial architecture — subscription, value-share, outcome.
      </div>

      <div style={{ display: "flex", gap: 90, alignItems: "flex-end", marginTop: 30 }}>
        {/* Legacy bar */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              color: "rgba(245,242,232,0.7)",
              fontSize: 28,
              fontWeight: 500,
              marginBottom: 14,
            }}
          >
            ₹{Math.round(totalOld * oldGrow)} Cr
          </div>
          <div
            style={{
              width: 160,
              height: oldH,
              background: "rgba(245,242,232,0.18)",
              borderTop: "2px solid rgba(245,242,232,0.5)",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "JetBrains Mono, monospace",
                color: "rgba(245,242,232,0.5)",
                fontSize: 11,
                letterSpacing: 3,
              }}
            >
              FIXED + SUCCESS
            </div>
          </div>
          <div
            style={{
              fontFamily: "JetBrains Mono, monospace",
              color: "rgba(245,242,232,0.5)",
              fontSize: 12,
              letterSpacing: 4,
              marginTop: 14,
            }}
          >
            LEGACY · 18 MONTHS
          </div>
        </div>

        {/* New stacked bar */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              color: "#FFE600",
              fontSize: 56,
              fontWeight: 700,
              letterSpacing: -2,
              marginBottom: 14,
            }}
          >
            ₹{Math.round(newSum)} Cr
          </div>
          <div
            style={{
              width: 160,
              display: "flex",
              flexDirection: "column-reverse",
              boxShadow: "0 0 60px rgba(255,230,0,0.25)",
            }}
          >
            <div
              style={{
                width: "100%",
                height: seg1H,
                background: "#00D9FF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "JetBrains Mono, monospace",
                color: "#0B0E13",
                fontSize: 11,
                letterSpacing: 2,
                fontWeight: 500,
                overflow: "hidden",
              }}
            >
              {seg1H > 18 ? `M02 ₹${Math.round(seg1)}` : ""}
            </div>
            <div
              style={{
                width: "100%",
                height: seg2H,
                background: "#5EE7A0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "JetBrains Mono, monospace",
                color: "#0B0E13",
                fontSize: 11,
                letterSpacing: 2,
                fontWeight: 500,
                overflow: "hidden",
              }}
            >
              {seg2H > 18 ? `M03 ₹${Math.round(seg2)}` : ""}
            </div>
            <div
              style={{
                width: "100%",
                height: seg3H,
                background: "#FFE600",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "JetBrains Mono, monospace",
                color: "#0B0E13",
                fontSize: 11,
                letterSpacing: 2,
                fontWeight: 500,
                overflow: "hidden",
              }}
            >
              {seg3H > 18 ? `M01 ₹${Math.round(seg3)}` : ""}
            </div>
          </div>
          <div
            style={{
              fontFamily: "JetBrains Mono, monospace",
              color: "#FFE600",
              fontSize: 12,
              letterSpacing: 4,
              marginTop: 14,
            }}
          >
            AGI ARCHITECTURE
          </div>
        </div>

        {/* Legend */}
        <div
          style={{
            paddingBottom: 30,
            paddingLeft: 30,
            opacity: interpolate(frame, [80, 130], [0, 1], { extrapolateRight: "clamp" }),
            display: "grid",
            gap: 18,
          }}
        >
          {[
            { c: "#FFE600", code: "M01", k: "Outcome", v: "₹116 Cr · 1% of market-cap re-rate" },
            { c: "#5EE7A0", code: "M03", k: "Value-Share", v: "₹165 Cr · paid on incremental rupee" },
            { c: "#00D9FF", code: "M02", k: "Subscription", v: "₹36 Cr · always-on agentic services" },
          ].map((item) => (
            <div key={item.code} style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
              <div style={{ width: 14, height: 14, background: item.c, marginTop: 6 }} />
              <div>
                <div
                  style={{
                    fontFamily: "Space Grotesk, sans-serif",
                    color: "#F5F2E8",
                    fontSize: 22,
                    fontWeight: 600,
                  }}
                >
                  {item.code} · {item.k}
                </div>
                <div
                  style={{
                    fontFamily: "Space Grotesk, sans-serif",
                    color: "rgba(245,242,232,0.6)",
                    fontSize: 16,
                  }}
                >
                  {item.v}
                </div>
              </div>
            </div>
          ))}

          <div
            style={{
              marginTop: 20,
              opacity: multiplierPop,
              transform: `scale(${interpolate(multiplierPop, [0, 1], [0.85, 1])})`,
              fontFamily: "Space Grotesk, sans-serif",
              color: "#FFE600",
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1,
            }}
          >
            5.8x
            <span
              style={{
                fontSize: 14,
                fontFamily: "JetBrains Mono, monospace",
                color: "rgba(245,242,232,0.6)",
                letterSpacing: 4,
                marginLeft: 14,
              }}
            >
              FEE ENVELOPE
            </span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
