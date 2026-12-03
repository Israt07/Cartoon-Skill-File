import React from "react";
import { Img, staticFile, interpolate, spring, useVideoConfig } from "remotion";

const FONT = "'Nirmala UI', 'Noto Sans Bengali', 'Hind Siliguri', sans-serif";

export const ChapterCard: React.FC<{ title: string; localFrame: number }> = ({
  title,
  localFrame,
}) => {
  const { fps } = useVideoConfig();
  const s = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 180 } });
  return (
    <div
      style={{
        position: "absolute",
        top: 86,
        left: "50%",
        transform: `translateX(-50%) scale(${s})`,
        background: "#FFFDF7",
        border: "4px solid #3A2818",
        borderRadius: 999,
        padding: "16px 44px",
        boxShadow: "0 8px 22px rgba(0,0,0,0.28)",
        zIndex: 40,
        maxWidth: 920,
      }}
    >
      <span
        style={{
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 48,
          color: "#23170E",
          whiteSpace: "nowrap",
        }}
      >
        {title}
      </span>
    </div>
  );
};

export const SpeechBubble: React.FC<{
  speaker: string;
  text: string;
  side: "left" | "right";
  localFrame: number;
}> = ({ speaker, text, side, localFrame }) => {
  const pop = localFrame < 3 ? 0.92 + localFrame * 0.03 : 1;
  const isLeft = side === "left";

  return (
    <div
      style={{
        position: "absolute",
        top: 230,
        left: isLeft ? 56 : undefined,
        right: !isLeft ? 56 : undefined,
        maxWidth: 780,
        background: "#FFFFFF",
        border: "4px solid #2A1D12",
        borderRadius: 30,
        padding: "24px 34px",
        boxShadow: "0 10px 26px rgba(0,0,0,0.28)",
        transform: `scale(${pop})`,
        transformOrigin: isLeft ? "25% 100%" : "75% 100%",
        zIndex: 35,
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontSize: 48,
          fontWeight: 800,
          color: "#8A4B1A",
          marginBottom: 8,
          lineHeight: 1.15,
        }}
      >
        {speaker}
      </div>
      <div
        style={{
          fontFamily: FONT,
          fontSize: 50,
          fontWeight: 700,
          color: "#1B130C",
          lineHeight: 1.32,
        }}
      >
        {text}
      </div>
      <svg
        width={48}
        height={40}
        style={{
          position: "absolute",
          bottom: -36,
          left: isLeft ? 130 : undefined,
          right: !isLeft ? 130 : undefined,
        }}
      >
        <polygon
          points={isLeft ? "6,0 38,0 14,34" : "10,0 42,0 34,34"}
          fill="#FFFFFF"
          stroke="#2A1D12"
          strokeWidth={4}
        />
        <rect x={8} y={-4} width={32} height={8} fill="#FFFFFF" />
      </svg>
    </div>
  );
};

export const SfxText: React.FC<{
  text: string;
  x: number;
  y: number;
  localFrame: number;
}> = ({ text, x, y, localFrame }) => {
  const { fps } = useVideoConfig();
  const s = spring({ frame: localFrame, fps, config: { damping: 10, stiffness: 220 } });
  return (
    <div
      style={{
        position: "absolute",
        left: x - 210,
        top: y,
        width: 420,
        textAlign: "center",
        transform: `scale(${s}) rotate(-7deg)`,
        fontFamily: FONT,
        fontSize: 58,
        fontWeight: 800,
        color: "#FFE799",
        WebkitTextStroke: "3px #3B200B",
        textShadow: "0 6px 14px rgba(0,0,0,0.5)",
        zIndex: 38,
        pointerEvents: "none",
      }}
    >
      {text}
    </div>
  );
};

export const KineticText: React.FC<{
  lines: string[];
  localFrame: number;
  durationFrames: number;
  top?: number;
}> = ({ lines, localFrame, durationFrames, top = 210 }) => {
  const { fps } = useVideoConfig();
  const step = Math.max(8, Math.floor(durationFrames / Math.max(1, lines.length + 1)));

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 60,
        right: 60,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
        zIndex: 32,
        pointerEvents: "none",
      }}
    >
      {lines.map((line, i) => {
        const appear = i * Math.min(12, step);
        const f = Math.max(0, localFrame - appear);
        const s = localFrame >= appear ? spring({ frame: f, fps, config: { damping: 14, stiffness: 190 } }) : 0;
        const opacity = interpolate(localFrame - appear, [0, 5], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <div
            key={i}
            style={{
              opacity,
              transform: `scale(${s})`,
              background: "rgba(28, 18, 10, 0.88)",
              border: "3px solid rgba(255, 224, 150, 0.72)",
              borderRadius: 18,
              padding: "12px 30px",
              fontFamily: FONT,
              fontSize: 48,
              fontWeight: 700,
              color: "#FFF6E0",
              textAlign: "center",
              boxShadow: "0 6px 18px rgba(0,0,0,0.35)",
            }}
          >
            {line}
          </div>
        );
      })}
    </div>
  );
};

export const BedProp: React.FC = () => (
  <Img
    src={staticFile("assets/sets/bed.png")}
    style={{
      position: "absolute",
      left: 100,
      top: 1150,
      width: 640,
      height: 185,
      objectFit: "contain",
      pointerEvents: "none",
    }}
  />
);

export const SceneProp: React.FC<{ type: string; label: string }> = ({ type, label }) => {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 130,
        left: "50%",
        transform: "translateX(-50%)",
        background: "#FFFDF6",
        border: "4px solid #3A2818",
        borderRadius: 22,
        padding: "14px 34px",
        display: "flex",
        alignItems: "center",
        gap: 16,
        boxShadow: "0 8px 20px rgba(0,0,0,0.28)",
        zIndex: 30,
        maxWidth: 920,
      }}
    >
      <div
        style={{
          width: 22,
          height: 22,
          borderRadius: "50%",
          background: type.includes("tin_box") ? "#B87333" : "#3E7B52",
          flexShrink: 0,
        }}
      />
      <span style={{ fontFamily: FONT, fontSize: 48, fontWeight: 700, color: "#26190E", whiteSpace: "nowrap" }}>
        {label}
      </span>
    </div>
  );
};
