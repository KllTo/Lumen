/* Moonlit Caravan. Copyright (c) 2026-2027 KllTo. All rights reserved. See LICENSE.txt.
   Offline support. Always asks the network first, so a new upload shows up straight away;
   the saved copy is only used when there is no connection. */
const CACHE = 'moonlit-caravan-offline';
const FILES = ['./', './index.html', './coop-config.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './art-sky.jpg', './art-moon.webp', './art-far.webp', './art-caravan.webp', './art-guide.webp', './art-birds.webp', './LICENSE.txt'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(new Request(f, { cache: 'reload' })).catch(() => { })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.delete('lumenwild-offline').then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET') return;
  const font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname), own = r.url.startsWith(self.registration.scope); if (!font && !own) return;
  const keep = res => { if (res && res.ok) { const c = res.clone(); caches.open(CACHE).then(k => k.put(r, c)).catch(() => { }); } return res; };
  if (font) { e.respondWith(caches.match(r).then(m => m || fetch(r).then(keep))); return; }
  e.respondWith(fetch(r.mode === 'navigate' ? r.url : r, { cache: 'no-cache' }).then(keep).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('./index.html'))));
});
