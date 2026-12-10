// Guarda la app en el móvil para que funcione sin cobertura.
const VERSION = 'fichaje-v4';
const ARCHIVOS = ['./', './index.html', './html5-qrcode.min.js', './manifest.json', './icono-192.png', './icono-512.png', './escudo.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;   // la conexión con Google va siempre directa
  e.respondWith(
    fetch(e.request).then(r => {                       // con red: versión más nueva y se guarda
      const copia = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copia)); return r;
    }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('./index.html')))
  );
});
