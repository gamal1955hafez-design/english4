/* art, part 2 — continues the ART object from art.js */
ART.rocket = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <path d="M100,18 q30,34 30,84 l0,40 l-60,0 l0,-40 q0,-50 30,-84 z" fill="#fff" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M100,18 q14,16 22,40 l-44,0 q8,-24 22,-40 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <circle cx="100" cy="86" r="15" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M70,104 q-22,10 -22,34 l22,-10 z M130,104 q22,10 22,34 l-22,-10 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M84,142 l-6,26 l22,-14 l22,14 l-6,-26 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M100,152 q10,18 0,32 q-10,-14 0,-32" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.2"/>
`);
ART.kite = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <path d="M100,20 L164,92 L100,150 L36,92 z" fill="${P.teal}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M100,20 L100,150 M36,92 L164,92" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M100,20 L164,92 L100,92 z" fill="${P.sun}" opacity=".9"/>
  <path d="M100,20 L36,92 L100,92 z" fill="${P.coral}" opacity=".9"/>
  <path d="M100,150 q-16,16 4,24 q20,8 4,26" fill="none" stroke="${P.ink}" stroke-width="2.8" stroke-linecap="round"/>
  <path d="M104,166 l14,-8 l-2,16 z M110,192 l14,-8 l-2,16 z" fill="${P.purple}" stroke="${P.ink}" stroke-width="2.2"/>
`);
ART.king = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M62,54 l0,-30 l18,16 l20,-26 l20,26 l18,-16 l0,30 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="62" cy="24" r="5" fill="${P.coral}" stroke="${P.ink}" stroke-width="2"/>
  <circle cx="100" cy="14" r="5" fill="${P.coral}" stroke="${P.ink}" stroke-width="2"/>
  <circle cx="138" cy="24" r="5" fill="${P.coral}" stroke="${P.ink}" stroke-width="2"/>
  <circle cx="100" cy="112" r="46" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M58,92 q10,-24 42,-24 q32,0 42,24" fill="${P.hairB}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="84" cy="108" r="5.4" fill="${P.ink}"/><circle cx="116" cy="108" r="5.4" fill="${P.ink}"/>
  <path d="M76,136 q24,10 48,0 q-6,20 -24,20 q-18,0 -24,-20 z" fill="${P.hairB}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M100,166 q-30,0 -30,20 l60,0 q0,-20 -30,-20 z" fill="${P.purple}" stroke="${P.ink}" stroke-width="2.8"/>
`);
ART.kitchen = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#F3F0FF"/>
  <rect x="16" y="118" width="168" height="16" rx="6" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="16" y="134" width="168" height="50" rx="6" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="30" y="146" width="60" height="26" rx="5" fill="#F0B36A" stroke="${P.ink}" stroke-width="2.4"/>
  <rect x="110" y="146" width="60" height="26" rx="5" fill="#F0B36A" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="60" cy="159" r="3.4" fill="${P.ink}"/><circle cx="140" cy="159" r="3.4" fill="${P.ink}"/>
  <path d="M40,118 l0,-30 q0,-10 10,-10 l52,0 q10,0 10,10 l0,30 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M30,78 l92,0" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/>
  <path d="M66,78 q-6,-18 6,-24 q12,-6 10,-18" stroke="${P.white}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>
  <path d="M140,118 l0,-46 q0,-8 8,-8 l26,0 q8,0 8,8 l0,46 z" fill="${P.teal}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M162,64 l0,-14 q0,-8 8,-8" stroke="${P.ink}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="148" cy="118" r="0"/>
`);
ART.letterR = u3Letter(
  `<path class="s1" d="M64,146 L64,58 L104,58 q30,0 30,24 q0,24 -30,24 L64,106 M96,106 L128,146" stroke="${P.blue}" stroke-width="15"/>`,
  `<path d="M152,124 L152,80 L164,80 q14,0 14,11 q0,11 -14,11 L152,102 M162,102 L172,124" stroke="${P.coral}" stroke-width="8"/>`);
ART.letterK = u3Letter(
  `<path class="s1" d="M60,58 L60,146 M120,58 L60,104 M60,104 L120,146" stroke="${P.blue}" stroke-width="15"/>`,
  `<path d="M150,80 L150,124 M170,80 L150,102 M150,102 L170,124" stroke="${P.coral}" stroke-width="8"/>`);

/* ============ UNIT 5 · On the Farm — our own drawings ============ */
ART.farm = S(`${DEFS}${sky()}
  ${cloud(42, 34, .8)}${cloud(158, 26, .6)}
  <circle cx="176" cy="40" r="15" fill="${P.sun}"/>
  <path d="M0,140 q100,-18 200,0 l0,60 l-200,0 z" fill="#BFE8B0"/>
  <path d="M54,140 l0,-46 l34,-24 l34,24 l0,46 z" fill="${P.coralD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M48,96 l40,-28 l40,28 z" fill="#B8455A" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <rect x="80" y="112" width="18" height="28" rx="3" fill="#FFF3DC" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M88,112 v28 M80,126 h18" stroke="${P.ink}" stroke-width="2"/>
  <g stroke="${P.woodD}" stroke-width="5" stroke-linecap="round">
    <path d="M130,152 l0,-26 M150,152 l0,-26 M170,152 l0,-26"/>
    <path d="M124,132 l54,0 M124,144 l54,0"/>
  </g>
  <circle cx="44" cy="168" r="7" fill="${P.green}" stroke="${P.ink}" stroke-width="2"/>
  <circle cx="112" cy="176" r="6" fill="${P.green}" stroke="${P.ink}" stroke-width="2"/>
`);
ART.cow = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <rect x="26" y="96" width="112" height="58" rx="22" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  <path d="M60,96 q10,22 26,8 q14,-12 24,6 q8,14 -6,20 q-22,10 -44,-4 z" fill="${P.ink}" opacity=".85"/>
  <circle cx="58" cy="122" r="10" fill="${P.ink}" opacity=".85"/>
  <rect x="44" y="150" width="12" height="30" rx="5" fill="#fff" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="70" y="150" width="12" height="30" rx="5" fill="#fff" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="106" y="150" width="12" height="30" rx="5" fill="#fff" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="130" y="150" width="12" height="30" rx="5" fill="#fff" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M26,110 q-18,-4 -14,-18 q2,-10 12,-8" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
  <path d="M138,96 q14,-4 16,-18 q2,-14 -10,-16 q-12,-2 -16,10" fill="#fff" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M128,66 q-8,-14 4,-18 q10,-4 12,8" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <ellipse cx="152" cy="86" rx="18" ry="13" fill="${P.rose}" stroke="${P.ink}" stroke-width="2.8"/>
  <ellipse cx="162" cy="86" rx="5" ry="4" fill="${P.ink}"/>
  <circle cx="138" cy="74" r="4" fill="${P.ink}"/>
  <path d="M112,120 q-8,12 2,18" stroke="${P.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
`);
ART.duck = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <ellipse cx="92" cy="124" rx="52" ry="40" fill="${P.sun}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M120,96 q16,-30 34,-24 q16,6 10,24 q-4,14 -20,16" fill="${P.sun}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="146" cy="78" r="24" fill="${P.sun}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="152" cy="72" r="4.4" fill="${P.ink}"/>
  <path d="M168,80 q18,-2 18,8 q0,9 -18,7 z" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M56,140 q-20,4 -18,18 q2,12 20,8" fill="${P.sun}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M76,158 l-6,18 M104,160 l4,18" stroke="${P.coralD}" stroke-width="7" stroke-linecap="round"/>
  <path d="M74,124 q16,8 32,0" stroke="${P.sunD}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M40,110 q-14,-6 -18,4" stroke="${P.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
`);
ART.chicken = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <ellipse cx="96" cy="126" rx="48" ry="42" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="136" cy="82" r="26" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  <path d="M128,58 q-4,-16 6,-16 q6,10 4,16 M140,56 q2,-16 12,-12 q0,10 -4,14" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M158,84 q16,0 16,9 q0,8 -16,7 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="144" cy="76" r="4.2" fill="${P.ink}"/>
  <path d="M132,100 q6,8 0,12" stroke="${P.coralD}" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M62,142 q-18,2 -18,14 q0,12 18,10" fill="#fff" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M84,160 l-4,18 M108,160 l4,18" stroke="${P.sun}" stroke-width="7" stroke-linecap="round"/>
  <path d="M74,120 q18,-8 34,2" stroke="#E3DDF0" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="120" cy="128" r="7" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.2"/>
`);
ART.milk = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <path d="M72,54 l56,0 l10,22 l0,86 q0,10 -10,10 l-56,0 q-10,0 -10,-10 l0,-86 z" fill="#fff" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M72,54 l56,0 l10,22 l-76,0 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M62,110 l76,0 l0,30 l-76,0 z" fill="${P.blue}" opacity=".85"/>
  <path d="M100,124 q-10,-14 -18,-4 q-6,8 18,22 q24,-14 18,-22 q-8,-10 -18,4 z" fill="#fff" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M88,60 l0,14 M112,60 l0,14" stroke="${P.ink}" stroke-width="2" opacity=".35"/>
`);
ART.cheese = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M34,132 l82,-58 l50,26 l-82,58 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M34,132 l0,26 l50,26 l0,-26 z" fill="#FFD97A" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M84,158 l0,26 l82,-58 l0,-26 z" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <ellipse cx="72" cy="120" rx="9" ry="7" fill="#FFE9A8" stroke="${P.ink}" stroke-width="2.2"/>
  <ellipse cx="104" cy="104" rx="7" ry="5.5" fill="#FFE9A8" stroke="${P.ink}" stroke-width="2.2"/>
  <ellipse cx="118" cy="140" rx="8" ry="6" fill="#FFE9A8" stroke="${P.ink}" stroke-width="2.2"/>
