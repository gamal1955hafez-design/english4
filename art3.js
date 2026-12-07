/* art, part 3 — drawings for unit 2 (My Community) */
const BG = (c) => `<rect x="0" y="0" width="200" height="200" fill="${c}"/>`;

/* ---------- unit icon: a community of houses ---------- */
ART.community = S(`${DEFS}${BG("#F2F8FF")}
  <circle cx="164" cy="38" r="16" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="0" y="158" width="200" height="42" fill="${P.green}" opacity=".35"/>
  <path d="M22,104 l30,-26 l30,26 l0,54 l-60,0 z" fill="${P.cream}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M16,106 l36,-32 l36,32" fill="${P.coral}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <rect x="40" y="126" width="20" height="32" rx="3" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M110,86 l36,-30 l36,30 l0,72 l-72,0 z" fill="${P.white}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M102,88 l44,-38 l44,38" fill="${P.teal}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <rect x="128" y="106" width="20" height="20" rx="3" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.4"/>
  <rect x="128" y="134" width="20" height="24" rx="3" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.4"/>
`);

/* ---------- volunteering: a giving hand with a heart ---------- */
ART.volunteer = S(`${DEFS}${BG("#FFF3F1")}
  <path d="M60,196 q-6,-40 6,-62 q4,-8 12,-4 l6,4 l0,-30 q0,-9 9,-9 q9,0 9,9 l0,24 l0,-30 q0,-9 9,-9 q9,0 9,9 l0,32 l0,-24 q0,-9 9,-9 q9,0 9,9 l0,40 q0,30 -8,48 z" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M100,86 q0,-18 16,-18 q16,0 16,16 q0,16 -32,34 q-32,-18 -32,-34 q0,-16 16,-16 q16,0 16,18 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.8" transform="translate(0,-42) scale(.86) translate(16,16)"/>
  <path d="M28,150 l18,-8 M24,168 l18,-6 M30,132 l16,-10" stroke="${P.ink}" stroke-width="3" stroke-linecap="round" opacity=".45"/>
`);

/* ---------- clean: a broom sweeping ---------- */
ART.broom = S(`${DEFS}${BG("#FFF9EC")}
  <g transform="rotate(18 100 100)">
    <rect x="94" y="20" width="12" height="96" rx="6" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.8"/>
    <path d="M70,112 l60,0 l14,58 l-88,0 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
    <g stroke="${P.woodD}" stroke-width="2.4">
      <path d="M82,120 l-4,46"/><path d="M94,120 l-1,48"/><path d="M106,120 l1,48"/><path d="M118,120 l4,46"/>
    </g>
  </g>
  <circle cx="44" cy="150" r="6" fill="${P.ink}" opacity=".25"/>
  <circle cx="150" cy="140" r="5" fill="${P.ink}" opacity=".25"/>
  <circle cx="160" cy="160" r="4" fill="${P.ink}" opacity=".25"/>
`);

/* ---------- plant: a seedling in soil ---------- */
ART.seedling = S(`${DEFS}${BG("#F1FAF0")}
  <path d="M40,150 q60,-16 120,0 l0,34 q-60,14 -120,0 z" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M100,150 l0,-52" stroke="${P.greenD}" stroke-width="6" stroke-linecap="round"/>
  <path d="M100,116 q-30,-6 -34,-30 q30,-2 34,30 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M100,100 q30,-8 34,-32 q-30,-2 -34,32 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M100,98 l0,-26" stroke="${P.ink}" stroke-width="1.8" opacity=".35"/>
  <path d="M40,150 q60,-16 120,0" fill="none" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M64,166 q10,4 20,0 M116,172 q10,4 20,0" stroke="${P.woodD}" stroke-width="2.4" stroke-linecap="round"/>
`);

/* ---------- feed: a full bowl with a bone ---------- */
ART.feedBowl = S(`${DEFS}${BG("#FFF6EC")}
  <path d="M44,110 l112,0 q-6,52 -56,52 q-50,0 -56,-52 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <ellipse cx="100" cy="110" rx="56" ry="13" fill="${P.white}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="80" cy="106" r="7" fill="${P.woodD}"/><circle cx="100" cy="103" r="7" fill="${P.coral}"/>
  <circle cx="120" cy="106" r="7" fill="${P.woodD}"/><circle cx="90" cy="96" r="6" fill="${P.sun}"/>
  <circle cx="110" cy="95" r="6" fill="${P.coral}"/>
  <g transform="rotate(-18 100 40)">
    <rect x="56" y="30" width="88" height="14" rx="7" fill="${P.cream}" stroke="${P.ink}" stroke-width="2.8"/>
    <circle cx="56" cy="30" r="9" fill="${P.cream}" stroke="${P.ink}" stroke-width="2.8"/>
    <circle cx="56" cy="44" r="9" fill="${P.cream}" stroke="${P.ink}" stroke-width="2.8"/>
    <circle cx="144" cy="30" r="9" fill="${P.cream}" stroke="${P.ink}" stroke-width="2.8"/>
    <circle cx="144" cy="44" r="9" fill="${P.cream}" stroke="${P.ink}" stroke-width="2.8"/>
  </g>
`);

