// Bei jeder Änderung an index.html die Nummer erhöhen, sonst bleibt die alte Fassung aktiv.
const CACHE = 'nordpath-app-14';

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.add(new Request('./', { cache: 'reload' }))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(names => Promise.all(names.filter(n => n.startsWith('nordpath-app-') && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  if (event.request.mode === 'navigate') {
    event.respondWith(caches.match('./').then(hit => hit || fetch(event.request)));
  }
});
