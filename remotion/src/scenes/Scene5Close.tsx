import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

export const Scene5Close: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const linePop = spring({ frame: frame - 2, fps, config: { damping: 20 } });
  const head1 = spring({ frame: frame - 8, fps, config: { damping: 22, stiffness: 110 } });
  const head2 = spring({ frame: frame - 22, fps, config: { damping: 22, stiffness: 110 } });
  const sigPop = spring({ frame: frame - 44, fps, config: { damping: 24 } });

  const cursorOn = Math.floor(frame / 12) % 2 === 0;

  return (
    <AbsoluteFill style={{ padding: "0 120px", justifyContent: "center" }}>
      <div
        style={{
          opacity: linePop,
          fontFamily: "JetBrains Mono, monospace",
          color: "#00D9FF",
          fontSize: 18,
          letterSpacing: 8,
          marginBottom: 36,
        }}
      >
        WHAT INDIA CONSULTING DOES NEXT
      </div>

      <div
        style={{
          fontFamily: "Space Grotesk, sans-serif",
          fontSize: 156,
          fontWeight: 700,
          lineHeight: 0.95,
          letterSpacing: -4,
          color: "#F5F2E8",
        }}
      >
        <div
          style={{
            opacity: head1,
            transform: `translateY(${interpolate(head1, [0, 1], [40, 0])}px)`,
          }}
        >
          Build it.
        </div>
        <div
          style={{
            opacity: head2,
            transform: `translateY(${interpolate(head2, [0, 1], [40, 0])}px)`,
            color: "#FFE600",
            display: "flex",
            alignItems: "baseline",
          }}
        >
          <span>Underwrite it.</span>
          <span
            style={{
              display: "inline-block",
              width: 18,
              height: 110,
              marginLeft: 14,
              background: cursorOn ? "#FFE600" : "transparent",
              transform: "translateY(8px)",
            }}
          />
        </div>
      </div>

      <div
        style={{
          marginTop: 56,
          opacity: sigPop,
          display: "flex",
          alignItems: "center",
          gap: 20,
          fontFamily: "JetBrains Mono, monospace",
          fontSize: 15,
          letterSpacing: 4,
          color: "rgba(245,242,232,0.65)",
        }}
      >
        <div style={{ width: 60, height: 1, background: "rgba(245,242,232,0.4)" }} />
        EY INDIA · FY26 COMMERCIAL ARCHITECTURE
      </div>
    </AbsoluteFill>
  );
};
