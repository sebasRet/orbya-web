self.addEventListener("install", (e) => {
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(clients.claim());
});

self.addEventListener("fetch", () => {
  // Mantiene la conexión en vivo para Firebase y WebRTC
});
