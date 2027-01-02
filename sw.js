// A separate cache for this project on the shared GitHub Pages origin.
const prefix='azriel-portfolio-',version=prefix+'multiverse-2-throne8'
const rootURL=new URL('./',self.location.href)
const pages='index tentang skill proyek pengalaman galeri sertifikat kontak recruiter 404'.split(' ').map(s=>s+'.html')
const components='main language plus style opening cinema cursor epilogue explore extras realm studio videos universe multiverse'.split(' ')
const core=[...pages,'assets/keeper.webp','assets/throne-denim.webp','assets/glass-memories.webp','assets/az-dev-v7.webp','assets/az-creative-v7.webp','assets/az-leader-v7.webp','assets/hmit-mic.webp','manifest.webmanifest','icon-192.png','icon-512.png','assets/body.woff2','assets/title.woff2','assets/cv.pdf','assets/azriel.png']
for(const n of components){
 if(!['cursor','style'].includes(n))core.push(n+'.js')
 if(!['language','main'].includes(n))core.push(n+'.css')
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(version)
 await c.addAll(core.map(path=>new Request(new URL(path,rootURL),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url)
 if(req.method!=='GET'||!u.href.startsWith(rootURL.href)||req.headers.has('range'))return
 const path=u.pathname.slice(rootURL.pathname.length)||'index.html'
 const shell=core.includes(path)
 const asset=/^assets\/[\w.-]+\.(svg|webp|jpg|png)$/.test(path)
 if(!shell&&!asset&&req.mode!=='navigate')return
 const key=new URL(path,rootURL).href
 e.respondWith((async()=>{
  const c=await caches.open(version)
  const hit=await c.match(key)
  if(asset&&hit&&req.cache!=='reload'&&req.cache!=='no-cache')return hit
  try{
   const response=await fetch(req)
   if(response.ok&&!response.redirected){
    try{await c.put(key,response.clone())}catch{}
   }else if(hit&&response.status>=500)return hit
   return response
  }catch{
   if(hit)return hit
   if(req.mode==='navigate')return (await c.match(new URL('404.html',rootURL).href))||Response.error()
   if(asset)return new Response('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320"><rect width="480" height="320" fill="#0a2721"/><text x="240" y="165" text-anchor="middle" fill="#ffdf97" font-size="22">AZ · Offline</text></svg>',{headers:{'Content-Type':'image/svg+xml'}})
   return Response.error()
  }
 })())
})