/* ---------- collect: a box of clothes ---------- */
ART.clothesBox = S(`${DEFS}${BG("#F4F1FF")}
  <path d="M46,92 l108,0 l10,86 l-128,0 z" fill="${P.wood}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M40,92 l120,0 l0,-14 l-120,0 z" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M74,78 l0,-16 q0,-10 10,-10 l32,0 q10,0 10,10 l0,16" fill="none" stroke="${P.ink}" stroke-width="3"/>
  <path d="M74,80 l0,-20 l-14,6 l-6,-10 l18,-8 l56,0 l18,8 l-6,10 l-14,-6 l0,20 z" fill="${P.teal}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M86,48 q14,12 28,0" fill="none" stroke="${P.ink}" stroke-width="2.2"/>
  <path d="M78,66 l44,0" stroke="${P.ink}" stroke-width="2" opacity=".35"/>
  <path d="M84,120 l0,40 M116,120 l0,40" stroke="${P.woodD}" stroke-width="2.6"/>
  <rect x="88" y="112" width="24" height="16" rx="4" fill="${P.white}" stroke="${P.ink}" stroke-width="2.2"/>
`);

/* ---------- neighbour: two houses side by side ---------- */
ART.neighbourHouses = S(`${DEFS}${BG("#EFF8FF")}
  <rect x="0" y="156" width="200" height="44" fill="${P.green}" opacity=".3"/>
  <path d="M20,96 l40,-30 l40,30 l0,60 l-80,0 z" fill="${P.cream}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M14,98 l46,-36 l46,36" fill="${P.coral}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <rect x="34" y="112" width="20" height="20" rx="3" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.2"/>
  <rect x="62" y="126" width="18" height="30" rx="3" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.2"/>
  <path d="M108,86 l38,-28 l38,28 l0,70 l-76,0 z" fill="${P.white}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M102,88 l44,-34 l44,34" fill="${P.teal}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <rect x="122" y="104" width="18" height="18" rx="3" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.2"/>
  <rect x="148" y="104" width="18" height="18" rx="3" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.2"/>
  <rect x="136" y="132" width="18" height="24" rx="3" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.2"/>
  <path d="M98,156 l0,-18 M104,156 l0,-18 M110,156 l0,-18" stroke="${P.woodD}" stroke-width="2.2"/>
`);

/* ---------- traffic: cars nose to tail ---------- */
ART.traffic = S(`${DEFS}${BG("#EFF3FA")}
  <path d="M0,150 l200,0 l0,50 l-200,0 z" fill="#5B6270"/>
  <path d="M0,166 l26,0 M40,166 l26,0 M80,166 l26,0 M120,166 l26,0 M160,166 l26,0" stroke="${P.white}" stroke-width="3" opacity=".8"/>
  <g>
    <path d="M18,150 l0,-22 l14,0 l10,-18 l44,0 l10,18 l14,0 l0,22 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
    <rect x="46" y="116" width="26" height="14" rx="3" fill="#CFE7FF" stroke="${P.ink}" stroke-width="2"/>
    <circle cx="44" cy="152" r="9" fill="${P.ink}"/><circle cx="96" cy="152" r="9" fill="${P.ink}"/>
  </g>
  <g>
    <path d="M112,150 l0,-20 l12,0 l9,-16 l40,0 l9,16 l12,0 l0,20 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
    <rect x="136" y="120" width="24" height="12" rx="3" fill="#CFE7FF" stroke="${P.ink}" stroke-width="2"/>
    <circle cx="134" cy="152" r="8" fill="${P.ink}"/><circle cx="182" cy="152" r="8" fill="${P.ink}"/>
  </g>
  <rect x="84" y="34" width="16" height="60" rx="6" fill="${P.ink}"/>
  <circle cx="92" cy="30" r="14" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="92" cy="56" r="13" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="92" cy="82" r="13" fill="${P.green}" stroke="${P.ink}" stroke-width="2.6"/>
`);

/* ---------- trash: litter on the ground ---------- */
ART.trash = S(`${DEFS}${BG("#F3F7F1")}
  <path d="M0,140 q100,-18 200,0 l0,60 l-200,0 z" fill="#D9E2D3"/>
  <path d="M52,138 l34,-30 l26,14 l-22,24 z" fill="${P.white}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M56,132 l26,-20 M66,136 l24,-18" stroke="${P.ink}" stroke-width="1.8" opacity=".5"/>
  <path d="M108,120 q16,-16 26,0 q10,16 -6,22 q-16,6 -20,-22 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M118,110 q-6,-10 4,-14" fill="none" stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M140,146 l16,-6 l10,10 l-4,14 l-20,0 z" fill="${P.teal}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M146,150 l14,0" stroke="${P.ink}" stroke-width="2"/>
  <path d="M28,152 l10,-4 M36,160 l8,-6" stroke="${P.ink}" stroke-width="2.2" stroke-linecap="round" opacity=".5"/>
`);

