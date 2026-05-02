import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { loadFont as loadDisplay } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

import { Scene0Comp } from "./scenes/Scene0Comp";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Stat } from "./scenes/Scene2Stat";
import { Scene3Tension } from "./scenes/Scene3Tension";
import { Scene4Shift } from "./scenes/Scene4Shift";
import { Scene5Close } from "./scenes/Scene5Close";

loadDisplay("normal", { weights: ["400", "500", "700"], subsets: ["latin"] });
loadMono("normal", { weights: ["400", "500"], subsets: ["latin"] });

// ── Beat grid (matches funky.mp3) ──────────────────────────────
// 120 BPM → 1 beat = 0.5s = 15 frames @ 30fps. Bar = 4 beats = 60 frames.
// Kick: every beat. Clap: beats 2 & 4 of each bar.
const BEAT_FRAMES = 15;
const BAR_FRAMES = 60;

// Returns 0..1 envelope for a percussive hit. `interval` = repeat period,
// `offset` = frame within interval, `decay` = falloff frames.
const hit = (frame: number, interval: number, offset: number, decay: number) => {
  const phase = ((frame - offset) % interval + interval) % interval;
  if (phase > decay) return 0;
  return Math.exp(-3 * (phase / decay));
};
const kickEnv = (frame: number) => hit(frame, BEAT_FRAMES, 0, 8);
const clapEnv = (frame: number) =>
  Math.max(
    hit(frame, BAR_FRAMES, BEAT_FRAMES, 10),
    hit(frame, BAR_FRAMES, BEAT_FRAMES * 3, 10)
  );

const Grid: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 510], [0, 80]);
  return (
    <AbsoluteFill
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,230,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,230,0,0.05) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
        backgroundPosition: `${drift}px ${drift}px`,
        opacity: 0.7,
      }}
    />
  );
};

const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)",
      pointerEvents: "none",
    }}
  />
);

