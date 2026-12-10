// ページ一式を端末に保存し、通信がなくても開けるようにする
const CACHE = "saa-quiz-0aeaaca514c4";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
// 通信できるときは最新を取りに行き、できないときは保存済みのものを返す
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  // cache: "no-cache" で、ブラウザに保存された古い版（GitHub Pages は最大 10 分保存させる）を使わず、毎回配信元に新しい版がないか確かめる
  e.respondWith(fetch(e.request.url, { cache: "no-cache" }).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html"))));
});