/* ---------- bin: a pedal bin ---------- */
ART.bin = S(`${DEFS}${BG("#EFF7F3")}
  <path d="M56,74 l88,0 l-8,104 l-72,0 z" fill="${P.green}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M48,64 l104,0 l0,14 l-104,0 z" fill="${P.greenD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M84,54 l32,0 l0,10 l-32,0 z" fill="${P.ink}" opacity=".75"/>
  <path d="M74,96 l6,0 M74,116 l6,0 M74,136 l6,0 M120,96 l6,0 M120,116 l6,0 M120,136 l6,0" stroke="${P.white}" stroke-width="3" stroke-linecap="round" opacity=".65"/>
  <rect x="88" y="100" width="24" height="30" rx="4" fill="${P.white}" stroke="${P.ink}" stroke-width="2.2"/>
  <path d="M94,110 l12,0 M94,118 l12,0" stroke="${P.greenD}" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M150,178 l14,0" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
`);

/* ---------- school bus ---------- */
ART.schoolBus = S(`${DEFS}${BG("#FFF7E8")}
  <path d="M18,138 l0,-52 q0,-10 10,-10 l108,0 q10,0 10,10 l0,52 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M146,138 l0,-40 l22,0 l14,26 l0,14 z" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <rect x="30" y="88" width="26" height="22" rx="4" fill="#CFE7FF" stroke="${P.ink}" stroke-width="2.4"/>
  <rect x="64" y="88" width="26" height="22" rx="4" fill="#CFE7FF" stroke="${P.ink}" stroke-width="2.4"/>
  <rect x="98" y="88" width="26" height="22" rx="4" fill="#CFE7FF" stroke="${P.ink}" stroke-width="2.4"/>
  <rect x="152" y="104" width="18" height="16" rx="3" fill="#CFE7FF" stroke="${P.ink}" stroke-width="2.2"/>
  <path d="M18,120 l128,0" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="56" cy="146" r="16" fill="${P.ink}"/><circle cx="56" cy="146" r="6" fill="${P.white}"/>
  <circle cx="150" cy="146" r="16" fill="${P.ink}"/><circle cx="150" cy="146" r="6" fill="${P.white}"/>
  <path d="M18,138 l0,-10 l-8,-4" fill="none" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="176" cy="70" r="8" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.4"/>
`);

/* ---------- street: road between houses ---------- */
ART.street = S(`${DEFS}${BG("#EFF6FF")}
  <path d="M0,120 l200,0 l0,80 l-200,0 z" fill="#B9C2CF"/>
  <path d="M0,120 l200,0" stroke="${P.ink}" stroke-width="3"/>
  <path d="M20,164 l24,0 M62,164 l24,0 M104,164 l24,0 M146,164 l24,0" stroke="${P.white}" stroke-width="4"/>
  <path d="M14,120 l0,-44 l34,0 l0,44 z" fill="${P.cream}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M8,78 l24,-18 l24,18" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <rect x="24" y="92" width="14" height="14" rx="2" fill="${P.sun}" stroke="${P.ink}" stroke-width="2"/>
  <path d="M150,120 l0,-52 l38,0 l0,52 z" fill="${P.white}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M144,70 l25,-16 l25,16" fill="${P.teal}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <rect x="160" y="86" width="14" height="14" rx="2" fill="${P.sun}" stroke="${P.ink}" stroke-width="2"/>
  <path d="M100,120 l0,-52" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>
  <path d="M100,68 q-12,0 -12,10 q0,8 12,8" fill="none" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="88" cy="78" r="4" fill="${P.sun}" stroke="${P.ink}" stroke-width="1.6"/>
`);

/* ---------- idea: a glowing bulb ---------- */
ART.idea = S(`${DEFS}${BG("#FFFBE9")}
  <circle cx="100" cy="86" r="46" fill="${P.sun}" opacity=".25"/>
  <path d="M100,34 q34,0 34,34 q0,22 -18,34 q-6,4 -6,14 l-20,0 q0,-10 -6,-14 q-18,-12 -18,-34 q0,-34 34,-34 z" fill="${P.white}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M86,80 q6,-12 14,-12 q10,0 10,10 q0,8 -10,12 q-4,2 -4,8" fill="none" stroke="${P.sunD}" stroke-width="4" stroke-linecap="round"/>
  <rect x="86" y="118" width="28" height="10" rx="4" fill="${P.ink}" opacity=".8"/>
  <rect x="88" y="132" width="24" height="9" rx="4" fill="${P.ink}" opacity=".6"/>
  <path d="M100,150 l0,16 q0,8 -8,8" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
  <path d="M42,52 l-14,-10 M158,52 l14,-10 M40,96 l-16,0 M160,96 l16,0" stroke="${P.sunD}" stroke-width="3.4" stroke-linecap="round"/>
`);

