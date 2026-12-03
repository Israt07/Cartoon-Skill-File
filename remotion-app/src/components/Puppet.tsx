import React from "react";
import { Img, staticFile, useCurrentFrame, interpolate } from "remotion";
import { MituPuppetSvg } from "./MituPuppet";

export interface CharSpec {
  img: string;
  x: number;
  y: number;
  scale: number;
  flip: boolean;
  anim: string;
  role?: string;
  propInHand?: "tin_box" | "letter" | "plate" | "bread" | "bag" | "medicine" | "note";
}

const HandProp: React.FC<{ prop: NonNullable<CharSpec["propInHand"]>; w: number; h: number }> = ({
  prop,
  w,
  h,
}) => {
  const px = w * 0.72;
  const py = h * 0.56;
  if (prop === "tin_box") {
    return (
      <svg width={w} height={h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <rect x={px - 36} y={py - 26} width={72} height={52} rx={6} fill="#8C5E3C" stroke="#2B1B10" strokeWidth={4} />
        <rect x={px - 40} y={py - 32} width={80} height={14} rx={4} fill="#A9744F" stroke="#2B1B10" strokeWidth={4} />
        <rect x={px - 8} y={py - 22} width={16} height={18} rx={3} fill="#E0B84D" stroke="#2B1B10" strokeWidth={3} />
      </svg>
    );
  }
  if (prop === "letter" || prop === "note") {
    return (
      <svg width={w} height={h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <rect x={px - 28} y={py - 32} width={56} height={68} rx={4} fill="#FAF0D7" stroke="#3A2818" strokeWidth={4} />
        <line x1={px - 18} y1={py - 14} x2={px + 18} y2={py - 14} stroke="#6E5238" strokeWidth={3} />
        <line x1={px - 18} y1={py} x2={px + 18} y2={py} stroke="#6E5238" strokeWidth={3} />
        <line x1={px - 18} y1={py + 14} x2={px + 10} y2={py + 14} stroke="#6E5238" strokeWidth={3} />
      </svg>
    );
  }
  if (prop === "plate" || prop === "bread") {
    return (
      <svg width={w} height={h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <ellipse cx={px} cy={py + 8} rx={38} ry={12} fill="#EAEAEA" stroke="#3A2818" strokeWidth={4} />
        <ellipse cx={px} cy={py + 4} rx={22} ry={8} fill="#D9A86C" stroke="#6E451E" strokeWidth={3} />
      </svg>
    );
  }
  if (prop === "bag") {
    return (
      <svg width={w} height={h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <rect x={px - 30} y={py - 16} width={60} height={68} rx={10} fill="#4E6B50" stroke="#243326" strokeWidth={4} />
        <path d={`M${px - 15},${py - 16} Q${px},${py - 36} ${px + 15},${py - 16}`} fill="none" stroke="#243326" strokeWidth={5} />
      </svg>
    );
  }
  // medicine
  return (
    <svg width={w} height={h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <rect x={px - 18} y={py - 22} width={36} height={46} rx={6} fill="#FFFFFF" stroke="#2A1D12" strokeWidth={4} />
      <line x1={px} y1={py - 8} x2={px} y2={py + 10} stroke="#D43F3A" strokeWidth={5} />
      <line x1={px - 9} y1={py + 1} x2={px + 9} y2={py + 1} stroke="#D43F3A" strokeWidth={5} />
    </svg>
  );
};

export const Puppet: React.FC<{
  char: CharSpec;
  localFrame: number;
  durationFrames: number;
}> = ({ char, localFrame, durationFrames }) => {
  const frame = useCurrentFrame();
  const baseW = 600 * char.scale;
  const baseH = 900 * char.scale;

  let dx = 0;
  let dy = Math.sin(frame * 0.08 + char.x * 0.01) * 3;
  let rot = Math.sin(frame * 0.05 + char.x * 0.02) * 0.6;
  let scaleMod = 1;

  if (char.anim === "speak") {
    dy += Math.sin(frame * 0.42) * 4.5;
    scaleMod = 1 + Math.sin(frame * 0.42) * 0.012;
  } else if (char.anim === "walk_in_left") {
    dx = interpolate(localFrame, [0, 22], [-360, 0], { extrapolateRight: "clamp" });
    if (localFrame < 22) dy += Math.abs(Math.sin(localFrame * 0.7)) * -10;
  } else if (char.anim === "walk_in_right") {
    dx = interpolate(localFrame, [0, 22], [360, 0], { extrapolateRight: "clamp" });
    if (localFrame < 22) dy += Math.abs(Math.sin(localFrame * 0.7)) * -10;
  } else if (char.anim === "walk_away") {
    const p = interpolate(localFrame, [0, Math.max(24, durationFrames)], [0, 1], {
      extrapolateRight: "clamp",
    });
    scaleMod = 1 - p * 0.35;
    dy -= p * 120;
    dy += Math.abs(Math.sin(frame * 0.45)) * -6;
  } else if (char.anim === "tremble") {
    dx = Math.sin(frame * 0.85) * 2.5;
    dy += Math.cos(frame * 0.65) * 2;
  }

  // Lying on bed: rotate -90 deg ON the bed prop (bed is at left:100, top:1150, w:640, h:185)
  if (char.anim === "lie_bed") {
    return (
      <div
        style={{
          position: "absolute",
          left: 415 - baseW / 2,
          top: 1185 - baseH / 2 + dy * 0.25,
          width: baseW,
          height: baseH,
          transform: "rotate(-90deg)",
          transformOrigin: "50% 50%",
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile(`assets/characters/${char.img}`)}
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>
    );
  }

  const tearY = (frame * 3.2) % 60;

  return (
    <div
      style={{
        position: "absolute",
        left: char.x - baseW / 2 + dx,
        top: char.y - baseH + dy,
        width: baseW,
        height: baseH,
        transform: `scale(${char.flip ? -scaleMod : scaleMod}, ${scaleMod}) rotate(${rot}deg)`,
        transformOrigin: "50% 85%",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          bottom: 18 * char.scale,
          left: "24%",
          width: "52%",
          height: 22 * char.scale,
          borderRadius: "50%",
          background: "rgba(35, 22, 10, 0.22)",
        }}
      />
      {char.img === "mitu-stand.png" ? (
        <MituPuppetSvg width={baseW} height={baseH} />
      ) : (
        <Img
          src={staticFile(`assets/characters/${char.img}`)}
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      )}
      {char.propInHand && <HandProp prop={char.propInHand} w={baseW} h={baseH} />}
      {char.anim === "tremble" && (
        <svg
          width={baseW}
          height={baseH}
          style={{ position: "absolute", inset: 0, overflow: "visible" }}
        >
          <ellipse cx={baseW * 0.44} cy={baseH * 0.26 + tearY} rx={4} ry={7} fill="#5BB8FF" opacity={0.88} />
          <ellipse cx={baseW * 0.56} cy={baseH * 0.26 + ((tearY + 28) % 60)} rx={4} ry={7} fill="#5BB8FF" opacity={0.88} />
        </svg>
      )}
    </div>
  );
};
