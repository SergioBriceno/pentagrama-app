// Caché para usar la app sin internet (primero la red, para recibir actualizaciones). Versión 20261211-1208-2e6837e2
const V='pac-20261211-1208-2e6837e2',FILES=["./", "index.html", "acordes.html", "escalas.html", "manifest.webmanifest", "jszip.min.js", "alphaTab.min.js", "fonts/fonts.css", "fonts/Alegreya-500.woff2", "fonts/AlegreyaSans-400.woff2", "fonts/AlegreyaSans-500.woff2", "fonts/AlegreyaSans-700.woff2", "fonts/NotoMusic-400.woff2", "fonts/NotoMusic-sym.woff2", "icon/icon-180.png", "icon/icon-32.png", "icon/icon-512.png", "icon/icon.svg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