`);
ART.meat = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <ellipse cx="100" cy="150" rx="66" ry="18" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="100" cy="146" rx="52" ry="12" fill="#F3EAF7"/>
  <path d="M76,120 q-14,-30 10,-42 q22,-12 38,4 q14,14 6,32 q-8,20 -30,20 q-18,0 -24,-14 z" fill="${P.wood}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M118,84 q22,-10 30,6 q6,14 -10,20" fill="#FFF3DC" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="146" cy="98" r="4" fill="${P.ink}"/>
  <path d="M84,104 q10,10 26,6" stroke="${P.woodD}" stroke-width="3" fill="none" stroke-linecap="round"/>
`);
ART.eggs = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M40,116 l120,0 q-4,52 -60,52 q-56,0 -60,-52 z" fill="${P.wood}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M40,116 q60,16 120,0" fill="none" stroke="${P.ink}" stroke-width="3"/>
  <g fill="#FFFDF6" stroke="${P.ink}" stroke-width="2.6">
    <ellipse cx="72" cy="104" rx="20" ry="25"/><ellipse cx="104" cy="98" rx="20" ry="25"/><ellipse cx="134" cy="106" rx="18" ry="22"/>
  </g>
  <path d="M52,140 q48,14 96,0" stroke="${P.woodD}" stroke-width="2.6" fill="none" opacity=".6"/>
`);
ART.egg = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <ellipse cx="100" cy="108" rx="48" ry="62" fill="#FFFDF6" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="84" cy="82" rx="14" ry="20" fill="#fff" opacity=".9"/>
  <ellipse cx="100" cy="176" rx="54" ry="10" fill="${P.woodD}" opacity=".25"/>
  <path d="M64,150 q36,14 72,0" stroke="${P.skinB}" stroke-width="2.4" fill="none" opacity=".5"/>
`);
ART.elephant = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <ellipse cx="104" cy="110" rx="60" ry="48" fill="#B9C3D6" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="150" cy="96" r="34" fill="#B9C3D6" stroke="${P.ink}" stroke-width="3"/>
  <path d="M168,110 q16,26 2,44 q-10,12 -20,0 q-6,-10 4,-14" fill="#B9C3D6" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="160" cy="86" r="5" fill="${P.ink}"/>
  <path d="M150,68 q10,-14 22,-6 q10,8 2,18 q-10,10 -24,2 z" fill="#A6B1C8" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="62" y="150" width="16" height="34" rx="7" fill="#B9C3D6" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="92" y="150" width="16" height="34" rx="7" fill="#B9C3D6" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="122" y="150" width="16" height="34" rx="7" fill="#B9C3D6" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M44,96 q-12,-6 -12,10 q0,14 12,12" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
`);
ART.elbow = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M56,32 q26,-6 32,20 q6,24 -14,34 q-18,10 -8,28 q10,18 36,16 q22,-2 26,14" fill="none" stroke="${P.skinA}" stroke-width="30" stroke-linecap="round"/>
  <circle cx="86" cy="88" r="16" fill="${P.skinB}" opacity=".55"/>
  <path d="M70,80 q16,10 16,26" stroke="${P.ink}" stroke-width="2.6" fill="none" opacity=".5"/>
  <circle cx="128" cy="164" r="20" fill="${P.skinA}" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M118,158 q10,-8 20,-2 M116,168 q12,-6 24,0" stroke="${P.ink}" stroke-width="2" fill="none" opacity=".45"/>
  <path d="M56,32 q-14,-2 -20,8" stroke="${P.blue}" stroke-width="28" stroke-linecap="round" fill="none"/>
`);
ART.cat = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M56,74 l4,-36 l32,22 z" fill="${P.wood}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M144,74 l-4,-36 l-32,22 z" fill="${P.wood}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="100" cy="112" r="52" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="80" cy="104" r="7" fill="${P.ink}"/><circle cx="120" cy="104" r="7" fill="${P.ink}"/>
  <circle cx="82" cy="102" r="2.4" fill="#fff"/><circle cx="122" cy="102" r="2.4" fill="#fff"/>
  <path d="M100,124 l-8,6 q8,7 16,0 z" fill="${P.rose}" stroke="${P.ink}" stroke-width="2.2"/>
  <path d="M100,130 l0,6 M100,136 q-10,10 -18,2 M100,136 q10,10 18,2" stroke="${P.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="M48,116 l-26,-6 M48,126 l-26,4 M152,116 l26,-6 M152,126 l26,4" stroke="${P.ink}" stroke-width="2.2" stroke-linecap="round"/>
`);
ART.cake = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M42,116 l116,0 l0,44 q0,10 -10,10 l-96,0 q-10,0 -10,-10 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M42,116 q58,18 116,0 l0,16 q-58,18 -116,0 z" fill="#FFF3DC" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M42,140 q58,16 116,0" stroke="${P.ink}" stroke-width="2.2" fill="none" opacity=".35"/>
  <rect x="96" y="74" width="8" height="40" rx="4" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M100,66 q-8,-12 0,-18 q8,6 0,18" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="64" cy="132" r="6" fill="${P.sun}" stroke="${P.ink}" stroke-width="2"/>
  <circle cx="136" cy="132" r="6" fill="${P.sun}" stroke="${P.ink}" stroke-width="2"/>
  <path d="M36,170 l128,0" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
`);
ART.cup = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M56,68 l84,0 l-8,78 q-2,16 -20,16 l-28,0 q-18,0 -20,-16 z" fill="#fff" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M56,68 l84,0 l-3,26 l-78,0 z" fill="${P.teal}" opacity=".8"/>
  <path d="M140,86 q26,4 26,24 q0,22 -30,22" fill="none" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="98" cy="164" rx="52" ry="10" fill="#F3EAF7" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M84,52 q-8,-14 4,-22 M108,50 q-8,-14 4,-22" stroke="${P.skinB}" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".8"/>
`);
ART.letterE = u3Letter(
  `<path class="s1" d="M62,58 L62,146 M62,58 L124,58 M62,102 L112,102 M62,146 L124,146" stroke="${P.blue}" stroke-width="15"/>`,
  `<path d="M150,80 L150,124 M150,80 L172,80 M150,102 L168,102 M150,124 L172,124" stroke="${P.coral}" stroke-width="8"/>`);
ART.letterC = u3Letter(
  `<path class="s1" d="M132,66 q-24,-14 -44,4 q-22,20 -6,46 q16,26 48,14" stroke="${P.blue}" stroke-width="15"/>`,
  `<path d="M172,84 q-14,-10 -24,4 q-8,14 4,24 q12,8 20,0" stroke="${P.coral}" stroke-width="8"/>`);
/* number cards 6 to 10 (teaching only, no numerals) — 5 per row so ten fits */
const u5Num = (n) => S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF7E6"/>
  <rect x="10" y="10" width="180" height="180" rx="26" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  ${(() => { let out = ""; const cols = 5;
    for (let i = 0; i < n; i++) { const c = i % cols, r = Math.floor(i / cols);
      out += u3Apple(34 + c * 33, 74 + r * 54, .62); }
    return out; })()}
`);
ART.count6 = u5Num(6); ART.count7 = u5Num(7); ART.count8 = u5Num(8);
ART.count9 = u5Num(9); ART.count10 = u5Num(10);


/* ======================= UNIT 6 · Animals Around Me ======================= */

/* --- jungle animals --- */
const maneBumps = (() => {
  let o = "";
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    o += `<circle cx="${(100 + 56 * Math.cos(a)).toFixed(1)}" cy="${(104 + 56 * Math.sin(a)).toFixed(1)}" r="19" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3"/>`;
  }
  return o;
})();

ART.lion = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${maneBumps}
  <circle cx="100" cy="104" r="58" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="72" cy="70" r="13" fill="#F6CE86" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="128" cy="70" r="13" fill="#F6CE86" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="100" cy="104" r="40" fill="#F6CE86" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="86" cy="98" r="5.5" fill="${P.ink}"/><circle cx="114" cy="98" r="5.5" fill="${P.ink}"/>
  <circle cx="88" cy="96" r="1.8" fill="#fff"/><circle cx="116" cy="96" r="1.8" fill="#fff"/>
  <ellipse cx="100" cy="122" rx="24" ry="17" fill="#FFE9C6" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M92,114 q8,-7 16,0 q-8,9 -16,0" fill="${P.ink}"/>
  <path d="M100,120 l0,6 M100,126 q-8,8 -15,1 M100,126 q8,8 15,1" stroke="${P.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