/* ---------- negative: a red "no" sign ---------- */
ART.negative = S(`${DEFS}${BG("#FFF2F2")}
  <circle cx="100" cy="100" r="62" fill="${P.white}" stroke="${P.coral}" stroke-width="14"/>
  <path d="M60,140 l80,-80" stroke="${P.coral}" stroke-width="14" stroke-linecap="round"/>

`);

/* ---------- question: a question mark in a bubble ---------- */
ART.question = S(`${DEFS}${BG("#F2F5FF")}
  <path d="M28,40 l144,0 q14,0 14,14 l0,84 q0,14 -14,14 l-74,0 l-26,26 l0,-26 l-44,0 q-14,0 -14,-14 l0,-84 q0,-14 14,-14 z" fill="${P.white}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M84,76 q0,-20 22,-20 q22,0 22,20 q0,14 -14,20 q-8,4 -8,14" fill="none" stroke="${P.blue}" stroke-width="10" stroke-linecap="round"/>
  <circle cx="106" cy="132" r="7" fill="${P.blue}"/>
  <circle cx="52" cy="72" r="5" fill="${P.sun}" stroke="${P.ink}" stroke-width="2"/>
`);

/* ---------- pollution: a factory with smoke ---------- */
ART.pollution = S(`${DEFS}${BG("#F0F2F5")}
  <path d="M0,150 l200,0 l0,50 l-200,0 z" fill="#C9CFD6"/>
  <path d="M40,150 l0,-54 l34,0 l0,-26 l16,0 l0,26 l34,0 l0,54 z" fill="#8E9AA8" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <rect x="52" y="112" width="16" height="16" rx="3" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.2"/>
  <rect x="80" y="112" width="16" height="16" rx="3" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.2"/>
  <path d="M124,150 l0,-34 l22,0 l0,34 z" fill="#8E9AA8" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="62" cy="44" r="16" fill="#9AA4B0" opacity=".8"/>
  <circle cx="88" cy="30" r="12" fill="#9AA4B0" opacity=".7"/>
  <circle cx="44" cy="26" r="10" fill="#9AA4B0" opacity=".6"/>
  <path d="M150,60 q10,-8 20,0 q10,8 20,0" fill="none" stroke="${P.ink}" stroke-width="2.6" opacity=".4"/>
`);

/* ---------- delta: green fields fanned by the Nile ---------- */
ART.delta = S(`${DEFS}${BG("#EFF9EF")}
  <path d="M0,166 l200,0 l0,34 l-200,0 z" fill="#CFE9C7"/>
  <path d="M100,20 l0,40" stroke="${P.blue}" stroke-width="12" stroke-linecap="round"/>
  <path d="M100,58 l-52,88 M100,58 l52,88 M100,58 l-24,92 M100,58 l24,92" stroke="${P.blue}" stroke-width="9" stroke-linecap="round"/>
  <path d="M46,88 l0,64 M154,88 l0,64 M20,120 l0,32 M180,120 l0,32" stroke="${P.greenD}" stroke-width="4" opacity=".5"/>
  <path d="M60,70 l16,0 M124,70 l16,0 M40,100 l14,0 M146,100 l14,0" stroke="${P.green}" stroke-width="5" stroke-linecap="round"/>
  <circle cx="100" cy="16" r="8" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.2"/>
`);

/* ---------- Upper Egypt: temple columns ---------- */
ART.upperEgypt = S(`${DEFS}${BG("#FFF7E6")}
  <path d="M0,152 l200,0 l0,48 l-200,0 z" fill="#E8DCC0"/>
  <path d="M28,152 l0,-92 l30,0 l0,92 z" fill="#E4CBA6" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M20,60 l46,0 l0,14 l-46,0 z" fill="${P.woodD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M142,152 l0,-92 l30,0 l0,92 z" fill="#E4CBA6" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M134,60 l46,0 l0,14 l-46,0 z" fill="${P.woodD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M84,152 l0,-70 l32,0 l0,70 z" fill="#F0DCBE" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M76,82 l48,0 l0,12 l-48,0 z" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <circle cx="100" cy="34" r="16" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M34,110 l18,0 M34,126 l18,0 M148,110 l18,0 M148,126 l18,0" stroke="${P.ink}" stroke-width="2" opacity=".4"/>
`);

/* ---------- galabeya: a long robe ---------- */
ART.galabeya = S(`${DEFS}${BG("#F4F6FF")}
  <path d="M100,26 l0,14" stroke="${P.ink}" stroke-width="3"/>
  <path d="M74,44 l52,0 l14,52 l-16,4 l-4,-22 l0,86 l-40,0 l0,-86 l-4,22 l-16,-4 z" fill="${P.white}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M100,40 l0,26" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M86,40 q14,18 28,0" fill="none" stroke="${P.teal}" stroke-width="3"/>
  <path d="M82,132 l36,0" stroke="${P.teal}" stroke-width="4" opacity=".8"/>
  <circle cx="100" cy="58" r="3" fill="${P.ink}"/>
  <path d="M100,58 l0,14 M100,72 l-6,10 M100,72 l6,10" stroke="${P.ink}" stroke-width="2" opacity=".5"/>
`);

