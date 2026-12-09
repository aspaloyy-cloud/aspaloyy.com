const CACHE = 'manas-quiz-v3';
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
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('manas-quiz-') && key !== CACHE).map(key => caches.delete(key)),
  )));
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    const copy = response.clone();
    caches.open(CACHE).then(cache => cache.put(event.request, copy));
    return response;
  }).catch(() => caches.match('./index.html'))));
});
