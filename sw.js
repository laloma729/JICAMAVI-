const CACHE = 'jicamavi-v5-pwa-android';
const ASSETS = ['./', './index.html', './manifest.json', './icon.svg', './icons/icon-192.png', './icons/icon-512.png', './config.js'];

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
      .then(keys => Promise.all(
        keys.filter(key => (key.startsWith('jicamavi-') || key.startsWith('famivoz-')) && key !== CACHE)
          .map(key => caches.delete(key))
      ))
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
  let payload = { title: 'JICAMAVI', body: 'Tienes una nueva notificación', url: './', data: {} };
  try {
    if (event.data) payload = { ...payload, ...event.data.json() };
  } catch (_) {}
  event.waitUntil(self.registration.showNotification(payload.title, {
    body: payload.body,
    icon: './icons/icon-192.png',
    badge: './icons/icon-192.png',
    tag: 'jicamavi-' + (payload.data?.type || 'aviso'),
    renotify: true,
    data: { url: payload.url || './', ...(payload.data || {}) }
  }));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const scopeUrl = new URL(self.registration.scope);
  const raw = event.notification.data?.url || './';
  let target = raw === '/' ? scopeUrl : new URL(raw, scopeUrl);
  if (target.origin !== scopeUrl.origin || !target.pathname.startsWith(scopeUrl.pathname)) target = scopeUrl;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (const client of list) {
        if (client.url.startsWith(scopeUrl.href) && 'focus' in client) {
          return client.focus().then(() => client.navigate ? client.navigate(target.href) : client);
        }
      }
      return self.clients.openWindow(target.href);
    })
  );
});

self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});
