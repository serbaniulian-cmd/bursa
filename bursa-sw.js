/* Deschidere fără internet: întâi rețeaua, apoi copia salvată */
const CACHE = "bursa-v2", FIRE = "https://www.gstatic.com/firebasejs/10.12.2/";
const ASSETS = ["./", "index.html", "tema.js", "bursa.webmanifest", "bursa-192.png", "apple-touch-icon.png", "/hub/hub-auth.js", "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js", "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js", "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => Promise.all(ASSETS.map(a => c.add(a).catch(() => {}))))));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("bursa-") && k !== CACHE).map(k => caches.delete(k))))));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || !(u.origin === location.origin || r.url.startsWith(FIRE))) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok || res.type === "opaque") { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
    return res;
  }).catch(() => caches.open(CACHE).then(c => c.match(r, { ignoreSearch: true })
    .then(m => m || (r.mode === "navigate" ? c.match("index.html") : Response.error())))));
});
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", () => self.clients.claim());
