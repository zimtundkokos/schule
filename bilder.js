// Gezeichnete Figuren und das gemeinsame Baumhaus.
(function (root) {
'use strict';
const TIER = {
 fuchs: { n: 'Fuchs', f: '#e8702a', d: '#c4551a', b: '#fff1e0' },
 eule: { n: 'Eule', f: '#8a6248', d: '#6b4833', b: '#f3dcb8' },
 baer: { n: 'Bär', f: '#a5683a', d: '#84502a', b: '#ecc9a0' },
 hase: { n: 'Hase', f: '#c9c2bb', d: '#a69d95', b: '#ffffff' },
 luchs: { n: 'Luchs', f: '#d9a556', d: '#b5823a', b: '#fff3dc' }
};
const ACC = [[1, 'schal', 'Schal'], [3, 'muetze', 'Mütze'], [6, 'brille', 'Brille'], [10, 'blume', 'Blume'], [15, 'cape', 'Umhang'], [21, 'krone', 'Krone']];

function tier(t, acc, cls = '') {
 const c = TIER[t] || TIER.fuchs, o = [];
 if (acc === 'cape') o.push('<path d="M38 92 Q14 130 20 160 L100 160 Q106 130 82 92Z" fill="#e0402f"/><path d="M82 92 Q106 130 100 160 L84 160Z" fill="#b92f22"/>');
 if (t === 'fuchs') o.push(`<path d="M86 146 Q122 140 112 104 Q100 116 90 122Z" fill="${c.f}"/><path d="M112 104 Q104 110 101 116 L113 121Z" fill="${c.b}"/>`);
 if (t === 'hase') o.push('<circle cx="90" cy="144" r="10" fill="#fff"/>');
 o.push(`<ellipse cx="60" cy="128" rx="31" ry="32" fill="${c.f}"/><ellipse cx="60" cy="134" rx="19" ry="23" fill="${c.b}"/><path d="M84 108 Q100 134 78 154 Q92 134 78 104Z" fill="${c.d}"/>`);
 if (t === 'eule') o.push(`<path d="M30 112 Q18 136 36 152 Q40 130 38 108Z M90 112 Q102 136 84 152 Q80 130 82 108Z" fill="${c.d}"/><path d="M50 128 q5 6 10 0 q5 6 10 0 M50 139 q5 6 10 0 q5 6 10 0" fill="none" stroke="${c.f}" stroke-width="2.5"/>`);
 o.push(`<ellipse cx="46" cy="158" rx="13" ry="7" fill="${t === 'eule' ? '#f2a02c' : c.d}"/><ellipse cx="74" cy="158" rx="13" ry="7" fill="${t === 'eule' ? '#f2a02c' : c.d}"/>`);
 const ohr = { fuchs: `<path d="M24 50 L22 8 L54 32Z M96 50 L98 8 L66 32Z" fill="${c.f}"/><path d="M29 40 L28 19 L44 32Z M91 40 L92 19 L76 32Z" fill="#4a2413"/>`,
  eule: `<path d="M24 44 L22 16 L50 30Z M96 44 L98 16 L70 30Z" fill="${c.d}"/>`,
  baer: `<circle cx="30" cy="32" r="14" fill="${c.f}"/><circle cx="90" cy="32" r="14" fill="${c.f}"/><circle cx="30" cy="33" r="7" fill="${c.b}"/><circle cx="90" cy="33" r="7" fill="${c.b}"/>`,
  hase: `<ellipse cx="42" cy="14" rx="10" ry="30" fill="${c.f}" transform="rotate(-8 42 14)"/><ellipse cx="78" cy="14" rx="10" ry="30" fill="${c.f}" transform="rotate(8 78 14)"/><ellipse cx="42" cy="16" rx="4.5" ry="21" fill="#f3a9a2" transform="rotate(-8 42 16)"/><ellipse cx="78" cy="16" rx="4.5" ry="21" fill="#f3a9a2" transform="rotate(8 78 16)"/>`,
  luchs: `<path d="M24 50 L24 14 L52 32Z M96 50 L96 14 L68 32Z" fill="${c.f}"/><path d="M24 14 L22 1 M96 14 L98 1" stroke="#3a2614" stroke-width="4" stroke-linecap="round"/>` }[t];
 o.push(ohr, `<ellipse cx="60" cy="64" rx="42" ry="37" fill="${c.f}"/><path d="M86 35 Q112 62 84 92 Q98 62 78 31Z" fill="${c.d}" opacity=".55"/>`);
 if (t === 'eule') o.push(`<circle cx="42" cy="62" r="19" fill="${c.b}"/><circle cx="78" cy="62" r="19" fill="${c.b}"/><path d="M53 72 L67 72 L60 86Z" fill="#f2a02c"/>`);
 else {
  if (t === 'fuchs') o.push(`<path d="M18 66 Q40 62 60 80 Q80 62 102 66 Q96 100 60 101 Q24 100 18 66Z" fill="${c.b}"/>`);
  else o.push(`<ellipse cx="60" cy="80" rx="20" ry="15" fill="${c.b}"/>`);
  if (t === 'luchs') o.push('<circle cx="28" cy="72" r="2.5" fill="#8a5d22"/><circle cx="34" cy="80" r="2.5" fill="#8a5d22"/><circle cx="92" cy="72" r="2.5" fill="#8a5d22"/><circle cx="86" cy="80" r="2.5" fill="#8a5d22"/>');
  o.push(`<ellipse cx="60" cy="74" rx="6.5" ry="5" fill="${t === 'hase' ? '#e07f78' : '#33180d'}"/><path d="M60 79 q-1 8 -9 7 M60 79 q1 8 9 7" fill="none" stroke="#33180d" stroke-width="2.6" stroke-linecap="round"/>`);
 }
 o.push('<circle cx="42" cy="61" r="6.5" fill="#1b1410"/><circle cx="78" cy="61" r="6.5" fill="#1b1410"/><circle cx="44.500" cy="58.500" r="2.300" fill="#fff"/><circle cx="80.500" cy="58.500" r="2.300" fill="#fff"/>');
 if (acc === 'schal') o.push('<path d="M28 94 Q60 114 92 94 L94 106 Q60 124 26 106Z" fill="#e0402f"/><path d="M76 108 L88 104 L92 138 L78 138Z" fill="#b92f22"/>');
 if (acc === 'cape') o.push('<path d="M36 95 Q60 110 84 95" fill="none" stroke="#e0402f" stroke-width="7"/><circle cx="60" cy="103" r="6" fill="#ffc83d"/>');
 if (acc === 'muetze') o.push('<path d="M24 42 Q28 4 60 4 Q92 4 96 42Z" fill="#1d7f8c"/><path d="M72 6 Q92 12 96 42 L82 42Z" fill="#14606b"/><rect x="19" y="36" width="82" height="13" rx="6.500" fill="#fff"/><circle cx="60" cy="4" r="9" fill="#fff"/>');
 if (acc === 'brille') o.push('<g fill="#ffffff55" stroke="#17202a" stroke-width="4"><circle cx="42" cy="61" r="14.500"/><circle cx="78" cy="61" r="14.500"/></g><path d="M56 59 q4 -3 8 0" stroke="#17202a" stroke-width="4" fill="none"/>');
 if (acc === 'blume') o.push('<g transform="translate(88 32)"><g fill="#ff7fa0"><circle cx="0" cy="-9" r="7"/><circle cx="8.500" cy="-3" r="7"/><circle cx="5" cy="7" r="7"/><circle cx="-5" cy="7" r="7"/><circle cx="-8.500" cy="-3" r="7"/></g><circle r="6" fill="#ffc83d"/></g>');
 if (acc === 'krone') o.push('<path d="M32 34 L28 4 L45 18 L60 -2 L75 18 L92 4 L88 34Z" fill="#ffc83d"/><path d="M78 20 L92 4 L88 34 L74 34Z" fill="#e8a61c"/><circle cx="60" cy="24" r="5" fill="#e0402f"/>');
 return `<svg class="tier ${cls}" viewBox="0 -20 122 188" aria-hidden="true">${o.join('')}</svg>`;
}

// Bauteile: ab so vielen Brettern ist es fertig
const TEILE = [
 [1, 'Wände', '<path d="M468 276 H736 V404 H468Z" fill="#c98548"/><path d="M660 276 H736 V404 H660Z" fill="#a9683a"/><path d="M468 308 H736 M468 340 H736 M468 372 H736" stroke="#8d5229" stroke-width="3"/>'],
 [3, 'Dach', '<path d="M440 284 L600 168 L764 284Z" fill="#d8442f"/><path d="M600 168 L764 284 H656Z" fill="#ad3222"/><path d="M440 284 H764 V296 H440Z" fill="#7d2217"/>'],
 [6, 'Tür und Fenster', '<path d="M566 404 V338 Q566 312 594 312 Q622 312 622 338 V404Z" fill="#6c3a1c"/><circle cx="612" cy="364" r="4" fill="#ffc83d"/><g fill="#ffe08a" stroke="#6c3a1c" stroke-width="6"><rect x="492" y="318" width="46" height="42" rx="4"/><rect x="672" y="318" width="42" height="42" rx="4"/></g><path d="M515 318 V360 M492 339 H538 M693 318 V360 M672 339 H714" stroke="#6c3a1c" stroke-width="4"/>'],
 [10, 'Laterne', '<path d="M752 300 H790 V318" fill="none" stroke="#3c2a1c" stroke-width="5"/><circle cx="790" cy="340" r="36" fill="#ffd95e" opacity=".35"/><rect x="777" y="318" width="26" height="38" rx="6" fill="#ffd95e" stroke="#3c2a1c" stroke-width="5"/>'],
 [15, 'Schaukel', '<path d="M868 238 V560 M934 238 V560" stroke="#e7cfa5" stroke-width="5"/><rect x="852" y="556" width="98" height="14" rx="4" fill="#c98548"/><rect x="852" y="564" width="98" height="6" rx="3" fill="#8d5229"/>'],
 [21, 'Fahne', '<path d="M600 172 V74" stroke="#6c3a1c" stroke-width="7"/><path d="M604 76 Q636 62 662 80 Q686 94 706 80 V126 Q686 140 662 126 Q636 110 604 124Z" fill="#ffc83d"/><circle cx="650" cy="100" r="10" fill="#d8442f"/>'],
 [28, 'Rutsche', '<path d="M772 412 Q820 420 850 520 Q876 610 960 622 L1000 624 V646 L950 646 Q846 636 818 534 Q800 446 772 440Z" fill="#1f93a3"/><path d="M772 412 Q820 420 850 520 Q876 610 960 622 L1000 624" fill="none" stroke="#7fd6df" stroke-width="7"/>'],
 [37, 'Fernrohr', '<path d="M448 404 L462 362 L478 404" fill="none" stroke="#3c2a1c" stroke-width="6"/><path d="M412 326 L484 352 L478 370 L406 346Z" fill="#e0a92e"/><path d="M412 326 L400 322 L392 344 L406 346Z" fill="#8c6714"/>'],
 [47, 'Hängebrücke', '<path d="M424 408 Q250 480 60 392" fill="none" stroke="#e7cfa5" stroke-width="5"/><path d="M424 370 Q250 442 60 352" fill="none" stroke="#e7cfa5" stroke-width="4"/><path d="M400 408 v14 M350 424 v14 M300 434 v14 M250 436 v14 M200 432 v14 M150 420 v14 M100 402 v14" stroke="#c98548" stroke-width="26"/><path d="M350 392 V424 M250 404 V436 M150 384 V420" stroke="#e7cfa5" stroke-width="3"/>'],
 [58, 'Lichterkette', '<path d="M440 300 Q490 332 540 304 Q600 338 660 304 Q712 332 764 300" fill="none" stroke="#3c2a1c" stroke-width="3"/><g fill="#ffe08a"><circle cx="466" cy="313" r="7"/><circle cx="516" cy="314" r="7"/><circle cx="570" cy="318" r="7"/><circle cx="630" cy="318" r="7"/><circle cx="686" cy="314" r="7"/><circle cx="738" cy="313" r="7"/></g>'],
 [70, 'Vogelhaus', '<path d="M330 640 V520" stroke="#6c3a1c" stroke-width="9"/><path d="M296 526 V478 H364 V526Z" fill="#1f93a3"/><path d="M284 482 L330 444 L376 482Z" fill="#d8442f"/><circle cx="330" cy="502" r="11" fill="#123"/>'],
 [84, 'Sternwarte', '<circle cx="600" cy="236" r="28" fill="#ffe08a" stroke="#7d2217" stroke-width="7"/><path d="M600 214 l6 14 15 1 -11 10 3 15 -13 -8 -13 8 3 -15 -11 -10 15 -1Z" fill="#d8442f"/>']
];

const blob = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const tanne = (x, y, h, f) => `<path d="M${x} ${y - h} Q${x + h * .1} ${y - h * .72} ${x + h * .2} ${y - h * .6} L${x + h * .12} ${y - h * .6} Q${x + h * .18} ${y - h * .34} ${x + h * .3} ${y - h * .22} L${x + h * .16} ${y - h * .24} Q${x + h * .22} ${y - h * .08} ${x + h * .36} ${y} H${x - h * .36} Q${x - h * .22} ${y - h * .08} ${x - h * .16} ${y - h * .24} L${x - h * .3} ${y - h * .22} Q${x - h * .18} ${y - h * .34} ${x - h * .12} ${y - h * .6} L${x - h * .2} ${y - h * .6} Q${x - h * .1} ${y - h * .72} ${x} ${y - h}Z" fill="${f}"/>`;
function szene(total, neu, lage = 'xMidYMax') {
 const fertig = TEILE.filter(t => total >= t[0]), naechst = TEILE.find(t => total < t[0]);
 const teil = i => { const t = TEILE[i]; return fertig.includes(t) ? `<g class="${neu === t[1] ? 'neu' : ''}">${t[2]}</g>` : naechst === t ? `<g opacity=".28">${t[2]}</g>` : ''; };
 return `<svg class="szene" viewBox="0 0 1200 700" preserveAspectRatio="${lage} slice" role="img" aria-label="Baumhaus im Wald, ${fertig.length} von ${TEILE.length} Teilen fertig">
<defs><linearGradient id="hi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd27a"/><stop offset="1" stop-color="#ffb08a"/></linearGradient><linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#96592f"/><stop offset="1" stop-color="#5d3219"/></linearGradient></defs>
<rect width="1200" height="700" fill="url(#hi)"/><circle cx="250" cy="190" r="70" fill="#fff3c9"/>
<path d="M0 420 Q180 310 380 390 T780 370 T1200 400 V700 H0Z" fill="#a8bd8d"/>
${[40, 150, 235, 330, 900, 1010, 1090, 1170].map((x, i) => tanne(x, 520, 200 + i % 3 * 46, '#5f9b80')).join('')}
<path d="M0 500 Q300 440 600 500 T1200 490 V700 H0Z" fill="#3f8268"/>
${[0, 105, 1055, 1160].map((x, i) => tanne(x, 620, 330 - i % 2 * 60, '#256552')).join('')}
${teil(8)}
<path d="M548 640 Q572 520 560 400 Q556 250 590 120 H640 Q650 260 652 400 Q650 540 690 640Z" fill="url(#st)"/><path d="M640 262 Q800 250 950 224 L948 244 Q800 280 646 300Z" fill="#6f3f20"/>
${blob(600, 90, 128, '#1f6b4f')}${blob(440, 130, 104, '#1f6b4f')}${blob(772, 126, 112, '#195a43')}${blob(900, 196, 78, '#195a43')}${blob(338, 196, 74, '#1f6b4f')}${blob(530, 62, 92, '#2f8a63')}${blob(400, 116, 66, '#2f8a63')}${blob(690, 60, 78, '#2a7c59')}
<path d="M0 600 Q320 560 620 616 T1200 596 V700 H0Z" fill="#17503f"/>
<path d="M418 404 H790 V424 H418Z" fill="#b87440"/><path d="M418 416 H790 V426 H418Z" fill="#7b4523"/><path d="M470 426 L556 500 M740 426 L664 500" stroke="#7b4523" stroke-width="13"/>
<path d="M462 424 L440 640 M504 424 L486 640" stroke="#d99b5c" stroke-width="8"/><path d="M459 460 H500 M455 500 H497 M451 540 H493 M447 580 H490 M443 618 H487" stroke="#d99b5c" stroke-width="7"/>
${[6, 0, 1, 2, 11, 3, 4, 5, 7, 9, 10].map(teil).join('')}
<g class="funkeln" fill="#fff2a8"><circle cx="180" cy="560" r="5"/><circle cx="300" cy="400" r="4"/><circle cx="1010" cy="540" r="5"/><circle cx="1100" cy="440" r="4"/><circle cx="720" cy="600" r="4"/></g></svg>`;
}
root.Bilder = { TIER, ACC, TEILE, tier, szene };
})(this);
