/* DMM Software Ecosystem — Extreme-Speed Stale-While-Revalidate Service Worker */
const SW_VERSION = "dmm-sw-v12";
const PRECACHE_URLS = [
  "./shared/tokens.css?v=11",
  "./shared/shell.js?v=11",
  "./shared/data-loader.js?v=11",
  "./shared/asset-map.js?v=11",
  "./shared/home-bundle.json?v=11",
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(SW_VERSION).then((cache) =>
      Promise.allSettled(PRECACHE_URLS.map((u) => cache.add(new Request(u, { cache: "no-cache" }))))
    )
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== SW_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function isCacheFirstAsset(url) {
  const p = url.pathname;
  if (p.includes("/assets/opt/")) return true;
  if (url.searchParams.get("v") === "11" && !p.endsWith(".json")) return true;
  return /\.(png|webp|jpg|jpeg|ico|woff2)$/i.test(p);
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  let url;
  try {
    url = new URL(req.url);
  } catch {
    return;
  }
  if (url.origin !== self.location.origin) return;
  if (url.pathname.includes("/updates/")) return;

  // 1. HTML navigations: instant Cache-first with background SWR refresh
  if (req.mode === "navigate" || req.destination === "document" || url.pathname.endsWith(".html") || url.pathname === "/") {
    event.respondWith(
      caches.open(SW_VERSION).then(async (cache) => {
        const cached = await cache.match(req, { ignoreSearch: false });
        const netPromise = fetch(new Request(req.url, { cache: "no-cache" }))
          .then((res) => {
            if (res && res.ok) cache.put(req, res.clone());
            return res;
          })
          .catch(() => null);
        if (cached) {
          event.waitUntil(netPromise);
          return cached;
        }
        const netRes = await netPromise;
        return netRes || (await cache.match("./index.html")) || Response.error();
      })
    );
    return;
  }

  // 2. Versioned static modules/CSS & immutable optimized images: pure Cache-First
  if (isCacheFirstAsset(url)) {
    event.respondWith(
      caches.open(SW_VERSION).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const res = await fetch(req);
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      })
    );
    return;
  }

  // 3. Ecosystem JSON & explicit no-cache requests: Network-First (offline fallback to cache)
  if (url.pathname.endsWith(".json") || req.cache === "no-cache") {
    event.respondWith(
      caches.open(SW_VERSION).then(async (cache) => {
        try {
          const netRes = await fetch(new Request(req.url, { cache: "no-cache" }));
          if (netRes && netRes.ok) cache.put(req, netRes.clone());
          return netRes;
        } catch {
          return (await cache.match(req)) || Response.error();
        }
      })
    );
    return;
  }

  // 4. Unversioned CSS/JS: Stale-While-Revalidate
  event.respondWith(
    caches.open(SW_VERSION).then(async (cache) => {
      const cached = await cache.match(req);
      const netPromise = fetch(new Request(req.url, { cache: "no-cache" }))
        .then((res) => {
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        })
        .catch(() => null);
      if (cached) {
        event.waitUntil(netPromise);
        return cached;
      }
      return (await netPromise) || Response.error();
    })
  );
});
