import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

// Scene 1: Legacy ops — 2,000 stores chaotically signaling to dispersed managers
export const NSScene1Legacy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const labelPop = spring({ frame, fps, config: { damping: 22 } });
  const titlePop = spring({ frame: frame - 14, fps, config: { damping: 18, stiffness: 130 } });
  const subPop = spring({ frame: frame - 50, fps, config: { damping: 22 } });

  // Generate a 12x10 grid of "stores"
  const cols = 14;
  const rows = 9;
  const stores: { x: number; y: number; phase: number }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      stores.push({ x: c, y: r, phase: ((r * 31 + c * 17) % 100) });
    }
  }

  return (
    <AbsoluteFill style={{ padding: "120px 120px 100px", justifyContent: "center" }}>
      <div
        style={{
          opacity: labelPop,
          fontFamily: "JetBrains Mono, monospace",
          color: "#FF6B3D",
          fontSize: 14,
          letterSpacing: 8,
          marginBottom: 20,
        }}
      >
        CHAPTER 01 · BEFORE
      </div>
      <div
        style={{
          opacity: titlePop,
          transform: `translateY(${interpolate(titlePop, [0, 1], [30, 0])}px)`,
          fontFamily: "Space Grotesk, sans-serif",
          color: "#F5F2E8",
          fontSize: 92,
          fontWeight: 700,
          lineHeight: 1,
          letterSpacing: -3,
          marginBottom: 24,
          maxWidth: 1400,
        }}
      >
        2,000 stores. <span style={{ color: "#FF6B3D" }}>2,000 decisions a day.</span>
      </div>
      <div
        style={{
          opacity: subPop,
          fontFamily: "Space Grotesk, sans-serif",
          color: "rgba(245,242,232,0.65)",
          fontSize: 26,
          lineHeight: 1.4,
          maxWidth: 900,
          marginBottom: 48,
        }}
      >
        Pricing, staffing, replenishment — every store manager guessing.
        Slow signal, slower response. Margin leaks at every node.
      </div>

      {/* Chaotic node grid */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: 280,
          opacity: interpolate(frame, [60, 100], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        {stores.map((s, i) => {
          const localFrame = Math.max(0, frame - 60);
          const t = (localFrame + s.phase) / fps;
          const blink = 0.25 + 0.4 * Math.abs(Math.sin(t * (1.6 + (s.phase % 5) * 0.2)));
          const isHot = (s.phase % 7) === 0;
          const color = isHot ? "#FF6B3D" : "rgba(245,242,232,0.55)";
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: `${(s.x / (cols - 1)) * 100}%`,
                top: `${(s.y / (rows - 1)) * 100}%`,
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: color,
                opacity: blink,
                transform: "translate(-50%, -50%)",
                boxShadow: isHot ? `0 0 12px ${color}` : "none",
              }}
            />
          );
        })}
      </div>

      <div
        style={{
          marginTop: 32,
          display: "flex",
          gap: 64,
          opacity: interpolate(frame, [120, 160], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        {[
          { k: "8%", v: "EBITDA margin" },
          { k: "₹6.2 Cr", v: "revenue / store" },
          { k: "5%", v: "like-for-like growth" },
        ].map((m) => (
          <div key={m.k}>
            <div
              style={{
                fontFamily: "Space Grotesk, sans-serif",
                color: "#F5F2E8",
                fontSize: 44,
                fontWeight: 700,
                letterSpacing: -1,
              }}
            >
              {m.k}
            </div>
            <div
              style={{
                fontFamily: "JetBrains Mono, monospace",
                color: "rgba(245,242,232,0.5)",
                fontSize: 12,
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
