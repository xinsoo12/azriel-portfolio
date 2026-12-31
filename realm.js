;(()=>{
 const make=(tag,cls,html='')=>{
  const node=document.createElement(tag)
  node.className=cls;node.innerHTML=html
  return node
 }
 const quiet=()=>reduced.matches||root.classList.contains('quiet')
 const clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
 const tau=Math.PI*2
 function sky(){
  const h=new Date().getHours()
  root.dataset.light=h<5||h>=19?'stars':h<10?'dawn':h<16?'day':'sunset'
 }
 sky();setInterval(sky,60000)
 // Schedule frames only while a scene is visible. Repaint stationary scenes after resize.
 function scene(node,paint){
  let visible=false,id=0,last=0
  function tick(t){
   id=0
   if(!visible)return
   const dt=Math.min(.033,(t-last)/1000)
   last=t
   if(paint(t/1000,dt)&&!quiet())wake()
  }
  function wake(){if(visible&&!id)id=requestAnimationFrame(tick)}
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;last=performance.now();wake()}).observe(node)
  new ResizeObserver(wake).observe(node)
  new MutationObserver(wake).observe(root,{attributes:true,attributeFilter:['class','data-light']})
  reduced.addEventListener('change',wake)
  return wake
 }
 function drag(node,start,move,end){
  let active
  node.addEventListener('pointerdown',e=>{
   if(active!=null||e.button!==0)return
   active=e.pointerId;node.setPointerCapture(active);start(e)
  })
  node.addEventListener('pointermove',e=>{if(e.pointerId===active)move(e)})
  node.addEventListener('lostpointercapture',e=>{if(e.pointerId===active){active=null;end(e)}})
 }
 if($('#beranda')){
  const destinations=['proyek','skill','tentang','pengalaman','galeri','sertifikat','kontak']
  const names=en?['Projects','Skills','About','Experience','Gallery','Certificates','Contact']:['Proyek','Skill','Tentang','Pengalaman','Galeri','Sertifikat','Kontak']
  const world=make('section','wrap atlas',`<div class="azTitle"><h2>Explore <span>Mode</span></h2><small>${tr('Geser untuk memutar atau pilih pulau.','Drag to rotate or select an island.')}</small></div>
   <div class="skybox"><canvas tabindex="0" aria-label="${tr('Peta pulau. Gunakan panah kiri dan kanan, lalu Enter.','Island map. Use left and right arrows, then Enter.')}"></canvas>
   <div class="azNav"><button aria-label="${tr('Pulau sebelumnya','Previous island')}">←</button><a aria-live="polite"></a><button aria-label="${tr('Pulau berikutnya','Next island')}">→</button></div></div><div class="ports"></div>`)
  world.id='world';$('.roles').before(world)
  const jump=make('a','castLink worldJump','✦ Explore Mode ↓')
  jump.href='#world';$('.castLink').before(jump)
  const canvas=world.querySelector('canvas'),ctx=canvas.getContext('2d')
  const link=world.querySelector('.azNav a'),N=names.length
  const tabs=names.map((name,i)=>{
   const b=make('button','',name)
   b.onclick=()=>choose(i);world.querySelector('.ports').append(b);return b
  })
  let angle=0,target=0,current=0,held=false,points=[],startX,startAngle,moved,hitX,hitY
  const mod=n=>((n%N)+N)%N
  function choose(n){
   current=mod(n);target=angle+mod(current-angle+N/2)-N/2
   link.href=destinations[current]+'.html'+url.search
   link.textContent='0'+(current+1)+'  ·  '+names[current]+' ↗'
   tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===current));wake()
  }
  world.querySelector('.azNav button').onclick=()=>choose(current-1)
  world.querySelector('.azNav button:last-child').onclick=()=>choose(current+1)
  canvas.onkeydown=e=>{
   if(e.key==='Enter')link.click()
   if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();choose(current+(e.key==='ArrowLeft'?-1:1))}
  }
  drag(canvas,e=>{held=true;hitX=e.clientX;hitY=e.clientY;startX=e.clientX;startAngle=angle;moved=0},e=>{
   moved=e.clientX-startX;angle=startAngle-moved*4/canvas.clientWidth;wake()
  },e=>{
   held=false
   const rect=canvas.getBoundingClientRect()
   const pick=points.findLast(p=>Math.hypot(hitX-rect.left-p.x,hitY-rect.top-p.y)<p.r*1.35)
   if(Math.abs(moved)<6&&pick){if(pick.i===current)link.click();else choose(pick.i)}
   else choose(Math.round(angle))
  })
  // Perspective projection around a circular route. Draw distant islands first.
  const wake=scene(canvas,(t,dt)=>{
   const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(2,devicePixelRatio)
   if(!w||!h)return false
   if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
   }
   ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h)
   if(!held)angle=quiet()?target:angle+(target-angle)*(1-Math.exp(-9*dt))
   if(quiet())t=0
   const gold=getComputedStyle(root).getPropertyValue('--gold').trim()
   for(let i=0;i<100;i++){
    ctx.fillStyle='rgba(255,246,196,'+(.5+.35*Math.sin(i+t))+')'
    ctx.fillRect((i*137.3)%w,(i*i*23.2)%h,i%9?1:2,2)
   }
   const scale=Math.min(w/900,h/470),radius=Math.min(94*scale+13,h*.23)
   points=names.map((name,i)=>{
    const a=(i-angle)*tau/N,z=Math.cos(a),k=1/(1.45-.45*z)
    return {i,z,x:w/2+Math.sin(a)*w*.52*k,y:h*(.36+.29*z*k)+Math.sin(1.7*t+i)*4,r:radius*k}
   }).sort((a,b)=>a.z-b.z)
   ctx.strokeStyle=gold;ctx.globalAlpha=.42;ctx.setLineDash([3,7]);ctx.beginPath()
   for(let i=0;i<=120;i++){
    const a=tau*i/120,z=Math.cos(a),k=1/(1.45-.45*z)
    ctx.lineTo(w/2+Math.sin(a)*w*.52*k,h*(.36+.29*z*k))
   }
   ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1
   for(const {x,y,r,i} of points){
    ctx.save();ctx.translate(x,y);ctx.scale(r,r)
    function poly(col,...pts){
     ctx.beginPath();pts.forEach(([a,b])=>ctx.lineTo(a,b));ctx.closePath();ctx.fillStyle=col;ctx.fill()
    }
    // Solid, faceted rock, grass lip and miniature architectural landmarks.
    const lip=[[-1,0],[-.72,.23],[-.2,.36],[.47,.31],[.87,.15],[1,-.07]]
    for(let j=0;j<5;j++){
     const a=lip[j],b=lip[j+1],base=[.07,.88]
     poly(['#285d51','#164338','#092c2c','#103a36','#407268'][j],a,b,base)
     poly(['#67ad75','#479567','#327554','#226145','#69af79'][j],a,b,[b[0]*.9,b[1]+.1],[a[0]*.9,a[1]+.1])
    }
    poly(i===current?'#88c886':'#559e7a',...lip,[.25,-.36],[-.58,-.27])
    function tower(u,v,s,height,roof){
     const l=[u-s,v],f=[u,v+s*.5],q=[u+s,v],top=p=>[p[0],p[1]-height]
     poly('#ffedb1',l,f,top(f),top(l));poly('#bb813c',f,q,top(q),top(f))
     if(roof){
      poly('#204b48',top(l),top(f),[u,v-height-s*1.45]);poly('#102d30',top(f),top(q),[u,v-height-s*1.45])
     }else poly('#fff9d2',top(l),top(f),top(q),[u,v-height-s*.5])
     ctx.fillStyle='#16373a';ctx.fillRect(u-s*.57,v-height*.55,.055,.14)
    }
    for(const [u,v,s] of [[-.68,0,.15],[.61,.04,.18],[.46,.18,.11],[-.52,.17,.1]]){
     poly('#0b4439',[u-s,v],[u+s,v],[u,v-2.7*s]);poly('#19825e',[u-s,v],[u,v],[u,v-2.7*s])
    }
    const types=[[[0,0,.35,.54,0],[-.29,.1,.18,.33,0]],[[-.28,0,.2,.4,0],[0,0,.2,.83,0],[.3,0,.2,.57,0]],[[0,0,.4,.42,1]],[[0,0,.2,.9,1],[-.3,.06,.17,.36,1],[.3,.06,.17,.36,1]],[[-.2,0,.28,.58,0],[.22,.06,.23,.4,1]],[[0,0,.32,.6,1],[-.32,.08,.13,.5,1],[.32,.08,.13,.5,1]],[[0,0,.16,.88,0],[.17,.1,.2,.28,1]]]
    types[i].forEach(args=>tower(...args))
    if(i===current){
     ctx.strokeStyle=gold;ctx.lineWidth=.024;ctx.beginPath();ctx.ellipse(0,.05,1.12,.45,0,0,tau);ctx.stroke()
     ctx.fillStyle=gold;ctx.fillRect(-.012,-1.45,.024,.46);poly(gold,[0,-1.45],[.43,-1.33],[0,-1.22])
    }
    ctx.restore()
    ctx.font='800 '+(w<550?11:14)+'px Jakarta,sans-serif';ctx.textAlign='center'
    ctx.fillStyle='#061915';ctx.beginPath();ctx.roundRect(x-17,y-5,34,22,10);ctx.fill()
    ctx.fillStyle=gold;ctx.fillText('0'+(i+1),x,y+11)
   }
   return true
  })
  choose(0)
 }
 if($('#skill')){
  const box=make('section','lab',`<div class="azTitle"><h3>Gravity Skills</h3><button class="azBtn">${tr('Acak','Shuffle')} ↻</button></div><p>${tr('Tarik dan lempar logo. Pilih untuk membaca penggunaannya.','Drag and throw a logo. Select one to see how I use it.')}</p><div class="pit"></div><output aria-live="polite"></output>`)
  $('#skill h2').after(box)
  const pit=box.querySelector('.pit')
  const names=['Next.js','Laravel','Python','Java','PostgreSQL','MySQL','GitHub']
  const uses=en?['Interfaces for Apprentice.ly and SewaKit.','Account and role management in SewaKit.','CSV processing at Samsung Innovation Campus.','Internship reviews with Spring Boot.','Relational storage in both projects.','Tables, relations and queries.','Source control and portfolio publishing.']:['Antarmuka Apprentice.ly dan SewaKit.','Pengelolaan akun dan peran di SewaKit.','Pengolahan CSV di Samsung Innovation Campus.','Peninjauan lamaran magang dengan Spring Boot.','Basis data relasional di kedua proyek.','Tabel, relasi, dan kueri data.','Kontrol versi dan publikasi portofolio.']
  let w,h,r
  function select(i){
   box.querySelector('output').textContent=names[i]+' · '+uses[i]
   balls.forEach((b,j)=>b.node.setAttribute('aria-pressed',i===j))
  }
  const balls=['Nextdotjs','Laravel','Python','Openjdk','Postgresql','Mysql','Github'].map((id,i)=>{
   const node=make('button','orb','<img draggable="false" src="assets/tech-'+id+'.svg" alt="">'+names[i])
   pit.append(node)
   const ball={node}
   node.onclick=()=>select(i)
   drag(node,e=>{ball.drag=true;ball.last=e.timeStamp;ball.vx=ball.vy=0;select(i)},e=>{
    const rect=pit.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top
    const k=1000/Math.max(15,e.timeStamp-ball.last)
    ball.vx=clamp((x-ball.x)*k,-900,900);ball.vy=clamp((y-ball.y)*k,-900,900)
    ball.x=x;ball.y=y;ball.last=e.timeStamp;wake()
   },()=>{ball.drag=false;wake()})
   return ball
  })
  let offset=0
  function setup(){
   w=pit.clientWidth;h=pit.clientHeight;r=Math.min(42,w/8.6,h/4.8)
   pit.style.setProperty('--orb',r*2+'px')
   balls.forEach((b,i)=>{
    const slot=(i+offset)%7,row=slot<4?4:3
    Object.assign(b,{x:w/2+(slot%4-(row-1)/2)*r*2.1,y:r*1.1+Math.floor(slot/4)*r*2.12,vx:Math.random()*360-180,vy:-Math.random()*130})
   })
  }
  const wake=scene(pit,(_,dt)=>{
   if(w!==pit.clientWidth||h!==pit.clientHeight)setup()
   if(!w)return false
   let moving=false
   for(let step=0;step<3;step++){
    const delta=quiet()?0:dt/3
    for(const b of balls)if(!b.drag){
     b.vy+=delta*950;b.x+=b.vx*delta;b.y+=b.vy*delta
    }
    // Resolve disc overlap and apply an impulse along each contact normal.
    balls.forEach((a,i)=>{
     for(const b of balls.slice(i+1)){
      const d=Math.hypot(a.x-b.x,a.y-b.y)
      if(d>=2*r||a.drag&&b.drag)continue
      const nx=d?(b.x-a.x)/d:1,ny=d?(b.y-a.y)/d:0
      const mass=a.drag||b.drag?1:2
      const push=(2*r-d)/mass
      const impulse=Math.max(0,(a.vx-b.vx)*nx+(a.vy-b.vy)*ny)*1.68/mass
      if(!a.drag){a.x-=push*nx;a.y-=push*ny;a.vx-=impulse*nx;a.vy-=impulse*ny}
      if(!b.drag){b.x+=push*nx;b.y+=push*ny;b.vx+=impulse*nx;b.vy+=impulse*ny}
     }
     if(a.x<r||a.x>w-r)a.vx*=-.76
     if(a.y<r||a.y>h-r){a.vy=Math.abs(a.vy)<30?0:-a.vy*.68;a.vx*=.94}
     a.x=clamp(a.x,r,w-r);a.y=clamp(a.y,r,h-r)
     moving ||= a.drag||Math.abs(a.vx)+Math.abs(a.vy)>7
    })
   }
   balls.forEach(b=>b.node.style.transform='translate3d('+(b.x-r)+'px,'+(b.y-r)+'px,0)')
   return moving
  })
  box.querySelector('button').onclick=()=>{offset=(offset+1)%7;setup();wake()}
  select(0)
 }
 if($('#proyek')){
  all('.cover').forEach((cover,i)=>{
   const slider=cover.querySelector('input'),pc=cover.querySelector('.laptop')
   slider.min=-180;slider.max=180
   pc.querySelector('img').draggable=false
   pc.append(make('b','lid','AZ'))
   const reset=make('button','azBtn resetView','↺ '+tr('Depan','Front'))
   const hint=make('small','rotateHint',tr('Geser untuk memutar 360° · Ketuk untuk memperbesar','Drag to rotate 360° · Tap to enlarge'))
   cover.append(hint)
   reset.onclick=()=>{slider.value=0;slider.oninput()}
   hint.before(reset)
   let x,initial,swiped=false
   drag(pc,e=>{
    if(e.target.closest('label,.resetView')){x=null;return}
    initial=Number(slider.value);x=e.clientX;swiped=false
   },e=>{
    if(x==null||Math.abs(e.clientX-x)<5&&!swiped)return
    swiped=true
    const angle=initial+(e.clientX-x)*360/cover.clientWidth
    slider.value=((angle+540)%360+360)%360-180;slider.oninput()
   },()=>{x=null})
   // Avoid opening the preview at the end of a rotation.
   pc.addEventListener('click',e=>{if(swiped&&e.detail){e.stopImmediatePropagation();swiped=false}},true)
   const study=cover.parentElement.querySelector('.study')
   const flow=make('div','flow','<strong>'+tr('Coba alurnya','Walk through the flow')+'</strong><div></div><output aria-live="polite"></output>')
   const steps=i?(en?[['Sign in','Sanctum authenticates the account.'],['Student','Browse equipment without category management permissions.'],['Admin','Open the dashboard to manage catalog categories.']]:[['Masuk','Sanctum memverifikasi akun pengguna.'],['Mahasiswa','Lihat katalog alat tanpa akses untuk mengubah kategori.'],['Admin','Kelola kategori barang dari dashboard admin.']]):(en?[['Student','Submit an internship application.'],['Faculty','Review the submission. Only approved applications move to the partner.'],['Partner','Record the final decision. The student can track it on the dashboard.']]:[['Mahasiswa','Ajukan lamaran magang.'],['Dosen','Tinjau pengajuan. Hanya lamaran yang disetujui yang diteruskan ke mitra.'],['Mitra','Catat keputusan akhir. Mahasiswa dapat memantau hasilnya di dashboard.']])
   for(const [title,desc] of steps){
    const b=make('button','azBtn',title)
    b.onclick=()=>{flow.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b));flow.lastChild.textContent=desc}
    flow.querySelector('div').append(b)
   }
   study.append(flow);flow.querySelector('button').click()
  })
 }
 if($('#pengalaman')){
  const timeline=$('.events')
  timeline.insertAdjacentHTML('afterbegin','<h3>2024</h3><details><summary><b>Telkom University</b><span>'+tr('S1 Teknologi Informasi','BSc Information Technology')+'</span><small>2024 – '+tr('sekarang','present')+'</small></summary><p>'+tr('Saya mulai mendalami pengembangan web dan jaringan di Fakultas Informatika.','I started studying web development and networking in the School of Computing.')+'</p></details>')
  const rail=make('div','yearRail')
  timeline.before(rail)
  const rows=[...timeline.querySelectorAll('details')]
  const years=[2024,2025,2026].map(year=>{
   const b=make('button','azBtn',String(year))
   const row=rows.find(d=>d.querySelector('small').textContent.includes(year))
   b.onclick=()=>{row.open=true;row.scrollIntoView({block:'center',behavior:quiet()?'instant':'smooth'})}
   rail.append(b);return {year,b}
  })
  let pending=false
  function progress(){
   pending=false
   const mid=innerHeight*.5,rect=timeline.getBoundingClientRect()
   timeline.style.setProperty('--progress',clamp(mid-rect.top,0,rect.height)+'px')
   const active=rect.bottom<innerHeight+10?rows.at(-1):rows.reduce((best,row)=>Math.abs(row.getBoundingClientRect().top-mid)<Math.abs(best.getBoundingClientRect().top-mid)?row:best)
   rows.forEach(row=>row.classList.toggle('near',row===active))
   years.forEach(({year,b})=>b.setAttribute('aria-pressed',active.querySelector('small').textContent.includes(year)))
  }
  addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(progress)}},{passive:true})
  new ResizeObserver(progress).observe(timeline)
 }
 if($('#sertifikat')){
  const hall=make('section','hall',`<div class="azTitle"><h3>${tr('Ruang Prestasi','Achievement Room')}</h3><small>Samsung Innovation Campus · 08</small></div><div class="room"><div class="walls"></div></div><div class="azNav"><button aria-label="${tr('Sebelumnya','Previous')}">←</button><a target="_blank" rel="noopener"></a><button aria-label="${tr('Berikutnya','Next')}">→</button></div>`)
  $('#sertifikat h2').after(hall)
  const walls=hall.querySelector('.walls'),pdf=hall.querySelector('a')
  const names=['Python Programming','Internet of Things']
  let current=0,origin
  function show(i){
   current=(i+2)%2
   walls.style.setProperty('--view',current?'36deg':'-36deg')
   pdf.href=all('.pdfLink')[current].href;pdf.textContent=names[current]+' · PDF ↗'
   walls.querySelectorAll('button').forEach((el,j)=>el.setAttribute('aria-pressed',current===j))
  }
  names.forEach((n,i)=>{
   const wall=make('button','exhibit','<img alt="'+n+'" src="assets/'+(i?'iot':'python')+'.png"><b>'+n+'</b>')
   wall.onclick=()=>{if(current===i)all('.medalActions button')[i].click();else show(i)}
   walls.append(wall)
  })
  hall.querySelectorAll('.azNav button').forEach((b,i)=>b.onclick=()=>show(current+(i?1:-1)))
  hall.querySelector('.room').onpointerdown=e=>origin=e.clientX
  hall.querySelector('.room').onpointerup=e=>{if(Math.abs(e.clientX-origin)>32){show(e.clientX<origin?1:0);origin=null}}
  hall.querySelector('.room').addEventListener('click',e=>{if(origin===null&&e.detail)e.stopPropagation()},true)
  show(0)
 }
 if($('#kontak')){
  const repo='https://github.com/xinsoo12/azriel-portfolio/issues'
  const book=make('section','guest',`<h3>${tr('Buku tamu','Guestbook')}</h3>
   <p>${tr('Pesan yang kamu kirim lewat GitHub Issues akan terlihat publik bersama nama akunmu. Jangan masukkan data pribadi. Kamu perlu masuk ke GitHub untuk mengirim.','Messages submitted through GitHub Issues are public under your username. Avoid personal information. Sign in to GitHub to publish.')}</p>
   <form><label for="note">${tr('Apa yang paling kamu suka atau ingin lihat di sini?','What stood out to you, or what would you like to see?')}</label>
   <textarea id="note" required maxlength="360" rows="3"></textarea>
   <div><button class="azBtn" type="submit">${tr('Tinjau di GitHub','Review on GitHub')} ↗</button>
   <a target="_blank" rel="noopener" href="${repo}?q=is%3Aissue+in%3Atitle+%22Guestbook%22">${tr('Baca pesan','Read messages')} ↗</a></div></form>`)
  book.id='guestbook';$('.channels').after(book)
  const note=book.querySelector('textarea')
  note.oninput=()=>note.setCustomValidity('')
  book.querySelector('form').onsubmit=e=>{
   e.preventDefault()
   if(!note.value.trim()){note.setCustomValidity(tr('Tulis pesan dulu.','Write a message first.'));note.reportValidity();return}
   const draft=new URL(repo+'/new')
   draft.searchParams.set('title','[Guestbook] '+tr('Pesan untuk Azriel','Message for Azriel'))
   draft.searchParams.set('body',note.value.trim())
   window.open(draft.href,'_blank','noopener,noreferrer')
  }
 }
 // Typed secret and a touch equivalent on the island map.
 let sequence='',taps=0,timeout
 function secret(){
  root.classList.toggle('aurora')
  const notice=make('div','notice',root.classList.contains('aurora')?'✦ Azriel · Aurora':tr('Langit normal','Normal sky'))
  notice.role='status';document.body.append(notice);setTimeout(()=>notice.remove(),2200)
 }
 document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.target.closest('input,textarea,select,[contenteditable]')||$('dialog[open]'))return
  sequence=(sequence+e.key.toLowerCase()).slice(-6)
  if(sequence==='azriel'){secret();sequence=''}
 })
 $('.atlas h2')?.addEventListener('click',()=>{
  clearTimeout(timeout);timeout=setTimeout(()=>taps=0,2500)
  if(++taps===3){secret();taps=0}
 })
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   observer.unobserve(entry.target)
   if(!quiet()&&entry.boundingClientRect.top>innerHeight*.48){
    const a=entry.target.animate([{opacity:.35,transform:'perspective(1100px) translateY(30px) translateZ(-65px) rotateX(4deg)'},{opacity:1,transform:'none'}],{duration:640,easing:'cubic-bezier(.2,.75,.25,1)'})
    entry.target.addEventListener('focusin',()=>a.finish(),{once:true})
   }
  }
 },{rootMargin:'0px 0px -3%'})
 all('.atlas,.roles,.events details,.guest,.lab,.hall,.medal,.channels a,.stats,.filmHeading,.branch,.bio,.pad,.roleLinks').forEach(node=>observer.observe(node))
 theme()
 if(['#world','#guestbook'].includes(location.hash))requestAnimationFrame(()=>$(location.hash)?.scrollIntoView())
})()
