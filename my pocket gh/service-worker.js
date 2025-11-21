self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("my-gh-result-cache").then((cache) => {
      return cache.addAll([
        "index.html",
        "manifest.json",
        "image/gh.png",
      ]);
    })
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});