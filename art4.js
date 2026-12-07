/* art, part 4 — drawings for units 3 to 6 (drawn here, never copied from a book) */
const BG4 = (c) => `<rect x="0" y="0" width="200" height="200" fill="${c}"/>`;

/* ---------- unit 3 icon: a paw print ---------- */
ART.pawPrint = S(`${DEFS}${BG4("#FFF6E4")}
  <ellipse cx="100" cy="128" rx="42" ry="36" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="58" cy="80" rx="17" ry="21" fill="${P.wood}" stroke="${P.ink}" stroke-width="3" transform="rotate(-18 58 80)"/>
  <ellipse cx="86" cy="62" rx="17" ry="21" fill="${P.wood}" stroke="${P.ink}" stroke-width="3" transform="rotate(-6 86 62)"/>
  <ellipse cx="116" cy="62" rx="17" ry="21" fill="${P.wood}" stroke="${P.ink}" stroke-width="3" transform="rotate(6 116 62)"/>
  <ellipse cx="144" cy="80" rx="17" ry="21" fill="${P.wood}" stroke="${P.ink}" stroke-width="3" transform="rotate(18 144 80)"/>
`);

/* ---------- zebra ---------- */
ART.zebra = S(`${DEFS}${BG4("#F7FBFF")}
  <rect x="0" y="168" width="200" height="32" fill="${P.green}" opacity=".28"/>
  <g fill="#FFFFFF" stroke="${P.ink}" stroke-width="2.8">
    <rect x="50" y="120" width="15" height="54" rx="7"/><rect x="72" y="120" width="15" height="54" rx="7"/>
    <rect x="102" y="120" width="15" height="54" rx="7"/><rect x="124" y="120" width="15" height="54" rx="7"/>
  </g>
  <ellipse cx="94" cy="104" rx="52" ry="32" fill="#FFFFFF" stroke="${P.ink}" stroke-width="3"/>
  <path d="M128,92 q14,-32 30,-46 l22,16 q-20,18 -26,44 z" fill="#FFFFFF" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M152,44 q6,-24 26,-24 q20,0 22,20 q2,20 -18,22 q-20,2 -30,-18 z" fill="#FFFFFF" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M156,22 l-4,-16 l16,8 z" fill="#FFFFFF" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M180,18 l6,-14 l10,12 z" fill="#FFFFFF" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="184" cy="36" r="3.6" fill="${P.ink}"/>
  <circle cx="166" cy="32" r="3.2" fill="${P.ink}"/>
  <ellipse cx="190" cy="52" rx="9" ry="6" fill="${P.ink}" opacity=".18"/>
  <path d="M148,40 q10,-16 24,-20" stroke="${P.ink}" stroke-width="8" fill="none" stroke-linecap="round"/>
  <g stroke="${P.ink}" stroke-width="6" stroke-linecap="round">
    <path d="M60,80 q-3,24 0,48"/><path d="M80,74 q-3,30 0,60"/><path d="M100,72 q-3,32 0,64"/><path d="M120,78 q-3,26 0,56"/>
  </g>
  <g stroke="${P.ink}" stroke-width="4" stroke-linecap="round">
    <path d="M140,80 l16,-8"/><path d="M148,62 l16,-8"/>
  </g>
  <path d="M42,92 q-12,10 -8,30" stroke="${P.ink}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M34,122 q-6,10 0,16" stroke="${P.ink}" stroke-width="5" fill="none" stroke-linecap="round"/>
`);

