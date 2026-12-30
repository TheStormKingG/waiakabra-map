// Keeps the whole map on the phone, so it opens with no signal.
const V='waiakabra-199f86ffd5',FILES=["./","app.css","app.js","fonts/ah-400.woff2","fonts/ah-700.woff2","fonts/np-600.woff2","fonts/np-700.woff2","fonts/np-800.woff2","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('waiakabra-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;e.respondWith(caches.open(V).then(c=>c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true}).then(m=>m||fetch(r).catch(()=>r.mode==='navigate'?c.match('./'):Response.error()))));});
