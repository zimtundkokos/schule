// Erst das Netz, sonst die gemerkte Fassung. So kommen neue Versionen sofort an und die App öffnet auch ohne Internet.
const LAGER = 'schule-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || e.request.url.includes('meldungen.json')) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(a => { if (a.ok) { const k = a.clone(); e.waitUntil(caches.open(LAGER).then(c => c.put(e.request, k))); } return a; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(a => a || Response.error())));
});
