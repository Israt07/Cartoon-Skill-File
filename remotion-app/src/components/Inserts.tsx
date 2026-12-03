import React from "react";
import { interpolate, spring, useVideoConfig, useCurrentFrame } from "remotion";

const FONT = "'Nirmala UI', 'Noto Sans Bengali', 'Hind Siliguri', sans-serif";

export interface WordSpan {
  word: string;
  start: number;
  end: number;
}

export interface InsertSpec {
  type: string;
  title?: string;
  sub?: string;
  amount?: string;
  label?: string;
  line?: string;
  caller?: string;
  left?: string;
  right?: string;
  fill?: number;
  obj?: string;
  text?: string;
  items?: { icon: string; label: string }[];
  words?: WordSpan[];
}

export const InsertOverlay: React.FC<{
  insert: InsertSpec;
  localFrame: number;
  durationFrames: number;
  currentTimeSec: number;
}> = ({ insert, localFrame, currentTimeSec }) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const pop = spring({ frame: localFrame, fps, config: { damping: 13, stiffness: 160 } });

  if (insert.type === "hook_tin_box") {
    const dropY = interpolate(localFrame, [0, 14], [-350, 0], { extrapolateRight: "clamp" });
    return (
      <div
        style={{
          position: "absolute",
          top: 400,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          zIndex: 25,
        }}
      >
        <div style={{ transform: `translateY(${dropY}px) scale(${pop})` }}>
          <svg width={320} height={240} viewBox="0 0 320 240">
            <rect x={25} y={60} width={270} height={155} rx={12} fill="#8C5E3C" stroke="#2B1B10" strokeWidth={6} />
            <rect x={15} y={40} width={290} height={38} rx={10} fill="#A9744F" stroke="#2B1B10" strokeWidth={6} />
            <rect x={138} y={66} width={44} height={48} rx={8} fill="#E0B84D" stroke="#2B1B10" strokeWidth={5} />
            <circle cx={160} cy={88} r={7} fill="#2B1B10" />
            <rect x={55} y={115} width={210} height={68} rx={8} fill="#FFFDF6" stroke="#2B1B10" strokeWidth={4} />
          </svg>
        </div>
        {insert.amount && (
          <div
            style={{
              marginTop: -10,
              background: "#D43F3A",
              color: "#FFFFFF",
              fontFamily: FONT,
              fontWeight: 800,
              fontSize: 48,
              padding: "10px 32px",
              borderRadius: 18,
              border: "4px solid #FFFDF6",
              transform: `scale(${pop})`,
              boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
            }}
          >
            {insert.amount}
          </div>
        )}
      </div>
    );
  }

  if (insert.type === "icon_row" && insert.items) {
    return (
      <div
        style={{
          position: "absolute",
          top: 430,
          left: 50,
          right: 50,
          display: "flex",
          justifyContent: "center",
          gap: 28,
          zIndex: 28,
        }}
      >
        {insert.items.map((it, idx) => {
          const s = spring({ frame: Math.max(0, localFrame - idx * 8), fps, config: { damping: 14 } });
          return (
            <div
              key={idx}
              style={{
                width: 440,
                background: "#FFFDF6",
                border: "4px solid #2C1E14",
                borderRadius: 24,
                padding: "24px 18px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 14,
                transform: `scale(${s})`,
                boxShadow: "0 12px 28px rgba(0,0,0,0.35)",
              }}
            >
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: "50%",
                  background: "#F3E4CE",
                  border: "3px solid #8A5A32",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 38,
                  fontWeight: 800,
                  color: "#7A3B1E",
                }}
              >
                {idx === 0 ? "★" : "✦"}
              </div>
              <div style={{ fontFamily: FONT, fontSize: 48, fontWeight: 700, color: "#24170E", textAlign: "center" }}>
                {it.label}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if (insert.type === "measure_bar") {
    const pct = interpolate(localFrame, [0, 25], [0, (insert.fill ?? 0.6) * 100], { extrapolateRight: "clamp" });
    return (
      <div
        style={{
          position: "absolute",
          top: 400,
          left: 80,
          right: 80,
          background: "#FFFDF6",
          border: "4px solid #2A1C12",
          borderRadius: 22,
          padding: "24px 30px",
          zIndex: 28,
          boxShadow: "0 10px 26px rgba(0,0,0,0.3)",
        }}
      >
        <div style={{ fontFamily: FONT, fontSize: 48, fontWeight: 700, color: "#24170E", marginBottom: 16, textAlign: "center" }}>
          {insert.label}
        </div>
        <div style={{ width: "100%", height: 38, background: "#E6DAC8", borderRadius: 19, border: "3px solid #3A2818", overflow: "hidden" }}>
          <div style={{ width: `${pct}%`, height: "100%", background: "#C95A3A" }} />
        </div>
      </div>
    );
  }

  if (insert.type === "land_map") {
    const arrowProgress = interpolate(localFrame, [0, 30], [0, 1], { extrapolateRight: "clamp" });
    return (
      <div
        style={{
          position: "absolute",
          top: 320,
          left: 90,
          right: 90,
          background: "#F5EAD2",
          border: "5px solid #3A2818",
          borderRadius: 26,
          padding: "28px 32px",
          transform: `scale(${pop})`,
          boxShadow: "0 16px 40px rgba(0,0,0,0.45)",
          zIndex: 28,
        }}
      >
        <div style={{ fontFamily: FONT, fontSize: 48, fontWeight: 800, color: "#2A1B0E", textAlign: "center", marginBottom: 18 }}>
          বাবার জমি (মানচিত্র)
        </div>
        <svg width="100%" height={300} viewBox="0 0 800 300">
          <rect x={40} y={30} width={320} height={220} fill="#90B86C" stroke="#2D4A1E" strokeWidth={5} />
          <rect x={420} y={30} width={340} height={220} fill="#B8C894" stroke="#4D5E2C" strokeWidth={4} strokeDasharray="12 8" />
          <text x={200} y={145} textAnchor="middle" fontFamily="Nirmala UI, sans-serif" fontSize={36} fontWeight="bold" fill="#1B3010">
            বিক্রিত অংশ
          </text>
          <text x={590} y={145} textAnchor="middle" fontFamily="Nirmala UI, sans-serif" fontSize={32} fontWeight="bold" fill="#3B4722">
            বাকি জমি
          </text>
          {/* Animated red highlight arrow */}
          <line x1={80} y1={275} x2={80 + 240 * arrowProgress} y2={275} stroke="#D43F3A" strokeWidth={10} strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (insert.type === "calendar_slips") {
    const dates = ["১২ মার্চ", "১০ এপ্রিল", "১৪ মে", "১৮ জুন"];
    return (
      <div
        style={{
          position: "absolute",
          top: 360,
          left: 70,
          right: 70,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 22,
          zIndex: 28,
        }}
      >
        {dates.map((d, idx) => {
          const s = spring({ frame: Math.max(0, localFrame - idx * 7), fps, config: { damping: 14 } });
          return (
            <div
              key={idx}
              style={{
                width: 400,
                background: "#FAF0D7",
                border: "4px solid #593E25",
                borderRadius: 16,
                padding: "18px 24px",
                textAlign: "center",
                transform: `scale(${s}) rotate(${idx % 2 === 0 ? -2 : 2}deg)`,
                boxShadow: "0 10px 24px rgba(0,0,0,0.4)",
              }}
            >
              <div style={{ fontFamily: FONT, fontSize: 48, fontWeight: 700, color: "#2A1B0E" }}>{d}</div>
            </div>
          );
        })}
      </div>
    );
  }

  if (insert.type === "bank_slip") {
    return (
      <div
        style={{
          position: "absolute",
          top: 360,
          left: 90,
          right: 90,
          background: "#EEF5F0",
          border: "5px solid #254D36",
          borderRadius: 20,
          padding: "32px 36px",
          transform: `scale(${pop})`,
          boxShadow: "0 16px 40px rgba(0,0,0,0.5)",
          zIndex: 28,
        }}
      >
        <div style={{ fontFamily: FONT, fontSize: 48, fontWeight: 800, color: "#1A3D28", borderBottom: "3px solid #8BB59B", paddingBottom: 12, marginBottom: 18 }}>
          ব্যাংক টাকা জমার রসিদ
        </div>
        <div style={{ fontFamily: FONT, fontSize: 48, fontWeight: 700, color: "#26382C" }}>
          জমা: রাকিব — সঞ্চয় হিসাব
        </div>
      </div>
    );
  }

  if (insert.type === "envelope_rakib") {
    return (
      <div
        style={{
          position: "absolute",
          top: 380,
          left: 100,
          right: 100,
          background: "#FFFDF6",
          border: "5px solid #2A1C12",
          borderRadius: 22,
          padding: "56px 36px",
          textAlign: "center",
          transform: `scale(${pop})`,
          boxShadow: "0 18px 44px rgba(0,0,0,0.55)",
          zIndex: 28,
        }}
      >
        <svg width={180} height={110} viewBox="0 0 180 110" style={{ marginBottom: 20 }}>
          <rect x={6} y={6} width={168} height={98} rx={10} fill="#FAF5E8" stroke="#2A1C12" strokeWidth={5} />
          <polyline points="6,10 90,68 174,10" fill="none" stroke="#2A1C12" strokeWidth={5} />
        </svg>
        <div style={{ fontFamily: FONT, fontSize: 52, fontWeight: 800, color: "#1E140B" }}>
          আমার রাকিবের জন্য
        </div>
      </div>
    );
  }

  if (insert.type === "object_closeup") {
    return (
      <div
        style={{
          position: "absolute",
          top: 420,
          left: 80,
          right: 80,
          background: "#FFFDF6",
          border: "5px solid #2A1C12",
          borderRadius: 28,
          padding: "42px 36px",
          textAlign: "center",
          transform: `scale(${pop})`,
          boxShadow: "0 16px 40px rgba(0,0,0,0.55)",
          zIndex: 28,
        }}
      >
        <div style={{ fontFamily: FONT, fontSize: 50, fontWeight: 800, color: "#1E140B" }}>
          {insert.label}
        </div>
      </div>
    );
  }

  if (insert.type === "letter_karaoke" && insert.words) {
    return (
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 60,
          right: 60,
          background: "#FAF0D7",
          border: "5px solid #593E25",
          borderRadius: 22,
          padding: "32px 36px",
          boxShadow: "0 16px 42px rgba(0,0,0,0.55)",
          zIndex: 28,
        }}
      >
        <div
          style={{
            fontFamily: FONT,
            fontSize: 48,
            fontWeight: 800,
            color: "#7B4B24",
            borderBottom: "3px solid #C8B28E",
            paddingBottom: 10,
            marginBottom: 18,
          }}
        >
          {insert.title || "বাবার চিঠি"}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 14px", lineHeight: 1.45 }}>
          {insert.words.map((w, idx) => {
            const spoken = currentTimeSec >= w.start;
            const active = currentTimeSec >= w.start && currentTimeSec <= w.end + 0.12;
            return (
              <span
                key={idx}
                style={{
                  fontFamily: FONT,
                  fontSize: 48,
                  fontWeight: active ? 800 : 700,
                  color: active ? "#B3261E" : spoken ? "#1E1208" : "#9E8D74",
                  backgroundColor: active ? "rgba(255, 224, 130, 0.75)" : "transparent",
                  borderRadius: 8,
                  padding: "0 6px",
                }}
              >
                {w.word}
              </span>
            );
          })}
        </div>
      </div>
    );
  }

  if (insert.type === "end_card") {
    const fade = interpolate(localFrame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: fade,
          zIndex: 45,
        }}
      >
        <div
          style={{
            background: "#FFFDF6",
            border: "4px solid #2A1C12",
            borderRadius: 24,
            padding: "32px 84px",
            fontFamily: FONT,
            fontSize: 64,
            fontWeight: 800,
            color: "#1F140C",
            boxShadow: "0 16px 40px rgba(0,0,0,0.6)",
          }}
        >
          {insert.text || "সমাপ্ত"}
        </div>
      </div>
    );
  }

  return null;
};
