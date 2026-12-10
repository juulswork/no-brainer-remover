const CACHE_NAME = 'no-brainer-remover-v2';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.png'
];
const MODEL_HOSTS = ['cdn.jsdelivr.net', 'staticimgly.com'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  const isAppShell = url.origin === self.location.origin;
  const isModelAsset = MODEL_HOSTS.includes(url.hostname);

  if (isAppShell || isModelAsset) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached && isModelAsset) return cached; // Serve AI weights immediately from cache

        const networkFetch = fetch(event.request)
          .then((response) => {
            if (response && (response.status === 200 || response.type === 'opaque')) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
            }
            return response;
          })
          .catch(() => cached);

        return cached || networkFetch;
      })
    );
  }
});