`);

ART.monkey = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <circle cx="50" cy="98" r="18" fill="#C08A5E" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="150" cy="98" r="18" fill="#C08A5E" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="100" cy="102" r="52" fill="#8B5A2B" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="100" cy="114" rx="37" ry="33" fill="#E8C39E" stroke="${P.ink}" stroke-width="2.8"/>
  <circle cx="84" cy="96" r="6" fill="${P.ink}"/><circle cx="116" cy="96" r="6" fill="${P.ink}"/>
  <circle cx="86" cy="94" r="2" fill="#fff"/><circle cx="118" cy="94" r="2" fill="#fff"/>
  <ellipse cx="100" cy="118" rx="5.5" ry="4" fill="${P.ink}" opacity=".75"/>
  <path d="M100,124 q-9,9 -17,1 M100,124 q9,9 17,1" stroke="${P.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="M78,136 q22,10 44,0" stroke="${P.ink}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".7"/>
`);

ART.giraffe = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF8E7"/>
  <path d="M66,192 q0,-58 18,-88 q16,-26 44,-34" fill="none" stroke="${P.ink}" stroke-width="40" stroke-linecap="round"/>
  <path d="M66,192 q0,-58 18,-88 q16,-26 44,-34" fill="none" stroke="${P.sun}" stroke-width="31" stroke-linecap="round"/>
  <g fill="${P.woodD}" stroke="${P.ink}" stroke-width="1.6">
    <ellipse cx="70" cy="150" rx="8" ry="6"/><ellipse cx="84" cy="120" rx="7" ry="5.5"/>
    <ellipse cx="100" cy="94" rx="7" ry="5.5"/><ellipse cx="120" cy="78" rx="6" ry="5"/>
  </g>
  <g stroke="${P.ink}" stroke-width="5" stroke-linecap="round"><path d="M126,70 l-7,-20"/><path d="M146,66 l5,-20"/></g>
  <circle cx="118" cy="47" r="7" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="151" cy="43" r="7" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
  <ellipse cx="140" cy="76" rx="26" ry="20" fill="${P.sun}" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="166" cy="90" rx="17" ry="12" fill="#F2D3A8" stroke="${P.ink}" stroke-width="2.8"/>
  <circle cx="176" cy="88" r="3.2" fill="${P.ink}"/>
  <circle cx="134" cy="70" r="5" fill="${P.ink}"/><circle cx="136" cy="68" r="1.8" fill="#fff"/>
  <path d="M160,99 q7,4 12,0" stroke="${P.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
`);

/* --- pets --- */
ART.turtle = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7EE"/>
  <ellipse cx="96" cy="130" rx="60" ry="42" fill="${P.green}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M96,88 l30,24 l-12,34 l-36,0 l-12,-34 z" fill="${P.greenD}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="162" cy="112" r="21" fill="#9BD98F" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="168" cy="106" r="4" fill="${P.ink}"/><circle cx="169" cy="105" r="1.4" fill="#fff"/>
  <path d="M176,120 q7,4 11,0" stroke="${P.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <g fill="#9BD98F" stroke="${P.ink}" stroke-width="2.8">
    <ellipse cx="62" cy="168" rx="14" ry="9"/><ellipse cx="130" cy="168" rx="14" ry="9"/>
  </g>
`);

ART.couch = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <rect x="36" y="80" width="128" height="50" rx="14" fill="${P.teal}" stroke="${P.ink}" stroke-width="3"/>
  <rect x="24" y="108" width="26" height="50" rx="11" fill="${P.tealD}" stroke="${P.ink}" stroke-width="3"/>
  <rect x="150" y="108" width="26" height="50" rx="11" fill="${P.tealD}" stroke="${P.ink}" stroke-width="3"/>
  <rect x="46" y="126" width="108" height="34" rx="10" fill="${P.tealD}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M62,94 q38,-8 76,0" stroke="${P.ink}" stroke-width="2.2" fill="none" opacity=".35"/>
  <path d="M40,160 l0,12 M160,160 l0,12" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
`);

ART.cage = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <circle cx="100" cy="18" r="7" fill="none" stroke="${P.ink}" stroke-width="3"/>
  <path d="M100,25 l0,6" stroke="${P.ink}" stroke-width="4"/>
  <path d="M58,88 q0,-58 42,-58 q42,0 42,58" fill="#EAF7FF" stroke="${P.ink}" stroke-width="3"/>
  <rect x="52" y="88" width="96" height="76" rx="6" fill="#EAF7FF" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="102" cy="130" rx="20" ry="16" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="120" cy="118" r="11" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M130,116 l12,4 l-12,4 z" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2"/>
  <circle cx="123" cy="115" r="2.6" fill="${P.ink}"/>
  <g stroke="${P.ink}" stroke-width="2.4">
    <path d="M74,44 l0,120"/><path d="M87,36 l0,128"/><path d="M113,36 l0,128"/><path d="M126,44 l0,120"/>
  </g>
  <rect x="44" y="160" width="112" height="16" rx="6" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
`);

/* --- position words: a cat and a crate --- */
const catSit = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M16,-16 q24,-2 19,-26" fill="none" stroke="${P.ink}" stroke-width="7" stroke-linecap="round"/>
  <ellipse cx="0" cy="-20" rx="21" ry="20" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="0" cy="-46" r="17" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M-15,-56 l-3,-15 l14,8 z" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M15,-56 l3,-15 l-14,8 z" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="-6" cy="-48" r="2.8" fill="${P.ink}"/><circle cx="6" cy="-48" r="2.8" fill="${P.ink}"/>
  <path d="M0,-40 l-3,3 q3,3 6,0 z" fill="${P.rose}" stroke="${P.ink}" stroke-width="1.6"/>
  <path d="M0,-37 q-7,7 -12,1 M0,-37 q7,7 12,1" stroke="${P.ink}" stroke-width="2" fill="none" stroke-linecap="round"/>
  <ellipse cx="-9" cy="-2" rx="7" ry="4" fill="#F2D3A8" stroke="${P.ink}" stroke-width="2"/>
  <ellipse cx="9" cy="-2" rx="7" ry="4" fill="#F2D3A8" stroke="${P.ink}" stroke-width="2"/>
</g>`;
const crate = (y) => `<g><rect x="46" y="${y}" width="108" height="58" rx="7" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M46,${y + 14} l108,0 M46,${y + 42} l108,0" stroke="${P.woodD}" stroke-width="3"/>
  <path d="M62,${y} l0,58 M138,${y} l0,58" stroke="${P.woodD}" stroke-width="2.4" opacity=".7"/></g>`;

ART.prepOn = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${catSit(100, 120, .92)}${crate(122)}
`);

ART.prepIn = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${catSit(100, 152, .92)}${crate(116)}
`);

ART.prepUnder = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <rect x="34" y="84" width="132" height="14" rx="5" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M52,98 l0,78 M148,98 l0,78" stroke="${P.ink}" stroke-width="8" stroke-linecap="round"/>
  ${catSit(100, 168, .82)}
`);

/* --- phonics Bb / Ll --- */
ART.ball = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <circle cx="100" cy="104" r="62" fill="#fff" stroke="${P.ink}" stroke-width="3.4"/>
  <path d="M100,76 l23,17 l-9,27 l-28,0 l-9,-27 z" fill="${P.ink}"/>
  <g stroke="${P.ink}" stroke-width="3" fill="none">
    <path d="M100,76 l0,-26"/><path d="M123,93 l25,-14"/><path d="M114,120 l17,22"/>
    <path d="M86,120 l-17,22"/><path d="M77,93 l-25,-14"/>
  </g>
  <g fill="${P.ink}">
    <circle cx="100" cy="46" r="9"/><circle cx="151" cy="76" r="9"/><circle cx="133" cy="146" r="9"/>
    <circle cx="67" cy="146" r="9"/><circle cx="49" cy="76" r="9"/>
  </g>
  <circle cx="100" cy="104" r="62" fill="none" stroke="${P.ink}" stroke-width="3.4"/>
`);

ART.boy = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  ${kid({ x: 100, y: 184, s: 1.05, skin: P.skinB, hair: P.hairA, style: "short", shirt: P.blue, noSkirt: true })}
`);

ART.banana = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M48,54 q6,78 76,96 q28,8 32,-12 q-76,-14 -84,-88 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M48,54 l-10,-16 q16,-6 20,12 z" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M150,138 q10,2 8,12" stroke="${P.woodD}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M62,74 q14,54 58,68" stroke="#F0A81E" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
`);

ART.bike = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <g fill="#fff" stroke="${P.ink}" stroke-width="5"><circle cx="56" cy="140" r="30"/><circle cx="146" cy="140" r="30"/></g>
  <g fill="none" stroke="#B9C2D0" stroke-width="2"><circle cx="56" cy="140" r="20"/><circle cx="146" cy="140" r="20"/></g>
  <g fill="none" stroke="${P.coral}" stroke-width="6" stroke-linecap="round">
    <path d="M56,140 l30,-46 l40,0 l20,46"/><path d="M86,94 l0,-18"/><path d="M56,140 l40,0"/>
  </g>
  <path d="M126,94 l0,-20" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
  <path d="M74,72 l24,0" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
  <path d="M86,66 l0,12" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>
  <rect x="132" y="58" width="30" height="24" rx="5" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M132,70 l30,0" stroke="${P.ink}" stroke-width="2"/>
`);

ART.lamp = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M60,112 l80,0 l-19,-60 l-42,0 z" fill="${P.green}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M60,112 q40,14 80,0" fill="none" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="94" y="112" width="12" height="38" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.6"/>
  <ellipse cx="100" cy="158" rx="36" ry="13" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <g stroke="${P.sun}" stroke-width="3" stroke-linecap="round"><path d="M78,42 l-10,-10"/><path d="M122,42 l10,-10"/><path d="M100,34 l0,-14"/></g>
