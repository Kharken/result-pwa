import {
  ASSETS,
  dynamicCacheName,
  staticCacheName,
} from './src/shared/utils/swData';

self.addEventListener('install', (event) => {
  event.waitUntil(async () => {
    const cache = await caches.open(staticCacheName);
    await cache.addAll(ASSETS);
  });
});

self.addEventListener('activate', async (event) => {
  const cachedKeysArr = await caches.keys();
  await Promise.all(
    cachedKeysArr
      .filter((key) => key !== staticCacheName && key !== dynamicCacheName)
      .map((key) => caches.delete(key)),
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(cacheFirst(event.request));
});

async function cacheFirst(request) {
  const cached = await caches.match(request);
  try {
    return (
      cached ??
      (await fetch(request).then((res) => {
        return networkFirst(request);
      }))
    );
  } catch (error) {
    console.error(error);
    return networkFirst(request);
  }
}

async function networkFirst(request) {
  const cache = await caches.open(dynamicCacheName);

  try {
    const response = await fetch(request);
    await cache.put(request, response.clone());
    return response;
  } catch (error) {
    const cached = await cache.match(request);
    console.error(error);
    return cached ?? caches.match('/offline.html');
  }
}
