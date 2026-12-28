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
const teile = t => t.split(/(?<=[.!?])\s+/).filter(Boolean).map(form);
const datei = s => { let h = 5381, g = 52711; for (const c of s) { const x = c.codePointAt(0); h = (h * 33 ^ x) >>> 0; g = (g * 31 + x) >>> 0; } return h.toString(36) + g.toString(36); };
const api = { form, teile, datei, WORT };
if (typeof module !== 'undefined') module.exports = api; else root.Stimme = api;
})(this);