`);

ART.lemon = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M40,112 q0,-44 60,-44 q60,0 60,44 q0,44 -60,44 q-60,0 -60,-44 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M40,112 q-14,-4 -16,-12 M160,112 q14,-4 16,-12" stroke="${P.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M112,70 q22,-20 42,-12 q-10,22 -36,20 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M70,88 q22,30 0,52" stroke="#F0A81E" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
`);

ART.leaf = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7EE"/>
  <path d="M100,26 q54,44 40,100 q-10,44 -40,50 q-30,-6 -40,-50 q-14,-56 40,-100 z" fill="${P.green}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M100,40 l0,124" stroke="${P.greenD}" stroke-width="4"/>
  <g stroke="${P.greenD}" stroke-width="3" fill="none" stroke-linecap="round">
    <path d="M100,70 l-24,16"/><path d="M100,70 l24,16"/><path d="M100,100 l-28,18"/>
    <path d="M100,100 l28,18"/><path d="M100,130 l-20,14"/><path d="M100,130 l20,14"/>
  </g>
`);

ART.lunch = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <rect x="34" y="88" width="132" height="82" rx="12" fill="${P.coral}" stroke="${P.ink}" stroke-width="3"/>
  <rect x="34" y="88" width="132" height="20" rx="8" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M86,88 l0,-14 q14,-14 28,0 l0,14" fill="none" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/>
  <path d="M50,88 l0,-24 l44,0 l0,24 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M50,74 l44,0" stroke="${P.green}" stroke-width="6"/>
  <circle cx="138" cy="128" r="15" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M138,113 q2,-9 11,-11" stroke="${P.greenD}" stroke-width="3" fill="none" stroke-linecap="round"/>
`);

/* --- phonics Uu / Jj --- */
ART.up = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <path d="M100,168 l0,-108 M62,94 l38,-42 l38,42" fill="none" stroke="${P.ink}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M100,168 l0,-108 M62,94 l38,-42 l38,42" fill="none" stroke="${P.green}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
`);

ART.unlock = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M66,98 l0,-18 q0,-30 34,-30 q34,0 34,30 l0,4" fill="none" stroke="${P.ink}" stroke-width="12" stroke-linecap="round"/>
  <rect x="56" y="96" width="88" height="68" rx="13" fill="${P.sun}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="100" cy="124" r="9" fill="${P.ink}"/>
  <path d="M100,131 l0,16" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
`);

ART.umbrella = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <path d="M28,104 q72,-74 144,0 q-19,-14 -36,0 q-18,-14 -36,0 q-18,-14 -36,0 q-17,-14 -36,0 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M100,104 l0,52 q0,17 17,17 q11,0 13,-11" fill="none" stroke="${P.ink}" stroke-width="5" stroke-linecap="round"/>
  <path d="M100,30 l0,-10" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>
  <g stroke="${P.coralD}" stroke-width="2.4" fill="none"><path d="M64,104 q36,-62 72,0"/></g>
`);

ART.jam = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <rect x="54" y="72" width="92" height="100" rx="14" fill="#F2D3A8" stroke="${P.ink}" stroke-width="3"/>
  <rect x="58" y="86" width="84" height="82" rx="10" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="48" y="54" width="104" height="22" rx="8" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="68" y="104" width="64" height="44" rx="7" fill="#fff" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="100" cy="122" r="11" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.2"/>
  <path d="M100,111 l0,-6 M92,109 q8,-8 16,0" stroke="${P.greenD}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
`);

ART.jar = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#F3F0FF"/>
  <rect x="54" y="66" width="92" height="106" rx="16" fill="#E8F6FF" stroke="${P.ink}" stroke-width="3"/>
  <rect x="46" y="46" width="108" height="24" rx="8" fill="${P.purple}" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M68,96 l0,58" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".85"/>
  <path d="M54,142 q46,14 92,0" fill="none" stroke="${P.ink}" stroke-width="2" opacity=".25"/>
`);

ART.jacket = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <path d="M70,52 q30,-12 60,0 l24,28 l-17,17 l-9,-11 l0,74 q-30,10 -60,0 l0,-74 l-9,11 l-17,-17 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M100,54 l0,106" stroke="${P.ink}" stroke-width="3"/>
  <path d="M84,54 q16,16 32,0" fill="none" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="100" cy="112" r="4" fill="${P.sun}" stroke="${P.ink}" stroke-width="2"/>
  <rect x="64" y="118" width="15" height="18" rx="3" fill="${P.blueD}" stroke="${P.ink}" stroke-width="2.2"/>
  <rect x="121" y="118" width="15" height="18" rx="3" fill="${P.blueD}" stroke="${P.ink}" stroke-width="2.2"/>
`);

ART.jellyfish = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#E8F6FF"/>
  <path d="M52,104 q0,-58 48,-58 q48,0 48,58 q-48,16 -96,0 z" fill="#9BD0F0" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <g stroke="${P.purple}" stroke-width="5" fill="none" stroke-linecap="round">
    <path d="M70,116 q-8,26 4,46"/><path d="M92,120 q7,24 -2,46"/>
    <path d="M114,120 q-7,24 2,46"/><path d="M134,116 q8,26 -4,46"/>
  </g>
  <circle cx="86" cy="88" r="4.6" fill="${P.ink}"/><circle cx="114" cy="88" r="4.6" fill="${P.ink}"/>
  <path d="M91,102 q9,8 18,0" stroke="${P.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
`);

ART.jeans = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  <path d="M64,44 l72,0 l8,54 l-14,70 l-22,0 l-8,-58 l-8,58 l-22,0 l-14,-70 z" fill="#4A6FA5" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M64,60 l72,0" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M100,60 l0,44" stroke="${P.ink}" stroke-width="2.2" stroke-dasharray="4 5"/>
  <rect x="70" y="46" width="16" height="9" rx="2" fill="${P.sun}" stroke="${P.ink}" stroke-width="2"/>
  <rect x="114" y="46" width="16" height="9" rx="2" fill="${P.sun}" stroke="${P.ink}" stroke-width="2"/>
  <path d="M74,150 l4,14 M126,150 l-4,14" stroke="${P.ink}" stroke-width="2.2" opacity=".5"/>
`);

/* --- letter cards Bb, Ll, Uu, Jj --- */
ART.letterB = u3Letter(
  `<path class="s1" d="M58,146 L58,58 L92,58 q26,0 26,22 q0,22 -26,22 L58,102 L94,102 q28,0 28,22 q0,22 -28,22 L58,146" stroke="${P.blue}" stroke-width="14"/>`,
  `<path d="M148,76 L148,124" stroke="${P.coral}" stroke-width="8"/><circle cx="159" cy="114" r="10" stroke="${P.coral}" stroke-width="8"/>`);
ART.letterL = u3Letter(
  `<path class="s1" d="M62,58 L62,146 L124,146" stroke="${P.blue}" stroke-width="14"/>`,
  `<path d="M160,74 L160,124" stroke="${P.coral}" stroke-width="8"/>`);
ART.letterU = u3Letter(
  `<path class="s1" d="M60,58 L60,112 q0,34 40,34 q40,0 40,-34 L140,58" stroke="${P.blue}" stroke-width="14"/>`,
  `<path d="M148,98 L148,114 q0,10 9,10 q9,0 9,-10 L166,98" stroke="${P.coral}" stroke-width="7"/>`);
ART.letterJ = u3Letter(
  `<path class="s1" d="M134,58 L134,118 q0,28 -32,28 q-26,0 -28,-22" stroke="${P.blue}" stroke-width="14"/>`,
  `<path d="M162,98 L162,118 q0,10 -9,10 q-6,0 -7,-5" stroke="${P.coral}" stroke-width="7"/><circle cx="162" cy="84" r="3.4" fill="${P.coral}"/>`);

/* --- unit 6 cover --- */
ART.jungle = S(`${DEFS}${sky()}
  ${cloud(148, 38, .7)}
  <circle cx="46" cy="40" r="15" fill="${P.sun}"/>
  <path d="M0,150 q50,-16 100,0 q50,16 100,0 l0,50 l-200,0 z" fill="${P.green}"/>
  <g stroke="${P.woodD}" stroke-width="9" stroke-linecap="round"><path d="M56,158 l0,-44"/><path d="M144,158 l0,-50"/></g>
  <circle cx="56" cy="102" r="30" fill="${P.greenD}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="144" cy="96" r="34" fill="${P.greenD}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="100" cy="112" r="24" fill="${P.green}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="100" cy="132" r="9" fill="${P.sunD}" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="94" cy="130" r="1.8" fill="${P.ink}"/><circle cx="106" cy="130" r="1.8" fill="${P.ink}"/>
`);

/* ============================================================
   BANK ART — pictures for the assessment section, all drawn here
   ============================================================ */
const bankBg = (c = "#FFF6E4") => `<rect x="0" y="0" width="200" height="200" fill="${c}"/>`;

