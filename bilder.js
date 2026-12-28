// Alle Zeichnungen. Startseite: szene(). Themen der Kinder: figur(), nische(), knopf(). Neue Anlässe und Themen hier ergänzen.
(function (root) {
'use strict';
const ball = (x, y, r) => { const p = (n, R, off) => Array.from({ length: n }, (_, i) => { const w = (i * 360 / n + off) * Math.PI / 180; return `${(x + R * Math.sin(w)).toFixed(1)} ${(y - R * Math.cos(w)).toFixed(1)}`; });
 const id = `b${Math.round(x)}_${Math.round(y)}_${Math.round(r)}`, k = p(5, r * .36, 0), a = p(5, r * .98, 0);
 return `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><g clip-path="url(#${id})"><path d="M${x + r * .5} ${y - r} Q${x + r * .75} ${y + r * .5} ${x - r * .6} ${y + r} L${x + r} ${y + r} V${y - r}Z" fill="#d9e0ea"/><path d="M${k.join('L')}Z" fill="#1c2433"/>${k.map((q, i) => `<path d="M${q} L${a[i]}" stroke="#1c2433" stroke-width="${r * .07}"/><circle cx="${a[i].split(' ')[0]}" cy="${a[i].split(' ')[1]}" r="${r * .3}" fill="#1c2433"/>`).join('')}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#1c2433" stroke-width="${r * .06}"/>`; };

/* ---------- Kuscheltiere: eigene runde Figuren ---------- */
const WEICH = {
 fuchs: ['Fuchs', '#f28a4a', '#d96d2f', '#fff3e4'], eule: ['Eule', '#a98be0', '#8a6bc6', '#f3eaff'], katze: ['Katze', '#8fa3c9', '#7186b0', '#eef3ff'], axolotl: ['Axolotl', '#ff9fbd', '#ee7fa3', '#ffe6ee'],
 frosch: ['Frosch', '#7ccf7a', '#5bb35c', '#eafbdc'], schaf: ['Schaf', '#fbf3e6', '#e5d6bf', '#ffffff'], einhorn: ['Einhorn', '#fdfbff', '#dcd4ee', '#ffe3f1'], kuh: ['Kuh', '#ffffff', '#dcdfe8', '#ffd9df']
};
const KOERPER = 'M80 14 C128 14 150 58 150 98 C150 134 124 146 80 146 C36 146 10 134 10 98 C10 58 32 14 80 14Z';
let nr = 0;
function weich(t, acc, cls = '') {
 const [, f, d, b] = WEICH[t] || WEICH.fuchs, id = 'w' + (++nr), o = [];
 o.push({ fuchs: `<path d="M22 58 Q14 14 26 4 Q46 10 60 26Z M138 58 Q146 14 134 4 Q114 10 100 26Z" fill="${f}"/><path d="M29 40 Q24 20 30 14 Q42 20 48 28Z M131 40 Q136 20 130 14 Q118 20 112 28Z" fill="#5c2f1a"/>`,
  katze: `<path d="M20 60 Q12 16 26 6 Q48 14 62 26Z M140 60 Q148 16 134 6 Q112 14 98 26Z" fill="${f}"/><path d="M28 40 Q24 22 30 16 Q42 22 48 30Z M132 40 Q136 22 130 16 Q118 22 112 30Z" fill="#ffb7c9"/>`,
  eule: `<path d="M24 52 Q20 16 28 8 Q46 14 62 24Z M136 52 Q140 16 132 8 Q114 14 98 24Z" fill="${d}"/>`,
  axolotl: [[-1, 20], [1, 140]].map(([s, x]) => `<g fill="none" stroke="#e8557f" stroke-width="11" stroke-linecap="round"><path d="M${x} 62 q${s * 14} -14 ${s * 10} -32"/><path d="M${x} 74 q${s * 16} -4 ${s * 20} -18"/><path d="M${x} 86 q${s * 12} 6 ${s * 20} 0"/></g>`).join(''),
  frosch: `<circle cx="46" cy="26" r="20" fill="${f}"/><circle cx="114" cy="26" r="20" fill="${f}"/>`,
  schaf: `<ellipse cx="14" cy="66" rx="18" ry="11" fill="#cdb596" transform="rotate(24 14 66)"/><ellipse cx="146" cy="66" rx="18" ry="11" fill="#b89e7d" transform="rotate(-24 146 66)"/>`,
  einhorn: `<path d="M24 54 Q18 20 28 10 Q44 16 56 28Z M136 54 Q142 20 132 10 Q116 16 104 28Z" fill="${f}" stroke="${d}" stroke-width="2"/><path d="M70 20 L80 -20 L90 20Z" fill="#ffc83d"/><path d="M80 -20 L90 20 H82Z" fill="#e6a51f"/>`,
  kuh: `<ellipse cx="18" cy="48" rx="19" ry="11" fill="#2f2b3a" transform="rotate(28 18 48)"/><ellipse cx="142" cy="48" rx="19" ry="11" fill="${f}" transform="rotate(-28 142 48)"/><path d="M50 22 Q42 6 50 -2 Q58 8 64 18Z M110 22 Q118 6 110 -2 Q102 8 96 18Z" fill="#e8cf9c"/>` }[t] || '');
 o.push(`<clipPath id="${id}"><path d="${KOERPER}"/></clipPath><path d="${KOERPER}" fill="${f}"/><g clip-path="url(#${id})">`);
 if (t === 'kuh') o.push('<path d="M90 4 Q160 10 156 74 Q120 78 98 56 Q82 36 90 4Z M0 104 Q30 96 40 122 Q42 146 20 150 L0 150Z" fill="#2f2b3a"/>');
 if (t === 'katze') o.push(`<path d="M80 10 V38 M62 14 V32 M98 14 V32" stroke="${d}" stroke-width="8" stroke-linecap="round"/>`);
 if (t === 'fuchs') o.push(`<path d="M4 84 Q44 78 80 104 Q116 78 156 84 V150 H4Z" fill="${b}"/>`); else o.push(`<ellipse cx="80" cy="140" rx="46" ry="34" fill="${b}"/>`);
 o.push(`<path d="M126 20 Q150 80 108 150 L156 150 V20Z" fill="${d}" opacity=".45"/></g>`);
 if (t === 'schaf') o.push('<g fill="#fff"><circle cx="40" cy="38" r="19"/><circle cx="62" cy="24" r="21"/><circle cx="90" cy="21" r="21"/><circle cx="115" cy="34" r="19"/><circle cx="78" cy="38" r="18"/></g>');
 if (t === 'einhorn') o.push('<path d="M62 20 Q46 34 58 52 Q70 44 74 22Z" fill="#8fd3f4"/><path d="M74 20 Q64 40 80 54 Q90 42 86 20Z" fill="#ff9fc6"/><path d="M86 20 Q84 38 100 48 Q108 34 98 22Z" fill="#c6a5f2"/>');
 if (t === 'eule') o.push(`<circle cx="54" cy="76" r="24" fill="${b}"/><circle cx="106" cy="76" r="24" fill="${b}"/>`);
 o.push('<ellipse cx="36" cy="96" rx="11" ry="7" fill="#ff7f9f" opacity=".6"/><ellipse cx="124" cy="96" rx="11" ry="7" fill="#ff7f9f" opacity=".6"/>');
 const y = t === 'frosch' ? 28 : 78, l = t === 'frosch' ? 46 : 55, r = 160 - l;
 o.push(`<ellipse cx="${l}" cy="${y}" rx="7" ry="8.500" fill="#2b1a33"/><ellipse cx="${r}" cy="${y}" rx="7" ry="8.500" fill="#2b1a33"/><circle cx="${l + 2.5}" cy="${y - 3}" r="2.600" fill="#fff"/><circle cx="${r + 2.5}" cy="${y - 3}" r="2.600" fill="#fff"/>`);
 o.push(t === 'eule' ? '<path d="M72 84 H88 L80 97Z" fill="#ffb02e"/>' : t === 'frosch' ? '<path d="M56 78 Q80 98 104 78" fill="none" stroke="#2b1a33" stroke-width="4" stroke-linecap="round"/>' : `<path d="M70 90 Q75 97 80 90 Q85 97 90 90" fill="none" stroke="${t === 'kuh' ? '#8a4a5c' : '#2b1a33'}" stroke-width="3.500" stroke-linecap="round"/>`);
 o.push(zubehoer(acc, 'weich'));
 return `<svg class="tier weich ${cls}" viewBox="-10 -26 180 176" aria-hidden="true">${o.join('')}</svg>`;
}

/* ---------- Fußballtiere im Trikot ---------- */
const FELL = { baer: ['Bär', '#a5683a', '#84502a', '#ecc9a0'], fuchs: ['Fuchs', '#e8702a', '#c4551a', '#fff1e0'], hase: ['Hase', '#c9c2bb', '#a69d95', '#ffffff'], luchs: ['Luchs', '#d9a556', '#b5823a', '#fff3dc'], loewe: ['Löwe', '#eeb045', '#cf8d26', '#ffe9bd'] };
function kicker(t, acc, cls = '') {
 const [, f, d, b] = FELL[t] || FELL.baer, o = [];
 o.push(`<ellipse cx="60" cy="128" rx="31" ry="32" fill="${f}"/><path d="M36 138 H84 V152 H64 L60 146 L56 152 H36Z" fill="#fff"/><rect x="39" y="150" width="16" height="9" fill="#1d5fd1"/><rect x="65" y="150" width="16" height="9" fill="#1d5fd1"/><ellipse cx="44" cy="162" rx="14" ry="6.500" fill="#1c2433"/><ellipse cx="76" cy="162" rx="14" ry="6.500" fill="#1c2433"/>`);
 o.push(`<circle cx="19" cy="131" r="8" fill="${f}"/><circle cx="101" cy="131" r="8" fill="${d}"/><path d="M36 97 Q60 112 84 97 L104 122 L92 131 L85 124 V142 H35 V124 L28 131 L16 122Z" fill="#1d5fd1"/><path d="M84 97 L104 122 L92 131 L85 124 V142 H74 Q80 120 76 101Z" fill="#1748a3"/><text x="60" y="135" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="800" font-size="25" fill="#fff">1</text>`);
 o.push({ fuchs: `<path d="M24 50 L22 8 L54 32Z M96 50 L98 8 L66 32Z" fill="${f}"/><path d="M29 40 L28 19 L44 32Z M91 40 L92 19 L76 32Z" fill="#4a2413"/>`, baer: `<circle cx="30" cy="32" r="14" fill="${f}"/><circle cx="90" cy="32" r="14" fill="${f}"/><circle cx="30" cy="33" r="7" fill="${b}"/><circle cx="90" cy="33" r="7" fill="${b}"/>`,
  hase: `<ellipse cx="42" cy="14" rx="10" ry="30" fill="${f}" transform="rotate(-8 42 14)"/><ellipse cx="78" cy="14" rx="10" ry="30" fill="${f}" transform="rotate(8 78 14)"/><ellipse cx="42" cy="16" rx="4.500" ry="21" fill="#f3a9a2" transform="rotate(-8 42 16)"/><ellipse cx="78" cy="16" rx="4.500" ry="21" fill="#f3a9a2" transform="rotate(8 78 16)"/>`,
  luchs: `<path d="M24 50 L24 14 L52 32Z M96 50 L96 14 L68 32Z" fill="${f}"/><path d="M24 14 L22 1 M96 14 L98 1" stroke="#3a2614" stroke-width="4" stroke-linecap="round"/>`,
  loewe: `<g fill="#b8612a">${Array.from({ length: 12 }, (_, i) => `<circle cx="${(60 + 41 * Math.cos(i * Math.PI / 6)).toFixed(1)}" cy="${(62 + 38 * Math.sin(i * Math.PI / 6)).toFixed(1)}" r="14"/>`).join('')}</g>` }[t] || '');
 o.push(`<ellipse cx="60" cy="64" rx="42" ry="37" fill="${f}"/><path d="M86 35 Q112 62 84 92 Q98 62 78 31Z" fill="${d}" opacity=".55"/>`, t === 'fuchs' ? `<path d="M18 66 Q40 62 60 80 Q80 62 102 66 Q96 100 60 101 Q24 100 18 66Z" fill="${b}"/>` : `<ellipse cx="60" cy="80" rx="20" ry="15" fill="${b}"/>`);
 o.push(`<ellipse cx="60" cy="74" rx="6.500" ry="5" fill="#33180d"/><path d="M60 79 q-1 8 -9 7 M60 79 q1 8 9 7" fill="none" stroke="#33180d" stroke-width="2.600" stroke-linecap="round"/><circle cx="42" cy="61" r="6.500" fill="#1b1410"/><circle cx="78" cy="61" r="6.500" fill="#1b1410"/><circle cx="44.500" cy="58.500" r="2.300" fill="#fff"/><circle cx="80.500" cy="58.500" r="2.300" fill="#fff"/>`);
 o.push(zubehoer(acc, 'kicker'), ball(112, 154, 14));
 return `<svg class="tier ${cls}" viewBox="0 -20 130 190" aria-hidden="true">${o.join('')}</svg>`;
}
function zubehoer(a, art) {
 const W = art === 'weich', g = (x, y, s, i) => `<g transform="translate(${x} ${y}) scale(${s})">${i}</g>`;
 if (a === 'krone') return g(W ? 80 : 60, W ? 16 : 28, 1, '<path d="M-28 6 L-32 -24 L-15 -10 L0 -30 L15 -10 L32 -24 L28 6Z" fill="#ffc83d"/><path d="M18 -8 L32 -24 L28 6 H14Z" fill="#e8a61c"/><circle cy="-4" r="5" fill="#e0402f"/>');
 if (a === 'brille') { const x = W ? 25 : 18, y = W ? 78 : 61; return `<g fill="#ffffff55" stroke="#17202a" stroke-width="4"><circle cx="${(W ? 80 : 60) - x}" cy="${y}" r="15"/><circle cx="${(W ? 80 : 60) + x}" cy="${y}" r="15"/></g>`; }
 if (a === 'schal') return '<path d="M28 94 Q60 114 92 94 L94 106 Q60 124 26 106Z" fill="#fff"/><path d="M40 99 l2 13 M60 104 v13 M80 99 l-2 13" stroke="#e0402f" stroke-width="7"/><path d="M76 108 L88 104 L92 136 L78 136Z" fill="#fff"/><path d="M78 116 L90 113 M79 128 L91 126" stroke="#e0402f" stroke-width="6"/>';
 if (a === 'stirnband') return '<path d="M20 48 Q60 26 100 48 L101 58 Q60 36 19 58Z" fill="#e0402f"/><path d="M50 37 Q60 34 70 37 L70 47 Q60 45 50 47Z" fill="#fff"/>';
 if (a === 'medaille') return '<path d="M46 100 L58 122 M74 100 L62 122" stroke="#e0402f" stroke-width="5"/><circle cx="60" cy="127" r="12" fill="#ffc83d" stroke="#d79a12" stroke-width="3"/>';
 if (a === 'binde') return '<path d="M20 117 L31 126 L26 133 L14 124Z" fill="#ffc83d"/>';
 if (a === 'pokal') return g(14, 112, 1, '<path d="M-12 -18 H12 Q12 2 0 6 Q-12 2 -12 -18Z" fill="#ffc83d"/><path d="M-12 -14 q-9 0 -7 8 q2 5 9 5 M12 -14 q9 0 7 8 q-2 5 -9 5" fill="none" stroke="#e8a61c" stroke-width="3.500"/><path d="M-3 5 H3 V13 H9 V18 H-9 V13 H-3Z" fill="#d79a12"/>');
 if (a === 'schleife') return g(122, 26, 1, '<path d="M0 0 Q-24 -20 -26 2 Q-22 20 0 0 Q24 -20 26 2 Q22 20 0 0Z" fill="#ff4f8b"/><circle r="7" fill="#d92f6c"/>');
 if (a === 'blume') return g(118, 28, 1.3, '<g fill="#fff"><circle cy="-9" r="7"/><circle cx="8.500" cy="-3" r="7"/><circle cx="5" cy="7" r="7"/><circle cx="-5" cy="7" r="7"/><circle cx="-8.500" cy="-3" r="7"/></g><circle r="6" fill="#ffc83d"/>');
 if (a === 'stern') return g(80, 122, 1, '<path d="M0 -15 L4 -5 L15 -4 L7 4 L9 15 L0 9 L-9 15 L-7 4 L-15 -4 L-4 -5Z" fill="#ffc83d" stroke="#e8a61c" stroke-width="2"/>');
 if (a === 'muetze') return g(80, 26, 1, '<path d="M-46 14 Q-44 -30 0 -34 Q44 -30 46 14Z" fill="#6c4bd1"/><rect x="-52" y="6" width="104" height="14" rx="7" fill="#fff"/><circle cy="-34" r="10" fill="#fff"/>');
 return '';
}

const THEMA = {
 kuschel: { figur: weich, wahl: WEICH, fire: 'Drück das richtige Kuscheltier!', acc: [[1, 'schleife', 'Schleife'], [3, 'blume', 'Blume'], [6, 'brille', 'Brille'], [10, 'stern', 'Stern'], [15, 'muetze', 'Mütze'], [21, 'krone', 'Krone']] },
 fussball: { figur: kicker, wahl: FELL, fire: 'Schieß auf den richtigen Ball!', acc: [[1, 'schal', 'Fanschal'], [3, 'stirnband', 'Stirnband'], [6, 'medaille', 'Medaille'], [10, 'binde', 'Kapitänsbinde'], [15, 'pokal', 'Pokal'], [21, 'krone', 'Krone']] }
};
const setz = (svg, x, y, w) => svg.replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${w}" `);

// Großes Bild hinter der Figur
function nische(th) {
 if (th === 'fussball') return `<svg class="szene" viewBox="0 0 600 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="600" height="400" fill="#8fd0f5"/><path d="M0 90 H600 V210 H0Z" fill="#28407a"/>${Array.from({ length: 78 }, (_, i) => `<circle cx="${12 + i % 26 * 23 + (i / 26 | 0) % 2 * 11}" cy="${112 + (i / 26 | 0) * 32}" r="9" fill="${['#ffd24a', '#fff', '#e0402f', '#7fb4ff', '#f3b98a'][i * 7 % 5]}"/>`).join('')}<rect y="196" width="600" height="30" fill="#fff"/><path d="M0 226 H600 V400 H0Z" fill="#3fa650"/><path d="M0 226 H75 L40 400 H0Z M150 226 H225 L205 400 H110Z M300 226 H375 L395 400 H300Z M450 226 H525 L590 400 H490Z" fill="#359544"/><g stroke="#ffffffaa" stroke-width="2.500" fill="none">${Array.from({ length: 13 }, (_, i) => `<path d="M${156 + i * 24} 98 V290"/>`).join('')}${Array.from({ length: 8 }, (_, i) => `<path d="M150 ${112 + i * 24} H450"/>`).join('')}</g><path d="M146 292 V92 H454 V292" fill="none" stroke="#fff" stroke-width="12"/><path d="M60 330 H540" stroke="#fff" stroke-width="5"/></svg>`;
 return `<svg class="szene" viewBox="0 0 600 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="600" height="400" fill="#ffd0e2"/><circle cx="90" cy="70" r="90" fill="#ffdeeb"/><circle cx="520" cy="110" r="120" fill="#ffdeeb"/><path d="M0 330 Q300 300 600 330 V400 H0Z" fill="#c9a4ec"/><path d="M0 352 Q300 326 600 352 V400 H0Z" fill="#b48ae0"/>${setz(weich('einhorn'), -20, 118, 210)}${setz(weich('frosch'), 408, 116, 214)}${setz(weich('axolotl'), 96, 84, 180)}${setz(weich('kuh'), 326, 84, 180)}${setz(weich('schaf'), -62, 236, 170)}${setz(weich('katze'), 498, 232, 170)}</svg>`;
}
// Antwort zum Antippen: Kuscheltier oder Ball
function knopf(th, i) {
 if (th === 'fussball') return `<svg viewBox="0 0 100 100" aria-hidden="true">${ball(50, 50, 47).replace(/id="b[^"]*"/, `id="k${i}"`).replace(/url\(#b[^)]*\)/, `url(#k${i})`)}<circle cx="50" cy="50" r="29" fill="#fff"/></svg>`;
 return weich(['axolotl', 'eule', 'frosch', 'fuchs'][i % 4], '') .replace('<svg ', '<svg data-k ');
}
const ziel = th => th === 'fussball' ? '<svg viewBox="0 0 40 34" aria-hidden="true"><path d="M4 32 V4 H36 V32" fill="none" stroke="#fff" stroke-width="4"/><path d="M12 6 V30 M20 6 V30 M28 6 V30 M6 14 H34 M6 22 H34" stroke="#ffffff99" stroke-width="1.500"/></svg>' : '<svg viewBox="0 0 40 34" aria-hidden="true"><path d="M20 32 Q2 20 4 10 Q8 0 20 10 Q32 0 36 10 Q38 20 20 32Z" fill="#ff4f8b"/></svg>';

/* ---------- Startseite: Schulhaus, je nach Jahreszeit und Anlass ---------- */
function ostern(j) { const a = j % 19, b = j / 100 | 0, c = j % 100, d = b >> 2, e = b % 4, g = (8 * b + 13) / 25 | 0, h = (19 * a + b - d - g + 15) % 30, i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = (a + 11 * h + 19 * l) / 433 | 0, n = (h + l - 7 * m + 90) / 25 | 0; return new Date(j, n - 1, (h + l - 7 * m + 33 * n + 19) % 32); }
const ANLASS = { silvester: 'Guten Rutsch!', winter: 'Schön, dass du da bist!', fasching: 'Helau und Alaaf!', fruehling: 'Der Frühling ist da!', ostern: 'Frohe Ostern!', sommer: 'Hallo Sommer!', schulanfang: 'Willkommen im neuen Schuljahr!', herbst: 'Schön, dass du da bist!', halloween: 'Buh! Schön, dass du da bist!', advent: 'Eine schöne Adventszeit!', weihnachten: 'Frohe Weihnachten!' };
function anlass(d = new Date()) {
 const t = (d.getMonth() + 1) * 100 + d.getDate(), o = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - ostern(d.getFullYear())) / 864e5);
 if (t >= 1227 || t <= 106) return 'silvester'; if (t >= 1220) return 'weihnachten'; if (o >= -52 && o <= -47) return 'fasching'; if (o >= -10 && o <= 1) return 'ostern';
 if (t >= 1127) return 'advent'; if (t >= 1024 && t <= 1101) return 'halloween'; if (t >= 908 && t <= 925) return 'schulanfang';
 return t < 301 ? 'winter' : t < 601 ? 'fruehling' : t < 908 ? 'sommer' : 'herbst';
}
function szene(a) {
 const j = { silvester: 'w', winter: 'w', fasching: 'w', weihnachten: 'w', advent: 'w', fruehling: 'f', ostern: 'f', sommer: 's', schulanfang: 's', herbst: 'h', halloween: 'h' }[a] || 's';
 const C = { w: ['#8cc4ea', '#d8effb', '#ffffff', '#e3eff7', '#cfe2ef', '#5f8f86'], f: ['#7ccbf2', '#dff5ff', '#8fd07a', '#79c166', '#a9dd92', '#6fbf6a'], s: ['#4fbdf0', '#c9f0ff', '#7cc667', '#69b556', '#9ad985', '#4fa657'], h: ['#8fc3e6', '#ffe9c9', '#c9b65a', '#b7a148', '#dccb7b', '#e08a32'] }[j], [h1, h2, g1, g2, g3, laub] = C, schnee = j === 'w';
 const baum = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-12 0 Q-8 -60 -10 -110 H10 Q8 -60 14 0Z" fill="#8a5a3a"/>${schnee ? '<path d="M0 -100 L-46 -150 M0 -90 L44 -160 M0 -104 L4 -190" stroke="#8a5a3a" stroke-width="9" stroke-linecap="round"/><ellipse cx="-44" cy="-154" rx="20" ry="8" fill="#fff"/><ellipse cx="44" cy="-164" rx="20" ry="8" fill="#fff"/><ellipse cx="4" cy="-192" rx="18" ry="8" fill="#fff"/>' : `<circle cx="-34" cy="-130" r="44" fill="${laub}"/><circle cx="34" cy="-132" r="46" fill="${laub}"/><circle cx="0" cy="-172" r="50" fill="${laub}"/><path d="M30 -216 Q92 -160 62 -92 Q40 -80 14 -90 Q58 -130 30 -216Z" fill="#00000018"/>`}</g>`;
 const fenster = (x, y) => `<rect x="${x}" y="${y}" width="66" height="78" rx="6" fill="#fff"/><rect x="${x + 7}" y="${y + 7}" width="52" height="64" fill="${schnee ? '#ffe08a' : '#a9def5'}"/><path d="M${x + 33} ${y + 7} V${y + 71} M${x + 7} ${y + 39} H${x + 59}" stroke="#fff" stroke-width="5"/>${schnee ? `<ellipse cx="${x + 33}" cy="${y + 79}" rx="38" ry="6" fill="#fff"/>` : ''}`;
 const flocken = '<g class="fall" fill="#fff">' + [[90, 120], [210, 260], [330, 90], [470, 60], [760, 70], [880, 190], [1010, 110], [1120, 280], [160, 400], [1040, 400]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${5 + i % 3 * 2}"/>`).join('') + '</g>';
 const rakete = (x, y, r, f) => `<g stroke="${f}" stroke-width="6" stroke-linecap="round">${Array.from({ length: 10 }, (_, i) => { const w = i * Math.PI / 5; return `<path d="M${(x + r * .45 * Math.cos(w)).toFixed(0)} ${(y + r * .45 * Math.sin(w)).toFixed(0)} L${(x + r * Math.cos(w)).toFixed(0)} ${(y + r * Math.sin(w)).toFixed(0)}"/>`; }).join('')}</g>`;
 const kette = i => '<path d="M330 330 Q465 372 600 330 Q735 372 870 330" fill="none" stroke="#3c3550" stroke-width="3"/>' + i;
 const blume = (x, y, f) => `<path d="M${x} ${y} v-26" stroke="#3f8a45" stroke-width="5"/><circle cx="${x}" cy="${y - 32}" r="11" fill="${f}"/><circle cx="${x}" cy="${y - 32}" r="4.500" fill="#fff3b0"/>`;
 const DEKO = {
  silvester: rakete(930, 130, 62, '#ff5a7a') + rakete(300, 150, 46, '#ffc83d') + rakete(1060, 250, 38, '#7a5ae0'),
  winter: flocken + '<g transform="translate(300 640)"><circle cy="-34" r="42" fill="#fff"/><circle cy="-96" r="29" fill="#fff"/><path d="M16 -70 Q46 -30 22 4 L42 -20 Q48 -50 20 -74Z" fill="#dbe8f2"/><circle cx="-9" cy="-102" r="4" fill="#222"/><circle cx="10" cy="-102" r="4" fill="#222"/><path d="M0 -95 L24 -90 L0 -87Z" fill="#f08a2c"/><path d="M-22 -120 H22 M-14 -120 V-144 H14 V-120Z" fill="#2a3560" stroke="#2a3560" stroke-width="7"/></g>',
  fasching: kette([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<path d="M${344 + i * 54} ${[338, 348, 350, 344, 334, 334, 344, 350, 348, 338][i]} l26 0 l-13 28Z" fill="${['#ff5a7a', '#ffc83d', '#3ba7e0', '#57b868', '#8a63d8'][i % 5]}"/>`).join('')) + '<g>' + Array.from({ length: 22 }, (_, i) => `<rect x="${60 + i * 137 % 1080}" y="${70 + i * 71 % 300}" width="13" height="13" rx="3" transform="rotate(${i * 31} ${60 + i * 137 % 1080} ${70 + i * 71 % 300})" fill="${['#ff5a7a', '#ffc83d', '#fff', '#57b868', '#8a63d8'][i % 5]}"/>`).join('') + '</g>',
  fruehling: [[250, 640, '#ff7fa8'], [300, 660, '#ffd24a'], [355, 638, '#fff'], [850, 650, '#ffd24a'], [905, 636, '#ff7fa8'], [960, 660, '#b48ae0']].map(x => blume(...x)).join(''),
  ostern: [[270, 640, '#ff7fa8', '#fff'], [330, 656, '#5bb9ec', '#ffe27a'], [880, 650, '#ffc83d', '#ff7fa8'], [940, 636, '#a98be0', '#fff']].map(([x, y, f, s]) => `<ellipse cx="${x}" cy="${y - 24}" rx="21" ry="28" fill="${f}"/><path d="M${x - 20} ${y - 22} q10 -9 20 0 t20 0" fill="none" stroke="${s}" stroke-width="6"/>`).join('') + blume(385, 640, '#ffd24a') + blume(825, 640, '#ff7fa8'),
  sommer: '<g transform="translate(300 632)"><circle cy="-32" r="34" fill="#fff"/><path d="M0 -66 A34 34 0 0 1 32 -22 L0 -32Z" fill="#ff5a4a"/><path d="M-32 -22 A34 34 0 0 1 0 -66 L0 -32Z" fill="#ffd24a"/><path d="M20 -5 A34 34 0 0 1 -20 -5 L0 -32Z" fill="#3ba7e0"/></g>',
  schulanfang: '<g transform="translate(840 640) rotate(10)"><path d="M-38 -150 H38 L0 0Z" fill="#e8483c"/><path d="M8 -150 H38 L0 0Z" fill="#c4352b"/><path d="M-44 -146 Q-30 -190 0 -168 Q30 -190 44 -146Z" fill="#5bb9ec"/><path d="M0 -128 l6 13 14 1 -11 9 4 14 -13 -8 -13 8 4 -14 -11 -9 14 -1Z" fill="#ffd24a"/></g>',
  herbst: '<g transform="translate(930 190) rotate(18)"><path d="M0 -60 L42 0 L0 74 L-42 0Z" fill="#e8483c"/><path d="M0 -60 L42 0 H0Z M0 74 L-42 0 H0Z" fill="#ffc83d"/><path d="M0 74 q30 40 -6 76 q-34 36 4 76" fill="none" stroke="#fff" stroke-width="4"/></g>',
  halloween: [[290, 650, 1], [360, 662, .7], [890, 654, .9]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-20" cy="-30" rx="26" ry="32" fill="#e8792a"/><ellipse cx="20" cy="-30" rx="26" ry="32" fill="#d3661c"/><ellipse cy="-30" rx="24" ry="34" fill="#f08a34"/><path d="M-4 -62 Q-2 -78 10 -80 L12 -72 Q4 -70 5 -61Z" fill="#4d7a35"/><path d="M-20 -38 l12 0 l-6 -12Z M20 -38 l-12 0 l6 -12Z M-20 -24 Q0 -4 20 -24 Q0 -16 -20 -24Z" fill="#4a2010"/></g>`).join(''),
  advent: '', weihnachten: ''
 };
 DEKO.advent = DEKO.weihnachten = `<g transform="translate(880 650)"><rect x="-9" y="-30" width="18" height="30" fill="#7a4a2c"/><path d="M0 -230 L56 -140 H32 L78 -76 H44 L92 -22 H-92 L-44 -76 H-78 L-32 -140 H-56Z" fill="#2f8a5b"/><path d="M0 -230 L56 -140 H32 L78 -76 H44 L92 -22 H30 Q40 -120 0 -230Z" fill="#23714a"/><path d="M0 -252 l6 13 14 1 -11 9 4 14 -13 -8 -13 8 4 -14 -11 -9 14 -1Z" fill="#ffd24a"/>${[[-18, -150, '#e8483c'], [16, -118, '#ffd24a'], [-36, -92, '#ffd24a'], [40, -60, '#e8483c'], [-6, -58, '#5bb9ec'], [-56, -38, '#e8483c']].map(([x, y, f]) => `<circle cx="${x}" cy="${y}" r="9" fill="${f}"/>`).join('')}</g>` + flocken;
 return `<svg class="szene" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Freundliches Schulhaus"><defs><linearGradient id="hi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${h1}"/><stop offset="1" stop-color="${h2}"/></linearGradient></defs><rect width="1200" height="700" fill="url(#hi)"/>
${j === 's' ? '<circle cx="1010" cy="120" r="58" fill="#ffd84d"/>' : ''}<g fill="#fff" opacity=".9"><path d="M120 330 q6 -40 46 -36 q18 -34 56 -16 q40 -12 46 26 q34 4 26 26Z"/><path d="M940 330 q4 -32 38 -28 q16 -26 46 -12 q34 -8 38 22 q26 4 20 18Z"/></g>
<path d="M0 520 Q300 440 600 480 T1200 500 V700 H0Z" fill="${g3}"/>${baum(150, 600, 1.15)}${baum(1050, 600, 1.2)}
<path d="M330 322 H870 V600 H330Z" fill="#ffcf70"/><path d="M700 322 H870 V600 H700Z" fill="#f3b952"/><path d="M296 330 L356 234 H844 L904 330Z" fill="#e2583e"/><path d="M700 234 H844 L904 330 H720Z" fill="#c4452e"/>
<path d="M514 600 V206 H686 V600Z" fill="#ffe09a"/><path d="M640 206 H686 V600 H640Z" fill="#f3c463"/><path d="M492 214 L600 108 L708 214Z" fill="#e2583e"/><path d="M600 108 L708 214 H632Z" fill="#c4452e"/>
${schnee ? '<path d="M492 214 L600 108 L708 214 Q690 222 676 208 Q650 222 630 200 Q600 216 574 200 Q548 222 526 208 Q508 222 492 214Z M296 330 L340 260 Q380 290 420 268 Q460 292 514 268 V234 H356Z M904 330 L860 260 Q820 290 780 268 Q740 292 686 268 V234 H844Z" fill="#fff"/>' : ''}
<circle cx="600" cy="262" r="38" fill="#fff" stroke="#8a5a3a" stroke-width="7"/><path d="M600 262 V238 M600 262 L618 270" stroke="#3c3550" stroke-width="6" stroke-linecap="round"/>
${fenster(366, 364)}${fenster(440, 364)}${fenster(366, 476)}${fenster(440, 476)}${fenster(694, 364)}${fenster(768, 364)}${fenster(694, 476)}${fenster(768, 476)}
<path d="M548 600 V462 Q548 410 600 410 Q652 410 652 462 V600Z" fill="#fff"/><path d="M558 600 V464 Q558 420 600 420 V600Z" fill="#3f9fc0"/><path d="M600 420 Q642 420 642 464 V600 H600Z" fill="#33849f"/><circle cx="590" cy="516" r="5" fill="#ffd24a"/><circle cx="610" cy="516" r="5" fill="#ffd24a"/>
<path d="M0 600 Q320 572 620 598 T1200 590 V700 H0Z" fill="${g1}"/><path d="M0 660 Q400 630 760 662 T1200 650 V700 H0Z" fill="${g2}"/><path d="M548 598 H652 Q672 650 720 700 H480 Q528 650 548 598Z" fill="${schnee ? '#c9d8e4' : '#ecd9b0'}"/>${DEKO[a] || ''}</svg>`;
}

/* ---------- Logo: Treppe, die zum Pfeil nach oben wird, im Graffiti-Look ---------- */
const PFEIL = 'M10 88 H34 V66 H56 V40', SPITZE = 'M56 8 L84 42 H28Z';
function pfeil() {
  const form = (c, w, dx = 0, dy = 0) => `<g transform="translate(${dx} ${dy})" fill="${c}" stroke="${c}" stroke-linejoin="round"><path d="${PFEIL}" fill="none" stroke-width="${15 + w}" stroke-linecap="round"/><path d="${SPITZE}" stroke-width="${5 + w}"/></g>`;
  return `<defs><linearGradient id="lg" x1="0" y1="100" x2="0" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#7a3cff"/><stop offset=".5" stop-color="#ff3d9a"/><stop offset="1" stop-color="#ffb21f"/></linearGradient></defs>
${form('#19d3e6', 12, 5, 5)}${form('#17123a', 12)}${form('url(#lg)', 0)}<path d="M52 17 L38 34 M50 48 V61 M28 71 V82" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/><g fill="#19d3e6"><circle cx="93" cy="58" r="3.500"/><circle cx="87" cy="68" r="2"/><circle cx="16" cy="58" r="2.500"/><circle cx="22" cy="48" r="4"/></g>`;
}
function logo() {
  const t = (c, w, d) => `<text x="${100 + d}" y="${98 + d}" fill="${c}" stroke="${c === 'url(#lt)' ? 'none' : c}" stroke-width="${w}" stroke-linejoin="round">LevelUp</text>`;
  return `<svg class="logo" viewBox="0 0 440 128" aria-hidden="true"><defs><linearGradient id="lt" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#ff3d9a"/><stop offset=".55" stop-color="#ff7a3d"/><stop offset="1" stop-color="#ffc21f"/></linearGradient></defs><g transform="translate(4 8)">${pfeil()}</g><g transform="rotate(-3 260 70) skewX(-7)" font-family="Grandstander,Andika,sans-serif" font-weight="800" font-size="84" letter-spacing="-1">${t('#19d3e6', 14, 5)}${t('#17123a', 14, 0)}${t('url(#lt)', 0, 0)}</g><g stroke="#17123a" stroke-width="6" stroke-linecap="round"><path d="M150 106 V118 M262 104 V122"/></g></svg>`;
}
const symbol = () => `<svg viewBox="0 0 128 128"><rect width="128" height="128" fill="#fff3d6"/><path d="M0 92 Q30 70 62 88 T128 74 V128 H0Z" fill="#ffd94f"/><g fill="#ffd94f"><circle cx="20" cy="24" r="6"/><circle cx="34" cy="14" r="3"/><circle cx="112" cy="40" r="4"/></g><g transform="translate(20 18) scale(.92)">${pfeil()}</g></svg>`;
root.Bilder = { THEMA, ANLASS, anlass, szene, nische, knopf, ziel, logo, symbol };
})(this);
