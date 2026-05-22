const CACHE_NAME = 'gaon-se-crorepati-v1';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      // Trying to cache root, but might not exist exactly, just relying on index caching mostly.
      return cache.addAll(['/']);
    }).catch(() => {})
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request).catch(() => caches.match('/'));
    })
  );
});
