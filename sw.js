/* RENAI GVTL Identity Studio — release V153.
   Keep every versioned app-shell URL in sync with index.html. */
const CACHE_PREFIX = 'renai-gvtl-identity-shell-';
const CACHE_NAME = `${CACHE_PREFIX}v153`;
const EDITOR_URL = './upgrade-v14.js?v=153';
const APP_FILES = [
  './',
  './index.html',
  EDITOR_URL,
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Cache the shell atomically; a failed install must not replace the
    // currently working service worker.
    await cache.addAll(APP_FILES);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map(key => caches.delete(key))
    );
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
      } catch (error) {
        const cached = await cache.match(request) ||
          (isNavigation ? await cache.match('./index.html') : null) ||
          (isEditorScript ? await cache.match(EDITOR_URL) : null);
        return cached || Response.error();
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
    } catch (error) {
      return cached || Response.error();
    }
  })());
});
