const C="chiromantia-2.7.0.u2538400a";const A=["./","./index.html","./chiromantia.html","./manifest.webmanifest","./icon.svg"];
/*fff-upd*/self.addEventListener('message',function(e){if(e.data&&(e.data==='SKIP_WAITING'||e.data.type==='SKIP_WAITING'))self.skipWaiting();});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method==='GET'&&u.origin===self.location.origin&&u.pathname.endsWith('/version.json')){e.stopImmediatePropagation();e.respondWith(fetch(e.request,{cache:'no-store'}));}});
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(function(u){return new Request(u,{cache:'reload'})}))));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('chiromantia-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(caches.match(e.request,{ignoreSearch:e.request.mode==="navigate"}).then(r=>r||fetch(e.request)));});
