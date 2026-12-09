const CACHE = 'manas-quiz-v4-godot';
const SHELL = [
  './',
  './index.html',
  './Manas Quiz.html',
  './Manas Quiz.js',
  './Manas Quiz.pck',
  './Manas Quiz.audio.worklet.js',
  './Manas Quiz.audio.position.worklet.js',
  './Manas Quiz.png',
  './Manas Quiz.icon.png',
  './Manas Quiz.apple-touch-icon.png',
  './manifest.webmanifest',
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(Promise.all([
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key.startsWith('manas-quiz-') && key !== CACHE).map(key => caches.delete(key)),
    )),
    self.clients.claim(),
  ]));
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response.ok && new URL(event.request.url).origin === self.location.origin) {
      event.waitUntil(caches.open(CACHE).then(cache => cache.put(event.request, response.clone())));
    }
    return response;
  }).catch(() => caches.match('./index.html'))));
});
