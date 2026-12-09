const CACHE = 'manas-quiz-v6-native-scene';
const ASSETS = [
  './',
  './index.html',
  './app.js',
  './style.css',
  './questions.json',
  './manifest.webmanifest',
  './scenes/main-menu.json',
  './scenes/splash-screen.json',
  './styles/panel-bg-style.json',
  './icon-180.png',
  './icon-512.png',
  './assets/Aspalloy LLC logo.png',
  './assets/BG-Card-Engraving.png',
  './assets/Home.png',
  './assets/Home-Pressed.png',
  './assets/Glossary.png',
  './assets/Glossary-Pressed.png',
  './assets/Rating.png',
  './assets/Rating-Pressed.png',
  './assets/Statistic.png',
  './assets/Statistic-Pressed.png',
  './assets/icon.png',
  './assets/Icon-Pressed.png',
  './assets/fonts/ZeroCool.otf',
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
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
  if (new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response.ok) event.waitUntil(caches.open(CACHE).then(cache => cache.put(event.request, response.clone())));
    return response;
  }).catch(() => event.request.mode === 'navigate' ? caches.match('./index.html') : Response.error())));
});
