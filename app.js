// Ablauf, Speichern und Anpassung des Niveaus.
{
const { gen, B, PLAN, HSU } = Inhalt, { THEMA, ANLASS, anlass, knopf } = Bilder;
const KIDS = KINDER.map(k => k.id), NAME = Object.fromEntries(KINDER.map(k => [k.id, k.name])), GROSSE = KIDS.filter(k => PLAN[k].klasse === 4), klein = k => PLAN[k].klasse === 1;
const app = document.getElementById('app');
let ICH = KIDS; const fremd = {}, fremdName = {}; // ICH: Profile, die dieser Zugang öffnen darf. fremd: Punkte der anderen Kinder, nur Summe, Zeitpunkte und Name.
const Z = () => window.Zugang; // nur in der Online-Fassung für den Admin vorhanden
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LS = { get(k, d) { try { return JSON.parse(localStorage.getItem('bh_' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('bh_' + k, JSON.stringify(v)); } catch {} } };
const tag = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const vorTagen = n => { const d = new Date(); d.setDate(d.getDate() - n); return tag(d); };
const spaeter = (t, n) => { const [j, m, d] = t.split('-').map(Number); return tag(new Date(j, m - 1, d + n)); };
const th = k => PLAN[k].thema;
const kopie = o => JSON.parse(JSON.stringify(o));
const IK = { stern: '<path fill="currentColor" stroke="none" d="M12 1.500 L15.200 8.200 L22.500 9.100 L17.100 14.100 L18.500 21.400 L12 17.800 L5.500 21.400 L6.900 14.100 L1.500 9.100 L8.800 8.200Z"/>', pokal: '<path fill="currentColor" stroke="none" d="M6 2 H18 V9 Q18 15 13.500 15.500 V19 H17 V22 H7 V19 H10.500 V15.500 Q6 15 6 9Z"/><path stroke-width="2" d="M6 4 H2.500 Q2.500 10 6.500 10.500 M18 4 H21.500 Q21.500 10 17.500 10.500"/>', haken: '<circle cx="12" cy="12" r="11" style="fill:#2fa52f;stroke:none"/><path style="stroke:#fff;stroke-width:3" d="M7 12.500 L10.500 16 L17 8.500"/>', zu: '<path d="M6 6 L18 18 M18 6 L6 18"/>', rück: '<path d="M15 5 L8 12 L15 19"/>', ohr: '<path d="M4 9 H8 L13 5 V19 L8 15 H4Z M16.500 9 Q19 12 16.500 15 M19 6 Q24 12 19 18"/>', stumm: '<path d="M4 9 H8 L13 5 V19 L8 15 H4Z M17 9 L22 15 M22 9 L17 15"/>' };
const ik = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${IK[n]}</svg>`;

/* ---------- Lernstand: jede Antwort ist ein Ereignis, das genau einmal zählt ---------- */
const neu = k => ({ v: 1, name: NAME[k], tier: PLAN[k].tier, acc: '', s: {}, d: {}, seen: [] });
const bereich = (st, k, s) => st.s[s] || { l: PLAN[k].s[s].l, h: [], n: [0, 0, 0], c: 0, f: false };
function anwenden(st, k, e) {
  if (st.seen.includes(e.i)) return;
  st.seen.push(e.i); if (st.seen.length > 400) st.seen = st.seen.slice(-400);
  if (e.t === 'a') {
    const b = kopie(bereich(st, k, e.s)), alt = e.w ? b.h.findLastIndex(x => x[0] === 0) : -1;
    // Eine Frage, die erst in einer Wiederholung gelingt, ersetzt ihren Fehlversuch und trägt an vierter Stelle eine 1.
    if (alt >= 0) { b.h[alt] = [1, e.l, e.d, 1]; b.n[0]--; b.n[1]++; }
    else { b.h.push(e.w ? [1, e.l, e.d, 1] : [e.o, e.l, e.d]); b.h = b.h.slice(-14); b.n[e.o]++; }
    if (e.l === b.l && !e.w) {
      b.c = Math.min(14, b.c + 1);
      const z = b.h.slice(-b.c), up = PLAN[k].auf, u = z.slice(-up), d = z.slice(-4);
      // Aufstieg nur bei selbstständigen Lösungen an mindestens zwei Tagen
      if (u.length === up && u.every(x => x[0] === 2) && new Set(u.map(x => x[2])).size > 1 && b.l < 3) { b.l++; b.c = 0; }
      else if (d.length === 4 && d.filter(x => x[0] === 0 || x[3]).length > 2 && b.l > 1) { b.l--; b.c = 0; }
    }
    if (e.v) b.v = [...(b.v || []).filter(x => x !== e.v), e.v].slice(-600); // schon gesehene feste Aufgaben, die letzte hinten
    st.s[e.s] = b;
    if (e.f && !e.w) fehler(st, e);
  }
  else if (e.t === 'pr') {
    const { f, n, z, m, g, b, a, l } = e; st.pr = [...(st.pr || []), { d: e.d, f, n, z, m, g, b, a }].slice(-16); st.prn = { ...st.prn, [f]: n + 1 }; st.prf = (st.prf || '').replace(f, '');
    for (const x of e.x) fehler(st, { o: 0, s: 'p' + f, l, d: e.d, f: x });
  }
  else if (e.t === 'fweg') st.f = (st.f || []).filter(x => x.i !== e.f);
  else if (e.t === 'p') { st.p = (st.p || 0) + e.n; const d = st.d[e.d] = { ...(st.d[e.d] || {}) }; d.p = (d.p || 0) + e.n; if (e.s) d.g = [...(d.g || []), e.s]; st.log = [{ d: e.d, n: e.n, w: e.w }, ...(st.log || [])].slice(0, 12); if (e.z) st.zp = [...(st.zp || []), `${e.z}:${e.n}`]; }
  else if (e.t === 'm' || e.t === 'r' || e.t === 't' || e.t === 'u') { const d = st.d[e.d] = { ...(st.d[e.d] || {}) }; d[e.t] = (d[e.t] || 0) + 1; }
  else if (e.t === 'set') st[e.f] = e.v;
  else if (e.t === 'ber') { const b = kopie(bereich(st, k, e.s)); if ('l' in e) { b.l = e.l; b.c = 0; } if ('f' in e) b.f = e.f; st.s[e.s] = b; }
}
// Fehlertraining: Eine falsch gelöste Frage kommt nach 3 Tagen wieder und, wenn sie dann allein gelingt, noch einmal nach 14 Tagen. Danach sitzt sie.
// Jeder Eintrag: i Kennung der Frage, s Bereich, l Stufe, k Nummer, r Startwert, d fällig ab, z wie oft sie schon allein gelang.
function fehler(st, e) {
  const alt = (st.f || []).find(x => x.i === e.f.i), rest = (st.f || []).filter(x => x !== alt);
  if (e.o === 0) st.f = [...rest, { i: e.f.i, s: e.s, l: e.l, k: e.f.k, r: e.f.r, ...(e.f.v ? { v: e.f.v } : {}), d: spaeter(e.d, 3), z: 0 }].slice(-150);
  else if (alt && e.d >= alt.d) {
    if (e.o === 1) st.f = [...rest, { ...alt, d: spaeter(e.d, 3) }];
    else if (alt.z) { st.f = rest; st.fg = (st.fg || 0) + 1; }
    else st.f = [...rest, { ...alt, z: 1, d: spaeter(e.d, 14) }];
  }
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
let db = null, speicher = 'warte', notizen = LS.get('notizen', []).filter(n => n.p.startsWith('konten/')), einträge = {};
async function sichern(k) {
  if (!db || !bereit[k] || läuft[k] || !offen[k].length) return;
  läuft[k] = true; const teil = [...offen[k]], doc = falten(k, teil);
  try {
    await db.doc('kinder/' + k).set(doc); if (db.rolle) await db.doc('punkte/' + k).set({ p: doc.p || 0, n: doc.name || NAME[k], zp: doc.zp || [] });
    basis[k] = doc; offen[k] = offen[k].filter(e => !teil.includes(e)); LS.set('st_' + k, doc); LS.set('of_' + k, offen[k]); delete cache[k]; status('ok');
  } catch { status('fehler'); setTimeout(() => sichern(k), 20000); läuft[k] = false; return; }
  läuft[k] = false; if (offen[k].length) sichern(k);
}
let schreibt = false;
async function notizenSichern() {
  if (schreibt) return; schreibt = true;
  while (db && notizen.length) { const n = notizen[0]; try { await db.doc(n.p).set(n.v); } catch { status('fehler'); setTimeout(notizenSichern, 20000); break; } notizen = notizen.filter(x => x !== n); LS.set('notizen', notizen); }
  schreibt = false;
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
    for (const k of KIDS) if (!ICH.includes(k)) db.doc('punkte/' + k).onSnapshot(s => { if (s.exists) { fremd[k] = s.data(); fremdName[k] = s.data().n; ruhig(); } }, () => {});
    zeichne();
  }
  for (const k of ICH) db.doc('kinder/' + k).onSnapshot(s => {
    if (s.metadata.fromCache || s.metadata.hasPendingWrites) return;
    clearTimeout(uhr);
    basis[k] = s.exists ? { ...neu(k), ...kopie(s.data()) } : neu(k); LS.set('st_' + k, basis[k]); delete cache[k];
    bereit[k] = true; zugängeOrdnen(); status('ok'); sichern(k); ruhig();
  }, aus);
  const lies = (p, f) => db.doc(p).onSnapshot(s => { if (s.metadata.fromCache || s.metadata.hasPendingWrites || notizen.some(n => n.p === p)) return; f(s.exists ? kopie(s.data()) : null); ruhig(); }, aus);
  for (const id of KONTEN) lies('konten/' + id, v => { konten[id] = { ...LEER, ...v }; geladen[id] = true; LS.set('k_' + id, konten[id]); });
  notizenSichern();
  if (db.rolle) { for (const k of ICH) if (!sterne(k)) db.doc(`kinder/${k}/lesen/training`).onSnapshot(s => { if (s.metadata.fromCache || s.metadata.hasPendingWrites) return; trAblage[k] = s.exists ? s.data().s : null; if (!db.rolle.admin && trAblage[k]) trSchlüssel[k] = trAblage[k]; trainingÖffnen(); }, () => {}); trainingLaden(); }
}
// Jeder Zugang gehört zu genau einem Kind. Öffnet der Admin die App, wird das bei älteren Zugängen berichtigt. Was nicht eindeutig ist, steht auf seiner Startseite.
let doppelt = [], geordnet = false;
async function zugängeOrdnen() {
  if (geordnet || !db?.rolle?.admin || !Z() || !ICH.every(k => bereit[k])) return; geordnet = true;
  try {
    const namen = Object.fromEntries(ICH.map(k => [k, name(k)]));
    for (const z of await Z().liste()) if (z.kinder.length > 1) { const k = Z().eigenes(z.name, namen); if (k && z.kinder.includes(k)) await Z().ändern(z.id, { kinder: [k] }); else doppelt.push(z); }
    ruhig();
  } catch { geordnet = false; }
}
// Nur Ansichten neu zeichnen, in denen niemand gerade tippt oder rechnet
const ruhig = () => { if (['start', 'kind', 'konto', 'eltern', 'punkte'].includes(sicht.n) && !(app.contains(document.activeElement) && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))) zeichne(); };

// Punktekonten: erspielte Punkte der Kinder plus Buchungen der Eltern
const KONTEN = [...new Set(KINDER.map(k => k.konto))], LEER = { start: 0, buch: [] };
const ein = VORGABEN; // Werte, Belohnungen und Bilder stehen fest in vorgaben.js
for (const x of ['b_start', 'ein', ...KONTEN.map(x => 'b_' + x)]) localStorage.removeItem('bh_' + x);
const konten = {}, geladen = {}; for (const id of KONTEN) konten[id] = { ...LEER, ...LS.get('k_' + id, {}) };
const imKonto = id => KIDS.filter(k => PLAN[k].konto === id);
// meldungen.json: Punkte, die im Chat gemeldet werden. n zählt dazu. s ist ein genannter Gesamtstand: Alles davor steckt schon darin, nur Späteres zählt weiter.
let meldungen = LS.get('meldungen', null);
const zeit = m => Date.parse(m.z), vonKonto = id => (meldungen || []).filter(m => m.k === id), gesamtstand = id => vonKonto(id).filter(m => m.s != null).sort((a, b) => zeit(b) - zeit(a))[0];
const gebucht = b => parseInt(b.i.slice(0, -3), 36);
// Der Startstand gilt nur, solange nichts gebucht ist. Buchungen, die sich zu null aufheben, zählen als keine.
const startstand = id => konten[id].start || (konten[id].buch.reduce((n, b) => n + b.n, 0) ? 0 : ein.konten[id].start);
function guthaben(id) {
  const st = gesamtstand(id), ab = st ? zeit(st) : 0, summe = l => l.reduce((n, x) => n + x, 0), punkte = k => ICH.includes(k) ? stand(k) : fremd[k] || {};
  const kinder = imKonto(id).map(k => st ? summe((punkte(k).zp || []).map(x => x.split(':').map(Number)).filter(x => x[0] > ab).map(x => x[1])) : punkte(k).p || 0);
  return (st ? st.s : startstand(id)) + summe(kinder) + summe(konten[id].buch.filter(b => !st || gebucht(b) > ab).map(b => b.n)) + summe(vonKonto(id).filter(m => m.s == null && (!st || zeit(m) > ab)).map(m => m.n));
}
async function meldungenLaden() {
  try {
    const a = await fetch('meldungen.json?t=' + Date.now(), { cache: 'no-store' }); if (!a.ok) return;
    const gesehen = new Set(), l = (await a.json()).filter(m => m && m.i && !gesehen.has(m.i) && gesehen.add(m.i) && zeit(m) && Number.isInteger(m.s ?? m.n));
    if (JSON.stringify(l) !== JSON.stringify(meldungen)) { meldungen = l; LS.set('meldungen', l); ruhig(); }
  } catch {}
}
// Training: PDFs zum Herunterladen. Sie liegen verschlüsselt im öffentlichen Ordner, der Schlüssel jedes Kindes nur in seinem geschützten Bereich in Firestore.
// Der Zugang des Admins öffnet die Schlüssel und legt sie dort ab. training.json und die Dateien erzeugt online/training.mjs.
const training = {}, trSchlüssel = {}, trAblage = {}, trDatei = {}; let trQuelle = null;
const bytes = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
const auf = async (k, b) => new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, k, b.slice(12)));
const aufJson = async (k, t) => JSON.parse(new TextDecoder().decode(await auf(k, bytes(t))));
const trKey = t => crypto.subtle.importKey('raw', bytes(t), 'AES-GCM', false, ['decrypt']);
async function trainingLaden() {
  if (!db?.rolle || !window.crypto?.subtle) return;
  try { const a = await fetch('training.json?t=' + Date.now(), { cache: 'no-store' }); if (a.ok) trQuelle = await a.json(); } catch {}
  if (!trQuelle) return;
  if (db.rolle.admin) try {
    const roh = await crypto.subtle.importKey('raw', new TextEncoder().encode(localStorage.getItem('bh_wer') || ''), 'HKDF', false, ['deriveKey']);
    Object.assign(trSchlüssel, await aufJson(await crypto.subtle.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(32), info: new TextEncoder().encode('levelup-training') }, roh, { name: 'AES-GCM', length: 256 }, false, ['decrypt']), trQuelle.s));
  } catch {}
  trainingÖffnen();
}
async function trainingÖffnen() {
  for (const k of ICH) {
    const s = trSchlüssel[k]; if (!s || !trQuelle?.l[k]) continue;
    if (db.rolle.admin && k in trAblage && trAblage[k] !== s) { trAblage[k] = s; db.doc(`kinder/${k}/lesen/training`).set({ s }).catch(() => { delete trAblage[k]; }); }
    try { const l = await aufJson(await trKey(s), trQuelle.l[k]); if (JSON.stringify(l) !== JSON.stringify(training[k])) { training[k] = l; ruhig(); } } catch {}
  }
}
async function trainingHolen(k, x) {
  if (trDatei[x.f]) return trDatei[x.f];
  const a = await fetch(`training/${x.f}.bin`); if (!a.ok) throw Error(a.status);
  return trDatei[x.f] = new File([await auf(await trKey(trSchlüssel[k]), new Uint8Array(await a.arrayBuffer()))], x.n, { type: 'application/pdf' });
}
// Als App auf dem iPhone oder iPad gibt es keinen Downloadordner, dort öffnet sich das Teilen-Fenster mit „In Dateien sichern“ und „Drucken“.
const alsApp = () => navigator.standalone === true;
const trZeile = (k, x) => `<div class="tr"><span><b>${esc(x.t)}</b><small>vom ${x.d.split('-').reverse().join('.')}, PDF</small></span><button class="neben" data-a="pdf" data-v="${x.f}" aria-label="${esc(x.t)} herunterladen">Herunterladen</button></div>`;
const trainingFeld = k => { const l = training[k] || []; return l.length ? `<div class="karte training"><h2>Training</h2><p>Zum Herunterladen und Ausdrucken.</p>${l.slice(0, 3).map(x => trZeile(k, x)).join('')}${l.length > 3 ? `<details><summary>Ältere (${l.length - 3})</summary>${l.slice(3).map(x => trZeile(k, x)).join('')}</details>` : ''}<p id="tr_info" role="status"></p></div>` : ''; };
const kontoName = id => { const l = imKonto(id); return l.length > 1 ? 'Team ' + l.map(name).join(' & ') : name(l[0]); };
function notiz(p, v) { notizen = notizen.filter(n => n.p !== p); notizen.push({ p, v }); LS.set('notizen', notizen); notizenSichern(); }
// Klasse 1 übt frei und bekommt je Runde einen Stern. Das Team sammelt Punkte mit einer festen Zahl Aufgaben je Woche.
const sterne = k => !!PLAN[k].sterne, kSterne = id => sterne(imKonto(id)[0]);
const EINHEIT = [['Punkt', 'Punkte'], ['Stern', 'Sterne']];
const wort = (n, st) => EINHEIT[+!!st][Math.abs(n) === 1 ? 0 : 1], pt = (n, st) => `${n.toLocaleString('de-DE')} ${wort(n, st)}`;
const wochentage = (zurück = 0) => { const mo = new Date(); mo.setDate(mo.getDate() - (mo.getDay() + 6) % 7 - 7 * zurück); return Array.from({ length: 7 }, (_, i) => { const d = new Date(mo); d.setDate(d.getDate() + i); return tag(d); }); };
const ziel = () => ein.woche, geschafft = k => wochentage().reduce((n, t) => n + (stand(k).d[t]?.m || 0), 0); // je Woche ab Montag
function gutschreiben(k, n, w) { if (n > 0) ereignis(k, { t: 'p', n, w, z: Date.now() }); return Math.max(0, n); }
const naechste = id => [...ein.konten[id].belohnungen].sort((a, b) => a.p - b.p).find(b => b.p > guthaben(id));
const tage = k => Object.values(stand(k).d).filter(d => d.m || d.t || d.u).length;
const name = k => ICH.includes(k) ? stand(k).name || NAME[k] : fremdName[k] || NAME[k];
const figur = (k, c = '', art = 'halb') => `<img class="tier ${c}" src="${ein.konten[PLAN[k].konto].figuren[imKonto(PLAN[k].konto).indexOf(k)]}-${art}.webp" alt="" draggable="false">`;

/* ---------- Mission zusammenstellen ---------- */
function gewicht(k, s) {
  const b = bereich(stand(k), k, s), h = b.h.slice(-6), miss = h.length ? h.reduce((n, x) => n + (x[3] ? .8 : [1, .5, 0][x[0]]), 0) / h.length : .4;
  const letzte = b.h.at(-1)?.[2], pause = !letzte ? 1.5 : letzte === tag() ? .5 : letzte >= vorTagen(2) ? 1 : letzte >= vorTagen(6) ? 1.6 : 2.2;
  let g = PLAN[k].s[s].g * (1 + 2 * miss) * pause * (b.f ? 2.5 : 1);
  if (s === 'lesen' && letzte && letzte >= vorTagen(1)) g *= .1;
  return g;
}
// Feste Aufgaben (Deutsch, HSU, Sachaufgaben): zuerst, was das Kind noch nie hatte, die neueste Lieferung vorneweg. Ist alles schon einmal dran gewesen, kommt das, was am längsten her ist.
function aufgabe(k, s, extra = 0, schon = []) {
  const b = bereich(stand(k), k, s), gesamt = b.n[0] + b.n[1] + b.n[2], a = { kid: k, s, l: b.l, k: gesamt + extra + PLAN[k].versatz + Object.keys(B).indexOf(s) * 7, seed: Math.floor(Math.random() * 1e9) };
  const alle = Inhalt.vorrat(s, b.l); if (!alle) return a;
  const v = alle.filter(x => !schon.some(y => y.s === s && y.v === x.v)), sah = b.v || [], frisch = v.filter(x => !sah.includes(x.v)), neu = Math.max(...frisch.map(x => x.b));
  const wahl = frisch.length ? frisch.filter(x => x.b === neu) : v.sort((x, y) => sah.indexOf(x.v) - sah.indexOf(y.v)).slice(0, Math.max(1, Math.ceil(v.length / 4))), x = wahl[Math.floor(Math.random() * wahl.length)];
  return x ? { ...a, k: x.k, v: x.v } : a;
}
const FACH = { b: 'Buchstaben', l: 'Lesen', m: 'Mathe', d: 'Deutsch', h: 'HSU' };
const kennung = a => { const t = gen(a)[0], x = [a.s, t.story, t.q, t.big, t.pic, t.w, t.s, t.t === 'pick' ? t.opts[t.a] : t.a, t.f?.map(f => f.a), t.haus].join('|'); let h = 5381; for (const c of x) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
// Fällige Fragen aus dem Fehlertraining. Sind im Inhalt neue Fragen dazugekommen, hat sich die Nummer verschoben, dann hilft die Kennung beim Wiederfinden.
function fällig(k, nur, ber, n) {
  const out = [];
  for (const x of (stand(k).f || []).filter(x => x.d <= tag() && (!nur || B[x.s]?.f === nur) && (!ber || x.s === ber)).sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0)) {
    if (out.length >= n) break;
    const a = { kid: k, s: x.s, l: x.l, k: x.k, seed: x.r, v: x.v, f: 1 };
    try { if (PLAN[k].s[x.s] && kennung(a) !== x.i) { a.v = undefined; a.k = Array.from({ length: Math.max(200, Inhalt.vorrat(x.s, x.l)?.length || 0) }, (_, i) => i).find(i => kennung({ ...a, k: i }) === x.i); } } catch { a.k = undefined; }
    if (PLAN[k].s[x.s] && a.k !== undefined) out.push(a); else ereignis(k, { t: 'fweg', f: x.i });
  }
  return out;
}
function wähle(k, n, nur, ber) {
  const ids = Object.keys(PLAN[k].s).filter(s => !B[s].nur && (!ber || s === ber)), out = [], zahl = {}, max = Math.max(2, Math.ceil(n / ids.filter(s => B[s].f === nur).length)), warm = nur ? ids.filter(s => B[s].f === nur).sort((a, b) => gewicht(k, b) - gewicht(k, a))[0] : 'kopf';
  const nimm = s => { out.push(aufgabe(k, s, zahl[s] || 0, out)); zahl[s] = (zahl[s] || 0) + 1; };
  nimm(warm);
  while (out.length < n) {
    const fach = nur ? nur : ids.some(s => B[s].f === 'h') && out.length === n - 1 - (n % 2 ? 0 : 1) ? 'h' : out.length % 2 ? 'd' : 'm';
    const schreib = out.filter(a => PLAN[k].immer?.includes(a.s)).length, muss = fach === 'd' && PLAN[k].immer && schreib < (n > 5 ? 3 : 1);
    const pool = ids.filter(s => B[s].f === fach && (!muss || PLAN[k].immer.includes(s)) && s !== out.at(-1).s && (zahl[s] || 0) < (['lesen', 'sach'].includes(s) ? 1 : max)).map(s => [s, gewicht(k, s) * (zahl[s] ? .35 : 1)]);
    let r = Math.random() * pool.reduce((a, x) => a + x[1], 0); nimm((pool.find(x => (r -= x[1]) <= 0) || pool.at(-1) || [warm])[0]);
  }
  // Bis zu ein Drittel der Runde sind Fragen, die früher einmal falsch waren.
  const alt = fällig(k, nur, ber, Math.round(n / 3)); alt.forEach((a, i) => { out[1 + i * Math.floor((n - 1) / alt.length)] = a; });
  return out;
}
let mis = null;
function starte(m) { mis = { i: 0, extra: 0, out: [], d: tag(), ...m }; merken(); lade(); geh({ n: 'spiel' }); }
// Angefangene Runden bleiben liegen, bis sie fertig sind, je Kind und Bereich eine. Vorher zählt nichts als erledigt.
const platz = (k, f) => `lauf_${k}_${f || 'punkte'}`, merken = () => { LS.set('mission', mis); if (mis) LS.set(platz(mis.kids[0], mis.ber || mis.fach), mis); };
const liegt = (k, f) => { const m = LS.get(platz(k, f), null); try { return m && m.i < m.items.length && m.items.every(a => PLAN[k].s[a.s] && gen(a).length) ? m : null; } catch { return null; } };
function beginne(k, f, ber) { const m = liegt(k, ber || f); if (m) { mis = m; merken(); lade(); geh({ n: 'spiel' }); } else starte({ kids: [k], ...(f ? { fach: f } : {}), ...(ber ? { ber } : {}), items: wähle(k, !f ? ein.fragen : ber ? 8 : klein(k) ? PLAN[k].n : 10, f, ber) }); }

/* ---------- Vorlesen und Töne ---------- */
const ton = k => LS.get('ton_' + k, klein(k));
let claudeTts;
// Vorgelesen wird mit fertigen Tondateien (stimme.js, ton/). Fehlt eine Datei oder das Netz, spricht das Gerät.
const STILLE = 'data:audio/wav;base64,' + btoa('\x52\x49\x46\x46\x44\x03\x00\x00\x57\x41\x56\x45\x66\x6d\x74\x20\x10\x00\x00\x00\x01\x00\x01\x00\x40\x1f\x00\x00\x40\x1f\x00\x00\x01\x00\x08\x00\x64\x61\x74\x61\x20\x03\x00\x00' + '\x80'.repeat(800)), tonDatei = {};
let tonSpieler = null, tonLauf = 0, tonListe = null; // tonListe: Namen aller vorhandenen Dateien
fetch('ton/liste.json').then(a => a.json()).then(l => { tonListe = new Set(l); }).catch(() => {});
// iPhone und iPad erlauben Ton nur auf einem Spieler, der beim Tippen schon einmal lief.
addEventListener('pointerup', () => { if (tonSpieler) return; tonSpieler = new Audio(STILLE); tonSpieler.play().catch(() => {}); }, true);
const tonHolen = t => tonDatei[t] ??= fetch(`ton/${Stimme.datei(t)}.mp3`).then(a => { if (!a.ok) throw 0; return a.blob(); }).then(b => URL.createObjectURL(b)).catch(() => { delete tonDatei[t]; return null; });
// Je Satz eine Liste von Tonstücken. In der 4. Klasse werden Sätze mit seltenen Zahlen aus mehreren Stücken zusammengesetzt.
function tonStücke(text, kl, lösung) {
  if (kl) return Stimme.teile(text).map(x => [x]);
  const da = x => !tonListe || tonListe.has(Stimme.datei(x));
  return Stimme.teile4(text, lösung).map(x => { const g = Stimme.worte(x); return da(g) ? [g] : Stimme.bausteine(x); });
}
async function sprich(text, lösung) {
  still(); const lauf = tonLauf, l = tonStücke(text, sicht.n === 'spiel' && klein(it().kid), lösung), p = tonSpieler ||= new Audio(), pause = n => new Promise(x => setTimeout(x, n));
  l.flat().slice(0, 12).forEach(tonHolen);
  for (let i = 0; i < l.length; i++) {
    try {
      const a = await Promise.all(l[i].map(tonHolen)); if (lauf !== tonLauf) return; if (a.includes(null)) throw 0;
      l[i + 3]?.forEach(tonHolen);
      for (const u of a) { await new Promise((ok, nein) => { p.onended = ok; p.onerror = nein; p.src = u; p.play().catch(nein); }); if (lauf !== tonLauf) return; }
    } catch { if (lauf === tonLauf) geräteStimme(l.slice(i).map(x => x.join(' ')).join(' ')); return; }
    await pause(180); if (lauf !== tonLauf) return;
  }
}
async function geräteStimme(text) {
  text = text.replace(/·/g, ' mal ').replace(/−/g, ' minus ').replace(/__/g, ' Lücke ').replace(/\u202f/g, '');
  const syn = window.speechSynthesis, v = syn?.getVoices().filter(x => /^de/i.test(x.lang));
  if (v?.length) { syn.cancel(); const u = new SpeechSynthesisUtterance(text); u.voice = v.find(x => x.localService) || v[0]; u.lang = u.voice.lang; u.rate = .88; syn.speak(u); return; }
  try { claudeTts ??= await window.claude?.use?.('tts'); if (claudeTts) await claudeTts.speak(text, { rate: .9 }); else hinweisTon(); } catch (e) { if (!/stopped|replaced|interrupt|cancel/i.test(e?.code || '')) hinweisTon(); }
}
const hinweisTon = () => { const el = document.getElementById('tonhinweis'); if (el) el.textContent = 'Vorlesen klappt auf diesem Gerät gerade nicht. Bitte lass dir die Aufgabe vorlesen.'; };
const still = () => { tonLauf++; tonSpieler?.pause(); try { window.speechSynthesis?.cancel(); claudeTts?.stop?.(); } catch {} };
window.speechSynthesis?.getVoices();
let ac; function kling(gut) { if (LS.get('leise', false)) return; try { ac ??= new AudioContext(); const t = ac.currentTime; (gut ? [523, 659, 784] : [330, 294]).forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t + i * .09); g.gain.exponentialRampToValueAtTime(.12, t + i * .09 + .02); g.gain.exponentialRampToValueAtTime(.0001, t + i * .09 + .3); o.connect(g).connect(ac.destination); o.start(t + i * .09); o.stop(t + i * .09 + .32); }); } catch {} }

/* ---------- Eine Aufgabe ---------- */
let akt = null; // {schritte, j, st, ein, versuch, hilfe, ergebnis, fertig}
const leer = s => s.t === 'num' ? s.f.map(() => '') : s.t === 'col' ? s.rows.map(r => Array(r.length).fill('')) : s.t === 'gross' ? s.w.map(() => false) : s.t === 'order' || s.t === 'silben' ? [] : s.t === 'zeichen' ? { k: [], e: '' } : '';
const it = () => mis.items[mis.i];
function lade() { akt = { schritte: gen(it()), j: 0, schlecht: 2 }; schritt(); const k = it().kid; if (ton(k)) for (const a of mis.items.slice(mis.i, mis.i + 2)) for (const s of gen(a).slice(0, 2)) [text(s), s.hint, s.loes].forEach((t, i) => tonStücke(t, klein(k), i === 2).flat().slice(0, 14).forEach(tonHolen)); }
function schritt() {
  const s = akt.schritte[akt.j]; Object.assign(akt, { st: s, versuch: 0, hilfe: it().w > 1, fertig: null, weg: [], falsch: [], an: 0 });
  akt.ein = leer(s);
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
  if (s.t === 'text') { const z = x => { x = x.trim().replace(/\s+/g, ' ').replace(/[.,!]$/, ''); return s.egal ? x.toLowerCase() : x; }; return s.a.some(x => z(x) === z(e)); }
  if (s.t === 'blitz') { const w = e.trim().split(/\s+/), z = s.w.split(' '); akt.falsch = w.length === z.length ? w.filter((x, i) => x !== z[i]) : ['']; return w.join(' ') === s.w; }
}
function voll() {
  const s = akt.st, e = akt.ein;
  return s.t === 'num' ? e.every(x => x !== '') : s.t === 'col' ? e.flat().some(x => x !== '') : s.t === 'gross' ? e.some(Boolean) : s.t === 'order' ? e.length === s.tiles.length : s.t === 'silben' ? e.length > 0 : s.t === 'zeichen' ? !!e.e : s.t === 'blitz' || s.t === 'text' ? !!e.trim() : false;
}
const LOB = ['Genau!', 'Stark!', 'Das sitzt!', 'Gut überlegt!', 'Richtig!', 'Prima gemacht!'];
function prüfe(wahl) {
  if (akt.fertig) return;
  if (richtig(wahl)) {
    const o = akt.versuch || akt.hilfe ? 1 : 2; akt.schlecht = Math.min(akt.schlecht, o); akt.falsch = [];
    akt.fertig = { ok: true, t: o === 2 ? LOB[Math.floor(Math.random() * LOB.length)] : 'Geschafft, du bist drangeblieben!' }; kling(true);
    const m = akt, st = akt.st; setTimeout(() => { if (akt === m && akt.st === st && akt.fertig?.ok && sicht.n === 'spiel') weiter(); }, o === 2 ? 1300 : 2300);
  } else if (akt.versuch === 0 && akt.st.opts?.length !== 2) { // Bei nur zwei Antworten bliebe sonst bloß die richtige übrig
    akt.versuch = 1; akt.hilfe = true; if (wahl !== undefined) akt.weg.push(wahl); kling(false);
    if (akt.st.t === 'blitz') akt.phase = 'bereit';
    if (ton(it().kid)) sprich('Fast! Versuch es noch einmal. ' + akt.st.hint);
  } else { akt.schlecht = 0; akt.fertig = { ok: false, t: 'Das schauen wir uns zusammen an.' }; if (ton(it().kid)) sprich(akt.st.loes, true); }
  zeichne();
}
function weiter() {
  still();
  if (akt.j < akt.schritte.length - 1) { akt.j++; schritt(); zeichne(); vorlesen(); return; }
  const a = it(), o = akt.schlecht;
  if (!a.w) ereignis(a.kid, { t: 'a', s: a.s, o, l: a.l, v: a.v, f: { i: kennung(a), k: a.k, r: a.seed, v: a.v } }); else if (o) ereignis(a.kid, { t: 'a', s: a.s, o: 1, l: a.l, w: 1 });
  if (o) mis.out.push(a.w ? 1 : o);
  // Dieselbe Frage kommt so lange wieder, bis das Kind sie selbst richtig löst. Ab der zweiten Wiederholung steht die Hilfe gleich da.
  else { mis.extra++; mis.items.push({ ...a, w: (a.w || 0) + 1 }); }
  mis.i++;
  if (mis.i >= mis.items.length) {
    let plus = 0;
    const k = mis.kids[0];
    LS.set(platz(k, mis.ber || mis.fach), null);
    if (mis.fach) { ereignis(k, { t: 'u' }); if (sterne(k)) plus = gutschreiben(k, 1, FACH[mis.fach]); }
    else if (geschafft(k) < ziel()) { plus = gutschreiben(k, ein.weg, `Aufgabe ${geschafft(k) + 1}`); ereignis(k, { t: 'm' }); }
    const e = { n: 'ziel', kids: [k], fach: mis.fach, plus, gut: mis.out.filter(x => x === 2).length, drang: mis.out.filter(x => x === 1).length };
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
const okKnopf = () => akt.probe ? '' : `<button class="haupt" data-a="ok" ${voll() ? '' : 'disabled'}>Prüfen</button>`;
function punkte(a, b = 0, feld = 0) { const n = b > 0 ? a + b : a; return `<div class="punkte">${Array.from({ length: Math.max(n, feld) }, (_, i) => `<i class="${i >= n ? 'leer' : b > 0 && i >= a ? 'b' : b < 0 && i >= a + b ? 'x' : ''}"></i>`).join('')}</div>`; }
// Kleine Aufgabenbilder: Der Inhalt nennt sie als Zeichen, gezeigt wird die Tuschezeichnung dazu.
const gemalt = (t, alt = '') => t.replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF]\uFE0F?/gu, z => `<img class="wort" src="bild/wort/${z.codePointAt(0).toString(16)}.webp" alt="${alt}" draggable="false">`);
function körper() {
  const s = akt.st, f = akt.fertig, e = akt.ein; let h = '';
  if (s.story) h += `<div class="story">${s.titel ? `<b>${s.titel}</b>` : ''}${s.story}</div>`;
  h += `<p class="frage">${s.fire ? THEMA[th(it().kid)].fire : s.q}</p>`;
  if (s.pic) h += `<div class="pic">${gemalt(s.pic)}</div>`;
  if (s.punkte) h += punkte(s.punkte, 0, s.punkte > 10 ? 20 : 10);
  if (s.big && !(s.t === 'num' && s.big.endsWith('='))) h += `<div class="gross ${s.big.length > 16 ? 'satz' : ''}">${s.big}</div>`;
  if (s.t === 'pick') {
    const kl = i => akt.weg.includes(i) ? 'weg' : f && i === s.a ? 'ja' : akt.probe && e === i ? 'an' : '';
    h += `<div class="${s.fire ? 'nacht' : 'opts' + (s.lang ? ' lang' : '') + (s.bild ? ' bild' : '')}">${s.opts.map((o, i) => `<button data-a="wahl" data-v="${i}" class="${kl(i)}" ${akt.weg.includes(i) || f ? 'disabled' : ''}>${s.fire ? knopf(th(it().kid), i) + `<span>${esc(o)}</span>` : s.bild ? gemalt(o, `Bild ${i + 1}`) : esc(o)}</button>`).join('')}</div>`;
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
  if (s.t === 'text' && !f) h += `<input class="blitz breit" id="blitz" aria-label="Hier schreiben" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="60" value="${esc(e)}">${okKnopf()}`;
  if (akt.probe) return h;
  if (akt.hilfe && !f) {
    h += `<div class="tipp">${akt.versuch ? '<b>Fast! Versuch es noch einmal.</b><br>' : ''}${s.t === 'blitz' && akt.falsch.length ? akt.falsch[0] === '' ? 'Es fehlt ein Wort oder es ist eines zu viel. ' : `Hier stimmt noch etwas nicht: <b>${esc(akt.falsch.join(', '))}</b><br>` : ''}${s.hint}</div>`;
    if (s.linie) h += `<div class="strahl"><div><i style="left:${s.linie[2] * 100}%"></i><u></u></div><p><span>${s.linie[0]}</span><span>${s.linie[1]}</span></p></div>`;
    if (s.bilder) h += punkte(s.bilder[0], s.bilder[1]);
  }
  if (f) h += `<div class="rück" role="status"><b>${f.t}</b>${f.ok && akt.schlecht === 2 && !s.wort ? '' : s.loes}${f.ok ? '' : '<br>Diese Frage kommt noch einmal. Dann schaffst du sie selbst.'}</div>`;
  h += `<div class="knöpfe">${f ? '<button class="haupt" data-a="weiter">Weiter</button>' : akt.hilfe ? '' : '<button class="neben" data-a="hilfe">Hilfe holen</button>'}</div>`;
  return h;
}

// Der Admin wählt das Passwort selbst oder lässt sich eins vorschlagen.
const pwFeld = id => `<label>Passwort, mindestens 6 Zeichen<input id="${id}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="60" placeholder="Leer lassen, dann wählt die App eins"></label><p class="leise">Bitte kein Passwort nehmen, das ihr schon woanders benutzt. Es steht hier lesbar, damit du es nachschauen kannst.</p><button type="button" class="neben" data-a="zvor" data-v="${id}">Passwort vorschlagen</button>`;

// Fehlt noch ein Name, fragt die Startseite den Admin danach. Namen stehen nie im öffentlichen Code.
const ohneName = () => db?.rolle?.admin && ICH.every(k => bereit[k]) ? ICH.filter(k => name(k) === NAME[k]) : [];
const hinweis = () => { const l = ohneName(); return l.length ? `<form class="karte form namen" id="namen"><h2>${l.length > 1 ? 'Wie heißen die Kinder?' : `Wie heißt das Kind in der ${PLAN[l[0]].klasse}. Klasse?`}</h2>${l.map(k => `<label>${l.length > 1 ? `${esc(NAME[k])}, ${PLAN[k].klasse}. Klasse` : 'Name'}<input data-kind="${k}" maxlength="20" autocomplete="off"></label>`).join('')}<button class="haupt">Speichern</button></form>` : ''; };
const fassung = () => window.FASSUNG ? `<p class="fassung">Version ${window.FASSUNG}</p>` : '';
const zahlwort = (n, a, b) => `${n} ${n === 1 ? a : b}`;
// Wochenübersicht auf der Startseite, nur für den Admin. Jedes Kind steht für sich.
const TAGE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
function wochenblick() {
  if (!db?.rolle?.admin) return '';
  const vor = sicht.vor ? 1 : 0, t = wochentage(vor), heute = tag(), datum = x => x.split('-').reverse().slice(0, 2).map(Number).join('.') + '.';
  const karte = k => {
    const st1 = sterne(k), tage = t.map(x => { const d = stand(k).d[x] || {}; return st1 ? [d.u || 0, 0] : [d.m || 0, d.u || 0]; }), [a, u] = [0, 1].map(i => tage.reduce((n, x) => n + x[i], 0));
    const wert = (n, i) => st1 ? zahlwort(n, 'Übungsrunde', 'Übungsrunden') : i ? zahlwort(n, 'Schulübung', 'Schulübungen') : zahlwort(n, 'Aufgabe', 'Aufgaben');
    return `<button data-a="tab" data-v="${k}"><b>${esc(name(k))}</b><span class="tage">${tage.map((x, i) => `<span class="${t[i] === heute ? 'heute' : t[i] > heute ? 'spaeter' : ''}" role="img" aria-label="${TAGE[i]}: ${t[i] > heute ? 'kommt noch' : x.map((n, j) => n && wert(n, j)).filter(Boolean).join(', ') || 'nichts'}"><small>${TAGE[i].slice(0, 2)}</small><i class="${x[0] ? 'da' : ''}">${x[0] || ''}</i>${st1 ? '' : `<i class="${x[1] ? 'ue' : ''}">${x[1] || ''}</i>`}</span>`).join('')}</span>${(st0 => st0.length ? `<span class="wprobe">${st0.map(x => `Übungsprobe ${FACH[x.f]}: ${x.g} von 30 Punkten`).join('<br>')}</span>` : '')((stand(k).pr || []).filter(x => t.includes(x.d)))}<span class="summe"><span><i class="da"></i>${st1 ? wert(a) : `${a} von ${ziel()} Aufgaben`}</span>${st1 ? '' : `<span><i class="ue"></i>${wert(u, 1)}</span>`}</span></button>`;
  };
  return `<section class="woche" aria-label="Wochenübersicht"><div class="wkopf"><h2>${vor ? 'Letzte Woche' : 'Diese Woche'}</h2><span>${datum(t[0])} bis ${datum(t[6])}</span><button class="klein" data-a="woche">${vor ? 'Diese Woche' : 'Letzte Woche'}</button></div><div class="wkarten">${ICH.map(karte).join('')}</div><p>Tippe auf ein Kind, um den genauen Lernstand zu sehen.</p></section>`;
}
const V = {
  start() {
    const kind = db?.rolle && !db.rolle.admin, a = ein.anlass === 'auto' || !ANLASS[ein.anlass] ? anlass() : ein.anlass;
    return `<div class="start"><div class="bühne"><img class="szene" src="${ein.startbild}" alt="Schulweg mit Schulhaus"></div><div class="titel"><h1 aria-label="LevelUp">${Bilder.logo()}</h1><p>${ANLASS[a]}</p></div>
<div class="wahl">${hinweis()}${doppelt.length ? `<div class="karte namen"><h2>Bitte Zugang zuordnen</h2><p>${esc(doppelt.map(z => z.name).join(', '))}: Hier sind mehrere Kinder eingetragen. Tippe in der Liste das richtige Kind an.</p><button class="haupt" data-a="zugang">Zugänge öffnen</button></div>` : ''}<div class="kinder" style="--n:${ICH.length}">${ICH.map(k => `<button data-a="kind" data-v="${k}">${figur(k)}<b>${esc(name(k))}</b></button>`).join('')}</div>${wochenblick()}
<div class="fuss">${ICH.some(k => !sterne(k)) ? gesamt(ICH.find(k => !sterne(k))) : ''}${kind ? '<button class="klein" data-a="abmelden">Abmelden</button>' : '<button class="verwaltung" data-a="schranke">Verwaltung</button>'}</div><p class="stand" id="stand" role="status">${STAND[speicher]}</p>${fassung()}</div></div>`;
  },
  kind() {
    const k = sicht.k, st = stand(k), kid = PLAN[k].konto, g = guthaben(kid), et = ziel(), m = geschafft(k), st1 = sterne(k), alt = !st1 && liegt(k);
    const fächer = `<div class="fächer">${Object.keys(FACH).filter(f => Object.keys(PLAN[k].s).some(s => B[s].f === f)).map(f => `<button class="${st1 ? 'haupt' : 'neben'}" data-a="fach" data-v="${f}">${FACH[f]}</button>`).join('')}</div>`;
    return `<div class="seite"><div class="kopf"><button class="rund" data-a="heim" aria-label="Zurück zur Startseite">${ik('rück')}</button>${st1 ? '' : `<span class="gruß">${figur(k)}</span>`}<h1>Hallo ${esc(st.name)}!</h1><button class="rund" data-a="ton" aria-label="Automatisch vorlesen ${ton(k) ? 'ausschalten' : 'einschalten'}">${ik(ton(k) ? 'ohr' : 'stumm')}</button></div>${leiste(k)}
<div class="lager${st1 ? '' : ' team'}">${st1 ? `<div class="nische">${figur(k, '', 'ganz')}</div>` : tafel(kid)}<div class="tun">
${st1 ? `<div class="karte"><h2>Was möchtest du üben?</h2>${fächer}<p>Jede Runde hat ${PLAN[k].n} kurze Aufgaben. Wenn alle stimmen, bekommst du einen Stern.</p></div>
<div class="karte konto"><h2>Deine Sterne</h2><p><b class="zahl">${g.toLocaleString('de-DE')}</b> ${wort(g, 1)}</p>${reihe(g)}<button class="neben" data-a="konto" data-v="${kid}">Alle Sterne ansehen</button></div>` : `<div class="karte"><h2>Punkte sammeln</h2><div class="etappen" role="img" aria-label="${m} von ${et} geschafft">${Array.from({ length: et }, (_, i) => `<i class="${i < m ? 'da' : i === m ? 'jetzt' : ''}">${i < m ? ik('stern') : i + 1}</i>`).join('')}</div><p>${m >= et ? 'Für diese Woche ist alles geschafft. Am Montag geht es weiter.' : `${m ? `Diese Woche hast du ${m} von ${et} geschafft.` : `Diese Woche warten ${et} Aufgaben auf dich.`} Jede dauert etwa 8 bis 10 Minuten und bringt ${pt(ein.weg)}, sobald jede Frage stimmt.${alt ? ` Du bist mittendrin, noch ${zahlwort(alt.items.length - alt.i, 'Frage', 'Fragen')}.` : ''}`}</p>${m >= et ? '' : `<button class="haupt" data-a="mission">${alt ? 'Weitergehen' : 'Losgehen'}</button>`}</div>
${probeKarte(k)}<div class="karte"><h2>Schulübungen</h2><p>Üben für gute Noten, so oft du magst. Hier gibt es keine Punkte.</p>${fächer}</div>${trainingFeld(k)}`}</div></div></div>`;
  },
  hsu() {
    const k = sicht.k;
    return `<div class="seite"><div class="kopf"><button class="rund" data-a="kind" data-v="${k}" aria-label="Zurück">${ik('rück')}</button><h1>HSU</h1></div><div class="hsu">${Object.entries(HSU).map(([id, h]) => `<div class="karte"><h2>${h.n}</h2><div><button class="neben" data-a="wissen" data-v="${id}">Grundwissen lesen</button><button class="haupt" data-a="hsub" data-v="${id}">${liegt(k, id) ? 'Weiterüben' : 'Üben'}</button></div></div>`).join('')}</div><p class="gemischt"><button class="neben" data-a="hsub" data-v="">${liegt(k, 'h') ? 'Gemischt weiterüben' : 'Alles gemischt üben'}</button></p></div>`;
  },
  wissen() {
    const h = HSU[sicht.id];
    return `<div class="seite"><div class="kopf"><button class="rund" data-a="fach" data-v="h" aria-label="Zurück">${ik('rück')}</button><h1>${h.n}</h1><button class="rund" data-a="wlies" aria-label="Vorlesen">${ik('ohr')}</button></div><p id="tonhinweis"></p><div class="hsu">${h.w.map(([t, x]) => `<div class="karte"><h2>${t}</h2><p>${x}</p></div>`).join('')}</div><p class="gemischt"><button class="haupt" data-a="hsub" data-v="${sicht.id}">Jetzt üben</button></p></div>`;
  },
  spiel() {
    const a = it();
    return `<div class="spiel"><div class="oben"><button class="rund" data-a="pause" aria-label="Pause machen">${ik('zu')}</button><div class="pfad" role="img" aria-label="Aufgabe ${mis.i + 1} von ${mis.items.length}">${mis.items.map((_, i) => `<i class="${i < mis.i ? 'war' : ''}">${i === mis.i ? figur(a.kid) : ''}</i>`).join('')}${Bilder.ziel(th(a.kid))}</div><button class="rund" data-a="lies" aria-label="Vorlesen">${ik('ohr')}</button></div>${leiste(a.kid)}<div class="blatt">${mis.kids.length > 1 ? `<span class="wer">${esc(name(a.kid))} ist dran</span>` : ''}${a.w ? '<span class="wer">Noch einmal, jetzt klappt es!</span>' : a.f ? '<span class="wer">Die hatten wir schon einmal</span>' : ''}<p id="tonhinweis" class="frage" style="font-size:15px"></p>${körper()}</div></div>`;
  },
  ziel() {
    const e = sicht, kid = PLAN[e.kids[0]].konto, g = guthaben(kid), st1 = sterne(e.kids[0]);
    return `<div class="ziel"><div class="tiere">${e.kids.map(k => figur(k, '', 'ganz')).join('')}</div><div class="inhalt"><h1>${e.plus ? `${pt(e.plus, st1)} geholt!` : 'Geschafft!'}</h1>
<p>${e.gut ? `${e.gut} ${e.gut === 1 ? 'Aufgabe' : 'Aufgaben'} hast du ganz allein gelöst.` : ''} ${e.drang ? `Bei ${e.drang} bist du drangeblieben, bis es geklappt hat.` : ''}</p>
${st1 ? `<p>Du hast jetzt <b>${pt(g, 1)}</b></p>${reihe(g)}` : leiste(e.kids[0])}
<button class="haupt" data-a="kind" data-v="${e.kids[0]}">Fertig</button></div></div>`;
  },
  konto() {
    const id = sicht.id, g = guthaben(id), st1 = kSterne(id), team = imKonto(id).length > 1;
    const log = [...imKonto(id).filter(k => ICH.includes(k)).flatMap(k => (stand(k).log || []).map(x => ({ ...x, w: team ? `${name(k)}: ${x.w}` : x.w }))), ...konten[id].buch, ...vonKonto(id).map(gemeldet)].sort((a, b) => a.d < b.d ? 1 : -1).slice(0, 8);
    const kopf = `<div class="seite"><div class="kopf"><button class="rund" data-a="${sicht.von === 'start' ? 'heim' : sicht.von === 'spiel' ? 'weiterspielen' : 'kind'}" data-v="${sicht.k}" aria-label="Zurück">${ik('rück')}</button><h1>${st1 ? 'Deine Sterne' : 'Gesamtpunkte'}</h1></div>`;
    const zeilen = lohn(id);
    const zuletzt = log.length ? `<div class="karte"><h2>Zuletzt</h2>${log.map(x => `<p class="buchung"><span>${x.d.split('-').reverse().slice(0, 2).join('.')}. ${esc(x.w)}</span><b>${x.s != null ? x.s : `${x.n > 0 ? '+' : ''}${x.n}`}</b></p>`).join('')}</div>` : '';
    if (st1) { const pokale = Math.floor(Math.max(0, g) / 10); return `${kopf}<div class="karte stand-gross"><b class="zahl">${g.toLocaleString('de-DE')}</b><span>${wort(g, 1)}</span>${reihe(g)}<p>${pokale ? `Du hast schon ${pokale} ${pokale === 1 ? 'Pokal' : 'Pokale'}! ` : ''}Noch ${pt(10 - Math.max(0, g) % 10, 1)} bis zum nächsten Pokal.</p>${pokale ? `<div class="pokale" aria-hidden="true">${ik('pokal').repeat(Math.min(pokale, 60))}</div>` : ''}</div>${zeilen ? `<div class="karte">${zeilen}</div>` : ''}${zuletzt}</div>`; }
    return `${kopf}${tafel(id)}${zuletzt}</div>`;
  },
  schranke() { return `<div class="seite" style="max-width:520px"><div class="kopf"><button class="rund" data-a="heim" aria-label="Zurück">${ik('rück')}</button><h1>Verwaltung</h1></div><form class="karte form" id="tor"><label>Kurze Kontrolle: Wie viel ist ${sicht.x} · ${sicht.y}?<input id="torwert" inputmode="numeric" autocomplete="off"></label><p id="torinfo" role="status"></p><button class="haupt">Öffnen</button></form></div>`; },
  punkte() {
    const id = sicht.id, c = konten[id], bel = ein.konten[id].belohnungen, frei = !db || (geladen[id] && (!db.rolle || meldungen)), st1 = kSterne(id);
    return `<div class="eltern"><div class="seite"><div class="kopf"><button class="rund" data-a="heim" aria-label="Zurück">${ik('rück')}</button><h1>Verwaltung</h1></div>
<div class="tabs">${KIDS.map(x => `<button data-a="tab" data-v="${x}" aria-pressed="false">${esc(name(x))}</button>`).join('')}<button data-a="punkte" aria-pressed="true">Punkte</button>${Z() ? '<button data-a="zugang" aria-pressed="false">Zugänge</button>' : ''}</div>${fassung()}
<div class="tabs">${KONTEN.map(x => `<button data-a="punkte" data-v="${x}" aria-pressed="${x === id}">${esc(kontoName(x))}: ${guthaben(x).toLocaleString('de-DE')}</button>`).join('')}</div>${frei ? '' : '<p>Das Konto wird noch geladen …</p>'}
<h2>${st1 ? 'Sterne' : 'Aktueller Stand'}</h2><form class="form reihe" id="pstand"><label>Stand jetzt<input id="p_stand" inputmode="numeric" value="${guthaben(id)}"></label><button class="haupt" ${frei ? '' : 'disabled'}>Stand setzen</button></form><p id="p_info" role="status" style="margin-top:10px;font-weight:700">${esc(sicht.info || '')}</p>
<h2>${st1 ? 'Sterne' : 'Punkte'} dazugeben</h2><div class="schrank">${st1 ? '' : [1, 2, 3].map(n => `<button data-a="buche" data-v="${ein['n' + n]}|Note ${n}" ${frei ? '' : 'disabled'}>Note ${n} (+${ein['n' + n]})</button>`).join('')}${[1, 2, 3, 4].map(n => `<button data-a="buche" data-v="${n}|${st1 ? 'Extra-Stern' : 'Zettel'}" ${frei ? '' : 'disabled'}>${st1 ? 'Extra' : 'Zettel'} +${n}</button>`).join('')}</div>
<form class="form" id="pneu" style="max-width:520px;margin-top:14px"><div class="zwei"><label>Anzahl<input id="p_n" inputmode="text" placeholder="zum Beispiel 5 oder -5"></label><label>Wofür?<input id="p_w" maxlength="40"></label></div><button class="haupt" ${frei ? '' : 'disabled'}>Eintragen</button></form>
<h2>Belohnungen</h2>${bel.length ? [...bel].sort((a, b) => a.p - b.p).map(b => `<div class="zeile-e"><span class="mitbild">${b.bild ? `<img src="bild/lohn/${b.bild}.webp" alt="">` : ''}<span><b>${esc(b.t)}</b>, ${pt(b.p, st1)}</span></span><button data-a="loese" data-v="${esc(b.t)}" ${frei && guthaben(id) >= b.p ? '' : 'disabled'}>${sicht.sicher === b.t ? `Wirklich ${b.p} abziehen?` : 'Einlösen'}</button></div>`).join('') : '<p>Noch keine Belohnungen.</p>'}
<h2>Buchungen</h2>${vonKonto(id).slice(-10).reverse().map(gemeldet).map(m => `<div class="zeile-e"><span>${m.d.split('-').reverse().join('.')} Im Chat gemeldet: <b>${m.s != null ? `Stand ${m.s}` : `${m.n > 0 ? '+' : ''}${m.n}`}</b></span></div>`).join('')}${c.buch.length ? c.buch.slice(0, 30).map(b => `<div class="zeile-e"><span>${b.d.split('-').reverse().join('.')} ${esc(b.w)}: <b>${b.n > 0 ? '+' : ''}${b.n}</b></span><button data-a="storno" data-v="${esc(b.i)}" ${gesamtstand(id) && gebucht(b) <= zeit(gesamtstand(id)) ? 'disabled' : ''}>Rückgängig</button></div>`).join('') : '<p>Noch keine. Punkte aus der App kommen von selbst dazu.</p>'}
<p style="margin-top:24px">Belohnungen, Punktwerte, Aufgaben je Woche und Bilder ändert Claude für dich im Chat.</p></div></div>`;
  },
  zugang() {
    const l = sicht.liste, wer = (z, x) => `<button data-a="zprofil" data-v="${z.id}|${x}" aria-pressed="${z.kinder.includes(x)}">${esc(name(x))}</button>`;
    return `<div class="eltern"><div class="seite"><div class="kopf"><button class="rund" data-a="heim" aria-label="Zurück">${ik('rück')}</button><h1>Verwaltung</h1></div>
<div class="tabs">${KIDS.map(x => `<button data-a="tab" data-v="${x}" aria-pressed="false">${esc(name(x))}</button>`).join('')}<button data-a="punkte" aria-pressed="false">Punkte</button><button data-a="zugang" aria-pressed="true">Zugänge</button></div>${fassung()}
<p>Jedes Kind sieht mit seinem Zugang nur sich selbst. Du siehst alle drei, und die Verwaltung hast nur du.</p>
<h2>Neuer Zugang</h2><form class="form" id="zneu" style="max-width:520px"><p>Für wen ist der Zugang?</p><div class="schrank" role="group" aria-label="Profile">${KIDS.map(x => `<button type="button" data-a="zwahl" data-v="${x}" aria-pressed="${sicht.wahl.includes(x)}">${esc(name(x))}</button>`).join('')}</div><label>Anmeldename<input id="z_name" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="20" required></label>${pwFeld('z_pass')}<button class="haupt" id="z_ok">Zugang anlegen</button></form><p id="z_info" role="status" style="margin-top:12px;font-weight:700">${esc(sicht.info || '')}</p>
<h2>Vergebene Zugänge</h2>${!l ? '<p>Wird geladen …</p>' : !l.length ? '<p>Noch keine. Auf Geräten der Kinder meldest du dich am besten nicht mit deinem eigenen Zugang an.</p>' : l.map(z => `<div class="zugang"><div><b>${esc(z.name)}</b> ${z.aktiv ? '' : '(gesperrt)'}<br>Passwort: <code>${esc(z.passwort)}</code></div><div class="schrank">${KIDS.map(x => wer(z, x)).join('')}</div><div class="schrank"><button data-a="zsperre" data-v="${z.id}">${z.aktiv ? 'Sperren' : 'Wieder freigeben'}</button><button data-a="zpass" data-v="${z.id}" aria-expanded="${sicht.pw === z.id}">Passwort ändern</button><button data-a="zweg" data-v="${z.id}">${sicht.weg === z.id ? 'Wirklich löschen? Der Lernstand bleibt.' : 'Löschen'}</button></div>${sicht.pw === z.id ? `<form class="form" id="zpw" style="max-width:520px;margin-top:12px">${pwFeld('z_neu')}<button class="haupt">Passwort speichern</button></form>` : ''}</div>`).join('')}</div></div>`;
  },
  pstart() {
    const k = sicht.k, f = sicht.f, admin = sicht.von === 'eltern' || db?.rolle?.admin;
    return `<div class="seite schmal"><div class="kopf"><button class="rund" data-a="${sicht.von === 'eltern' ? 'tab' : 'kind'}" data-v="${k}" aria-label="Zurück">${ik('rück')}</button><h1>Übungsprobe ${FACH[f]}</h1></div><div class="karte regeln"><p class="pziel">Damit übst du für den <b>${zielTest(k)}</b>.</p><h2>So läuft es</h2><ul><li>Du hast <b>${ein.probe[f]} Minuten</b> Zeit. Oben siehst du, wie viel davon noch übrig ist.</li><li>${f === 'm' ? 'Leg dir <b>Papier und Stift</b> zum Rechnen bereit. Einen Taschenrechner benutzt du nicht.' : 'Lies den Text zuerst in Ruhe durch. Du kannst bei jeder Frage dazu wieder nachlesen.'}</li><li>Es gibt keine Hilfen, und du erfährst nicht gleich, was richtig ist. Das ist bei einer Probe normal.</li><li>Du darfst Fragen überspringen und später zurückkommen. Tippe dazu oben auf die Nummer.</li><li>Such dir einen ruhigen Platz. Die Uhr läuft weiter, auch wenn du die App schließt.</li></ul>${admin ? '<p class="hinweis"><b>Vorschau:</b> Bei dir wird nichts gespeichert. Das Kind bekommt später andere Zahlen, aber dieselbe Art von Aufgaben.</p>' : ''}<button class="haupt" data-a="plos">${admin ? 'Vorschau starten' : 'Ich bin bereit'}</button></div></div>`;
  },
  probe() {
    const n = probe.l.length, offen = probe.l.filter((_, i) => !beantwortet(i)).length;
    const leiste = `<div class="pnr" role="group" aria-label="Fragen">${probe.l.map((_, i) => `<button data-a="pnr" data-v="${i}" class="${beantwortet(i) ? 'da' : ''}" ${i === probe.i && !sicht.ab ? 'aria-current="true"' : ''} aria-label="Frage ${i + 1}${beantwortet(i) ? ', beantwortet' : ''}">${i + 1}</button>`).join('')}</div>`;
    const kopf = `<div class="oben"><button class="rund" data-a="pweg" aria-label="Probe verlassen, die Uhr läuft weiter">${ik('zu')}</button><b class="ptitel">Übungsprobe ${FACH[probe.f]}${probe.vorschau ? ' (Vorschau)' : ''}</b><b class="uhr" id="uhr" role="timer">${restzeit()}</b></div>`;
    if (sicht.ab) return `<div class="spiel probe">${kopf}${leiste}<div class="blatt"><p class="frage">${offen ? `${zahlwort(offen, 'Frage ist', 'Fragen sind')} noch offen. Du hast noch Zeit und kannst oben auf eine helle Nummer tippen.` : 'Du hast alle Fragen beantwortet. Schau gern noch einmal darüber, solange du Zeit hast.'}</p><div class="knöpfe"><button class="neben" data-a="pnr" data-v="0">Noch einmal ansehen</button><button class="haupt" data-a="pabgeben">Probe abgeben</button></div></div></div>`;
    const s = akt.st, q = körper(), t = s.story ? q.indexOf('</div>') + 6 : 0;
    return `<div class="spiel probe">${kopf}${leiste}<div class="blatt${s.story ? ` geteilt${probe.f === 'd' ? ' lang' : ''}` : ''}">${s.story ? `<div class="links">${q.slice(0, t)}</div><div class="rechts">${q.slice(t)}</div>` : q}</div><div class="knöpfe"><button class="neben" data-a="pgeh" data-v="-1" ${probe.i ? '' : 'disabled'}>Zurück</button><button class="haupt" data-a="pgeh" data-v="1">${probe.i === n - 1 ? 'Zum Ende' : 'Weiter'}</button></div></div>`;
  },
  pab() { return `<div class="ziel"><div class="tiere">${figur(sicht.k, '', 'ganz')}</div><div class="inhalt"><h1>Abgegeben!</h1><p>${sicht.zeit ? 'Die Zeit ist um, deine Probe ist abgegeben.' : 'Deine Probe ist abgegeben.'} Du hast damit für den ${zielTest(sicht.k)} geübt. Sie wird jetzt in Ruhe angeschaut. Mach erst einmal eine Pause.</p><button class="haupt" data-a="kind" data-v="${sicht.k}">Fertig</button></div></div>`; },
  pzeig() { return `<div class="eltern"><div class="seite"><div class="kopf"><button class="rund" data-a="${sicht.von === 'eltern' ? 'tab' : 'kind'}" data-v="${sicht.k}" aria-label="Zurück">${ik('rück')}</button><h1>Auswertung</h1></div><p>So sieht die Auswertung nach einer Probe aus. Diese Vorschau ist nicht gespeichert.</p>${auswertung(sicht.p)}</div></div>`; },
  eltern() {
    const k = sicht.k, st = stand(k), z = s => bereich(st, k, s);
    const zeile = s => { const b = z(s), h = b.h.slice(-10), a = [x => x[0] === 2, x => x[0] === 1 && !x[3], x => x[3], x => !x[0]].map(f => h.filter(f).length); return `<div class="ber"><div><b>${B[s].n}</b><small>${einschätzung(b)}${b.h.length ? `, zuletzt ${b.h.at(-1)[2].split('-').reverse().slice(0, 2).join('.')}.` : ''}</small></div><div><div class="anteil" role="img" aria-label="${a[0]} allein, ${a[1]} mit Hilfe, ${a[2]} nach Wiederholung, ${a[3]} noch nicht">${h.length ? `<i style="width:${a[0] * 100 / h.length}%;background:#2c8a4b"></i><i style="width:${a[1] * 100 / h.length}%;background:#ffc83d"></i><i style="width:${a[2] * 100 / h.length}%;background:#e98a3c"></i><i style="width:${a[3] * 100 / h.length}%;background:#d8442f"></i>` : ''}</div><small>${h.length ? `${a[0]} allein, ${a[1]} mit Hilfe, ${a[2]} nach Wiederholung, ${a[3]} noch nicht` : 'noch keine Aufgaben'}</small></div><select id="st_${s}" data-stufe="${s}" aria-label="Stufe ${B[s].n}">${[1, 2, 3].map(l => `<option value="${l}" ${b.l === l ? 'selected' : ''}>Stufe ${l}</option>`).join('')}</select><button data-a="fokus" data-v="${s}" aria-pressed="${!!b.f}">${b.f ? 'Schwerpunkt' : 'Öfter üben'}</button></div>`; };
    const ids = Object.keys(PLAN[k].s).filter(s => !B[s].nur), le = einträge[k];
    return `<div class="eltern"><div class="seite"><div class="kopf"><button class="rund" data-a="heim" aria-label="Zurück">${ik('rück')}</button><h1>Verwaltung</h1><claude-share></claude-share></div>
<div class="tabs">${KIDS.map(x => `<button data-a="tab" data-v="${x}" aria-pressed="${x === k}">${esc(name(x))}</button>`).join('')}<button data-a="punkte" aria-pressed="false">Punkte</button>${Z() ? '<button data-a="zugang" aria-pressed="false">Zugänge</button>' : ''}</div>${fassung()}
<p>Der Balken zeigt die letzten zehn Aufgaben. Die App hebt die Stufe erst an, wenn ${PLAN[k].auf === 4 ? 'vier' : 'fünf'} Aufgaben hintereinander ohne Hilfe gelingen, verteilt auf mindestens zwei Tage.</p>
${!klein(k) && wochen() ? `<p style="margin-top:10px"><b>Noch ${wochen()} Wochen bis zum Probeunterricht (1. bis 3. Juni 2027).</b> Geprüft werden Deutsch und Mathematik. Den Kindern zeigt die App diese Frist nicht.</p>` : ''}
<div class="form" style="max-width:340px;margin-top:16px"><label>Name in der App<input id="e_name" value="${esc(st.name)}" maxlength="20"></label></div>
${klein(k) ? '' : probenTeil(k)}
${Object.keys(FACH).map(f => [f, ids.filter(s => B[s].f === f)]).filter(x => x[1].length).map(([f, l]) => `<h2>${FACH[f]}</h2>${l.map(zeile).join('')}`).join('')}
<h2>Fehlertraining</h2><p>${st.f?.length ? `${zahlwort(st.f.length, 'falsch gelöste Frage kommt', 'falsch gelöste Fragen kommen')} noch einmal dran.` : 'Zurzeit ist keine falsch gelöste Frage offen.'}${st.fg ? ` ${zahlwort(st.fg, 'frühere Fehlerfrage sitzt', 'frühere Fehlerfragen sitzen')} inzwischen.` : ''} Jede kommt nach drei Tagen wieder und noch einmal nach zwei Wochen, bis sie ohne Hilfe klappt.</p>
${le?.length ? `<details><summary>Frühere Einträge im Lesetagebuch (${le.length})</summary>${le.map(x => `<div class="eintrag"><b>${esc(x.d.split('-').reverse().join('.'))}: ${esc(x.buch)}</b>, Seite ${esc(x.von)} bis ${esc(x.bis)}\n${esc(x.text)}</div>`).join('')}</details>` : ''}
<h2>Lernstand für ChatGPT</h2><p>Kopiere diesen Text in ChatGPT, damit die täglichen Tests zum Üben in der App passen.</p><textarea id="bericht" readonly>${esc(bericht(k))}</textarea><p style="margin-top:10px"><button class="haupt" data-a="kopiere">Text kopieren</button> <span id="kopiert" role="status"></span></p>
<h2>Töne</h2><button class="neben" data-a="leise">${LS.get('leise', false) ? 'Klänge einschalten' : 'Klänge ausschalten'}</button>${window.abmelden ? ' <button class="neben" data-a="abmelden">Auf diesem Gerät abmelden</button>' : ''}</div></div>`;
  }
};
/* ---------- Übungsprobe ---------- */
// Etwa alle zwei Wochen, Mathe und Deutsch im Wechsel, auf dem Niveau aus kinder.js. Die angefangene Probe liegt auf dem Gerät, die Uhr zählt ab dem Start.
const datum = d => d.split('-').reverse().join('.');
let probe = null; // {k, art, f, n, seed, z Beginn, i Frage, ein Antworten, l Fragen, vorschau}
const probeSchlüssel = k => 'probe_' + k;
function probeLiegt(k) { const p = LS.get(probeSchlüssel(k), null); if (!p) return null; const l = Inhalt.probe({ art: p.art, fach: p.f, nr: p.n, seed: p.seed }); return { ...p, l, ein: l.map((s, i) => p.ein[i] ?? leer(s)) }; }
function probeMerken() { probe.ein[probe.i] = akt.ein; if (!probe.vorschau) { const { l, ...p } = probe; LS.set(probeSchlüssel(p.k), p); } }
function probeFrage() { const s = probe.l[probe.i]; akt = { probe: 1, st: s, ein: probe.ein[probe.i], falsch: [], weg: [], an: 0, fertig: null, hilfe: false }; }
function probeAuf(p) { probe = p; probeFrage(); geh({ n: 'probe', k: p.k }); }
function probeStart(k, f, vorschau, von) {
  const p = { k, art: PLAN[k].probe, f, n: stand(k).prn?.[f] || 0, seed: Math.floor(Math.random() * 1e9), z: Date.now(), i: 0, vorschau, von };
  p.l = Inhalt.probe({ art: p.art, fach: f, nr: p.n, seed: p.seed }); p.ein = p.l.map(leer); probeAuf(p); probeMerken();
}
const rest = p => Math.max(0, p.z + ein.probe[p.f] * 6e4 - Date.now()), restzeit = () => { const s = Math.ceil(rest(probe) / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const beantwortet = i => { const s = probe.l[i], e = probe.ein[i]; return s.t === 'pick' ? e !== '' : s.t === 'num' ? e.some(x => x !== '') : s.t === 'gross' ? e.some(Boolean) : s.t === 'zeichen' ? !!e.e || e.k.length > 0 : !!e.trim(); };
// Lesbare Fassung einer Antwort für die Auswertung
function lesbar(s, e) {
  if (s.t === 'pick') return s.opts[e] ?? '';
  if (s.t === 'num') return e.some(x => x !== '') ? s.f.map((f, i) => `${f.vor || ''}${e[i] || '?'}${f.nach ? ' ' + f.nach : ''}`).join(', ').replace(' :, ', ':') : '';
  if (s.t === 'gross') return e.some(Boolean) ? s.w.map((w, i) => e[i] ? w[0].toUpperCase() + w.slice(1) : w.toLowerCase()).join(' ') : '';
  if (s.t === 'zeichen') { const w = zeichenSoll(s.s).w; return e.e || e.k.length ? w.map((x, i) => x + (e.k.includes(i) ? ',' : '')).join(' ') + e.e : ''; }
  return e.trim();
}
const lösung = s => s.t === 'pick' ? s.opts[s.a] : s.t === 'num' ? lesbar(s, s.f.map(f => f.a)) : s.t === 'gross' ? s.w.join(' ') : s.t === 'zeichen' ? s.s : s.a[0];
function probeWerten(p) {
  const b = {}, a = [], x = []; let g = 0;
  p.l.forEach((s, i) => {
    const e = p.ein[i]; akt = { st: s, ein: e, falsch: [] }; let n = richtig(e) ? s.p : 0;
    // Teilpunkte: je Antwortfeld oder, beim Großschreiben, ein Punkt Abzug je Fehler
    if (!n && s.g) n = s.g.reduce((m, y, j) => m + (akt.falsch.includes(j) ? 0 : y), 0);
    if (!n && s.teil && e.some(Boolean)) n = Math.max(0, s.p - akt.falsch.length);
    g += n; b[s.b] ||= [0, 0]; b[s.b][0] += n; b[s.b][1] += s.p;
    a.push([s.q + (s.big ? ' ' + s.big : ''), lesbar(s, e), lösung(s), n, s.p, s.titel && p.f === 'd' ? s.titel : '']);
    if (n < s.p) { const y = { s: 'p' + p.f, l: p.art === 'g' ? 2 : 1, k: p.n * 100 + i, seed: p.seed }; x.push({ i: kennung(y), k: y.k, r: y.seed }); }
  });
  akt = null;
  return { f: p.f, n: p.n, z: p.z, m: Math.max(1, Math.round((ein.probe[p.f] * 6e4 - rest(p)) / 6e4)), g, b, a, x, l: p.art === 'g' ? 2 : 1 };
}
function probeEnde(zeit) {
  const p = probe, e = probeWerten(p); probe = null;
  if (p.vorschau) return geh({ n: 'pzeig', k: p.k, von: p.von, p: { ...e, d: tag() } });
  LS.set(probeSchlüssel(p.k), null); ereignis(p.k, { t: 'pr', ...e, d: tag(new Date(Math.min(Date.now(), p.z + ein.probe[p.f] * 6e4))) }); geh({ n: 'pab', k: p.k, zeit });
}
// Ist die Zeit bei geschlossener App abgelaufen, gilt die Probe so, wie sie war, als abgegeben.
function probenAblauf() { for (const k of ICH) { const roh = LS.get(probeSchlüssel(k), null); if (roh && !rest(roh)) { const p = probeLiegt(k), alt = akt; const e = probeWerten(p); akt = alt; if (probe?.k === k) probe = null; LS.set(probeSchlüssel(k), null); ereignis(k, { t: 'pr', ...e, d: tag(new Date(p.z + ein.probe[p.f] * 6e4)) }); } } }
setInterval(() => { if (sicht.n !== 'probe' || !probe) return; if (!rest(probe)) return probeEnde(true); const el = document.getElementById('uhr'); if (el) { el.textContent = restzeit(); el.classList.toggle('knapp', rest(probe) < 3e5); } }, 1000);
// Mathe und Deutsch stehen gleichzeitig bereit, der Abstand zählt je Fach.
const probeTermin = (k, f) => { const l = stand(k).pr?.findLast(x => x.f === f); return l ? spaeter(l.d, ein.probe.tage) : tag(); };
const probeDa = (k, f) => !!stand(k).prf?.includes(f) || probeTermin(k, f) <= tag();
const zielTest = k => `Aufnahmetest ${PLAN[k].probe === 'g' ? 'fürs Gymnasium' : 'für die Realschule'}`;
function probeKarte(k) {
  if (!PLAN[k].probe || (db && !bereit[k])) return '';
  const p = probeLiegt(k), F = ['m', 'd']; if (!p && !F.some(f => probeDa(k, f))) return '';
  return `<div class="karte probek"><h2>Üben für den ${zielTest(k)}</h2>${p ? `<p>Deine Übungsprobe ${FACH[p.f]} läuft noch. Du hast noch ${zahlwort(Math.ceil(rest(p) / 6e4), 'Minute', 'Minuten')}.</p><button class="haupt" data-a="pzurück">Weitermachen</button>` : `<p>Diese Übungsproben sind so ähnlich wie der echte Test. Such dir dafür eine ruhige Zeit aus.</p><div class="pwahl">${F.map(f => probeDa(k, f) ? `<button class="haupt" data-a="pinfo" data-v="${f}">${FACH[f]}<small>${ein.probe[f]} Minuten</small></button>` : `<p>${FACH[f]} hast du geschafft. Die nächste Probe kommt am ${datum(probeTermin(k, f))}.</p>`).join('')}</div>`}</div>\n`;
}
const auswertung = p => `<div class="pwert"><p class="pzahl"><b>${p.g} von 30 Punkten</b> in ${zahlwort(p.m, 'Minute', 'Minuten')}, erlaubt waren ${ein.probe[p.f]}</p>${Object.entries(p.b).map(([n, [x, y]]) => `<div class="pber"><span>${n}</span><div class="anteil"><i style="width:${x * 100 / y}%;background:#2c8a4b"></i></div><b>${x} von ${y}</b></div>`).join('')}<ol>${p.a.map(([q, e, l, n, m, t]) => `<li class="${n === m ? 'gut' : n ? 'halb' : 'nein'}"><span>${t ? `<small>Text „${t}“</small>` : ''}${q}</span><span>Antwort: <b>${esc(e) || 'keine'}</b></span>${n === m ? '' : `<span>Richtig: <b>${esc(l)}</b></span>`}<small>${n} von ${zahlwort(m, 'Punkt', 'Punkten')}</small></li>`).join('')}</ol></div>`;
function probenTeil(k) {
  const l = [...(stand(k).pr || [])].reverse(), F = ['m', 'd'];
  return `<h2>Übungsproben</h2><p>Übung für den ${zielTest(k)}, nach dem Vorbild des Probeunterrichts. ${F.map(f => probeDa(k, f) ? `${FACH[f]} steht gerade bereit.` : `Die nächste Probe in ${FACH[f]} erscheint am ${datum(probeTermin(k, f))}.`).join(' ')} Das Kind sieht nach dem Abgeben kein Ergebnis, die Auswertung steht nur hier. Falsche Aufgaben kommen später im Fehlertraining wieder dran. Einen Aufsatz kann die App nicht bewerten, der fehlt deshalb.</p>
<div class="schrank">${['m', 'd'].map(x => `<button data-a="pfrei" data-v="${x}" ${probeDa(k, x) ? 'disabled' : ''}>${FACH[x]} jetzt freigeben</button>`).join('')}${['m', 'd'].map(x => `<button data-a="pinfo" data-v="${x}">Vorschau ${FACH[x]}</button>`).join('')}</div>
${l.length ? l.map(p => `<details class="pd"><summary>${datum(p.d)}, ${FACH[p.f]}: ${p.g} von 30 Punkten</summary>${auswertung(p)}</details>`).join('') : '<p>Noch keine Probe abgegeben.</p>'}`;
}
// Probeunterricht Gymnasium und Realschule in Bayern: 1. bis 3. Juni 2027. Nur für Eltern sichtbar.
const PRÜFUNG = new Date(2027, 5, 1), wochen = () => Math.max(0, Math.floor((PRÜFUNG - new Date()) / 6048e5));
function einschätzung(b) { const h = b.h.slice(-10), a = h.filter(x => x[0] === 2).length; return h.length < 4 ? 'noch zu wenig Aufgaben' : h.length >= 8 && a >= 8 && new Set(h.map(x => x[2])).size > 2 ? 'zurzeit sicher' : a / h.length >= .6 ? 'wird sicherer' : 'braucht Übung'; }
function bericht(k) {
  const st = stand(k), ids = Object.keys(PLAN[k].s).filter(s => !B[s].nur && st.s[s]?.h.length), d = Object.entries(st.d).filter(([t]) => t >= vorTagen(6));
  return `Lernstand aus der Lern-App: ${st.name}, ${PLAN[k].klasse}. Klasse, ${tag().split('-').reverse().join('.')}\nLerntage in den letzten 7 Tagen: ${d.filter(x => x[1].m || x[1].t || x[1].u).length}\n${!klein(k) && wochen() ? `Ziel: Probeunterricht 1. bis 3. Juni 2027, noch ${wochen()} Wochen\n` : ''}\nJe Bereich die letzten bis zu 10 Aufgaben (Stufe 1 leicht bis 3 schwer):\n` + (ids.map(s => { const b = st.s[s], h = b.h.slice(-10); return `- ${B[s].n}: Stufe ${b.l}, ${h.filter(x => x[0] === 2).length} allein, ${h.filter(x => x[0] === 1 && !x[3]).length} mit Hilfe, ${h.filter(x => x[3]).length} nach Wiederholung, ${h.filter(x => !x[0]).length} noch nicht (${einschätzung(b)})`; }).join('\n') || '- Noch keine Aufgaben bearbeitet.') + (st.pr?.length ? '\n\nÜbungsproben ohne Hilfe, je 30 Punkte:\n' + st.pr.slice(-4).map(x => `- ${datum(x.d)} ${FACH[x.f]}: ${x.g} Punkte (${Object.entries(x.b).map(([n, y]) => `${n} ${y[0]} von ${y[1]}`).join(', ')})`).join('\n') : '') + '\n\nBitte richte die nächsten Aufgaben danach aus. Einzelne Ergebnisse nicht als dauerhafte Stärke oder Schwäche werten.';
}

/* ---------- Ansichten und Bedienung ---------- */
let sicht = { n: 'start' };
function zeichne() {
  const f = document.activeElement, id = f?.id, p = id === 'blitz' ? f.selectionStart : null;
  if (sicht.n === 'probe') probeMerken();
  app.innerHTML = V[sicht.n]();
  const kid = sicht.n === 'spiel' ? it().kid : sicht.n === 'ziel' ? sicht.kids[0] : ['kind', 'konto', 'hsu', 'wissen', 'pstart', 'probe', 'pab'].includes(sicht.n) ? sicht.k : null;
  document.documentElement.dataset.thema = kid ? th(kid) : ['eltern', 'punkte', 'zugang', 'pzeig'].includes(sicht.n) ? 'eltern' : 'schule';
  if (id === 'blitz') { const el = document.getElementById('blitz'); if (el) { el.focus(); el.setSelectionRange(p, p); } }
}
function geh(s) { still(); if (['start', 'kind', 'eltern'].includes(s.n)) probenAblauf(); sicht = s; zeichne(); scrollTo(0, 0); vorlesen(); erneuern(); }
async function ladeEinträge(k) {
  let l = LS.get('lesen_' + k, []);
  if (db) try { const q = await db.collection(`kinder/${k}/lesen`).orderBy('d', 'desc').limit(30).get(); const da = new Set(q.docs.map(x => x.id)); l = q.docs.map(x => x.data()).concat(l.filter(x => !da.has(x.d))).sort((a, b) => a.d < b.d ? 1 : -1); } catch {}
  einträge[k] = l; return l;
}
const TU = {
  heim() { geh({ n: 'start' }); }, woche() { sicht.vor = !sicht.vor; zeichne(); }, kind(v) { geh({ n: 'kind', k: v }); },
  async pdf(f) {
    const k = sicht.k, x = training[k].find(x => x.f === f), sag = t => { const el = document.getElementById('tr_info'); if (el) el.textContent = t; };
    try {
      if (!trDatei[f]) sag('Wird geladen …');
      const d = await trainingHolen(k, x);
      if (alsApp() && navigator.canShare?.({ files: [d] })) { try { await navigator.share({ files: [d] }); sag(''); } catch (e) { sag(e.name === 'AbortError' ? '' : 'Fertig geladen. Bitte tippe noch einmal auf „Herunterladen“.'); } return; }
      const u = URL.createObjectURL(d), a = document.createElement('a'); a.href = u; a.download = x.n; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 6e4);
      sag('Heruntergeladen. Du findest das PDF bei deinen Downloads.');
    } catch { sag('Das hat gerade nicht geklappt. Bitte prüfe die Internetverbindung und versuch es noch einmal.'); }
  },
  ton() { LS.set('ton_' + sicht.k, !ton(sicht.k)); zeichne(); }, leise() { LS.set('leise', !LS.get('leise', false)); zeichne(); },
  mission() { if (geschafft(sicht.k) < ziel()) beginne(sicht.k); }, fach(v) { if (v === 'h') geh({ n: 'hsu', k: sicht.k }); else beginne(sicht.k, v); },
  hsub(v) { beginne(sicht.k, 'h', v || undefined); }, wissen(v) { geh({ n: 'wissen', k: sicht.k, id: v }); }, wlies() { sprich(HSU[sicht.id].w.map(x => x.join('. ')).join(' ')); },
  pause() { geh({ n: 'kind', k: mis.kids[0] }); },
  lies() { sprich(text(akt.st)); }, hilfe() { akt.hilfe = true; if (akt.st.t === 'blitz') akt.phase = 'bereit'; zeichne(); if (ton(it().kid)) sprich(akt.st.hint); },
  wahl(v) { if (akt.probe) { akt.ein = +v; zeichne(); } else prüfe(+v); }, ok() { if (akt.probe) TU.pgeh(1); else if (voll()) prüfe(); }, weiter() { weiter(); }, z(v) { taste(v); },
  feld(v) { akt.an = +v; zeichne(); }, zelle(v) { akt.an = v.split('_').map(Number); zeichne(); },
  gross(v) { akt.ein[v] = !akt.ein[v]; akt.falsch = akt.falsch.filter(x => x !== +v); zeichne(); },
  komma(v) { const l = akt.ein.k, i = l.indexOf(+v); i < 0 ? l.push(+v) : l.splice(i, 1); zeichne(); }, ende(v) { akt.ein.e = v; zeichne(); },
  silbe(v) { const l = akt.ein, i = l.indexOf(+v); i < 0 ? l.push(+v) : l.splice(i, 1); zeichne(); },
  tile(v) { akt.ein.push(+v); zeichne(); }, 'zurück'(v) { akt.ein.splice(+v, 1); zeichne(); },
  blitz() { const m = akt; akt.phase = 'zeigen'; zeichne(); setTimeout(() => { if (akt !== m || akt.phase !== 'zeigen') return; akt.phase = 'tippen'; zeichne(); document.getElementById('blitz')?.focus(); }, akt.st.ms); },
  pinfo(v) { geh({ n: 'pstart', k: sicht.k, f: v, von: sicht.n }); },
  plos() { probeStart(sicht.k, sicht.f, sicht.von === 'eltern' || !!db?.rolle?.admin, sicht.von); }, 'pzurück'() { const p = probeLiegt(sicht.k); if (p && rest(p)) probeAuf(p); else geh({ n: 'kind', k: sicht.k }); },
  pgeh(v) { const n = probe.i + +v; if (n < 0) return; if (n >= probe.l.length) { sicht.ab = true; zeichne(); return; } TU.pnr(n); },
  pnr(v) { probe.i = +v; probeFrage(); sicht.ab = false; zeichne(); scrollTo(0, 0); }, pabgeben() { probeEnde(); },
  pweg() { const k = probe.k; if (probe.vorschau) { const { f, von } = probe; probe = null; akt = null; geh({ n: 'pstart', k, f, von }); } else geh({ n: 'kind', k }); },
  pfrei(v) { ereignis(sicht.k, { t: 'set', f: 'prf', v: (stand(sicht.k).prf || '') + v }); zeichne(); },
  konto(v) { geh({ n: 'konto', id: v, k: sicht.k || (sicht.n === 'spiel' ? it().kid : sicht.kids?.[0]) || ICH.find(k => PLAN[k].konto === v), von: sicht.n }); }, weiterspielen() { geh({ n: 'spiel' }); }, punkte(v) { geh({ n: 'punkte', id: v || sicht.id || KONTEN[0] }); },
  buche(v) { const [n, w] = v.split('|'); buche(+n, w); }, storno(v) { const id = sicht.id, c = konten[id]; konto(id, { ...c, buch: c.buch.filter(b => b.i !== v) }); sicht.info = 'Buchung ist rückgängig gemacht.'; zeichne(); },
  loese(v) { const b = ein.konten[sicht.id].belohnungen.find(x => x.t === v); if (sicht.sicher !== v) { sicht.sicher = v; zeichne(); return; } sicht.sicher = null; buche(-b.p, `Eingelöst: ${b.t}`); },
  schranke() { if (db?.rolle?.admin) TU.tab(KIDS[0]); else geh({ n: 'schranke', x: 13 + Math.floor(Math.random() * 6), y: 14 + Math.floor(Math.random() * 5) }); },
  abmelden() { window.abmelden(); },
  zugang() { geh({ n: 'zugang', wahl: [], liste: null }); ztun(async () => ''); },
  zwahl(v) { const n = document.getElementById('z_name').value, pw = document.getElementById('z_pass').value; const auto = !n || sicht.wahl.some(x => name(x) === n); sicht.wahl = [v]; zeichne(); document.getElementById('z_name').value = auto ? name(v) : n; document.getElementById('z_pass').value = pw; },
  zprofil(v) { const [id, k] = v.split('|'), z = sicht.liste.find(x => x.id === id), neu = [k]; ztun(() => Z().ändern(id, { kinder: neu }).then(() => { doppelt = doppelt.filter(x => x.id !== id); return `Gespeichert. ${z.name} sieht jetzt nur ${name(k)}.`; })); },
  zsperre(v) { const z = sicht.liste.find(x => x.id === v); ztun(() => Z().ändern(v, { aktiv: !z.aktiv }).then(() => z.aktiv ? `${z.name} ist gesperrt.` : `${z.name} ist wieder frei.`)); },
  zpass(v) { sicht.pw = sicht.pw === v ? null : v; zeichne(); document.getElementById('z_neu')?.focus(); },
  zvor(v) { document.getElementById(v).value = Z().vorschlag(); },
  zweg(v) { const z = sicht.liste.find(x => x.id === v); if (sicht.weg !== v) { sicht.weg = v; zeichne(); return; } ztun(() => Z().löschen(z).then(() => `${z.name} ist gelöscht.`)); },
  tab(v) { geh({ n: 'eltern', k: v }); ladeEinträge(v).then(ruhig); },
  fokus(v) { ereignis(sicht.k, { t: 'ber', s: v, f: !bereich(stand(sicht.k), sicht.k, v).f }); zeichne(); },
  async kopiere() { const t = document.getElementById('bericht'), m = document.getElementById('kopiert'); try { await navigator.clipboard.writeText(t.value); m.textContent = 'Kopiert.'; } catch { t.focus(); t.select(); m.textContent = 'Der Text ist markiert, bitte von Hand kopieren.'; } }
};
// Belohnungen mit Balken
function lohn(id) {
  const g = guthaben(id), l = [...ein.konten[id].belohnungen].sort((a, b) => a.p - b.p), st1 = kSterne(id);
  return l.length ? `<div class="lohn">${l.map(x => `<div><span class="bild">${x.bild ? `<img src="bild/lohn/${x.bild}.webp" alt="">` : esc(x.b || '⭐')}</span><div><b>${esc(x.t)}</b><div class="balken"><i style="width:${Math.max(0, Math.min(100, g * 100 / x.p))}%"></i></div></div><span class="rest"><b>${pt(x.p, st1)}</b><br>${g >= x.p ? `<span class="da">erreicht! ${ik('haken')}</span>` : `<span class="noch">noch ${(x.p - g).toLocaleString('de-DE')}</span>`}</span></div>`).join('')}</div>` : '';
}
// Die große Punktegrafik
function tafel(id) {
  const g = guthaben(id), team = imKonto(id).length > 1, wer = imKonto(id).map(name).join(' & ');
  // Der Schriftzug entsteht erst hier aus den Namen, im Bild selbst steht keiner.
  const oben = `<div class="original"><img src="${ein.konten[id].kopf}" alt="${esc(kontoName(id))}, ${pt(g)}, gemeinsames Guthaben"><span style="font-size:${Math.min(6, Math.round(570 / wer.length) / 10)}cqw">${esc(wer.toUpperCase())}</span><b style="font-size:${g > 999 || g < -99 ? 12 : 15.6}cqw">${g.toLocaleString('de-DE')}</b></div>`;
  return `<div class="tafel">${oben}
${lohn(id) || '<p style="padding:20px;text-align:center">Hier stehen bald eure Belohnungen.</p>'}<p class="noten"><b>Notenbonus${team ? ' (für beide)' : ''}:</b> Note 1 = ${pt(ein.n1)} · Note 2 = ${pt(ein.n2)} · Note 3 = ${pt(ein.n3)}</p></div>`;
}
const gemeldet = m => ({ d: tag(new Date(m.z)), n: m.n, s: m.s, w: m.s != null ? 'Neuer Stand' : m.n < 0 ? 'Eingelöst' : 'Neue Punkte' });
// Kleine Leiste mit Punktestand und nächster Belohnung, ein Tipp öffnet die Grafik
function leiste(k) {
  if (sterne(k)) return '';
  const id = PLAN[k].konto, g = guthaben(id), nx = naechste(id);
  return `<button class="leiste" data-a="konto" data-v="${id}">${ik('stern')}<b>${pt(g)}</b>${nx ? `<span class="balken"><i style="width:${Math.max(0, g) * 100 / nx.p}%"></i></span><span>noch ${nx.p - g} bis ${esc(nx.t)}</span>` : ''}</button>`;
}
// Knopf zur großen Punktegrafik
const gesamt = k => { const id = PLAN[k].konto; return `<button class="gesamt" data-a="konto" data-v="${id}">${ik('stern')}<span>Gesamtpunkte</span><b>${guthaben(id).toLocaleString('de-DE')}</b></button>`; };
// Zehnerreihe Sterne bis zum nächsten Pokal
const reihe = g => `<div class="sterne" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<i class="${i < Math.max(0, g) % 10 ? 'da' : ''}">${ik('stern')}</i>`).join('')}</div>`;
function konto(id, v) { v.start ||= startstand(id); konten[id] = v; LS.set('k_' + id, v); notiz('konten/' + id, v); }
function buche(n, w) {
  const id = sicht.id, c = konten[id]; let buch = [{ i: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), d: tag(), n, w }, ...c.buch], start = startstand(id);
  if (buch.length > 300) { start += buch.slice(300).reduce((s, b) => s + b.n, 0); buch = buch.slice(0, 300); }
  konto(id, { ...c, start, buch }); sicht.info = `${n > 0 ? '+' : ''}${n} eingetragen: ${w}. Neuer Stand: ${pt(guthaben(id), kSterne(id))}.`; sicht.sicher = null; zeichne();
}
const FORM = {
  namen() { for (const x of app.querySelectorAll('[data-kind]')) { const n = x.value.trim(); if (n) ereignis(x.dataset.kind, { t: 'set', f: 'name', v: n }); } document.activeElement?.blur(); zeichne(); },
  pneu() { const n = parseInt(document.getElementById('p_n').value.replace('−', '-')), w = document.getElementById('p_w').value.trim(); if (n) buche(n, w || 'Eintrag'); else document.getElementById('p_info').textContent = 'Bitte gib eine Zahl ein.'; },
  pstand() { const n = parseInt(document.getElementById('p_stand').value.replace(/\./g, '')), d = n - guthaben(sicht.id); if (isNaN(n)) document.getElementById('p_info').textContent = 'Bitte gib eine Zahl ein.'; else if (d) buche(d, 'Stand angepasst'); else document.getElementById('p_info').textContent = 'Der Stand stimmt schon.'; }
};
let zlauf = false;
async function ztun(f) {
  if (zlauf) return; zlauf = true; const s = sicht; let t; s.weg = null;
  try { t = await f(); s.gut = true; } catch (e) { t = e?.text || 'Das hat nicht geklappt. Bitte prüfe die Internetverbindung und versuch es noch einmal.'; s.gut = false; }
  try { s.liste = await Z().liste(); } catch { s.liste ??= []; t = t || 'Die Zugänge konnten nicht geladen werden.'; }
  zlauf = false; if (sicht === s) { const w = ['z_name', 'z_pass', 'z_neu'].map(i => [i, document.getElementById(i)?.value]); s.info = t; zeichne(); if (!s.gut) for (const [i, x] of w) { const el = document.getElementById(i); if (el) el.value = x || ''; } document.getElementById('z_info')?.scrollIntoView({ block: 'center' }); }
}
app.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) TU[b.dataset.a](b.dataset.v); });
app.addEventListener('submit', e => { e.preventDefault(); if (FORM[e.target.id]) FORM[e.target.id](); else if (e.target.id === 'zpw') { const z = sicht.liste.find(x => x.id === sicht.pw), pw = document.getElementById('z_neu').value; ztun(() => Z().neuesPasswort(z, pw).then(p => { sicht.pw = null; return `Neues Passwort für ${z.name}: ${p}`; })); } else if (e.target.id === 'zneu') { const n = document.getElementById('z_name').value, w = [...sicht.wahl], pw = document.getElementById('z_pass').value; ztun(async () => { const z = await Z().anlegen(n, w, pw); sicht.wahl = []; return `Zugang angelegt. Anmeldename: ${z.name}, Passwort: ${z.passwort}`; }); } else if (+document.getElementById('torwert').value === sicht.x * sicht.y) TU.tab(KIDS[0]); else document.getElementById('torinfo').textContent = 'Das stimmt noch nicht.'; });
app.addEventListener('input', e => {
  if (e.target.id === 'blitz') { akt.ein = e.target.value; if (akt.probe) probeMerken(); else app.querySelector('[data-a=ok]').disabled = !voll(); }
});
app.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.stufe) ereignis(sicht.k, { t: 'ber', s: t.dataset.stufe, l: +t.value });
  else if (t.id === 'e_name') { ereignis(sicht.k, { t: 'set', f: 'name', v: t.value.trim() || NAME[sicht.k] }); app.querySelector('.tabs [aria-pressed=true]').textContent = name(sicht.k); }
});
addEventListener('keydown', e => {
  if (!['spiel', 'probe'].includes(sicht.n) || !akt || e.ctrlKey || e.metaKey) return;
  if (/^\d$/.test(e.key) && ['num', 'col'].includes(akt.st.t)) taste(e.key);
  else if (e.key === 'Backspace' && ['num', 'col'].includes(akt.st.t)) taste('<');
  else if (e.key === 'Enter' && (e.target === document.body || e.target.id === 'blitz')) akt.fertig ? weiter() : TU.ok();
});

// Eine installierte App bleibt auf dem Handy oft tagelang offen. Deshalb fragt sie selbst nach, ob es eine neue Fassung gibt, und lädt sich neu, sobald niemand tippt oder übt.
let neueFassung = null;
function erneuern() {
  if (!neueFassung || !['start', 'kind'].includes(sicht.n) || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) return;
  const alt = LS.get('fassung', {}); if (alt.v === neueFassung && Date.now() - alt.t < 6e5) return; // gerade erst versucht, nicht im Kreis laden
  LS.set('fassung', { v: neueFassung, t: Date.now() }); location.reload();
}
async function fassungPrüfen() {
  if (!window.FASSUNG) return;
  try { const a = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' }), v = a.ok && (await a.json()).v; neueFassung = v && v !== window.FASSUNG ? v : null; erneuern(); } catch {}
}
const nachsehen = () => { meldungenLaden(); trainingLaden(); fassungPrüfen(); };
document.addEventListener('visibilitychange', () => { if (!document.hidden) nachsehen(); });
addEventListener('pageshow', e => { if (e.persisted) nachsehen(); });
setInterval(nachsehen, 6e5);

const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ sicht, mis, akt }));
function los(d) {
  mis = d?.mis || LS.get('mission', null); if (mis && (mis.d !== tag() || mis.kids.length > 1)) mis = null;
  if (d?.sicht && !['probe', 'pstart'].includes(d.sicht.n) && (d.sicht.n !== 'spiel' || (mis && d.akt))) { sicht = d.sicht; if (sicht.n === 'spiel') { akt = d.akt; if (akt.phase === 'zeigen') akt.phase = 'bereit'; } }
  probenAblauf(); zeichne(); verbinden(); nachsehen();
}
hot?.ready ? hot.ready(los) : los(hot?.data);
}
