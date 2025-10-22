const CACHE_NAME = 'weather-app-v1';
const urlsToCache = [
  '/',
  '/css/style.css',
  '/js/script.js',
  '/images/icon-192.png',
  '/images/icon-512.png'
];

// Install the service worker
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

// Fetch cached files
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});
