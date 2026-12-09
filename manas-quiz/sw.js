const VERSION = '20261209-12';
const CACHE = `manas-quiz-native-${VERSION}`;
const ASSETS = [
  './', './index.html', './app.js', './style.css', './questions.json', './question-distractors.json', './question-answer-overrides.json', './manifest.webmanifest',
  './scenes/main-menu.json', './scenes/splash-screen.json', './styles/panel-bg-style.json',
  './icon-180.png', './icon-512.png', './assets/Aspalloy LLC logo.png', './assets/BG-Card-Engraving.png',
  './assets/Home.png', './assets/Home-Pressed.png', './assets/Glossary.png', './assets/Glossary-Pressed.png',
  './assets/Rating.png', './assets/Rating-Pressed.png', './assets/Statistic.png', './assets/Statistic-Pressed.png',
  './assets/icon.png', './assets/Icon-Pressed.png', './assets/fonts/ZeroCool.otf',
].map(path => `${path}?v=${VERSION}`);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(async cache => {
    await Promise.all(ASSETS.map(async path => {
      const url = new URL(path, self.registration.scope);
      const cacheKey = new URL(url.href);
      cacheKey.search = '';
      const response = await fetch(new Request(url.href, { cache: 'reload' }));
      if (!response.ok) throw new Error(`Precache failed: ${url.pathname} (${response.status})`);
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
    const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    await Promise.all(clients.map(client=>typeof client.navigate==='function'?client.navigate(client.url).catch(()=>undefined):undefined));
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;
  requestUrl.search = '';
  const cacheKey = new Request(requestUrl.href);
  event.respondWith(caches.match(cacheKey).then(cached => cached || fetch(event.request).then(response => {
    if (response.ok) event.waitUntil(caches.open(CACHE).then(cache => cache.put(cacheKey, response.clone())));
    return response;
  }).catch(() => event.request.mode === 'navigate' ? caches.match(new URL('./index.html', self.registration.scope).href) : Response.error())));
});
