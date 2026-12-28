// Verbindet die App mit Firebase: Anmeldung mit dem Familienkonto und Speichern in Firestore.
// Wird mit bauen.sh zu firebase-paket.js gebündelt.
import { initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, doc, collection, setDoc, getDocs, onSnapshot, query, orderBy, limit, connectFirestoreEmulator } from 'firebase/firestore';

const cfg = window.FIREBASE_CONFIG;
let fertig; const angemeldet = new Promise(r => { fertig = r; });

// Der Inhalt liegt als Text in "json", weil Firestore keine Listen in Listen speichert. "d" ist nur zum Sortieren da.
const auspacken = s => ({ id: s.id, exists: s.exists(), data: () => s.exists() ? JSON.parse(s.data().json) : undefined, metadata: s.metadata });
const adapter = fs => ({
  doc: p => ({
    set: v => setDoc(doc(fs, p), { json: JSON.stringify(v), ...(typeof v.d === 'string' ? { d: v.d } : {}) }),
    onSnapshot: (ok, aus) => onSnapshot(doc(fs, p), { includeMetadataChanges: true }, s => ok(auspacken(s)), aus)
  }),
  collection: p => { let q = collection(fs, p); const o = { orderBy(f, r) { q = query(q, orderBy(f, r)); return o; }, limit(n) { q = query(q, limit(n)); return o; }, get: async () => ({ docs: (await getDocs(q)).docs.map(auspacken) }) }; return o; }
});
window.claude = { use: async n => n === 'db' ? angemeldet : null };

const tor = document.createElement('div'); tor.id = 'anmeldung'; tor.hidden = true;
tor.innerHTML = `<form class="karte form"><h1>Schule</h1><p id="a_info">Einmal anmelden, dann merkt sich dieses Gerät den Zugang.</p><label>E-Mail<input id="a_mail" type="email" autocomplete="username" required></label><label>Passwort<input id="a_pass" type="password" autocomplete="current-password" required></label><button class="haupt">Anmelden</button></form>`;
document.body.append(tor);
const info = t => { tor.querySelector('#a_info').textContent = t; };

if (!cfg?.apiKey) { tor.hidden = false; tor.querySelectorAll('label,button').forEach(e => e.remove()); info('Die App ist noch nicht mit Firebase verbunden. Es fehlen die Werte in firebase-config.js.'); }
else {
  const app = initializeApp(cfg), auth = getAuth(app), fs = getFirestore(app);
  if (cfg.test) { connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true }); connectFirestoreEmulator(fs, '127.0.0.1', 8080); }
  onAuthStateChanged(auth, u => { tor.hidden = !!u; if (u) fertig(adapter(fs)); });
  window.abmelden = async () => { try { await signOut(auth); Object.keys(localStorage).filter(k => k.startsWith('bh_')).forEach(k => localStorage.removeItem(k)); } finally { location.reload(); } };
  tor.querySelector('form').addEventListener('submit', async e => {
    e.preventDefault(); e.stopPropagation(); const b = tor.querySelector('button'); b.disabled = true; info('Einen Moment …');
    try { await signInWithEmailAndPassword(auth, tor.querySelector('#a_mail').value.trim(), tor.querySelector('#a_pass').value); tor.querySelector('#a_pass').value = ''; info(''); }
    catch (x) { info(({ 'auth/network-request-failed': 'Keine Internetverbindung.', 'auth/too-many-requests': 'Zu viele Versuche. Bitte warte ein paar Minuten.', 'auth/operation-not-allowed': 'Die Anmeldung mit E-Mail und Passwort ist in Firebase noch nicht eingeschaltet.' })[x.code] || 'E-Mail oder Passwort stimmt nicht.'); }
    b.disabled = false;
  });
}
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
