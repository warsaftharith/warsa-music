
const APP_BASE = "/warsa-music/";

const CACHE_NAME = "warsa-music-v2";
const IMAGE_CACHE_NAME = "warsa-music-images-v1";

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
              name !== CACHE_NAME &&
              name !== IMAGE_CACHE_NAME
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

  // Jangan cache audio.
  if (request.destination === "audio") return;

  // Cache gambar, termasuk gambar dari domain eksternal.
  if (request.destination === "image") {
    event.respondWith(
      (async () => {
        const cache = await caches.open(IMAGE_CACHE_NAME);

        try {
          const response = await fetch(request);

          if (response.ok || response.type === "opaque") {
            await cache.put(request, response.clone());
          }

          return response;
        } catch (error) {
          const cachedResponse = await cache.match(request);

          if (cachedResponse) {
            return cachedResponse;
          }

          return Response.error();
        }
      })()
    );

    return;
  }

  // Selanjutnya hanya tangani aset dari domain aplikasi sendiri.
  if (
    url.origin !== self.location.origin ||
    !url.pathname.startsWith(APP_BASE)
  ) {
    return;
  }

  // Halaman utama: jaringan terlebih dahulu, cache sebagai fallback.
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
