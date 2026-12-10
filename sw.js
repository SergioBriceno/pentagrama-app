// Caché para usar la app sin internet. Versión 20261210-1322-e7ba738c
const V='pac-20261210-1322-e7ba738c',FILES=["./", "index.html", "acordes.html", "escalas.html", "manifest.webmanifest", "jszip.min.js", "fonts/fonts.css", "fonts/Alegreya-500.woff2", "fonts/AlegreyaSans-400.woff2", "fonts/AlegreyaSans-500.woff2", "fonts/AlegreyaSans-700.woff2", "fonts/NotoMusic-400.woff2", "fonts/NotoMusic-sym.woff2", "icon/icon-180.png", "icon/icon-32.png", "icon/icon-512.png", "icon/icon.svg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>caches.match('index.html'))))});
