import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const linePop = spring({ frame: frame - 4, fps, config: { damping: 18, stiffness: 140 } });
  const headPop = spring({ frame: frame - 12, fps, config: { damping: 22, stiffness: 120 } });
  const subPop = spring({ frame: frame - 26, fps, config: { damping: 24 } });
  const barFill = interpolate(frame, [16, 48], [0, 100], { extrapolateRight: "clamp" });

  const hairY = interpolate(linePop, [0, 1], [40, 0]);
  const headY = interpolate(headPop, [0, 1], [60, 0]);

  return (
    <AbsoluteFill style={{ padding: "0 120px", justifyContent: "center" }}>
      <div style={{ maxWidth: 1400 }}>
        <div
          style={{
            transform: `translateY(${hairY}px)`,
            opacity: linePop,
            fontFamily: "JetBrains Mono, monospace",
            color: "#FFE600",
            fontSize: 18,
            letterSpacing: 8,
            marginBottom: 28,
          }}
        >
          THE NEED OF THE HOUR — 00:01
        </div>

        <h1
          style={{
            transform: `translateY(${headY}px)`,
            opacity: headPop,
            fontFamily: "Space Grotesk, sans-serif",
            color: "#F5F2E8",
            fontSize: 168,
            fontWeight: 700,
            lineHeight: 0.92,
            letterSpacing: -4,
            margin: 0,
          }}
        >
          The clock<br />
          <span style={{ color: "#FFE600" }}>is not</span> waiting.
        </h1>

        <div
          style={{
            opacity: subPop,
            display: "flex",
            alignItems: "center",
            gap: 24,
            marginTop: 44,
          }}
        >
          <div
            style={{
              width: 280,
              height: 3,
              background: "rgba(255,255,255,0.08)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                width: `${barFill}%`,
                background: "linear-gradient(90deg, #FFE600, #FFB800)",
              }}
            />
          </div>
          <div
            style={{
              fontFamily: "JetBrains Mono, monospace",
              color: "rgba(245,242,232,0.7)",
              fontSize: 16,
              letterSpacing: 3,
            }}
          >
            INDIA CONSULTING · FY26
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
