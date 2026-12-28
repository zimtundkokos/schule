// Erst das Netz, sonst die gemerkte Fassung. So kommen neue Versionen sofort an und die App öffnet auch ohne Internet.
const LAGER = 'schule-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || /(meldungen|version)\.json/.test(e.request.url)) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(a => { if (a.ok) { const k = a.clone(); e.waitUntil(caches.open(LAGER).then(async c => { const p = new URL(e.request.url).pathname; for (const x of await c.keys()) if (new URL(x.url).pathname === p) await c.delete(x); await c.put(e.request, k); })); } return a; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(a => a || Response.error())));
});
