const CACHE_NAME = 'ph-salary-tracker-v2';
const ASSETS = [
  '/My-Salary-Tracker-PH/',
  '/My-Salary-Tracker-PH/index.html',
  '/My-Salary-Tracker-PH/manifest.json',
  '/My-Salary-Tracker-PH/icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request).catch(() => {
      if (e.request.mode === 'navigate') {
        return caches.match('/My-Salary-Tracker-PH/index.html');
      }
    }))
  );
});
