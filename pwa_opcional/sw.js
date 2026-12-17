// Service worker mínim: desa a la memòria cau els fitxers de l'aplicació per poder-la obrir sense connexió.
// Només demana fitxers del mateix origen. No s'executa mai en file://.
const CACHE = 'dfm-0.9.0';
const SHELL = ['./', './index.html', './config_taller.json', './manifest.webmanifest', './icona.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
