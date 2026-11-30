/* Service Worker: makes the app (text, pages, fonts) work offline.
   Audio is NOT handled here: the app stores downloaded surahs itself in 'mushaf-audio-v1'. */
const CACHE = 'mushaf-app-v5';
const SHELL = [
  './', 'index.html', 'style.css', 'script.js', 'manifest.json',
  'data/quran-simple.xml', 'data/reciters.json',
  'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'app-icon.png', 'apple-touch-icon.png',
  'fonts/AmiriQuran-Regular.woff2', 'fonts/Amiri-Regular.woff2', 'fonts/Amiri-Bold.woff2',
  'fonts/ScheherazadeNew-Regular.woff2', 'fonts/ScheherazadeNew-Bold.woff2',
  'fonts/NotoNaskhArabic.woff2',
  'fonts/Tajawal-Regular.woff2', 'fonts/Tajawal-Medium.woff2', 'fonts/Tajawal-Bold.woff2', 'fonts/Tajawal-ExtraBold.woff2'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('mushaf-app-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // audio on archive.org etc.

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      const network = fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      });
      if (hit) { network.catch(() => {}); return hit; } // cache first, refresh in background
      return network.catch(() => (req.mode === 'navigate' ? caches.match('index.html') : Response.error()));
    })
  );
});
