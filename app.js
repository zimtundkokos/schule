// Ablauf, Speichern und Anpassung des Niveaus.
{
const { gen, B, PLAN } = Inhalt, { TIER, ACC, TEILE, tier, szene } = Bilder;
const KIDS = KINDER.map(k => k.id), NAME = Object.fromEntries(KINDER.map(k => [k.id, k.name])), GROSSE = KIDS.filter(k => PLAN[k].klasse === 4), klein = k => PLAN[k].klasse === 1;
const app = document.getElementById('app');
let ICH = KIDS; const fremd = {}; // ICH: Profile, die dieser Zugang öffnen darf. fremd: Bretter der anderen Kinder, nur die Anzahl.
const Z = () => window.Zugang; // nur in der Online-Fassung für den Admin vorhanden
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LS = { get(k, d) { try { return JSON.parse(localStorage.getItem('bh_' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('bh_' + k, JSON.stringify(v)); } catch {} } };
const tag = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const vorTagen = n => { const d = new Date(); d.setDate(d.getDate() - n); return tag(d); };
const kopie = o => JSON.parse(JSON.stringify(o));
const IK = { zu: '<path d="M6 6 L18 18 M18 6 L6 18"/>', rück: '<path d="M15 5 L8 12 L15 19"/>', ohr: '<path d="M4 9 H8 L13 5 V19 L8 15 H4Z M16.500 9 Q19 12 16.500 15 M19 6 Q24 12 19 18"/>', stumm: '<path d="M4 9 H8 L13 5 V19 L8 15 H4Z M17 9 L22 15 M22 9 L17 15"/>' };
const ik = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${IK[n]}</svg>`;

/* ---------- Lernstand: jede Antwort ist ein Ereignis, das genau einmal zählt ---------- */
const neu = k => ({ v: 1, name: NAME[k], tier: PLAN[k].tier, acc: '', s: {}, d: {}, seen: [] });
const bereich = (st, k, s) => st.s[s] || { l: PLAN[k].s[s].l, h: [], n: [0, 0, 0], c: 0, f: false };
function anwenden(st, k, e) {
  if (st.seen.includes(e.i)) return;
  st.seen.push(e.i); if (st.seen.length > 400) st.seen = st.seen.slice(-400);
  if (e.t === 'a') {
    const b = kopie(bereich(st, k, e.s));
    b.h.push([e.o, e.l, e.d]); b.h = b.h.slice(-14); b.n[e.o]++;
    if (e.l === b.l) {
      b.c = Math.min(14, b.c + 1);
      const z = b.h.slice(-b.c), up = PLAN[k].auf, u = z.slice(-up), d = z.slice(-4);
      // Aufstieg nur bei selbstständigen Lösungen an mindestens zwei Tagen
      if (u.length === up && u.every(x => x[0] === 2) && new Set(u.map(x => x[2])).size > 1 && b.l < 3) { b.l++; b.c = 0; }
      else if (d.length === 4 && d.filter(x => x[0] === 0).length > 2 && b.l > 1) { b.l--; b.c = 0; }
    }
    st.s[e.s] = b;
  }
  else if (e.t === 'm' || e.t === 'r') { const d = st.d[e.d] = { ...(st.d[e.d] || {}) }; d[e.t] = (d[e.t] || 0) + 1; }
  else if (e.t === 'set') st[e.f] = e.v;
  else if (e.t === 'ber') { const b = kopie(bereich(st, k, e.s)); if ('l' in e) { b.l = e.l; b.c = 0; } if ('f' in e) b.f = e.f; st.s[e.s] = b; }
}
const basis = {}, offen = {}, bereit = {}, läuft = {};
for (const k of KIDS) { basis[k] = { ...neu(k), ...LS.get('st_' + k, {}) }; offen[k] = LS.get('of_' + k, []); }
const falten = (k, liste) => { const s = kopie(basis[k]); for (const e of liste) anwenden(s, k, e); return s; };
let cache = {};
const stand = k => cache[k] || (cache[k] = falten(k, offen[k]));
function ereignis(k, e) {
  e.i = Date.now().toString(36) + Math.random().toString(36).slice(2, 7); e.d = e.d || tag();
  offen[k].push(e); LS.set('of_' + k, offen[k]); delete cache[k]; sichern(k);
}
let db = null, speicher = 'warte', ziel = LS.get('ziel', { text: '', n: 0 }), notizen = LS.get('notizen', []), einträge = {};
async function sichern(k) {
  if (!db || !bereit[k] || läuft[k] || !offen[k].length) return;
  läuft[k] = true; const teil = [...offen[k]], doc = falten(k, teil);
  try {
    await db.doc('kinder/' + k).set(doc); if (db.rolle) await db.doc('bretter/' + k).set({ n: zähle(doc) });
    basis[k] = doc; offen[k] = offen[k].filter(e => !teil.includes(e)); LS.set('st_' + k, doc); LS.set('of_' + k, offen[k]); delete cache[k]; status('ok');
  } catch { status('fehler'); setTimeout(() => sichern(k), 20000); läuft[k] = false; return; }
  läuft[k] = false; if (offen[k].length) sichern(k);
}
async function notizenSichern() {
  while (db && notizen.length) { const n = notizen[0]; try { await db.doc(n.p).set(n.v); } catch { status('fehler'); return; } notizen.shift(); LS.set('notizen', notizen); }
}
const STAND = { warte: 'Verbindung wird aufgebaut …', ok: 'Fortschritt ist gespeichert, auf allen Geräten.', lokal: 'Fortschritt wird nur auf diesem Gerät gespeichert. Bitte anmelden.', fehler: 'Gerade keine Verbindung. Der Fortschritt bleibt hier gemerkt und wird später gespeichert.' };
function status(s) { speicher = s; const el = document.getElementById('stand'); if (el) el.textContent = STAND[s]; }
async function verbinden() {
  const uhr = setTimeout(() => speicher === 'warte' && status('fehler'), 12000);
  try { db = await window.claude?.use?.('db') ?? null; } catch { db = null; }
  if (!db) { clearTimeout(uhr); status('lokal'); return; }
  const aus = e => { clearTimeout(uhr); status('fehler'); };
  if (db.rolle) {
    ICH = KIDS.filter(k => db.rolle.kinder.includes(k));
    if (mis && !mis.kids.every(k => ICH.includes(k))) { mis = null; merken(); }
    if (sicht.k && !ICH.includes(sicht.k)) sicht = { n: 'start' };
    for (const k of KIDS) if (!ICH.includes(k)) db.doc('bretter/' + k).onSnapshot(s => { if (s.exists) { fremd[k] = s.data().n || 0; ruhig(); } }, () => {});
    zeichne();
  }
  for (const k of ICH) db.doc('kinder/' + k).onSnapshot(s => {
    if (s.metadata.fromCache || s.metadata.hasPendingWrites) return;
    clearTimeout(uhr);
    basis[k] = s.exists ? { ...neu(k), ...kopie(s.data()) } : neu(k); LS.set('st_' + k, basis[k]); delete cache[k];
    bereit[k] = true; status('ok'); sichern(k); ruhig();
  }, aus);
  db.doc('gemeinsam/ziel').onSnapshot(s => { if (!s.metadata.fromCache && !s.metadata.hasPendingWrites && s.exists) { ziel = { ...s.data() }; LS.set('ziel', ziel); ruhig(); } }, aus);
  notizenSichern();
}
// Nur Ansichten neu zeichnen, in denen niemand gerade tippt oder rechnet
const ruhig = () => { if (['start', 'kind'].includes(sicht.n) || (sicht.n === 'eltern' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName))) zeichne(); };

const zähle = st => Object.values(st.d).reduce((m, d) => m + (d.m ? 1 : 0) + (d.r ? 1 : 0), 0);
const bretter = () => KIDS.reduce((n, k) => n + (ICH.includes(k) ? zähle(stand(k)) : fremd[k] || 0), 0);
const tage = k => Object.values(stand(k).d).filter(d => d.m).length;
const name = k => stand(k).name || NAME[k];
const figur = (k, c) => tier(stand(k).tier, stand(k).acc, c);

/* ---------- Mission zusammenstellen ---------- */
function gewicht(k, s) {
  const b = bereich(stand(k), k, s), h = b.h.slice(-6), miss = h.length ? h.reduce((n, x) => n + [1, .5, 0][x[0]], 0) / h.length : .4;
  const letzte = b.h.at(-1)?.[2], pause = !letzte ? 1.5 : letzte === tag() ? .5 : letzte >= vorTagen(2) ? 1 : letzte >= vorTagen(6) ? 1.6 : 2.2;
  let g = PLAN[k].s[s].g * (1 + 2 * miss) * pause * (b.f ? 2.5 : 1);
  if (s === 'lesen' && letzte && letzte >= vorTagen(1)) g *= .1;
  return g;
}
function aufgabe(k, s, extra = 0) {
  const b = bereich(stand(k), k, s), gesamt = b.n[0] + b.n[1] + b.n[2];
  return { kid: k, s, l: b.l, k: gesamt + extra + PLAN[k].versatz + Object.keys(B).indexOf(s) * 7, seed: Math.floor(Math.random() * 1e9) };
}
function wähle(k, n) {
  const ids = Object.keys(PLAN[k].s), out = [], zahl = {}, warm = klein(k) ? 'plus' : 'kopf';
  const nimm = s => { out.push(aufgabe(k, s, zahl[s] || 0)); zahl[s] = (zahl[s] || 0) + 1; };
  nimm(warm);
  while (out.length < n) {
    const fach = PLAN[k].s.hsu && out.length === n - 1 - (n % 2 ? 0 : 1) ? 'h' : out.length % 2 ? 'd' : 'm';
    const schreib = out.filter(a => PLAN[k].immer?.includes(a.s)).length, muss = fach === 'd' && PLAN[k].immer && schreib < (n > 5 ? 3 : 1);
    const pool = ids.filter(s => B[s].f === fach && (!muss || PLAN[k].immer.includes(s)) && s !== out.at(-1).s && (zahl[s] || 0) < (['lesen', 'sach'].includes(s) ? 1 : 2)).map(s => [s, gewicht(k, s) * (zahl[s] ? .35 : 1)]);
    let r = Math.random() * pool.reduce((a, x) => a + x[1], 0); nimm((pool.find(x => (r -= x[1]) <= 0) || pool.at(-1))[0]);
  }
  return out;
}
let mis = null;
function starte(m) { mis = { i: 0, extra: 0, out: [], d: tag(), ...m }; merken(); lade(); geh({ n: 'spiel' }); }
const merken = () => LS.set('mission', mis);

/* ---------- Vorlesen und Töne ---------- */
const ton = k => LS.get('ton_' + k, klein(k));
let claudeTts;
async function sprich(text) {
  text = text.replace(/·/g, ' mal ').replace(/−/g, ' minus ').replace(/__/g, ' Lücke ').replace(/\u202f/g, '');
  const syn = window.speechSynthesis, v = syn?.getVoices().filter(x => /^de/i.test(x.lang));
  if (v?.length) { syn.cancel(); const u = new SpeechSynthesisUtterance(text); u.voice = v.find(x => x.localService) || v[0]; u.lang = u.voice.lang; u.rate = .88; syn.speak(u); return; }
  try { claudeTts ??= await window.claude?.use?.('tts'); if (claudeTts) await claudeTts.speak(text, { rate: .9 }); else hinweisTon(); } catch (e) { if (!/stopped|replaced|interrupt|cancel/i.test(e?.code || '')) hinweisTon(); }
}
const hinweisTon = () => { const el = document.getElementById('tonhinweis'); if (el) el.textContent = 'Vorlesen klappt auf diesem Gerät gerade nicht. Bitte lass dir die Aufgabe vorlesen.'; };
const still = () => { try { window.speechSynthesis?.cancel(); claudeTts?.stop?.(); } catch {} };
window.speechSynthesis?.getVoices();
let ac; function kling(gut) { if (LS.get('leise', false)) return; try { ac ??= new AudioContext(); const t = ac.currentTime; (gut ? [523, 659, 784] : [330, 294]).forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t + i * .09); g.gain.exponentialRampToValueAtTime(.12, t + i * .09 + .02); g.gain.exponentialRampToValueAtTime(.0001, t + i * .09 + .3); o.connect(g).connect(ac.destination); o.start(t + i * .09); o.stop(t + i * .09 + .32); }); } catch {} }

/* ---------- Eine Aufgabe ---------- */
let akt = null; // {schritte, j, st, ein, versuch, hilfe, ergebnis, fertig}
const it = () => mis.items[mis.i];
function lade() { akt = { schritte: gen(it()), j: 0, schlecht: 2 }; schritt(); }
function schritt() {
  const s = akt.schritte[akt.j]; Object.assign(akt, { st: s, versuch: 0, hilfe: false, fertig: null, weg: [], falsch: [], an: 0 });
  akt.ein = s.t === 'num' ? s.f.map(() => '') : s.t === 'col' ? s.rows.map(r => Array(r.length).fill('')) : s.t === 'gross' ? s.w.map(() => false) : s.t === 'order' ? [] : s.t === 'silben' ? [] : s.t === 'zeichen' ? { k: [], e: '' } : '';
  if (s.t === 'col') akt.an = [0, s.rows[0].length - 1];
  if (s.t === 'blitz') akt.phase = 'bereit';
}
const text = s => s.say || [s.titel, s.story, s.q, s.t === 'pick' && !s.bild && /[a-zäöü]{3}/i.test(s.big || '') && it().s !== 'rs' ? s.big : ''].filter(Boolean).join('. ');
const zeichenSoll = s => { const w = s.slice(0, -1).split(' '); return { w: w.map(x => x.replace(/,$/, '')), k: w.flatMap((x, i) => x.endsWith(',') ? [i] : []), e: s.at(-1) }; };

function richtig(wahl) {
  const s = akt.st, e = akt.ein;
  if (s.t === 'pick') return wahl === s.a;
  if (s.t === 'num') { akt.falsch = s.f.flatMap((f, i) => e[i] !== '' && +e[i] === +f.a ? [] : [i]); return !akt.falsch.length; }
  if (s.t === 'col') { akt.falsch = []; s.rows.forEach((r, y) => [...r].forEach((z, x) => { const leer = e[y][x] === '' && z === '0' && /^0*$/.test(r.slice(0, x + 1)); if (e[y][x] !== z && !leer) akt.falsch.push(y + '_' + x); })); return !akt.falsch.length; }
  if (s.t === 'gross') { akt.falsch = s.w.flatMap((w, i) => (w[0] !== w[0].toLowerCase()) === e[i] ? [] : [i]); return !akt.falsch.length; }
  if (s.t === 'order') return e.map(i => s.tiles[i]).join(s.sep) === s.a;
  if (s.t === 'silben') { const soll = []; let n = 0; for (const t of s.w.split('-').slice(0, -1)) soll.push(n += t.length); return [...e].sort((a, b) => a - b).join() === soll.join(); }
  if (s.t === 'zeichen') { const z = zeichenSoll(s.s); return [...e.k].sort((a, b) => a - b).join() === z.k.join() && e.e === z.e; }
  if (s.t === 'blitz') { const w = e.trim().split(/\s+/), z = s.w.split(' '); akt.falsch = w.length === z.length ? w.filter((x, i) => x !== z[i]) : ['']; return w.join(' ') === s.w; }
}
function voll() {
  const s = akt.st, e = akt.ein;
  return s.t === 'num' ? e.every(x => x !== '') : s.t === 'col' ? e.flat().some(x => x !== '') : s.t === 'gross' ? e.some(Boolean) : s.t === 'order' ? e.length === s.tiles.length : s.t === 'silben' ? e.length > 0 : s.t === 'zeichen' ? !!e.e : s.t === 'blitz' ? !!e.trim() : false;
}
const LOB = ['Genau!', 'Stark!', 'Das sitzt!', 'Gut überlegt!', 'Richtig!', 'Prima gemacht!'];
function prüfe(wahl) {
  if (akt.fertig) return;
  if (richtig(wahl)) {
    const o = akt.versuch || akt.hilfe ? 1 : 2; akt.schlecht = Math.min(akt.schlecht, o); akt.falsch = [];
    akt.fertig = { ok: true, t: o === 2 ? LOB[Math.floor(Math.random() * LOB.length)] : 'Geschafft, du bist drangeblieben!' }; kling(true);
    const m = akt, st = akt.st; setTimeout(() => { if (akt === m && akt.st === st && akt.fertig?.ok && sicht.n === 'spiel') weiter(); }, o === 2 ? 1300 : 2300);
  } else if (akt.versuch === 0) {
    akt.versuch = 1; akt.hilfe = true; if (wahl !== undefined) akt.weg.push(wahl); kling(false);
    if (akt.st.t === 'blitz') akt.phase = 'bereit';
    if (ton(it().kid)) sprich('Fast! Versuch es noch einmal. ' + akt.st.hint);
  } else { akt.schlecht = 0; akt.fertig = { ok: false, t: 'Das schauen wir uns zusammen an.' }; if (ton(it().kid)) sprich(akt.st.loes); }
  zeichne();
}
function weiter() {
  still();
  if (akt.j < akt.schritte.length - 1) { akt.j++; schritt(); zeichne(); vorlesen(); return; }
  const a = it(), o = akt.schlecht; ereignis(a.kid, { t: 'a', s: a.s, o, l: a.l }); mis.out.push(o);
  // Was noch nicht geklappt hat, kommt am Ende noch einmal mit neuen Zahlen oder Wörtern
  if (o === 0 && mis.extra < 2) { mis.extra++; mis.items.push({ ...aufgabe(a.kid, a.s), l: a.l }); }
  mis.i++;
  if (mis.i >= mis.items.length) {
    const vor = bretter(); if (!mis.frei) for (const k of mis.kids) ereignis(k, { t: 'm' });
    const nach = bretter(), e = { n: 'ziel', kids: mis.kids, frei: !!mis.frei, plus: nach - vor, teil: TEILE.find(t => vor < t[0] && nach >= t[0])?.[1] || '', gut: mis.out.filter(x => x === 2).length, drang: mis.out.filter(x => x === 1).length, alle: mis.out.length };
    mis = null; akt = null; merken(); kling(true); geh(e); return;
  }
  merken(); lade(); zeichne(); vorlesen();
}
const vorlesen = () => { if (sicht.n === 'spiel' && akt && ton(it().kid)) sprich(text(akt.st)); };

function taste(z) {
  if (!akt || akt.fertig) return; const s = akt.st;
  if (s.t === 'num') { const i = akt.an; akt.ein[i] = z === '<' ? akt.ein[i].slice(0, -1) : (akt.ein[i] + z).slice(0, 8); akt.falsch = []; }
  else if (s.t === 'col') {
    let [y, x] = akt.an; akt.falsch = akt.falsch.filter(f => f !== y + '_' + x);
    if (z === '<') { if (akt.ein[y][x] === '') { if (x < akt.ein[y].length - 1) x++; else if (y) { y--; x = 0; } } akt.ein[y][x] = ''; }
    else { akt.ein[y][x] = z; if (x) x--; else if (y < s.rows.length - 1) { y++; x = s.rows[y].length - 1; } }
    akt.an = [y, x];
  } else return;
  zeichne();
}

/* ---------- Zeichnen ---------- */
const pad = () => `<div class="pad">${['1', '2', '3', '4', '5', '<', '6', '7', '8', '9', '0', 'ok'].map(z => z === 'ok' ? `<button class="haupt" data-a="ok" ${voll() ? '' : 'disabled'}>OK</button>` : `<button data-a="z" data-v="${z}" ${z === '<' ? 'aria-label="Löschen"' : ''}>${z === '<' ? '⌫' : z}</button>`).join('')}</div>`;
const okKnopf = () => `<button class="haupt" data-a="ok" ${voll() ? '' : 'disabled'}>Prüfen</button>`;
function punkte(a, b = 0, feld = 0) { const n = b > 0 ? a + b : a; return `<div class="punkte">${Array.from({ length: Math.max(n, feld) }, (_, i) => `<i class="${i >= n ? 'leer' : b > 0 && i >= a ? 'b' : b < 0 && i >= a + b ? 'x' : ''}"></i>`).join('')}</div>`; }
function körper() {
  const s = akt.st, f = akt.fertig, e = akt.ein; let h = '';
  if (s.story) h += `<div class="story">${s.titel ? `<b>${s.titel}</b>` : ''}${s.story}</div>`;
  h += `<p class="frage">${s.q}</p>`;
  if (s.pic) h += `<div class="pic">${s.pic}</div>`;
  if (s.punkte) h += punkte(s.punkte, 0, s.punkte > 10 ? 20 : 10);
  if (s.big && !(s.t === 'num' && s.big.endsWith('='))) h += `<div class="gross ${s.big.length > 16 ? 'satz' : ''}">${s.big}</div>`;
  if (s.t === 'pick') {
    const kl = i => akt.weg.includes(i) ? 'weg' : f && i === s.a ? 'ja' : '';
    h += `<div class="${s.fire ? 'nacht' : 'opts' + (s.lang ? ' lang' : '') + (s.bild ? ' bild' : '')}">${s.opts.map((o, i) => `<button data-a="wahl" data-v="${i}" class="${kl(i)}" ${akt.weg.includes(i) || f ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`;
  }
  const feld = i => { const x = s.f[i]; return `${x.vor || ''}<button class="feld ${akt.an === i && !f ? 'an' : ''} ${akt.falsch.includes(i) ? 'nein' : ''}" data-a="feld" data-v="${i}" aria-label="Antwortfeld">${e[i] || '&nbsp;'}</button>${x.nach || ''}`; };
  if (s.t === 'num') {
    if (s.haus) h += `<div class="zhaus"><div class="dach">${s.haus[0]}</div><div><span>${s.haus[1]}</span>${feld(0)}</div></div>`;
    else h += `<div class="felder">${s.big?.endsWith('=') ? `<span class="gross">${s.big}</span>` : ''}${s.f.map((_, i) => `<span>${feld(i)}</span>`).join('')}</div>`;
    if (!f) h += pad();
  }
  if (s.t === 'col') {
    const w = s.w, sub = s.kopf.length > 1, z = t => t.padStart(w + 2, ' ');
    h += `<div class="rech">${sub && akt.hilfe ? `<div class="z merk">${s.merk.map(x => `<span>${x}</span>`).join('')}</div>` : ''}${sub ? s.kopf.map((t, i) => `<div class="z">${i ? '<span>−</span>' : ''}${t.replace('− ', '').padStart(i ? w : 1, ' ').split('').map(c => `<span>${c}</span>`).join('')}</div>`).join('') : `<div>${s.kopf[0]}</div>`}${s.rows.map((r, y) => `<div class="z ${y === 0 || y === s.rows.length - 1 ? 'strich' : ''}">${s.lab ? `<small>${s.lab[y]}</small>` : ''}${[...r].map((_, x) => `<button data-a="zelle" data-v="${y}_${x}" class="${!f && akt.an[0] === y && akt.an[1] === x ? 'an' : ''} ${akt.falsch.includes(y + '_' + x) ? 'nein' : ''}" aria-label="Kästchen">${e[y][x]}</button>`).join('')}</div>`).join('')}</div>`;
    if (!f) h += pad();
  }
  if (s.t === 'gross') h += `<div class="worte">${s.w.map((w, i) => `<button data-a="gross" data-v="${i}" aria-pressed="${e[i]}" class="${e[i] ? 'an' : ''} ${akt.falsch.includes(i) ? 'nein' : ''}" ${f ? 'disabled' : ''}>${e[i] ? w[0].toUpperCase() + w.slice(1).toLowerCase() : w.toLowerCase()}</button>`).join('')}</div>${f ? '' : okKnopf()}`;
  if (s.t === 'zeichen') { const z = zeichenSoll(s.s); h += `<div class="zeile">${z.w.map((w, i) => `<span>${w}</span>${i < z.w.length - 1 ? `<button data-a="komma" data-v="${i}" class="${e.k.includes(i) ? 'an' : ''}" aria-label="Komma nach ${w}" aria-pressed="${e.k.includes(i)}" ${f ? 'disabled' : ''}>${e.k.includes(i) ? ',' : ''}</button>` : `<b>${e.e || ' __'}</b>`}`).join('')}</div>` + (f ? '' : `<div class="worte">${['.', '?', '!'].map(x => `<button data-a="ende" data-v="${x}" class="${e.e === x ? 'an' : ''}" style="min-width:64px">${x}</button>`).join('')}</div>${okKnopf()}`); }
  if (s.t === 'silben') { const w = s.w.replace(/-/g, ''); h += `<div class="zeile wort">${[...w].map((c, i) => `<span>${c}</span>${i < w.length - 1 ? `<button data-a="silbe" data-v="${i + 1}" class="${e.includes(i + 1) ? 'an' : ''}" aria-label="Trennen nach ${w.slice(0, i + 1)}" ${f ? 'disabled' : ''}>${e.includes(i + 1) ? '-' : ''}</button>` : ''}`).join('')}</div>${f ? '' : okKnopf()}`; }
  if (s.t === 'order') h += `<div class="worte ablage">${e.map((t, p) => `<button data-a="zurück" data-v="${p}" class="an" ${f ? 'disabled' : ''}>${s.tiles[t]}</button>`).join('')}</div>${f ? '' : `<div class="worte">${s.tiles.map((t, i) => e.includes(i) ? '' : `<button data-a="tile" data-v="${i}">${t}</button>`).join('')}</div>${okKnopf()}`}`;
  if (s.t === 'blitz') h += akt.phase === 'bereit' && !f ? `<button class="haupt" data-a="blitz">${akt.versuch ? 'Noch einmal zeigen' : s.knopf || 'Wort zeigen'}</button>` : akt.phase === 'zeigen' ? `<div class="gross ${s.knopf ? 'satz' : ''}">${s.w}</div>` : f ? '' : `<input class="blitz ${s.knopf ? 'breit' : ''}" id="blitz" aria-label="Hier schreiben" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" value="${esc(e)}">${okKnopf()}`;
  if (akt.hilfe && !f) {
    h += `<div class="tipp">${akt.versuch ? '<b>Fast! Versuch es noch einmal.</b><br>' : ''}${s.t === 'blitz' && akt.falsch.length ? akt.falsch[0] === '' ? 'Es fehlt ein Wort oder es ist eines zu viel. ' : `Hier stimmt noch etwas nicht: <b>${esc(akt.falsch.join(', '))}</b><br>` : ''}${s.hint}</div>`;
    if (s.linie) h += `<div class="strahl"><div><i style="left:${s.linie[2] * 100}%"></i><u></u></div><p><span>${s.linie[0]}</span><span>${s.linie[1]}</span></p></div>`;
    if (s.bilder) h += punkte(s.bilder[0], s.bilder[1]);
  }
  if (f) h += `<div class="rück" role="status"><b>${f.t}</b>${f.ok && akt.schlecht === 2 && !s.wort ? '' : s.loes}</div>`;
  h += `<div class="knöpfe">${f ? '<button class="haupt" data-a="weiter">Weiter</button>' : akt.hilfe ? '' : '<button class="neben" data-a="hilfe">Hilfe holen</button>'}</div>`;
  return h;
}

const V = {
  start() {
    const n = bretter(), nx = TEILE.find(t => n < t[0]);
    return `<div class="start"><div class="bühne">${szene(n)}<div class="titel"><h1>Schule</h1><p>${nx ? `Noch ${nx[0] - n} ${nx[0] - n === 1 ? 'Brett' : 'Bretter'} bis: ${nx[1]}` : 'Das Baumhaus ist fertig!'}</p></div></div>
<div class="wahl"><div class="kinder" style="--n:${ICH.length}">${ICH.map(k => `<button data-a="kind" data-v="${k}">${figur(k)}<b>${esc(name(k))}</b></button>`).join('')}</div>
<div class="fuss">${GROSSE.every(k => ICH.includes(k)) ? `<button class="haupt" data-a="team">${GROSSE.map(k => esc(name(k))).join(' und ')} zusammen</button>` : ''}${db?.rolle && !db.rolle.admin ? '<button class="klein" data-a="abmelden">Abmelden</button>' : '<button class="klein" data-a="schranke">Für Eltern</button>'}</div><p class="stand" id="stand" role="status">${STAND[speicher]}</p></div></div>`;
  },
  kind() {
    const k = sicht.k, st = stand(k), heute = st.d[tag()] || {}, n = tage(k), alt = mis && !mis.frei && mis.d === tag() && mis.kids.length === 1 && mis.kids[0] === k;
    const mo = new Date(); mo.setDate(mo.getDate() - (mo.getDay() + 6) % 7);
    const wo = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((t, i) => { const d = new Date(mo); d.setDate(d.getDate() + i); const s = tag(d); return [t, st.d[s]?.m || st.d[s]?.r, s === tag()]; }), da = wo.filter(x => x[1]).length;
    return `<div class="seite"><div class="kopf"><button class="rund" data-a="heim" aria-label="Zurück zum Baumhaus">${ik('rück')}</button><h1>Hallo ${esc(klein(k) && st.name === NAME[k] ? 'du' : st.name)}!</h1><button class="rund" data-a="ton" aria-label="Automatisch vorlesen ${ton(k) ? 'ausschalten' : 'einschalten'}">${ik(ton(k) ? 'ohr' : 'stumm')}</button></div>
<div class="lager"><div class="nische">${figur(k, sicht.jubel ? 'hüpf' : '')}</div><div class="tun">
<div class="karte"><h2>${heute.m ? 'Dein Weg für heute ist geschafft' : 'Dein Weg für heute'}</h2><p>${heute.m ? 'Das Brett ist am Baumhaus. Morgen geht es weiter.' : `${PLAN[k].n} kurze Aufgaben, dann gibt es ein Brett fürs Baumhaus.`}</p>${heute.m && !alt ? '' : `<button class="haupt" data-a="mission">${alt ? 'Weitergehen' : 'Losgehen'}</button>`}</div>
${klein(k) ? '' : `<div class="karte"><h2>Lesetagebuch</h2><p>${heute.r ? 'Für heute eingetragen. Dafür gab es ein Brett.' : '10 Seiten lesen und in 3 bis 4 Sätzen erzählen. Auch dafür gibt es ein Brett.'}</p><button class="neben" data-a="buch">${heute.r ? 'Ansehen oder ändern' : 'Eintragen'}</button></div>`}
<div class="karte"><h2>Diese Woche</h2><p>${da >= 6 ? 'Sechs Lerntage, Wochenziel erreicht!' : `${da} von 6 Lerntagen. Ein Tag ist zum Ausruhen da.`}</p><div class="woche">${wo.map(([t, d, h]) => `<span class="${d ? 'da' : ''} ${h ? 'heute' : ''}"><i></i>${t}</span>`).join('')}</div></div></div></div>
<div class="karte" style="margin-top:18px"><h2>Dein Tier</h2><div class="schrank">${Object.entries(TIER).map(([t, x]) => `<button data-a="tier" data-v="${t}" aria-pressed="${st.tier === t}">${x.n}</button>`).join('')}</div><div class="schrank"><button data-a="acc" data-v="" aria-pressed="${!st.acc}">Ohne</button>${ACC.map(([z, id, t]) => `<button data-a="acc" data-v="${id}" aria-pressed="${st.acc === id}" ${n < z ? 'disabled' : ''}>${t}${n < z ? ` (nach ${z} ${z === 1 ? 'Weg' : 'Wegen'})` : ''}</button>`).join('')}</div></div>
<div class="kopf" style="margin:18px 0 0"><button class="klein" data-a="frei">Ein Spiel aussuchen</button></div></div>`;
  },
  frei() {
    const k = sicht.k, g = f => Object.keys(PLAN[k].s).filter(s => B[s].f === f).map(s => `<button data-a="übe" data-v="${s}"><b>${B[s].sp}</b><small>${B[s].n}</small></button>`).join('');
    return `<div class="seite"><div class="kopf"><button class="rund" data-a="kind" data-v="${k}" aria-label="Zurück">${ik('rück')}</button><h1>Such dir ein Spiel aus</h1></div><p style="margin-bottom:16px">Jede Runde hat 5 Aufgaben. Bretter gibt es nur auf dem Weg des Tages.</p><h2>Mathe</h2><div class="spiele">${g('m')}</div><h2>Deutsch</h2><div class="spiele">${g('d')}</div>${PLAN[k].klasse === 4 ? `<h2>HSU</h2>${g('h') ? `<div class="spiele">${g('h')}</div>` : '<p style="margin-top:8px">Der Forscherpfad öffnet bald.</p>'}` : ''}</div>`;
  },
  spiel() {
    const a = it();
    return `<div class="spiel"><div class="oben"><button class="rund" data-a="pause" aria-label="Pause machen">${ik('zu')}</button><div class="pfad" role="img" aria-label="Aufgabe ${mis.i + 1} von ${mis.items.length}">${mis.items.map((_, i) => `<i class="${i < mis.i ? 'war' : ''}">${i === mis.i ? figur(a.kid) : ''}</i>`).join('')}</div><button class="rund" data-a="lies" aria-label="Vorlesen">${ik('ohr')}</button></div><div class="blatt">${mis.kids.length > 1 ? `<span class="wer">${esc(name(a.kid))} ist dran</span>` : ''}<p id="tonhinweis" class="frage" style="font-size:15px"></p>${körper()}</div></div>`;
  },
  ziel() {
    const n = bretter(), nx = TEILE.find(t => n < t[0]), v = TEILE.filter(t => n >= t[0]).at(-1)?.[0] || 0, e = sicht;
    const neuA = !e.frei && e.plus && e.kids.length === 1 && ACC.find(a => a[0] === tage(e.kids[0]));
    return `<div class="ziel"><div class="bühne">${szene(n, e.teil, 'xMidYMid')}</div><div class="inhalt"><div class="tiere">${e.kids.map(k => figur(k, 'hüpf')).join('')}</div><h1>${e.frei ? 'Runde geschafft!' : e.teil ? `Neu am Baumhaus: ${e.teil}!` : e.plus > 1 ? `${e.plus} neue Bretter fürs Baumhaus!` : e.plus ? 'Ein neues Brett fürs Baumhaus!' : 'Weg geschafft!'}</h1>
${e.buch ? '<p>Dein Eintrag ist im Lesetagebuch.</p>' : `<p>${e.gut ? `${e.gut} ${e.gut === 1 ? 'Aufgabe' : 'Aufgaben'} ${e.kids.length > 1 ? 'habt ihr' : 'hast du'} ganz allein gelöst.` : ''} ${e.drang ? `Bei ${e.drang} ${e.kids.length > 1 ? 'seid ihr' : 'bist du'} drangeblieben, bis es geklappt hat.` : ''}</p>`}
${neuA ? `<p>Du hast etwas für dein Tier gefunden: <b>${neuA[2]}</b></p>` : ''}${nx ? `<div class="balken"><i style="width:${(n - v) / (nx[0] - v) * 100}%"></i></div><p>Als Nächstes: ${nx[1]}</p>` : ''}
${ziel.text && ziel.n ? `<p>${n >= ziel.n ? 'Gemeinsames Ziel erreicht' : `Noch ${ziel.n - n} ${ziel.n - n === 1 ? 'Brett' : 'Bretter'} bis zum gemeinsamen Ziel`}: <b>${esc(ziel.text)}</b></p>` : ''}
<button class="haupt" data-a="${e.kids.length > 1 ? 'heim' : 'kind'}" data-v="${e.kids[0]}">Fertig</button></div></div>`;
  },
  buch() {
    const e = { buch: '', von: '', bis: '', text: '', ...sicht.e };
    return `<div class="seite"><div class="kopf"><button class="rund" data-a="kind" data-v="${sicht.k}" aria-label="Zurück">${ik('rück')}</button><h1>Lesetagebuch</h1></div><div class="karte form" id="tagebuch">
<label>Wie heißt das Buch?<input id="t_buch" value="${esc(e.buch)}"></label><div class="zwei"><label>Von Seite<input id="t_von" inputmode="numeric" value="${esc(e.von)}"></label><label>Bis Seite<input id="t_bis" inputmode="numeric" value="${esc(e.bis)}"></label></div>
<label>Was ist passiert? Erzähle in 3 bis 4 Sätzen.<textarea id="t_text" spellcheck="false">${esc(e.text)}</textarea></label><p>Satzanfänge, die helfen: Zuerst …, Danach …, Plötzlich …, Das passiert, weil …</p>
<ul class="prüf" id="prüf"></ul><button class="haupt" data-a="buchok" id="buchok">Eintragen</button></div></div>`;
  },
  schranke() { return `<div class="seite" style="max-width:520px"><div class="kopf"><button class="rund" data-a="heim" aria-label="Zurück">${ik('rück')}</button><h1>Für Eltern</h1></div><form class="karte form" id="tor"><label>Kurze Kontrolle: Wie viel ist ${sicht.x} · ${sicht.y}?<input id="torwert" inputmode="numeric" autocomplete="off"></label><p id="torinfo" role="status"></p><button class="haupt">Öffnen</button></form></div>`; },
  zugang() {
    const l = sicht.liste, wer = (z, x) => `<button data-a="zprofil" data-v="${z.id}|${x}" aria-pressed="${z.kinder.includes(x)}">${esc(name(x))}</button>`;
    return `<div class="eltern"><div class="seite"><div class="kopf"><button class="rund" data-a="heim" aria-label="Zurück">${ik('rück')}</button><h1>Für Eltern</h1></div>
<div class="tabs">${KIDS.map(x => `<button data-a="tab" data-v="${x}" aria-pressed="false">${esc(name(x))}</button>`).join('')}<button data-a="zugang" aria-pressed="true">Zugänge</button></div>
<p>Jeder Zugang öffnet nur die Profile, die du hier freigibst. Der Bereich „Für Eltern“ bleibt bei dir.</p>
<h2>Neuer Zugang</h2><form class="form" id="zneu" style="max-width:520px"><label>Anmeldename<input id="z_name" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="20" required></label>
<div class="schrank" role="group" aria-label="Profile">${KIDS.map(x => `<button type="button" data-a="zwahl" data-v="${x}" aria-pressed="${sicht.wahl.includes(x)}">${esc(name(x))}</button>`).join('')}</div><button class="haupt" id="z_ok">Zugang anlegen</button></form><p id="z_info" role="status" style="margin-top:12px;font-weight:700">${esc(sicht.info || '')}</p>
<h2>Vergebene Zugänge</h2>${!l ? '<p>Wird geladen …</p>' : !l.length ? '<p>Noch keine. Auf Geräten der Kinder meldest du dich am besten nicht mit deinem eigenen Zugang an.</p>' : l.map(z => `<div class="zugang"><div><b>${esc(z.name)}</b> ${z.aktiv ? '' : '(gesperrt)'}<br>Passwort: <code>${esc(z.passwort)}</code></div><div class="schrank">${KIDS.map(x => wer(z, x)).join('')}</div><div class="schrank"><button data-a="zsperre" data-v="${z.id}">${z.aktiv ? 'Sperren' : 'Wieder freigeben'}</button><button data-a="zpass" data-v="${z.id}">Neues Passwort</button><button data-a="zweg" data-v="${z.id}">${sicht.weg === z.id ? 'Wirklich löschen? Der Lernstand bleibt.' : 'Löschen'}</button></div></div>`).join('')}</div></div>`;
  },
  eltern() {
    const k = sicht.k, st = stand(k), z = s => bereich(st, k, s);
    const zeile = s => { const b = z(s), h = b.h.slice(-10), a = [2, 1, 0].map(o => h.filter(x => x[0] === o).length); return `<div class="ber"><div><b>${B[s].n}</b><small>${einschätzung(b)}${b.h.length ? `, zuletzt ${b.h.at(-1)[2].split('-').reverse().slice(0, 2).join('.')}.` : ''}</small></div><div><div class="anteil" role="img" aria-label="${a[0]} allein, ${a[1]} mit Hilfe, ${a[2]} noch nicht">${h.length ? `<i style="width:${a[0] * 100 / h.length}%;background:#2c8a4b"></i><i style="width:${a[1] * 100 / h.length}%;background:#ffc83d"></i><i style="width:${a[2] * 100 / h.length}%;background:#d8442f"></i>` : ''}</div><small>${h.length ? `${a[0]} allein, ${a[1]} mit Hilfe, ${a[2]} noch nicht` : 'noch keine Aufgaben'}</small></div><select id="st_${s}" data-stufe="${s}" aria-label="Stufe ${B[s].n}">${[1, 2, 3].map(l => `<option value="${l}" ${b.l === l ? 'selected' : ''}>Stufe ${l}</option>`).join('')}</select><button data-a="fokus" data-v="${s}" aria-pressed="${!!b.f}">${b.f ? 'Schwerpunkt' : 'Öfter üben'}</button></div>`; };
    const ids = Object.keys(PLAN[k].s), le = einträge[k];
    return `<div class="eltern"><div class="seite"><div class="kopf"><button class="rund" data-a="heim" aria-label="Zurück">${ik('rück')}</button><h1>Für Eltern</h1><claude-share></claude-share></div>
<div class="tabs">${KIDS.map(x => `<button data-a="tab" data-v="${x}" aria-pressed="${x === k}">${esc(name(x))}</button>`).join('')}${Z() ? '<button data-a="zugang" aria-pressed="false">Zugänge</button>' : ''}</div>
<p>Der Balken zeigt die letzten zehn Aufgaben. Die App hebt die Stufe erst an, wenn ${PLAN[k].auf === 4 ? 'vier' : 'fünf'} Aufgaben hintereinander ohne Hilfe gelingen, verteilt auf mindestens zwei Tage.</p>
${!klein(k) && wochen() ? `<p style="margin-top:10px"><b>Noch ${wochen()} Wochen bis zum Probeunterricht (1. bis 3. Juni 2027).</b> Geprüft werden Deutsch und Mathematik. Den Kindern zeigt die App diese Frist nicht.</p>` : ''}
<div class="form" style="max-width:340px;margin-top:16px"><label>Name in der App<input id="e_name" value="${esc(st.name)}" maxlength="20"></label></div>
<h2>Mathe</h2>${ids.filter(s => B[s].f === 'm').map(zeile).join('')}<h2>Deutsch</h2>${ids.filter(s => B[s].f === 'd').map(zeile).join('')}${ids.includes('hsu') ? `<h2>HSU</h2>${zeile('hsu')}` : ''}
${klein(k) ? '' : `<h2>Lesetagebuch</h2>${le ? le.length ? le.map(x => `<div class="eintrag"><b>${esc(x.d.split('-').reverse().join('.'))}: ${esc(x.buch)}</b>, Seite ${esc(x.von)} bis ${esc(x.bis)}\n${esc(x.text)}</div>`).join('') : '<p>Noch keine Einträge.</p>' : '<p>Einträge werden geladen …</p>'}`}
<h2>Lernstand für ChatGPT</h2><p>Kopiere diesen Text in ChatGPT, damit die täglichen Tests zum Üben in der App passen.</p><textarea id="bericht" readonly>${esc(bericht(k))}</textarea><p style="margin-top:10px"><button class="haupt" data-a="kopiere">Text kopieren</button> <span id="kopiert" role="status"></span></p>
<h2>Gemeinsame Belohnung</h2><p>Bisher ${bretter() === 1 ? 'ist 1 Brett' : `sind ${bretter()} Bretter`} zusammengekommen. Alle Kinder sammeln für dasselbe Ziel.</p><div class="form" style="max-width:520px;margin-top:10px"><label>Was gibt es dann?<input id="e_text" value="${esc(ziel.text)}" placeholder="zum Beispiel ein Pizzaabend" maxlength="60"></label><label>Ab wie vielen Brettern?<input id="e_n" inputmode="numeric" value="${ziel.n || ''}"></label></div>
<h2>Töne</h2><button class="neben" data-a="leise">${LS.get('leise', false) ? 'Klänge einschalten' : 'Klänge ausschalten'}</button>${window.abmelden ? ' <button class="neben" data-a="abmelden">Auf diesem Gerät abmelden</button>' : ''}</div></div>`;
  }
};
// Probeunterricht Gymnasium und Realschule in Bayern: 1. bis 3. Juni 2027. Nur für Eltern sichtbar.
const PRÜFUNG = new Date(2027, 5, 1), wochen = () => Math.max(0, Math.floor((PRÜFUNG - new Date()) / 6048e5));
function einschätzung(b) { const h = b.h.slice(-10), a = h.filter(x => x[0] === 2).length; return h.length < 4 ? 'noch zu wenig Aufgaben' : h.length >= 8 && a >= 8 && new Set(h.map(x => x[2])).size > 2 ? 'zurzeit sicher' : a / h.length >= .6 ? 'wird sicherer' : 'braucht Übung'; }
function bericht(k) {
  const st = stand(k), ids = Object.keys(PLAN[k].s).filter(s => st.s[s]?.h.length), d = Object.entries(st.d).filter(([t]) => t >= vorTagen(6));
  return `Lernstand aus der Lern-App: ${st.name}, ${PLAN[k].klasse}. Klasse, ${tag().split('-').reverse().join('.')}\nLerntage in den letzten 7 Tagen: ${d.filter(x => x[1].m || x[1].r).length}, Leseeinträge: ${d.filter(x => x[1].r).length}\n${!klein(k) && wochen() ? `Ziel: Probeunterricht 1. bis 3. Juni 2027, noch ${wochen()} Wochen\n` : ''}\nJe Bereich die letzten bis zu 10 Aufgaben (Stufe 1 leicht bis 3 schwer):\n` + (ids.map(s => { const b = st.s[s], h = b.h.slice(-10); return `- ${B[s].n}: Stufe ${b.l}, ${h.filter(x => x[0] === 2).length} allein, ${h.filter(x => x[0] === 1).length} mit Hilfe, ${h.filter(x => !x[0]).length} noch nicht (${einschätzung(b)})`; }).join('\n') || '- Noch keine Aufgaben bearbeitet.') + '\n\nBitte richte die nächsten Aufgaben danach aus. Einzelne Ergebnisse nicht als dauerhafte Stärke oder Schwäche werten.';
}

/* ---------- Ansichten und Bedienung ---------- */
let sicht = { n: 'start' };
function zeichne() {
  const f = document.activeElement, id = f?.id, p = id === 'blitz' ? f.selectionStart : null;
  app.innerHTML = V[sicht.n](); document.documentElement.style.background = sicht.n === 'eltern' ? '#fff' : '';
  if (id === 'blitz') { const el = document.getElementById('blitz'); if (el) { el.focus(); el.setSelectionRange(p, p); } }
  if (sicht.n === 'buch') buchPrüfen();
}
function geh(s) { still(); sicht = s; zeichne(); scrollTo(0, 0); vorlesen(); }
async function ladeEinträge(k) {
  let l = LS.get('lesen_' + k, []);
  if (db) try { const q = await db.collection(`kinder/${k}/lesen`).orderBy('d', 'desc').limit(30).get(); const da = new Set(q.docs.map(x => x.id)); l = q.docs.map(x => x.data()).concat(l.filter(x => !da.has(x.d))).sort((a, b) => a.d < b.d ? 1 : -1); } catch {}
  einträge[k] = l; return l;
}
const buchLesen = () => { const w = i => document.getElementById('t_' + i); return { buch: w('buch').value.trim(), von: w('von').value.trim(), bis: w('bis').value.trim(), text: w('text').value }; };
function buchPrüfen() {
  const e = buchLesen(), sä = (e.text.match(/[^.!?]+[.!?]+/g) || []).map(s => s.trim()).filter(s => s.split(/\s+/).length > 2), n = +e.bis - +e.von + 1;
  const c = [[!!e.buch, 'Der Buchtitel steht da.'], [e.bis !== '' && n >= 10 && n < 1000, `10 Seiten gelesen${e.bis !== '' && n > 0 && n < 1000 ? ` (${n})` : ''}`], [sä.length >= 3, `Mindestens 3 ganze Sätze (${sä.length})`], [sä.length > 0 && sä.every(s => /^[„"»]?[A-ZÄÖÜ]/.test(s)) && /[.!?][“"«]?\s*$/.test(e.text), 'Jeder Satz beginnt groß und endet mit einem Satzzeichen.']];
  document.getElementById('prüf').innerHTML = c.map(([ok, t]) => `<li class="${ok ? 'ok' : ''}">${t}</li>`).join('');
  document.getElementById('buchok').disabled = !(c[0][0] && c[1][0] && c[2][0]); return e;
}
const TU = {
  heim() { geh({ n: 'start' }); }, kind(v) { geh({ n: 'kind', k: v }); }, frei() { geh({ n: 'frei', k: sicht.k }); },
  ton() { LS.set('ton_' + sicht.k, !ton(sicht.k)); zeichne(); }, leise() { LS.set('leise', !LS.get('leise', false)); zeichne(); },
  mission() { if (mis && !mis.frei && mis.d === tag() && mis.kids.length === 1 && mis.kids[0] === sicht.k) { lade(); geh({ n: 'spiel' }); } else starte({ kids: [sicht.k], items: wähle(sicht.k, PLAN[sicht.k].n) }); },
  team() { if (mis && mis.d === tag() && mis.kids.length > 1) { lade(); geh({ n: 'spiel' }); return; } const a = wähle(GROSSE[0], 5), b = wähle(GROSSE[1], 5); starte({ kids: [...GROSSE], items: a.flatMap((x, i) => [x, b[i]]) }); },
  'übe'(v) { starte({ kids: [sicht.k], frei: v, items: [0, 1, 2, 3, 4].slice(0, v === 'lesen' ? 2 : 5).map(i => aufgabe(sicht.k, v, i)) }); },
  pause() { const k = mis.kids; if (mis.frei) { mis = null; merken(); } geh(k.length > 1 ? { n: 'start' } : { n: 'kind', k: k[0] }); },
  lies() { sprich(text(akt.st)); }, hilfe() { akt.hilfe = true; if (akt.st.t === 'blitz') akt.phase = 'bereit'; zeichne(); if (ton(it().kid)) sprich(akt.st.hint); },
  wahl(v) { prüfe(+v); }, ok() { if (voll()) prüfe(); }, weiter() { weiter(); }, z(v) { taste(v); },
  feld(v) { akt.an = +v; zeichne(); }, zelle(v) { akt.an = v.split('_').map(Number); zeichne(); },
  gross(v) { akt.ein[v] = !akt.ein[v]; akt.falsch = akt.falsch.filter(x => x !== +v); zeichne(); },
  komma(v) { const l = akt.ein.k, i = l.indexOf(+v); i < 0 ? l.push(+v) : l.splice(i, 1); zeichne(); }, ende(v) { akt.ein.e = v; zeichne(); },
  silbe(v) { const l = akt.ein, i = l.indexOf(+v); i < 0 ? l.push(+v) : l.splice(i, 1); zeichne(); },
  tile(v) { akt.ein.push(+v); zeichne(); }, 'zurück'(v) { akt.ein.splice(+v, 1); zeichne(); },
  blitz() { const m = akt; akt.phase = 'zeigen'; zeichne(); setTimeout(() => { if (akt !== m || akt.phase !== 'zeigen') return; akt.phase = 'tippen'; zeichne(); document.getElementById('blitz')?.focus(); }, akt.st.ms); },
  tier(v) { ereignis(sicht.k, { t: 'set', f: 'tier', v }); zeichne(); }, acc(v) { ereignis(sicht.k, { t: 'set', f: 'acc', v }); zeichne(); },
  async buch() { const k = sicht.k; sicht = { n: 'buch', k, e: LS.get('entwurf_' + k, null)?.d === tag() ? LS.get('entwurf_' + k) : {} }; const leer = !sicht.e.d; geh(sicht); const l = await ladeEinträge(k), h = l.find(x => x.d === tag()); if (leer && sicht.n === 'buch' && sicht.k === k && !document.getElementById('t_buch').value && !document.getElementById('t_text').value) { sicht.e = h || { buch: l[0]?.buch || '', von: l[0]?.bis ? String(+l[0].bis + 1) : '' }; zeichne(); } },
  buchok() {
    const k = sicht.k, e = { ...buchPrüfen(), d: tag() }, vor = bretter(), l = LS.get('lesen_' + k, []).filter(x => x.d !== e.d); l.unshift(e); LS.set('lesen_' + k, l.slice(0, 60));
    notizen.push({ p: `kinder/${k}/lesen/${e.d}`, v: e }); LS.set('notizen', notizen); LS.set('entwurf_' + k, null); notizenSichern();
    if (!stand(k).d[tag()]?.r) ereignis(k, { t: 'r' }); const nach = bretter(); kling(true);
    geh(nach > vor ? { n: 'ziel', kids: [k], buch: 1, plus: nach - vor, teil: TEILE.find(t => vor < t[0] && nach >= t[0])?.[1] || '' } : { n: 'kind', k });
  },
  schranke() { geh({ n: 'schranke', x: 13 + Math.floor(Math.random() * 6), y: 14 + Math.floor(Math.random() * 5) }); },
  abmelden() { window.abmelden(); },
  zugang() { geh({ n: 'zugang', wahl: [], liste: null }); ztun(async () => ''); },
  zwahl(v) { const n = document.getElementById('z_name').value; sicht.wahl = sicht.wahl.includes(v) ? sicht.wahl.filter(x => x !== v) : [...sicht.wahl, v]; zeichne(); document.getElementById('z_name').value = n; },
  zprofil(v) { const [id, k] = v.split('|'), z = sicht.liste.find(x => x.id === id), neu = z.kinder.includes(k) ? z.kinder.filter(x => x !== k) : [...z.kinder, k]; ztun(() => Z().ändern(id, { kinder: neu }).then(() => 'Gespeichert.')); },
  zsperre(v) { const z = sicht.liste.find(x => x.id === v); ztun(() => Z().ändern(v, { aktiv: !z.aktiv }).then(() => z.aktiv ? `${z.name} ist gesperrt.` : `${z.name} ist wieder frei.`)); },
  zpass(v) { const z = sicht.liste.find(x => x.id === v); ztun(() => Z().neuesPasswort(z).then(p => `Neues Passwort für ${z.name}: ${p}`)); },
  zweg(v) { const z = sicht.liste.find(x => x.id === v); if (sicht.weg !== v) { sicht.weg = v; zeichne(); return; } ztun(() => Z().löschen(z).then(() => `${z.name} ist gelöscht.`)); },
  tab(v) { geh({ n: 'eltern', k: v }); ladeEinträge(v).then(ruhig); },
  fokus(v) { ereignis(sicht.k, { t: 'ber', s: v, f: !bereich(stand(sicht.k), sicht.k, v).f }); zeichne(); },
  async kopiere() { const t = document.getElementById('bericht'), m = document.getElementById('kopiert'); try { await navigator.clipboard.writeText(t.value); m.textContent = 'Kopiert.'; } catch { t.focus(); t.select(); m.textContent = 'Der Text ist markiert, bitte von Hand kopieren.'; } }
};
let zlauf = false;
async function ztun(f) {
  if (zlauf) return; zlauf = true; const s = sicht; let t; s.weg = null;
  try { t = await f(); s.gut = true; } catch (e) { t = e?.text || 'Das hat nicht geklappt. Bitte prüfe die Internetverbindung und versuch es noch einmal.'; s.gut = false; }
  try { s.liste = await Z().liste(); } catch { s.liste ??= []; t = t || 'Die Zugänge konnten nicht geladen werden.'; }
  zlauf = false; if (sicht === s) { const n = document.getElementById('z_name')?.value; s.info = t; zeichne(); if (!s.gut) document.getElementById('z_name').value = n || ''; }
}
app.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) TU[b.dataset.a](b.dataset.v); });
app.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'zneu') { const n = document.getElementById('z_name').value, w = [...sicht.wahl]; ztun(async () => { const z = await Z().anlegen(n, w); sicht.wahl = []; return `Zugang angelegt. Anmeldename: ${z.name}, Passwort: ${z.passwort}`; }); } else if (+document.getElementById('torwert').value === sicht.x * sicht.y) TU.tab(KIDS[0]); else document.getElementById('torinfo').textContent = 'Das stimmt noch nicht.'; });
app.addEventListener('input', e => {
  if (e.target.id === 'blitz') { akt.ein = e.target.value; app.querySelector('[data-a=ok]').disabled = !voll(); }
  else if (sicht.n === 'buch') { sicht.e = { ...buchPrüfen(), d: tag() }; LS.set('entwurf_' + sicht.k, sicht.e); }
});
app.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.stufe) ereignis(sicht.k, { t: 'ber', s: t.dataset.stufe, l: +t.value });
  else if (t.id === 'e_name') { ereignis(sicht.k, { t: 'set', f: 'name', v: t.value.trim() || NAME[sicht.k] }); app.querySelector('.tabs [aria-pressed=true]').textContent = name(sicht.k); }
  else if (t.id === 'e_text' || t.id === 'e_n') { ziel = { text: document.getElementById('e_text').value.trim(), n: Math.max(0, parseInt(document.getElementById('e_n').value) || 0) }; LS.set('ziel', ziel); notizen.push({ p: 'gemeinsam/ziel', v: ziel }); LS.set('notizen', notizen); notizenSichern(); }
});
addEventListener('keydown', e => {
  if (sicht.n !== 'spiel' || !akt || e.ctrlKey || e.metaKey) return;
  if (/^\d$/.test(e.key) && ['num', 'col'].includes(akt.st.t)) taste(e.key);
  else if (e.key === 'Backspace' && ['num', 'col'].includes(akt.st.t)) taste('<');
  else if (e.key === 'Enter' && (e.target === document.body || e.target.id === 'blitz')) akt.fertig ? weiter() : TU.ok();
});

const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ sicht, mis, akt }));
function los(d) {
  mis = d?.mis || LS.get('mission', null); if (mis && mis.d !== tag()) mis = null;
  if (d?.sicht && (d.sicht.n !== 'spiel' || (mis && d.akt))) { sicht = d.sicht; if (sicht.n === 'spiel') { akt = d.akt; if (akt.phase === 'zeigen') akt.phase = 'bereit'; } }
  zeichne(); verbinden();
}
hot?.ready ? hot.ready(los) : los(hot?.data);
}
