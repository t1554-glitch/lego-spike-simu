// 每次更新任何 HTML、圖片或資料後，請把下方 v1 改成 v2、v3...
// 學生下次連網開啟時，瀏覽器就會自動清掉舊快取並換成新版！
const CACHE_NAME = 'spike-toolbox-v10';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './examples.html',
  './motor-simu.html',
  './map-builder.html',
  './slides.html',
  './slides/01.jpg',
  './slides/02.jpg',
  './slides/03.jpg',
  './slides/04.jpg',
  './slides/05.jpg',
  './slides/06.jpg',
  './slides/07.jpg',
  './slides/08.jpg',
  './slides/09.jpg',
  './slides/10.jpg',
  './slides/11.jpg',
  './slides/12.jpg',
  './slides/13.jpg',
  './slides/14.jpg',
  './slides/15.jpg',
  './slides/16.jpg',
  './slides/17.jpg',
  './slides/18.jpg',
  './manifest.json',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './images/example_1_motor_error.png',
  './images/example_2_obstacle_avoid.png',
  './images/example_3_pd_dual.png',
  './images/example_4_pd_quad.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return res;
      }).catch(() => {
        if (req.mode === 'navigate') return caches.match('./index.html');
        return new Response('', { status: 503, statusText: 'Offline' });
      });
    })
  );
});