ART.car = S(`${DEFS}${bankBg("#EAF7FF")}
  <path d="M26,128 l4,-18 q3,-13 17,-16 l16,-3 l14,-16 q4,-6 11,-6 l40,0 q9,0 15,7 l15,17 l15,4 q12,3 12,15 l0,14 q0,8 -8,8 l-143,0 q-8,0 -8,-8 z" fill="${P.coralD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M78,94 l13,-15 q3,-4 8,-4 l33,0 q5,0 8,4 l13,15 z" fill="#CFEBFF" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M124,75 l0,19" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="66" cy="146" r="17" fill="#3B3550" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="66" cy="146" r="7" fill="#B9C3D6" stroke="${P.ink}" stroke-width="2"/>
  <circle cx="142" cy="146" r="17" fill="#3B3550" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="142" cy="146" r="7" fill="#B9C3D6" stroke="${P.ink}" stroke-width="2"/>
  <circle cx="168" cy="122" r="6" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.2"/>
`);

ART.carrot = S(`${DEFS}${bankBg("#FFF6E4")}
  <path d="M72,66 L128,66 Q136,110 100,176 Q64,110 72,66 Z" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M78,84 q22,8 44,0 M82,104 q18,7 36,0 M88,126 q12,5 24,0" stroke="#C97F14" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M100,66 q-2,-22 -18,-32 M100,66 q0,-24 2,-34 M100,66 q16,-18 30,-26" stroke="${P.greenD}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M100,66 q-14,-10 -20,-24 q16,2 22,16" fill="${P.green}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M100,66 q14,-12 26,-18 q-2,16 -18,22" fill="${P.green}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
`);

ART.doll = S(`${DEFS}${bankBg("#FFF6E4")}
  <path d="M100,74 q-16,0 -18,22 l-6,44 q20,10 48,0 l-6,-44 q-2,-22 -18,-22 z" fill="${P.rose}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M84,96 l-16,26 M116,96 l16,26" stroke="${P.skinA}" stroke-width="9" stroke-linecap="round"/>
  <path d="M88,150 l-4,26 M112,150 l4,26" stroke="${P.skinA}" stroke-width="9" stroke-linecap="round"/>
  <ellipse cx="84" cy="178" rx="10" ry="6" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.2"/>
  <ellipse cx="116" cy="178" rx="10" ry="6" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.2"/>
  <circle cx="100" cy="56" r="26" fill="${P.skinA}" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M74,52 q2,-26 26,-26 q24,0 26,26 q-10,-10 -26,-10 q-16,0 -26,10 z" fill="${P.hairB}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <circle cx="66" cy="60" r="9" fill="${P.hairB}" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="134" cy="60" r="9" fill="${P.hairB}" stroke="${P.ink}" stroke-width="2.4"/>
  ${face(100, 56)}
`);

ART.eggplant = S(`${DEFS}${bankBg("#FFF6E4")}
  <path d="M100,58 q34,4 40,44 q6,44 -40,62 q-46,-18 -40,-62 q6,-40 40,-44 z" fill="#8A63D2" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M84,96 q4,-26 16,-34" stroke="#6F4CB8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
  <path d="M100,58 q-30,-6 -34,-22 q18,-6 34,10 q16,-16 34,-10 q-4,16 -34,22 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M100,46 l0,-24" stroke="${P.greenD}" stroke-width="6" stroke-linecap="round"/>
`);

ART.fan = S(`${DEFS}${bankBg("#EAF7FF")}
  <circle cx="100" cy="92" r="52" fill="#fff" stroke="${P.ink}" stroke-width="3"/>
  <g stroke="${P.ink}" stroke-width="2.2" fill="none">
    <circle cx="100" cy="92" r="52"/><circle cx="100" cy="92" r="40"/>
    <path d="M60,60 l80,64 M140,60 l-80,64 M100,40 l0,104 M48,92 l104,0"/>
  </g>
  <g fill="${P.blue}" stroke="${P.ink}" stroke-width="2.4">
    <path d="M100,92 q22,-16 30,2 q-10,18 -30,-2 z"/>
    <path d="M100,92 q-22,16 -30,-2 q10,-18 30,2 z"/>
    <path d="M100,92 q16,22 -2,30 q-18,-10 2,-30 z"/>
    <path d="M100,92 q-16,-22 2,-30 q18,10 -2,30 z"/>
  </g>
  <circle cx="100" cy="92" r="10" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M100,144 l0,14" stroke="${P.ink}" stroke-width="4"/>
  <path d="M62,176 q38,-16 76,0 q-38,10 -76,0 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
`);

ART.fish = S(`${DEFS}${bankBg("#EAF7FF")}
  <path d="M56,102 q26,-34 62,-34 q34,0 40,34 q-6,34 -40,34 q-36,0 -62,-34 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M56,102 l-30,-24 q-6,24 0,48 z" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M96,70 q10,-24 26,-14 q-4,14 -14,20" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="140" cy="94" r="7" fill="${P.ink}"/>
  <circle cx="142" cy="92" r="2.4" fill="#fff"/>
  <path d="M158,110 q10,4 12,-4" stroke="${P.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M100,116 q14,10 26,0" stroke="${P.sunD}" stroke-width="3" fill="none" stroke-linecap="round"/>
`);

ART.fork = S(`${DEFS}${bankBg("#FFF6E4")}
  <rect x="92" y="88" width="16" height="86" rx="8" fill="#C6CEE0" stroke="${P.ink}" stroke-width="3"/>
  <path d="M70,34 l0,34 q0,16 14,16 l32,0 q14,0 14,-16 l0,-34" fill="none" stroke="${P.ink}" stroke-width="3"/>
  <rect x="68" y="28" width="10" height="42" rx="5" fill="#C6CEE0" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="86" y="28" width="10" height="42" rx="5" fill="#C6CEE0" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="104" y="28" width="10" height="42" rx="5" fill="#C6CEE0" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="122" y="28" width="10" height="42" rx="5" fill="#C6CEE0" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M68,70 q32,20 64,0 l0,10 q-32,20 -64,0 z" fill="#C6CEE0" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
`);

ART.fox = S(`${DEFS}${bankBg("#FFF6E4")}
  <path d="M124,150 q34,-6 40,-40 q4,-20 -12,-22 q-10,0 -14,14 q-4,20 -20,30" fill="${P.coralD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M156,96 q10,4 8,14" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>
  <ellipse cx="94" cy="140" rx="40" ry="34" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M96,120 q-20,10 -18,34 q18,8 34,-2" fill="#FFF3DC" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M60,84 l-4,-32 l30,18 z" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M116,84 l4,-32 l-30,18 z" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M64,86 q-6,-14 2,-22 l14,10" fill="#3B3550" opacity=".55"/>
  <path d="M112,86 q6,-14 -2,-22 l-14,10" fill="#3B3550" opacity=".55"/>
  <ellipse cx="88" cy="92" rx="34" ry="30" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M56,96 q-6,18 10,26 q14,6 24,-2 q-14,-14 -34,-24 z" fill="#FFF3DC" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="42" cy="106" r="5" fill="${P.ink}"/>
  <circle cx="78" cy="84" r="4.6" fill="${P.ink}"/>
  <circle cx="106" cy="84" r="4.6" fill="${P.ink}"/>
  <path d="M62,142 l-4,26 M84,148 l0,22" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
`);

ART.frog = S(`${DEFS}${bankBg("#EAF7FF")}
  <ellipse cx="104" cy="128" rx="56" ry="42" fill="${P.green}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="72" cy="74" r="24" fill="${P.green}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="132" cy="74" r="24" fill="${P.green}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="72" cy="72" r="12" fill="#fff" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="132" cy="72" r="12" fill="#fff" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="74" cy="74" r="6" fill="${P.ink}"/>
  <circle cx="134" cy="74" r="6" fill="${P.ink}"/>
  <path d="M74,120 q30,26 60,0" stroke="${P.ink}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  <circle cx="76" cy="108" r="5" fill="${P.rose}" opacity=".6"/>
  <circle cx="134" cy="108" r="5" fill="${P.rose}" opacity=".6"/>
  <path d="M52,150 q-24,6 -22,26 q22,6 34,-10 M156,150 q24,6 22,26 q-22,6 -34,-10" fill="${P.greenD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M84,166 q20,10 40,0" stroke="${P.greenD}" stroke-width="3" fill="none" stroke-linecap="round"/>
`);

ART.girl = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  ${kid({ ...MAYA, x: 100, y: 182, s: 1.05, pose: "down" })}
`);

ART.gloves = S(`${DEFS}${bankBg("#EAF7FF")}
  <path d="M46,96 q-8,-30 4,-34 q10,-4 14,16 l4,14 l2,-32 q1,-14 12,-14 q11,0 12,14 l2,32 l6,-20 q4,-14 14,-10 q10,4 4,22 l-10,32 q-6,26 -30,26 q-24,0 -30,-26 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M52,140 q24,12 46,0 l0,18 q-22,12 -46,0 z" fill="${P.blueD}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M132,96 q-6,-24 4,-28 q9,-4 12,14 l6,28 l4,-26 q2,-14 12,-12 q10,2 8,18 l-4,30 q-4,30 -28,30 q-22,0 -22,-26 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M126,142 q22,10 44,0 l0,16 q-22,10 -44,0 z" fill="${P.blueD}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
