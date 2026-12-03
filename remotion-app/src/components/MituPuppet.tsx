import React from "react";

// Locked Mitu girl puppet (600x900 coordinate space, matching assets/characters/*.png)
// Features: warm tan skin #EAC9A3, 3 eyelashes per eye, segmented black braid, girl's dress (teal/pink), dark-brown outline #3A2618
export const MituPuppetSvg: React.FC<{ width: number; height: number }> = ({ width, height }) => (
  <svg width={width} height={height} viewBox="0 0 600 900" style={{ overflow: "visible" }}>
    {/* Segmented braid (বেণী) hanging down left side */}
    <g fill="#1F1B18" stroke="#120F0D" strokeWidth={5}>
      <circle cx={195} cy={365} r={22} />
      <circle cx={186} cy={405} r={20} />
      <circle cx={179} cy={443} r={18} />
      <circle cx={174} cy={479} r={16} />
      <circle cx={171} cy={512} r={13} />
      {/* Ribbon tie */}
      <rect x={161} y={523} width={20} height={10} rx={4} fill="#E05A7A" stroke="#3A2618" strokeWidth={3} />
    </g>

    {/* Legs */}
    <line x1={262} y1={720} x2={262} y2={845} stroke="#231F20" strokeWidth={18} strokeLinecap="round" />
    <line x1={338} y1={720} x2={338} y2={845} stroke="#231F20" strokeWidth={18} strokeLinecap="round" />
    <ellipse cx={255} cy={852} rx={26} ry={12} fill="#1E1B18" />
    <ellipse cx={345} cy={852} rx={26} ry={12} fill="#1E1B18" />

    {/* Arms */}
    <line x1={215} y1={445} x2={175} y2={595} stroke="#EAC9A3" strokeWidth={22} strokeLinecap="round" />
    <line x1={215} y1={445} x2={175} y2={595} stroke="#3A2618" strokeWidth={26} strokeLinecap="round" opacity={0.18} />
    <circle cx={172} cy={602} r={16} fill="#EAC9A3" stroke="#3A2618" strokeWidth={5} />

    <line x1={385} y1={445} x2={425} y2={595} stroke="#EAC9A3" strokeWidth={22} strokeLinecap="round" />
    <circle cx={428} cy={602} r={16} fill="#EAC9A3" stroke="#3A2618" strokeWidth={5} />

    {/* Girl's Dress / Frock */}
    <path
      d="M225,422 L375,422 L415,735 L185,735 Z"
      fill="#D95F84"
      stroke="#3A2618"
      strokeWidth={7}
      strokeLinejoin="round"
    />
    {/* Dress collar & hem accent */}
    <path d="M250,422 Q300,462 350,422" fill="none" stroke="#FFF4D6" strokeWidth={8} />
    <line x1={192} y1={705} x2={408} y2={705} stroke="#FFF4D6" strokeWidth={9} />

    {/* Ears */}
    <circle cx={175} cy={312} r={24} fill="#EAC9A3" stroke="#3A2618" strokeWidth={6} />
    <circle cx={425} cy={312} r={24} fill="#EAC9A3" stroke="#3A2618" strokeWidth={6} />

    {/* Big Head (40-45% of total height) */}
    <rect
      x={178}
      y={145}
      width={244}
      height={275}
      rx={118}
      fill="#EAC9A3"
      stroke="#3A2618"
      strokeWidth={7}
    />

    {/* Hair cap + parting */}
    <path
      d="M180,255 C180,165 230,138 300,138 C370,138 420,165 420,255 C390,220 350,205 300,215 C250,205 210,220 180,255 Z"
      fill="#1F1B18"
      stroke="#3A2618"
      strokeWidth={6}
    />

    {/* Eyes + 3 mandatory eyelashes per outer corner */}
    <g>
      <ellipse cx={250} cy={285} rx={32} ry={38} fill="#FFFFFF" stroke="#3A2618" strokeWidth={6} />
      <circle cx={255} cy={288} r={14} fill="#1E1B18" />
      <circle cx={259} cy={283} r={4} fill="#FFFFFF" />
      {/* Left outer eyelashes */}
      <line x1={222} y1={266} x2={202} y2={255} stroke="#3A2618" strokeWidth={5} strokeLinecap="round" />
      <line x1={219} y1={278} x2={198} y2={275} stroke="#3A2618" strokeWidth={5} strokeLinecap="round" />
      <line x1={220} y1={291} x2={200} y2={294} stroke="#3A2618" strokeWidth={5} strokeLinecap="round" />

      <ellipse cx={350} cy={285} rx={32} ry={38} fill="#FFFFFF" stroke="#3A2618" strokeWidth={6} />
      <circle cx={345} cy={288} r={14} fill="#1E1B18" />
      <circle cx={349} cy={283} r={4} fill="#FFFFFF" />
      {/* Right outer eyelashes */}
      <line x1={378} y1={266} x2={398} y2={255} stroke="#3A2618" strokeWidth={5} strokeLinecap="round" />
      <line x1={381} y1={278} x2={402} y2={275} stroke="#3A2618" strokeWidth={5} strokeLinecap="round" />
      <line x1={380} y1={291} x2={400} y2={294} stroke="#3A2618" strokeWidth={5} strokeLinecap="round" />
    </g>

    {/* Brows */}
    <path d="M225,235 Q250,226 274,235" fill="none" stroke="#3A2618" strokeWidth={6} strokeLinecap="round" />
    <path d="M326,235 Q350,226 375,235" fill="none" stroke="#3A2618" strokeWidth={6} strokeLinecap="round" />

    {/* Nose & Mouth */}
    <path d="M300,295 L293,322 L306,325" fill="none" stroke="#3A2618" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M276,356 Q300,368 324,356" fill="none" stroke="#3A2618" strokeWidth={6} strokeLinecap="round" />
  </svg>
);
