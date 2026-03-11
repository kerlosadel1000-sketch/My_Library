const cacheName = 'library-v1';
const assets = ['./', './index.html', './manifest.json'];

// تثبيت وحفظ الملفات الأساسية
self.addEventListener('install', e => {
  e.waitUntil(caches.open(cacheName).then(cache => cache.addAll(assets)));
});

// تشغيل الموقع من الذاكرة (Cache) لو مفيش نت
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});
