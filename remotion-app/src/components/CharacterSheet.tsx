import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { MituPuppetSvg } from "./MituPuppet";

const FONT = "'Nirmala UI', 'Noto Sans Bengali', sans-serif";

export const CharacterSheet: React.FC = () => {
  const chars = [
    { name: "রাকিব (প্রাপ্তবয়স্ক)", img: "son-stand.png" },
    { name: "আব্দুল করিম (বাবা)", img: "father-stand.png" },
    { name: "রহিমা বেগম (মা)", img: "mother-stand.png" },
    { name: "রাকিব (শৈশব)", img: "child-stand.png" },
    { name: "মিতু (ছোট বোন)", img: "mitu-stand.png" },
    { name: "দালাল / আত্মীয় / প্রতিবেশী", img: "chacha-stand.png" },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#FAF3E6", padding: 48 }}>
      <div
        style={{
          fontFamily: FONT,
          fontSize: 54,
          fontWeight: 800,
          color: "#2A1B0E",
          textAlign: "center",
          marginBottom: 36,
        }}
      >
        Character Sheet — মায়ের টিনের বাক্স (Locked Cast)
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 32,
          flex: 1,
        }}
      >
        {chars.map((c, idx) => (
          <div
            key={idx}
            style={{
              background: "#FFFFFF",
              border: "4px solid #3A2818",
              borderRadius: 24,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              padding: 20,
            }}
          >
            {c.img === "mitu-stand.png" ? (
              <MituPuppetSvg width={260} height={390} />
            ) : (
              <Img
                src={staticFile(`assets/characters/${c.img}`)}
                style={{ width: 260, height: 390, objectFit: "contain" }}
              />
            )}
            <div
              style={{
                fontFamily: FONT,
                fontSize: 32,
                fontWeight: 700,
                color: "#23170E",
                textAlign: "center",
              }}
            >
              {c.name}
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
