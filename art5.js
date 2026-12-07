/* art, part 5 — drawings for unit 5 (drawn here, never copied from a book) */
const BG5 = (c) => `<rect x="0" y="0" width="200" height="200" fill="${c}"/>`;
const GROUND5 = `<rect x="0" y="170" width="200" height="30" fill="${P.green}" opacity=".25"/>`;

/* a hard hat sitting on a head whose centre is (100,79) */
const hardHat = (c, stripe) => `<g>
  <path d="M62,82 a38,38 0 0 1 76,0 z" fill="${c}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <rect x="54" y="79" width="92" height="11" rx="5.5" fill="${c}" stroke="${P.ink}" stroke-width="3"/>
  ${stripe ? `<path d="M100,46 l0,34" stroke="${stripe}" stroke-width="5"/>` : ""}
</g>`;
const cap = (c) => `<g>
  <path d="M70,80 a30,26 0 0 1 60,0 z" fill="${c}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M66,80 q34,12 68,0 l0,7 q-34,12 -68,0 z" fill="${c}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <circle cx="100" cy="60" r="4" fill="${P.sun}" stroke="${P.ink}" stroke-width="2"/>
</g>`;
const whiteCoat = `<g>
  <path d="M78,104 l0,50 l44,0 l0,-50 z" fill="#FFFFFF" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M100,104 l0,50" stroke="${P.ink}" stroke-width="2" opacity=".5"/>
  <circle cx="112" cy="120" r="3.4" fill="${P.ink}" opacity=".7"/>
  <circle cx="112" cy="132" r="3.4" fill="${P.ink}" opacity=".7"/>
</g>`;

/* ---------- doctor ---------- */
ART.doctor = S(`${DEFS}${BG5("#F3F8FF")}${GROUND5}
  ${kid({ x: 100, y: 185, shirt: "#F2F7FF", noSkirt: true, skin: P.skinB, style: "short", hair: P.hairA, skirt: P.blue })}
  <path d="M78,104 l0,48 l44,0 l0,-48" fill="none" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M88,104 l12,14 l12,-14" fill="none" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <circle cx="112" cy="128" r="3.2" fill="${P.ink}" opacity=".55"/>
  <circle cx="112" cy="139" r="3.2" fill="${P.ink}" opacity=".55"/>
  <path d="M86,106 q-9,20 4,24 q10,3 12,-7" fill="none" stroke="${P.ink}" stroke-width="3.2" stroke-linecap="round"/>
  <circle cx="102" cy="126" r="6" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M102,132 q7,9 15,11" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
`);

/* ---------- engineer ---------- */
ART.engineer = S(`${DEFS}${BG5("#FFF8E6")}${GROUND5}
  ${kid({ x: 100, y: 185, shirt: P.blue, noSkirt: true, skin: P.skinA, style: "short", hair: P.hairB, skirt: P.blueD })}
  ${hardHat(P.sun, "#FFFFFF")}
  <rect x="118" y="112" width="46" height="34" rx="4" fill="#EAF3FF" stroke="${P.ink}" stroke-width="2.6" transform="rotate(-6 141 129)"/>
  <path d="M126,122 l30,-2 M126,130 l30,-2 M126,138 l20,-1" stroke="${P.blue}" stroke-width="2.2" transform="rotate(-6 141 129)"/>
  <rect x="46" y="126" width="34" height="8" rx="3" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.2" transform="rotate(-20 63 130)"/>
`);

/* ---------- firefighter ---------- */
ART.firefighter = S(`${DEFS}${BG5("#FFF1EE")}${GROUND5}
  ${kid({ x: 100, y: 185, shirt: "#3B4A6B", noSkirt: true, skin: P.skinB, style: "short", hair: P.hairA, skirt: "#2F3A55" })}
  ${hardHat(P.sun, "#E85C6E")}
  <path d="M84,112 l0,32 M100,112 l0,32 M116,112 l0,32" stroke="${P.sun}" stroke-width="6" stroke-linecap="round"/>
  <path d="M132,120 q26,4 22,26 q-2,16 -18,14" fill="none" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/>
  <path d="M132,120 q26,4 22,26 q-2,16 -18,14" fill="none" stroke="${P.coral}" stroke-width="2.4" stroke-linecap="round"/>
  <circle cx="136" cy="160" r="4" fill="${P.blue}" stroke="${P.ink}" stroke-width="2"/>
`);

