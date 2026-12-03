import React from "react";
import { Img, staticFile, useCurrentFrame, interpolate } from "remotion";

export type SetName =
  | "yard"
  | "home-day"
  | "home-night"
  | "grave-day"
  | "grave-dusk"
  | "saudi-worksite"
  | "saudi-room"
  | "village-bazaar"
  | "vignette";

const SET_PALETTE: Record<
  Exclude<SetName, "vignette">,
  { top: string; top2: string; bottom: string; bottom2: string; outdoor: boolean; night: boolean; isPng: boolean }
> = {
  yard: {
    top: "#A9CCE3",
    top2: "#CFE3EF",
    bottom: "#C8AB7C",
    bottom2: "#A88B5E",
    outdoor: true,
    night: false,
    isPng: true,
  },
  "grave-day": {
    top: "#B2C8D8",
    top2: "#D1DFE8",
    bottom: "#B8A278",
    bottom2: "#99835C",
    outdoor: true,
    night: false,
    isPng: true,
  },
  "grave-dusk": {
    top: "#2D223B",
    top2: "#6B4358",
    bottom: "#5B4A3A",
    bottom2: "#3A2D22",
    outdoor: true,
    night: true,
    isPng: true,
  },
  "home-day": {
    top: "#465B75",
    top2: "#3B4D64",
    bottom: "#937148",
    bottom2: "#735634",
    outdoor: false,
    night: false,
    isPng: true,
  },
  "home-night": {
    top: "#221D2A",
    top2: "#332B3D",
    bottom: "#3A2C22",
    bottom2: "#241A14",
    outdoor: false,
    night: true,
    isPng: true,
  },
  "saudi-worksite": {
    top: "#E6C79C",
    top2: "#F2DEC0",
    bottom: "#D1AE7C",
    bottom2: "#B08D5C",
    outdoor: true,
    night: false,
    isPng: false,
  },
  "saudi-room": {
    top: "#6B675E",
    top2: "#7D786D",
    bottom: "#5B4C3E",
    bottom2: "#3E3329",
    outdoor: false,
    night: true,
    isPng: false,
  },
  "village-bazaar": {
    top: "#A9CCE3",
    top2: "#CFE3EF",
    bottom: "#B89A6C",
    bottom2: "#967A50",
    outdoor: true,
    night: false,
    isPng: false,
  },
};

