// Work Time – Service Worker (läuft komplett offline)
// Die App startet immer sofort aus dem Zwischenspeicher – auch ohne Internet oder bei schlechtem Netz.
// Im Hintergrund wird nach einer neuen Version gesucht; ist eine da, wird sie gespeichert
// und die App bietet „Neu laden“ an (spätestens beim nächsten Start ist sie aktiv).
const CACHE = 'worktime-v3';
const PAGE = './index.html';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
  './favicon-32.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(ASSETS.map(u => fetch(new Request(u, { cache: 'reload' }))
        .then(res => res.ok ? c.put(u, res) : null)
        .catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('worktime-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Neue Version im Hintergrund holen; nur wenn sie sich unterscheidet, speichern und Bescheid geben
async function refreshPage(hadCopy) {
  try {
    const res = await fetch(new Request(PAGE, { cache: 'no-store' }));
    if (!res.ok || res.redirected) return;
    const text = await res.clone().text();
    const cache = await caches.open(CACHE);
    const old = await cache.match(PAGE);
    const oldText = old ? await old.text() : null;
    if (oldText === text) return;
    await cache.put(PAGE, res);
    if (hadCopy) {
      const clients = await self.clients.matchAll({ type: 'window' });
      clients.forEach(c => c.postMessage({ type: 'worktime-update' }));
    }
  } catch (err) { /* offline oder schlechtes Netz – egal, die gespeicherte Version läuft */ }
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // App-Seite: sofort aus dem Speicher, im Hintergrund aktualisieren
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const hit = (await cache.match(PAGE)) || (await cache.match('./'));
      const update = refreshPage(!!hit);
      if (hit) { e.waitUntil(update); return hit; }
      // Allererster Start ohne gespeicherte Version: aus dem Netz
      try { return await fetch(req); }
      catch (err) { await update; return (await cache.match(PAGE)) || Response.error(); }
    })());
    return;
  }

  // Icons & Co.: aus dem Speicher, im Hintergrund aktualisieren
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => {
      const net = fetch(req).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => hit || Response.error());
      if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
      return net;
    })
  );
});
