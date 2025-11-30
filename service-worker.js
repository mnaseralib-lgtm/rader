self.addEventListener('install', e => {
  e.waitUntil(caches.open('pwa-cache').then(cache => cache.add([
    './',
    'index.html',
    'app.js',
    'styles.css'
  ])));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});