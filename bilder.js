// Logo, Symbol und neutrale Bilder. Figuren, Startbild und Belohnungen nennt vorgaben.js.
(function (root) {
'use strict';
const bild = (n, cls = '', extra = 'alt="" aria-hidden="true"') => `<img class="${cls}" src="bild/${n}.webp" ${extra} draggable="false">`;
const THEMA = { kuschel: { fire: 'Tippe das richtige Ergebnis an!' }, fussball: { fire: 'Schieß auf den richtigen Ball!' } };
// Bens Bälle, für die vierte Klasse Farbkleckse mit Pinselrand
const FLECK = ['M52 8C70 2 88 14 92 30 101 44 99 63 88 74 82 91 62 98 47 92 29 97 11 85 9 68-1 54 4 34 15 25 21 11 38 6 52 8Z', 'M44 7C61 1 80 7 87 23 100 33 100 53 92 66 90 84 72 95 56 92 41 100 21 93 13 78 0 68 1 46 11 34 14 18 29 8 44 7Z'];
const knopf = (t, i) => t === 'fussball' ? bild('wort/26bd') : `<svg viewBox="-4 -4 108 108" aria-hidden="true"><path d="${FLECK[i % 2]}" fill="${['#f5bd2b', '#c9a5e6', '#eda9b6', '#f5bd2b'][i % 4]}" stroke="#2d1236" stroke-width="4" stroke-linejoin="round"/><path d="M22 40Q26 24 42 18M20 52L21 47" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/></svg>`;
const ziel = () => '<svg viewBox="0 0 40 38" aria-hidden="true"><path d="M20 3 L25 14 L37 15 L28 23 L31 35 L20 28 L9 35 L12 23 L3 15 L15 14Z" fill="#f5b51b" stroke="#2d1236" stroke-width="2.5" stroke-linejoin="round"/></svg>';

/* ---------- Startseite: Schulhaus, je nach Jahreszeit und Anlass ---------- */
function ostern(j) { const a = j % 19, b = j / 100 | 0, c = j % 100, d = b >> 2, e = b % 4, g = (8 * b + 13) / 25 | 0, h = (19 * a + b - d - g + 15) % 30, i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = (a + 11 * h + 19 * l) / 433 | 0, n = (h + l - 7 * m + 90) / 25 | 0; return new Date(j, n - 1, (h + l - 7 * m + 33 * n + 19) % 32); }
const ANLASS = { silvester: 'Guten Rutsch!', winter: 'Schön, dass du da bist!', fasching: 'Helau und Alaaf!', fruehling: 'Der Frühling ist da!', ostern: 'Frohe Ostern!', sommer: 'Hallo Sommer!', schulanfang: 'Willkommen im neuen Schuljahr!', herbst: 'Schön, dass du da bist!', halloween: 'Buh! Schön, dass du da bist!', advent: 'Eine schöne Adventszeit!', weihnachten: 'Frohe Weihnachten!' };
function anlass(d = new Date()) {
 const t = (d.getMonth() + 1) * 100 + d.getDate(), o = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - ostern(d.getFullYear())) / 864e5);
 if (t >= 1227 || t <= 106) return 'silvester'; if (t >= 1220) return 'weihnachten'; if (o >= -52 && o <= -47) return 'fasching'; if (o >= -10 && o <= 1) return 'ostern';
 if (t >= 1127) return 'advent'; if (t >= 1024 && t <= 1101) return 'halloween'; if (t >= 908 && t <= 925) return 'schulanfang';
 return t < 301 ? 'winter' : t < 601 ? 'fruehling' : t < 908 ? 'sommer' : 'herbst';
}

/* ---------- Logo: Pinselschrift mit gelbem Strich, wie in der Vorlage ---------- */
const strich = (d, f) => `<path d="${d}" fill="${f}"/>`;
const logo = () => `<svg class="logo" viewBox="0 0 440 150" aria-hidden="true"><path d="M20 118 Q150 104 300 107 Q360 108 392 112 Q300 116 196 124 Q92 131 34 134 Q70 126 128 122 Q70 121 20 118Z" fill="#f5b51b"/>
<g transform="skewX(-9)"><text x="34" y="101" fill="#2d1236" stroke="#2d1236" stroke-width="2.5" textLength="322" lengthAdjust="spacingAndGlyphs">LEVEL UP</text></g>
<path d="M362 98 Q368 66 366 44 L350 58 Q348 54 352 48 Q364 34 376 16 Q386 34 398 46 Q401 52 397 56 L383 44 Q383 68 377 99 Q370 104 362 98Z" fill="#7a3fb0"/>
${strich('M8 34 L26 46 L24 50 L5 41Z', '#7a3fb0')}${strich('M22 10 L36 30 L32 33 L15 16Z', '#f5b51b')}${strich('M408 28 L424 12 L429 17 L411 32Z', '#f5b51b')}${strich('M412 46 L434 38 L436 44 L413 51Z', '#7a3fb0')}</svg>`;
const symbol = () => `<svg viewBox="0 0 128 128"><rect width="128" height="128" fill="#faeddb"/><g transform="translate(64 64) scale(.9) translate(-65 -63)"><path d="M12 106 Q60 97 118 99 Q86 107 24 117 Q42 109 60 108 Q34 108 12 106Z" fill="#f5b51b"/><g transform="skewX(-8)"><text x="21" y="93" textLength="66" lengthAdjust="spacingAndGlyphs" font-size="64" font-family="Permanent Marker" fill="#2d1236" stroke="#2d1236" stroke-width="2">UP</text></g><path d="M88 93 Q94 66 92 41 L78 53 Q74 47 78 41 Q90 27 101 9 Q111 28 123 40 Q126 47 121 52 L107 41 Q108 68 103 94 Q95 99 88 93Z" fill="#7a3fb0" stroke="#faeddb" stroke-width="5" paint-order="stroke" stroke-linejoin="round"/><path d="M12 20 L28 35 L23 39 L7 26Z" fill="#f5b51b"/><path d="M36 9 L43 29 L37 31 L29 13Z" fill="#7a3fb0"/></g></svg>`;
root.Bilder = { THEMA, ANLASS, anlass, knopf, ziel, logo, symbol };
})(this);
