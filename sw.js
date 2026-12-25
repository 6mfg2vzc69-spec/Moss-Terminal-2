// Online: always fetch the latest files. Offline: use the saved copy.
const C='moss-v6';
const FILES=['./','index.html','program.js','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('moss-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Weak signal: use the saved copy after 3 seconds. Fonts are saved too.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 const font=/fonts\.(googleapis|gstatic)\.com$/.test(new URL(r.url).hostname);
 const saved=()=>caches.match(r,{ignoreSearch:!font});
 const net=fetch(r,font?{}:{cache:'no-cache'}).then(res=>{if(res.ok||(font&&res.type==='opaque')){const x=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,x)))}return res});
 e.waitUntil(net.catch(()=>{}));
 if(font){e.respondWith(saved().then(m=>m||net));return}
 const slow=new Promise(ok=>setTimeout(ok,3000)).then(saved).then(m=>m||net);
 e.respondWith(Promise.race([net,slow]).catch(()=>saved()))});