/* ---------- bear ---------- */
ART.bear = S(`${DEFS}${BG4("#FFF6E8")}
  <rect x="0" y="170" width="200" height="30" fill="${P.green}" opacity=".25"/>
  <circle cx="62" cy="58" r="18" fill="#8B5A2B" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="138" cy="58" r="18" fill="#8B5A2B" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="62" cy="58" r="8" fill="#C08A5E"/>
  <circle cx="138" cy="58" r="8" fill="#C08A5E"/>
  <ellipse cx="100" cy="118" rx="62" ry="56" fill="#8B5A2B" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="100" cy="134" rx="34" ry="30" fill="#C08A5E" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="80" cy="96" r="7" fill="${P.ink}"/><circle cx="120" cy="96" r="7" fill="${P.ink}"/>
  <circle cx="82" cy="94" r="2.4" fill="#fff"/><circle cx="122" cy="94" r="2.4" fill="#fff"/>
  <ellipse cx="100" cy="124" rx="10" ry="7.5" fill="${P.ink}"/>
  <path d="M100,132 q0,10 -12,10 M100,132 q0,10 12,10" stroke="${P.ink}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <g stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round" opacity=".7">
    <path d="M60,140 l-22,-6 M60,148 l-24,4 M140,140 l22,-6 M140,148 l24,4"/>
  </g>
`);

/* ---------- vet ---------- */
ART.vet = S(`${DEFS}${BG4("#EFF8FF")}
  <rect x="0" y="172" width="200" height="28" fill="${P.mint}" opacity=".35"/>
  <circle cx="70" cy="54" r="24" fill="${P.skinB}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M46,48 q6,-24 26,-24 q22,0 24,22 q-16,-10 -50,2 z" fill="${P.hairB}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="62" cy="54" r="3.4" fill="${P.ink}"/><circle cx="80" cy="54" r="3.4" fill="${P.ink}"/>
  <path d="M62,66 q8,7 16,0" stroke="${P.ink}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
  <path d="M50,82 q20,-10 40,0 l8,88 l-56,0 z" fill="#FFFFFF" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M70,82 l0,88" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M60,86 q-4,20 4,34 q8,-2 8,-14" stroke="${P.ink}" stroke-width="3.2" fill="none"/>
  <circle cx="66" cy="124" r="7" fill="${P.teal}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M92,84 q14,10 16,24" stroke="${P.ink}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  <ellipse cx="156" cy="140" rx="26" ry="17" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="178" cy="124" r="14" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M172,112 l-6,-12 q11,0 13,9 z" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <circle cx="184" cy="122" r="2.8" fill="${P.ink}"/>
  <ellipse cx="192" cy="130" rx="4.6" ry="3.4" fill="${P.ink}" opacity=".8"/>
  <path d="M146,156 l-2,18 M164,156 l2,18 M180,154 l0,20" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
  <path d="M124,132 q14,-8 26,-2" stroke="${P.coral}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
`);

/* ---------- forest officer ---------- */
ART.forestOfficer = S(`${DEFS}${BG4("#EFF8EF")}
  <rect x="0" y="168" width="200" height="32" fill="${P.green}" opacity=".3"/>
  <path d="M150,168 l0,-52" stroke="${P.woodD}" stroke-width="10"/>
  <circle cx="150" cy="86" r="30" fill="${P.green}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="130" cy="104" r="18" fill="${P.greenD}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="170" cy="104" r="18" fill="${P.greenD}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="72" cy="60" r="22" fill="${P.skinA}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M46,58 q4,-26 26,-26 q24,0 26,26 l-52,0 z" fill="${P.greenD}" stroke="${P.ink}" stroke-width="2.8"/>
  <path d="M42,58 l60,0" stroke="${P.ink}" stroke-width="3.4"/>
  <circle cx="64" cy="62" r="3.2" fill="${P.ink}"/><circle cx="82" cy="62" r="3.2" fill="${P.ink}"/>
  <path d="M64,72 q8,6 16,0" stroke="${P.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M52,86 q20,-8 40,0 l8,82 l-56,0 z" fill="${P.green}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M72,88 l0,80" stroke="${P.ink}" stroke-width="2.4"/>
  <rect x="56" y="104" width="14" height="14" rx="3" fill="${P.cream}" stroke="${P.ink}" stroke-width="2.2"/>
`);

