const VERSION = '20261216-05';
const CACHE = `manas-quiz-native-${VERSION}`;
const ASSETS = [
  './', './index.html', './app.js', './style.css', './questions.json', './question-distractors.json', './question-answer-overrides.json', './lessons.json', './lesson-quiz-distractors.json', './manifest.webmanifest',
  './scenes/main-menu.json', './scenes/splash-screen.json', './styles/panel-bg-style.json',
  './icon-180.png', './icon-512.png', './assets/Aspalloy LLC logo.png', './assets/Manas-Quiz-icon.png', './assets/BG-Card-Engraving.png', './assets/Oimo-Pattern.svg', './assets/Komuz-Silhouette.svg', './assets/Horse-Silhouette.svg', './assets/Ak-Shoomkar-Silhouette.svg', './assets/Sayakbay-Karalaev-Silhouette.svg', './assets/Jusup-Mamay-Silhouette.svg',
  './assets/Home.png', './assets/Home-Pressed.png', './assets/Glossary.png', './assets/Glossary-Pressed.png',
  './assets/Rating.png', './assets/Rating-Pressed.png', './assets/Statistic.png', './assets/Statistic-Pressed.png',
  './assets/icon.png', './assets/Icon-Pressed.png', './assets/fonts/ZeroCool.otf',
].map(path => `${path}?v=${VERSION}`);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(async cache => {
    await Promise.all(ASSETS.map(async path => {
      const url = new URL(path, self.registration.scope);
      const cacheKey = new URL(url.href);
      cacheKey.searchParams.delete('v');
      const isCss = url.pathname.toLowerCase().endsWith('.css');
      const requestHeaders = isCss ? { Accept: 'text/css,*/*;q=0.1' } : undefined;
      const response = await fetch(new Request(url.href, { cache: 'reload', headers: requestHeaders }));
      if (!response.ok) throw new Error(`Precache failed: ${url.pathname} (${response.status})`);
      if (isCss && !response.headers.get('content-type')?.includes('text/css')) {
        throw new Error(`Precache returned a non-CSS response: ${url.pathname}`);
      }
      await cache.put(cacheKey.href, response);
    }));
  }).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await Promise.all([
      caches.keys().then(keys => Promise.all(
      keys.filter(key => key.startsWith('manas-quiz-') && key !== CACHE).map(key => caches.delete(key)),
      )),
      self.clients.claim(),
    ]);
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;
  if (requestUrl.pathname.endsWith('.css') && event.request.destination !== 'style') {
    event.respondWith(fetch(event.request));
    return;
  }
  requestUrl.searchParams.delete('v');
  const cacheKey = new Request(requestUrl.href);
  event.respondWith(caches.match(cacheKey).then(cached => cached || fetch(event.request).then(response => {
    if (response.ok) event.waitUntil(caches.open(CACHE).then(cache => cache.put(cacheKey, response.clone())));
    return response;
  }).catch(() => event.request.mode === 'navigate' ? caches.match(new URL('./index.html', self.registration.scope).href) : Response.error())));
});
