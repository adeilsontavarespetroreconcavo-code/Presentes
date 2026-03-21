const CACHE_NAME = 'ps-digital-v3'; // Suba a versão sempre que mudar o código
const assets = [
  './',
  './index.html',     // Mude de index2.html para index.html se renomeou o arquivo
  './PSdigital.png',
  './manifest.json'   // IMPORTANTE: Adicione o manifesto aqui
];

self.addEventListener('install', event => {
  self.skipWaiting(); 
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      // Usamos um log para você conferir no console do F12 se o cache funcionou
      console.log('Cacheando arquivos assets');
      return cache.addAll(assets);
    })
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      );
    })
  );
});

self.addEventListener('fetch', event => {
  // Estratégia: Tenta rede primeiro, se falhar (offline), busca no cache
  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request);
    })
  );
});