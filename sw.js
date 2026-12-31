// Permite abrir OmniBench sin conexión. Con red siempre manda la versión publicada.
const CACHE = 'omnibench-1';
const FILES = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('omnibench-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  // La prueba de red descarga la propia página con «?r=»: esas peticiones nunca se responden desde la copia
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.search) return;
  // «no-cache» pregunta siempre al servidor: sin esto, GitHub Pages puede servir la versión anterior durante diez minutos
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(async () => (await caches.match(e.request)) || (e.request.mode === 'navigate' ? await caches.match('./') : null) || Response.error()));
});
