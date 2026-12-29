// Verbindet die App mit Firebase: Anmeldung, Zugänge und Speichern in Firestore.
// Wird mit bauen.sh zu firebase-paket.js gebündelt.
import { initializeApp, deleteApp } from 'firebase/app';
import { getAuth, initializeAuth, inMemoryPersistence, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, updatePassword, deleteUser, signOut, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, doc, collection, setDoc, getDoc, getDocs, onSnapshot, query, orderBy, limit, writeBatch, connectFirestoreEmulator } from 'firebase/firestore';

const cfg = window.FIREBASE_CONFIG;
let fertig; const angemeldet = new Promise(r => { fertig = r; });

// Der Inhalt liegt als Text in "json", weil Firestore keine Listen in Listen speichert. "d" ist nur zum Sortieren da.
const auspacken = s => ({ id: s.id, exists: s.exists(), data: () => s.exists() ? JSON.parse(s.data().json) : undefined, metadata: s.metadata });
const adapter = (fs, rolle) => ({
  rolle,
  doc: p => ({
    set: v => setDoc(doc(fs, p), { json: JSON.stringify(v), ...(typeof v.d === 'string' ? { d: v.d } : {}) }),
    onSnapshot: (ok, aus) => onSnapshot(doc(fs, p), { includeMetadataChanges: true }, s => ok(auspacken(s)), aus)
  }),
  collection: p => { let q = collection(fs, p); const o = { orderBy(f, r) { q = query(q, orderBy(f, r)); return o; }, limit(n) { q = query(q, limit(n)); return o; }, get: async () => ({ docs: (await getDocs(q)).docs.map(auspacken) }) }; return o; }
});
window.claude = { use: async n => n === 'db' ? angemeldet : null };

// Kinder melden sich mit einem Namen an. Firebase braucht eine E-Mail, daher hängt die App eine an, die es nicht gibt.
const DOMAIN = '@schule.invalid';
const kurz = n => n.trim().toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/\s+/g, '-');
const mail = n => n.includes('@') ? n.trim() : kurz(n) + DOMAIN;

const tor = document.createElement('div'); tor.id = 'anmeldung';
tor.innerHTML = `<form class="karte form"><h1 aria-label="LevelUp">${window.Bilder?.logo() || "LevelUp"}</h1><p id="a_info">Einen Moment …</p><div class="form" id="a_felder" hidden><label>Anmeldename<input id="a_mail" autocomplete="username" autocapitalize="off" spellcheck="false" required></label><label>Passwort<input id="a_pass" type="password" autocomplete="current-password" required></label><button class="haupt">Anmelden</button></div><button type="button" class="neben" id="a_raus" hidden>Mit einem anderen Zugang anmelden</button></form>`;
document.body.append(tor);
const $ = i => tor.querySelector(i), info = t => { $('#a_info').textContent = t; };
const zeige = (felder, raus, t) => { tor.hidden = false; $('#a_felder').hidden = !felder; $('#a_raus').hidden = !raus; info(t); };
const leeren = () => Object.keys(localStorage).filter(k => k.startsWith('bh_')).forEach(k => localStorage.removeItem(k));

