// ChaloRamiye offline support. Network first, so players always get the newest page when online;
// the last good copy opens when there is no connection. Version checks (?v=...) are never cached.
const C = 'cr-v1';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'])));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;   // the TV link's servers are not ours to cache
  const key = r.mode === 'navigate' || u.pathname.endsWith('/index.html') ? './' : r;
  e.respondWith(fetch(r).then(res => {
    if (res.ok && !u.search) { const cp = res.clone(); caches.open(C).then(c => c.put(key, cp)); }
    return res;
  }).catch(() => caches.match(key).then(m => m || caches.match('./'))));
});
