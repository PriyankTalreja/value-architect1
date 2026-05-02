import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

const Pillar: React.FC<{
  code: string;
  title: string;
  sub: string;
  delay: number;
  accent: string;
}> = ({ code, title, sub, delay, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - delay, fps, config: { damping: 18, stiffness: 130 } });
  const barH = interpolate(frame, [delay + 8, delay + 28], [0, 220], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  return (
    <div
      style={{
        opacity: pop,
        transform: `translateY(${interpolate(pop, [0, 1], [40, 0])}px)`,
        flex: 1,
        borderTop: "1px solid rgba(255,255,255,0.12)",
        paddingTop: 28,
      }}
    >
      <div
        style={{
          fontFamily: "JetBrains Mono, monospace",
          color: accent,
          fontSize: 14,
          letterSpacing: 6,
          marginBottom: 18,
        }}
      >
        {code}
      </div>
      <div
        style={{
          fontFamily: "Space Grotesk, sans-serif",
          color: "#F5F2E8",
          fontSize: 56,
          fontWeight: 700,
          lineHeight: 1,
          letterSpacing: -1.5,
          marginBottom: 14,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: "Space Grotesk, sans-serif",
          color: "rgba(245,242,232,0.6)",
          fontSize: 22,
          lineHeight: 1.35,
          marginBottom: 24,
          maxWidth: 360,
        }}
      >
        {sub}
      </div>
      <div
        style={{
          width: 6,
          height: barH,
          background: accent,
          borderRadius: 3,
        }}
      />
    </div>
  );
};

export const Scene4Shift: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const labelPop = spring({ frame: frame - 0, fps, config: { damping: 22 } });

  return (
    <AbsoluteFill style={{ padding: "0 120px", justifyContent: "center" }}>
      <div
        style={{
          opacity: labelPop,
          fontFamily: "JetBrains Mono, monospace",
          color: "#FFE600",
          fontSize: 16,
          letterSpacing: 8,
          marginBottom: 28,
        }}
      >
        THE NEW COMMERCIAL ARCHITECTURE
      </div>

      <div style={{ display: "flex", gap: 56, alignItems: "flex-start" }}>
        <Pillar
          code="M01"
          title="Outcome"
          sub="EY underwrites the result. Paid on the audited delta."
          delay={6}
          accent="#FFE600"
        />
        <Pillar
          code="M02"
          title="Subscription"
          sub="Always-on agentic services. Renewals, not re-sells."
          delay={18}
          accent="#00D9FF"
        />
        <Pillar
          code="M03"
          title="Value-Share"
          sub="Locked baseline. EY paid only on the incremental rupee."
          delay={30}
          accent="#5EE7A0"
        />
      </div>
    </AbsoluteFill>
  );
};
