const CACHE_NAME = "transporte-escolar-v2-cache";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/css/styles.css",
  "./assets/js/ui.js",
  "./assets/js/storage.js",
  "./assets/js/auth.js",
  "./assets/js/login.js",
  "./assets/js/importer.js",
  "./assets/js/dashboard.js",
  "./assets/js/modal.js",
  "./assets/js/backup.js",
  "./assets/img/bus.svg",
  "./assets/img/neotech.svg",
  "./app/login.html",
  "./app/dashboard.html",
  "./tools/importer.html",
  "./tools/backup.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(()=>self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => k !== CACHE_NAME ? caches.delete(k) : null)))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  event.respondWith(
    caches.match(req).then(cached => cached || fetch(req).catch(()=>cached))
  );
});
