const CACHE_NAME = 'histospot-static-v1.6';
const CORE = ['./','./index.html','./data.js','./app.js','./manifest.webmanifest','./histospot-mark.svg','./icon-192.png','./icon-512.png'];
self.addEventListener('install', event => {
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE_NAME);
    await cache.addAll(CORE);
    const assets=await fetch('./asset-manifest.json').then(r=>r.ok?r.json():[]).catch(()=>[]);
    if(assets.length) await cache.addAll(assets.map(p=>'./'+p));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('histospot-static-')&&k!==CACHE_NAME).map(k=>caches.delete(k)));await self.clients.claim();})());
});
self.addEventListener('fetch', event => {
  const req=event.request;
  if(req.method!=='GET')return;
  event.respondWith((async()=>{
    const cached=await caches.match(req);if(cached)return cached;
    try{const res=await fetch(req);if(res.ok&&new URL(req.url).origin===self.location.origin){const c=await caches.open(CACHE_NAME);c.put(req,res.clone());}return res;}
    catch(err){if(req.mode==='navigate')return (await caches.match('./index.html'))||Response.error();return Response.error();}
  })());
});
