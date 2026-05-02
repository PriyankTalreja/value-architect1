import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

const Word: React.FC<{ word: string; delay: number; strike?: boolean; color?: string }> = ({
  word,
  delay,
  strike,
  color = "#F5F2E8",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - delay, fps, config: { damping: 20, stiffness: 140 } });
  const strikeW = interpolate(frame, [delay + 14, delay + 26], [0, 100], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  return (
    <span
      style={{
        display: "inline-block",
        position: "relative",
        opacity: pop,
        transform: `translateY(${interpolate(pop, [0, 1], [30, 0])}px)`,
        color,
        marginRight: 24,
      }}
    >
      {word}
      {strike && (
        <span
          style={{
            position: "absolute",
            left: 0,
            top: "55%",
            height: 8,
            width: `${strikeW}%`,
            background: "#FF4D4D",
            transform: "rotate(-2deg)",
            transformOrigin: "left center",
          }}
        />
      )}
    </span>
  );
};

export const Scene3Tension: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const labelPop = spring({ frame: frame - 2, fps, config: { damping: 22 } });

  return (
    <AbsoluteFill style={{ padding: "0 120px", justifyContent: "center" }}>
      <div
        style={{
          opacity: labelPop,
          fontFamily: "JetBrains Mono, monospace",
          color: "rgba(255,77,77,0.9)",
          fontSize: 16,
          letterSpacing: 8,
          marginBottom: 32,
        }}
      >
        THE OLD MOTION · BROKEN
      </div>

      <div
        style={{
          fontFamily: "Space Grotesk, sans-serif",
          fontSize: 140,
          fontWeight: 700,
          lineHeight: 1.0,
          letterSpacing: -4,
          color: "#F5F2E8",
        }}
      >
        <Word word="Bodies." delay={4} strike />
        <Word word="Decks." delay={14} strike />
        <Word word="Hours." delay={24} strike />
        <br />
        <Word word="Risk on" delay={42} color="rgba(245,242,232,0.55)" />
        <Word word="the client." delay={52} color="#FFE600" />
      </div>
    </AbsoluteFill>
  );
};