export const CustomVectorSet: React.FC<{ set: "saudi-worksite" | "saudi-room" | "village-bazaar" }> = ({ set }) => {
  if (set === "saudi-worksite") {
    return (
      <svg width={1080} height={608} viewBox="0 0 1080 608" style={{ position: "absolute", left: 0, top: 520 }}>
        {/* Desert sky & sun */}
        <rect x={0} y={0} width={1080} height={410} fill="#F2DEC0" />
        <circle cx={880} cy={110} r={58} fill="#F4B942" opacity={0.9} />
        {/* Distant sand dunes */}
        <path d="M0,410 Q240,340 520,390 T1080,380 L1080,450 L0,450 Z" fill="#D9B684" />
        {/* Under-construction concrete building + scaffolding */}
        <rect x={120} y={140} width={340} height={290} fill="#B8B2A6" stroke="#4D473E" strokeWidth={4} />
        <rect x={150} y={180} width={70} height={80} fill="#5E5A52" />
        <rect x={255} y={180} width={70} height={80} fill="#5E5A52" />
        <rect x={360} y={180} width={70} height={80} fill="#5E5A52" />
        {/* Scaffolding lines */}
        <line x1={100} y1={285} x2={480} y2={285} stroke="#5A4632" strokeWidth={6} />
        <line x1={115} y1={140} x2={115} y2={430} stroke="#5A4632" strokeWidth={6} />
        <line x1={465} y1={140} x2={465} y2={430} stroke="#5A4632" strokeWidth={6} />
        {/* Crane silhouette */}
        <line x1={740} y1={80} x2={740} y2={420} stroke="#7A5A3A" strokeWidth={10} />
        <line x1={580} y1={105} x2={920} y2={105} stroke="#7A5A3A" strokeWidth={8} />
        {/* Ground */}
        <rect x={0} y={425} width={1080} height={183} fill="#D1AE7C" />
      </svg>
    );
  }
  if (set === "saudi-room") {
    return (
      <svg width={1080} height={608} viewBox="0 0 1080 608" style={{ position: "absolute", left: 0, top: 520 }}>
        {/* Plain labour room wall */}
        <rect x={0} y={0} width={1080} height={440} fill="#7D786D" />
        {/* Hanging dim bulb */}
        <line x1={540} y1={0} x2={540} y2={95} stroke="#2B2723" strokeWidth={4} />
        <circle cx={540} cy={110} r={16} fill="#FFE99A" />
        {/* Bunk bed left */}
        <rect x={70} y={170} width={250} height={260} fill="none" stroke="#4D3D2E" strokeWidth={10} />
        <rect x={75} y={250} width={240} height={28} fill="#5A728A" stroke="#2D3B47" strokeWidth={4} />
        <rect x={75} y={390} width={240} height={28} fill="#5A728A" stroke="#2D3B47" strokeWidth={4} />
        {/* Small window with bars */}
        <rect x={730} y={120} width={190} height={140} fill="#262A36" stroke="#3D3830" strokeWidth={6} />
        <line x1={795} y1={120} x2={795} y2={260} stroke="#3D3830" strokeWidth={5} />
        <line x1={860} y1={120} x2={860} y2={260} stroke="#3D3830" strokeWidth={5} />
        {/* Floor */}
        <rect x={0} y={435} width={1080} height={173} fill="#5B4C3E" />
      </svg>
    );
  }
  // village-bazaar
  return (
    <svg width={1080} height={608} viewBox="0 0 1080 608" style={{ position: "absolute", left: 0, top: 520 }}>
      <rect x={0} y={0} width={1080} height={380} fill="#CFE3EF" />
      {/* Green horizon */}
      <rect x={0} y={310} width={1080} height={90} fill="#6F9A52" />
      {/* Shopfront structure */}
      <rect x={160} y={120} width={760} height={310} fill="#D8BE94" stroke="#4A3520" strokeWidth={6} />
      {/* Green/red striped awning */}
      <path d="M135,120 L945,120 L965,195 L115,195 Z" fill="#2E6F40" stroke="#223F28" strokeWidth={5} />
      {/* Shop sign */}
      <rect x={340} y={55} width={400} height={58} rx={10} fill="#FFFDF6" stroke="#3A2818" strokeWidth={5} />
      <text x={540} y={96} textAnchor="middle" fontFamily="Nirmala UI, sans-serif" fontSize={32} fontWeight="bold" fill="#2A1B0E">
        রাকিবের দোকান
      </text>
      {/* Shelves & jars inside */}
      <rect x={220} y={220} width={640} height={14} fill="#7B5533" />
      <rect x={250} y={175} width={44} height={45} rx={6} fill="#C95A3A" stroke="#3A2818" strokeWidth={3} />
      <rect x={320} y={175} width={44} height={45} rx={6} fill="#D4A24C" stroke="#3A2818" strokeWidth={3} />
      <rect x={710} y={175} width={44} height={45} rx={6} fill="#4D8066" stroke="#3A2818" strokeWidth={3} />
      {/* Ground */}
      <rect x={0} y={425} width={1080} height={183} fill="#B89A6C" />
    </svg>
  );
};

