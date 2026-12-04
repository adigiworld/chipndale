
const CACHE_NAME = "chip-dale-pwa-v1";
const OFFLINE_URL = "/offline";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.add(OFFLINE_URL)
    )
  );

  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames
          .filter(
            (name) =>
              name.startsWith("chip-dale-pwa-") &&
              name !== CACHE_NAME
          )
          .map((name) => caches.delete(name))
      )
    )
  );

  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (
    request.method !== "GET" ||
    url.origin !== self.location.origin ||
    request.mode !== "navigate"
  ) {
    return;
  }

  // Do not intercept private or dynamic routes.
  if (
    url.pathname.startsWith("/admin") ||
    url.pathname.startsWith("/parent") ||
    url.pathname.startsWith("/api")
  ) {
    return;
  }

  event.respondWith(
    fetch(request).catch(async () => {
      const cache = await caches.open(CACHE_NAME);

      return (
        await cache.match(OFFLINE_URL)
      ) || new Response("You are offline.", {
        status: 503,
        headers: {
          "Content-Type": "text/plain",
        },
      });
    })
  );
});