if (!cfg?.apiKey) info('Die App ist noch nicht mit Firebase verbunden. Es fehlen die Werte in firebase-config.js.');
else {
  const app = initializeApp(cfg), auth = getAuth(app), fs = getFirestore(app);
  const test = a => { if (cfg.test) connectAuthEmulator(a, 'http://127.0.0.1:9099', { disableWarnings: true }); return a; };
  test(auth); if (cfg.test) connectFirestoreEmulator(fs, '127.0.0.1', 8080);

  // Ein Zugang gehört zu genau einem Kind. Stehen aus früheren Fassungen mehrere darin, zählt das Kind, dessen Name im Anmeldenamen steckt.
  const eigenes = (login, namen) => { const n = kurz(login), l = Object.keys(namen).filter(k => namen[k] && kurz(namen[k]).length > 1 && n.includes(kurz(namen[k]))); return l.length === 1 ? l[0] : null; };

  /* ---------- Zugänge verwalten, nur für den Admin ---------- */
  // Eine zweite, kurzlebige Verbindung, damit der Admin selbst angemeldet bleibt.
  const zweit = async f => { const a = initializeApp(cfg, 'zweit' + Date.now()); try { return await f(test(initializeAuth(a, { persistence: inMemoryPersistence }))); } finally { await deleteApp(a); } };
  const zufall = n => { const g = Math.floor(4294967296 / n) * n, b = new Uint32Array(1); do crypto.getRandomValues(b); while (b[0] >= g); return b[0] % n; };
  const W = 'apfel birne wolke stern mond sonne regen wind berg wiese blume baum fisch vogel igel hase tiger zebra kamel pinguin lampe tisch ball drachen rakete insel boot segel anker muschel sand welle stein feder nest zelt trommel pinsel kreide koffer'.split(' ');
  const passwort = () => `${W[zufall(W.length)]}-${W[zufall(W.length)]}-${1000 + zufall(9000)}`;
  const fehler = t => Object.assign(new Error(t), { text: t });
  // Leer heißt: die App denkt sich eins aus.
  const wahlwort = v => { const p = (v || '').trim(); if (!p) return passwort(); if (p.length < 6) throw fehler('Das Passwort ist zu kurz. Es braucht mindestens 6 Zeichen.'); if (p.length > 60) throw fehler('Das Passwort ist zu lang. Es darf höchstens 60 Zeichen haben.'); return p; };
  const schwach = e => /weak-password|password-does-not-meet/.test(e.code) ? fehler('Firebase nimmt dieses Passwort nicht an. Bitte nimm ein längeres.') : e;
  const verwaltung = {
    eigenes,
    async liste() {
      const [z, r] = await Promise.all([getDocs(collection(fs, 'zugaenge')), getDocs(collection(fs, 'rollen'))]), R = Object.fromEntries(r.docs.map(x => [x.id, x.data()]));
      return z.docs.map(x => ({ id: x.id, ...x.data(), kinder: R[x.id]?.kinder || [], aktiv: !!R[x.id]?.aktiv })).sort((a, b) => a.name.localeCompare(b.name));
    },
    async anlegen(name, kinder, wunsch) {
      const n = kurz(name);
      if (!/^[a-z0-9][a-z0-9._-]{1,19}$/.test(n)) throw fehler('Der Anmeldename braucht 2 bis 20 Buchstaben oder Zahlen.');
      if (!kinder.length) throw fehler('Bitte wähle mindestens ein Profil aus.');
      const p = wahlwort(wunsch);
      await zweit(async a => {
        let u; try { u = (await createUserWithEmailAndPassword(a, n + DOMAIN, p)).user; }
        catch (e) { throw e.code === 'auth/email-already-in-use' ? fehler('Diesen Anmeldenamen gibt es schon.') : e.code === 'auth/operation-not-allowed' || e.code === 'auth/admin-restricted-operation' ? fehler('Firebase erlaubt gerade keine neuen Konten. Bitte prüfe unter Authentication, ob E-Mail/Passwort und die Registrierung eingeschaltet sind.') : schwach(e); }
        try { const b = writeBatch(fs); b.set(doc(fs, 'zugaenge', u.uid), { name: n, passwort: p }); b.set(doc(fs, 'rollen', u.uid), { kinder, aktiv: true }); await b.commit(); }
        catch (e) { await deleteUser(u).catch(() => {}); throw e; }
      });
      return { name: n, passwort: p };
    },
    ändern: (id, was) => setDoc(doc(fs, 'rollen', id), was, { merge: true }),
    // Firebase lässt fremde Passwörter nur mit einem Server ändern. Deshalb meldet sich die App kurz als dieses Kind an.
    vorschlag: passwort,
    async neuesPasswort(z, wunsch) {
      const p = wahlwort(wunsch); await setDoc(doc(fs, 'zugaenge', z.id), { neu: p }, { merge: true });
      await zweit(async a => { let u; try { u = (await signInWithEmailAndPassword(a, z.name + DOMAIN, z.passwort)).user; } catch (e) { if (z.neu && e.code !== 'auth/network-request-failed') u = (await signInWithEmailAndPassword(a, z.name + DOMAIN, z.neu)).user; else throw e; } try { await updatePassword(u, p); } catch (e) { throw schwach(e); } });
      await setDoc(doc(fs, 'zugaenge', z.id), { name: z.name, passwort: p }); return p;
    },
    async löschen(z) {
      await setDoc(doc(fs, 'rollen', z.id), { kinder: [], aktiv: false });
      await zweit(async a => { try { await deleteUser((await signInWithEmailAndPassword(a, z.name + DOMAIN, z.passwort)).user); } catch (e) { if (e.code !== 'auth/user-not-found') throw fehler('Der Zugang ist gesperrt, aber das Konto konnte nicht gelöscht werden. Du kannst es in Firebase unter Authentication entfernen.'); } });
      const b = writeBatch(fs); b.delete(doc(fs, 'zugaenge', z.id)); b.delete(doc(fs, 'rollen', z.id)); await b.commit();
    }
  };

  /* ---------- Anmelden ---------- */
  const alle = l => l.map(k => k.id);
  let los = false;
  onAuthStateChanged(auth, async u => {
    if (!u) { if (los) location.reload(); else zeige(true, false, 'Einmal anmelden, dann merkt sich dieses Gerät den Zugang.'); return; }
    zeige(false, true, 'Einen Moment …');
    if (localStorage.getItem('bh_wer') !== u.uid) { leeren(); localStorage.setItem('bh_wer', u.uid); }
    const start = rolle => { localStorage.setItem('bh_rolle', JSON.stringify(rolle)); tor.hidden = true; if (los) return; los = true; if (rolle.admin) window.Zugang = verwaltung; fertig(adapter(fs, rolle)); };
    // Nur der Admin darf die Liste der Zugänge lesen, daran erkennt ihn die App. Entscheidend sind immer die Regeln in Firestore.
    let admin = false;
    try { await getDoc(doc(fs, 'zugaenge', u.uid)); admin = true; }
    catch (e) { if (e.code !== 'permission-denied') { const alt = JSON.parse(localStorage.getItem('bh_rolle') || 'null'); if (alt) start(alt); else zeige(false, true, 'Keine Verbindung. Bitte prüfe das Internet und öffne die App noch einmal.'); return; } }
    if (admin) { start({ admin: true, kinder: alle(KINDER) }); return; }
    onSnapshot(doc(fs, 'rollen', u.uid), async s => {
      const r = s.data(); if (!r && s.metadata.fromCache) return;
      if (!r?.aktiv || !r.kinder?.length) { zeige(false, true, 'Dieser Zugang ist gerade nicht freigegeben.'); return; }
      const alt = localStorage.getItem('bh_rolle'), neu = { admin: false, kinder: [...r.kinder].sort() };
      if (neu.kinder.length > 1) {
        const namen = {}; await Promise.all(neu.kinder.map(async k => { try { namen[k] = JSON.parse((await getDoc(doc(fs, 'kinder', k))).data().json).name; } catch {} }));
        const k = eigenes(u.email.split('@')[0], namen), vor = JSON.parse(alt || 'null');
        if (k) neu.kinder = [k]; else if (vor && !vor.admin && vor.kinder.length === 1 && neu.kinder.includes(vor.kinder[0])) neu.kinder = vor.kinder;
      }
      if (los && alt !== JSON.stringify(neu)) { localStorage.setItem('bh_rolle', JSON.stringify(neu)); location.reload(); return; }
      start(neu);
    }, () => zeige(false, true, 'Dieser Zugang ist gerade nicht freigegeben.'));
  });
  window.abmelden = async () => { try { leeren(); await signOut(auth); } finally { location.reload(); } };
  $('#a_raus').addEventListener('click', window.abmelden);
  tor.querySelector('form').addEventListener('submit', async e => {
    e.preventDefault(); e.stopPropagation(); const b = $('.haupt'); b.disabled = true; info('Einen Moment …');
    try { await signInWithEmailAndPassword(auth, mail($('#a_mail').value), $('#a_pass').value.trim()); $('#a_pass').value = ''; }
    catch (x) { info(({ 'auth/network-request-failed': 'Keine Internetverbindung.', 'auth/too-many-requests': 'Zu viele Versuche. Bitte warte ein paar Minuten.', 'auth/operation-not-allowed': 'Die Anmeldung mit E-Mail und Passwort ist in Firebase noch nicht eingeschaltet.' })[x.code] || 'Anmeldename oder Passwort stimmt nicht.'); }
    b.disabled = false;
  });
}
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
