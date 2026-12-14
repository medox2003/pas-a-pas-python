const CACHE = 'pas-a-pas-e616b337f36ac743';
const PRECACHE = ["/index.html","/manifest.webmanifest","/scene.webp","/icons/app-192.png","/icons/app-512.png","/assets/index-Dv5yizFY.js","/assets/index-WZ53OmUf.css","/assets/inter-latin-wght-normal-B-_oQOMI.woff2","/assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2"];
/* CACHE and PRECACHE are added by the production build. */
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(PRECACHE)));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('pas-a-pas-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;

  if (event.request.mode === 'navigate' && (url.pathname === '/' || url.pathname === '/index.html')) {
    event.respondWith((async () => {
      try {
        const response = await fetch(event.request);
        if (response.ok) return response;
      } catch { /* The precached entry page is available offline. */ }
      const cache = await caches.open(CACHE);
      return (await cache.match('/index.html')) ?? Response.error();
    })());
  } else if (PRECACHE.includes(url.pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(event.request);
      if (cached) return cached;
      const response = await fetch(event.request);
      if (response.ok) {
        try { await cache.put(event.request, response.clone()); } catch { /* Full or unavailable cache. */ }
      }
      return response;
    })());
  }
});