/* ---------- pottery: a clay pot ---------- */
ART.pottery = S(`${DEFS}${BG("#FFF4EC")}
  <path d="M64,66 l72,0 q6,0 6,8 q0,14 -12,22 q26,16 26,46 q0,34 -46,34 q-46,0 -46,-34 q0,-30 26,-46 q-12,-8 -12,-22 q0,-8 6,-8 z" fill="#D08A55" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M62,96 q38,10 76,0" fill="none" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M58,132 q42,12 84,0" fill="none" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M66,84 l68,0" stroke="${P.white}" stroke-width="4" opacity=".7"/>
  <path d="M74,146 l10,-10 l10,10 l10,-10 l10,10 l10,-10" fill="none" stroke="${P.white}" stroke-width="3" opacity=".8"/>
  <ellipse cx="100" cy="66" rx="36" ry="9" fill="#B87443" stroke="${P.ink}" stroke-width="2.6"/>
`);

/* ---------- carpet: a woven rug ---------- */
ART.carpet = S(`${DEFS}${BG("#FFF6F7")}
  <path d="M22,44 l156,0 l0,112 l-156,0 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M40,62 l120,0 l0,76 l-120,0 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M100,74 l22,26 l-22,26 l-22,-26 z" fill="${P.teal}" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M52,74 l14,14 l-14,14 l-14,-14 z M148,74 l14,14 l-14,14 l-14,-14 z" fill="${P.purple}" stroke="${P.ink}" stroke-width="2.2"/>
  <path d="M22,156 l8,14 M40,156 l8,14 M58,156 l8,14 M76,156 l8,14 M94,156 l8,14 M112,156 l8,14 M130,156 l8,14 M148,156 l8,14 M166,156 l8,14" stroke="${P.coralD}" stroke-width="3" stroke-linecap="round"/>
`);

/* ---------- sugar cane: tall stalks ---------- */
ART.sugarcane = S(`${DEFS}${BG("#F2FAEE")}
  <path d="M0,170 l200,0 l0,30 l-200,0 z" fill="#CFE9C7"/>
  <g stroke="${P.ink}" stroke-width="2.6">
    <path d="M70,170 l0,-120 q0,-12 10,-12 q10,0 10,12 l0,120 z" fill="#9CD37A"/>
    <path d="M104,170 l0,-136 q0,-12 10,-12 q10,0 10,12 l0,136 z" fill="#86C465"/>
    <path d="M138,170 l0,-112 q0,-12 10,-12 q10,0 10,12 l0,112 z" fill="#9CD37A"/>
  </g>
  <path d="M80,80 l0,0 M80,68 l20,0 M80,92 l20,0 M114,60 l20,0 M114,84 l20,0 M114,108 l20,0 M148,72 l18,0 M148,96 l18,0" stroke="${P.ink}" stroke-width="2" opacity=".35"/>
  <path d="M80,50 q-24,-4 -30,-22 q26,-4 30,22 z M124,34 q26,-6 32,-24 q-28,-2 -32,24 z M148,58 q24,2 30,-14 q-24,-6 -30,14 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
`);

/* ---------- flag ---------- */
ART.flag = S(`${DEFS}${BG("#EFF6FF")}
  <path d="M52,26 l0,158" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
  <path d="M52,30 l104,0 l0,76 l-104,0 z" fill="${P.white}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M52,30 l104,0 l0,25 l-104,0 z" fill="#E8484F"/>
  <path d="M52,81 l104,0 l0,25 l-104,0 z" fill="#2E2745"/>
  <circle cx="104" cy="68" r="7" fill="${P.sun}" stroke="${P.ink}" stroke-width="1.6"/>
  <path d="M40,184 l24,0" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/>
`);

/* ---------- forest ---------- */
ART.forest = S(`${DEFS}${BG("#EFF8EF")}
  <path d="M0,160 l200,0 l0,40 l-200,0 z" fill="#CFE9C7"/>
  <path d="M56,160 l0,-30" stroke="${P.woodD}" stroke-width="8"/>
  <path d="M56,40 l34,54 l-68,0 z" fill="${P.greenD}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M56,66 l30,48 l-60,0 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M120,160 l0,-26" stroke="${P.woodD}" stroke-width="7"/>
  <path d="M120,58 l28,46 l-56,0 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M120,84 l26,42 l-52,0 z" fill="${P.teal}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M168,160 l0,-22" stroke="${P.woodD}" stroke-width="6"/>
  <path d="M168,92 l22,40 l-44,0 z" fill="${P.greenD}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M18,168 l0,-18" stroke="${P.woodD}" stroke-width="5"/>
  <path d="M18,112 l18,34 l-36,0 z" fill="${P.teal}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
`);

