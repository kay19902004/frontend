const CACHE_NAME = "soundscape-user-ui-v1";
const ASSETS = [
  "/user/",
  "/user/index.html",
  "/user/zhuye.html",
  "/user/video_data.js",
  "/user/js/websocket-manager.js",
  "/user/manifest.webmanifest",
  "/user/icon.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);

  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith("/user/")) return;
  if (req.method !== "GET") return;

  const isShell =
    req.mode === "navigate" ||
    url.pathname === "/user/" ||
    url.pathname === "/user/index.html" ||
    url.pathname === "/user/zhuye.html";

  event.respondWith(
    (async () => {
      if (isShell) {
        try {
          const res = await fetch(req);
          const copy = res.clone();
          event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)));
          return res;
        } catch {
          return (await caches.match(req)) || (await caches.match("/user/"));
        }
      }

      const cached = await caches.match(req);
      if (cached) return cached;
      try {
        const res = await fetch(req);
        const copy = res.clone();
        event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)));
        return res;
      } catch {
        return await caches.match("/user/");
      }
    })(),
  );
});

