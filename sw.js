const CACHE_NAME = 'video-cache-v2';
const FILES_TO_CACHE = [
  './',
  './index.html',
  './videos/video-1.mp4',
  './videos/video-2.mp4',
  './videos/video-3.mp4',
  './videos/video-4.mp4',
  './videos/video-5.mp4',
  './videos/video-6.mp4',
  './videos/video-7.mp4',
  './videos/video-8.mp4',
  './videos/video-9.mp4',
  './videos/video-10.mp4',
  './videos/video-11.mp4',
  './videos/video-12.mp4',
  './videos/video-13.mp4'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(FILES_TO_CACHE))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => response || fetch(event.request))
  );
});
