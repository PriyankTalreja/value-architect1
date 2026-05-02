import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

// Scene 4: Re-rate to AGI Retail Platform — valuation jumps from 26.4k Cr to 38k Cr
export const NSScene4Rerate: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const labelPop = spring({ frame, fps, config: { damping: 22 } });
  const titlePop = spring({ frame: frame - 12, fps, config: { damping: 18, stiffness: 130 } });

  // Animated bar lift
  const liftProgress = interpolate(frame, [50, 140], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const beforeVal = 26400; // Cr
  const afterTarget = 38000;
  const liveVal = Math.round(interpolate(liftProgress, [0, 1], [beforeVal, afterTarget]));

  const barMaxH = 360;
  const beforeH = (beforeVal / afterTarget) * barMaxH;
  const afterH = barMaxH * liftProgress;

  // Multiple labels for re-rate narrative
  const tagPop = spring({ frame: frame - 110, fps, config: { damping: 18 } });

  return (
    <AbsoluteFill style={{ padding: "120px 120px 100px" }}>
      <div
        style={{
          opacity: labelPop,
          fontFamily: "JetBrains Mono, monospace",
          color: "#00D9FF",
          fontSize: 14,
          letterSpacing: 8,
          marginBottom: 20,
        }}
      >
        CHAPTER 04 · MARKET RE-RATE
      </div>
      <div
        style={{
          opacity: titlePop,
          transform: `translateY(${interpolate(titlePop, [0, 1], [30, 0])}px)`,
          fontFamily: "Space Grotesk, sans-serif",
          color: "#F5F2E8",
          fontSize: 70,
          fontWeight: 700,
          lineHeight: 1.05,
          letterSpacing: -2.5,
          marginBottom: 16,
          maxWidth: 1600,
        }}
      >
        From retailer → <span style={{ color: "#00D9FF" }}>AGI retail platform.</span>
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
        Earnings re-priced as platform earnings. Multiple expands. NorthStar gets repositioned.
      </div>

      <div style={{ display: "flex", gap: 100, alignItems: "flex-end", marginTop: 24 }}>
        {/* Before bar */}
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
            ₹{(beforeVal / 1000).toFixed(1)}k Cr
          </div>
          <div
            style={{
              width: 180,
              height: beforeH,
              background: "linear-gradient(180deg, rgba(245,242,232,0.4) 0%, rgba(245,242,232,0.15) 100%)",
              borderTop: "2px solid rgba(245,242,232,0.5)",
            }}
          />
          <div
            style={{
              fontFamily: "JetBrains Mono, monospace",
              color: "rgba(245,242,232,0.5)",
              fontSize: 12,
              letterSpacing: 4,
              marginTop: 14,
            }}
          >
            BEFORE · RETAILER MULTIPLE
          </div>
        </div>

        {/* Arrow */}
        <div
          style={{
            paddingBottom: 80,
            opacity: interpolate(frame, [80, 110], [0, 1], { extrapolateRight: "clamp" }),
            fontFamily: "Space Grotesk, sans-serif",
            color: "#00D9FF",
            fontSize: 64,
            fontWeight: 700,
          }}
        >
          →
        </div>

        {/* After bar */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              color: "#00D9FF",
              fontSize: 56,
              fontWeight: 700,
              letterSpacing: -2,
              marginBottom: 14,
            }}
          >
            ₹{(liveVal / 1000).toFixed(1)}k Cr
          </div>
          <div
            style={{
              width: 180,
              height: afterH,
              background: "linear-gradient(180deg, #00D9FF 0%, rgba(0,217,255,0.25) 100%)",
              borderTop: "3px solid #00D9FF",
              boxShadow: "0 0 60px rgba(0,217,255,0.3)",
            }}
          />
          <div
            style={{
              fontFamily: "JetBrains Mono, monospace",
              color: "#00D9FF",
              fontSize: 12,
              letterSpacing: 4,
              marginTop: 14,
            }}
          >
            AFTER · PLATFORM MULTIPLE
          </div>
        </div>

        {/* Delta callout */}
        <div
          style={{
            paddingBottom: 60,
            paddingLeft: 60,
            opacity: tagPop,
            transform: `translateY(${interpolate(tagPop, [0, 1], [20, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: "JetBrains Mono, monospace",
              color: "rgba(245,242,232,0.5)",
              fontSize: 12,
              letterSpacing: 4,
              marginBottom: 8,
            }}
          >
            VALUATION UPLIFT
          </div>
          <div
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              color: "#5EE7A0",
              fontSize: 88,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: -3,
            }}
          >
            +₹11.6k Cr
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: "Space Grotesk, sans-serif",
              color: "#5EE7A0",
              fontSize: 22,
              fontWeight: 500,
            }}
          >
            +44% market cap
          </div>
          <div
            style={{
              marginTop: 28,
              fontFamily: "Space Grotesk, sans-serif",
              color: "rgba(245,242,232,0.7)",
              fontSize: 18,
              maxWidth: 360,
              lineHeight: 1.4,
            }}
          >
            EBITDA 8% → 14% · revenue/store +31% — re-rated as a platform, not a retailer.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