`);

ART.goat = S(`${DEFS}${bankBg("#EAF7FF")}
  <rect x="52" y="140" width="17" height="48" rx="8" fill="#F4F2EC" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="78" y="140" width="17" height="48" rx="8" fill="#F4F2EC" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="106" y="140" width="17" height="48" rx="8" fill="#F4F2EC" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="130" y="140" width="17" height="48" rx="8" fill="#F4F2EC" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M60,110 q-16,-6 -18,6 q-2,12 16,14" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="98" cy="112" rx="54" ry="38" fill="#F4F2EC" stroke="${P.ink}" stroke-width="3"/>
  <path d="M74,100 q26,-14 50,4" stroke="#E3DFD4" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M148,100 q22,-2 26,-18 q2,-12 -10,-14 q-14,-2 -18,12 q-2,12 -10,20 z" fill="#F4F2EC" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M138,74 q-6,-22 4,-32 q10,10 8,26" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M154,68 q4,-24 16,-28 q4,14 -4,26" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <ellipse cx="128" cy="90" rx="8" ry="5" fill="#F4F2EC" stroke="${P.ink}" stroke-width="2.4" transform="rotate(-18 128 90)"/>
  <circle cx="156" cy="86" r="4.4" fill="${P.ink}"/>
  <path d="M172,90 q10,0 10,6 q0,6 -10,6" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M164,102 q6,14 -2,24" stroke="#DDD8CC" stroke-width="9" fill="none" stroke-linecap="round"/>
`);

ART.grapes = S(`${DEFS}${bankBg("#FFF6E4")}
  <path d="M100,42 q-26,-8 -40,-24 q26,-4 40,14 q14,-18 40,-14 q-14,16 -40,24 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M100,40 l0,18" stroke="${P.woodD}" stroke-width="6" stroke-linecap="round"/>
  <g fill="#7B4FB8" stroke="${P.ink}" stroke-width="2.6">
    <circle cx="76" cy="76" r="15"/><circle cx="100" cy="70" r="15"/><circle cx="124" cy="76" r="15"/>
    <circle cx="86" cy="102" r="15"/><circle cx="114" cy="102" r="15"/>
    <circle cx="100" cy="128" r="15"/><circle cx="76" cy="128" r="13"/><circle cx="124" cy="128" r="13"/>
    <circle cx="100" cy="156" r="13"/>
  </g>
  <circle cx="94" cy="64" r="3.4" fill="#B79BE8"/>
  <circle cx="80" cy="70" r="3" fill="#B79BE8"/>
`);

ART.house = S(`${DEFS}${bankBg("#EAF7FF")}
  <rect x="42" y="96" width="116" height="76" fill="#FFF3DC" stroke="${P.ink}" stroke-width="3"/>
  <path d="M32,98 L100,44 L168,98 z" fill="${P.coralD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <rect x="130" y="52" width="14" height="26" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="84" y="126" width="32" height="46" rx="3" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.8"/>
  <circle cx="110" cy="150" r="3.4" fill="${P.ink}"/>
  <rect x="54" y="112" width="26" height="24" fill="#CFEBFF" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="120" y="112" width="26" height="24" fill="#CFEBFF" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M67,112 l0,24 M54,124 l26,0 M133,112 l0,24 M120,124 l26,0" stroke="${P.ink}" stroke-width="2"/>
  <path d="M30,172 l140,0" stroke="${P.greenD}" stroke-width="5" stroke-linecap="round"/>
`);

ART.key = S(`${DEFS}${bankBg("#FFF6E4")}
  <circle cx="72" cy="100" r="34" fill="none" stroke="${P.sunD}" stroke-width="18"/>
  <circle cx="72" cy="100" r="34" fill="none" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="72" cy="100" r="18" fill="none" stroke="${P.ink}" stroke-width="3"/>
  <rect x="104" y="90" width="72" height="20" rx="6" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M138,110 l0,22 l14,0 l0,-22 M160,110 l0,16 l12,0 l0,-16" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M56,78 q10,-10 22,-8" stroke="#FFE28A" stroke-width="4" fill="none" stroke-linecap="round"/>
`);

ART.ladybug = S(`${DEFS}${bankBg("#EAF7FF")}
  <ellipse cx="100" cy="126" rx="60" ry="48" fill="${P.coralD}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M100,78 l0,96" stroke="${P.ink}" stroke-width="3.4"/>
  <circle cx="100" cy="82" r="26" fill="#3B3550" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="88" cy="74" r="5" fill="#fff"/><circle cx="112" cy="74" r="5" fill="#fff"/>
  <circle cx="89" cy="75" r="2.4" fill="${P.ink}"/><circle cx="113" cy="75" r="2.4" fill="${P.ink}"/>
  <path d="M84,60 q-12,-14 -22,-14 M116,60 q12,-14 22,-14" stroke="${P.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <g fill="${P.ink}">
    <circle cx="74" cy="112" r="9"/><circle cx="126" cy="112" r="9"/>
    <circle cx="74" cy="146" r="8"/><circle cx="126" cy="146" r="8"/>
    <circle cx="100" cy="126" r="7"/><circle cx="100" cy="160" r="6"/>
  </g>
  <path d="M56,110 q-18,-6 -24,4 M56,132 q-20,2 -24,14 M144,110 q18,-6 24,4 M144,132 q20,2 24,14 M66,166 q-12,8 -14,18 M134,166 q12,8 14,18" stroke="${P.ink}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
`);

ART.mango = S(`${DEFS}${bankBg("#FFF6E4")}
  <path d="M104,58 q40,-2 46,44 q6,46 -44,66 q-48,-16 -44,-60 q4,-46 42,-50 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M108,58 q34,2 40,44 q4,40 -30,60 q22,-6 26,-46 q4,-46 -36,-58 z" fill="${P.coralD}" opacity=".55"/>
  <path d="M104,58 q40,-2 46,44" fill="none" stroke="#E85C6E" stroke-width="4" opacity=".5"/>
  <path d="M74,92 q-8,26 6,46" stroke="#FFEFB8" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M104,58 l0,-16" stroke="${P.woodD}" stroke-width="6" stroke-linecap="round"/>
  <path d="M104,46 q24,-16 44,-6 q-12,20 -40,14 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M108,44 q16,-8 30,-2" stroke="${P.greenD}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
`);

ART.mouse = S(`${DEFS}${bankBg("#EAF7FF")}
  <ellipse cx="98" cy="128" rx="52" ry="38" fill="#C9C6D6" stroke="${P.ink}" stroke-width="3"/>
  <path d="M50,132 q-26,10 -30,40" stroke="${P.ink}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  <circle cx="70" cy="82" r="24" fill="#C9C6D6" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="70" cy="82" r="13" fill="${P.rose}" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="126" cy="82" r="24" fill="#C9C6D6" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="126" cy="82" r="13" fill="${P.rose}" stroke="${P.ink}" stroke-width="2.4"/>
  <ellipse cx="132" cy="118" rx="34" ry="28" fill="#C9C6D6" stroke="${P.ink}" stroke-width="3"/>
  <path d="M166,126 q10,4 12,-2" stroke="${P.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <circle cx="164" cy="118" r="5" fill="${P.ink}"/>
  <circle cx="140" cy="108" r="4.4" fill="${P.ink}"/>
  <path d="M160,140 q10,6 4,12 M148,142 q6,8 0,12" stroke="${P.ink}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <path d="M76,158 l-6,16 M104,162 l2,14" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
`);

ART.nail = S(`${DEFS}${bankBg("#EAF7FF")}
  <rect x="86" y="24" width="30" height="16" rx="6" fill="#B9C3D6" stroke="${P.ink}" stroke-width="3"/>
  <path d="M94,40 l14,0 l0,104 l-7,26 l-7,-26 z" fill="#C6CEE0" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M94,40 l14,0 l0,104 l-7,26 l-7,-26 z" fill="#E7ECF5" opacity=".6"/>
  <path d="M100,48 l0,96" stroke="${P.ink}" stroke-width="1.8" opacity=".35"/>
  <path d="M60,120 l24,-16 M56,140 l22,-14" stroke="#B9C3D6" stroke-width="3" stroke-linecap="round" opacity=".7"/>
`);

ART.nurse = S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#EAF7FF"/>
  ${kid({ skin: P.skinA, style: "hijab", hijab: "#8FCFC0", shirt: "#8FCFC0", skirt: "#6FB9A8", x: 82, y: 186, s: 1.1, pose: "down" })}
  <rect x="96" y="98" width="52" height="66" rx="7" fill="#fff" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="106" y="112" width="32" height="4" rx="2" fill="${P.blue}"/>
  <rect x="106" y="124" width="32" height="4" rx="2" fill="${P.blue}"/>
  <rect x="106" y="136" width="20" height="4" rx="2" fill="${P.blue}"/>
  <rect x="112" y="90" width="20" height="10" rx="4" fill="#B9C3D6" stroke="${P.ink}" stroke-width="2.2"/>
  <path d="M122,80 l0,-10 M117,75 l10,0" stroke="${P.coralD}" stroke-width="4" stroke-linecap="round"/>
`);

