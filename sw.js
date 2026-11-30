// Nur die App-Hülle cachen. Vault-Daten kommen immer frisch von GitHub.
const CACHE = "dm-v6";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return; // GitHub-API nie cachen
  if (e.request.method !== "GET") return;
  // Immer erst frisch vom Server (am HTTP-Cache vorbei), offline aus dem Cache
  e.respondWith(fetch(e.request.url, { cache: "no-store" }).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