/* ---------- owner (a person with a dog on a lead) ---------- */
ART.owner = S(`${DEFS}${BG4("#FFF7EC")}
  <rect x="0" y="170" width="200" height="30" fill="${P.green}" opacity=".28"/>
  <circle cx="62" cy="50" r="20" fill="${P.skinC}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M40,48 q4,-24 24,-24 q20,0 22,22 q-14,-8 -46,2 z" fill="${P.hairA}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="55" cy="52" r="3" fill="${P.ink}"/><circle cx="71" cy="52" r="3" fill="${P.ink}"/>
  <path d="M55,62 q7,6 14,0" stroke="${P.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M44,72 q18,-8 36,0 l6,74 l-48,0 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M80,78 q22,12 26,26" stroke="${P.ink}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  <path d="M106,104 q16,24 34,26" stroke="${P.ink}" stroke-width="2.6" fill="none"/>
  <ellipse cx="152" cy="146" rx="28" ry="18" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M126,140 q-14,-4 -18,-16 q16,0 22,8 z" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <circle cx="176" cy="130" r="14" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M170,118 l-6,-12 q11,0 13,9 z" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <circle cx="182" cy="128" r="2.8" fill="${P.ink}"/>
  <ellipse cx="190" cy="136" rx="5" ry="3.6" fill="${P.ink}" opacity=".8"/>
  <path d="M162,118 l-2,-8" stroke="${P.coral}" stroke-width="4" stroke-linecap="round"/>
  <path d="M142,164 l-2,16 M160,164 l2,16 M176,162 l0,18" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
`);

/* ---------- zoo (a gate with bars and a giraffe behind) ---------- */
ART.zoo = S(`${DEFS}${BG4("#EFFAF3")}
  <rect x="0" y="170" width="200" height="30" fill="${P.green}" opacity=".3"/>
  <path d="M96,178 q-4,-70 6,-96" stroke="${P.sun}" stroke-width="18" fill="none" stroke-linecap="round"/>
  <ellipse cx="112" cy="66" rx="26" ry="20" fill="${P.sun}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M136,74 q12,2 12,10" stroke="${P.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <circle cx="122" cy="62" r="3.6" fill="${P.ink}"/>
  <circle cx="104" cy="60" r="3.2" fill="${P.ink}"/>
  <path d="M100,44 l-6,-18 M124,44 l4,-18" stroke="${P.ink}" stroke-width="3.2" stroke-linecap="round"/>
  <g fill="${P.woodD}" stroke="${P.ink}" stroke-width="1.4">
    <ellipse cx="92" cy="124" rx="8" ry="6"/><ellipse cx="98" cy="98" rx="7" ry="5"/>
  </g>
  <rect x="16" y="112" width="12" height="60" rx="4" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="172" y="112" width="12" height="60" rx="4" fill="${P.wood}" stroke="${P.ink}" stroke-width="2.6"/>
  <g stroke="${P.ink}" stroke-width="4"><path d="M16,128 l168,0 M16,158 l168,0"/></g>
  <g stroke="${P.ink}" stroke-width="3">
    <path d="M44,112 l0,60 M72,112 l0,60 M100,112 l0,60 M128,112 l0,60 M156,112 l0,60"/>
  </g>
`);

/* ---------- cave ---------- */
ART.cave = S(`${DEFS}${BG4("#EFF3FA")}
  <rect x="0" y="160" width="200" height="40" fill="${P.green}" opacity=".3"/>
  <path d="M18,168 l26,-92 l40,-42 l52,26 l30,108 z" fill="#B7A79A" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M62,168 q0,-54 38,-54 q38,0 38,54 z" fill="#3B3350" stroke="${P.ink}" stroke-width="3"/>
  <path d="M72,168 q0,-42 28,-42 q28,0 28,42 z" fill="#241E38"/>
  <circle cx="92" cy="128" r="3" fill="${P.sun}" opacity=".9"/>
  <circle cx="112" cy="134" r="2.4" fill="${P.sun}" opacity=".7"/>
  <path d="M30,120 q10,6 4,18 M148,104 q-8,8 2,16" stroke="${P.ink}" stroke-width="2.4" fill="none" opacity=".6"/>
`);