/* ---------- police officer ---------- */
ART.policeOfficer = S(`${DEFS}${BG5("#F2F5FF")}${GROUND5}
  ${kid({ x: 100, y: 185, shirt: "#2B3A67", noSkirt: true, skin: P.skinA, style: "short", hair: P.hairA, skirt: "#22305A" })}
  ${cap("#1F2A4D")}
  <path d="M100,104 l0,44" stroke="#1F2A4D" stroke-width="2.6"/>
  <path d="M88,116 l0,26 M112,116 l0,26" stroke="${P.sun}" stroke-width="3" opacity=".8"/>
  <path d="M104,112 l5,8 l-5,8 l-5,-8 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="1.8"/>
`);

/* ---------- carpenter ---------- */
ART.carpenter = S(`${DEFS}${BG5("#FFF7EA")}${GROUND5}
  ${kid({ x: 100, y: 185, shirt: "#E9D3B4", noSkirt: true, skin: P.skinB, style: "short", hair: P.hairB, skirt: P.woodD })}
  <rect x="80" y="112" width="40" height="34" rx="4" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M86,122 l28,0 M86,132 l28,0" stroke="${P.woodD}" stroke-width="2.4"/>
  <rect x="120" y="96" width="8" height="46" rx="3" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.4" transform="rotate(16 124 119)"/>
  <rect x="118" y="86" width="26" height="14" rx="4" fill="#9AA3B2" stroke="${P.ink}" stroke-width="2.4" transform="rotate(16 131 93)"/>
  <path d="M48,150 l34,0" stroke="${P.woodD}" stroke-width="7" stroke-linecap="round"/>
`);

/* ---------- photographer's camera ---------- */
ART.camera = S(`${DEFS}${BG5("#EFFBF7")}${GROUND5}
  <rect x="34" y="70" width="132" height="86" rx="14" fill="#3B4A6B" stroke="${P.ink}" stroke-width="3"/>
  <path d="M74,70 l8,-16 l36,0 l8,16 z" fill="#2F3A55" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="100" cy="113" r="34" fill="#EAF3FF" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="100" cy="113" r="22" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="100" cy="113" r="11" fill="#2E2745"/>
  <circle cx="92" cy="105" r="5" fill="#FFFFFF" opacity=".85"/>
  <circle cx="150" cy="86" r="6" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.2"/>
  <rect x="44" y="84" width="18" height="10" rx="3" fill="${P.coral}" stroke="${P.ink}" stroke-width="2"/>
`);

/* ---------- microphone (voice-over actor) ---------- */
ART.microphone = S(`${DEFS}${BG5("#F6F1FF")}${GROUND5}
  <path d="M100,40 a24,24 0 0 1 24,24 l0,26 a24,24 0 0 1 -48,0 l0,-26 a24,24 0 0 1 24,-24 z" fill="#5B6480" stroke="${P.ink}" stroke-width="3"/>
  <path d="M84,60 l32,0 M84,72 l32,0 M84,84 l32,0" stroke="#8E97B0" stroke-width="3"/>
  <path d="M64,84 q0,40 36,40 q36,0 36,-40" fill="none" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>
  <path d="M100,124 l0,26" stroke="${P.ink}" stroke-width="5"/>
  <rect x="72" y="150" width="56" height="12" rx="6" fill="#3B4A6B" stroke="${P.ink}" stroke-width="3"/>
  <path d="M140,50 q12,-8 20,2 M144,64 q10,-6 16,2" fill="none" stroke="${P.purple}" stroke-width="3" stroke-linecap="round"/>
`);

/* ---------- hand puppet ---------- */
ART.puppet = S(`${DEFS}${BG5("#FFF6F8")}${GROUND5}
  <path d="M100,54 q-30,0 -30,30 l0,18 l60,0 l0,-18 q0,-30 -30,-30 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="82" cy="70" r="5.4" fill="#FFF"/><circle cx="118" cy="70" r="5.4" fill="#FFF"/>
  <circle cx="82" cy="70" r="2.6" fill="${P.ink}"/><circle cx="118" cy="70" r="2.6" fill="${P.ink}"/>
  <path d="M86,88 q14,12 28,0 q-14,4 -28,0 z" fill="#7A2434" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M70,102 l-14,44 l88,0 l-14,-44" fill="${P.sun}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M62,146 l76,0 l6,20 l-88,0 z" fill="${P.teal}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M100,40 l0,-14" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="100" cy="22" r="6" fill="${P.purple}" stroke="${P.ink}" stroke-width="2.4"/>
`);