/* ---------- van ---------- */
ART.van = S(`${DEFS}${BG("#F3F6FF")}
  <path d="M22,140 l0,-58 q0,-10 10,-10 l70,0 l34,40 l40,0 q10,0 10,10 l0,18 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M104,80 l30,34 l-30,0 z" fill="#CFE7FF" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <rect x="36" y="88" width="26" height="24" rx="4" fill="#CFE7FF" stroke="${P.ink}" stroke-width="2.4"/>
  <rect x="70" y="88" width="24" height="24" rx="4" fill="#CFE7FF" stroke="${P.ink}" stroke-width="2.4"/>
  <rect x="140" y="96" width="30" height="20" rx="4" fill="#CFE7FF" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M22,124 l164,0" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="58" cy="146" r="16" fill="${P.ink}"/><circle cx="58" cy="146" r="6" fill="${P.white}"/>
  <circle cx="158" cy="146" r="16" fill="${P.ink}"/><circle cx="158" cy="146" r="6" fill="${P.white}"/>
  <rect x="30" y="130" width="14" height="8" rx="3" fill="${P.sun}" stroke="${P.ink}" stroke-width="2"/>
`);

/* ---------- violin ---------- */
ART.violin = S(`${DEFS}${BG("#FFF6EF")}
  <g transform="rotate(-16 100 100)">
    <path d="M100,34 q-16,0 -16,18 q0,12 8,18 q-24,8 -24,34 q0,22 18,30 q-6,10 -6,18 q0,16 20,16 q20,0 20,-16 q0,-8 -6,-18 q18,-8 18,-30 q0,-26 -24,-34 q8,-6 8,-18 q0,-18 -16,-18 z" fill="#D08A55" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M100,60 l0,104" stroke="${P.ink}" stroke-width="3"/>
    <path d="M92,66 l0,10 M108,66 l0,10 M92,150 l0,10 M108,150 l0,10" stroke="${P.ink}" stroke-width="2.4"/>
    <path d="M100,34 l0,-14 l8,0 l0,14" fill="none" stroke="${P.ink}" stroke-width="3"/>
    <circle cx="108" cy="16" r="5" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.2"/>
    <path d="M88,92 q-6,12 0,22 M112,92 q6,12 0,22" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
    <path d="M88,124 q-6,12 0,22 M112,124 q6,12 0,22" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
  </g>
  <path d="M146,150 l34,-96" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
  <path d="M150,146 l28,-78" stroke="${P.woodD}" stroke-width="2" stroke-linecap="round"/>
`);

/* ---------- disappear: a fading outline ---------- */
ART.disappear = S(`${DEFS}${BG("#F4F2FF")}
  <g opacity=".55">
    <ellipse cx="94" cy="130" rx="40" ry="30" fill="none" stroke="${P.ink}" stroke-width="3.4" stroke-dasharray="8 8"/>
    <circle cx="94" cy="76" r="26" fill="none" stroke="${P.ink}" stroke-width="3.4" stroke-dasharray="8 8"/>
    <path d="M72,58 l-10,-16 l14,2 M116,58 l10,-16 l-14,2" fill="none" stroke="${P.ink}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M80,78 l0,0 M108,78 l0,0" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/>
    <path d="M130,132 q18,-10 12,-28" fill="none" stroke="${P.ink}" stroke-width="3.2" stroke-linecap="round" stroke-dasharray="7 7"/>
  </g>
  <g fill="${P.purple}">
    <path d="M148,60 l4,12 l12,4 l-12,4 l-4,12 l-4,-12 l-12,-4 l12,-4 z"/>
    <path d="M56,44 l3,8 l8,3 l-8,3 l-3,8 l-3,-8 l-8,-3 l8,-3 z"/>
    <path d="M160,120 l3,9 l9,3 l-9,3 l-3,9 l-3,-9 l-9,-3 l9,-3 z"/>
  </g>
  <path d="M40,164 q26,-8 52,0" fill="none" stroke="${P.purple}" stroke-width="3" opacity=".5" stroke-linecap="round"/>
`);

/* ---------- illegal: no cars sign ---------- */
ART.illegal = S(`${DEFS}${BG("#FFF3F3")}
  <circle cx="100" cy="100" r="62" fill="${P.white}" stroke="${P.coral}" stroke-width="12"/>
  <g opacity=".9">
    <path d="M64,110 l0,-16 l10,0 l8,-14 l34,0 l8,14 l12,0 l0,16 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
    <rect x="88" y="84" width="20" height="10" rx="2" fill="#CFE7FF" stroke="${P.ink}" stroke-width="1.8"/>
    <circle cx="84" cy="112" r="7" fill="${P.ink}"/><circle cx="128" cy="112" r="7" fill="${P.ink}"/>
  </g>
  <path d="M60,140 l80,-80" stroke="${P.coral}" stroke-width="12" stroke-linecap="round"/>
`);

