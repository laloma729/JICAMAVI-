const CACHE = 'famivoz-v2';
const ASSETS = ['./', './index.html', './manifest.json', './icon.svg', './config.js'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith('famivoz-') && key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then(cached => cached || caches.match('./')))
  );
});

self.addEventListener('push', event => {
  let payload = {
    title: 'FamiVoz',
    body: 'Tienes una nueva notificación',
    url: '/',
    data: {}
  };
  try {
    if (event.data) payload = { ...payload, ...event.data.json() };
  } catch (_error) {}

  event.waitUntil(self.registration.showNotification(payload.title, {
    body: payload.body,
    icon: './icon.svg',
    badge: './icon.svg',
    tag: 'famivoz-' + (payload.data?.type || 'aviso'),
    renotify: true,
    data: { url: payload.url || '/', ...(payload.data || {}) }
  }));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || '/', self.location.origin).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const client of list) {
        if (client.url.startsWith(self.location.origin) && 'focus' in client) {
          return client.focus().then(() => client.navigate ? client.navigate(target) : client);
        }
      }
      return self.clients.openWindow(target);
    })
  );
});

self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});
