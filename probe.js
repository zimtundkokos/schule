// Übungsproben nach dem Vorbild des bayerischen Probeunterrichts, Realschule (r) und Gymnasium (g). Alle Texte und Aufgaben sind selbst geschrieben.
// Eine Probe entsteht aus {art, fach: 'm' | 'd', nr, seed} und ist damit jederzeit wieder genau gleich herstellbar. Jede hat 30 Punkte.
(function (root) {
'use strict';
const I = typeof module !== 'undefined' ? require('./inhalt.js') : root.Inhalt, { fmt, rng } = I;
const lines = s => s.trim().split('\n').map(x => x.split('|').map(y => y.trim()));
const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const mix = (r, a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wahl = (r, a, ...w) => { const opts = mix(r, [a, ...w].map(String)); return { t: 'pick', opts, a: opts.indexOf(String(a)), lang: 1 }; };
const zahl = (...f) => ({ t: 'num', f: f.map(x => Array.isArray(x) ? { a: String(x[0]), nach: x[1] || '', vor: x[2] || '' } : { a: String(x) }) });
// n Einträge aus einer Liste, von Probe zu Probe andere
const reihum = (l, n, nr) => Array.from({ length: n }, (_, i) => l[(nr * n + i) % l.length]);
const uhr = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
const EIN = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'], ZEHN = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
const bis999 = (n, ende) => { const h = Math.floor(n / 100), x = n % 100; return (h ? EIN[h] + 'hundert' : '') + (x === 1 ? (ende ? 'eins' : 'ein') : x < 20 ? EIN[x] : (x % 10 ? EIN[x % 10] + 'und' : '') + ZEHN[Math.floor(x / 10)]); };
const wortzahl = n => (n >= 1000 ? bis999(Math.floor(n / 1000)) + 'tausend' : '') + (n % 1000 ? bis999(n % 1000, true) : '');
const quer = n => [...String(n)].reduce((s, x) => s + +x, 0);
const balken = l => { const m = Math.max(...l.map(x => x[1])); return `<span class="diagramm">${l.map(([n, w]) => `<span><em>${n}</em><i style="width:${w * 62 / m}%"></i><b>${w}</b></span>`).join('')}</span>`; };

/* ---------- Mathematik ---------- */
const MASS = lines(`
Ein Auto wiegt ungefähr 1500 …|kg|g|t
Eine Zimmertür ist ungefähr 2 … hoch.|m|cm|km
Ein Schreibheft ist ungefähr 30 … lang.|cm|mm|m
Ein Apfel wiegt ungefähr 150 …|g|kg|t
Eine Ameise ist ungefähr 5 … lang.|mm|cm|m
Zähneputzen dauert ungefähr 3 …|min|s|h
Von München nach Nürnberg fährt man ungefähr 170 …|km|m|cm
Ein Elefant wiegt ungefähr 5 …|t|kg|g
Ein Putzeimer fasst ungefähr 10 …|l|ml|g
Ein Fußballspiel dauert ohne Pause 90 …|min|s|h
Ein Fingernagel ist ungefähr 1 … breit.|cm|m|km
Einmal laut klatschen dauert ungefähr 1 …|s|min|h
Eine Tafel Schokolade wiegt 100 …|g|kg|t
Ein Bleistift ist ungefähr 18 … lang.|cm|mm|m
Eine Nacht dauert ungefähr 10 …|h|min|s
Ein kleiner Löffel fasst ungefähr 5 …|ml|l|kg
Ein erwachsener Mann wiegt ungefähr 80 …|kg|g|t
Ein Klassenzimmer ist ungefähr 9 … lang.|m|cm|km
Eine Münze ist ungefähr 2 … dick.|mm|cm|m
Eine Badewanne fasst ungefähr 150 …|l|ml|g
Eine große Pause dauert ungefähr 20 …|min|h|s
Ein voller Lastwagen wiegt ungefähr 30 …|t|kg|g
Ein Marathon ist ungefähr 42 … lang.|km|m|cm
Ein Brief wiegt ungefähr 20 …|g|kg|t`);
const SPORT = [['Fußball', 'Schwimmen', 'Turnen', 'Tanzen'], ['Hund', 'Katze', 'Hase', 'Vogel'], ['Apfel', 'Birne', 'Kirsche', 'Pflaume'], ['Bus', 'Fahrrad', 'Auto', 'zu Fuß']];
const mathe = {
 r(r, nr) {
  const o = [], add = (b, p, x) => o.push({ b, p, ...x });
  { const a = ri(r, 61000, 94000), b = ri(r, 12000, 38000), c = ri(r, 3100, 9800); add('Rechnen', 2, { ...zahl(a - b + c), q: 'Rechne schriftlich auf deinem Blatt und trage das Ergebnis ein.', big: `${fmt(a)} − ${fmt(b)} + ${fmt(c)} =`, hint: 'Rechne von links nach rechts: erst minus, dann plus.', loes: `${fmt(a)} − ${fmt(b)} = ${fmt(a - b)}, dann + ${fmt(c)} = ${fmt(a - b + c)}` }); }
  { const d = ri(r, 4, 9), q = ri(r, 2300, 9700); add('Rechnen', 1, { ...zahl(q), q: 'Rechne schriftlich auf deinem Blatt.', big: `${fmt(q * d)} : ${d} =`, hint: `Wie oft passt die ${d} in die ersten Ziffern?`, loes: `Probe: ${fmt(q)} · ${d} = ${fmt(q * d)}` }); }
  { const a = ri(r, 1204, 6890), b = ri(r, 23, 87); add('Rechnen', 2, { ...zahl(a * b), q: 'Rechne schriftlich auf deinem Blatt.', big: `${fmt(a)} · ${b} =`, hint: `Rechne erst mal ${Math.floor(b / 10) * 10}, dann mal ${b % 10} und zähle zusammen.`, loes: `${fmt(a)} · ${b} = ${fmt(a * b)}` }); }
  { const a = ri(r, 400000, 900000), b = ri(r, 105000, 390000); add('Rechnen', 1, { ...zahl(a - b), q: 'Rechne schriftlich auf deinem Blatt.', big: `${fmt(a)} − ${fmt(b)} =`, hint: 'Schreibe Einer unter Einer und denk an die Überträge.', loes: `${fmt(a)} − ${fmt(b)} = ${fmt(a - b)}` }); }
  for (const [s, a, b, c] of reihum(MASS, 3, nr)) add('Größen', 1, { ...wahl(r, a, b, c), lang: 0, q: 'Welche Einheit passt in die Lücke?', big: s, hint: 'Stell dir das Ding oder die Zeit genau vor.', loes: s.replace('…', a) });
  { const m = ri(r, 2, 7), c = ri(r, 12, 88), d = ri(r, 105, 190); add('Größen', 1, { ...zahl([m * 100 + c - d, 'cm']), q: 'Rechne aus. Achte auf die Einheiten.', big: `${m} m ${c} cm − ${d} cm =`, hint: '1 m hat 100 cm.', loes: `${m * 100 + c} cm − ${d} cm = ${m * 100 + c - d} cm` }); }
  { const k = ri(r, 2, 6), g = ri(r, 3, 8) * 50, h = ri(r, 13, 19) * 50, s = k * 1000 + g + h; add('Größen', 1, { ...zahl([Math.floor(s / 1000), 'kg'], [s % 1000, 'g']), q: 'Rechne aus. Achte auf die Einheiten.', big: `${k} kg ${g} g + ${h} g =`, hint: '1 kg hat 1000 g.', loes: `${fmt(s)} g = ${Math.floor(s / 1000)} kg ${s % 1000} g` }); }
  { const a = ri(r, 3, 6), d = ri(r, 2, 4), f = n => a + d * (n - 1); add('Muster und Geometrie', 2, { g: [1, 1], ...zahl([f(5), '', 'Figur 5: '], [f(10), '', 'Figur 10: ']), q: `Aus Streichhölzern werden Figuren gelegt. Figur 1 hat ${f(1)} Hölzer, Figur 2 hat ${f(2)}, Figur 3 hat ${f(3)}. So geht es immer weiter. Wie viele Hölzer haben diese Figuren?`, hint: `Von Figur zu Figur kommen immer ${d} Hölzer dazu.`, loes: `Figur 5: ${f(5)}, Figur 10: ${f(1)} + 9 · ${d} = ${f(10)}` }); }
  { const e = ri(r, 2, 3), n = ri(r, 4, 6), p = e * n - ri(r, 2, 3), k = ri(r, 2, 4), x = ri(r, 1, n - 2); add('Sachaufgaben', 2, { ...zahl([k * p + x * e, '€']), q: `Ein Muffin kostet ${e} €. Eine Packung mit ${n} Muffins kostet ${p} €. Frau Wolf braucht genau ${k * n + x} Muffins und möchte so wenig wie möglich bezahlen. Wie viel bezahlt sie?`, hint: `Wie viele volle Packungen mit ${n} Muffins passen in ${k * n + x}?`, loes: `${k} Packungen: ${k} · ${p} € = ${k * p} €. Einzeln: ${x} · ${e} € = ${x * e} €. Zusammen ${k * p + x * e} €` }); }
  { const [f, m] = [[3, 4], [3, 5], [4, 3], [2, 6], [2, 7]][nr % 5], M = f * 3 * m, v = ri(r, 2, 6); add('Sachaufgaben', 3, { g: [1, 1, 1], ...zahl([m, '', 'Nele: '], [2 * m, '', 'Bruder: '], [M + v, '', 'Vater: ']), q: `Neles Bruder ist doppelt so alt wie Nele. Die Mutter ist ${M} Jahre alt. Sie ist ${['', '', 'zweimal', 'dreimal', 'viermal'][f]} so alt wie Nele und ihr Bruder zusammen. Der Vater ist ${v} Jahre älter als die Mutter. Wie alt sind die drei?`, hint: `Nele und ihr Bruder sind zusammen ${M} : ${f} Jahre alt.`, loes: `Zusammen ${M / f} Jahre. Nele ${m}, Bruder ${2 * m}, Vater ${M + v}` }); }
  { const x = ri(r, 12, 45), a = ri(r, 18, 55), b = ri(r, 11, 30), e = (x + a) * 2 - b; add('Rechnen', 2, { ...zahl(x), q: `Ich denke mir eine Zahl. Zuerst zähle ich ${a} dazu. Das Ergebnis verdopple ich. Dann ziehe ich ${b} ab und erhalte ${e}. Wie heißt meine Zahl?`, hint: 'Rechne rückwärts und mach dabei jeden Schritt umgekehrt.', loes: `${e} + ${b} = ${e + b}, die Hälfte ist ${x + a}, minus ${a} = ${x}` }); }
  { const ab = ri(r, 96, 108) * 5, h = ri(r, 7, 11) * 5, z = ri(r, 7, 11) * 5, d = ri(r, 44, 68) * 5, an = ab + h + d + z; add('Sachaufgaben', 3, { ...zahl([Math.floor(d / 60), 'h'], [d % 60, 'min']), q: `Familie Berger fährt um ${uhr(ab)} Uhr zum Badesee. Die Hinfahrt dauert ${h} Minuten, die Rückfahrt ${z} Minuten. Um ${uhr(an)} Uhr ist die Familie wieder zu Hause. Wie lange war sie am See?`, hint: 'Rechne zuerst aus, wann die Familie am See ankam und wann sie dort losfuhr.', loes: `Am See von ${uhr(ab + h)} Uhr bis ${uhr(ab + h + d)} Uhr. Das sind ${Math.floor(d / 60)} h ${d % 60} min` }); }
  { const a = ri(r, 12, 38), b = ri(r, 6, a - 3); add('Muster und Geometrie', 1, { ...zahl([2 * (a + b), 'm']), q: `Ein rechteckiger Garten ist ${a} m lang und ${b} m breit. Wie lang ist der Zaun einmal rundherum?`, hint: 'Ein Rechteck hat zwei lange und zwei kurze Seiten.', loes: `2 · ${a} m + 2 · ${b} m = ${2 * (a + b)} m` }); }
  { const a = ri(r, 3, 6), b = ri(r, 2, 4), c = ri(r, 2, 4); add('Muster und Geometrie', 1, { ...zahl([a * b * c, 'Würfel']), q: `Aus kleinen Würfeln wird ein Quader gebaut. Er ist ${a} Würfel lang, ${b} Würfel breit und ${c} Würfel hoch. Wie viele kleine Würfel braucht man?`, hint: 'Wie viele Würfel liegen in einer Schicht?', loes: `Eine Schicht: ${a} · ${b} = ${a * b}. Mal ${c} Schichten = ${a * b * c}` }); }
  { const s = ri(r, 2, 5), n = ri(r, 5, 7), v = ri(r, 9, 15); add('Muster und Geometrie', 2, { g: [1, 1], ...zahl([s * 2 ** n, 'Pflanzen'], [v - 1, 'Tagen', 'Halb voll nach ']), q: `Auf einem Teich schwimmen ${s} Wasserlinsen. Jeden Tag verdoppelt sich ihre Zahl. Wie viele sind es nach ${n} Tagen? Ein anderer Teich ist nach ${v} Tagen ganz zugewachsen. Nach wie vielen Tagen war er halb voll?`, hint: 'Schreib dir die Zahl für jeden Tag auf. Am Tag vor ganz voll war es genau die Hälfte.', loes: `Nach ${n} Tagen ${s * 2 ** n}. Halb voll nach ${v - 1} Tagen, denn dann verdoppelt es sich noch einmal` }); }
  { const N = SPORT[nr % 4], w = mix(r, [ri(r, 5, 8), ri(r, 10, 13), ri(r, 15, 18), ri(r, 20, 24)]), l = N.map((n, i) => [n, w[i]]), g = w.reduce((a, b) => a + b, 0), so = [...l].sort((a, b) => b[1] - a[1]), story = balken(l), titel = 'Umfrage in den 4. Klassen: Jedes Kind hat genau eine Stimme.';
   add('Daten', 1, { ...zahl([g, 'Kinder']), titel, story, q: 'Wie viele Kinder haben mitgemacht?', hint: 'Zähle alle Stimmen zusammen.', loes: `${w.join(' + ')} = ${g}` });
   add('Daten', 1, { ...zahl([so[0][1] - so[3][1], 'Stimmen']), titel, story, q: `Wie viele Stimmen hat „${so[0][0]}“ mehr als „${so[3][0]}“?`, hint: 'Lies beide Werte ab und bilde den Unterschied.', loes: `${so[0][1]} − ${so[3][1]} = ${so[0][1] - so[3][1]}` });
   add('Daten', 1, { ...wahl(r, 'Ob mehr Mädchen als Jungen mitgemacht haben', `Welche Antwort die wenigsten Stimmen hat`, `Ob „${so[1][0]}“ mehr Stimmen als „${so[2][0]}“ hat`), titel, story, q: 'Was kann man aus dem Diagramm nicht ablesen?', hint: 'Suche, worüber im Diagramm gar nichts steht.', loes: 'Über Mädchen und Jungen steht im Diagramm nichts' }); }
  return o;
 },
 g(r, nr) {
  const o = [], add = (b, p, x) => o.push({ b, p, ...x });
  { const a = ri(r, 310000, 520000), b = ri(r, 104000, 290000), c = ri(r, 206000, 390000); add('Rechnen', 2, { ...zahl(a + b - c), q: 'Rechne schriftlich auf deinem Blatt.', big: `${fmt(a)} + ${fmt(b)} − ${fmt(c)} =`, hint: 'Erst zusammenzählen, dann abziehen.', loes: `${fmt(a)} + ${fmt(b)} = ${fmt(a + b)}, dann − ${fmt(c)} = ${fmt(a + b - c)}` }); }
  { const a = ri(r, 4006, 9870), b = ri(r, 46, 98); add('Rechnen', 2, { ...zahl(a * b), q: 'Rechne schriftlich auf deinem Blatt.', big: `${fmt(a)} · ${b} =`, hint: 'Rechne mit Zehnern und Einern getrennt und zähle zusammen.', loes: `${fmt(a)} · ${b} = ${fmt(a * b)}` }); }
  { const b = ri(r, 6, 9), c = ri(r, 7204, 9890), a = b * c - ri(r, 2100, 9800); add('Rechnen', 3, { ...zahl(b * c - a + 1), q: 'Welche ist die kleinste ganze Zahl, die man für ▢ einsetzen darf?', big: `${fmt(a)} + ▢ > ${b} · ${fmt(c)}`, hint: 'Rechne zuerst die rechte Seite aus. Das Zeichen heißt „größer als“, nicht „gleich“.', loes: `${b} · ${fmt(c)} = ${fmt(b * c)}. ${fmt(b * c)} − ${fmt(a)} = ${fmt(b * c - a)}. Größer wird es erst mit ${fmt(b * c - a + 1)}` }); }
  { const a = ri(r, 24, 68), b = ri(r, 305, 890), c = ri(r, 11000, 29000), e = a * b + c; add('Rechnen', 3, { ...zahl(100000 - e), q: `Multipliziere ${a} mit ${b} und addiere zum Ergebnis ${fmt(c)}. Wie viel fehlt dann noch bis 100\u202f000?`, hint: 'Geh Satz für Satz vor und schreib jedes Zwischenergebnis auf.', loes: `${a} · ${b} = ${fmt(a * b)}, + ${fmt(c)} = ${fmt(e)}, bis 100\u202f000 fehlen ${fmt(100000 - e)}` }); }
  { const h = ri(r, 3, 8), m = ri(r, 12, 55); add('Größen', 1, { ...zahl([h * 60 + m, 'min']), q: 'Rechne um.', big: `${h} h ${m} min =`, hint: 'Eine Stunde hat 60 Minuten.', loes: `${h} · 60 + ${m} = ${h * 60 + m} min` }); }
  { const a = ri(r, 12, 30), b = ri(r, 4, 9), x = ri(r, 5, 40), y = ri(r, 45, 95), d = (a * 100 + x) - (b * 100 + y); add('Größen', 1, { ...zahl([Math.floor(d / 100), 'm'], [d % 100, 'cm']), q: 'Rechne aus.', big: `${a} m ${x} cm − ${b} m ${y} cm =`, hint: 'Wandle zuerst alles in Zentimeter um.', loes: `${fmt(a * 100 + x)} cm − ${b * 100 + y} cm = ${Math.floor(d / 100)} m ${d % 100} cm` }); }
  { const k = ri(r, 3, 8), g = ri(r, 1, 9) * 25, a = ri(r, 15, 35) * 50, b = ri(r, 5, 17) * 25, s = k * 1000 + g - a + b; add('Größen', 1, { ...zahl([s, 'g']), q: 'Rechne in Gramm aus.', big: `${k} kg ${g} g − ${fmt(a)} g + ${b} g =`, hint: 'Ein Kilogramm hat 1000 Gramm.', loes: `${fmt(k * 1000 + g)} g − ${fmt(a)} g + ${b} g = ${fmt(s)} g` }); }
  { const f = ri(r, 4, 8), x = ri(r, 1200, 4800), b = ri(r, 1400, 4700), e = f * x - b; add('Rechnen', 2, { ...zahl(x), q: `Nimmt man eine Zahl mal ${f} und subtrahiert dann ${fmt(b)}, so erhält man ${fmt(e)}. Wie heißt die Zahl?`, hint: 'Rechne rückwärts mit den Umkehraufgaben.', loes: `${fmt(e)} + ${fmt(b)} = ${fmt(e + b)}, geteilt durch ${f} = ${fmt(x)}` }); }
  { const n = ri(r, 203, 908) * 1000 + ri(r, 4, 98); add('Rechnen', 1, { ...zahl(n), q: 'Schreibe die Zahl mit Ziffern.', big: wortzahl(n), hint: 'Alles vor „tausend“ sind die Tausender. Leere Stellen bekommen eine 0.', loes: `Die Zahl heißt ${fmt(n)}` }); }
  { const q = ri(r, 11, 21), g = nr % 2 ? 4000 : 6000; let n = g - 1; while (quer(n) !== q) n--; add('Muster und Geometrie', 1, { ...zahl(n), q: `Die Quersumme ist die Summe aller Ziffern. Beispiel: 352 hat die Quersumme 10. Welche ist die größte Zahl unter ${fmt(g)} mit der Quersumme ${q}?`, hint: 'Mach die vorderen Ziffern so groß wie möglich.', loes: `${[...String(n)].join(' + ')} = ${q}, also ${fmt(n)}` }); }
  { const a = ri(r, 31, 68), b = ri(r, 17, 29), u = 2 * (a + b), n = Math.ceil(u / 25), p = ri(r, 18, 34); add('Sachaufgaben', 4, { g: [1, 1, 2], ...zahl([u, 'm', 'Umfang: '], [n, 'Rollen', 'Zaun: '], [n * p, '€', 'Kosten: ']), q: `Ein rechteckiges Erdbeerfeld ist ${a} m lang und ${b} m breit. Es bekommt rundherum einen Zaun. Zaun gibt es nur in ganzen Rollen zu 25 m, jede kostet ${p} €. Wie lang wird der Zaun, wie viele Rollen braucht man und was kosten sie?`, hint: 'Rechne zuerst einmal rundherum. Von einer angefangenen Rolle bleibt etwas übrig.', loes: `Umfang 2 · (${a} + ${b}) = ${u} m. ${u} : 25 geht nicht auf oder ergibt genau ${n}, also ${n} Rollen. ${n} · ${p} € = ${n * p} €` });
   o.at(-1).loes = `Umfang 2 · (${a} + ${b}) = ${u} m. Dafür braucht man ${n} Rollen, denn ${n - 1} · 25 m = ${(n - 1) * 25} m reichen nicht. ${n} · ${p} € = ${n * p} €`; }
  { const t = ri(r, 9, 19) * 50, e = ri(r, 3, 8) * 50, f = 2 + nr % 2, s = t * (f + 1) + 2 * e; add('Sachaufgaben', 4, { g: [2, 2], ...zahl([t, 'g', 'Tim: '], [f * t, 'g', 'Lena: ']), q: `Tim und Lena haben Erdbeeren gepflückt. Ihre beiden vollen Schüsseln wiegen zusammen ${Math.floor(s / 1000)} kg ${s % 1000} g. Jede leere Schüssel wiegt ${e} g. Lena hat ${f === 2 ? 'doppelt' : 'dreimal'} so viel Gramm gepflückt wie Tim. Wie viel Gramm Erdbeeren hat jeder?`, hint: 'Zieh zuerst beide leeren Schüsseln ab. Teile dann die Erdbeeren in gleich große Teile.', loes: `${fmt(s)} g − 2 · ${e} g = ${fmt(s - 2 * e)} g. Das sind ${f + 1} gleiche Teile. Tim ${fmt(t)} g, Lena ${fmt(f * t)} g` }); }
  { const v = ri(r, 11, 24), n = ri(r, 5, 11), h = ri(r, 4, 14), ab = ri(r, 430, 700), an = ab + 10 * n + h; add('Sachaufgaben', 3, { ...zahl([Math.floor(an / 60), ':'], [String(an % 60).padStart(2, '0'), 'Uhr']), q: `Ein Zug fährt in 10 Minuten ${v} km weit. Er startet um ${uhr(ab)} Uhr und fährt eine Strecke von ${v * n} km. Unterwegs hält er einmal ${h} Minuten. Wann kommt er an?`, hint: `Wie oft passen ${v} km in ${v * n} km?`, loes: `${v * n} : ${v} = ${n}, also ${n * 10} Minuten Fahrt und ${h} Minuten Halt. Ankunft um ${uhr(an)} Uhr` }); }
  { const a = ri(r, 6, 8), f = n => n * (n + 1) / 2, g = f(a) + ri(r, 2, a - 1) ; add('Muster und Geometrie', 2, { g: [1, 1], ...zahl([f(a), '', `Dreieck ${a}: `], [g - f(a), '', 'Übrig: ']), q: `Aus Perlen werden Dreiecke gelegt. Dreieck 1 hat 1 Perle, Dreieck 2 hat 3 Perlen, Dreieck 3 hat 6 und Dreieck 4 hat 10. Wie viele Perlen hat Dreieck ${a}? Du hast ${g} Perlen und legst damit das größte Dreieck, das möglich ist. Wie viele Perlen bleiben übrig?`, hint: 'Von Dreieck zu Dreieck kommt immer eine Perle mehr dazu als beim letzten Mal.', loes: `Dreieck ${a} hat ${f(a)} Perlen. Das nächste bräuchte ${f(a + 1)}. Es bleiben ${g - f(a)} übrig` }); }
  return o;
 }
};

/* ---------- Deutsch ---------- */
// # Titel, dann Absätze. Fragen: ? Frage | richtig | falsch | falsch | falsch | Absatz   ! Aussage | richtig, falsch oder nicht | Absatz   = Frage | erlaubte Antworten mit ; | Absatz
const texte = s => s.trim().split(/\n(?=# )/).map(t => {
 const z = t.split('\n').filter(Boolean), abs = z.filter(x => !/^[#?!=] /.test(x));
 return { titel: z[0].slice(2), story: abs.map((x, i) => `<span class="absatz"><small>${i + 1}</small>${x}</span>`).join(''), f: z.filter(x => /^[?!=] /.test(x)).map(x => [x[0], ...x.slice(2).split('|').map(y => y.trim())]) };
});
const TEXTE = {
r: texte(`
# Der Schlüssel im Schnee
Es war schon fast dunkel, als Paula vom Schlittenfahren nach Hause kam. Vor der Haustür griff sie in ihre Jackentasche. Der Schlüssel war weg! Paula erschrak. Ihre Eltern waren noch in der Arbeit und ihr Bruder Emil übte bei einem Freund Gitarre.
Zuerst wollte Paula weinen. Dann atmete sie tief durch und überlegte. Am Hügel hatte sie den Schlüssel noch gehabt, denn da hatte sie nach einem Taschentuch gesucht und ihn in der Hand gehalten. Also musste er irgendwo auf dem Heimweg liegen. Aber wie sollte sie ihn im Schnee finden?
Da kam Herr Yilmaz, der Nachbar, mit seinem Hund Bruno um die Ecke. Paula erzählte ihm alles. „Wir gehen den Weg gemeinsam zurück“, schlug er vor und holte eine Taschenlampe. Sie leuchteten auf jeden Fußabdruck. Bei der alten Linde blieb Bruno plötzlich stehen, scharrte im Schnee und wedelte mit dem Schwanz. Im Licht der Lampe blitzte etwas auf.
„Bruno, du bist der beste Spürhund der Welt!“, rief Paula und umarmte ihn. Am nächsten Tag nähte sie mit ihrem Vater ein festes Band in die Jackentasche. Daran hängt seitdem der Schlüssel. Und Bruno bekam eine besonders große Wurst.
? Warum kann Paula nicht ins Haus? | Sie hat den Schlüssel verloren. | Das Schloss ist zugefroren. | Emil öffnet ihr nicht. | Sie hat den Schlüssel im Haus vergessen. | 1
? Woher weiß Paula, dass der Schlüssel auf dem Heimweg liegen muss? | Am Hügel hatte sie ihn noch in der Hand. | Sie hat ihn fallen hören. | Herr Yilmaz hat ihn dort gesehen. | Ihr Bruder hat es ihr gesagt. | 2
! Emil ist zu Hause und übt Gitarre. | falsch | 1
! Herr Yilmaz hilft Paula beim Suchen. | richtig | 3
! Bruno ist drei Jahre alt. | nicht | 3
? Was bedeutet „Sie atmete tief durch“ hier? | Sie beruhigte sich. | Sie war sehr müde. | Sie hatte Schnupfen. | Sie rannte schnell. | 2
= Bei welchem Baum lag der Schlüssel? Schreibe den Namen des Baumes auf. | Linde; alte Linde; alten Linde; der alten Linde; bei der alten Linde; die alte Linde; der Linde; bei der Linde; die Linde; an der alten Linde | 3
= Was näht Paula mit ihrem Vater in die Jackentasche? Schreibe es auf. | Band; ein Band; ein festes Band; festes Band; das Band | 4
# Das Eichhörnchen im Winter
Im Herbst haben Eichhörnchen viel zu tun. Sie sammeln Nüsse, Eicheln und Bucheckern und vergraben sie einzeln oder in kleinen Gruppen im Boden. Auch Astlöcher benutzen sie als Vorratskammer. Dabei drücken sie die Erde mit den Pfoten und der Schnauze wieder fest.
Eichhörnchen halten keinen Winterschlaf wie der Igel. Sie halten Winterruhe. Das bedeutet, dass sie an kalten Tagen lange in ihrem Nest schlafen, aber immer wieder aufwachen und fressen müssen. Ihr kugelrundes Nest heißt Kobel. Es liegt hoch oben im Baum und ist innen mit Moos, Gras und Federn weich gepolstert.
Ihre Vorräte finden die Tiere vor allem mit ihrer feinen Nase wieder, sogar unter dem Schnee. Trotzdem bleiben manche Nüsse und Samen in der Erde liegen. Im Frühling können daraus kleine Bäume wachsen. So hilft das Eichhörnchen dem Wald, ohne es zu wissen.
Liegt sehr hoher Schnee oder ist der Boden hart gefroren, wird die Suche schwierig. Dann freuen sich die Tiere, wenn Menschen ihnen helfen. Geeignet sind Haselnüsse und Walnüsse. Gesalzene Nüsse darf man auf keinen Fall füttern, denn sie machen die Tiere krank.
? Wo verstecken Eichhörnchen ihre Vorräte? | im Boden und in Astlöchern | nur im Kobel | unter Steinen im Bach | in Vogelhäusern | 1
? Worin unterscheidet sich das Eichhörnchen vom Igel? | Es wacht im Winter immer wieder auf und frisst. | Es schläft den ganzen Winter durch. | Es sammelt keine Vorräte. | Es zieht im Winter in den Süden. | 2
! Eichhörnchen finden ihre Vorräte vor allem mit der Nase. | richtig | 3
! Eichhörnchen dürfen auch gesalzene Nüsse fressen. | falsch | 4
! Ein Eichhörnchen vergräbt jeden Herbst genau hundert Nüsse. | nicht | 1
? Warum hilft das Eichhörnchen dem Wald? | Aus vergessenen Samen wachsen neue Bäume. | Es vertreibt schädliche Tiere. | Es lockert mit den Pfoten die Erde. | Es bringt Moos und Federn auf den Boden. | 3
= Wie heißt das Nest des Eichhörnchens? Schreibe das Wort auf. | Kobel; der Kobel; ein Kobel | 2
= Womit ist das Nest gepolstert? Im Text stehen drei Dinge. Schreibe eines davon auf. | Moos; Gras; Federn; mit Moos; mit Gras; mit Federn; Moos, Gras und Federn; mit Moos, Gras und Federn; Moos, Gras, Federn; Moos Gras Federn | 2
# Ein Stand auf dem Flohmarkt
Jonas wünschte sich schon lange ein Skateboard. Sein Taschengeld reichte dafür nicht. „Verkauf doch Sachen, die du nicht mehr brauchst“, schlug seine Schwester Mira vor. Am Samstag war nämlich Flohmarkt auf dem Schulhof.
Zwei Nachmittage lang räumte Jonas sein Zimmer auf. In drei Kisten packte er Bücher, Puzzles und seine alte Holzeisenbahn. Als er die Lokomotive in der Hand hielt, zögerte er. Mit ihr hatte er früher jeden Tag gespielt. Schließlich legte er sie doch in die Kiste.
Am Samstagvormittag lief das Geschäft gut. Mittags waren zwei Kisten leer. Da blieb ein kleiner Junge vor dem Stand stehen und schaute mit großen Augen auf die Eisenbahn. „Was kostet die?“, flüsterte er. „Zwölf Euro“, sagte Jonas. Der Junge zählte seine Münzen. Es waren nur sieben.
Jonas dachte an das Skateboard. Dann sah er, wie vorsichtig der Junge die Lokomotive streichelte. „Sieben Euro sind genau richtig“, sagte er. Der Junge strahlte und trug die Kiste davon, als wäre sie aus Glas.
Am Abend fehlten Jonas noch fünf Euro. „Ärgerst du dich?“, fragte Mira. Jonas schüttelte den Kopf. „Nein. Die Eisenbahn hat jetzt ein gutes Zuhause.“
? Warum möchte Jonas Sachen verkaufen? | Er spart auf ein Skateboard. | Sein Zimmer ist zu klein. | Er zieht in ein anderes Haus. | Seine Schwester braucht Geld. | 1
? Warum zögert Jonas bei der Lokomotive? | Er hat schöne Erinnerungen an sie. | Sie ist kaputt. | Sie gehört seiner Schwester. | Er weiß nicht, was sie kostet. | 2
! Der Flohmarkt findet auf dem Schulhof statt. | richtig | 1
! Der kleine Junge hat genug Geld für zwölf Euro. | falsch | 3
! Der kleine Junge heißt Tobi. | nicht | 3
? Der Junge trug die Kiste, „als wäre sie aus Glas“. Was bedeutet das? | Er trug sie sehr vorsichtig. | Man konnte in die Kiste hineinsehen. | Die Kiste war zerbrochen. | Die Kiste war sehr schwer. | 4
= Wie viel Euro bezahlt der Junge für die Eisenbahn? | 7; sieben; 7 Euro; sieben Euro; 7 €; 7€ | 4
= Wie heißt die Schwester von Jonas? | Mira | 1
# Wie Honig entsteht
An einem warmen Frühlingstag fliegt eine Honigbiene von Blüte zu Blüte. Mit ihrem langen Rüssel saugt sie süßen Nektar auf. Sie sammelt ihn in ihrer Honigblase. Nebenbei bleibt Blütenstaub an ihrem Körper hängen, den sie zur nächsten Blüte trägt. So werden die Blüten bestäubt, und später können Früchte wachsen.
Zurück im Bienenstock gibt die Sammlerin den Nektar an andere Bienen weiter. Diese reichen ihn von Biene zu Biene. Dabei verändert er sich und wird immer dickflüssiger. Danach füllen die Bienen ihn in kleine sechseckige Zellen aus Wachs, die Waben.
Noch enthält der Nektar zu viel Wasser. Deshalb schlagen viele Bienen gleichzeitig mit den Flügeln. Der Luftzug trocknet den Nektar, bis reifer Honig daraus geworden ist. Nun verschließen die Bienen die Zellen mit einem Deckel aus Wachs. Der Honig ist ihr Futter für den Winter.
Im Sommer nimmt der Imker einen Teil der Waben heraus. Er entfernt die Deckel und stellt die Waben in eine Schleuder. Sie dreht sich so schnell, dass der Honig herausfließt. Damit die Bienen im Winter nicht hungern, gibt ihnen der Imker als Ersatz Zuckerwasser.
? Womit saugt die Biene den Nektar auf? | mit dem Rüssel | mit den Flügeln | mit den Beinen | mit den Fühlern | 1
? Warum schlagen die Bienen im Stock mit den Flügeln? | Sie trocknen damit den Nektar. | Sie wollen den Imker vertreiben. | Sie üben das Fliegen. | Sie rufen die Sammlerinnen zurück. | 3
! Die Zellen der Waben haben sechs Ecken. | richtig | 2
! Der Imker nimmt den Bienen den Honig weg und gibt ihnen nichts dafür. | falsch | 4
! Eine Biene lebt im Sommer ungefähr sechs Wochen. | nicht | 1
? Was passiert zuletzt? | Der Honig fließt in der Schleuder aus den Waben. | Die Bienen reichen den Nektar weiter. | Die Bienen verschließen die Zellen. | Die Biene sammelt Nektar. | 4
= Wie heißt der Mensch, der sich um Bienen kümmert? Schreibe das Wort aus dem Text auf. | Imker; der Imker; ein Imker | 4
= Woraus sind die Deckel der Zellen? Schreibe das Wort auf. | Wachs; aus Wachs; Bienenwachs; aus Bienenwachs | 3
# Nachts im Wald
„Alle Taschenlampen aus!“, sagte Frau Seidl leise. Sofort wurde es stockdunkel. Die Klasse 4b stand mitten im Wald, nicht weit vom Schullandheim. Malik hielt sich am Ärmel seiner Freundin Hanna fest. Zugeben wollte er es nicht, aber ihm war mulmig.
„Bleibt einfach still stehen und wartet ab“, flüsterte die Lehrerin. Nach einer Weile geschah etwas Seltsames. Malik konnte die Baumstämme erkennen, dann den Weg und schließlich sogar Hannas Gesicht. Seine Augen hatten sich an die Dunkelheit gewöhnt.
Plötzlich raschelte es laut im Gebüsch. „Ein Wildschwein!“, quietschte jemand. Hanna kicherte nervös. Malik nahm seinen ganzen Mut zusammen und machte zwei Schritte nach vorn. Unter einem Strauch schnaufte etwas Kleines, Rundes. „Es ist nur ein Igel!“, rief er erleichtert.
„So ein kleines Tier und so viel Lärm“, wunderte sich Hanna. Frau Seidl erklärte, dass im Dunkeln alles lauter wirkt, weil man besser zuhört, wenn man wenig sieht.
Auf dem Rückweg ging Malik ganz vorne. Seine Taschenlampe hatte er noch in der Hand. Eingeschaltet war sie nicht.
? Wo ist die Klasse gerade? | im Wald beim Schullandheim | auf dem Schulhof | in einem Zelt | im Tierpark | 1
? Warum kann Malik nach einer Weile besser sehen? | Seine Augen haben sich an die Dunkelheit gewöhnt. | Der Mond geht auf. | Hanna schaltet ihre Lampe ein. | Es wird schon Morgen. | 2
! Im Gebüsch ist ein Wildschwein. | falsch | 3
! Malik hat am Anfang ein wenig Angst. | richtig | 1
! Die Klasse bleibt fünf Tage im Schullandheim. | nicht | 1
? Was zeigt der Schluss der Geschichte? | Malik ist mutiger geworden. | Maliks Lampe ist kaputt. | Malik will schnell nach Hause. | Malik hat sich verlaufen. | 5
= Welches Tier raschelt im Gebüsch? | Igel; ein Igel; der Igel | 3
= Welches Wort in Absatz 1 bedeutet, dass Malik sich nicht wohlfühlt? Schreibe es ab. | mulmig | 1
# Das verschwundene Gurkenglas
Am Freitag war in der Klasse 4b große Aufregung. Das Glas mit den selbst eingelegten Gurken war weg! Die Kinder hatten es für das Schulfest vorbereitet und am Donnerstag auf das Fensterbrett gestellt.
„Bestimmt hat es jemand aufgegessen“, meinte Anton. Leyla schüttelte den Kopf. „Dann wäre doch das leere Glas noch da.“ Sie untersuchte das Fensterbrett. Dort war ein nasser Ring zu sehen, und daneben lag ein Büschel graue Fransen. „Das kommt von einem Wischmopp“, stellte sie fest. „Wir müssen Frau Kraus fragen.“
Frau Kraus, die Hausmeisterin, saß in ihrer Werkstatt und trank Kaffee. Als sie die Kinder sah, lachte sie. „Euer Glas? Das stand gestern in der prallen Sonne und war undicht. Beim Putzen habe ich die Pfütze entdeckt. Da habe ich es in den Kühlschrank der Schulküche gestellt. Habt ihr meinen Zettel nicht gelesen?“
Die Kinder sahen sich an. Welchen Zettel? Zurück im Klassenzimmer bückte sich Anton und zog ein Blatt Papier unter der Heizung hervor. Der Wind hatte es vom Fensterbrett geweht. Beim Schulfest waren die Gurken nach einer halben Stunde ausverkauft. Das erste Schälchen aber bekam Frau Kraus geschenkt.
? Warum glaubt Leyla nicht, dass jemand die Gurken gegessen hat? | Das leere Glas ist nicht mehr da. | Niemand mag Gurken. | Das Klassenzimmer war abgesperrt. | Anton hat das Glas gesehen. | 2
? Warum hat Frau Kraus das Glas weggestellt? | Es stand in der Sonne und war undicht. | Sie wollte die Gurken selbst essen. | Die Kinder hatten sie darum gebeten. | Sie brauchte das Glas für ihren Kaffee. | 3
! Der Zettel lag unter der Heizung. | richtig | 4
! Die Kinder haben die Gurken im Supermarkt gekauft. | falsch | 1
! Frau Kraus arbeitet seit zehn Jahren an der Schule. | nicht | 3
? Wie ist der Zettel dorthin gekommen, wo Anton ihn findet? | Der Wind hat ihn heruntergeweht. | Frau Kraus hat ihn dort versteckt. | Leyla hat ihn weggeworfen. | Er klebte am Wischmopp. | 4
= Wo steht das Gurkenglas am Ende? Schreibe das Gerät auf. | Kühlschrank; im Kühlschrank; der Kühlschrank; in dem Kühlschrank; im Kühlschrank der Schulküche; in der Schulküche im Kühlschrank; in den Kühlschrank; Kühlschrank der Schulküche | 3
= Welchen Beruf hat Frau Kraus? | Hausmeisterin; die Hausmeisterin; sie ist Hausmeisterin | 3
# Warum der Specht kein Kopfweh bekommt
Tock, tock, tock! Wer im Frühling durch den Wald geht, hört oft ein lautes Klopfen. Das ist der Buntspecht. Er hat schwarze und weiße Federn und unter dem Schwanz einen leuchtend roten Fleck.
Der Specht klopft aus verschiedenen Gründen. Er sucht unter der Rinde nach Käfern und Larven. Er meißelt eine Höhle in den Stamm, in der seine Jungen aufwachsen. Und er trommelt auf trockene Äste, um andere Spechte zu vertreiben und ein Weibchen anzulocken. Andere Vögel singen dafür ein Lied.
Beim Hämmern hält sich der Specht mit seinen Krallen an der Rinde fest. Mit den harten Schwanzfedern stützt er sich ab, fast so wie auf einem Hocker. Sein Gehirn ist sehr klein und leicht und liegt fest im Kopf. Deshalb schadet ihm das Klopfen nicht.
Sitzt ein Käfer tief im Holz, hilft dem Specht seine Zunge. Sie ist lang, klebrig und hat an der Spitze kleine Widerhaken. Verlassene Spechthöhlen bleiben übrigens nicht lange leer. Meisen, Fledermäuse und sogar Eichhörnchen ziehen gern dort ein.
? Warum trommelt der Specht auf trockene Äste? | Er will ein Weibchen anlocken. | Er will die Äste abbrechen. | Er will seine Krallen schärfen. | Er will Eichhörnchen wecken. | 2
? Wobei helfen dem Specht die harten Schwanzfedern? | Er stützt sich damit ab. | Er holt damit Käfer heraus. | Er lockt damit ein Weibchen an. | Er polstert damit die Höhle. | 3
! Der Buntspecht hat unter dem Schwanz einen roten Fleck. | richtig | 1
! Verlassene Spechthöhlen bleiben immer leer. | falsch | 4
! Ein Specht wird ungefähr zehn Jahre alt. | nicht | 1
? Was machen andere Vögel, statt zu trommeln? | Sie singen. | Sie bauen Nester. | Sie klopfen mit den Flügeln. | Sie fliegen in den Süden. | 2
= Was hat die Zunge des Spechts an der Spitze? Schreibe es auf. | Widerhaken; kleine Widerhaken; Wiederhaken; kleine Wiederhaken | 4
= Welches Tier wird in Absatz 4 als Letztes genannt, das in Spechthöhlen einzieht? | Eichhörnchen; das Eichhörnchen; ein Eichhörnchen; die Eichhörnchen | 4
# Die Rutschpartie
Seit Wochen freute sich Matteo auf den Tag im Schwimmbad. Endlich war die neue Riesenrutsche offen! Sein Freund Kaan war schon dreimal gerutscht und schwärmte in der Schule davon.
Oben auf dem Turm wurde Matteo ganz still. Der Eingang der Röhre war dunkel, und das Wasser rauschte. Hinter ihm warteten viele Kinder. „Los, rutsch schon!“, rief ein großer Junge. Matteos Knie fühlten sich an wie Pudding.
„Ich muss noch mal runter“, murmelte er und stieg die Treppe hinab. Seine Ohren glühten. Bestimmt lachten jetzt alle über ihn. Unten setzte sich Kaan neben ihn. „Weißt du was?“, sagte er leise. „Beim ersten Mal bin ich auch wieder umgekehrt. Zweimal sogar.“ Matteo staunte. „Warum hast du das nicht erzählt?“ Kaan zuckte mit den Schultern. „War mir peinlich.“
Nach einer Portion Pommes gingen die beiden zusammen hinauf. „Wir nehmen den Doppelreifen“, schlug Kaan vor. Matteo hielt sich fest, kniff die Augen zu und los ging es. Unten tauchte er prustend auf. „Noch mal!“, rief er. Diesmal war Matteo als Erster an der Treppe.
? Warum steigt Matteo die Treppe wieder hinab? | Er traut sich nicht zu rutschen. | Er hat seinen Reifen vergessen. | Die Rutsche wird geschlossen. | Er hat Hunger. | 3
? Was bedeutet „Matteos Knie fühlten sich an wie Pudding“? | Er hatte Angst und war ganz zittrig. | Er hatte sich am Knie verletzt. | Seine Knie waren nass. | Er wollte einen Nachtisch. | 2
! Kaan hat sich beim ersten Mal auch nicht getraut. | richtig | 3
! Matteo rutscht am Ende ganz allein. | falsch | 4
! Das Schwimmbad liegt neben der Schule. | nicht | 1
? Wie hilft Kaan seinem Freund? | Er erzählt ihm ehrlich von seiner eigenen Angst. | Er lacht ihn aus. | Er schiebt ihn in die Röhre. | Er schimpft mit dem großen Jungen. | 3
= Womit rutschen die beiden zusammen? Schreibe es auf. | Doppelreifen; dem Doppelreifen; mit dem Doppelreifen; mit einem Doppelreifen; der Doppelreifen; den Doppelreifen; Reifen; ein Doppelreifen; einem Doppelreifen | 4
= Was essen die beiden vor dem Rutschen? | Pommes; eine Portion Pommes; Portion Pommes; sie essen Pommes | 4
# Wie das Salz in die Suppe kommt
Fast jeden Tag streuen wir Salz auf unser Essen. Aber woher kommt es eigentlich? Vor vielen Millionen Jahren war dort, wo heute Land ist, an manchen Stellen ein Meer. Als es austrocknete, blieb das Salz zurück. Später legten sich Schichten aus Ton und Gestein darüber.
Deshalb gibt es heute Salz tief in der Erde. In einem Bergwerk brechen es die Bergleute aus dem Gestein. Ein solches Bergwerk kann man zum Beispiel in Berchtesgaden besichtigen. Dort fährt man mit einem kleinen Zug in den Berg hinein und saust über Holzrutschen in die Tiefe.
Auch aus dem Meer wird Salz gewonnen. In warmen Ländern leitet man das Wasser in flache Becken. Sonne und Wind lassen das Wasser verdunsten, und das Salz bleibt liegen. Dann wird es zusammengeschoben und gereinigt.
Früher war Salz so wertvoll, dass man es das „weiße Gold“ nannte. Es gab ja noch keine Kühlschränke. Mit Salz konnte man Fleisch und Fisch lange haltbar machen. Städte, die mit Salz handelten, wurden reich. Noch heute erinnern Ortsnamen wie Salzburg daran.
? Warum gibt es Salz tief in der Erde? | Dort war früher ein Meer, das austrocknete. | Menschen haben es dort vergraben. | Es ist vom Himmel gefallen. | Flüsse spülen es jedes Jahr hinein. | 1
? Wie gewinnt man Salz aus dem Meer? | Man lässt das Wasser in flachen Becken verdunsten. | Man fischt es mit Netzen heraus. | Man lässt das Wasser gefrieren. | Man taucht bis zum Meeresgrund. | 3
! Früher machte man Fleisch mit Salz haltbar. | richtig | 4
! Das Bergwerk in Berchtesgaden darf niemand besuchen. | falsch | 2
! Das meiste Salz der Welt kommt aus Indien. | nicht | 3
? Warum nannte man Salz das „weiße Gold“? | Es war sehr wertvoll. | Es glänzt gelb. | Man machte daraus Schmuck. | Es wurde neben Gold gefunden. | 4
= Welche österreichische Stadt mit „Salz“ im Namen steht im Text? | Salzburg; die Stadt Salzburg; in Salzburg | 4
= Womit fährt man in Berchtesgaden in den Berg hinein? | Zug; mit einem kleinen Zug; mit dem Zug; ein kleiner Zug; kleiner Zug; einem kleinen Zug; mit einem Zug; ein Zug; kleinen Zug | 2
# Der Brief ohne Absender
Als Finja am Dienstag ihre Schultasche ausräumte, fiel ein gelber Umschlag heraus. Darauf stand nur ihr Name. Neugierig riss sie ihn auf. „Du hast am Freitag etwas Tolles gemacht. Danke!“, las sie. Mehr stand nicht darin, auch keine Unterschrift.
Finja grübelte. Was war am Freitag gewesen? In Mathe hatte sie eine Aufgabe an der Tafel gelöst. Aber dafür schrieb doch niemand einen Brief. Im Sport war sie beim Staffellauf sogar gestolpert, und ihre Mannschaft hatte verloren.
Am nächsten Morgen sah sie sich in der Klasse genau um. Auf dem Tisch von Jakob lag ein Block mit gelben Umschlägen. Jakob war erst seit zwei Wochen in der Klasse und sprach nur wenig. Da fiel es Finja wieder ein: Am Freitag hatte er in der Pause allein an der Mauer gestanden. Sie hatte ihn gefragt, ob er beim Seilspringen mitmachen will. Das war doch nichts Besonderes!
Finja nahm einen Zettel und schrieb: „Heute spielen wir wieder. Bist du dabei?“ Sie schob ihn heimlich in Jakobs Federmäppchen. In der großen Pause stand Jakob nicht mehr an der Mauer. Er wartete schon am Seil und grinste.
? Wofür bedankt sich Jakob bei Finja? | Sie hat ihn mitspielen lassen. | Sie hat ihm in Mathe geholfen. | Sie hat den Staffellauf gewonnen. | Sie hat ihm Umschläge geschenkt. | 3
? Woran merkt Finja, wer den Brief geschrieben hat? | Bei Jakob liegen gelbe Umschläge. | Jakob hat unterschrieben. | Die Lehrerin verrät es ihr. | Sie erkennt die Schrift. | 3
! Finja ist beim Staffellauf gestolpert. | richtig | 2
! Jakob ist schon seit der ersten Klasse in Finjas Klasse. | falsch | 3
! Jakob hat zwei Geschwister. | nicht | 3
? Was bedeutet „Finja grübelte“? | Sie dachte lange nach. | Sie ärgerte sich sehr. | Sie grub ein Loch. | Sie fing an zu weinen. | 2
= Welche Farbe hat der Umschlag? | gelb; gelbe; gelber; er ist gelb; Gelb | 1
= Was spielen die Kinder in der Pause? | Seilspringen; Seil springen; sie spielen Seilspringen; seilspringen | 3
# Die Feuerwehr früher und heute
Wenn es heute brennt, wählt man die Nummer 112. Wenige Minuten später ist die Feuerwehr da. Das war nicht immer so einfach.
Im Mittelalter waren viele Häuser aus Holz und standen eng beieinander. Ein kleines Feuer konnte sich schnell auf eine ganze Stadt ausbreiten. Nachts ging deshalb ein Nachtwächter durch die Straßen. Entdeckte er Rauch, blies er in sein Horn. Dann mussten alle helfen. Die Menschen bildeten eine lange Kette vom Brunnen bis zum Feuer und reichten Eimer mit Wasser weiter. Viele Eimer waren aus Leder.
Später erfand man Spritzen, die von mehreren Männern mit der Hand gepumpt wurden. Pferde zogen sie zum Brandort. Heute hat ein Löschfahrzeug einen Motor, eine starke Pumpe und oft auch einen eigenen Wassertank.
Die Feuerwehr löscht aber nicht nur Brände. Sie befreit Menschen aus Autos, pumpt nach einem Unwetter Keller leer und rettet auch einmal eine Katze vom Baum. In den meisten Orten in Bayern arbeiten die Feuerwehrleute freiwillig. Sie haben einen anderen Beruf und lassen alles liegen, wenn der Alarm kommt. Wer Lust hat, kann schon als Kind oder Jugendlicher mitmachen.
? Warum konnten sich Feuer im Mittelalter schnell ausbreiten? | Die Holzhäuser standen eng beieinander. | Es gab kein Wasser. | Niemand wollte helfen. | Der Nachtwächter schlief immer. | 2
? Wozu bildeten die Menschen eine Kette? | Sie reichten Wassereimer weiter. | Sie hielten Neugierige fern. | Sie zogen die Spritze. | Sie trugen Möbel aus dem Haus. | 2
! Der Nachtwächter warnte mit einem Horn. | richtig | 2
! In den meisten Orten in Bayern ist die Feuerwehr der Hauptberuf der Feuerwehrleute. | falsch | 4
! In jedem Löschfahrzeug sitzen neun Personen. | nicht | 3
? Was macht die Feuerwehr nach einem Unwetter? | Sie pumpt Keller leer. | Sie baut neue Häuser. | Sie bläst in ein Horn. | Sie füllt die Brunnen auf. | 4
= Aus welchem Material waren viele Eimer früher? | Leder; aus Leder; das Leder | 2
= Welche Nummer wählt man, wenn es brennt? | 112; die 112; 1 1 2; eins eins zwei; die Nummer 112 | 1
`),
g: texte(`
# Der Baumeister kehrt zurück
Wer an einem Fluss einen angespitzten Baumstumpf entdeckt, hat eine heiße Spur gefunden: Hier lebt vermutlich ein Biber. Mit seinen kräftigen Schneidezähnen kann er sogar dicke Bäume fällen. Die Zähne nutzen sich dabei ab, doch sie wachsen ein Leben lang nach. An der Vorderseite sind sie orange, weil in ihrem harten Schmelz Eisen steckt.
Bäume fällt der Biber nicht aus Übermut. Er frisst die Rinde und die Knospen der Zweige, die er vom Boden aus nicht erreichen könnte. Aus den Ästen baut er Burgen und Dämme. Ein Damm staut das Wasser auf. So liegt der Eingang der Burg immer unter Wasser, und kein Fuchs kann hineingelangen.
Lange Zeit wurde der Biber gejagt. Sein dichtes Fell war begehrt, und auch sein Fleisch wurde gegessen. Im 19. Jahrhundert gab es in Bayern schließlich keinen einzigen Biber mehr. Erst ab 1966 setzten Naturschützer wieder Tiere aus. Heute ist der Biber an vielen Flüssen und Bächen in Bayern zu Hause.
Nicht alle freuen sich darüber. Manchmal überschwemmt ein Biberdamm Äcker, oder ein Bau unter dem Feldweg bricht ein. Bauern verlieren dadurch einen Teil ihrer Ernte. Andererseits entstehen in den gestauten Teichen neue Lebensräume für Frösche, Libellen und junge Fische. Berater helfen deshalb, Lösungen zu finden, mit denen Mensch und Biber leben können.
? Welche Überschrift passt am besten zu Absatz 3? | Verschwunden und wieder da | Die Burg im Wasser | Zähne wie Werkzeuge | Streit mit den Bauern | 3
? Warum liegt der Eingang der Biberburg unter Wasser? | So kommen Feinde nicht hinein. | So bleibt es in der Burg kühl. | So findet der Biber leichter Fische. | So friert der Fluss nicht zu. | 2
? Warum sind die Zähne des Bibers vorne orange? | Im Schmelz ist Eisen enthalten. | Die Rinde färbt sie. | Der Biber putzt sie nicht. | Alte Zähne werden immer orange. | 1
! Der Biber frisst Rinde und Knospen. | richtig | 2
! Biber setzen den Fröschen und Libellen zu, weil sie Teiche austrocknen. | falsch | 4
! Ein Biber kann einen Baum in einer einzigen Nacht fällen. | nicht | 1
? Was ist die Hauptaussage von Absatz 4? | Biber machen Ärger, nützen aber auch der Natur. | Biber sollten wieder gejagt werden. | Bauern mögen Biber besonders gern. | Biber bauen nur dort, wo keine Menschen leben. | 4
= Welches Wort in Absatz 3 bedeutet „von vielen gewünscht“? Schreibe es ab. | begehrt | 3
= Ab welchem Jahr wurden in Bayern wieder Biber ausgesetzt? | 1966; ab 1966; im Jahr 1966 | 3
# Vom Lumpen zum Papier
Ein Schultag ohne Papier ist kaum vorstellbar. Dabei war es in Europa lange unbekannt. Hier schrieb man früher auf Pergament, das aus Tierhäuten hergestellt wurde. Für ein einziges dickes Buch brauchte man die Häute vieler Schafe oder Ziegen. Bücher waren deshalb kostbar, und nur wenige Menschen besaßen eines.
In China kannte man das Papier schon vor rund zweitausend Jahren. Dort stellte man es aus Pflanzenfasern und alten Stoffen her. Wie das ging, wurde lange geheim gehalten. Erst nach vielen Jahrhunderten gelangte das Wissen über die arabischen Länder nach Europa.
In Deutschland nahm 1390 die erste Papiermühle ihre Arbeit auf. Sie stand vor den Toren der Stadt Nürnberg. Ein Wasserrad trieb schwere Hämmer an, die alte Lumpen zu einem Brei zerstampften. Der Papiermacher schöpfte den Brei mit einem Sieb, ließ das Wasser abtropfen und presste die Bögen. Zum Schluss hängte man sie zum Trocknen auf wie Wäsche.
Als immer mehr Menschen lesen lernten und mehr gedruckt wurde, reichten die Lumpen nicht mehr aus. Im 19. Jahrhundert fand man einen Ersatz: Holz. Heute wird viel Papier aus Altpapier gemacht. Das schont die Wälder und verbraucht weniger Wasser und Energie. Wer beide Seiten eines Blattes beschreibt, hilft also ebenfalls mit.
? Welche Überschrift passt am besten zu Absatz 1? | Schreiben auf Tierhaut | Ein gut gehütetes Geheimnis | Die Mühle am Fluss | Holz statt Stoff | 1
? Warum waren Bücher früher so kostbar? | Für Pergament brauchte man viele Tierhäute. | Es gab keine Tinte. | Sie waren mit Gold gefüllt. | Papier wurde nur in China verkauft. | 1
? In welcher Reihenfolge arbeitete der Papiermacher? | schöpfen, abtropfen lassen, pressen, trocknen | pressen, schöpfen, trocknen, abtropfen lassen | trocknen, pressen, schöpfen, abtropfen lassen | abtropfen lassen, trocknen, schöpfen, pressen | 3
! Das Wissen über das Papier kam über die arabischen Länder nach Europa. | richtig | 2
! In der Nürnberger Papiermühle stellte man Papier aus Holz her. | falsch | 3
! In der Nürnberger Papiermühle arbeiteten auch Kinder. | nicht | 3
? Warum reichten die Lumpen irgendwann nicht mehr aus? | Es wurde viel mehr gelesen und gedruckt. | Die Menschen trugen keine Kleidung aus Stoff mehr. | Die Mühlen gingen kaputt. | Lumpen wurden verboten. | 4
= Welches Wort in Absatz 4 bedeutet „behandelt vorsichtig, schützt“? Schreibe es ab. | schont | 4
= Was trieb die Hämmer in der Papiermühle an? Schreibe das Wort auf. | Wasserrad; ein Wasserrad; das Wasserrad | 3
# Ein Falter trotzt dem Frost
Wenn im März die ersten warmen Sonnenstrahlen durch die kahlen Bäume fallen, flattert oft schon ein leuchtend gelber Schmetterling vorbei. Es ist der Zitronenfalter. Die meisten Schmetterlinge überstehen den Winter als Ei, Raupe oder Puppe. Der Zitronenfalter dagegen überwintert als fertiger Falter, und zwar mitten in der Natur.
Dafür braucht er keine Höhle und keinen Dachboden. Er hängt sich an eine Efeuranke, setzt sich unter Brombeerblätter oder ins trockene Laub. Mit zusammengeklappten Flügeln sieht er selbst aus wie ein Blatt. Vögel übersehen ihn deshalb leicht.
Aber warum erfriert er nicht? Sein Körper hat einen Trick. Bevor es kalt wird, scheidet er einen Teil seiner Flüssigkeit aus. Außerdem bildet er in seinem Blut ein eigenes Frostschutzmittel. So übersteht er selbst strengen Frost und sogar Schnee auf den Flügeln.
Auch in einer anderen Sache ist er etwas Besonderes. Viele Schmetterlinge leben als Falter nur wenige Wochen. Der Zitronenfalter kann fast ein Jahr alt werden. Allerdings verschläft er einen großen Teil davon, denn auch im heißen Sommer legt er eine Ruhepause ein.
Im Frühling legen die Weibchen ihre Eier an Faulbaum und Kreuzdorn ab. Nur von den Blättern dieser Sträucher ernähren sich die grünen Raupen. Wer dem Zitronenfalter helfen möchte, pflanzt einen solchen Strauch und lässt im Herbst etwas Laub liegen.
? Worin unterscheidet sich der Zitronenfalter von den meisten anderen Schmetterlingen? | Er überwintert als fertiger Falter. | Er überwintert als Raupe. | Er fliegt im Winter in den Süden. | Er lebt nur wenige Tage. | 1
? Welche Überschrift passt am besten zu Absatz 3? | Eingebauter Frostschutz | Ein langes Leben | Futter für die Raupen | Gut versteckt | 3
? Wie schützt sich der ruhende Falter vor Vögeln? | Er sieht aus wie ein Blatt. | Er schmeckt bitter. | Er versteckt sich auf dem Dachboden. | Er fliegt blitzschnell davon. | 2
! Die Raupen fressen die Blätter ganz verschiedener Bäume. | falsch | 5
! Der Zitronenfalter macht auch im Sommer eine Pause. | richtig | 4
! Männchen und Weibchen des Zitronenfalters sind verschieden gefärbt. | nicht | 5
? Warum soll man im Herbst Laub liegen lassen? | Darin kann der Falter überwintern. | Die Raupen fressen das Laub. | Laub macht den Boden wärmer als die Luft. | Vögel finden darin ihr Futter. | 5
= Wie heißt einer der beiden Sträucher, an denen die Weibchen ihre Eier ablegen? | Faulbaum; Kreuzdorn; Faulbaum und Kreuzdorn; der Faulbaum; der Kreuzdorn | 5
= Welches Wort in Absatz 1 sagt, dass die Bäume keine Blätter haben? Schreibe es ab. | kahlen; kahl | 1
# Die Brücke
Seit dem Sommer hatten Tilda und Ravi kein Wort mehr miteinander gewechselt. Damals war Ravis Floß untergegangen, und er war überzeugt, dass Tilda den Knoten schlecht gebunden hatte. „Du bist schuld!“, hatte er gerufen. Seitdem wohnten sie zwar noch immer am selben Bach, aber zwischen dem linken und dem rechten Ufer lag für beide eine ganze Welt.
An einem Oktobermorgen stand das Wasser hoch. Es hatte tagelang geregnet, und der alte Steg war fortgerissen worden. Tilda sah, wie Ravi drüben auf und ab lief. Sein Kater Momo saß auf ihrer Seite unter einem Busch und miaute kläglich.
Tilda hätte einfach weitergehen können. Stattdessen lief sie zum Schuppen und holte zwei lange Bretter. „Schieb von deiner Seite die Kiste ans Wasser!“, rief sie. Ravi zögerte kurz. Dann nickte er. Gemeinsam legten sie die Bretter über die schmalste Stelle. Eines rutschte weg. „Wir brauchen ein Seil“, sagte Ravi. Tilda hielt ihm das Ende hin. „Bindest du den Knoten?“, fragte sie leise.
Ravi wurde rot. Lange betrachtete er das Seil. „Bind du ihn“, sagte er schließlich. „Deine Knoten halten.“ Über die Bretter tappte Momo, als wäre es das Selbstverständlichste der Welt.
Am nächsten Tag war das Wasser gesunken. Die Bretter hätten sie nun nicht mehr gebraucht. Trotzdem räumte keiner von beiden sie weg.
? Warum haben Tilda und Ravi nicht mehr miteinander geredet? | Ravi gab Tilda die Schuld am Untergang des Floßes. | Tilda hatte Ravis Kater behalten. | Ravi war in eine andere Stadt gezogen. | Tilda hatte den Steg zerstört. | 1
? Was ist mit „eine ganze Welt“ in Absatz 1 gemeint? | Die beiden sind sich fremd geworden. | Der Bach ist sehr breit. | Die beiden wohnen in verschiedenen Ländern. | Am Bach gibt es viel zu entdecken. | 1
? Warum wird Ravi in Absatz 4 rot? | Er schämt sich für seinen Vorwurf. | Er ist wütend auf Tilda. | Er hat sich beim Tragen angestrengt. | Ihm ist kalt. | 4
? Was meint Ravi mit „Deine Knoten halten“? | Er entschuldigt sich damit bei Tilda. | Er will die Arbeit nicht machen. | Er macht sich über Tilda lustig. | Er möchte ein neues Floß bauen. | 4
! Der alte Steg wurde vom Hochwasser weggerissen. | richtig | 2
! Der Kater schwimmt durch den Bach zu Ravi. | falsch | 4
! Tilda und Ravi gehen in dieselbe Klasse. | nicht | 1
= Welches Wort in Absatz 2 beschreibt, wie traurig der Kater miaut? Schreibe es ab. | kläglich | 2
= Was holt Tilda aus dem Schuppen? Schreibe es auf. | Bretter; zwei Bretter; zwei lange Bretter; lange Bretter; 2 Bretter; 2 lange Bretter | 3
# Die Knolle, die keiner wollte
Pommes, Püree, Klöße: Die Kartoffel gehört für uns ganz selbstverständlich auf den Teller. Doch ihre Heimat liegt weit weg. In den Bergen Südamerikas bauten Menschen sie schon vor Tausenden von Jahren an. Spanische Seefahrer brachten die Pflanze im 16. Jahrhundert nach Europa.
Hier bewunderte man zunächst nur ihre hübschen Blüten. In den Gärten der Fürsten wuchs sie als Zierpflanze. Essen wollte sie kaum jemand. Manche probierten die grünen Beeren und bekamen heftige Bauchschmerzen, denn alle grünen Teile der Pflanze sind giftig. Genießbar ist nur die Knolle, die unter der Erde wächst.
Das änderte sich, als es immer wieder Hungersnöte gab. Der preußische König Friedrich der Große befahl 1756 seinen Bauern, Kartoffeln anzubauen. Eine bekannte Geschichte erzählt, er habe ein Kartoffelfeld von Soldaten bewachen lassen. Die Bauern hätten daraufhin geglaubt, dort wachse etwas sehr Wertvolles, und nachts Knollen gestohlen. Ob das wirklich so war, ist nicht bewiesen.
Sicher ist: Die Kartoffel machte viele Menschen satt. Sie gedeiht auch auf kargen Böden, auf denen Getreide schlecht wächst, und sie lässt sich lange lagern. Dafür braucht sie einen kühlen und dunklen Keller. Im Licht wird sie nämlich grün, und dann sollte man sie nicht mehr essen.
? Welche Überschrift passt am besten zu Absatz 2? | Schön, aber verkannt | Ein König hat eine Idee | Lagern im Keller | Reise über das Meer | 2
? Warum bekamen manche Menschen Bauchschmerzen? | Sie aßen giftige Beeren der Pflanze. | Sie aßen zu viele Knollen. | Sie aßen Kartoffeln aus dem Keller. | Sie tranken schlechtes Wasser. | 2
? Was sagt der Text über die Geschichte mit den Soldaten? | Man weiß nicht, ob sie stimmt. | Sie ist auf jeden Fall wahr. | Sie ist auf jeden Fall erfunden. | Sie geschah in Südamerika. | 3
! Die Kartoffel stammt ursprünglich aus Spanien. | falsch | 1
! Kartoffeln wachsen auch auf Böden, auf denen Getreide schlecht gedeiht. | richtig | 4
! Friedrich der Große aß am liebsten Kartoffelsuppe. | nicht | 3
? Warum lagert man Kartoffeln im Dunkeln? | Im Licht werden sie grün und giftig. | Im Licht werden sie süß. | Im Dunkeln wachsen sie weiter. | Im Dunkeln werden sie größer. | 4
= Welches Wort in Absatz 4 bedeutet „unfruchtbaren, mageren“? Schreibe es ab. | kargen; karg | 4
= Welcher Teil der Pflanze ist essbar? Schreibe das Wort aus Absatz 2 auf. | Knolle; die Knolle; nur die Knolle; Knollen | 2
# Von der Sonne zum Pendel
Ein kurzer Blick auf das Handgelenk oder das Handy genügt, und schon wissen wir, wie spät es ist. Jahrtausendelang war das anders. Die Menschen richteten sich nach der Sonne: Stand sie am höchsten, war es Mittag. Sie bemerkten auch, dass der Schatten eines Stabes im Lauf des Tages wandert. Daraus entstand die Sonnenuhr. Einen Nachteil hatte sie allerdings: Bei Nacht und bei Wolken war sie nutzlos.
Unabhängig vom Wetter war dagegen die Wasseruhr. Aus einem Gefäß tropfte gleichmäßig Wasser, und am sinkenden Wasserstand konnte man ablesen, wie viel Zeit vergangen war. Im Winter konnte das Wasser jedoch gefrieren. Später benutzte man auch Kerzen mit Markierungen und Sanduhren.
Um das Jahr 1300 tauchten in Europa die ersten mechanischen Uhren auf. Gewichte trieben ihre Räder an. Sie hingen in Kirchtürmen und besaßen oft gar kein Zifferblatt, denn sie sollten vor allem die Glocke schlagen lassen. So wusste die ganze Stadt, wann das Tor geschlossen oder der Markt eröffnet wurde.
Richtig genau wurden die Uhren erst, als der Niederländer Christiaan Huygens 1656 die Pendeluhr baute. Ein Pendel schwingt nämlich sehr regelmäßig hin und her. Frühere Uhren gingen am Tag oft eine Viertelstunde falsch, die Pendeluhr nur noch wenige Sekunden. Heute geben Atomuhren den Takt an. Sie weichen selbst in Millionen Jahren kaum eine Sekunde ab.
? Welche Überschrift passt am besten zu Absatz 3? | Glocken statt Zeiger | Schatten zeigen die Zeit | Genau auf die Sekunde | Tropfen für Tropfen | 3
? Welchen Vorteil hatte die Wasseruhr gegenüber der Sonnenuhr? | Sie funktionierte auch bei Nacht. | Sie konnte nicht einfrieren. | Sie ging auf die Sekunde genau. | Sie ließ eine Glocke schlagen. | 2
? Warum hatten viele Turmuhren kein Zifferblatt? | Sie sollten vor allem die Glocke schlagen lassen. | Man konnte noch keine Zahlen schreiben. | Das Zifferblatt war zu teuer. | Der Turm war zu niedrig. | 3
! Frühere Uhren gingen am Tag oft eine Viertelstunde falsch. | richtig | 4
! Die ersten mechanischen Uhren wurden von einem Pendel angetrieben. | falsch | 3
! Christiaan Huygens trug selbst eine Armbanduhr. | nicht | 4
? Wodurch wurden die Uhren im 17. Jahrhundert genauer? | Ein Pendel schwingt sehr regelmäßig. | Das Wasser tropfte langsamer. | Die Gewichte wurden schwerer. | Die Sonne schien häufiger. | 4
= Welches Wort in Absatz 1 bedeutet „ohne Wert, nicht zu gebrauchen“? Schreibe es ab. | nutzlos | 1
= Was konnte im Winter mit dem Wasser der Wasseruhr passieren? Schreibe das Verb aus Absatz 2 auf. | gefrieren; es konnte gefrieren; gefror; es gefror; gefriert | 2
# Das falsche Lob
„Und der erste Preis im Malwettbewerb geht an Henrike Baum!“, verkündete der Bürgermeister. Der Saal klatschte. Henrike stieg auf die Bühne, und jemand drückte ihr eine Urkunde in die Hand. Erst jetzt sah sie das Bild auf der Staffelei: ein Fischerboot im Morgennebel, so fein gemalt, dass man das Wasser beinahe riechen konnte. Es war nicht ihr Bild.
Henrikes Herz klopfte bis zum Hals. Sie hatte einen Leuchtturm gemalt. Jemand musste die Namensschilder vertauscht haben. „Sag doch etwas“, forderte der Bürgermeister sie freundlich auf. Unten saß ihre Großmutter und wischte sich eine Träne aus dem Auge. In der dritten Reihe entdeckte Henrike einen schmalen Jungen mit Brille. Er starrte auf das Bild, dann auf seine Schuhe.
Ein einziges „Danke“, und alles wäre vorbei gewesen. Niemand hätte je etwas gemerkt. Fast niemand. Henrike holte Luft. „Das Bild ist wunderschön“, sagte sie. „Aber ich habe es nicht gemalt.“ Im Saal wurde es so still, dass man die Lampen summen hörte.
Der Junge hieß Cem. Als er mit der Urkunde neben ihr stand, brachte er kein Wort heraus. Dafür hielt er ihr später im Flur ein zusammengerolltes Blatt hin. Es war eine Skizze des Fischerboots. In die Ecke hatte er mit Bleistift geschrieben: „Für die mutigste Malerin im Saal.“
Zu Hause hängte die Großmutter die Skizze über das Sofa. „Schade um den Preis“, seufzte Henrike. „Welchen Preis?“, fragte die Großmutter und lächelte. „Der hängt doch hier.“
? Warum klopft Henrikes Herz in Absatz 2 so stark? | Sie merkt, dass der Preis ihr nicht zusteht. | Sie freut sich über den ersten Platz. | Sie ist zu schnell auf die Bühne gerannt. | Sie hat Angst vor dem Bürgermeister. | 2
? Warum starrt Cem auf seine Schuhe? | Er ist enttäuscht und traut sich nicht, etwas zu sagen. | Seine Schuhe sind schmutzig. | Ihm gefällt das Bild nicht. | Er hat seine Brille verloren. | 2
? Wer ist mit „Fast niemand“ in Absatz 3 gemeint? | Henrike und Cem wissen, wer das Bild gemalt hat. | Der Bürgermeister kennt die Wahrheit. | Die Großmutter hat das Bild gemalt. | Im Saal sitzen nur wenige Menschen. | 3
! Henrike hat für den Wettbewerb einen Leuchtturm gemalt. | richtig | 2
! Cem hält auf der Bühne eine lange Rede. | falsch | 4
! Cem hat das Bild in den Ferien gemalt. | nicht | 4
? Was meint die Großmutter mit „Der hängt doch hier“? | Die Skizze zeigt Henrikes Mut und ist mehr wert als eine Urkunde. | Sie hat die Urkunde heimlich mitgenommen. | Die Skizze kann man teuer verkaufen. | Henrike hat später doch noch gewonnen. | 5
= Worauf stand das Bild im Saal? Schreibe das Wort auf. | Staffelei; auf der Staffelei; auf einer Staffelei; die Staffelei; der Staffelei; eine Staffelei | 1
= Welches Wort in Absatz 1 bedeutet „teilte laut allen mit“? Schreibe es ab. | verkündete | 1
# Ein Netz unter dem Waldboden
Wer im Herbst Pilze sammelt, sieht nur einen winzigen Teil des ganzen Lebewesens. Was wir Pilz nennen, ist lediglich der Fruchtkörper. Er entspricht etwa dem Apfel am Baum. Der eigentliche Pilz lebt verborgen in der Erde und besteht aus unzähligen hauchdünnen Fäden. Dieses Geflecht nennt man Myzel.
Pilze sind keine Pflanzen, auch wenn sie im Boden wachsen. Pflanzen stellen mithilfe des Sonnenlichts ihre Nahrung selbst her. Pilze können das nicht. Manche ernähren sich von abgestorbenem Holz und Laub. Sie zersetzen es und machen daraus wieder nährstoffreiche Erde. Ohne sie würde der Wald in seinen eigenen Abfällen ersticken.
Andere Pilze gehen mit Bäumen eine Partnerschaft ein, von der beide etwas haben. Ihre feinen Fäden umhüllen die Baumwurzeln und versorgen sie mit Wasser und wichtigen Stoffen aus dem Boden. Im Gegenzug erhält der Pilz vom Baum Zucker. Deshalb findet man manche Speisepilze nur unter ganz bestimmten Bäumen, den Birkenpilz etwa bei Birken.
Eines der größten Lebewesen der Erde ist ein Pilz. Es ist ein Hallimasch, der in einem Wald in Nordamerika wächst. Sein Geflecht breitet sich unter einer Fläche aus, die größer ist als tausend Fußballfelder. An der Oberfläche ist davon kaum etwas zu bemerken.
Wer Pilze essen möchte, muss sich gut auskennen. Einige giftige Arten sehen essbaren zum Verwechseln ähnlich. Der Grüne Knollenblätterpilz zum Beispiel ist lebensgefährlich. Kinder sollten Pilze deshalb nur zusammen mit Erwachsenen sammeln, die sie sicher bestimmen können.
? Womit wird der Teil des Pilzes, den wir sehen, verglichen? | mit einem Apfel am Baum | mit einer Baumwurzel | mit einem Netz aus Fäden | mit einem Fußballfeld | 1
? Welche Überschrift passt am besten zu Absatz 3? | Geben und Nehmen | Ein Riese im Verborgenen | Vorsicht, giftig! | Aufräumer des Waldes | 3
? Worin unterscheiden sich Pilze von Pflanzen? | Sie können ihre Nahrung nicht mit Sonnenlicht herstellen. | Sie wachsen nur in Nordamerika. | Sie brauchen überhaupt keine Nahrung. | Sie sind immer giftig. | 2
! Der Baum erhält vom Pilz Wasser und wichtige Stoffe. | richtig | 3
! Der riesige Hallimasch ist an der Oberfläche leicht zu erkennen. | falsch | 4
! Der Birkenpilz schmeckt besser als der Steinpilz. | nicht | 3
? Was würde ohne Pilze im Wald geschehen? | Totes Holz und Laub würden sich anhäufen. | Alle Tiere würden sofort verhungern. | Es gäbe kein Sonnenlicht mehr. | Die Bäume würden doppelt so schnell wachsen. | 2
= Wie heißt das Geflecht aus Pilzfäden? Schreibe das Fachwort auf. | Myzel; das Myzel; ein Myzel | 1
= Welches Wort in Absatz 5 bedeutet „nicht giftig, für Menschen genießbar“? Schreibe es ab. | essbaren; essbar | 5
# Post aus der Vergangenheit
Beim Umbau des alten Schulhauses stießen die Arbeiter auf eine Blechdose. Sie steckte in der Wand hinter der Tafel, dort, wo niemand sie vermutet hätte. Frau Demir legte sie vor der Klasse auf das Pult. „Wer möchte sie öffnen?“ Fast alle Finger schnellten in die Höhe. Nur Oskar blickte weiter aus dem Fenster.
In der Dose lagen eine Murmel, ein abgebrochener Bleistift und ein Heft, dessen Seiten braun geworden waren. „Schulheft von Erna Lindner, 1953“, las Frau Demir vor. Darin hatte ein Mädchen von seinem Alltag erzählt: vom Kohlenschleppen im Winter, von zwei Klassen in einem Raum und von einem Lehrer, der nie lachte.
Auf der letzten Seite stand etwas anderes. „Ich bin neu im Dorf“, hatte Erna geschrieben. „In der Pause gehe ich immer schnell um das Haus herum, damit niemand merkt, dass keiner mit mir redet. Vielleicht findet eines Tages jemand diese Dose. Dann weiß wenigstens einer davon.“
Es wurde still. Oskar schaute nicht mehr aus dem Fenster. „Dreimal“, sagte er plötzlich. Alle drehten sich zu ihm um. „Wenn man langsam geht, schafft man es in einer Pause genau dreimal um das Haus.“ Frau Demir wollte etwas sagen, doch Pia war schneller. „Morgen gehst du aber nicht mehr allein“, sagte sie. „Ich komme mit.“
In der Woche darauf mauerten die Arbeiter die Wand wieder zu. Dahinter liegt nun eine neue Dose. Oskar hat den Deckel geschlossen. Was auf seinem Zettel steht, hat er nur Pia verraten.
? Was erfahren wir über Oskar durch seinen Satz „Dreimal“? | Er ist in den Pausen selbst allein. | Er kann besonders gut rechnen. | Er kennt Erna Lindner persönlich. | Er trainiert für einen Wettlauf. | 4
? Warum ging Erna in der Pause um das Haus herum? | Niemand sollte merken, dass sie allein war. | Der Lehrer hatte es ihr befohlen. | Sie musste Kohlen holen. | Sie suchte ein Versteck für die Dose. | 3
? Warum blickt Oskar am Anfang aus dem Fenster? | Er fühlt sich nicht zugehörig. | Er sieht den Arbeitern zu. | Er wartet auf seine Eltern. | Er hat die Dose selbst versteckt. | 1
! In Ernas Schule wurden zwei Klassen in einem Raum unterrichtet. | richtig | 2
! Die Arbeiter fanden die Dose unter dem Fußboden. | falsch | 1
! Erna Lindner wurde später Lehrerin. | nicht | 2
? Was ist das Thema der Geschichte? | Es hilft, wenn jemand Einsamkeit bemerkt. | Alte Schulhäuser muss man abreißen. | Früher war die Schule viel schöner. | Fremde Hefte darf man nicht lesen. | 4
= Welches Verb in Absatz 1 zeigt, dass sich die Kinder sehr schnell melden? Schreibe es ab. | schnellten; schnellen | 1
= Aus welchem Jahr stammt das Heft? | 1953; aus dem Jahr 1953; aus 1953; im Jahr 1953 | 2
# Unterwegs auf unsichtbaren Straßen
Jedes Jahr im Herbst sammeln sich Schwalben auf den Leitungen, und Kraniche ziehen in großen Keilen über den Himmel. Rund fünfzig Millionen Zugvögel verlassen allein Deutschland und fliegen in wärmere Gegenden. Dabei ist es nicht in erster Linie die Kälte, die sie vertreibt. Ihnen fehlt vielmehr die Nahrung. Schwalben etwa fressen fliegende Insekten, und die gibt es bei uns im Winter kaum.
Weißstörche fliegen bis nach Afrika. Das offene Mittelmeer meiden sie, denn sie sind Segelflieger und brauchen warme Luft, die über dem Land aufsteigt. Von ihr lassen sie sich in die Höhe tragen und gleiten dann mit wenig Kraft weiter. Deshalb nehmen die einen den Weg über Spanien, die anderen fliegen über die Türkei und Israel.
Wie finden die Vögel ans Ziel? Forscher haben herausgefunden, dass sie gleich mehrere Hilfen nutzen. Tagsüber orientieren sie sich am Stand der Sonne, nachts an den Sternen. Außerdem können sie das Magnetfeld der Erde wahrnehmen, als hätten sie einen Kompass im Körper. Auf vertrauten Strecken merken sie sich auch Flüsse und Gebirge.
Die Reise ist voller Gefahren. Stürme, Stromleitungen und Jäger bedrohen die Tiere, und viele Rastplätze sind verschwunden, weil Sümpfe trockengelegt wurden. Seit einigen Jahren verändert sich zudem das Verhalten mancher Arten. Weil die Winter milder werden, bleiben einige Störche in Spanien oder sogar in Deutschland. Das spart Kraft, doch ein plötzlicher Kälteeinbruch kann ihnen gefährlich werden.
? Was ist der wichtigste Grund, warum Schwalben fortziehen? | Sie finden im Winter kaum Nahrung. | Sie werden von Jägern vertrieben. | Sie mögen keine Menschen. | Ihre Leitungen vereisen. | 1
? Warum fliegen Störche nicht über das offene Mittelmeer? | Dort fehlt ihnen aufsteigende warme Luft. | Sie können bei Tag nichts sehen. | Dort gibt es zu viele Jäger. | Der Weg ist länger als über Land. | 2
? Welche Überschrift passt am besten zu Absatz 3? | Ein Kompass im Körper | Hunger treibt sie fort | Gefährliche Rastplätze | Segeln ohne Mühe | 3
! Zugvögel können sich auch nachts orientieren. | richtig | 3
! Alle Weißstörche nehmen denselben Weg nach Afrika. | falsch | 2
! Kraniche fliegen schneller als Störche. | nicht | 1
? Welchen Nachteil kann es haben, wenn Störche in Deutschland überwintern? | Ein plötzlicher Kälteeinbruch kann sie gefährden. | Sie verbrauchen mehr Kraft als auf der Reise. | Sie verlernen das Segeln. | Sie fressen den Schwalben das Futter weg. | 4
= Welches Wort in Absatz 2 bedeutet „gehen aus dem Weg“? Schreibe es ab. | meiden | 2
= Woran orientieren sich die Vögel in der Nacht? Schreibe es auf. | Sterne; an den Sternen; Sternen; die Sterne; den Sternen; Magnetfeld; am Magnetfeld; am Magnetfeld der Erde | 3
# Sechs Punkte, die die Welt öffnen
Vor rund zweihundert Jahren lebte in einem französischen Dorf ein Junge namens Louis Braille. Sein Vater war Sattler und verarbeitete Leder. Mit drei Jahren spielte Louis in der Werkstatt und verletzte sich mit einem spitzen Werkzeug am Auge. Die Wunde entzündete sich, und bald darauf war er auf beiden Augen blind.
Louis war wissbegierig und kam mit zehn Jahren auf eine Schule für blinde Kinder in Paris. Dort gab es zwar Bücher, doch ihre Buchstaben waren groß in das Papier geprägt und mussten mühsam einzeln ertastet werden. Ein Buch wog so viel, dass ein Kind es kaum tragen konnte. Selbst schreiben konnten die Schüler auf diese Weise nicht.
Eines Tages erfuhr Louis von einer Schrift aus erhabenen Punkten, mit der Soldaten im Dunkeln Nachrichten lesen sollten. Sie war kompliziert und benutzte zwölf Punkte für ein Zeichen. Louis tüftelte jahrelang daran, sie zu vereinfachen. Mit nur fünfzehn Jahren hatte er es geschafft: Sechs Punkte genügten, angeordnet wie auf einem Würfel. Jeder Buchstabe passte nun genau unter eine Fingerkuppe.
Die Schüler waren begeistert, manche Lehrer dagegen lehnten die Neuerung ab. Sie konnten die Schrift selbst nicht lesen. Erst nach Brailles Tod setzte sie sich durch. Heute wird sie auf der ganzen Welt benutzt. Man findet sie auf Medikamentenschachteln, in Aufzügen und sogar an kleinen Geräten, die den Text eines Computers in Punkte verwandeln.
? Wodurch wurde Louis Braille blind? | durch eine Verletzung, die sich entzündete | durch eine angeborene Krankheit | durch das Lesen im Dunkeln | durch einen Unfall in der Schule | 1
? Welchen Nachteil hatten die Bücher in der Pariser Schule? | Sie waren schwer und mühsam zu lesen. | Sie enthielten zu viele Bilder. | Sie waren in Geheimschrift geschrieben. | Sie gehörten den Soldaten. | 2
? Für wen war die Schrift mit zwölf Punkten gedacht? | für Soldaten | für blinde Kinder | für Sattler | für Lehrer | 3
! Louis war fünfzehn Jahre alt, als seine Schrift fertig war. | richtig | 3
! Alle Lehrer waren von der neuen Schrift sofort begeistert. | falsch | 4
! Louis Braille konnte Klavier spielen. | nicht | 2
? Warum lehnten manche Lehrer die Punktschrift ab? | Sie konnten sie selbst nicht lesen. | Sie war zu teuer. | Die Schüler wollten sie nicht lernen. | Sie nutzte zu viel Papier. | 4
= Welches Wort in Absatz 2 bedeutet „neugierig, möchte viel lernen“? Schreibe es ab. | wissbegierig | 2
= Welches Verb in Absatz 3 zeigt, dass Louis lange ausprobierte und nachdachte? Schreibe es ab. | tüftelte; tüfteln | 3
`) };
// Satz mit einem Fehler | falsches Wort | richtiges Wort | Tipp
const FEHLER = {
r: lines(`
Am Abend leuchten die Sterne am Himel.|Himel|Himmel|Nach einem kurzen Vokal steht oft ein doppelter Mitlaut.
Der Hunt bellt laut im Garten.|Hunt|Hund|Verlängere das Wort: viele …
Meine Oma kauft am Samstag frisches Broht.|Broht|Brot|Dieses Wort hat kein stummes h.
Der Bus helt direkt vor der Schule.|helt|hält|Suche die Grundform des Verbs.
Im Sommer schwimen wir oft im See.|schwimen|schwimmen|Sprich das Wort in Silben.
Die Katze schleft auf dem warmen Sofa.|schleft|schläft|Suche die Grundform des Verbs.
Wir haben gestern im Wald viele Beume gezählt.|Beume|Bäume|Suche ein verwandtes Wort in der Einzahl.
Das Farrad steht im Keller.|Farrad|Fahrrad|Von welchem Verb kommt der erste Teil?
Heute scheint die Sone den ganzen Tag.|Sone|Sonne|Der erste Vokal klingt kurz.
Mein Bruder hatt ein neues Spiel bekommen.|hatt|hat|Die Grundform heißt „haben“.
Der Tieger im Zoo hat gelbe Augen.|Tieger|Tiger|Das i klingt lang, wird hier aber ausnahmsweise ohne e geschrieben.
Am Montag gehe ich zum Zanarzt.|Zanarzt|Zahnarzt|Der Vokal im ersten Teil klingt lang.
Wir faren mit dem Zug nach München.|faren|fahren|Hier steht nach dem langen a noch ein Buchstabe.
Das Glaß ist leider zerbrochen.|Glaß|Glas|Verlängere das Wort: viele …
Ich habe mir den Fuss verstaucht.|Fuss|Fuß|Der Vokal vor dem s-Laut klingt lang.
Auf der Wise blühen viele Blumen.|Wise|Wiese|Das i klingt lang.
Der Berk ist mit Schnee bedeckt.|Berk|Berg|Verlängere das Wort: viele …
Papa trinkt eine Tase Tee.|Tase|Tasse|Der erste Vokal klingt kurz.
Die Kinder schpielen auf dem Pausenhof.|schpielen|spielen|Man hört „schp“, schreibt es aber anders.
Leg das Buch bitte auf den Tich.|Tich|Tisch|Sprich das Wort langsam und deutlich.
Der Vater komt heute später nach Hause.|komt|kommt|Suche die Grundform des Verbs.
Im Herpst fallen die Blätter.|Herpst|Herbst|Dieses Wort musst du dir merken.
Der Kater ist auf den Baum geklätert.|geklätert|geklettert|Der Vokal klingt kurz und wird nicht mit ä geschrieben.
Zum Frühstück gibt es heute Müsli mit Nüsen.|Nüsen|Nüssen|Eine Nuss, viele …
Die Straße ist nach dem Regen ganz nas.|nas|nass|Der Vokal klingt kurz.
Der kleine Vogel sitzt im Nesst.|Nesst|Nest|Nach dem e stehen schon zwei Mitlaute: s und t.
Meine Schwester hat ihre Müze verloren.|Müze|Mütze|Nach einem kurzen Vokal steht tz.
Wir backen heute einen Kuchen mit Kirchen.|Kirchen|Kirschen|Gemeint ist das Obst, nicht das Gebäude.
Der Zuk fährt pünktlich ab.|Zuk|Zug|Verlängere das Wort: viele …
Das Pfert frisst frisches Gras.|Pfert|Pferd|Verlängere das Wort: viele …
Im Winter trage ich warme Hantschuhe.|Hantschuhe|Handschuhe|Verlängere den ersten Teil: viele …
Die Blumen brauchen Waser.|Waser|Wasser|Der erste Vokal klingt kurz.
Der Lerer erklärt die Aufgabe.|Lerer|Lehrer|Nach dem langen e steht noch ein Buchstabe.
Auf dem See schwimmt eine Endte.|Endte|Ente|Sprich das Wort langsam. Es hat nichts mit Ende zu tun.
Opa liest jeden Morgen die Zeittung.|Zeittung|Zeitung|Nach ei steht kein doppelter Mitlaut.
Das Mädchen singt ein schönes Lid.|Lid|Lied|Das i klingt lang.
Der Koffer ist mir zu schwehr.|schwehr|schwer|Dieses Wort hat kein stummes h.
Nach dem Essen puzen wir die Zähne.|puzen|putzen|Nach einem kurzen Vokal steht tz.
Der Fux schleicht durch den Wald.|Fux|Fuchs|Man hört ein x, schreibt es aber mit drei Buchstaben.
Die Gläser stehen im Schrang.|Schrang|Schrank|Verlängere das Wort: viele …`),
g: lines(`
Der Zug hatte leider zimlich viel Verspätung.|zimlich|ziemlich|Das i klingt lang.
Wir müssen uns beeilen, sonst verpasen wir den Anfang.|verpasen|verpassen|Der Vokal klingt kurz.
Die Rettungskräfte kamen seer schnell zur Unfallstelle.|seer|sehr|Das Wort hat ein stummes h.
Nach dem Gewitter war der Keller überschwämmt.|überschwämmt|überschwemmt|Verwandt mit „Schwemme“, nicht mit „Schwamm“.
Der Fahrer hat das Verkehrsschilt übersehen.|Verkehrsschilt|Verkehrsschild|Verlängere den letzten Wortteil.
Unsere Nachbarin erzelt oft von ihrer Kindheit.|erzelt|erzählt|Suche ein verwandtes Wort mit a.
Das Raubtier schlich lautloß durch das hohe Gras.|lautloß|lautlos|Verlängere das Wort.
Zum Geburtstag bekam er ein spanendes Buch.|spanendes|spannendes|Der erste Vokal klingt kurz.
Die Mannschaft hat das Spiel verdient gewohnen.|gewohnen|gewonnen|Der Vokal klingt kurz.
Bei der Wanderung hatten wir wunderschönes Weter.|Weter|Wetter|Der erste Vokal klingt kurz.
Die Lehrerin las eine spannende Geschichte vohr.|vohr|vor|Dieses kleine Wort hat kein stummes h.
Das Gebeude am Marktplatz wird renoviert.|Gebeude|Gebäude|Suche ein verwandtes Verb oder Nomen mit au.
Er konnte sich an nichts mehr errinnern.|errinnern|erinnern|Achte auf die Vorsilbe er-.
Die Reise nach Italien war ein tolles Erlebniss.|Erlebniss|Erlebnis|Die Endung -nis hat in der Einzahl nur ein s.
Vieleicht besuchen wir euch in den Ferien.|Vieleicht|Vielleicht|Trenne das Wort in Silben.
Das Paket ist entlich angekommen.|entlich|endlich|Suche ein verwandtes Nomen: das …
Die Entteckung der Forscher war eine Sensation.|Entteckung|Entdeckung|Trenne die Vorsilbe vom Wortstamm.
Im Medizinschrank liegen Pflaster und Verbant.|Verbant|Verband|Verlängere das Wort.
Der Kapitän gab dem Matrosen einen Befel.|Befel|Befehl|Der zweite Vokal klingt lang.
Wir haben den Vortrag gründlich vorbereited.|vorbereited|vorbereitet|Achte auf die Endung beim Partizip.
Die Verkäuferin packte die Wahre in eine Tüte.|Wahre|Ware|Gemeint ist etwas, das man kauft, nicht die Wahrheit.
Im Teater wurde ein lustiges Stück gespielt.|Teater|Theater|Nach dem T steht ein Buchstabe, den man nicht hört.
Die Schüler räumten sorgfeltig das Klassenzimmer auf.|sorgfeltig|sorgfältig|Suche ein verwandtes Wort: die Sorg…
Nimand wusste, wohin der Schlüssel verschwunden war.|Nimand|Niemand|Das i klingt lang.
Der Artz untersuchte den verletzten Fuß.|Artz|Arzt|Sprich das Wort langsam. In welcher Reihenfolge stehen t und z?
Die Wanderung war anstrengent.|anstrengent|anstrengend|Verlängere das Wort: eine … Wanderung.
Er hat sich beim Sturz am Knöchel verlezt.|verlezt|verletzt|Nach einem kurzen Vokal steht tz.
Auf dem Speicher fanden wir einen alten Teppisch.|Teppisch|Teppich|Achte auf die Endung.
Die Katze beobachtet die Maus aufmerksahm.|aufmerksahm|aufmerksam|Die Endung -sam hat kein stummes h.
Der Zirkus gastiert nechste Woche in unserer Stadt.|nechste|nächste|Suche ein verwandtes Wort mit a: nah.
Das Fahrrat meiner Schwester ist gestohlen worden.|Fahrrat|Fahrrad|Verlängere das Wort: viele …
Im Dunkeln fürchten sich mansche Kinder.|mansche|manche|Man hört und schreibt ch.
Der Bürgermeister hielt eine kurtze Rede.|kurtze|kurze|Nach r steht kein tz.
Die Temperatur ist über Nacht stark gefalen.|gefalen|gefallen|Der Vokal klingt kurz.
Unser Ausflug wurde wegen des Regens verschohben.|verschohben|verschoben|Hier steht nach dem langen o kein stummes h.
Der Pilot begrüste die Fluggäste.|begrüste|begrüßte|Der Vokal vor dem s-Laut klingt lang. Denk an den Gruß.
Das Ergebnis der Abstimmung war eindeutich.|eindeutich|eindeutig|Verlängere das Wort: ein … Ergebnis.
Sie hat ihre Hausaufgaben schon erledikt.|erledikt|erledigt|Suche die Grundform des Verbs.
Der Schiedsrichter pfif das Spiel an.|pfif|pfiff|Der Vokal klingt kurz.
Auf dem Gipfel hatten wir eine herliche Aussicht.|herliche|herrliche|Der erste Vokal klingt kurz.`) };
const VERWANDT = lines(`
läuft|laufen|die Leute|leuchten
Wände|die Wand|das Ende|wenden
Häuser|das Haus|heute|die Eule
gefährlich|die Gefahr|gefedert|das Gefühl
Räuber|rauben|reiben|die Reue
kräftig|die Kraft|der Krebs|kriechen
Bäcker|backen|die Ecke|der Becher
täglich|der Tag|der Teig|teilen
träumen|der Traum|treu|treiben
ängstlich|die Angst|der Engel|das Ende
Zäune|der Zaun|zeigen|neu
Kälte|kalt|die Kelle|kennen
Mäuse|die Maus|die Meise|der Mai
schädlich|der Schaden|der Schädel|der Schemel
Bäume|der Baum|die Beule|böse
wärmer|warm|werben|der Wert`);
const GROSS = {
r: lines(`
Beim Schwimmen trägt Lena eine blaue Brille.
Am Morgen liegt dichter Nebel über dem Fluss.
Der mutige Hund rettet das kleine Kind.
Zum Lesen braucht meine Oma viel Licht.
In der Pause spielen wir Fangen im Hof.
Zum Spielen gehen die Kinder in den Garten.
Der schnelle Läufer gewinnt eine goldene Medaille.
Beim Kochen hilft Papa meiner Schwester.
Auf dem Dach sitzt eine schwarze Amsel.
Das Schreiben mit der Feder macht Spaß.
Im Winter bringt der Förster Heu in den Wald.`),
g: lines(`
Beim Aufräumen fand Oskar etwas Wertvolles unter dem Bett.
Das laute Lachen der Kinder brachte viel Freude ins Haus.
Zum Geburtstag wünschte sie ihm alles Gute und viel Glück.
Nach langem Suchen entdeckten wir die Freiheit der Berge.
Das Schönste an der Reise war das Baden im Meer.
Beim Wandern erlebten wir etwas Aufregendes am Fluss.
Das leise Summen der Bienen klang wie Musik.
Zum Kochen braucht man Geduld und viel Liebe.
Das Neue an diesem Spiel ist die lustige Geschichte.
Nach dem Lachen kam die Stille in den Raum.
Mit großer Neugier öffnete er das Paket voller Überraschungen.`) };
const KOMMA = lines(`
Wir brauchen Mehl, Eier, Zucker und Milch.
Hast du Stifte, Kleber und eine Schere dabei?
Der Fluss ist breit, tief und sehr kalt.
Emma liest, malt und bastelt gern.
Siehst du den Igel, den Hasen und das Reh?
Im Zoo sahen wir Löwen, Affen, Giraffen und Bären.
Magst du lieber Birnen, Äpfel oder Kirschen?
Der Clown stolpert, fällt und steht wieder auf.
Am Montag, Mittwoch und Freitag habe ich Training.
Unser Haus ist alt, klein und gemütlich.
Kannst du schwimmen, tauchen und vom Turm springen?`);
const DASS = lines(`
Ich hoffe, … du morgen wieder gesund bist.|dass|das|Setze „dieses“ oder „welches“ ein. Passt es nicht, steht dass.
Das Pferd, … auf der Wiese steht, gehört meiner Tante.|das|dass|Setze „welches“ ein. Passt es, steht das.
Er versprach, … er pünktlich kommt.|dass|das|Setze „dieses“ oder „welches“ ein. Passt es nicht, steht dass.
Wir suchen das Buch, … gestern noch hier lag.|das|dass|Setze „welches“ ein. Passt es, steht das.
Es freut mich, … ihr gewonnen habt.|dass|das|Setze „dieses“ oder „welches“ ein. Passt es nicht, steht dass.
Glaubst du, … es heute noch schneit?|dass|das|Setze „dieses“ oder „welches“ ein. Passt es nicht, steht dass.
Das Haus, … am Waldrand steht, ist sehr alt.|das|dass|Setze „welches“ ein. Passt es, steht das.
Sie sagt, … sie den Film schon kennt.|dass|das|Setze „dieses“ oder „welches“ ein. Passt es nicht, steht dass.
Das Lied, … wir gesungen haben, kannten alle.|das|dass|Setze „welches“ ein. Passt es, steht das.
Ich weiß genau, … ich das Licht ausgemacht habe.|dass|das|Setze „dieses“ oder „welches“ ein. Passt es nicht, steht dass.
Kennst du das Mädchen, … dort drüben winkt?|das|dass|Setze „welches“ ein. Passt es, steht das.`);
const REDE = lines(`
Mama fragt: „Hast du deine Jacke dabei?“|Mama fragt „Hast du deine Jacke dabei?“|Mama fragt: „Hast du deine Jacke dabei“?|Mama fragt, „Hast du deine Jacke dabei?“
„Ich komme gleich“, sagt Leo.|„Ich komme gleich.“ sagt Leo.|„Ich komme gleich,“ sagt Leo.|„Ich komme gleich“ sagt Leo.
Der Trainer ruft: „Lauft schneller!“|Der Trainer ruft: „Lauft schneller“!|Der Trainer ruft. „Lauft schneller!“|Der Trainer ruft „Lauft schneller!“
„Wo ist mein Heft?“, fragt Sophie.|„Wo ist mein Heft“?, fragt Sophie.|„Wo ist mein Heft?“ fragt Sophie.|„Wo ist mein Heft“, fragt Sophie?
Opa erzählt: „Früher gab es hier einen See.“|Opa erzählt, „Früher gab es hier einen See.“|Opa erzählt: „Früher gab es hier einen See“|Opa erzählt „Früher gab es hier einen See“.
„Pass auf!“, ruft Nina.|„Pass auf!“ ruft Nina.|„Pass auf“!, ruft Nina.|„Pass auf“ ruft Nina!
Der Arzt sagt: „Du bist bald gesund.“|Der Arzt sagt: „Du bist bald gesund“|Der Arzt sagt, „Du bist bald gesund.“|Der Arzt sagt „Du bist bald gesund“.
„Wann fährt der Zug?“, möchte Karim wissen.|„Wann fährt der Zug?“ möchte Karim wissen.|„Wann fährt der Zug“?, möchte Karim wissen.|„Wann fährt der Zug“, möchte Karim wissen?
„Das Essen ist fertig“, ruft Papa.|„Das Essen ist fertig.“, ruft Papa.|„Das Essen ist fertig,“ ruft Papa.|„Das Essen ist fertig“ ruft Papa.
Lukas fragt: „Darf ich mitkommen?“|Lukas fragt: „Darf ich mitkommen“?|Lukas fragt, „Darf ich mitkommen?“|Lukas fragt „Darf ich mitkommen?“
Die Lehrerin bittet: „Öffnet eure Bücher!“|Die Lehrerin bittet: „Öffnet eure Bücher“!|Die Lehrerin bittet „Öffnet eure Bücher!“|Die Lehrerin bittet. „Öffnet eure Bücher!“`);
// Satz mit unterstrichenem Teil | richtig | falsch | falsch | Tipp
const GLIED = {
r: lines(`
_Der alte Kapitän_ steuert das Schiff.|Subjekt|Prädikat|Ortsangabe|Frage: Wer oder was steuert?
Die Kinder _bauen_ eine Hütte.|Prädikat|Subjekt|Zeitangabe|Frage: Was tun die Kinder?
Wir treffen uns _am Brunnen_.|Ortsangabe|Zeitangabe|Subjekt|Frage: Wo?
_Nach der Schule_ besucht Jan seine Tante.|Zeitangabe|Ortsangabe|Prädikat|Frage: Wann?
Im Garten blühen _die Rosen_.|Subjekt|Ortsangabe|Prädikat|Frage: Wer oder was blüht?
Der Bäcker _verkauft_ frische Brezen.|Prädikat|Subjekt|Ortsangabe|Frage: Was tut der Bäcker?
Die Maus versteckt sich _hinter dem Schrank_.|Ortsangabe|Subjekt|Zeitangabe|Frage: Wo?
Der Zug fährt _um acht Uhr_ ab.|Zeitangabe|Prädikat|Ortsangabe|Frage: Wann?
Heute gewinnt _unsere Mannschaft_ das Spiel.|Subjekt|Zeitangabe|Prädikat|Frage: Wer oder was gewinnt?
Meine Schwester _schreibt_ einen langen Brief.|Prädikat|Zeitangabe|Subjekt|Frage: Was tut meine Schwester?
_Im Keller_ stehen alte Kisten.|Ortsangabe|Zeitangabe|Subjekt|Frage: Wo?
Mein Freund _wohnt_ in Augsburg.|Prädikat|Subjekt|Ortsangabe|Frage: Was tut mein Freund?
Am Abend leuchten _die Laternen_.|Subjekt|Zeitangabe|Prädikat|Frage: Wer oder was leuchtet?
_Jeden Morgen_ füttert Eva die Hühner.|Zeitangabe|Subjekt|Ortsangabe|Frage: Wann?
Der Wind _rüttelt_ an den Fenstern.|Prädikat|Subjekt|Ortsangabe|Frage: Was tut der Wind?
_Die nasse Katze_ springt auf das Sofa.|Subjekt|Prädikat|Ortsangabe|Frage: Wer oder was springt?`),
g: lines(`
Der Gärtner gießt _die Blumen_.|Akkusativobjekt|Subjekt|Dativobjekt|Frage: Wen oder was gießt der Gärtner?
Lena hilft _ihrem Bruder_ beim Rechnen.|Dativobjekt|Akkusativobjekt|Subjekt|Frage: Wem hilft Lena?
Den dicken Ast _hat_ der Sturm _abgerissen_.|Prädikat|Subjekt|Akkusativobjekt|Das Prädikat kann aus zwei Teilen bestehen.
Den Dieb verfolgte _ein mutiger Polizist_.|Subjekt|Akkusativobjekt|Dativobjekt|Frage: Wer oder was verfolgte?
Der Hund bringt _dem Kind_ den Ball zurück.|Dativobjekt|Akkusativobjekt|Ortsangabe|Frage: Wem bringt der Hund den Ball?
_Den höchsten Turm_ sieht man schon von Weitem.|Akkusativobjekt|Subjekt|Ortsangabe|Frage: Wen oder was sieht man?
Der Lehrer _liest_ der Klasse ein Gedicht _vor_.|Prädikat|Akkusativobjekt|Dativobjekt|Die Grundform heißt „vorlesen“.
Am Ufer wartet _der Fährmann_.|Subjekt|Dativobjekt|Akkusativobjekt|Frage: Wer oder was wartet?
Die Wanderer rasten _auf einer Lichtung_.|Ortsangabe|Zeitangabe|Dativobjekt|Frage: Wo?
Das Fahrrad gehört _meiner Cousine_.|Dativobjekt|Subjekt|Akkusativobjekt|Frage: Wem gehört das Fahrrad?
Der Kellner serviert _den Gästen_ die Suppe.|Dativobjekt|Akkusativobjekt|Subjekt|Frage: Wem serviert der Kellner die Suppe?
_Den Schlüssel_ hat meine Mutter gefunden.|Akkusativobjekt|Subjekt|Dativobjekt|Frage: Wen oder was hat meine Mutter gefunden?
Am frühen Morgen _brach_ die Gruppe _auf_.|Prädikat|Subjekt|Zeitangabe|Die Grundform heißt „aufbrechen“.
Dem Sieger gratuliert _die ganze Schule_.|Subjekt|Dativobjekt|Akkusativobjekt|Frage: Wer oder was gratuliert?
_Seit drei Tagen_ regnet es ununterbrochen.|Zeitangabe|Ortsangabe|Akkusativobjekt|Frage: Seit wann?
Die Kinder antworten _der Lehrerin_.|Dativobjekt|Akkusativobjekt|Subjekt|Frage: Wem antworten die Kinder?`) };
const FALL = lines(`
Ich gebe _dem Hund_ Futter.|3|Frage: Wem gebe ich Futter?
_Der Wind_ weht stark.|1|Frage: Wer oder was weht?
Das ist das Fahrrad _des Lehrers_.|2|Frage: Wessen Fahrrad ist das?
Mia sucht _den Schlüssel_.|4|Frage: Wen oder was sucht Mia?
Wir danken _der Nachbarin_.|3|Frage: Wem danken wir?
Am Rand _des Waldes_ steht eine Hütte.|2|Frage: Am Rand wessen?
Morgen besuchen wir _den Tierpark_.|4|Frage: Wen oder was besuchen wir?
Das Geschenk gefällt _dem Kind_.|3|Frage: Wem gefällt das Geschenk?
Hoch oben kreist _ein Adler_.|1|Frage: Wer oder was kreist?
Die Farbe _der Blüte_ ist kräftig.|2|Frage: Wessen Farbe ist kräftig?
Der Bäcker verkauft _einen Kuchen_.|4|Frage: Wen oder was verkauft der Bäcker?
Das Dach _des Hauses_ ist rot.|2|Frage: Wessen Dach ist rot?
Der Arzt hilft _dem Mann_.|3|Frage: Wem hilft der Arzt?
_Der Mond_ scheint hell.|1|Frage: Wer oder was scheint?
Die Mutter weckt _den Jungen_.|4|Frage: Wen weckt die Mutter?
Der Hund gehört _dem Förster_.|3|Frage: Wem gehört der Hund?`);
const FALLN = ['', 'Nominativ (1. Fall)', 'Genitiv (2. Fall)', 'Dativ (3. Fall)', 'Akkusativ (4. Fall)'];
// Verb | Aufgabe | erlaubte Antworten | Tipp
const FORM = {
r: lines(`
Sie ging nach Hause.|Perfekt: Sie … nach Hause …|ist gegangen;ist nach Hause gegangen|Perfekt mit „ist“ oder „hat“.
Wir lasen ein Buch.|Perfekt: Wir … ein Buch …|haben gelesen;haben ein Buch gelesen|Perfekt mit „haben“ oder „sind“.
Er schreibt einen Brief.|Präteritum: Er … einen Brief.|schrieb|So steht es in Geschichten: Gestern …
Ich trank Tee.|Perfekt: Ich … Tee …|habe getrunken;habe Tee getrunken|Perfekt mit „habe“ oder „bin“.
Du läufst schnell.|Präteritum: Du … schnell.|liefst|So steht es in Geschichten: Gestern … du.
Die Katze fing eine Maus.|Perfekt: Die Katze … eine Maus …|hat gefangen;hat eine Maus gefangen|Perfekt mit „hat“ oder „ist“.
Sie finden den Weg.|Präteritum: Sie … den Weg.|fanden|So steht es in Geschichten: Gestern … sie.
Er flog nach Rom.|Perfekt: Er … nach Rom …|ist geflogen;ist nach Rom geflogen|Perfekt mit „ist“ oder „hat“.
Wir essen Suppe.|Präteritum: Wir … Suppe.|aßen|Der Vokal vor dem s-Laut klingt lang.
Du sprachst leise.|Perfekt: Du … leise …|hast gesprochen;hast leise gesprochen|Perfekt mit „hast“ oder „bist“.
Wir sangen ein Lied.|Perfekt: Wir … ein Lied …|haben gesungen;haben ein Lied gesungen|Perfekt mit „haben“ oder „sind“.
Ich sehe einen Hasen.|Präteritum: Ich … einen Hasen.|sah|So steht es in Geschichten: Gestern … ich.
Der Zug kam spät.|Perfekt: Der Zug … spät …|ist gekommen;ist spät gekommen|Perfekt mit „ist“ oder „hat“.
Sie gibt mir das Buch.|Präteritum: Sie … mir das Buch.|gab|So steht es in Geschichten: Gestern … sie.
Ihr halft der Oma.|Perfekt: Ihr … der Oma …|habt geholfen;habt der Oma geholfen|Perfekt mit „habt“ oder „seid“.
Er bleibt zu Hause.|Präteritum: Er … zu Hause.|blieb|Das i klingt lang.`),
g: lines(`
Der Fluss fließt schnell.|Präteritum: Der Fluss … schnell.|floss|Achte darauf, ob der Vokal kurz oder lang klingt.
Du nahmst den Ball.|Futur: Du … den Ball …|wirst nehmen;wirst den Ball nehmen|Futur mit „werden“ und Grundform.
Das Kind erschrickt.|Präteritum: Das Kind …|erschrak|Der Vokal klingt lang.
Sie schwamm durch den See.|Perfekt: Sie … durch den See …|ist geschwommen;ist durch den See geschwommen|Perfekt mit „ist“ oder „hat“.
Ihr vergesst die Schlüssel.|Präteritum: Ihr … die Schlüssel.|vergaßt|Der Vokal vor dem s-Laut klingt lang.
Er verliert das Spiel.|Futur: Er … das Spiel …|wird verlieren;wird das Spiel verlieren|Futur mit „werden“ und Grundform.
Wir ziehen das Boot.|Präteritum: Wir … das Boot.|zogen|So steht es in Geschichten: Gestern … wir.
Die Glocke klang hell.|Perfekt: Die Glocke … hell …|hat geklungen;hat hell geklungen|Perfekt mit „hat“ oder „ist“.
Ich weiß die Antwort.|Präteritum: Ich … die Antwort.|wusste|Der Vokal klingt kurz.
Der Baum wuchs langsam.|Perfekt: Der Baum … langsam …|ist gewachsen;ist langsam gewachsen|Perfekt mit „ist“ oder „hat“.
Der Wind bläst stark.|Präteritum: Der Wind … stark.|blies|Das i klingt lang.
Wir trafen unsere Freunde.|Futur: Wir … unsere Freunde …|werden treffen;werden unsere Freunde treffen|Futur mit „werden“ und Grundform.
Der Dieb stahl das Rad.|Perfekt: Der Dieb … das Rad …|hat gestohlen;hat das Rad gestohlen|Perfekt mit „hat“ oder „ist“.
Sie beginnt pünktlich.|Präteritum: Sie … pünktlich.|begann|Der Vokal klingt kurz.
Du liest den Brief.|Futur: Du … den Brief …|wirst lesen;wirst den Brief lesen|Futur mit „werden“ und Grundform.
Das Eis schmilzt.|Präteritum: Das Eis …|schmolz|Der Vokal wird zu o.`) };
const PRONOMEN = lines(`
Lisa findet den Ball. _Lisa_ wirft ihn zurück.|Sie|Er|Ihr|Lisa ist ein Mädchen.
Der Hund ist müde. _Der Hund_ schläft sofort ein.|Er|Es|Sie|Welcher Artikel steht vor Hund?
Das Kind lacht. _Das Kind_ freut sich über den Clown.|Es|Er|Ihn|Welcher Artikel steht vor Kind?
Ich sehe Paul. Ich winke _Paul_ zu.|ihm|ihn|er|Frage: Wem winke ich zu?
Die Eltern kommen spät. Wir warten auf _die Eltern_.|sie|ihnen|ihr|Frage: Auf wen warten wir?
Die Lampe ist kaputt. _Die Lampe_ leuchtet nicht mehr.|Sie|Er|Es|Welcher Artikel steht vor Lampe?
Anna sucht den Ball. Sie findet _den Ball_ im Gras.|ihn|ihm|er|Frage: Wen oder was findet sie?
Das Buch ist spannend. Ich lese _das Buch_ jeden Abend.|es|ihn|sie|Welcher Artikel steht vor Buch?
Meine Tante hat Geburtstag. Ich gratuliere _meiner Tante_.|ihr|sie|ihm|Frage: Wem gratuliere ich?
Mein Bruder und ich backen. _Mein Bruder und ich_ mögen Kekse.|Wir|Ihr|Sie|Du bist selbst dabei.
Die Kinder sind durstig. Mama bringt _den Kindern_ Saft.|ihnen|sie|ihm|Frage: Wem bringt Mama Saft?`);
const BILDUNG = lines(`
Aus dem Verb „wohnen“ wird mit -ung ein Nomen: die …|Wohnung|Nomen schreibt man groß.
Aus dem Adjektiv „frei“ wird mit -heit ein Nomen: die …|Freiheit|Nomen schreibt man groß.
Aus dem Nomen „Freund“ wird mit -lich ein Adjektiv: …|freundlich|Adjektive schreibt man klein.
Aus dem Adjektiv „traurig“ wird mit -keit ein Nomen: die …|Traurigkeit|Nomen schreibt man groß.
Aus dem Nomen „Sonne“ wird mit -ig ein Adjektiv: …|sonnig|Adjektive schreibt man klein.
Aus dem Verb „erleben“ wird mit -nis ein Nomen: das …|Erlebnis|Nomen schreibt man groß, am Ende steht ein s.
Aus dem Nomen „Angst“ wird mit -lich ein Adjektiv: …|ängstlich|Aus a wird ä.
Aus „Tisch“ und „Tennis“ wird ein zusammengesetztes Nomen für ein Ballspiel: das …|Tischtennis|Die beiden Wörter werden einfach zusammengeschrieben.
Aus dem Verb „heizen“ wird mit -ung ein Nomen: die …|Heizung|Nomen schreibt man groß.
Aus dem Adjektiv „gesund“ wird mit -heit ein Nomen: die …|Gesundheit|Nomen schreibt man groß.
Aus dem Verb „üben“ wird mit -ung ein Nomen: die …|Übung|Nomen schreibt man groß.
Aus dem Nomen „Wind“ wird mit -ig ein Adjektiv: …|windig|Adjektive schreibt man klein.
Aus dem Adjektiv „krank“ wird mit -heit ein Nomen: die …|Krankheit|Nomen schreibt man groß.
Aus dem Nomen „Tag“ wird mit -lich ein Adjektiv: …|täglich|Aus a wird ä.
Aus dem Adjektiv „einsam“ wird mit -keit ein Nomen: die …|Einsamkeit|Nomen schreibt man groß.
Aus „Regen“ und „Schirm“ wird ein zusammengesetztes Nomen: der …|Regenschirm|Die beiden Wörter werden einfach zusammengeschrieben.`);
const BINDE = {
r: lines(`
Tim bleibt zu Hause, … er krank ist.|weil|obwohl|damit|Der zweite Teil nennt den Grund.
Wir gehen hinein, … es regnet stark.|denn|aber|oder|Der zweite Teil nennt den Grund.
Ich putze die Zähne, … ich ins Bett gehe.|bevor|obwohl|aber|Was passiert zuerst?
Sie will Eis, … die Eisdiele hat zu.|aber|weil|damit|Im zweiten Teil kommt das Gegenteil von dem, was sie will.
Ich beeile mich, … ich den Bus erreiche.|damit|denn|aber|Der zweite Teil nennt das Ziel.
Er geht baden, … das Wasser kalt ist.|obwohl|bis|damit|Eigentlich spricht etwas dagegen.
Ich rufe dich an, … ich zu Hause bin.|sobald|damit|oder|Wann wird angerufen?
Möchtest du Saft … lieber Wasser?|oder|denn|weil|Man kann zwischen zwei Dingen wählen.
Der Hund bellt, … es klingelt.|wenn|damit|oder|Wann bellt der Hund?
Mia übt viel, … sie das Lied bald spielen kann.|damit|oder|aber|Der zweite Teil nennt das Ziel.
Wir warten, … der Regen aufhört.|bis|weil|aber|Wie lange warten wir?
Er isst viel Obst, … es gesund ist.|weil|obwohl|oder|Der zweite Teil nennt den Grund.
Ich habe Hunger, … der Kühlschrank ist leer.|aber|damit|weil|Der zweite Teil passt nicht zu dem, was ich will.
Sie zieht Stiefel an, … ihre Füße trocken bleiben.|damit|bevor|aber|Der zweite Teil nennt das Ziel.
Wasch dir die Hände, … du isst.|bevor|obwohl|damit|Was passiert zuerst?
Er lacht, … er hingefallen ist.|obwohl|damit|bis|Eigentlich spricht etwas dagegen.`),
g: lines(`
… es in Strömen goss, spielte die Mannschaft weiter.|Obwohl|Weil|Damit|Eigentlich sprach etwas dagegen.
Er packte warme Kleidung ein, … er in den Bergen nicht friert.|damit|denn|bis|Der zweite Teil nennt das Ziel.
… sie gegessen hatten, brachen sie auf.|Nachdem|Bevor|Damit|Was geschah zuerst?
Sie las leise, … das Baby nicht aufwachte.|sodass|obwohl|bevor|Der zweite Teil nennt die Folge.
… wir warteten, erzählte Opa Geschichten.|Während|Damit|Obwohl|Beides geschah zur gleichen Zeit.
… du Hilfe brauchst, ruf mich an.|Falls|Obwohl|Damit|Der erste Teil nennt eine Bedingung.
Er übte täglich, … er wollte das Turnier gewinnen.|denn|weil|obwohl|Achte darauf, wo im zweiten Teil das Verb steht.
Sie wartete, … der letzte Gast gegangen war.|bis|damit|denn|Wie lange wartete sie?
Ich nehme den Bus … laufe zu Fuß, das entscheide ich noch.|oder|denn|sondern|Man kann zwischen zwei Dingen wählen.
Das Bild ist nicht gemalt, … fotografiert.|sondern|aber|denn|Davor steht „nicht“, danach folgt das Richtige.
… er sich beeilte, verpasste er den Zug.|Obwohl|Damit|Weil|Eigentlich sprach etwas dagegen.`) };
const WORTART = lines(`
Der _mutige_ Junge springt ins Wasser.|Adjektiv|Verb|Nomen|Wie ist der Junge?
Sie hört das _Rauschen_ des Baches.|Nomen|Verb|Adjektiv|Achte auf den Begleiter davor.
Er versteckt sich _hinter_ dem Baum.|Präposition|Konjunktion|Adjektiv|Das Wort sagt, wo etwas ist.
Wir blieben daheim, _weil_ es regnete.|Konjunktion|Präposition|Pronomen|Das Wort verbindet zwei Satzteile.
Hast du _ihn_ gesehen?|Pronomen|Artikel|Präposition|Das Wort steht für eine Person oder ein Ding.
_Unter_ der Brücke schläft eine Ente.|Präposition|Adjektiv|Konjunktion|Das Wort sagt, wo etwas ist.
Das _Lesen_ macht ihr Freude.|Nomen|Verb|Adjektiv|Achte auf den Begleiter davor.
Der Turm ist _höher_ als das Haus.|Adjektiv|Verb|Nomen|Das Wort kann man steigern.
Ich helfe dir, _wenn_ du willst.|Konjunktion|Präposition|Pronomen|Das Wort verbindet zwei Satzteile.
Morgen kommen _sie_ zu Besuch.|Pronomen|Artikel|Konjunktion|Das Wort steht für Personen.
Die Glocke _läutet_ zur vollen Stunde.|Verb|Nomen|Adjektiv|Was tut die Glocke?`);
const FAMILIE = lines(`
fahren|Gefahr|Fahrt|Fähre|Fuhre|Bei der Gefahr bewegt sich niemand von einem Ort zum anderen.
Land|Geländer|ländlich|landen|Landschaft|Ein Geländer an der Treppe hat mit einem Land nichts zu tun.
Bau|Bauch|Gebäude|bauen|Baustelle|Bauch klingt ähnlich, hat aber mit Bauen nichts zu tun.
sehen|sehr|Sicht|Ansehen|übersehen|Sehr klingt ähnlich, hat mit den Augen aber nichts zu tun.
Haus|Haut|häuslich|Gehäuse|hausen|Haut klingt ähnlich, hat mit Wohnen aber nichts zu tun.
spielen|Spiegel|verspielt|Spielzeug|Mitspieler|Einen Spiegel braucht man zum Anschauen, nicht zum Spielen.
Zahl|Zahn|zählen|bezahlen|unzählig|Zahn klingt ähnlich, hat mit Zahlen aber nichts zu tun.
Wohnung|gewonnen|bewohnt|Einwohner|wohnlich|Gewonnen kommt von gewinnen, nicht von wohnen.
Schrift|Schritt|schreiben|Vorschrift|schriftlich|Ein Schritt gehört zum Gehen, nicht zum Schreiben.
Wasser|wissen|wässrig|bewässern|Gewässer|Wissen klingt ähnlich, hat mit Wasser aber nichts zu tun.
Kraft|Krabbe|kräftig|entkräftet|kraftlos|Eine Krabbe ist ein Tier.`);
const REDEN = lines(`
jemandem die Daumen drücken|jemandem Glück wünschen|jemanden festhalten|jemandem wehtun|Wann sagst du das zu jemandem?
die Ohren spitzen|genau zuhören|sich die Ohren waschen|sehr müde sein|Denk an einen Hund, der etwas hört.
ins Fettnäpfchen treten|etwas Peinliches sagen oder tun|in der Küche ausrutschen|zu fett essen|Das passiert einem aus Versehen und ist unangenehm.
sich aus dem Staub machen|heimlich verschwinden|die Wohnung putzen|sich schmutzig machen|Stell dir jemanden vor, der schnell wegläuft.
den Nagel auf den Kopf treffen|genau das Richtige sagen|gut mit dem Hammer umgehen|jemanden ärgern|Hier geht es nicht um Werkzeug.
kalte Füße bekommen|Angst bekommen und nicht mehr wollen|sich erkälten|im Schnee spielen|Das passiert oft kurz vor einer mutigen Tat.
die Nase voll haben|genug von etwas haben|Schnupfen haben|zu viel gegessen haben|So etwas sagt man, wenn man genervt ist.
Tomaten auf den Augen haben|etwas Offensichtliches nicht sehen|müde Augen haben|gern Gemüse essen|Etwas liegt direkt vor dir.
einen Bärenhunger haben|sehr großen Hunger haben|Angst vor Bären haben|nur Fleisch essen|Wie viel frisst ein Bär?
zwei Fliegen mit einer Klappe schlagen|zwei Dinge auf einmal erledigen|Insekten fangen|zweimal verlieren|Hier geht es nicht um Tiere.
unter vier Augen sprechen|zu zweit und ohne andere sprechen|eine Brille tragen|sehr laut sprechen|Wie viele Personen haben zusammen vier Augen?`);
const strich = s => s.replace(/_([^_]+)_/g, '<u>$1</u>'), ohne = s => s.replace(/_/g, '');
const schreib = (a, egal) => ({ t: 'text', a: a.split(';').map(x => x.trim()), ...(egal ? { egal: 1 } : {}) });
function deutsch(art, r, nr) {
 const o = [], T = TEXTE[art][nr % TEXTE[art].length], add = (b, p, x) => o.push({ b, p, ...x }), g = art === 'g';
 const AUS = ['richtig', 'falsch', 'steht nicht im Text'];
 for (const f of T.f) {
  const abs = f.at(-1), kopf = { titel: T.titel, story: T.story, hint: `Lies Absatz ${abs} noch einmal genau.` };
  if (f[0] === '?') add('Text verstehen', 1, { ...wahl(r, ...f.slice(2, -1)), ...kopf, q: f[1], loes: `${/[.!?]$/.test(f[2]) ? f[2] : f[2] + '.'} Schau dazu in Absatz ${abs}.` });
  if (f[0] === '!') { const a = f[2] === 'nicht' ? 2 : AUS.indexOf(f[2]); add('Text verstehen', 1, { t: 'pick', opts: AUS, a, lang: 1, ...kopf, q: `Stimmt die Aussage? „${f[1]}“`, loes: a === 2 ? 'Darüber sagt der Text nichts.' : `Die Aussage ist ${AUS[a]}. Das steht in Absatz ${abs}.` }); }
  if (f[0] === '=') add('Text verstehen', 2, { ...schreib(f[2], 1), ...kopf, q: f[1], loes: `Richtig ist: ${f[2].split(';')[0]}. Das steht in Absatz ${abs}.` });
 }
 const R = 'Richtig schreiben', S = 'Sprache untersuchen';
 for (const [s, , a, h] of reihum(FEHLER[art], 5, nr)) add(R, 1, { ...schreib(a), q: 'In diesem Satz ist ein Wort falsch geschrieben. Schreibe nur dieses Wort richtig auf.', big: s, hint: h, loes: `Richtig heißt es: ${a}` });
 if (!g) for (const [w, a, b, c] of reihum(VERWANDT, 2, nr)) add(R, 1, { ...wahl(r, a, b, c), q: `Welches verwandte Wort beweist, dass man „${w}“ mit ä oder äu schreibt?`, hint: 'Gesucht ist ein Wort aus derselben Familie mit a oder au.', loes: `${w} kommt von „${a}“` });
 { const s = GROSS[art][nr % GROSS[art].length][0], w = s.replace(/[.,!?]/g, '').split(' '); add(R, 2, { t: 'gross', w, teil: 1, q: 'Tippe alle Wörter an, die man großschreibt. Denk auch an den Satzanfang.', hint: 'Nomen haben einen Begleiter. Auch Verben und Adjektive können zu Nomen werden, zum Beispiel nach „beim“, „zum“, „das“ oder „etwas“.', loes: s }); }
 if (g) {
  const [s, a, b, h] = DASS[nr % DASS.length]; add(R, 1, { ...wahl(r, a, b), q: 'Was gehört in die Lücke?', big: s, hint: h, loes: s.replace('…', a) });
  const [x, ...y] = REDE[nr % REDE.length]; add(R, 1, { ...wahl(r, x, ...y), q: 'In welchem Satz stimmen alle Satzzeichen?', hint: 'Schau auf Doppelpunkt, Anführungszeichen und Komma.', loes: x });
 } else add(R, 1, { t: 'zeichen', s: KOMMA[nr % KOMMA.length][0], q: 'Setze alle fehlenden Kommas und das Satzzeichen am Ende.', hint: 'Bei einer Aufzählung steht ein Komma zwischen den Teilen, aber nicht vor „und“.', loes: KOMMA[nr % KOMMA.length][0] });
 for (const [s, a, b, c, h] of reihum(GLIED[art], 2, nr)) add(S, 1, { ...wahl(r, a, b, c), q: 'Welches Satzglied ist unterstrichen?', big: strich(s), hint: h, loes: `Es ist ${a === 'Subjekt' ? 'das Subjekt' : a === 'Prädikat' ? 'das Prädikat' : /objekt/.test(a) ? 'das ' + a : 'die ' + a}` });
 for (const [s, n, h] of g ? reihum(FALL, 2, nr) : [FALL[nr < 4 ? nr * 3 : (nr + 6) % FALL.length]]) add(S, 1, { t: 'pick', opts: FALLN.slice(1), a: n - 1, lang: 1, q: 'In welchem Fall stehen die unterstrichenen Wörter?', big: strich(s), hint: h, loes: FALLN[n] });
 for (const [s, q, a, h] of reihum(FORM[art], 2, nr)) { const [zeit, satz] = q.split(': '), l = a.split(';'), zwei = satz.split('…').length > 2; add(S, 1, { ...schreib(a), q: `Setze den Satz ins ${zeit}. Schreibe nur ${zwei ? 'die beiden Wörter für die Lücken' : 'das Wort für die Lücke'} auf.`, big: `${s} → ${satz}`, hint: h, loes: `Richtig ist: ${l.at(-1)}` }); }
 if (g) {
  { const [s, a, b, c, h] = WORTART[nr % WORTART.length]; add(S, 1, { ...wahl(r, a, b, c), q: 'Zu welcher Wortart gehört das unterstrichene Wort?', big: strich(s), hint: h, loes: `Es ist ${/^(Präp|Konj)/.test(a) ? 'eine' : 'ein'} ${a}` }); }
  { const [w, a, b, c, d, h] = FAMILIE[nr % FAMILIE.length]; add(S, 1, { ...wahl(r, a, b, c, d), q: `Welches Wort gehört nicht zur Wortfamilie von „${w}“?`, hint: 'Frage dich bei jedem Wort, was es bedeutet.', loes: `${a}. ${h}` }); }
  { const [w, a, b, c, h] = REDEN[nr % REDEN.length]; add(S, 1, { ...wahl(r, a, b, c), q: 'Was bedeutet diese Redewendung?', big: `„${w}“`, hint: h, loes: `Sie bedeutet: ${a}` }); }
 } else {
  { const [s, a, b, c, h] = PRONOMEN[nr % PRONOMEN.length]; add(S, 1, { ...wahl(r, a, b, c), q: 'Welches Pronomen kann die unterstrichenen Wörter ersetzen?', big: strich(s), hint: h, loes: s.replace(/_[^_]+_/, a) }); }
  for (const [s, a, h] of reihum(BILDUNG, 2, nr)) add(S, 1, { ...schreib(a), q: 'Welches Wort entsteht? Schreibe nur dieses Wort auf.', big: s, hint: h, loes: `Das Wort heißt ${a}` });
 }
 for (const [s, a, b, c, h] of reihum(BINDE[art], g ? 1 : 2, nr)) add(S, 1, { ...wahl(r, a, b, c), q: 'Welches Wort passt in die Lücke?', big: s, hint: h, loes: s.replace('…', a) });
 return o;
}
// Alle Fragen einer Probe. Fragen, die sich einen Text oder ein Diagramm teilen, tragen ihn jeweils selbst.
I.probe = ({ art, fach, nr, seed }) => fach === 'm' ? mathe[art](rng(seed), nr) : deutsch(art, rng(seed), nr);
// Für das Fehlertraining: l ist das Niveau (1 Realschule, 2 Gymnasium), k ist Nummer der Probe mal 100 plus Platz der Frage.
for (const f of ['m', 'd']) I.G['p' + f] = (r, l, k, seed) => [I.probe({ art: l === 2 ? 'g' : 'r', fach: f, nr: Math.floor(k / 100), seed })[k % 100]];
I.probeBank = { TEXTE, FEHLER, GROSS, KOMMA };
if (typeof module !== 'undefined') module.exports = I;
})(typeof window !== 'undefined' ? window : globalThis);