/* ---------- origami: a folded paper nurse's uniform ---------- */
ART.origami = S(`${DEFS}${BG5("#F4FBFF")}${GROUND5}
  <path d="M34,54 l116,-8 l10,112 l-116,8 z" fill="#DCEBFF" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M92,50 l0,112 M36,110 l114,-8" stroke="${P.blue}" stroke-width="2" stroke-dasharray="6 6" opacity=".7"/>
  <path d="M74,92 l52,-4 l14,66 l-80,6 z" fill="#FFFFFF" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M100,90 l0,70" stroke="${P.ink}" stroke-width="2" opacity=".4"/>
  <path d="M78,92 l22,18 l22,-20" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M84,60 l34,-3 l4,20 l-34,3 z" fill="#FFFFFF" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M118,57 l0,20" stroke="${P.coral}" stroke-width="3"/>
  <g stroke="${P.coral}" stroke-width="4" stroke-linecap="round"><path d="M112,126 l14,-1"/><path d="M119,120 l0,12"/></g>
  <path d="M60,152 l80,-6" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>
`);
/* ---------- fire truck ---------- */
ART.fireTruck = S(`${DEFS}${BG5("#FFF3F0")}
  <rect x="0" y="150" width="200" height="50" fill="#D9D2C6"/>
  <path d="M0,150 l200,0" stroke="${P.ink}" stroke-width="2.4"/>
  <rect x="22" y="86" width="118" height="58" rx="8" fill="#E8503F" stroke="${P.ink}" stroke-width="3"/>
  <rect x="140" y="104" width="44" height="40" rx="8" fill="#E8503F" stroke="${P.ink}" stroke-width="3"/>
  <path d="M144,110 l34,0 l0,16 l-34,0 z" fill="#CFE9FF" stroke="${P.ink}" stroke-width="2.4"/>
  <rect x="34" y="96" width="34" height="12" rx="3" fill="#CFE9FF" stroke="${P.ink}" stroke-width="2.2"/>
  <rect x="30" y="72" width="46" height="12" rx="6" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M30,84 l0,-8 M76,84 l0,-8" stroke="${P.ink}" stroke-width="2.4"/>
  <rect x="22" y="118" width="118" height="10" fill="#FFFFFF" opacity=".85"/>
  <circle cx="58" cy="146" r="17" fill="#3B4A6B" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="58" cy="146" r="7" fill="#D9D2C6" stroke="${P.ink}" stroke-width="2.2"/>
  <circle cx="158" cy="146" r="17" fill="#3B4A6B" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="158" cy="146" r="7" fill="#D9D2C6" stroke="${P.ink}" stroke-width="2.2"/>
  <path d="M96,100 l0,26 M84,113 l24,0" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
`);

/* ---------- phonics: silent e ---------- */
ART.cube = S(`${DEFS}${BG5("#F6F1FF")}
  <path d="M58,74 l84,0 l0,84 l-84,0 z" fill="${P.teal}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M58,74 l26,-24 l84,0 l-26,24 z" fill="#9BEBDD" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M142,74 l26,-24 l0,84 l-26,24 z" fill="${P.tealD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M58,74 l26,-24 l84,0 l-26,24 z" fill="#9BEBDD" opacity=".6"/>
`);

ART.slide = S(`${DEFS}${BG5("#F1F8FF")}${GROUND5}
  <path d="M150,58 l0,104 M170,58 l0,104" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
  <path d="M150,76 l20,0 M150,94 l20,0 M150,112 l20,0 M150,130 l20,0 M150,148 l20,0" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>
  <path d="M150,58 l-92,84" stroke="${P.sun}" stroke-width="15" stroke-linecap="round"/>
  <path d="M150,58 l-92,84" stroke="${P.ink}" stroke-width="2" stroke-linecap="round" opacity=".3"/>
  <path d="M56,144 l-10,18 M104,106 l-7,26" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/>
  <path d="M42,164 l36,0" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/>
  <circle cx="50" cy="132" r="10" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.6"/>
`);

ART.stone = S(`${DEFS}${BG5("#F7F7F2")}${GROUND5}
  <path d="M34,154 l8,-30 l22,-26 l34,-10 l30,10 l24,26 l6,30 z" fill="#9AA3B2" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M64,98 l18,22 l-24,10 z" fill="#BCC4D1" stroke="${P.ink}" stroke-width="2" stroke-linejoin="round"/>
  <path d="M126,88 l-14,26 l22,16 z" fill="#BCC4D1" stroke="${P.ink}" stroke-width="2" stroke-linejoin="round"/>
  <path d="M82,120 l14,20 l-20,14" fill="none" stroke="${P.ink}" stroke-width="2" opacity=".45"/>
  <circle cx="160" cy="150" r="7" fill="#BCC4D1" stroke="${P.ink}" stroke-width="2.2"/>
`);

ART.gate = S(`${DEFS}${BG5("#F1FBF4")}${GROUND5}
  <rect x="34" y="60" width="12" height="106" rx="5" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="154" y="60" width="12" height="106" rx="5" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="46" y="80" width="108" height="12" rx="4" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="46" y="120" width="108" height="12" rx="4" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M62,92 l0,28 M84,92 l0,28 M106,92 l0,28 M128,92 l0,28" stroke="${P.wood}" stroke-width="9"/>
  <path d="M62,92 l0,28 M84,92 l0,28 M106,92 l0,28 M128,92 l0,28" stroke="${P.ink}" stroke-width="2" opacity=".35"/>
  <circle cx="146" cy="108" r="6" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.4"/>
`);

