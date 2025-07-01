import { ASSETS, staticCacheName } from './shared/utils/swData';
const WB_MANIFEST = self.__WB_MANIFEST;
self.addEventListener('install', (event) => {
  caches.open(staticCacheName).then((cache) => {
    console.log('Caches and ASSETS', cache);
    void cache.addAll(ASSETS);
  });
});

self.addEventListener('activate', (event) => {});

self.addEventListener('fetch', (event) => {});
