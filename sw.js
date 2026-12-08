// Network first for HTML: never retain an old album list when online.
const CACHE='hoer-stemmer-shell-streaming-v4';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('hoer-stemmer-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const r=e.request; if(r.method!=='GET'||r.mode!=='navigate'||new URL(r.url).origin!==self.location.origin)return;
e.respondWith((async()=>{try{return await fetch(r,{cache:'no-store'});}catch{return new Response('<html lang="da"><meta name="viewport" content="width=device-width"><h1>Hør stemmer nu!</h1><p>Radioen kræver internet. Forbind igen og genindlæs siden.</p></html>',{headers:{'Content-Type':'text/html; charset=utf-8'}});}})());});