/* ---------- footprints ---------- */
ART.footprints = S(`${DEFS}${BG4("#FFF8EC")}
  <g fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.2">
    <g transform="translate(46,44) scale(.8)"><ellipse cx="0" cy="14" rx="15" ry="12"/><circle cx="-13" cy="-8" r="5.5"/><circle cx="-2" cy="-14" r="5.5"/><circle cx="9" cy="-12" r="5.5"/><circle cx="17" cy="-4" r="5"/></g>
    <g transform="translate(112,52) scale(.8)"><ellipse cx="0" cy="14" rx="15" ry="12"/><circle cx="-13" cy="-8" r="5.5"/><circle cx="-2" cy="-14" r="5.5"/><circle cx="9" cy="-12" r="5.5"/><circle cx="17" cy="-4" r="5"/></g>
    <g transform="translate(70,110) scale(.8)"><ellipse cx="0" cy="14" rx="15" ry="12"/><circle cx="-13" cy="-8" r="5.5"/><circle cx="-2" cy="-14" r="5.5"/><circle cx="9" cy="-12" r="5.5"/><circle cx="17" cy="-4" r="5"/></g>
    <g transform="translate(140,120) scale(.8)"><ellipse cx="0" cy="14" rx="15" ry="12"/><circle cx="-13" cy="-8" r="5.5"/><circle cx="-2" cy="-14" r="5.5"/><circle cx="9" cy="-12" r="5.5"/><circle cx="17" cy="-4" r="5"/></g>
    <g transform="translate(96,164) scale(.75)"><ellipse cx="0" cy="14" rx="15" ry="12"/><circle cx="-13" cy="-8" r="5.5"/><circle cx="-2" cy="-14" r="5.5"/><circle cx="9" cy="-12" r="5.5"/><circle cx="17" cy="-4" r="5"/></g>
  </g>
`);

/* ---------- hunt (a lion crouching behind grass) ---------- */
ART.hunt = S(`${DEFS}${BG4("#FFF6E4")}
  <rect x="0" y="132" width="200" height="68" fill="${P.sunD}" opacity=".3"/>
  <ellipse cx="170" cy="96" rx="17" ry="12" fill="#D9D4E6" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="154" cy="84" r="10" fill="#D9D4E6" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M150,77 l-8,-16 l14,10 z" fill="#D9D4E6" stroke="${P.ink}" stroke-width="2.2" stroke-linejoin="round"/>
  <circle cx="150" cy="82" r="2.2" fill="${P.ink}"/>
  <path d="M158,106 l-6,14 M174,106 l2,14" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
  <path d="M172,84 l12,-6" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="66" cy="118" rx="46" ry="24" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="24" cy="100" r="24" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="24" cy="100" r="14" fill="#F6CE86" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="19" cy="96" r="3" fill="${P.ink}"/><circle cx="30" cy="96" r="3" fill="${P.ink}"/>
  <path d="M18,107 q6,5 12,0" stroke="${P.ink}" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  <path d="M108,110 q16,-2 22,-12" stroke="${P.ink}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <g stroke="${P.ink}" stroke-width="5" stroke-linecap="round">
    <path d="M44,140 l-10,22 M70,142 l-2,22 M94,140 l10,22"/>
  </g>
  <g stroke="${P.greenD}" stroke-width="4" stroke-linecap="round">
    <path d="M6,196 l4,-28 M22,196 l0,-32 M150,196 l4,-24 M184,196 l0,-28"/>
  </g>
`);

/* ---------- trick (a mask on a stick) ---------- */
ART.trick = S(`${DEFS}${BG4("#FFF3F6")}
  <path d="M100,112 l0,74" stroke="${P.woodD}" stroke-width="8" stroke-linecap="round"/>
  <ellipse cx="100" cy="88" rx="52" ry="58" fill="${P.cream}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M60,70 q16,-12 30,0 q-14,10 -30,0 z" fill="${P.ink}"/>
  <path d="M110,70 q16,-12 30,0 q-14,10 -30,0 z" fill="${P.ink}"/>
  <path d="M76,116 q24,20 48,0 q-24,-6 -48,0 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M100,40 l0,12" stroke="${P.coralD}" stroke-width="3.4"/>
`);

