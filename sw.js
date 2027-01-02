const CACHE_NAME = "shuja-v2";

const FILES = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.json",
  "./app.js"
];

self.addEventListener('install', event=>{
  event.waitUntill(
    caches.open(CACHE_NAME).then(cache =>{
      return cache.addAll(FILES);
    })
  );
});
self.addEventListener('activate', event=>{
  event.waitUntill(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if(key !== CACHE_NAME){
            return caches.delete(key)
          }
        })
      )
    })
  )
})

self.addEventListener("fetch", event =>{
  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request);
    })
  );
});