/* ---------- irregular: one odd shape among neat ones ---------- */
ART.irregular = S(`${DEFS}${BG("#F1F6FF")}
  <rect x="26" y="30" width="40" height="40" rx="4" fill="${P.white}" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="80" y="30" width="40" height="40" rx="4" fill="${P.white}" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="134" y="30" width="40" height="40" rx="4" fill="${P.white}" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="26" y="84" width="40" height="40" rx="4" fill="${P.white}" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M80,124 l14,-40 l26,4 l-4,26 l-18,14 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <rect x="134" y="84" width="40" height="40" rx="4" fill="${P.white}" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M26,148 q20,-10 40,0 q20,10 40,0 q20,-10 40,0" fill="none" stroke="${P.ink}" stroke-width="2.4" opacity=".35"/>
`);

/* ---------- dishonest: a face with a long nose ---------- */
ART.dishonest = S(`${DEFS}${BG("#FFF3F0")}
  <circle cx="100" cy="96" r="52" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M48,74 q12,-34 52,-34 q40,0 52,34 q-16,-14 -52,-14 q-36,0 -52,14 z" fill="${P.hairB}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M76,88 l16,4 M124,88 l-16,4" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
  <circle cx="78" cy="98" r="5" fill="${P.ink}"/><circle cx="122" cy="98" r="5" fill="${P.ink}"/>
  <path d="M100,100 l0,34 l12,0" fill="none" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>
  <path d="M88,140 q12,6 24,0" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
  <path d="M148,60 q10,-4 14,4" fill="none" stroke="${P.coral}" stroke-width="3" stroke-linecap="round" opacity=".8"/>
`);

/* ---------- diary ---------- */
ART.diary = S(`${DEFS}${BG("#FFF6F0")}
  <rect x="46" y="30" width="108" height="140" rx="8" fill="${P.coral}" stroke="${P.ink}" stroke-width="3"/>
  <rect x="60" y="30" width="94" height="140" rx="6" fill="${P.cream}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M74,60 l66,0 M74,78 l66,0 M74,96 l48,0" stroke="${P.ink}" stroke-width="2.6" opacity=".45" stroke-linecap="round"/>
  <rect x="84" y="112" width="34" height="26" rx="5" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M96,112 l0,-8 q0,-6 5,-6 q5,0 5,6 l0,8" fill="none" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="101" cy="124" r="4" fill="${P.ink}"/>
  <path d="M150,44 l16,0 l0,112 l-16,0" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
`);

/* ---------- greeting: a waving hand ---------- */
ART.waveHand = S(`${DEFS}${BG("#F0F8FF")}
  <path d="M64,196 q-10,-46 0,-70 q2,-8 10,-6 l8,4 l0,-40 q0,-10 10,-10 q10,0 10,10 l0,34 l0,-46 q0,-10 10,-10 q10,0 10,10 l0,46 l0,-34 q0,-10 10,-10 q10,0 10,10 l0,50 l0,-20 q0,-10 10,-10 q10,0 10,10 l0,48 q0,26 -10,44 z" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M22,60 q14,-10 22,-2 M18,84 q16,-6 22,4 M26,110 q14,-4 18,6" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round" opacity=".45"/>
`);

/* ---------- signature: a signed sheet ---------- */
ART.signature = S(`${DEFS}${BG("#F4F8FF")}
  <path d="M34,26 l108,0 l26,26 l0,122 l-134,0 z" fill="${P.white}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M142,26 l0,26 l26,0" fill="${P.cream}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M52,60 l68,0 M52,78 l68,0 M52,96 l44,0" stroke="${P.ink}" stroke-width="2.6" opacity=".4" stroke-linecap="round"/>
  <path d="M48,140 q14,-26 24,-6 q6,12 14,-4 q8,-16 16,4 q6,14 18,-6" fill="none" stroke="${P.blue}" stroke-width="4" stroke-linecap="round"/>
  <path d="M44,154 l112,0" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M150,110 l20,-34 q4,-8 10,-4 q6,4 2,12 l-20,34 l-14,6 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
`);

/* ---------- poster ---------- */
ART.poster = S(`${DEFS}${BG("#F2F6FF")}
  <rect x="40" y="20" width="120" height="160" rx="6" fill="${P.white}" stroke="${P.ink}" stroke-width="3"/>
  <rect x="54" y="34" width="92" height="26" rx="4" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M64,47 l30,0 M100,47 l34,0" stroke="${P.white}" stroke-width="4" stroke-linecap="round"/>
  <rect x="54" y="70" width="92" height="58" rx="4" fill="${P.teal}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="78" cy="90" r="9" fill="${P.sun}" stroke="${P.ink}" stroke-width="2"/>
  <path d="M58,120 l24,-24 l18,18 l14,-12 l28,20 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M56,142 l88,0 M56,156 l70,0 M56,170 l80,0" stroke="${P.ink}" stroke-width="2.6" opacity=".45" stroke-linecap="round"/>
  <circle cx="160" cy="26" r="6" fill="${P.sun}" stroke="${P.ink}" stroke-width="2"/>
`);