ART.octopus = S(`${DEFS}${bankBg("#EAF7FF")}
  ${[-64, -42, -21, 0, 21, 42, 64].map((a) => `<g transform="rotate(${a} 100 112)"><rect x="92" y="116" width="16" height="52" rx="8" fill="${P.purple}" stroke="${P.ink}" stroke-width="3"/></g>`).join("")}
  <path d="M100,36 q46,0 46,50 q0,28 -46,28 q-46,0 -46,-28 q0,-50 46,-50 z" fill="${P.purple}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="82" cy="76" r="12" fill="#fff" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="118" cy="76" r="12" fill="#fff" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="84" cy="78" r="5.4" fill="${P.ink}"/>
  <circle cx="120" cy="78" r="5.4" fill="${P.ink}"/>
  <path d="M90,96 q10,8 20,0" stroke="${P.ink}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
  <circle cx="66" cy="94" r="6" fill="${P.rose}" opacity=".7"/>
  <circle cx="134" cy="94" r="6" fill="${P.rose}" opacity=".7"/>
  <circle cx="100" cy="52" r="5" fill="#B79BE8" opacity=".9"/>
`);

ART.olives = S(`${DEFS}${bankBg("#FFF6E4")}
  <path d="M34,60 q60,4 128,66" stroke="${P.greenD}" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M60,70 q10,-24 34,-16 q-6,24 -34,16 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M112,86 q22,-14 36,2 q-14,18 -36,-2 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M74,104 q-6,18 12,26 q18,-8 12,-26 z" fill="none"/>
  <ellipse cx="86" cy="116" rx="17" ry="21" fill="#9BBE3E" stroke="${P.ink}" stroke-width="2.8"/>
  <ellipse cx="80" cy="108" rx="5" ry="7" fill="#C6DE84" opacity=".85"/>
  <ellipse cx="126" cy="140" rx="17" ry="21" fill="#9BBE3E" stroke="${P.ink}" stroke-width="2.8"/>
  <ellipse cx="120" cy="132" rx="5" ry="7" fill="#C6DE84" opacity=".85"/>
  <ellipse cx="92" cy="164" rx="16" ry="19" fill="#8FB235" stroke="${P.ink}" stroke-width="2.8"/>
  <ellipse cx="87" cy="157" rx="4.6" ry="6" fill="#C6DE84" opacity=".85"/>
  <path d="M86,96 l2,-12 M126,120 l2,-12 M92,146 l2,-10" stroke="${P.greenD}" stroke-width="3" stroke-linecap="round"/>
`);

ART.ostrich = S(`${DEFS}${bankBg("#FFF6E4")}
  <ellipse cx="104" cy="124" rx="50" ry="44" fill="#3B3550" stroke="${P.ink}" stroke-width="3"/>
  <path d="M120,92 q22,-20 26,-46 q2,-14 -8,-16 q-12,-2 -16,14 q-6,26 -18,38" fill="none" stroke="#3B3550" stroke-width="13" stroke-linecap="round"/>
  <circle cx="140" cy="40" r="17" fill="#3B3550" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="146" cy="36" r="4" fill="#fff"/><circle cx="147" cy="36" r="2" fill="${P.ink}"/>
  <path d="M156,44 q12,2 12,8 q-2,6 -12,4 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M120,92 q16,14 10,34" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
  <path d="M92,164 l-6,20 M118,164 l4,20" stroke="${P.rose}" stroke-width="7" stroke-linecap="round"/>
  <path d="M84,182 q-12,4 -16,-2 M122,182 q12,4 16,-2" stroke="${P.ink}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M62,112 q-16,4 -18,20 q16,8 26,-4" fill="#3B3550" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
`);

ART.potato = S(`${DEFS}${bankBg("#FFF6E4")}
  <path d="M58,104 q-6,-34 30,-42 q40,-10 56,22 q14,30 -12,52 q-30,24 -58,4 q-12,-14 -16,-36 z" fill="#C89B62" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M72,92 q4,-14 18,-18" stroke="#E0BC8C" stroke-width="5" fill="none" stroke-linecap="round"/>
  <g fill="#8B6534">
    <ellipse cx="86" cy="112" rx="5" ry="4"/><ellipse cx="116" cy="96" rx="5" ry="4"/>
    <ellipse cx="106" cy="132" rx="5" ry="4"/><ellipse cx="74" cy="130" rx="4" ry="3.4"/>
  </g>
`);

ART.ring = S(`${DEFS}${bankBg("#FFF6E4")}
  <circle cx="100" cy="126" r="40" fill="none" stroke="${P.sunD}" stroke-width="18"/>
  <circle cx="100" cy="126" r="40" fill="none" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="100" cy="126" r="26" fill="none" stroke="${P.ink}" stroke-width="3"/>
  <path d="M100,34 l24,22 l-24,26 l-24,-26 z" fill="#8FD6F0" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M100,34 l-24,22 l24,0 z" fill="#BEE9F8"/>
  <path d="M76,56 l24,26 l24,-26" fill="none" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M62,112 q8,-14 20,-20" stroke="#FFE28A" stroke-width="5" fill="none" stroke-linecap="round"/>
`);

ART.robot = S(`${DEFS}${bankBg("#EAF7FF")}
  <path d="M100,26 l0,16" stroke="${P.ink}" stroke-width="3.4"/>
  <circle cx="100" cy="22" r="8" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="58" y="42" width="84" height="62" rx="16" fill="#C6CEE0" stroke="${P.ink}" stroke-width="3"/>
  <rect x="70" y="58" width="60" height="30" rx="8" fill="#3B3550" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="84" cy="73" r="7" fill="#8FD6F0"/>
  <circle cx="116" cy="73" r="7" fill="#8FD6F0"/>
  <path d="M88,96 q12,6 24,0" stroke="${P.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <rect x="66" y="108" width="68" height="54" rx="12" fill="${P.blue}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="88" cy="130" r="7" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.2"/>
  <rect x="102" y="124" width="22" height="12" rx="4" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.2"/>
  <rect x="40" y="112" width="20" height="40" rx="9" fill="#C6CEE0" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="140" y="112" width="20" height="40" rx="9" fill="#C6CEE0" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="76" y="162" width="16" height="24" rx="6" fill="#C6CEE0" stroke="${P.ink}" stroke-width="2.8"/>
  <rect x="108" y="162" width="16" height="24" rx="6" fill="#C6CEE0" stroke="${P.ink}" stroke-width="2.8"/>
`);

ART.spider = S(`${DEFS}${bankBg("#EAF7FF")}
  <g stroke="${P.ink}" stroke-width="3" fill="none" stroke-linecap="round">
    <path d="M76,112 q-26,-16 -34,-40 M76,124 q-28,0 -40,-14 M76,134 q-26,12 -34,34 M80,144 q-18,18 -20,34"/>
    <path d="M124,112 q26,-16 34,-40 M124,124 q28,0 40,-14 M124,134 q26,12 34,34 M120,144 q18,18 20,34"/>
  </g>
  <ellipse cx="100" cy="140" rx="30" ry="28" fill="${P.woodD}" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="100" cy="104" rx="24" ry="22" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="90" cy="98" r="6" fill="#fff" stroke="${P.ink}" stroke-width="2.2"/>
  <circle cx="110" cy="98" r="6" fill="#fff" stroke="${P.ink}" stroke-width="2.2"/>
  <circle cx="91" cy="99" r="2.8" fill="${P.ink}"/>
  <circle cx="111" cy="99" r="2.8" fill="${P.ink}"/>
  <path d="M92,116 q8,6 16,0" stroke="${P.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M100,140 l0,16 M88,144 q10,8 24,0" stroke="${P.ink}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".5"/>
`);

ART.train = S(`${DEFS}${bankBg("#EAF7FF")}
  <rect x="104" y="92" width="72" height="46" rx="8" fill="${P.sun}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M110,92 l0,-16 l58,0 l0,16" fill="none" stroke="${P.ink}" stroke-width="3"/>
  <path d="M108,76 l62,0" stroke="${P.woodD}" stroke-width="8" stroke-linecap="round"/>
  <rect x="26" y="76" width="66" height="62" rx="10" fill="${P.blue}" stroke="${P.ink}" stroke-width="3"/>
  <rect x="36" y="88" width="26" height="22" rx="5" fill="#CFEBFF" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="34" y="44" width="20" height="34" rx="6" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M34,44 q10,-10 20,0" fill="${P.ink}"/>
  <circle cx="22" cy="68" r="12" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="48" cy="146" r="18" fill="#3B3550" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="48" cy="146" r="7" fill="#B9C3D6"/>
  <circle cx="92" cy="146" r="18" fill="#3B3550" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="92" cy="146" r="7" fill="#B9C3D6"/>
  <circle cx="140" cy="146" r="14" fill="#3B3550" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="140" cy="146" r="5" fill="#B9C3D6"/>
  <circle cx="162" cy="146" r="14" fill="#3B3550" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="162" cy="146" r="5" fill="#B9C3D6"/>
  <path d="M100,132 l4,0" stroke="${P.ink}" stroke-width="4"/>
`);

ART.shakeHands = ART.shakeHands || S(`${DEFS}
  <rect x="0" y="0" width="200" height="200" fill="#FFF6E4"/>
  <path d="M0,140 l54,-26 l0,40 l-54,22 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M200,140 l-54,-26 l0,40 l54,22 z" fill="${P.teal}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M50,104 q22,-8 34,6 q6,6 14,6 q10,0 16,-4 q14,-10 30,-2" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M62,116 q18,-4 30,8 q10,10 22,2 q12,-8 26,-4" fill="${P.skinB}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M74,112 l0,12 M88,116 l0,12 M102,120 l0,12" stroke="${P.ink}" stroke-width="2.2" opacity=".45"/>
  <path d="M46,84 l0,26 M158,84 l0,26" stroke="${P.ink}" stroke-width="2.4" opacity=".3"/>
`);

