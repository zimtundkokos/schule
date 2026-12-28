// Ordnet Figuren, Themen und Anlässen die gemalten Bilder in bild/ zu. Gezeichnet wird in werkstatt/ (malen.sh).
(function (root) {
'use strict';
const bild = (n, cls = '', extra = 'alt="" aria-hidden="true"') => `<img class="${cls}" src="bild/${n}.webp" ${extra} draggable="false">`;
const thema = (id, wahl, fire, acc) => ({ wahl, fire, acc, figur: (t, a, cls = '') => bild(`${id}-${wahl[t] ? t : Object.keys(wahl)[0]}${acc.some(x => x[1] === a) ? '-' + a : ''}`, 'tier ' + cls) });
const THEMA = {
 kuschel: thema('kuschel', { fuchs: ['Fuchs'], eule: ['Eule'], katze: ['Katze'], axolotl: ['Axolotl'], frosch: ['Frosch'], schaf: ['Schaf'], einhorn: ['Einhorn'], kuh: ['Kuh'] }, 'Drück das richtige Kuscheltier!',
  [[1, 'schleife', 'Schleife'], [3, 'blume', 'Blume'], [6, 'brille', 'Brille'], [10, 'stern', 'Stern'], [15, 'muetze', 'Mütze'], [21, 'krone', 'Krone']]),
 fussball: thema('fussball', { baer: ['Bär'], fuchs: ['Fuchs'], hase: ['Hase'], luchs: ['Luchs'], loewe: ['Löwe'] }, 'Schieß auf den richtigen Ball!',
  [[1, 'schal', 'Fanschal'], [3, 'stirnband', 'Stirnband'], [6, 'medaille', 'Medaille'], [10, 'binde', 'Kapitänsbinde'], [15, 'pokal', 'Pokal'], [21, 'krone', 'Krone']])
};
const nische = th => bild('n-' + th, 'szene');
const knopf = (th, i) => th === 'fussball' ? bild('ball') : bild('kuschel-' + ['axolotl', 'eule', 'frosch', 'fuchs'][i % 4]);
const ziel = th => th === 'fussball' ? '<svg viewBox="0 0 40 34" aria-hidden="true"><path d="M12 6 V30 M20 6 V30 M28 6 V30 M6 14 H34 M6 22 H34" stroke="#2c115088" stroke-width="1.500"/><path d="M4 32 V4 H36 V32" fill="none" stroke="#2c1150" stroke-width="7"/><path d="M4 32 V4 H36 V32" fill="none" stroke="#fff" stroke-width="3.500"/></svg>' : '<svg viewBox="0 0 40 34" aria-hidden="true"><path d="M20 31 Q3 20 5 11 Q9 2 20 11 Q31 2 35 11 Q37 20 20 31Z" fill="#ff5f95" stroke="#2c1150" stroke-width="2.500" stroke-linejoin="round"/></svg>';

/* ---------- Startseite: Schulhaus, je nach Jahreszeit und Anlass ---------- */
function ostern(j) { const a = j % 19, b = j / 100 | 0, c = j % 100, d = b >> 2, e = b % 4, g = (8 * b + 13) / 25 | 0, h = (19 * a + b - d - g + 15) % 30, i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = (a + 11 * h + 19 * l) / 433 | 0, n = (h + l - 7 * m + 90) / 25 | 0; return new Date(j, n - 1, (h + l - 7 * m + 33 * n + 19) % 32); }
const ANLASS = { silvester: 'Guten Rutsch!', winter: 'Schön, dass du da bist!', fasching: 'Helau und Alaaf!', fruehling: 'Der Frühling ist da!', ostern: 'Frohe Ostern!', sommer: 'Hallo Sommer!', schulanfang: 'Willkommen im neuen Schuljahr!', herbst: 'Schön, dass du da bist!', halloween: 'Buh! Schön, dass du da bist!', advent: 'Eine schöne Adventszeit!', weihnachten: 'Frohe Weihnachten!' };
function anlass(d = new Date()) {
 const t = (d.getMonth() + 1) * 100 + d.getDate(), o = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - ostern(d.getFullYear())) / 864e5);
 if (t >= 1227 || t <= 106) return 'silvester'; if (t >= 1220) return 'weihnachten'; if (o >= -52 && o <= -47) return 'fasching'; if (o >= -10 && o <= 1) return 'ostern';
 if (t >= 1127) return 'advent'; if (t >= 1024 && t <= 1101) return 'halloween'; if (t >= 908 && t <= 925) return 'schulanfang';
 return t < 301 ? 'winter' : t < 601 ? 'fruehling' : t < 908 ? 'sommer' : 'herbst';
}
const szene = a => bild('s-' + a, 'szene', 'alt="Freundliches Schulhaus"');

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
