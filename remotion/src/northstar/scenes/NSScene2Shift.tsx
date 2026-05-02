import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

// Scene 2: AGI Agentic Platform takes over — store nodes converge to a few central agents,
// store-manager decisions collapse to near-zero.
export const NSScene2Shift: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const labelPop = spring({ frame, fps, config: { damping: 22 } });
  const titlePop = spring({ frame: frame - 12, fps, config: { damping: 18, stiffness: 130 } });

  // Source nodes (stores) on left, target central agents on right
  const cols = 10;
  const rows = 7;
  const stores: { x: number; y: number; idx: number }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      stores.push({ x: c, y: r, idx: r * cols + c });
    }
  }
  const centralAgents = [
    { name: "Pricing", y: 0.18 },
    { name: "Replenishment", y: 0.42 },
    { name: "Staffing", y: 0.66 },
    { name: "Promo", y: 0.88 },
  ];

  // Convergence progress 0..1 starting frame 50
  const conv = interpolate(frame, [50, 130], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  // Decision counter: 2000/day -> 40/day
  const decisionCount = Math.round(interpolate(conv, [0, 1], [2000, 40]));

  const gridLeft = 80;
  const gridTop = 480;
  const gridW = 720;
  const gridH = 360;

  const agentX = 1500;

  return (
    <AbsoluteFill style={{ padding: "120px 0 100px 120px" }}>
      <div
        style={{
          opacity: labelPop,
          fontFamily: "JetBrains Mono, monospace",
          color: "#5EE7A0",
          fontSize: 14,
          letterSpacing: 8,
          marginBottom: 20,
        }}
      >
        CHAPTER 02 · AGI AGENTIC PLATFORM TAKES OVER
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
          marginBottom: 24,
          maxWidth: 1500,
        }}
      >
        Decisions <span style={{ color: "#5EE7A0" }}>collapse upward</span> to four agents.
      </div>
      <div
        style={{
          opacity: interpolate(frame, [40, 70], [0, 1], { extrapolateRight: "clamp" }),
          fontFamily: "Space Grotesk, sans-serif",
          color: "rgba(245,242,232,0.65)",
          fontSize: 24,
          lineHeight: 1.4,
          maxWidth: 1100,
        }}
      >
        Central AGI agents own pricing, replenishment, staffing, promo. Store managers execute.
      </div>

      {/* Visualization region */}
      <svg
        viewBox="0 0 1920 600"
        style={{ position: "absolute", left: 0, top: 440, width: "100%", height: 600 }}
      >
        {/* Lines from stores to central agents — fade in with conv */}
        {stores.map((s) => {
          const sx = gridLeft + (s.x / (cols - 1)) * gridW;
          const sy = gridTop - 440 + (s.y / (rows - 1)) * gridH;
          const target = centralAgents[s.idx % 4];
          const tx = agentX;
          const ty = target.y * 600;
          const op = 0.06 + 0.18 * conv;
          return (
            <line
              key={`l-${s.idx}`}
              x1={sx}
              y1={sy}
              x2={tx}
              y2={ty}
              stroke="#5EE7A0"
              strokeWidth={0.6}
              opacity={op}
            />
          );
        })}

        {/* Store nodes */}
        {stores.map((s) => {
          const sx = gridLeft + (s.x / (cols - 1)) * gridW;
          const sy = gridTop - 440 + (s.y / (rows - 1)) * gridH;
          const scale = 1 - 0.4 * conv;
          return (
            <circle
              key={`n-${s.idx}`}
              cx={sx}
              cy={sy}
              r={3.5 * scale}
              fill="rgba(245,242,232,0.7)"
              opacity={0.5 + 0.3 * (1 - conv)}
            />
          );
        })}

        {/* Central agent hubs */}
        {centralAgents.map((a, i) => {
          const x = agentX;
          const y = a.y * 600;
          const appear = interpolate(frame, [60 + i * 6, 90 + i * 6], [0, 1], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          });
          const pulse = 1 + 0.06 * Math.sin(frame / 6 + i);
          return (
            <g key={`agent-${i}`} opacity={appear}>
              <circle cx={x} cy={y} r={42 * pulse} fill="rgba(94,231,160,0.12)" />
              <circle cx={x} cy={y} r={22} fill="#5EE7A0" />
              <text
                x={x + 38}
                y={y + 6}
                fill="#F5F2E8"
                fontFamily="Space Grotesk, sans-serif"
                fontSize="22"
                fontWeight="500"
              >
                {a.name}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Decision counter overlay (top right) */}
      <div
        style={{
          position: "absolute",
          top: 130,
          right: 120,
          textAlign: "right",
          opacity: interpolate(frame, [30, 60], [0, 1], { extrapolateRight: "clamp" }),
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
          STORE-MANAGER DECISIONS / DAY
        </div>
        <div
          style={{
            fontFamily: "Space Grotesk, sans-serif",
            color: conv > 0.5 ? "#5EE7A0" : "#FF6B3D",
            fontSize: 88,
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: -2,
          }}
        >
          {decisionCount.toLocaleString()}
        </div>
        <div
          style={{
            fontFamily: "JetBrains Mono, monospace",
            color: conv > 0.5 ? "#5EE7A0" : "rgba(245,242,232,0.5)",
            fontSize: 14,
            letterSpacing: 4,
            marginTop: 6,
          }}
        >
          {conv > 0.5 ? "↓ 98% REDUCTION" : "BASELINE"}
        </div>
      </div>
    </AbsoluteFill>
  );
};