/* ---------- wise (an owl on a branch) ---------- */
ART.wise = S(`${DEFS}${BG4("#F3F0FF")}
  <path d="M12,158 q44,-10 88,0 q46,10 90,0" stroke="${P.woodD}" stroke-width="12" fill="none" stroke-linecap="round"/>
  <ellipse cx="100" cy="112" rx="48" ry="52" fill="${P.wood}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M56,74 q10,-30 44,-30 q34,0 44,30 q-20,-10 -44,-10 q-24,0 -44,10 z" fill="${P.woodD}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="80" cy="92" r="20" fill="#FFFFFF" stroke="${P.ink}" stroke-width="2.8"/>
  <circle cx="120" cy="92" r="20" fill="#FFFFFF" stroke="${P.ink}" stroke-width="2.8"/>
  <circle cx="80" cy="92" r="9" fill="${P.ink}"/><circle cx="120" cy="92" r="9" fill="${P.ink}"/>
  <circle cx="83" cy="89" r="3" fill="#fff"/><circle cx="123" cy="89" r="3" fill="#fff"/>
  <path d="M100,100 l-9,14 l18,0 z" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M84,146 q16,8 32,0" stroke="${P.ink}" stroke-width="2.6" fill="none"/>
`);

/* ---------- moral (a book with a shining heart) ---------- */
ART.moral = S(`${DEFS}${BG4("#FFF8EC")}
  <path d="M28,52 q36,-12 72,4 l0,104 q-36,-16 -72,-4 z" fill="${P.cream}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M172,52 q-36,-12 -72,4 l0,104 q36,-16 72,-4 z" fill="${P.white}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M100,56 l0,104" stroke="${P.ink}" stroke-width="2.6"/>
  <path d="M100,66 q10,-14 20,-2 q8,12 -20,26 q-28,-14 -20,-26 q10,-12 20,2 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <g stroke="${P.sunD}" stroke-width="3" stroke-linecap="round">
    <path d="M100,36 l0,-12 M132,44 l8,-10 M68,44 l-8,-10"/>
  </g>
  <g stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round" opacity=".55">
    <path d="M44,96 l32,6 M44,116 l32,6 M124,102 l32,-6 M124,122 l32,-6"/>
  </g>
`);

/* ---------- fruit ---------- */
ART.fruit = S(`${DEFS}${BG4("#FFF6EF")}
  <circle cx="62" cy="104" r="30" fill="${P.coral}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M62,74 q2,-14 12,-18" stroke="${P.greenD}" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M70,60 q14,-10 22,2 q-14,8 -22,-2 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="140" cy="112" r="28" fill="${P.sun}" stroke="${P.ink}" stroke-width="3"/>
  <g stroke="${P.sunD}" stroke-width="2.2">
    <path d="M140,84 l0,56 M112,112 l56,0 M120,92 l40,40 M160,92 l-40,40"/>
  </g>
  <path d="M136,58 q22,-10 34,6 q-14,16 -34,6 q-10,-8 0,-12 z" fill="${P.sunD}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M100,150 q22,14 44,0" fill="none" stroke="${P.woodD}" stroke-width="6" stroke-linecap="round"/>
`);

/* ---------- plane ---------- */
ART.plane = S(`${DEFS}${BG4("#EAF4FF")}
  ${cloud(46, 52, .8)}${cloud(160, 150, .7)}
  <path d="M26,116 q40,-18 96,-22 q30,-2 46,8 q-18,10 -46,10 q-56,4 -96,4 z" fill="#FFFFFF" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M96,96 l-14,-38 l18,4 l20,34 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M96,120 l-10,30 l18,-4 l14,-26 z" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M150,100 q14,-16 24,-14 q2,10 -12,20 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <g fill="${P.sun}" stroke="${P.ink}" stroke-width="2">
    <circle cx="58" cy="112" r="5"/><circle cx="76" cy="110" r="5"/><circle cx="94" cy="108" r="5"/>
  </g>
`);