export const Stage: React.FC<{
  set: SetName;
  vignette?: boolean;
  camera?: string;
  localFrame: number;
  durationFrames: number;
}> = ({ set, vignette, camera, localFrame, durationFrames }) => {
  const frame = useCurrentFrame();

  let camScale = 1;
  let camX = 0;
  let camY = 0;
  if (camera === "push_in") {
    camScale = interpolate(localFrame, [0, Math.max(1, durationFrames)], [1, 1.12], {
      extrapolateRight: "clamp",
    });
  } else if (camera === "closeup") {
    camScale = 1.28;
    camY = 60;
  } else if (camera === "ots_left") {
    camScale = 1.2;
    camX = 70;
    camY = 30;
  } else if (camera === "ots_right") {
    camScale = 1.2;
    camX = -70;
    camY = 30;
  }

  if (set === "vignette") {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 48%, #2E221A 0%, #17100C 65%, #0B0705 100%)",
        }}
      />
    );
  }

  const pal = SET_PALETTE[set];
  const cloudX1 = ((frame * 0.45) % 1300) - 220;
  const cloudX2 = ((frame * 0.28 + 500) % 1300) - 220;
  const birdX = ((frame * 1.1) % 1260) - 100;
  const birdY = 230 + Math.sin(frame * 0.08) * 14;
  const leafY = (frame * 1.6) % 1400;
  const leafX = 240 + Math.sin(frame * 0.05) * 80;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transform: `translate(${camX}px, ${camY}px) scale(${camScale})`,
        transformOrigin: "50% 55%",
        overflow: "hidden",
      }}
    >
      {/* Top seamless extension */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 580,
          background: `linear-gradient(180deg, ${pal.top} 0%, ${pal.top2} 100%)`,
        }}
      />

      {/* Bottom seamless ground extension */}
      <div
        style={{
          position: "absolute",
          top: 1080,
          left: 0,
          right: 0,
          bottom: 0,
          background: `linear-gradient(180deg, ${pal.bottom} 0%, ${pal.bottom2} 100%)`,
        }}
      />

      {/* 16:9 Set asset or custom vector set */}
      {pal.isPng ? (
        <Img
          src={staticFile(`assets/sets/${set}.png`)}
          style={{
            position: "absolute",
            left: 0,
            top: 520,
            width: 1080,
            height: 608,
            objectFit: "fill",
          }}
        />
      ) : (
        <CustomVectorSet set={set as "saudi-worksite" | "saudi-room" | "village-bazaar"} />
      )}

      {/* Soft top/bottom blend masks */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 505,
          height: 48,
          background: `linear-gradient(180deg, ${pal.top2} 0%, transparent 100%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1095,
          height: 55,
          background: `linear-gradient(0deg, ${pal.bottom} 0%, transparent 100%)`,
        }}
      />

      {/* Ambient outdoor motion */}
      {pal.outdoor && (
        <svg
          width={1080}
          height={1920}
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <g transform={`translate(${cloudX1}, 170)`} opacity={pal.night ? 0.2 : 0.78}>
            <ellipse cx={80} cy={40} rx={75} ry={26} fill="#FFFFFF" />
            <ellipse cx={125} cy={30} rx={52} ry={28} fill="#FFFFFF" />
            <ellipse cx={45} cy={36} rx={42} ry={22} fill="#FFFFFF" />
          </g>
          <g transform={`translate(${cloudX2}, 290)`} opacity={pal.night ? 0.15 : 0.65}>
            <ellipse cx={70} cy={35} rx={60} ry={22} fill="#FFFFFF" />
            <ellipse cx={105} cy={26} rx={44} ry={22} fill="#FFFFFF" />
          </g>
          <g transform={`translate(${birdX}, ${birdY})`} stroke={pal.night ? "#C8B8C8" : "#3A3A3A"} strokeWidth={3} fill="none">
            <path d="M0,0 Q8,-8 16,0 Q24,-8 32,0" />
            <path d="M46,18 Q52,12 58,18 Q64,12 70,18" />
          </g>
          <ellipse
            cx={leafX}
            cy={leafY}
            rx={9}
            ry={5}
            fill={pal.night ? "#5F6B4A" : "#7C9A4B"}
            transform={`rotate(${(frame * 4) % 360} ${leafX} ${leafY})`}
            opacity={0.75}
          />
        </svg>
      )}

      {/* Night / Dusk warm lantern pool */}
      {pal.night && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 58%, rgba(255,195,105,0.16) 0%, rgba(18,12,24,0.38) 60%, rgba(8,5,12,0.72) 100%)",
            pointerEvents: "none",
          }}
        />
      )}

      {/* Emotional Vignette Spotlight */}
      {vignette && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 54%, transparent 32%, rgba(20,12,6,0.78) 100%)",
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
};
