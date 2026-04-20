// Service worker for PS Sales Cockpit.
// Currently passive - reserved for future automation hooks (badge updates,
// scheduled focus reminders, telemetry to the AI HUB).

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});
