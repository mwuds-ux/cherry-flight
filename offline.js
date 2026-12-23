const page=new URL('index.html',self.registration.scope).href
self.addEventListener('install',e=>e.waitUntil(caches.open('bosov-pages').then(c=>c.add(new Request(page,{cache:'reload'}))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.mode!=='navigate'||![page,self.registration.scope].includes(e.request.url.split('?')[0]))return
 e.respondWith((async()=>{
 const cache=await caches.open('bosov-pages')
 try{const res=await fetch(e.request,{cache:'no-store'})
 if(res.ok)await cache.put(page,res.clone()).catch(()=>{})
 else if(res.status>=500)return (await cache.match(page))||res
 return res}
 catch{return (await cache.match(page))||Response.error()}
 })())
})
