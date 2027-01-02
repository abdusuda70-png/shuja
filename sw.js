const CACHE_NAME = "shuja-v1";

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