/* ---------- pictures for Unit 1 words that had no honest drawing ---------- */
const unitBg = (c = "#EAF7FF") => `<rect x="0" y="0" width="200" height="200" fill="${c}"/>`;

ART.toothbrush = S(`${DEFS}${unitBg("#EAF3FF")}
  <g transform="rotate(-24 100 100)">
    <rect x="26" y="88" width="96" height="24" rx="12" fill="${P.teal}" stroke="${P.ink}" stroke-width="3"/>
    <rect x="116" y="84" width="58" height="32" rx="12" fill="#FFF3D6" stroke="${P.ink}" stroke-width="3"/>
    <g stroke="${P.blue}" stroke-width="3.4" stroke-linecap="round">
      <path d="M126,92 v16"/><path d="M136,92 v16"/><path d="M146,92 v16"/><path d="M156,92 v16"/>
    </g>
    <path d="M128,82 q10,-10 22,-2 q10,7 22,0" fill="none" stroke="${P.white}" stroke-width="7" stroke-linecap="round" opacity=".95"/>
    <circle cx="46" cy="100" r="5" fill="${P.sun}" stroke="${P.ink}" stroke-width="2"/>
  </g>
`);

ART.sharpMind = S(`${DEFS}${unitBg("#FFF7E6")}
  <circle cx="100" cy="98" r="40" fill="${P.sun}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M88,132 q12,8 24,0" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
  <rect x="88" y="136" width="24" height="14" rx="4" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M100,110 v-12 M92,98 q8,-12 16,0" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
  <g stroke="${P.sunD}" stroke-width="4.6" stroke-linecap="round">
    <path d="M100,40 v-14"/><path d="M62,56 l-10,-10"/><path d="M138,56 l10,-10"/><path d="M48,98 h-14"/><path d="M152,98 h14"/>
    <path d="M66,124 l-10,10"/><path d="M134,124 l10,10"/>
  </g>
`);

ART.calendar = S(`${DEFS}${unitBg("#EAF7EE")}
  <rect x="34" y="40" width="132" height="128" rx="12" fill="${P.white}" stroke="${P.ink}" stroke-width="3"/>
  <rect x="34" y="40" width="132" height="30" rx="12" fill="${P.coral}" stroke="${P.ink}" stroke-width="3"/>
  <rect x="58" y="28" width="12" height="24" rx="6" fill="${P.ink}"/>
  <rect x="130" y="28" width="12" height="24" rx="6" fill="${P.ink}"/>
  <g stroke="${P.ink}" stroke-width="2.4" opacity=".55">
    <path d="M56,86 h24"/><path d="M96,86 h24"/><path d="M56,112 h24"/><path d="M56,138 h24"/><path d="M96,112 h24"/>
  </g>
  <g stroke="${P.greenD}" stroke-width="4.6" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M92,84 l6,7 l12,-15"/><path d="M118,110 l6,7 l12,-15"/><path d="M92,136 l6,7 l12,-15"/>
  </g>
`);

ART.smellNose = S(`${DEFS}${unitBg("#FDF2F6")}
  <path d="M100,150 q0,-22 0,-34" stroke="${P.greenD}" stroke-width="6" stroke-linecap="round"/>
  <path d="M100,116 q-16,-6 -16,-18 q0,-10 8,-10 q-6,-8 2,-14" fill="none" stroke="${P.greenD}" stroke-width="5" stroke-linecap="round"/>
  <g fill="${P.coral}" stroke="${P.ink}" stroke-width="2.6">
    <circle cx="76" cy="72" r="14"/><circle cx="100" cy="58" r="14"/><circle cx="124" cy="72" r="14"/>
    <circle cx="84" cy="94" r="13"/><circle cx="116" cy="94" r="13"/>
  </g>
  <circle cx="100" cy="78" r="10" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.4"/>
  <g stroke="${P.tealD}" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".95">
    <path d="M148,64 q12,-10 0,-20 q-12,-10 0,-20"/>
    <path d="M166,70 q12,-12 0,-24 q-12,-12 0,-24"/>
    <path d="M132,58 q10,-8 0,-16"/>
  </g>
`);

ART.goldCoin = S(`${DEFS}${unitBg("#FFF9E8")}
  <circle cx="100" cy="102" r="56" fill="${P.sun}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="100" cy="102" r="44" fill="none" stroke="${P.sunD}" stroke-width="4"/>
  <path d="M100,74 l8,16 l18,2 l-13,13 l3,18 l-16,-9 l-16,9 l3,-18 l-13,-13 l18,-2 z" fill="${P.sunD}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M64,72 q10,-10 22,-12" fill="none" stroke="${P.white}" stroke-width="6" stroke-linecap="round" opacity=".85"/>
`);

const stepArt = (hi) => S(`${DEFS}${unitBg("#F3ECFF")}
  <g stroke="${P.ink}" stroke-width="3" stroke-linejoin="round">
    <rect x="20" y="140" width="40" height="34" fill="${hi === 1 ? P.coral : "#E7DEFB"}"/>
    <rect x="60" y="114" width="40" height="60" fill="${hi === 2 ? P.coral : "#E7DEFB"}"/>
    <rect x="100" y="88" width="40" height="86" fill="${hi === 3 ? P.coral : "#E7DEFB"}"/>
    <rect x="140" y="62" width="40" height="112" fill="${hi === 4 ? P.coral : "#E7DEFB"}"/>
  </g>
  <circle cx="${20 + (hi - 1) * 40 + 20}" cy="${157 - (hi - 1) * 26 - 6}" r="13" fill="${P.white}" stroke="${P.ink}" stroke-width="2.6"/>
  <text x="${20 + (hi - 1) * 40 + 20}" y="${162 - (hi - 1) * 26}" text-anchor="middle" font-size="18" font-weight="700" fill="${P.ink}">${hi}</text>
`);
ART.step1 = stepArt(1); ART.step2 = stepArt(2); ART.step3 = stepArt(3); ART.step4 = stepArt(4);

ART.bed = S(`${DEFS}${unitBg("#EAF1FF")}
  <rect x="24" y="118" width="152" height="40" rx="8" fill="${P.white}" stroke="${P.ink}" stroke-width="3"/>
  <rect x="24" y="92" width="34" height="66" rx="8" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <rect x="142" y="72" width="34" height="86" rx="8" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <rect x="58" y="104" width="52" height="18" rx="8" fill="${P.mint}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M96,118 h64 v14 h-64 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M150,150 v20 M40,150 v20" stroke="${P.ink}" stroke-width="3.4" stroke-linecap="round"/>
`);

ART.restaurant = S(`${DEFS}${unitBg("#FFF3E6")}
  <rect x="26" y="76" width="148" height="96" rx="8" fill="${P.cream}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M18,76 h164 l-10,-24 h-144 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <g fill="${P.white}">
    <path d="M30,52 h20 l-4,24 h-20 z" opacity=".9"/><path d="M74,52 h20 l-4,24 h-20 z" opacity=".9"/>
    <path d="M118,52 h20 l-4,24 h-20 z" opacity=".9"/><path d="M158,52 h14 l-3,24 h-14 z" opacity=".9"/>
  </g>
  <rect x="44" y="100" width="46" height="34" rx="5" fill="#BFE3FF" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="112" y="98" width="44" height="74" rx="5" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="146" cy="136" r="3.4" fill="${P.sun}"/>
  <rect x="34" y="150" width="60" height="22" rx="4" fill="${P.white}" stroke="${P.ink}" stroke-width="2.2"/>
`);

ART.plate = S(`${DEFS}${unitBg("#F2FBF4")}
  <ellipse cx="100" cy="112" rx="74" ry="56" fill="${P.white}" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="100" cy="112" rx="56" ry="40" fill="#F7FBFF" stroke="${P.ink}" stroke-width="2.2" opacity=".9"/>
  <circle cx="78" cy="104" r="16" fill="${P.green}" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="104" cy="98" r="12" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M124,96 q14,-10 24,2 q-10,12 -24,2 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M84,126 q18,-12 34,0" fill="none" stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round" opacity=".5"/>
`);

/* ---------- assessment icon: a marked answer sheet, reads at 44px ---------- */
ART.assess = S(`${DEFS}${unitBg("#F3F7FF")}
  <rect x="48" y="30" width="104" height="140" rx="10" fill="${P.white}" stroke="${P.ink}" stroke-width="3.4"/>
  <g stroke="${P.ink}" stroke-width="3" stroke-linecap="round" opacity=".5">
    <path d="M64,66 h34"/><path d="M64,92 h34"/><path d="M64,118 h26"/>
  </g>
  <g stroke="${P.greenD}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M106,66 l8,9 l16,-20"/><path d="M106,92 l8,9 l16,-20"/>
  </g>
  <circle cx="146" cy="140" r="26" fill="${P.sun}" stroke="${P.ink}" stroke-width="3.2"/>
  <path d="M146,124 l5,11 l12,1 l-9,9 l2,12 l-10,-6 l-10,6 l2,-12 l-9,-9 l12,-1 z" fill="${P.white}" stroke="${P.ink}" stroke-width="2"/>
`);
