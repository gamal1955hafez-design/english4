/* art, part 6 — drawings for unit 6 (drawn here, never copied from a book) */
const BG6 = (c) => `<rect x="0" y="0" width="200" height="200" fill="${c}"/>`;
const GROUND6 = `<rect x="0" y="168" width="200" height="32" fill="${P.green}" opacity=".25"/>`;

/* ---------- a dress ---------- */
ART.dress = S(`${DEFS}${BG6("#FFF6F2")}
  <path d="M84,34 l32,0 l-4,10 l-24,0 z" fill="#DCE9F7" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M74,44 l52,0 l-6,32 l-40,0 z" fill="#BFD8EF" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M74,76 l40,0 l26,84 l-92,0 z" fill="#BFD8EF" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M94,76 l0,84" stroke="${P.ink}" stroke-width="2" opacity=".3"/>
  <path d="M62,150 q38,10 76,0" stroke="${P.ink}" stroke-width="2.6" fill="none"/>
  <path d="M74,44 l20,18 l20,-18" fill="none" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <circle cx="100" cy="98" r="4" fill="#FFFFFF" stroke="${P.ink}" stroke-width="2"/>
  <circle cx="100" cy="116" r="4" fill="#FFFFFF" stroke="${P.ink}" stroke-width="2"/>
`);

/* ---------- a closet full of dresses ---------- */
ART.closet = S(`${DEFS}${BG6("#FBF7FF")}
  <rect x="34" y="26" width="132" height="150" rx="8" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <rect x="44" y="36" width="112" height="130" rx="4" fill="#FFFDF8" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M52,40 l0,122" stroke="${P.ink}" stroke-width="4"/>
  <g stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round">
    <path d="M62,44 l6,-6 l6,6" fill="none"/><path d="M60,48 l20,0 l10,26 l-40,0 z" fill="#FF9AA6"/>
    <path d="M90,44 l6,-6 l6,6" fill="none"/><path d="M88,48 l20,0 l10,26 l-40,0 z" fill="#8CE0C9"/>
    <path d="M118,44 l6,-6 l6,6" fill="none"/><path d="M116,48 l20,0 l10,26 l-40,0 z" fill="#FFC53D"/>
    <path d="M144,44 l6,-6 l6,6" fill="none"/><path d="M142,48 l18,0 l9,26 l-36,0 z" fill="#9B7BF0"/>
  </g>
  <path d="M52,112 l96,0" stroke="${P.woodD}" stroke-width="5"/>
  <path d="M60,118 l0,44 M80,118 l0,44 M100,118 l0,44 M120,118 l0,44 M140,118 l0,44" stroke="${P.woodD}" stroke-width="4" opacity=".7"/>
  <circle cx="100" cy="158" r="4" fill="${P.sun}" stroke="${P.ink}" stroke-width="2"/>
`);

/* ---------- the playground ---------- */
ART.playground = S(`${DEFS}${BG6("#EFF8FF")}${GROUND6}
  <path d="M40,150 l0,-84 M96,150 l0,-84" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
  <path d="M30,66 l76,0" stroke="${P.ink}" stroke-width="7" stroke-linecap="round"/>
  <g stroke="${P.ink}" stroke-width="3"><path d="M52,70 l0,42"/><path d="M84,70 l0,42"/></g>
  <rect x="44" y="112" width="48" height="9" rx="4" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M126,58 l0,92 M160,58 l0,92" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
  <path d="M126,58 l-22,92" stroke="${P.sun}" stroke-width="12" stroke-linecap="round"/>
  <path d="M126,58 l-22,92" stroke="${P.ink}" stroke-width="2" opacity=".3"/>
  <path d="M104,150 l-6,14 M150,150 l-4,14" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/>
  <circle cx="176" cy="52" r="14" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
`);

/* ---------- competition: a trophy ---------- */
ART.trophy = S(`${DEFS}${BG6("#FFFBF0")}
  <path d="M62,44 l76,0 l-6,44 q-6,30 -32,30 q-26,0 -32,-30 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M62,54 q-24,2 -22,22 q2,18 24,18" fill="none" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/>
  <path d="M138,54 q24,2 22,22 q-2,18 -24,18" fill="none" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/>
  <rect x="92" y="116" width="16" height="24" fill="${P.sunD}" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="70" y="140" width="60" height="16" rx="6" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M100,58 l5,10 l11,2 l-8,8 l2,11 l-10,-6 l-10,6 l2,-11 l-8,-8 l11,-2 z" fill="#FFFFFF" opacity=".9"/>
  <path d="M100,168 l0,6" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>
`);