/* ---------- leopard ---------- */
ART.leopard = S(`${DEFS}${BG4("#FFF8E1")}
  <circle cx="56" cy="56" r="18" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="144" cy="56" r="18" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3"/>
  <circle cx="56" cy="56" r="8" fill="${P.cream}"/>
  <circle cx="144" cy="56" r="8" fill="${P.cream}"/>
  <ellipse cx="100" cy="106" rx="58" ry="50" fill="${P.sunD}" stroke="${P.ink}" stroke-width="3"/>
  <ellipse cx="100" cy="126" rx="34" ry="26" fill="#FFE9C6" stroke="${P.ink}" stroke-width="2.4"/>
  <circle cx="80" cy="96" r="7" fill="${P.ink}"/><circle cx="120" cy="96" r="7" fill="${P.ink}"/>
  <circle cx="82" cy="94" r="2.4" fill="#fff"/><circle cx="122" cy="94" r="2.4" fill="#fff"/>
  <path d="M100,110 l-8,10 l16,0 z" fill="${P.coralD}" stroke="${P.ink}" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M100,120 q0,10 -12,10 M100,120 q0,10 12,10" stroke="${P.ink}" stroke-width="2.8" fill="none" stroke-linecap="round"/>
  <g fill="none" stroke="${P.ink}" stroke-width="2.6">
    <circle cx="62" cy="90" r="7"/><circle cx="70" cy="132" r="7"/><circle cx="132" cy="86" r="7"/>
    <circle cx="138" cy="126" r="7"/><circle cx="104" cy="66" r="6"/><circle cx="74" cy="70" r="5"/>
  </g>
  <g stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round">
    <path d="M62,150 l-2,18 M92,154 l0,16 M130,150 l4,18"/>
  </g>
`);

/* ---------- dugong (a sea cow in the sea grass) ---------- */
ART.dugong = S(`${DEFS}<rect x="0" y="0" width="200" height="200" fill="#BFE9FF"/>
  <rect x="0" y="0" width="200" height="80" fill="#8FD4F5" opacity=".5"/>
  <rect x="0" y="150" width="200" height="50" fill="#E8D9A8"/>
  <g stroke="${P.greenD}" stroke-width="5" stroke-linecap="round">
    <path d="M24,196 q-4,-34 10,-50 M44,198 q-6,-30 6,-46 M162,196 q4,-32 -8,-48 M182,198 q2,-28 -8,-42"/>
  </g>
  <path d="M40,104 q22,-24 60,-24 q44,0 62,26 q-20,24 -62,24 q-40,0 -60,-26 z" fill="#A9B7C4" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M162,106 q18,-4 22,10 q-14,10 -24,2" fill="#A9B7C4" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M40,104 q-14,4 -18,18 q16,6 24,-2" fill="#A9B7C4" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <circle cx="150" cy="98" r="3.6" fill="${P.ink}"/>
  <path d="M138,118 q10,6 18,0" stroke="${P.ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <g fill="#FFFFFF" opacity=".8">
    <circle cx="62" cy="60" r="6"/><circle cx="78" cy="44" r="4"/><circle cx="140" cy="52" r="5"/>
  </g>
`);

