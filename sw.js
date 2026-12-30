```javascript
// Service Worker minimo per rendere InsettoScan installabile come PWA
const CACHE_NAME = 'insettoscan-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Lascia passare tutte le richieste alla rete normalmente
  event.respondWith(fetch(event.request));
});
```
