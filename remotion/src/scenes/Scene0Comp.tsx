import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";

// Per-word reveal: each word lands with a spring on its own beat.
const Word: React.FC<{
  text: string;
  startFrame: number;
  size: number;
  color?: string;
  letterSpacing?: number;
}> = ({ text, startFrame, size, color = "rgba(255,255,255,0.92)", letterSpacing = 2 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - startFrame;
  const sp = spring({
    frame: local,
    fps,
    config: { damping: 12, stiffness: 160, mass: 0.9 },
  });
  const opacity = interpolate(local, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const y = interpolate(sp, [0, 1], [40, 0]);
  const blur = interpolate(local, [0, 12], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Tiny micro-bounce on every kick (every 15f) once landed
  const beatPhase = ((frame - startFrame) % 15 + 15) % 15;
  const beatBounce = local > 6 ? Math.exp(-0.5 * beatPhase) * 0.02 : 0;

  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: "Space Grotesk, sans-serif",
        fontWeight: 600,
        fontSize: size,
        letterSpacing,
        color,
        opacity,
        transform: `translateY(${y}px) scale(${1 + beatBounce})`,
        filter: `blur(${blur}px)`,
        marginRight: size * 0.2,
        textTransform: "uppercase",
      }}
    >
      {text}
    </span>
  );
};

export const Scene0Comp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ─ Storm flash: bright white wash that ramps up before the "3X" punch
  // and snaps to full at frame 45 (the thunderclap) before fading.
  const flashPre = interpolate(frame, [25, 45], [0, 0.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flashFlare = interpolate(frame, [45, 48, 70], [0.55, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flash = Math.max(flashPre, flashFlare);

  // ─ Lightning streak: diagonal jagged white line, only on the clap frames
  const lightningOp = interpolate(frame, [44, 46, 56], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ─ Camera shake on the clap (frames 45–60)
  const shake = (() => {
    if (frame < 45 || frame > 60) return { x: 0, y: 0 };
    const t = frame - 45;
    const decay = Math.exp(-t / 6);
    return {
      x: Math.sin(t * 2.3) * 8 * decay,
      y: Math.cos(t * 3.1) * 6 * decay,
    };
  })();

  // ─ The "3X" hero glyph — punches in on the downbeat at frame 45
  const punchSpring = spring({
    frame: frame - 45,
    fps,
    config: { damping: 8, stiffness: 200, mass: 1 },
  });
  const punchScale = interpolate(punchSpring, [0, 1], [0.3, 1]);
  const punchOp = interpolate(frame, [43, 47], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Micro-bounce on every kick after the punch
  const beatPhase = ((frame - 45) % 15 + 15) % 15;
  const beatBounce = frame >= 45 ? Math.exp(-0.4 * beatPhase) * 0.05 : 0;

  // ─ Underline accent — wipes in beneath the 3X on bar 2
  const underlineW = interpolate(frame, [55, 85], [0, 620], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ─ Subline: "AND YOUR EFFORT IS DOWN BY 100X." — fades in on bar 3
  const subOp = interpolate(frame, [80, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subY = interpolate(frame, [80, 102], [16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 120px",
        textAlign: "center",
        transform: `translate(${shake.x}px, ${shake.y}px)`,
      }}
    >
      {/* Eyebrow line — words come in one-by-one on the beat grid */}
      <div style={{ marginBottom: 40, lineHeight: 1.1 }}>
        <Word text="Your" startFrame={0} size={48} letterSpacing={6} />
        <Word text="compensation" startFrame={15} size={48} letterSpacing={6} />
        <Word text="is" startFrame={30} size={48} letterSpacing={6} />
        <Word text="increased" startFrame={37} size={48} letterSpacing={6} />
        <Word text="by" startFrame={44} size={48} letterSpacing={6} />
      </div>

      {/* Hero 3X — lands on the thunderclap */}
      <div
        style={{
          fontFamily: "Space Grotesk, sans-serif",
          fontWeight: 700,
          fontSize: 420,
          lineHeight: 0.85,
          letterSpacing: -10,
          color: "#FFE600",
          opacity: punchOp,
          transform: `scale(${punchScale + beatBounce})`,
          textShadow: "0 0 100px rgba(255,230,0,0.5), 0 0 30px rgba(255,230,0,0.7)",
        }}
      >
        3X
      </div>

      {/* Underline accent bar */}
      <div
        style={{
          width: underlineW,
          height: 8,
          background: "#FFE600",
          marginTop: 12,
          opacity: 0.9,
          boxShadow: "0 0 24px rgba(255,230,0,0.6)",
        }}
      />

      {/* Subline */}
      <div
        style={{
          fontFamily: "Space Grotesk, sans-serif",
          fontWeight: 500,
          fontSize: 36,
          letterSpacing: 2,
          color: "rgba(255,255,255,0.85)",
          textTransform: "uppercase",
          marginTop: 44,
          opacity: subOp,
          transform: `translateY(${subY}px)`,
        }}
      >
        And your effort is down by{" "}
        <span style={{ color: "#FFE600", fontWeight: 700 }}>100×</span>.
      </div>

      {/* Storm flash overlay */}
      <AbsoluteFill
        style={{
          background: "rgba(255,255,255,1)",
          opacity: flash,
          mixBlendMode: "screen",
          pointerEvents: "none",
        }}
      />

      {/* Lightning streak (SVG) */}
      <AbsoluteFill style={{ pointerEvents: "none", opacity: lightningOp }}>
        <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="none">
          <polyline
            points="1500,40 1380,360 1520,420 1320,720 1480,780 1280,1040"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ filter: "drop-shadow(0 0 18px rgba(255,255,255,0.95))" }}
          />
          <polyline
            points="380,80 460,300 320,360 500,640 360,700 480,1000"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: 0.7, filter: "drop-shadow(0 0 14px rgba(255,255,255,0.85))" }}
          />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