ART.rope = S(`${DEFS}${BG5("#FFFBF0")}${GROUND5}
  <ellipse cx="100" cy="118" rx="52" ry="40" fill="none" stroke="${P.wood}" stroke-width="16"/>
  <ellipse cx="100" cy="118" rx="52" ry="40" fill="none" stroke="${P.ink}" stroke-width="2" opacity=".35"/>
  <ellipse cx="100" cy="118" rx="30" ry="22" fill="none" stroke="${P.wood}" stroke-width="14"/>
  <path d="M148,132 q26,10 24,34" fill="none" stroke="${P.wood}" stroke-width="12" stroke-linecap="round"/>
  <path d="M148,132 q26,10 24,34" fill="none" stroke="${P.ink}" stroke-width="2" opacity=".35"/>
  <path d="M168,166 l6,14" stroke="${P.ink}" stroke-width="7" stroke-linecap="round"/>
`);

ART.flute = S(`${DEFS}${BG5("#FBF6FF")}
  <rect x="40" y="86" width="120" height="22" rx="11" fill="${P.wood}" stroke="${P.ink}" stroke-width="3" transform="rotate(-12 100 97)"/>
  <g fill="${P.ink}" transform="rotate(-12 100 97)">
    <circle cx="66" cy="97" r="4"/><circle cx="86" cy="97" r="4"/><circle cx="106" cy="97" r="4"/><circle cx="126" cy="97" r="4"/>
  </g>
  <rect x="146" y="88" width="22" height="18" rx="9" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.6" transform="rotate(-12 100 97)"/>
  <path d="M34,128 q18,-14 36,-4 M30,144 q22,-16 44,-4" stroke="${P.purple}" stroke-width="3" fill="none" stroke-linecap="round"/>
`);

ART.face = S(`${DEFS}${BG5("#FFF6F0")}
  <circle cx="100" cy="100" r="60" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M40,98 q4,-58 60,-58 q56,0 60,58 q-18,-32 -60,-32 q-42,0 -60,32 z" fill="${P.hairA}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="78" cy="104" r="6" fill="${P.ink}"/><circle cx="122" cy="104" r="6" fill="${P.ink}"/>
  <circle cx="80" cy="102" r="2" fill="#FFF"/><circle cx="124" cy="102" r="2" fill="#FFF"/>
  <path d="M76,128 q24,18 48,0" fill="none" stroke="${P.ink}" stroke-width="3.4" stroke-linecap="round"/>
  <circle cx="60" cy="122" r="8" fill="${P.rose}" opacity=".55"/>
  <circle cx="140" cy="122" r="8" fill="${P.rose}" opacity=".55"/>
`);

/* ---------- firefighter helmet ---------- */
ART.helmet = S(`${DEFS}${BG5("#FFF8E6")}
  <path d="M52,118 a48,48 0 0 1 96,0 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M100,70 l0,48" stroke="${P.coral}" stroke-width="7"/>
  <path d="M46,118 q54,14 108,0 l0,12 q-54,16 -108,0 z" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3.2" stroke-linejoin="round"/>
  <path d="M40,128 q-8,22 4,36 l18,-8 q-8,-14 -4,-28 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M160,128 q8,22 -4,36 l-18,-8 q8,-14 4,-28 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <circle cx="100" cy="96" r="12" fill="#FFFFFF" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M100,88 l0,16 M92,96 l16,0" stroke="${P.coral}" stroke-width="4" stroke-linecap="round"/>
`);

/* ---------- ladder ---------- */
ART.ladder = S(`${DEFS}${BG5("#F2F5FF")}${GROUND5}
  <g transform="rotate(-10 100 110)">
    <rect x="58" y="34" width="12" height="126" rx="6" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.8"/>
    <rect x="130" y="34" width="12" height="126" rx="6" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.8"/>
    <g stroke="${P.wood}" stroke-width="10" stroke-linecap="round">
      <path d="M68,52 l62,0"/><path d="M68,76 l62,0"/><path d="M68,100 l62,0"/><path d="M68,124 l62,0"/><path d="M68,148 l62,0"/>
    </g>
    <g stroke="${P.ink}" stroke-width="1.6" opacity=".3">
      <path d="M68,52 l62,0"/><path d="M68,76 l62,0"/><path d="M68,100 l62,0"/><path d="M68,124 l62,0"/><path d="M68,148 l62,0"/>
    </g>
  </g>
`);
