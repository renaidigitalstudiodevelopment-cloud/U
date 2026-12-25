/* RENAI GVTL Identity Studio — release V151. Network-first for app shell and editor script. */
const CACHE_PREFIX = 'renai-gvtl-identity-shell-';
const CACHE_NAME = `${CACHE_PREFIX}v151`;
const APP_FILES = [
  './',
  './index.html',
  './upgrade-v14.js?v=151',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_FILES);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const isNavigation = request.mode === 'navigate';
  const isEditorScript = /(^|\/)upgrade-v14\.js$/.test(url.pathname);
  if (isNavigation || isEditorScript) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const fresh = await fetch(request, { cache: 'no-store' });
        if (fresh && fresh.ok) {
          await cache.put(request, fresh.clone());
          if (isNavigation) {
            await cache.put('./index.html', fresh.clone());
            await cache.put('./', fresh.clone());
          }
        }
        return fresh;
      } catch (_) {
        return (await cache.match(request)) ||
          (isNavigation ? await cache.match('./index.html') : null) ||
          Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const fresh = await fetch(request);
      if (fresh && fresh.ok) await cache.put(request, fresh.clone());
      return fresh;
    } catch (_) {
      return cached || Response.error();
    }
  })());
});
