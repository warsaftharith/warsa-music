
const APP_BASE = "/warsa-music/";
const CACHE_NAME = "warsa-music-v1";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      try {
        await cache.add(APP_BASE);
      } catch (error) {
        console.warn("App shell belum berhasil di-cache:", error);
      }
    })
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
              name.startsWith("warsa-music-") &&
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

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Hanya tangani file dari domain dan folder Warsa Music sendiri.
  if (
    url.origin !== self.location.origin ||
    !url.pathname.startsWith(APP_BASE)
  ) {
    return;
  }

  // Jangan cache file audio.
  if (request.destination === "audio") return;

  // Halaman utama: utamakan jaringan, gunakan cache sebagai fallback.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();

            caches.open(CACHE_NAME).then((cache) => {
              cache.put(APP_BASE, copy);
            });
          }

          return response;
        })
        .catch(async () => {
          return (
            (await caches.match(APP_BASE)) ||
            Response.error()
          );
        })
    );

    return;
  }

  // Cache-first untuk aset aplikasi.
  const cacheableTypes = [
    "script",
    "style",
    "image",
    "font",
  ];

  if (!cacheableTypes.includes(request.destination)) return;

  event.respondWith(
    caches.match(request).then(async (cachedResponse) => {
      if (cachedResponse) return cachedResponse;

      const response = await fetch(request);

      if (response.ok) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone());
      }

      return response;
    })
  );
});
