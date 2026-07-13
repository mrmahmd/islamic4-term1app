const CACHE_NAME = 'islamic-grade4-v1';
const APP_ASSETS = [
  './', './index.html', './css/style.css', './js/quran.js', './js/data.js', './js/app.js',
  './manifest.webmanifest', './assets/fonts/cairo-arabic.woff2', './assets/fonts/amiri-arabic.woff2',
  './assets/images/hero.webp', './assets/images/unit-1.webp', './assets/images/unit-2.webp', './assets/images/unit-3.webp',
  './assets/images/u1-l1.webp', './assets/images/u1-l2.webp', './assets/images/u1-l3.webp', './assets/images/u1-l4.webp', './assets/images/u1-l5.webp', './assets/images/u1-l6.webp', './assets/images/u1-l7.webp',
  './assets/images/u2-l1.webp', './assets/images/u2-l2.webp', './assets/images/u2-l3.webp', './assets/images/u2-l4.webp', './assets/images/u2-l5.webp', './assets/images/u2-l6.webp', './assets/images/u2-l7.webp',
  './assets/images/u3-l1.webp', './assets/images/u3-l2.webp', './assets/images/u3-l3.webp', './assets/images/u3-l4.webp', './assets/images/u3-l5.webp', './assets/images/u3-l6.webp', './assets/images/u3-l7.webp',
  './assets/images/icon-192.png', './assets/images/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin || event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    const copy = response.clone();
    caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
    return response;
  }).catch(() => caches.match('./index.html'))));
});
