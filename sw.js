// Relance : service worker. Page et données d'exercices : réseau d'abord (mises à jour automatiques), cache si hors ligne.
// Images et polices : cache d'abord. Les données de l'utilisateur (localStorage) ne sont jamais touchées ici.
const V = "relance-76c661c19c", CORE = ["./", "index.html", "vendor/preact-htm.js", "exercises.json", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).catch(() => {})); });
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== V && k !== "relance-img" && k !== "relance-fonts") await caches.delete(k);
  await self.clients.claim();
})()));
const fresh = async (req, key) => {
  const c = await caches.open(V);
  try { const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 4000);
    const r = await fetch(req, { cache: "no-cache", signal: ctl.signal }); clearTimeout(t);
    if (r.ok) c.put(key || req, r.clone()); return r;
  } catch (e) { return (await c.match(key || req)) || (await c.match("index.html")) || Response.error(); }
};
const stored = async (req, name) => {
  const c = await caches.open(name); const hit = await c.match(req); if (hit) return hit;
  const r = await fetch(req); if (r.ok || r.type === "opaque") c.put(req, r.clone()); return r;
};
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url); if (e.request.method !== "GET") return;
  if (u.origin === location.origin) {
    if (e.request.mode === "navigate") return e.respondWith(fresh(e.request, "index.html"));
    if (u.pathname.includes("/img/")) return e.respondWith(stored(e.request, "relance-img"));
    return e.respondWith(fresh(e.request));
  }
  if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return e.respondWith(stored(e.request, "relance-fonts"));
});
