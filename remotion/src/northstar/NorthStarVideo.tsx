import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { wipe } from "@remotion/transitions/wipe";
import { slide } from "@remotion/transitions/slide";
import { loadFont as loadDisplay } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

import { NSScene1Legacy } from "./scenes/NSScene1Legacy";
import { NSScene2Shift } from "./scenes/NSScene2Shift";
import { NSScene3Revenue } from "./scenes/NSScene3Revenue";
import { NSScene4Rerate } from "./scenes/NSScene4Rerate";
import { NSScene5EYFee } from "./scenes/NSScene5EYFee";
import { NSScene6Pricing } from "./scenes/NSScene6Pricing";

loadDisplay("normal", { weights: ["400", "500", "700"], subsets: ["latin"] });
loadMono("normal", { weights: ["400", "500"], subsets: ["latin"] });

// Slow drifting grid backplate
const Grid: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 1140], [0, 60]);
  return (
    <AbsoluteFill
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,230,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,230,0,0.04) 1px, transparent 1px)",
        backgroundSize: "100px 100px",
        backgroundPosition: `${drift}px ${drift}px`,
      }}
    />
  );
};

const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        "radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.65) 100%)",
      pointerEvents: "none",
    }}
  />
);

// Soft cinematic orbs — slower, calmer than the hero film
const Orbs: React.FC = () => {
  const frame = useCurrentFrame();
  const orbs = [
    { x: 200, y: 220, r: 480, c: "rgba(255,230,0,0.10)", sx: 60, sy: 30 },
    { x: 1500, y: 800, r: 520, c: "rgba(0,180,255,0.08)", sx: -80, sy: -40 },
    { x: 1100, y: 200, r: 320, c: "rgba(94,231,160,0.07)", sx: 40, sy: 70 },
    { x: 350, y: 880, r: 380, c: "rgba(255,90,0,0.07)", sx: -50, sy: 50 },
  ] as const;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {orbs.map((o, i) => {
        const tx = interpolate(frame, [0, 1140], [0, o.sx]);
        const ty = interpolate(frame, [0, 1140], [0, o.sy]);
        const pulse = 0.92 + 0.04 * Math.sin((frame / 60) + i);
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
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const TopBar: React.FC = () => (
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
      zIndex: 50,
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
      <span>PROJECT NORTHSTAR · CASE FILM</span>
    </div>
    <span>2,000 STORES · FY26</span>
  </div>
);

const ChapterMarker: React.FC = () => {
  const frame = useCurrentFrame();
  // 6 chapters
  const ranges = [
    [0, 195],
    [195, 365],
    [365, 545],
    [545, 720],
    [720, 905],
    [905, 1140],
  ];
  const idx = ranges.findIndex(([a, b]) => frame >= a && frame < b);
  const labels = ["01 · LEGACY OPS", "02 · AGI SHIFT", "03 · STORE LIFT", "04 · RE-RATE", "05 · EY FEE", "06 · PRICING"];
  return (
    <div
      style={{
        position: "absolute",
        bottom: 36,
        left: 56,
        fontFamily: "JetBrains Mono, monospace",
        fontSize: 12,
        letterSpacing: 5,
        color: "rgba(255,230,0,0.65)",
        zIndex: 50,
      }}
    >
      {labels[Math.max(0, idx)]}
    </div>
  );
};

const Progress: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const pct = interpolate(frame, [0, durationInFrames], [0, 100], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        bottom: 32,
        right: 56,
        width: 220,
        height: 2,
        background: "rgba(255,255,255,0.1)",
        zIndex: 50,
      }}
    >
      <div style={{ width: `${pct}%`, height: "100%", background: "#FFE600" }} />
    </div>
  );
};

export const NorthStarVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0E13", overflow: "hidden" }}>
      <Audio src={staticFile("audio/northstar-score.mp3")} volume={0.7} />

      <Grid />
      <Orbs />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={210}>
          <NSScene1Legacy />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 25 })}
        />
        <TransitionSeries.Sequence durationInFrames={195}>
          <NSScene2Shift />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 30 })}
        />
        <TransitionSeries.Sequence durationInFrames={205}>
          <NSScene3Revenue />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 30 })}
        />
        <TransitionSeries.Sequence durationInFrames={200}>
          <NSScene4Rerate />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 30 })}
        />
        <TransitionSeries.Sequence durationInFrames={210}>
          <NSScene5EYFee />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 30 })}
        />
        <TransitionSeries.Sequence durationInFrames={235}>
          <NSScene6Pricing />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <Vignette />
      <TopBar />
      <ChapterMarker />
      <Progress />
    </AbsoluteFill>
  );
};
