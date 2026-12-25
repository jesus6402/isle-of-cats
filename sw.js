// Při změně souborů zvyš číslo verze
const CACHE='ostrov-kocek-2';
const FILES=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "nunito-latin-wght-normal.woff2", "nunito-latin-ext-wght-normal.woff2", "baloo-2-latin-wght-normal.woff2", "baloo-2-latin-ext-wght-normal.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ostrov-kocek-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const key=e.request.mode==='navigate'?'./':e.request;
 e.respondWith(caches.open(CACHE).then(c=>c.match(key,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
