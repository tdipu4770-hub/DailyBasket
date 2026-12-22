const CACHE_NAME = "dailybasket-shell-v23";
self.addEventListener("install", event => {
  self.skipWaiting();
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("dailybasket-shell-") && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || request.mode !== "navigate") return;
  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      const cached = await caches.match(request);
      if (cached) return cached;
      return new Response("<!doctype html><html><meta name='viewport' content='width=device-width,initial-scale=1'><title>DailyBasket offline</title><body style='font-family:Arial;padding:24px'><h2>You're offline</h2><p>Please connect to the internet and reload DailyBasket.</p></body></html>", {headers:{"Content-Type":"text/html; charset=utf-8"},status:200});
    }
  })());
});