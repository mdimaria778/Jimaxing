// Keeps the app working without signal. Raise the number when any file changes.
const C='gym-log-4';
const FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png',...[400,500,600].map(w=>`fonts/barlow-latin-${w}-normal.woff2`),...[600,700].map(w=>`fonts/barlow-condensed-latin-${w}-normal.woff2`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('gym-log-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.open(C).then(c=>c.match(e.request.mode==='navigate'?'./':e.request)).then(r=>r||fetch(e.request)))});