/* ---------- habitat (a home in nature) ---------- */
ART.habitat = S(`${DEFS}${BG4("#EFF8EF")}
  <rect x="0" y="0" width="200" height="200" fill="url(#skyG)"/>
  <circle cx="164" cy="40" r="16" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="0" y="140" width="200" height="60" fill="${P.green}" opacity=".45"/>
  <path d="M22,168 l0,-40 M22,132 q-18,-6 -20,-24 q22,0 20,24 q2,-22 20,-26 q0,20 -20,26" stroke="${P.greenD}" stroke-width="6" fill="${P.green}" stroke-linecap="round"/>
  <path d="M170,168 l0,-36 M170,136 q-16,-6 -18,-22 q20,0 18,22 q2,-20 18,-24 q0,18 -18,24" stroke="${P.greenD}" stroke-width="6" fill="${P.green}" stroke-linecap="round"/>
  <path d="M64,168 l0,-30 q0,-26 36,-26 q36,0 36,26 l0,30 z" fill="${P.wood}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M88,168 q0,-28 12,-28 q12,0 12,28 z" fill="#3B3350"/>
  <ellipse cx="100" cy="112" rx="46" ry="12" fill="${P.woodD}" opacity=".5"/>
`);

/* ---------- protect (a hand shielding a small animal) ---------- */
ART.protect = S(`${DEFS}${BG4("#EFFAF6")}
  <path d="M100,28 l52,20 l0,52 q0,44 -52,68 q-52,-24 -52,-68 l0,-52 z" fill="${P.teal}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M100,44 l38,14 l0,42 q0,32 -38,52 q-38,-20 -38,-52 l0,-42 z" fill="${P.mint}" opacity=".85"/>
  <ellipse cx="100" cy="104" rx="24" ry="18" fill="${P.cream}" stroke="${P.ink}" stroke-width="2.6"/>
  <circle cx="90" cy="98" r="3" fill="${P.ink}"/><circle cx="110" cy="98" r="3" fill="${P.ink}"/>
  <path d="M100,104 l-5,6 l10,0 z" fill="${P.coralD}" stroke="${P.ink}" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M92,72 l-8,-10 M108,72 l8,-10" stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round"/>
`);

/* ---------- report ---------- */
ART.report = S(`${DEFS}${BG4("#FFF7EC")}
  <path d="M44,26 l78,0 l34,34 l0,118 l-112,0 z" fill="#FFFFFF" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M122,26 l34,34 l-34,0 z" fill="${P.cream}" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <rect x="60" y="46" width="46" height="9" rx="4" fill="${P.coral}" stroke="${P.ink}" stroke-width="2"/>
  <g stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round" opacity=".7">
    <path d="M60,76 l70,0 M60,92 l70,0 M60,108 l70,0 M60,124 l48,0"/>
  </g>
  <circle cx="140" cy="150" r="22" fill="${P.green}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M130,150 l8,9 l14,-18" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
`);

/* ---------- title (a banner) ---------- */
ART.title = S(`${DEFS}${BG4("#F3F0FF")}
  <path d="M30,74 l140,0 l0,52 l-140,0 z" fill="${P.coral}" stroke="${P.ink}" stroke-width="3"/>
  <path d="M30,74 l-14,26 l14,26 z" fill="${P.coralD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M170,74 l14,26 l-14,26 z" fill="${P.coralD}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <g stroke="#FFFFFF" stroke-width="6" stroke-linecap="round">
    <path d="M56,92 l88,0 M56,108 l58,0"/>
  </g>
  <path d="M100,140 l0,34" stroke="${P.ink}" stroke-width="3"/>
`);

/* ---------- facts (a checklist) ---------- */
ART.facts = S(`${DEFS}${BG4("#EFF8FF")}
  <rect x="34" y="30" width="132" height="140" rx="10" fill="#FFFFFF" stroke="${P.ink}" stroke-width="3"/>
  <g stroke="${P.ink}" stroke-width="2.6">
    <rect x="48" y="50" width="18" height="18" rx="4" fill="${P.mint}"/>
    <rect x="48" y="86" width="18" height="18" rx="4" fill="${P.mint}"/>
    <rect x="48" y="122" width="18" height="18" rx="4" fill="${P.mint}"/>
  </g>
  <g stroke="#FFFFFF" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M52,59 l5,6 l8,-11"/><path d="M52,95 l5,6 l8,-11"/><path d="M52,131 l5,6 l8,-11"/>
  </g>
  <g stroke="${P.ink}" stroke-width="3" stroke-linecap="round" opacity=".65">
    <path d="M78,59 l68,0 M78,95 l68,0 M78,131 l48,0"/>
  </g>
`);

