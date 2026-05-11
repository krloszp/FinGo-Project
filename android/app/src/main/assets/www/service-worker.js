const CACHE_NAME = 'fingo-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/dashboard.html',
  '/assets/css/style.css',
  '/assets/js/auth.js',
  '/assets/images/icon-192.png',
  '/assets/images/icon-512.png',
  '/manifest.json'
];

// Instalar el Service Worker y cachear activos
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// Activar y limpiar cachés antiguos
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
});

// Interceptar peticiones para servir desde el caché
self.addEventListener('fetch', (event) => {
  // Solo cachear peticiones GET a archivos estáticos
  if (event.request.method !== 'GET') return;
  
  // Evitar cachear llamadas a la API
  if (event.request.url.includes('/api/')) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
