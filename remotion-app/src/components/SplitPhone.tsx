import React from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { CustomVectorSet, SetName } from "./Stage";

export const SplitPhoneStage: React.FC<{
  leftSet: "saudi-room" | "saudi-worksite";
  rightSet: Extract<SetName, "home-day" | "home-night" | "yard">;
  rightChar: string;
  speakerSide: "left" | "right" | null;
  localFrame: number;
}> = ({ leftSet, rightSet, rightChar, speakerSide, localFrame }) => {
  const frame = useCurrentFrame();
  const bobL = speakerSide === "left" ? Math.sin(frame * 0.42) * 4.5 : Math.sin(frame * 0.08) * 2.5;
  const bobR = speakerSide === "right" ? Math.sin(frame * 0.42) * 4.5 : Math.sin(frame * 0.08 + 1) * 2.5;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {/* LEFT HALF: SAUDI */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 536,
          height: 1920,
          overflow: "hidden",
          background: leftSet === "saudi-room" ? "#5B4C3E" : "#D1AE7C",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 536,
            height: 580,
            background: leftSet === "saudi-room" ? "#6B675E" : "#E6C79C",
          }}
        />
        <div style={{ position: "absolute", left: -270, top: 0 }}>
          <CustomVectorSet set={leftSet} />
        </div>
        {/* Rakib with phone at ear */}
        <Img
          src={staticFile("assets/characters/son-phone.png")}
          style={{
            position: "absolute",
            left: 48,
            top: 720 + bobL,
            width: 440,
            height: 660,
            objectFit: "contain",
          }}
        />
        {/* Location tag */}
        <div
          style={{
            position: "absolute",
            bottom: 130,
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(20,14,10,0.86)",
            border: "3px solid #FFFDF6",
            borderRadius: 16,
            padding: "10px 26px",
            fontFamily: "'Nirmala UI', sans-serif",
            fontSize: 48,
            fontWeight: 700,
            color: "#FFFDF6",
            whiteSpace: "nowrap",
          }}
        >
          সৌদি আরব
        </div>
      </div>

      {/* CENTER DIVIDER */}
      <div
        style={{
          position: "absolute",
          left: 536,
          top: 0,
          width: 8,
          height: 1920,
          background: "#FFFDF6",
          boxShadow: "0 0 18px rgba(0,0,0,0.6)",
          zIndex: 20,
        }}
      />

      {/* RIGHT HALF: VILLAGE */}
      <div
        style={{
          position: "absolute",
          left: 544,
          top: 0,
          width: 536,
          height: 1920,
          overflow: "hidden",
          background: rightSet === "home-night" ? "#3A2C22" : rightSet === "home-day" ? "#937148" : "#C8AB7C",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 536,
            height: 580,
            background: rightSet === "home-night" ? "#221D2A" : rightSet === "home-day" ? "#465B75" : "#A9CCE3",
          }}
        />
        <Img
          src={staticFile(`assets/sets/${rightSet}.png`)}
          style={{
            position: "absolute",
            left: -272,
            top: 520,
            width: 1080,
            height: 608,
            objectFit: "fill",
          }}
        />
        <Img
          src={staticFile(`assets/characters/${rightChar}`)}
          style={{
            position: "absolute",
            left: 48,
            top: 720 + bobR,
            width: 440,
            height: 660,
            objectFit: "contain",
            transform: "scaleX(-1)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 130,
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(20,14,10,0.86)",
            border: "3px solid #FFFDF6",
            borderRadius: 16,
            padding: "10px 26px",
            fontFamily: "'Nirmala UI', sans-serif",
            fontSize: 48,
            fontWeight: 700,
            color: "#FFFDF6",
            whiteSpace: "nowrap",
          }}
        >
          গ্রাম
        </div>
      </div>
    </div>
  );
};