/* ---------- drawings pinned on the wall ---------- */
ART.drawings = S(`${DEFS}${BG6("#FDF6FF")}
  <rect x="0" y="0" width="200" height="200" fill="#F2EAFB"/>
  <g stroke="${P.ink}" stroke-width="2.2">
    <rect x="16" y="24" width="52" height="66" rx="3" fill="#FFFFFF"/>
    <path d="M34,34 l16,0 l-2,8 l-12,0 z" fill="#FF9AA6"/><path d="M32,42 l20,0 l9,34 l-38,0 z" fill="#FF9AA6"/>
    <rect x="76" y="18" width="52" height="66" rx="3" fill="#FFFFFF"/>
    <path d="M94,28 l16,0 l-2,8 l-12,0 z" fill="#8CE0C9"/><path d="M92,36 l20,0 l9,34 l-38,0 z" fill="#8CE0C9"/>
    <rect x="136" y="26" width="52" height="66" rx="3" fill="#FFFFFF"/>
    <path d="M154,36 l16,0 l-2,8 l-12,0 z" fill="#9B7BF0"/><path d="M152,44 l20,0 l9,34 l-38,0 z" fill="#9B7BF0"/>
    <rect x="30" y="106" width="52" height="66" rx="3" fill="#FFFFFF"/>
    <path d="M48,116 l16,0 l-2,8 l-12,0 z" fill="#FFC53D"/><path d="M46,124 l20,0 l9,34 l-38,0 z" fill="#FFC53D"/>
    <rect x="102" y="110" width="52" height="66" rx="3" fill="#FFFFFF"/>
    <path d="M120,120 l16,0 l-2,8 l-12,0 z" fill="#4A90E2"/><path d="M118,128 l20,0 l9,34 l-38,0 z" fill="#4A90E2"/>
  </g>
  <circle cx="42" cy="30" r="3" fill="${P.coral}"/><circle cx="102" cy="24" r="3" fill="${P.coral}"/>
  <circle cx="162" cy="32" r="3" fill="${P.coral}"/><circle cx="56" cy="112" r="3" fill="${P.coral}"/>
  <circle cx="128" cy="116" r="3" fill="${P.coral}"/>
`);

/* ---------- a medal ---------- */
ART.medal = S(`${DEFS}${BG6("#FFF7F0")}
  <path d="M76,20 l20,44 l-22,8 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M124,20 l-20,44 l22,8 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="100" cy="116" r="48" fill="${P.sun}" stroke="${P.ink}" stroke-width="3.4"/>
  <circle cx="100" cy="116" r="36" fill="#FFDF86" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M100,92 l8,16 l18,2 l-13,13 l4,18 l-17,-9 l-17,9 l4,-18 l-13,-13 l18,-2 z" fill="${P.sunD}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
`);

/* ---------- a letter ---------- */
ART.letter = S(`${DEFS}${BG6("#F2FAFF")}
  <rect x="30" y="52" width="140" height="96" rx="6" fill="#FFFFFF" stroke="${P.ink}" stroke-width="3"/>
  <path d="M30,58 l70,50 l70,-50" fill="none" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M30,146 l52,-44 M170,146 l-52,-44" stroke="${P.ink}" stroke-width="2.4" opacity=".5"/>
  <path d="M86,86 q14,-14 28,0 q-14,16 -28,0 z" fill="${P.coral}" opacity=".85"/>
  <path d="M52,160 l96,0" stroke="${P.ink}" stroke-width="2.4" stroke-dasharray="8 8" opacity=".4"/>
`);

/* ---------- announce: a megaphone ---------- */
ART.megaphone = S(`${DEFS}${BG6("#FFF4F0")}
  <path d="M56,84 l72,-38 l0,90 l-72,-38 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <rect x="34" y="82" width="24" height="34" rx="6" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M128,60 q26,18 0,62" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
  <path d="M142,48 q34,26 0,86" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round" opacity=".55"/>
  <rect x="70" y="120" width="26" height="30" rx="6" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M56,84 l0,52" stroke="${P.ink}" stroke-width="2.4"/>
`);

/* ---------- the winner ---------- */
ART.winner = S(`${DEFS}${BG6("#FFF9EC")}${GROUND6}
  ${kid({ x: 100, y: 182, shirt: P.sun, noSkirt: true, skin: P.skinA, style: "short", hair: P.hairB, skirt: P.blue })}
  <path d="M88,112 l10,18 M112,112 l-10,18" stroke="${P.coral}" stroke-width="5" stroke-linecap="round"/>
  <circle cx="100" cy="140" r="14" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M100,133 l3,6 l7,1 l-5,5 l1,7 l-6,-3 l-6,3 l1,-7 l-5,-5 l7,-1 z" fill="#FFDF86" stroke="${P.ink}" stroke-width="1.6"/>
  <path d="M40,60 l10,4 M34,78 l10,2" stroke="${P.sunD}" stroke-width="4" stroke-linecap="round"/>
  <path d="M160,58 l-10,4 M166,76 l-10,2" stroke="${P.sunD}" stroke-width="4" stroke-linecap="round"/>
`);

