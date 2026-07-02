const CACHE_NAME = 'grimorio-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  'https://i.postimg.cc/vTtp75Py/bard-lyre.png'
];

// Installazione e salvataggio dei file nella cache
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// Gestione delle richieste per far funzionare l'app offline
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      return cachedResponse || fetch(e.request);
    })
  );
});