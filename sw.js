// 電波がなくても開けるように、最後に開いた画面を控えておく。つながるときは必ず新しいほうを使う。
const C = 'fq-1'
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, k))) } return r }).catch(() => caches.match(e.request, { ignoreSearch: true })))
})