// Slow-drifting blurred orbs — pulse on every kick
const Orbs: React.FC = () => {
  const frame = useCurrentFrame();
  const kick = kickEnv(frame);
  const clap = clapEnv(frame);
  const orbs = [
    { x: 200, y: 220, r: 380, c: "rgba(255,230,0,0.18)", sx: 60, sy: 30, sp: 1, react: "kick" },
    { x: 1500, y: 800, r: 460, c: "rgba(255,180,0,0.14)", sx: -80, sy: -40, sp: 0.7, react: "clap" },
    { x: 1100, y: 200, r: 260, c: "rgba(255,255,255,0.06)", sx: 40, sy: 70, sp: 1.3, react: "kick" },
    { x: 350, y: 880, r: 320, c: "rgba(255,90,0,0.10)", sx: -50, sy: 50, sp: 0.9, react: "clap" },
  ] as const;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {orbs.map((o, i) => {
        const tx = interpolate(frame, [0, 510], [0, o.sx * o.sp]);
        const ty = interpolate(frame, [0, 510], [0, o.sy * o.sp]);
        const env = o.react === "kick" ? kick : clap;
        const pulse = 0.85 + 0.05 * Math.sin((frame / 30) * o.sp + i) + 0.22 * env;
        const glow = 0.7 + 0.5 * env;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: o.x + tx,
              top: o.y + ty,
              width: o.r,
              height: o.r,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${o.c} 0%, transparent 65%)`,
              transform: `scale(${pulse})`,
              filter: "blur(2px)",
              opacity: glow,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// Floating geometric chips — scale + brighten on every clap (beats 2 & 4)
const FloatingShapes: React.FC = () => {
  const frame = useCurrentFrame();
  const clap = clapEnv(frame);
  const shapes = [
    { x: 140, y: 160, type: "plus", size: 20, drift: 18, speed: 1.2 },
    { x: 1750, y: 240, type: "ring", size: 36, drift: 24, speed: 0.8 },
    { x: 1680, y: 920, type: "plus", size: 16, drift: 14, speed: 1.5 },
    { x: 90, y: 760, type: "dash", size: 48, drift: 22, speed: 1.0 },
    { x: 960, y: 120, type: "ring", size: 22, drift: 12, speed: 1.1 },
    { x: 460, y: 980, type: "plus", size: 14, drift: 18, speed: 1.4 },
    { x: 1320, y: 600, type: "dash", size: 60, drift: 16, speed: 0.9 },
    { x: 720, y: 940, type: "ring", size: 28, drift: 20, speed: 1.3 },
  ] as const;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {shapes.map((s, i) => {
        const ty = s.y + Math.sin((frame / 30) * s.speed + i) * s.drift;
        const tx = s.x + Math.cos((frame / 30) * s.speed * 0.6 + i) * (s.drift * 0.6);
        const rot = (frame * s.speed * 0.6) % 360;
        const op = 0.35 + 0.25 * Math.sin((frame / 30) * s.speed + i * 1.3) + 0.4 * clap;
        const beatScale = 1 + 0.35 * clap;
        if (s.type === "plus") {
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: tx,
                top: ty,
                width: s.size,
                height: s.size,
                opacity: op,
                transform: `rotate(${rot}deg) scale(${beatScale})`,
              }}
            >
              <div style={{ position: "absolute", left: 0, top: s.size / 2 - 1, width: s.size, height: 2, background: "#FFE600" }} />
              <div style={{ position: "absolute", top: 0, left: s.size / 2 - 1, width: 2, height: s.size, background: "#FFE600" }} />
            </div>
          );
        }
        if (s.type === "ring") {
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: tx,
                top: ty,
                width: s.size,
                height: s.size,
                borderRadius: "50%",
                border: "1.5px solid rgba(255,230,0,0.7)",
                opacity: op,
                transform: `scale(${beatScale})`,
              }}
            />
          );
        }
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: tx,
              top: ty,
              width: s.size,
              height: 2,
              background: "rgba(255,255,255,0.6)",
              opacity: op,
              transform: `rotate(${rot}deg) scale(${beatScale})`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// Particle field — drifting upward, brightening + swelling on every kick
const Particles: React.FC = () => {
  const frame = useCurrentFrame();
  const kick = kickEnv(frame);
  const particles = Array.from({ length: 36 }).map((_, i) => ({
    x: (i * 137) % 1920,
    baseY: ((i * 211) % 1080),
    speed: 0.4 + ((i * 17) % 100) / 100,
    size: 1 + (i % 3),
    phase: (i * 13) % 100,
  }));
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {particles.map((p, i) => {
        const y = (p.baseY - frame * p.speed + 1080 * 4) % 1080;
        const op = 0.2 + 0.25 * Math.sin((frame + p.phase) / 18) + 0.5 * kick;
        const sizeBoost = p.size * (1 + 0.8 * kick);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: p.x,
              top: y,
              width: sizeBoost,
              height: sizeBoost,
              borderRadius: "50%",
              background: i % 4 === 0 ? "#FFE600" : "rgba(255,255,255,0.7)",
              opacity: op,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// Horizontal scanning beam — snaps to a new lane on every clap, intensifies on kick
const ScanBeam: React.FC = () => {
  const frame = useCurrentFrame();
  const kick = kickEnv(frame);
  const clap = clapEnv(frame);
  // Step the beam through 8 lanes, advancing every clap (every 30 frames)
  const clapIndex = Math.floor(frame / (BEAT_FRAMES * 2));
  const lanes = [120, 280, 460, 640, 820, 980, 140, 760];
  const targetY = lanes[clapIndex % lanes.length];
  const prevY = lanes[(clapIndex + lanes.length - 1) % lanes.length];
  // Settle quickly after each clap
  const settle = Math.min(1, ((frame % (BEAT_FRAMES * 2)) / 6));
  const y = prevY + (targetY - prevY) * settle;
  const intensity = 0.08 + 0.20 * clap + 0.10 * kick;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: y,
        height: 60 + 40 * clap,
        background: `linear-gradient(180deg, transparent 0%, rgba(255,230,0,${intensity}) 50%, transparent 100%)`,
        pointerEvents: "none",
        mixBlendMode: "screen",
      }}
    />
  );
};

const Ticker: React.FC = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [0, 510], [0, -1800]);
  const items = [
    "FY26 · INDIA CONSULTING",
    "AGENTIC COMMERCIAL ARCHITECTURE",
    "M01 · OUTCOME",
    "M02 · SUBSCRIPTION",
    "M03 · VALUE-SHARE",
    "MARGIN DEFENCE",
    "AI-LED · NOT EFFORT-LED",
  ];
  return (
    <div
      style={{
        position: "absolute",
        bottom: 36,
        left: 0,
        right: 0,
        height: 28,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        opacity: 0.55,
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 56,
          transform: `translateX(${x}px)`,
          fontFamily: "JetBrains Mono, monospace",
          fontSize: 14,
          letterSpacing: 4,
          color: "#FFE600",
          whiteSpace: "nowrap",
        }}
      >
        {[...items, ...items, ...items].map((t, i) => (
          <span key={i}>· {t}</span>
        ))}
      </div>
    </div>
  );
};

export const MainVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0E1217", overflow: "hidden" }}>
      <Audio src={staticFile("audio/funky.mp3")} volume={0.7} />

      <Grid />
      <Orbs />
      <Particles />
      <FloatingShapes />
      <ScanBeam />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={140}>
          <Scene0Comp />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 30 })}
        />
        <TransitionSeries.Sequence durationInFrames={100}>
          <Scene1Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 30 })}
        />
        <TransitionSeries.Sequence durationInFrames={110}>
          <Scene2Stat />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 40 })}
        />
        <TransitionSeries.Sequence durationInFrames={110}>
          <Scene3Tension />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 40 })}
        />
        <TransitionSeries.Sequence durationInFrames={110}>
          <Scene4Shift />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 35 })}
        />
        <TransitionSeries.Sequence durationInFrames={120}>
          <Scene5Close />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <Ticker />
      <Vignette />

      {/* Top brand bar */}
      <div
        style={{
          position: "absolute",
          top: 36,
          left: 56,
          right: 56,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "JetBrains Mono, monospace",
          fontSize: 13,
          letterSpacing: 4,
          color: "rgba(255,255,255,0.55)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 32,
              height: 32,
              background: "#FFE600",
              color: "#0E1217",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontFamily: "Space Grotesk, sans-serif",
              borderRadius: 6,
            }}
          >
            EY
          </div>
          <span>INDIA · COMMERCIAL ARCHITECTURE</span>
        </div>
        <span>FY26 BLUEPRINT · v1</span>
      </div>
    </AbsoluteFill>
  );
};
