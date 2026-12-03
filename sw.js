/* يخزّن ملفات التطبيق ليعمل دون إنترنت. غيّر رقم النسخة عند أي تعديل. */
const CACHE='ff-v1';
const FILES=['./','index.html','manifest.json','fonts/fonts.css',
 'fonts/tajawal-arabic-400.woff2','fonts/tajawal-arabic-500.woff2','fonts/tajawal-arabic-700.woff2','fonts/tajawal-arabic-800.woff2',
 'fonts/tajawal-latin-400.woff2','fonts/tajawal-latin-500.woff2','fonts/tajawal-latin-700.woff2','fonts/tajawal-latin-800.woff2',
 'icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
  const net=fetch(e.request).then(r=>{if(r&&r.ok&&new URL(e.request.url).origin===location.origin){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit);
  return hit||net;
 }));
});