/* ---------- conclusion (a flag at the end) ---------- */
ART.conclusion = S(`${DEFS}${BG4("#FFF7EC")}
  <path d="M46,176 l0,-140" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
  <path d="M46,40 q34,-16 68,0 q30,14 56,-2 l0,66 q-26,16 -56,2 q-34,-16 -68,0 z" fill="${P.teal}" stroke="${P.ink}" stroke-width="3" stroke-linejoin="round"/>
  <g stroke="#FFFFFF" stroke-width="5" stroke-linecap="round">
    <path d="M64,64 l40,0 M64,82 l26,0"/>
  </g>
  <path d="M32,176 l28,0" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
`);

/* ---------- collage ---------- */
ART.collage = S(`${DEFS}${BG4("#FFF6EF")}
  <rect x="34" y="34" width="120" height="132" rx="8" fill="#FFFFFF" stroke="${P.ink}" stroke-width="3" transform="rotate(-4 94 100)"/>
  <rect x="52" y="56" width="52" height="42" rx="4" fill="${P.blue}" stroke="${P.ink}" stroke-width="2.4" transform="rotate(6 78 77)"/>
  <circle cx="126" cy="86" r="24" fill="${P.sun}" stroke="${P.ink}" stroke-width="2.4"/>
  <path d="M56,132 q26,-26 52,0 q-26,18 -52,0 z" fill="${P.green}" stroke="${P.ink}" stroke-width="2.4" transform="rotate(-6 82 132)"/>
  <rect x="104" y="118" width="42" height="34" rx="4" fill="${P.coral}" stroke="${P.ink}" stroke-width="2.4" transform="rotate(10 125 135)"/>
  <path d="M150,40 l22,22 M172,40 l-22,22" stroke="${P.ink}" stroke-width="0"/>
`);

/* ---------- scissors ---------- */
ART.scissors = S(`${DEFS}${BG4("#EFF8FF")}
  <g stroke="${P.ink}" stroke-width="3.4" fill="none" stroke-linejoin="round">
    <path d="M70,44 l64,112" /><path d="M130,44 l-64,112"/>
  </g>
  <path d="M70,44 l14,24 l-14,10 z" fill="#D9D4E6" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M130,44 l-14,24 l14,10 z" fill="#D9D4E6" stroke="${P.ink}" stroke-width="2.6" stroke-linejoin="round"/>
  <circle cx="62" cy="158" r="15" fill="none" stroke="${P.coral}" stroke-width="7"/>
  <circle cx="138" cy="158" r="15" fill="none" stroke="${P.coral}" stroke-width="7"/>
  <circle cx="100" cy="100" r="4" fill="${P.ink}"/>
`);

/* ---------- glue ---------- */
ART.glue = S(`${DEFS}${BG4("#FFF8EC")}
  <rect x="66" y="66" width="68" height="104" rx="10" fill="${P.coral}" stroke="${P.ink}" stroke-width="3"/>
  <rect x="74" y="34" width="52" height="36" rx="8" fill="${P.coralD}" stroke="${P.ink}" stroke-width="3"/>
  <rect x="84" y="22" width="32" height="16" rx="5" fill="${P.cream}" stroke="${P.ink}" stroke-width="2.6"/>
  <rect x="80" y="86" width="40" height="34" rx="5" fill="#FFFFFF" stroke="${P.ink}" stroke-width="2.4"/>
  <g stroke="${P.ink}" stroke-width="2.4" stroke-linecap="round" opacity=".6">
    <path d="M88,98 l24,0 M88,110 l16,0"/>
  </g>
  <path d="M140,80 q14,14 8,30 q-10,10 -16,-2 q-6,-16 8,-28 z" fill="#CFEBFF" stroke="${P.ink}" stroke-width="2.4"/>
`);