/* ---------- picture: a framed drawing ---------- */
ART.picture = S(`${DEFS}${BG("#F3F8F4")}
  <rect x="26" y="40" width="148" height="120" rx="6" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <rect x="40" y="54" width="120" height="92" rx="4" fill="#DCF0FF" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="132" cy="76" r="12" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.2"/>
  <path d="M40,146 l34,-38 l22,22 l18,-16 l46,32 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M84,62 l10,12 l-20,0 z" fill="${P.white}" opacity=".8"/>
`);

/* ---------- group: three children together ---------- */
ART.groupOfThree = S(`${DEFS}${BG("#FFF9F0")}
  <g>
    <circle cx="54" cy="82" r="20" fill="${P.skinB}" stroke="${P.ink}" stroke-width="2.8"/>
    <path d="M36,80 q4,-22 18,-22 q14,0 18,22" fill="${P.hairA}" stroke="${P.ink}" stroke-width="2.4"/>
    <circle cx="48" cy="82" r="2.6" fill="${P.ink}"/><circle cx="60" cy="82" r="2.6" fill="${P.ink}"/>
    <path d="M48,92 q6,4 12,0" fill="none" stroke="${P.ink}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M32,170 q0,-42 22,-42 q22,0 22,42 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  </g>
  <g>
    <circle cx="100" cy="72" r="22" fill="${P.skinA}" stroke="${P.ink}" stroke-width="2.8"/>
    <path d="M80,70 q4,-24 20,-24 q16,0 20,24" fill="${P.hairC}" stroke="${P.ink}" stroke-width="2.4"/>
    <circle cx="93" cy="72" r="2.8" fill="${P.ink}"/><circle cx="107" cy="72" r="2.8" fill="${P.ink}"/>
    <path d="M93,84 q7,5 14,0" fill="none" stroke="${P.ink}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M76,170 q0,-46 24,-46 q24,0 24,46 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  </g>
  <g>
    <circle cx="146" cy="84" r="20" fill="${P.skinC}" stroke="${P.ink}" stroke-width="2.8"/>
    <path d="M128,82 q4,-22 18,-22 q14,0 18,22" fill="${P.hairB}" stroke="${P.ink}" stroke-width="2.4"/>
    <circle cx="140" cy="84" r="2.6" fill="${P.ink}"/><circle cx="152" cy="84" r="2.6" fill="${P.ink}"/>
    <path d="M140,94 q6,4 12,0" fill="none" stroke="${P.ink}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M124,170 q0,-42 22,-42 q22,0 22,42 z" fill="${P.teal}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  </g>
`);

/* ---------- factory: a clean workshop with a chimney ---------- */
ART.factory = S(`${DEFS}${BG("#F1F4F8")}
  <path d="M0,158 l200,0 l0,42 l-200,0 z" fill="#C9CFD6"/>
  <path d="M36,158 l0,-56 l58,0 l0,56 z" fill="${P.teal}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M94,158 l0,-40 l58,0 l0,40 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M52,104 l0,-62 l18,0 l0,62" fill="${P.woodD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <rect x="48" y="112" width="14" height="14" rx="2" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.2"/>
  <rect x="68" y="112" width="14" height="14" rx="2" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.2"/>
  <rect x="106" y="124" width="14" height="14" rx="2" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.2"/>
  <rect x="126" y="124" width="14" height="14" rx="2" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.2"/>
  <path d="M52,42 q-14,-10 0,-22 q14,-10 0,-20" fill="none" stroke="#B7C0CB" stroke-width="5" stroke-linecap="round"/>
  <path d="M158,120 l0,-26 l14,0 l0,26 z" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
`);

/* ---------- view: looking at the hills ---------- */
ART.view = S(`${DEFS}${BG("#EFF8FF")}
  <circle cx="140" cy="56" r="18" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M0,150 l46,-52 l40,40 l26,-24 l88,60 l0,26 l-200,0 z" fill="${P.green}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M0,176 l60,-34 l50,26 l40,-16 l50,24 l0,24 l-200,0 z" fill="${P.greenD}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>

`);

/* ---------- vest ---------- */
ART.vest = S(`${DEFS}${BG("#FFF6F2")}
  <path d="M74,38 l-16,10 l-6,20 l14,8 l6,-14 l0,82 l56,0 l0,-82 l6,14 l14,-8 l-6,-20 l-16,-10 l-26,24 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M74,38 l26,24 l26,-24" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M100,62 l0,82" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="100" cy="86" r="3.2" fill="${P.sun}" stroke="${P.ink}" stroke-width="1.6"/>
  <circle cx="100" cy="108" r="3.2" fill="${P.sun}" stroke="${P.ink}" stroke-width="1.6"/>
  <circle cx="100" cy="130" r="3.2" fill="${P.sun}" stroke="${P.ink}" stroke-width="1.6"/>
`);