/* ---------- annoyed ---------- */
ART.annoyed = S(`${DEFS}${BG6("#FFF1F1")}
  <circle cx="100" cy="104" r="56" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M44,102 q4,-54 56,-54 q52,0 56,54 q-16,-30 -56,-30 q-40,0 -56,30 z" fill="${P.hairA}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M66,96 l20,6 M134,96 l-20,6" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>
  <circle cx="78" cy="108" r="5" fill="${P.ink}"/><circle cx="122" cy="108" r="5" fill="${P.ink}"/>
  <path d="M80,140 q20,-12 40,0" fill="none" stroke="${P.ink}" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M30,52 q-10,14 -4,24 M170,52 q10,14 4,24" stroke="${P.coral}" stroke-width="4" fill="none" stroke-linecap="round"/>
`);

/* ---------- an empty chair (absent) ---------- */
ART.emptyChair = S(`${DEFS}${BG6("#F5F6FB")}${GROUND6}
  <g opacity=".55" stroke-dasharray="7 6">
    <path d="M100,60 q22,0 22,24 q0,20 -22,20 q-22,0 -22,-20 q0,-24 22,-24 z" fill="none" stroke="${P.ink}" stroke-width="2.6"/>
    <path d="M100,104 q-26,6 -26,34 l52,0 q0,-28 -26,-34 z" fill="none" stroke="${P.ink}" stroke-width="2.6"/>
  </g>
  <rect x="56" y="120" width="88" height="12" rx="5" fill="${P.tealD}" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="44" y="76" width="12" height="52" rx="5" fill="${P.tealD}" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="56" y="132" width="10" height="34" rx="4" fill="${P.tealD}" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="134" y="132" width="10" height="34" rx="4" fill="${P.tealD}" stroke="${P.ink}" stroke-width="2.6"/>
`);

/* ---------- an expensive price tag ---------- */
ART.priceTag = S(`${DEFS}${BG6("#F2FFF9")}
  <path d="M96,30 l68,68 l-42,42 l-68,-68 z" fill="${P.mint}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="96" cy="56" r="9" fill="#FFFFFF" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M96,30 q-30,-8 -40,12" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M110,110 l30,30" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>
  <path d="M118,104 l24,24" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>
  <circle cx="120" cy="126" r="7" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.2"/>
`);

/* ---------- bullying: one child laughing, one sad ---------- */
ART.bullying = S(`${DEFS}${BG6("#FFF3F4")}${GROUND6}
  <g transform="translate(58,180) scale(.62)">
    <circle cx="0" cy="-106" r="25" fill="${P.skinA}" stroke="${P.ink}" stroke-width="2.8"/>
    <path d="M-26,-108 q4,-26 26,-26 q22,0 26,26 q-12,-14 -26,-14 q-14,0 -26,14 z" fill="${P.hairB}" stroke="${P.ink}" stroke-width="2.4"/>
    <circle cx="-8" cy="-108" r="3.4" fill="${P.ink}"/><circle cx="10" cy="-108" r="3.4" fill="${P.ink}"/>
    <ellipse cx="0" cy="-94" rx="9" ry="7" fill="#8A2B3A" stroke="${P.ink}" stroke-width="2.2"/>
    <rect x="-18" y="-80" width="36" height="42" rx="13" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.6"/>
    <path d="M-8,-36 l0,30 M8,-36 l0,30" stroke="${P.skinA}" stroke-width="10" stroke-linecap="round"/>
    <path d="M-18,-70 l-20,-16" stroke="${P.skinA}" stroke-width="9" stroke-linecap="round"/>
  </g>
  <g transform="translate(140,180) scale(.62)">
    <circle cx="0" cy="-106" r="25" fill="${P.skinB}" stroke="${P.ink}" stroke-width="2.8"/>
    <path d="M-26,-108 q4,-26 26,-26 q22,0 26,26 q-12,-14 -26,-14 q-14,0 -26,14 z" fill="${P.hairA}" stroke="${P.ink}" stroke-width="2.4"/>
    <circle cx="-8" cy="-106" r="3.4" fill="${P.ink}"/><circle cx="10" cy="-106" r="3.4" fill="${P.ink}"/>
    <path d="M-8,-92 q8,-6 16,0" fill="none" stroke="${P.ink}" stroke-width="2.8" stroke-linecap="round"/>
    <rect x="-18" y="-80" width="36" height="42" rx="13" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.6"/>
    <path d="M-8,-36 l0,30 M8,-36 l0,30" stroke="${P.skinB}" stroke-width="10" stroke-linecap="round"/>
  </g>
`);
