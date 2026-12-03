// Only cache the app shell. Vault data always comes fresh from GitHub.
const CACHE = "dm-2ab0e56";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return; // never cache the GitHub API
  if (e.request.method !== "GET") return;
  // Always fresh from the server first (bypassing the HTTP cache), offline from the cache
  e.respondWith(fetch(e.request.url, { cache: "no-store" }).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
