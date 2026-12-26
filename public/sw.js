// Keeps photos and 3D models on the device. Pages, styles and scripts always come from the network.
const CACHE = 'falla-media-1', DAY = 864e5;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('falla-media') && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || !/\/(images|models)\/[^/]+$/.test(url.pathname) || req.headers.has('range')) return;
  e.respondWith(caches.open(CACHE).then(async (cache) => {
    const hit = await cache.match(req, { ignoreVary: true }), fresh = () => fetch(req).then((r) => { if (r.status === 200) e.waitUntil(cache.put(req, r.clone())); return r; });
    if (!hit) return fresh();
    if (!(Date.now() - Date.parse(hit.headers.get('date') || '') < DAY)) e.waitUntil(fresh().catch(() => {}));
    return hit;
  }));
});
