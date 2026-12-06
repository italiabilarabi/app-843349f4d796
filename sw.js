const V='iba-v20';
const CORE=['./','index.html','style.css','app.js','data.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','audio.json','a0.dat','a1.dat','a2.dat','a3.dat','a4.dat','audio2.json','b0.dat','data2.js','data3.js','data4.js','data5.js','data6.js','d14.json','d14_0.dat','audio3.json','c0.dat','c1.dat','c2.dat'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok&&res.status===200){const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp))}
    return res}).catch(()=>caches.match('index.html'))));
});
