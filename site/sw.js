// The PWA used to live at this address with a service worker of this name. Browsers that still
// have it load this file as its update: it drops the old cached app and sends people to /app/.
// New visitors never register it.
const ROOT = self.registration.scope;

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      // Only the old app's precache; /app/ keeps its own in the same storage
      for (const key of await caches.keys()) if (key.endsWith(`-${ROOT}`)) await caches.delete(key);
      await self.clients.claim();
      for (const client of await self.clients.matchAll({ type: 'window' })) {
        // Not awaited: the navigation itself waits for this activation to finish
        if (!client.url.startsWith(`${ROOT}app/`)) client.navigate(`${ROOT}app/`).catch(() => {});
      }
    })(),
  );
});

// An installed copy starts at the old address, so offline it has to be led to the app
self.addEventListener('fetch', (event) => {
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).catch(() => Response.redirect(`${ROOT}app/`)));
  }
});
