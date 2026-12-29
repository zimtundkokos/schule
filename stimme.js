// Vorlesen in der 1. Klasse: macht aus einem Satz auf dem Bildschirm die Form, in der er gesprochen wird, und findet die Tondatei dazu.
// Die Dateien in ton/ erzeugt online/ton/. Die Namen entstehen aus dem gesprochenen Text. Wird hier etwas geändert, müssen die fehlenden Dateien neu erzeugt werden.
(function (root) {
'use strict';
const ZAHL = 'null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn zwanzig'.split(' ');
const zahlen = s => s.replace(/\d+/g, n => ZAHL[n] || n), gross = s => s[0].toUpperCase() + s.slice(1);
const WORT = {};
for (const [a, l] of [['ein', 'Ball Baum Pinguin Fisch Hase Frosch Apfel Tiger Löwe Elefant Hut Regenschirm Igel Hund Bus Schmetterling Telefon Haus Zebra Kamel Krokodil Ei Eis Auto'], ['eine', 'Rakete Rose Katze Gitarre Ameise Banane Blume Zitrone Maus Tomate Nase Ananas Melone Schildkröte Schnecke'], ['die', 'Oma Sonne'], ['der', 'Opa Mond']]) for (const w of l.split(' ')) WORT[w] = a;
// Merkwort je Buchstabe. Vorgelesen wird nie der Buchstabenname, sondern ein Wort mit diesem Anlaut.
const ABC = Object.fromEntries('Apfel Ball Clown Dose Esel Fisch Gans Hase Igel Jacke Katze Löwe Maus Nase Oma Pinguin Quelle Rose Sonne Tomate Uhr Vogel Wal Xylofon Yoga Zebra'.split(' ').map(w => [w[0], w]));
function form(s) {
 let m; s = s.trim();
 if (WORT[m = s.replace(/\.$/, '')]) return `Das ist ${WORT[m]} ${m}.`;
 if (/^\S+( - \S+)+$/.test(s) && !/\d/.test(s)) { const t = s.split(' - '); return `${gross(t.join(''))} hat ${ZAHL[t.length]} Silben.`; }
 if (/^Lies in Silben: /.test(s)) return 'Lies Silbe für Silbe.';
 if ((m = s.match(/^([A-Z]) ([a-z])$/))) return `Das ist der Buchstabe am Anfang von ${ABC[m[1]]}.`;
 if ((m = s.match(/^([A-Z]) ([A-Z])$/))) return `Richtig ist der Buchstabe am Anfang von ${ABC[m[2]]}.`;
 if (s === 'Welcher Buchstabe kommt im ABC danach?') return 'Welcher Buchstabe ist der nächste?';
 if (s === 'Sag das ABC leise auf.') return 'Sag die Buchstaben leise der Reihe nach auf.';
 if ((m = s.match(/^\d+( {2}\d+)+$/))) return gross(zahlen(s.replace(/ {2}/g, ', '))) + '.';
 if ((m = s.match(/^(\d+) und (\d+)\.$/))) return `Vergleiche ${ZAHL[m[1]]} mit ${ZAHL[m[2]]}.`; // „drei und zwanzig“ klänge wie 23
 s = zahlen(s.replace(/[„“]/g, '').replace(/ \+ /g, ' plus ').replace(/ − /g, ' minus ').replace(/ < /g, ' ist kleiner als ').replace(/ > /g, ' ist größer als ').replace(/^(\d+) = (\d+)$/, '$1 ist genauso viel wie $2').replace(/ = /g, ' ist ').replace('bis zur 10:', 'bis zur Zehn:'));
 return gross(/[.!?]$/.test(s) ? s : s + '.');
}
// ---------- 4. Klasse ----------
// Hier gibt es zu viele verschiedene Zahlen für fertige Sätze. Fehlt ein ganzer Satz in ton/liste.json, wird er aus Textstücken und Zahlen zusammengesetzt.
const ZEHN = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
const bis999 = (n, ende) => { const h = Math.floor(n / 100), x = n % 100; return (h ? (h === 1 ? 'ein' : ZAHL[h]) + 'hundert' : '') + (!x ? '' : x === 1 ? (ende ? 'eins' : 'ein') : x < 20 ? ZAHL[x] : (x % 10 ? (x % 10 === 1 ? 'ein' : ZAHL[x % 10]) + 'und' : '') + ZEHN[Math.floor(x / 10)]); };
const tausend = n => bis999(n) + 'tausend';
const zahlwort = n => !n ? 'null' : n >= 1e6 ? String(n) : (n >= 1000 ? tausend(Math.floor(n / 1000)) : '') + bis999(n % 1000, true);
const EINHEIT = { mm: 'Millimeter', cm: 'Zentimeter', m: 'Meter', km: 'Kilometer', g: 'Gramm', kg: 'Kilogramm', t: 'Tonnen', ml: 'Milliliter', l: 'Liter', ct: 'Cent', '€': 'Euro', s: 'Sekunden', min: 'Minuten', h: 'Stunden' };
const ORD = { 1: 'erste', 15: 'fünfzehnte', 16: 'sechzehnte', 17: 'siebzehnte', 18: 'achtzehnte', 19: 'neunzehnte', 20: 'zwanzigste' };
const REIHE = ['', '', 'Zweier', 'Dreier', 'Vierer', 'Fünfer', 'Sechser', 'Siebener', 'Achter', 'Neuner'];
function lesbar(t) {
 t = t.replace(/\u202f/g, '').replace(/<em>(.*?)<\/em><i[^>]*><\/i><b>(\d+)<\/b>/g, ' $1: $2. ').replace(/<small>\d+<\/small>/g, ' ').replace(/<\/span>/g, ' ').replace(/<[^>]+>/g, '');
 t = t.replace(/„–“/g, 'Der Strich').replace(/ [–] /g, ', ').replace('werde … besuchen', 'werde besuchen').replace(/ → /g, ' Neuer Satz: ').replace(/[„“]/g, '').replace(/…|_{2,}|▢/g, ' Lücke ').replace(/[()]/g, ' ');
 if (/Jahrhundert|Laufrad/.test(t)) t = t.replace(/\b1([89])(\d\d)\b/g, (_, h, r) => ZAHL[10 + +h] + 'hundert' + (+r ? bis999(+r, true) : ''));
 t = t.replace(/\b(im|dem) (\d+)\. Jahrhundert/gi, (_, a, n) => `${a} ${ORD[n]}n Jahrhundert`).replace(/\b(\d+)\. Jahrhundert/g, (_, n) => ORD[n] + ' Jahrhundert').replace(/von König Ludwig II\./g, 'von König Ludwig dem Zweiten').replace(/Ludwig II\./g, 'Ludwig der Zweite');
 t = t.replace(/^112\. Unter/, 'Eins eins zwei. Unter').replace(/\b(Unter der|die|und|Notruf ist|schließen,) 112(?= rufen|[.,](?!\d)| erreichst)/g, '$1 eins eins zwei');
 t = t.replace(/Maßstab (\d+) : (\d+)/g, 'Maßstab $1 zu $2').replace(/(\d+):(\d\d) Uhr/g, (_, a, b) => `${+a} Uhr${+b ? ' ' + +b : ''}`).replace(/-€-/g, '-Euro-').replace(/\b([2-9])er-Reihe/g, (_, n) => REIHE[n] + 'reihe');
 t = t.replace(/(\d) ?(mm|cm|km|kg|ml|min|ct|m|g|t|l|s|h|€)(?![A-Za-zäöüß])/g, (_, z, e) => `${z} ${EINHEIT[e]}`);
 t = t.replace(/ · /g, ' mal ').replace(/ \+ /g, ' plus ').replace(/ − /g, ' minus ').replace(/ : /g, ' geteilt durch ').replace(/ = /g, ' ist ').replace(/ ≈ /g, ' ist gerundet ').replace(/ < /g, ' ist kleiner als ').replace(/ > /g, ' ist größer als ');
 // eine Stunde, ein Meter, aber: eins mal fünf
 t = t.replace(/(^|[^\d])1 (Stunden|Minuten|Sekunden|Tonnen|Woche)\b/g, (_, a, w) => `${a}eine ${w.replace(/n$/, '')}`).replace(/(^|[^\d])1 (?!Uhr)(?=[A-ZÄÖÜ])/g, '$1ein ');
 return t.replace(/\s+/g, ' ').replace(/ ([.,!?])/g, '$1').replace(/([.!?:])\.+/g, '$1').replace(/,\./g, '.').trim();
}
// Buchstaben und Buchstabengruppen in Rechtschreibregeln: als Namen, nicht als Laute
const LAUTE = { ss: 'Doppel-Ess', ß: 'Eszett', ck: 'Zeh Kah', tz: 'Teh Zett', ph: 'Peh Hah', th: 'Teh Hah', hy: 'Hah Ypsilon', äh: 'Äh Hah', au: 'Ah Uh', äu: 'Äh Uh', eu: 'Eh Uh', ei: 'Eh Ih', ie: 'Ih Eh', a: 'Ah', e: 'Eh', i: 'Ih', o: 'Oh', u: 'Uh', ä: 'Äh', ö: 'Öh', ü: 'Üh', h: 'Hah', k: 'Kah', z: 'Zett', v: 'Fau', V: 'Fau', f: 'Eff', t: 'Teh', T: 'Teh', s: 'Ess', R: 'Err', A: 'Ah' };
const buchstaben = t => t.replace('HT, ZT, T, H, Z, E', 'von den Hunderttausendern bis zu den Einern').replace(/\b4b\b/g, '4 Beh').replace(/(^|[\s-])([a-zäöüßVTRA]{1,2})(?=[\s.,:]|-Laut|$)/g, (m, v, x) => LAUTE[x] ? v + LAUTE[x] : m);
function satz(s) {
 s = s.trim(); if (/^[A-Za-zÄÖÜäöüß]+(-[a-zäöüß]+)+$/.test(s)) { const t = s.split('-'); return `${gross(t.join(''))} hat ${ZAHL[t.length]} Silben.`; }
 return gross(/[.!?]$/.test(s) ? s : s.replace(/[,:]$/, '') + '.');
}
const worte = s => gross(s.replace(/\d+/g, n => zahlwort(+n)));
// Bausteine eines Satzes: Text, Zahl in der Satzmitte (Komma) oder am Ende (Punkt)
function bausteine(s) {
 const out = [], l = s.split(/(\d+)/);
 l.forEach((x, i) => {
  if (i % 2) { const n = +x, ende = !/[a-zäöüß]/i.test(l[i + 1]) && i === l.length - 2, z = ende ? '.' : ','; if (n >= 1000 && n % 1000) out.push(tausend(Math.floor(n / 1000)) + ',', bis999(n % 1000, true) + z); else out.push(zahlwort(n) + z); }
  else { x = x.replace(/^[\s,.:;!?-]+/, '').replace(/[\s,:;-]+$/, ''); if (/[a-zäöüß]/i.test(x)) out.push(i === l.length - 1 ? x : x + ' '); }
 });
 return out;
}
// Eine Lösung aus einem einzigen Wort bekommt einen Rahmen, allein klingt es abgehackt.
const teile4 = (t, lösung) => buchstaben(lesbar(t)).split(/(?<=[.!?])\s+/).filter(x => /[a-zäöüß\d]/i.test(x)).map(satz).map((x, i) => lösung && !i && /^[A-ZÄÖÜ][a-zäöüß]+\.$/.test(x) ? 'Richtig ist: ' + x : x);
const teile = t => t.split(/(?<=[.!?])\s+/).filter(Boolean).map(form);
const datei = s => { let h = 5381, g = 52711; for (const c of s) { const x = c.codePointAt(0); h = (h * 33 ^ x) >>> 0; g = (g * 31 + x) >>> 0; } return h.toString(36) + g.toString(36); };
const api = { form, teile, teile4, worte, bausteine, datei, WORT };
if (typeof module !== 'undefined') module.exports = api; else root.Stimme = api;
})(this);
