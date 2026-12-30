// Offline support. Serves the saved copy first, then refreshes it in the background.
const CACHE = 'diary-2027-v1'
const SHELL = ['./', 'index.html', 'styles.css', 'app.js', 'art.js', 'store.js', 'picture.js', 'manifest.webmanifest',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png']
const FONTS = ['https://fonts.googleapis.com', 'https://fonts.gstatic.com']

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()))
})
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('diary-2027-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()))
})
self.addEventListener('fetch', e => {
  const { request } = e
  const url = new URL(request.url)
  if (request.method !== 'GET' || (url.origin !== location.origin && !FONTS.includes(url.origin))) return
  e.respondWith((async () => {
    const cache = await caches.open(CACHE)
    const saved = await cache.match(request, { ignoreSearch: url.origin === location.origin })
    const fresh = fetch(request).then(res => {
      if (res.ok) cache.put(url.origin === location.origin ? url.origin + url.pathname : request, res.clone())
      return res
    })
    if (saved) { e.waitUntil(fresh.catch(() => {})); return saved }
    return fresh
  })())
})
