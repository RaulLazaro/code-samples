// The demo no longer uses a service worker for its mock backend. Visitors who
// loaded an earlier version still have one registered at this scope, so this
// file stays where they look for an update: it unregisters the worker and
// reloads the page once, after which the in-page mock takes over.
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      await self.registration.unregister();
      const clients = await self.clients.matchAll({ type: "window" });
      await Promise.all(
        clients.map((client) =>
          Promise.resolve(client.navigate(client.url)).catch(() => {})
        )
      );
    })()
  );
});
