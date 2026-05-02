import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

export const Scene2Stat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const labelPop = spring({ frame: frame - 2, fps, config: { damping: 20 } });
  const num = interpolate(frame, [6, 36], [0, 73], { extrapolateRight: "clamp" });
  const numDisplay = Math.round(num);
  const numScale = spring({ frame: frame - 4, fps, config: { damping: 14, stiffness: 140 } });
  const captionPop = spring({ frame: frame - 30, fps, config: { damping: 22 } });
  const ruleW = interpolate(frame, [10, 40], [0, 100], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ padding: "0 120px", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 80 }}>
        <div style={{ flex: "0 0 auto" }}>
          <div
            style={{
              opacity: labelPop,
              fontFamily: "JetBrains Mono, monospace",
              color: "#00D9FF",
              fontSize: 16,
              letterSpacing: 6,
              marginBottom: 24,
            }}
          >
            CONSULTING REVENUE · GLOBAL · 2024
          </div>

          <div
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              fontWeight: 700,
              fontSize: 320,
              lineHeight: 0.85,
              letterSpacing: -10,
              color: "#F5F2E8",
              transform: `scale(${interpolate(numScale, [0, 1], [0.85, 1])})`,
              transformOrigin: "left bottom",
              display: "flex",
              alignItems: "baseline",
            }}
          >
            <span>−{numDisplay}</span>
            <span style={{ color: "#FFE600", fontSize: 200 }}>%</span>
          </div>

          <div
            style={{
              width: `${ruleW * 5}px`,
              height: 2,
              background: "#FFE600",
              marginTop: 20,
              marginBottom: 20,
            }}
          />
        </div>

        <div
          style={{
            opacity: captionPop,
            transform: `translateX(${interpolate(captionPop, [0, 1], [40, 0])}px)`,
            maxWidth: 480,
            paddingBottom: 20,
          }}
        >
          <div
            style={{
              fontFamily: "Space Grotesk, sans-serif",
              color: "#F5F2E8",
              fontSize: 36,
              fontWeight: 500,
              lineHeight: 1.2,
              letterSpacing: -0.5,
            }}
          >
            Effort-priced consulting is in <span style={{ color: "#FFE600" }}>structural decline.</span>
          </div>
          <div
            style={{
              marginTop: 18,
              fontFamily: "JetBrains Mono, monospace",
              fontSize: 13,
              letterSpacing: 2,
              color: "rgba(245,242,232,0.5)",
            }}
          >
            ILLUSTRATIVE · DIRECTIONAL FIGURE
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
