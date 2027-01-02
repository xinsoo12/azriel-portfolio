// Local-only preferences. No analytics or visitor identifiers.
;(()=>{
 const t=tr,one=s=>document.querySelector(s)
 const still=()=>reduced.matches||root.classList.contains('quiet')||root.classList.contains('lightSite')
 const el=(tag,cls,html='')=>{const n=document.createElement(tag);n.className=cls;n.innerHTML=html;return n}
 const get=k=>{try{return localStorage.getItem('az-'+k)}catch{return null}}
 const set=(k,v)=>{try{localStorage.setItem('az-'+k,v)}catch{}}
 const panel=(id,label,title)=>{
  const n=el('section','uxPanel','<small>'+label+'</small><h3>'+title+'</h3>')
  n.id=id;return n
 }
 function flash(s){
  const n=el('div','notice');n.textContent=s;n.role='status'
  document.body.append(n);setTimeout(()=>n.remove(),2600)
 }
 function clock(){
  const h=new Date().getHours()
  const phase=h<5||h>=19?0:h<11?1:h<16?2:3
  root.dataset.light=['night','dawn','day','sunset'][phase]
  const name=t(['Malam','Pagi','Siang','Senja'],['Night','Morning','Day','Dusk'])[phase]
  sky.textContent='✦ '+name+' · '+new Date().toLocaleTimeString(root.lang,{hour:'2-digit',minute:'2-digit'})
 }
 const sky=el('span','uxSky')
 one('.studioBar b')?.after(sky)
 clock();setInterval(clock,60000)
 // Keep manual universe choices independent of the local sky.
 let seq='',hold,consumed=false,reset
 const logo=one('header .logo')
 function slow(){
  consumed=true
  if(still()){flash(t('Mode gerak terbatas aktif','Reduced motion is on'));return}
  clearTimeout(reset)
  const animations=document.getAnimations().filter(a=>a.effect?.target&&!a.effect.target.closest('dialog,.gate')&&a.effect.getTiming().iterations===Infinity)
  for(const a of animations)a.updatePlaybackRate(.16)
  root.classList.add('uxSlow')
  flash(t('Waktu melambat · 8 detik','Time slows · 8 seconds'))
  reset=setTimeout(()=>{root.classList.remove('uxSlow');for(const a of document.getAnimations())if(a.playbackRate===.16)a.updatePlaybackRate(1)},8000)
 }
 const cancel=()=>clearTimeout(hold)
 const begin=()=>{cancel();consumed=false;hold=setTimeout(slow,3000)}
 logo.addEventListener('pointerdown',e=>{if(e.button===0)begin()})
 for(const k of ['pointerup','pointercancel','pointerleave'])logo.addEventListener(k,cancel)
 logo.addEventListener('contextmenu',e=>e.preventDefault())
 logo.addEventListener('dragstart',e=>e.preventDefault())
 logo.addEventListener('click',e=>{if(consumed){consumed=false;e.preventDefault();e.stopImmediatePropagation()}},true)
 logo.onkeydown=e=>{if(e.key===' '&&!e.repeat){e.preventDefault();begin()}}
 logo.onkeyup=cancel
 window.addEventListener('blur',cancel)
 const special=on=>{root.classList.toggle('uxPrism',on);set('prism',on?'1':'0')}
 special(get('prism')==='1')
 document.addEventListener('keydown',e=>{
  if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,select,[contenteditable],dialog'))return
  const key=({ArrowUp:'U',ArrowDown:'D',ArrowLeft:'L',ArrowRight:'R'})[e.key]||e.key.toLowerCase()
  seq=(seq+key).slice(-10)
  if(seq==='UUDDLRLRba'){
   special(!root.classList.contains('uxPrism'))
   flash(root.classList.contains('uxPrism')?'✧ Aurora':t('Tema dipulihkan','Theme restored'))
  }
 })
 document.addEventListener('click',e=>{if(e.target.closest('.swatch'))special(false)})
 // A visit counts only after an explicit choice on a timeline.
 const visits=new Set((get('routes')||'').split(',').filter(y=>/^202[456]$/.test(y)))
 const unlock=el('button','endLink')
 one('.treeFoot').append(unlock)
 function count(){
  unlock.textContent=visits.size===3?t('✦ Akhir rahasia','✦ Secret ending'):t('Lini masa','Timelines')+' · '+visits.size+'/3'
  unlock.title=t('Pilih tahun 2024, 2025 dan 2026','Select 2024, 2025 and 2026')
 }
 count()
 const cut=el('dialog','uxCut','<button class="uxClose" aria-label="'+t('Tutup','Close')+'">×</button><div class="uxScene"><img alt=""><div><small></small><h2></h2><p></p></div></div><div class="uxControls"><button>←</button><button></button><button>→</button></div><progress max="1"></progress>')
 cut.setAttribute('aria-label','Director’s Cut')
 document.body.append(cut)
 const frames=[
 ['2024','lounge.png',t('Layar pertama','First screen'),t('Saya masuk Teknologi Informasi di Telkom University.','I started studying Information Technology at Telkom University.')],
 ['2025','stage.jpg',t('Giliran saya bicara','My turn at the mic'),t('Di MEGABIT 8.0, saya memandu permainan untuk mahasiswa baru.','At MEGABIT 8.0, I hosted games for new students.')],
 ['2025','hmit.webp',t('Masuk tim','Joining the team'),t('Oktober itu saya bergabung dengan HMIT sebagai staf muda.','That October I joined HMIT as a junior member.')],
 ['2026','proxi-table.jpg',t('Di balik acara','Behind the event'),t('Di PROXIMITI, saya ikut merancang sesi dan membagi tugas panitia.','At PROXIMITI, I helped plan sessions and divide tasks among the crew.')],
 ['2026','bof-mic.jpg',t('Dari aturan ke arena','From rules to play'),t('Di Battle of Faculties, saya menyusun aturan dan memandu permainan.','At Battle of Faculties, I designed the rules and led the games.')],
 ['2026','megabit.jpg',t('Kembali ke MEGABIT','Back at MEGABIT'),t('Kali ini saya kembali sebagai ketua pelaksana MEGABIT 9.0.','This time I returned as chair of MEGABIT 9.0.')],
 ['2026','plenary-team.jpg',t('Satu cerita, banyak tangan','One story, many hands'),t('Dari mikrofon ke meja panitia, setiap acara punya satu kesamaan. Semuanya dibangun bersama.','From the microphone to the planning table, each event took a whole team.')]
 ]
 const alternate=[
 ['01','stairs.jpg',t('Di luar bingkai','Outside the frame'),t('Tiga tahun, tiga jalan. Kalau kamera berbalik, siapa yang terlihat?','Three years, three paths. If the camera turns around, who comes into view?')],
 ['02','team.jpg',t('Orang-orang di baliknya','The people behind it'),t('Ada yang menyiapkan ruangan, ada yang memegang mikrofon, ada yang mengabadikan semuanya.','Someone set the room, someone held the mic, someone captured it all.')],
 ['03','proxi-friends.jpg',t('Kita semua','All of us'),t('Inilah akhir yang lain. Semua lini masa bertemu di satu foto.','This is the other ending. Every timeline meets in one photograph.')]
 ]
 const find=s=>cut.querySelector(s)
 const [back,play,next]=cut.querySelectorAll('.uxControls button')
 back.setAttribute('aria-label',t('Sebelumnya','Previous'));next.setAttribute('aria-label',t('Berikutnya','Next'))
 let reel,index,elapsed,playing,last,timer
 function controls(){
  play.textContent=playing?t('Ⅱ Jeda','Ⅱ Pause'):elapsed>=5000?t('↻ Ulangi','↻ Replay'):t('▶ Putar','▶ Play')
  back.disabled=index===0;next.disabled=index===reel.length-1
  cut.classList.toggle('uxPaused',!playing)
 }
 function frame(i){
  index=i;elapsed=0
  const [year,img,title,copy]=reel[i]
  find('img').src='assets/'+img
  find('small').textContent=(reel===frames?'DIRECTOR’S CUT':'VARIANT 03')+'   /   '+year+'   ·   '+(i+1)+' / '+reel.length
  find('h2').textContent=title;find('p').textContent=copy
  if(!still())find('.uxScene').animate([{opacity:.2},{opacity:1}],{duration:420})
  if(reel[i+1]){const preload=new Image();preload.src='assets/'+reel[i+1][1]}
  last=performance.now();controls();progress()
 }
 function progress(){
  find('progress').value=(index+elapsed/5000)/reel.length
  find('img').style.transform=still()?'none':'scale('+(1+elapsed*.000018)+')'
 }
 function run(on){
  clearInterval(timer);playing=on;last=performance.now();controls()
  if(on)timer=setInterval(()=>{
   const now=performance.now();elapsed=Math.min(5000,elapsed+now-last);last=now
   progress()
   if(elapsed===5000){if(index===reel.length-1)run(false);else frame(index+1)}
  },45)
 }
 function screen(list){
  if(cut.open)return
  document.querySelectorAll('video').forEach(v=>v.pause())
  reel=list;frame(0);cut.showModal();run(!still())
 }
 cut.onclose=()=>run(false)
 find('.uxClose').onclick=()=>cut.close()
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&cut.open)run(false)})
 back.onclick=()=>frame(Math.max(0,index-1))
 next.onclick=()=>frame(Math.min(reel.length-1,index+1))
 play.onclick=()=>{if(elapsed>=5000)frame(0);run(!playing)}
 const watch=el('button','endLink','▶ Director’s Cut · 00:35')
 watch.onclick=()=>screen(frames)
 one('.treeFoot').prepend(watch)
 unlock.onclick=()=>{
  if(visits.size===3)return screen(alternate)
  const target=one('#journey')||one('.story .years')
  if(target){target.scrollIntoView({block:'center'});flash(unlock.title)}
  else location.assign('index.html'+url.search+'#journey')
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('.years button,.azDates button,.yearRail button')
  if(!b||!/^202[456]$/.test(b.textContent.trim()))return
  const n=visits.size
  visits.add(b.textContent.trim());set('routes',[...visits].join(','));count()
  if(!still()){
   const r=b.getBoundingClientRect(),burst=el('div','uxFracture')
   burst.style.left=(r.left+r.width/2)+'px';burst.style.top=(r.top+r.height/2)+'px'
   for(let i=-3;i<=3;i++)burst.append(el('i','', ''))
   document.body.append(burst);setTimeout(()=>burst.remove(),800)
  }
  if(n<3&&visits.size===3)screen(alternate)
 })
 cut.addEventListener('close',()=>{
  if(location.hash==='#cut')history.replaceState(null,'',location.pathname+location.search+'#stories')
 })
 if(one('#journey')){
  const keys=el('div','uxKeys')
  for(const btn of [watch,unlock]){
   const k=btn.cloneNode(true);k.onclick=btn.onclick;keys.append(k)
   if(btn===unlock)new MutationObserver(()=>k.textContent=unlock.textContent).observe(btn,{childList:true})
  }
  one('#journey .azCopy').append(keys)
 }
 if(one('#proyek')){
  const box=panel('playground','PROJECT PLAYGROUND',t('Coba alur proyek','Try the project flows'))
  box.insertAdjacentHTML('beforeend','<p>'+t('Simulasi lokal. Tidak ada akun atau data asli yang berubah.','Local simulation. No real accounts or records change.')+'</p><div class="uxKeys"><button>Apprentice.ly</button><button>SewaKit</button></div><div class="uxDemo"></div>')
  one('#proyek h2').after(box)
  const demo=box.lastChild
  const [a,b]=box.querySelectorAll('button')
  let step=0,admin=false,allCats=['IoT','Multimedia']
  function option(node,label,handler){
   const button=el('button','');button.textContent=label;button.onclick=handler;node.append(button);return button
  }
  function show(rental){
   a.setAttribute('aria-pressed',!rental);b.setAttribute('aria-pressed',rental)
   demo.replaceChildren()
   const msg=el('p','');msg.role='status'
   const keys=el('div','uxKeys')
   if(!rental){
    const steps=t(['Lamaran siap diajukan','Menunggu keputusan dosen','Menunggu keputusan mitra','Lamaran diterima','Ditolak dosen','Ditolak mitra'],['Ready to apply','Pending faculty review','Pending partner review','Application accepted','Declined by faculty','Declined by partner'])
    msg.textContent=steps[step]
    if(step<3)option(keys,step?t('Setujui','Approve'):t('Ajukan lamaran','Submit application'),()=>{step++;show(false)})
    if(step===1||step===2)option(keys,t('Tolak','Decline'),()=>{step+=3;show(false)})
    option(keys,t('Ulangi','Reset'),()=>{step=0;show(false)})
   }else{
    msg.textContent=(admin?'Admin':t('Mahasiswa','Student'))+' · '+allCats.join(' / ')
    option(keys,admin?t('Ganti ke mahasiswa','Switch to student'):t('Ganti ke admin','Switch to admin'),()=>{admin=!admin;show(true)})
    const add=option(keys,'+ Audio',()=>{if(admin&&!allCats.includes('Audio')){allCats.push('Audio');show(true)}})
    add.disabled=!admin||allCats.includes('Audio')
    if(!admin)msg.textContent+=t(' · Hanya admin dapat menambah kategori.',' · Only admins can add categories.')
    option(keys,t('Ulangi','Reset'),()=>{admin=false;allCats=['IoT','Multimedia'];show(true)})
   }
   demo.append(msg,keys)
  }
  a.onclick=()=>show(false);b.onclick=()=>show(true);show(false)
 }
 if(one('#skill')){
  const radar=panel('radar','SKILL RADAR',t('Jejak keterampilan','Skills in practice'))
  const areas=[
   ['Next.js','Apprentice.ly · SewaKit','proyek.html#playground'],
   ['Java','Apprentice.ly · Spring Boot','proyek.html'],
   ['Python','Samsung Innovation Campus · Python + IoT','sertifikat.html'],
   ['Laravel','SewaKit · Sanctum','proyek.html#playground'],
   ['PostgreSQL','Apprentice.ly · SewaKit','proyek.html']
  ]
  const points=r=>areas.map((_,i)=>[100+Math.sin(i*2*Math.PI/5)*r(i),100-Math.cos(i*2*Math.PI/5)*r(i)])
  const pts=points(i=>[80,40,80,40,80][i])
  const viz=el('div','uxRadar','<svg viewBox="0 0 200 200" aria-hidden="true">'+[40,80].map(d=>'<polygon points="'+points(()=>d).join(' ')+'"/>').join('')+'<polygon class="uxShape" points="'+pts.join(' ')+'"/>'+pts.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="6"/><text x="'+x+'" y="'+(y-10)+'">'+(i+1)+'</text>').join('')+'</svg><div class="uxKeys"></div>')
  const p=el('p','');p.role='status'
  const a=el('a','')
  radar.append(el('p','',t('Setiap cincin mewakili satu proyek atau tahap pelatihan yang menggunakan teknologi ini.','Each ring represents one project or training stage using that technology.')),viz,p,a)
  areas.forEach(([name,used,href],i)=>{
   const b=el('button','',(i+1)+' · '+name)
   b.onclick=()=>{
    viz.querySelectorAll('button').forEach(node=>node.setAttribute('aria-pressed',node===b))
    viz.querySelectorAll('circle').forEach((node,j)=>node.classList.toggle('uxSelected',i===j))
    p.textContent=name+' — '+used
    a.href=href.replace('.html','.html'+url.search);a.textContent=t('Lihat bukti ↗','View work ↗')
   }
   viz.lastChild.append(b)
  })
  viz.querySelector('button').click()
  one('#skill').append(radar)
 }
 if(one('#tentang')){
  const plan=panel('roadmap','2027   /   '+t('DRAF','DRAFT'),'Roadmap 2027')
  plan.append(el('p','',t('Usulan target belajar berdasarkan proyek yang sudah saya kerjakan.','Proposed learning goals based on my existing projects.')))
  const goals=t([
   ['Pengujian web','Buat tes otomatis untuk persetujuan dan penolakan lamaran di Apprentice.ly.'],
   ['Hak akses','Uji pembatasan peran mahasiswa dan admin pada kategori SewaKit.'],
   ['Internet of Things','Hubungkan data sensor ESP32 ke dashboard Python melalui MQTT.'],
   ['Aksesibilitas','Uji navigasi keyboard dan pembaca layar di portofolio.']
  ],[
   ['Web testing','Automate tests for approval and rejection in Apprentice.ly.'],
   ['Access control','Test student and admin permissions for SewaKit categories.'],
   ['Internet of Things','Connect ESP32 sensor data to a Python dashboard using MQTT.'],
   ['Accessibility','Test portfolio navigation using a keyboard and screen reader.']
  ])
  goals.forEach(([title,desc],i)=>plan.append(el('details','uxGoal','<summary>Q'+(i+1)+' &nbsp; '+title+'</summary><p>'+desc+'</p>')))
  one('#tentang').after(plan);plan.classList.add('wrap')
 }
 const modes=one('.modes')
 const app=el('button','readCV',t('Pasang aplikasi','Install app'))
 const status=el('small','uxStatus');status.role='status'
 modes.append(app,status)
 let invitation,ready=false
 function report(){
  status.textContent=ready?t('Halaman siap offline. Video dan audio perlu internet.','Pages ready offline. Video and audio require a connection.'):t('Menyiapkan akses offline…','Preparing offline access…')
  if(!navigator.onLine)status.textContent=t('Anda sedang offline.','You are offline.')
 }
 report()
 for(const event of ['online','offline'])window.addEventListener(event,report)
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();invitation=e})
 window.addEventListener('appinstalled',()=>{app.hidden=true})
 if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)app.hidden=true
 app.onclick=async()=>{
  if(invitation){
   try{await invitation.prompt();await invitation.userChoice;invitation=null;return}catch{invitation=null}
  }
  status.textContent=t('Buka menu browser atau Bagikan, lalu pilih Tambahkan ke Layar Utama jika tersedia.','Open the browser menu or Share and choose Add to Home Screen if available.')
 }
 if(!navigator.onLine){
  const notice=el('div','uxStatus',t('Mode offline · Foto yang belum tersimpan dan film perlu internet.','Offline · Uncached photos and films require a connection.'))
  notice.style.cssText='text-align:center;padding:10px;background:#09291f'
  one('.studioBar')?.after(notice)
  window.addEventListener('online',()=>notice.remove(),{once:true})
 }
 if('serviceWorker' in navigator&&isSecureContext&&location.protocol!=='file:'){
  navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>{ready=true;report()}).catch(()=>status.textContent=t('Mode offline tidak tersedia.','Offline mode unavailable.'))
 }else status.textContent=t('Mode offline tidak tersedia.','Offline mode unavailable.')
 function jump(){
  if(['#radar','#playground','#roadmap'].includes(location.hash))one(location.hash)?.scrollIntoView()
  if(location.hash==='#cut'&&!one('dialog[open]'))screen(frames)
 }
 addEventListener('hashchange',jump);jump()
})()
// Story branches and layered portraits. These enhancements never intercept navigation.
;(()=>{
 const html=document.documentElement
 const inactive=()=>reduced.matches||html.matches('.quiet,.lightSite')
 const cast=[...document.querySelectorAll('.cast .roleArt')]
 const motifs=[
  '<text x="7" y="46">&lt;/&gt;</text><text x="74" y="64">{ }</text><path d="M0 59H14L22 51H32M100 77H91L85 71H72M6 26H15L24 35"/>',
  '<path d="M-5 82Q35 59 65 67T108 33M-5 85Q27 63 56 71T110 50M0 39Q23 28 42 33T100 19"/><path fill="currentColor" d="M10 67l6 -11 -1 9zM83 45l8 -9 -4 11z"/>',
  '<path d="M0 15L14 26 9 40 27 57 0 76M27 57L44 64 40 80 53 87 49 100M100 24L91 37 93 50 78 58 86 72 69 81 72 100M78 58L63 63 54 59M14 26L28 19M86 72L100 70"/>'
 ]
 const art=['az-dev-v7','az-leader-v7','az-creative-v7']
 function setCast(i){
  html.dataset.cast=i
  try{sessionStorage.setItem('az-tone',i)}catch{}
 }
 let start=cast.findIndex(b=>b.getAttribute('aria-pressed')==='true')
 if(start<0)try{start=Number(sessionStorage.getItem('az-tone'))}catch{}
 setCast([0,1,2].includes(start)?start:0)
 cast.forEach((card,i)=>{
  const layer=document.createElement('div')
  layer.className='azLayers'
  layer.setAttribute('aria-hidden','true')
  layer.innerHTML='<img alt="" src="assets/'+art[i]+'.webp"><svg viewBox="0 0 100 100" preserveAspectRatio="none">'+motifs[i]+'</svg><i></i>'
  card.prepend(layer)
  function tilt(x,y){
   for(const [k,v] of Object.entries({rx:-y*9+'deg',ry:x*11+'deg',px:x*10+'px',py:y*8+'px',hx:50+x*100+'%',hy:50+y*100+'%'}))card.style.setProperty('--'+k,v)
  }
  function follow(e){
   if(inactive()||e.pointerType==='touch')return
   const r=card.getBoundingClientRect()
   tilt((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5)
  }
  card.addEventListener('pointermove',follow)
  card.addEventListener('pointerleave',()=>tilt(0,0))
  card.addEventListener('click',()=>{
   setCast(i)
   if(inactive()||!layer.animate)return
   const svg=layer.querySelector('svg')
   svg.animate([{opacity:0,transform:'scale(.6)'},{opacity:1,offset:.4},{opacity:.55,transform:'scale(1)'}],{duration:600})
   layer.querySelector('i').animate([{transform:'translateX(-100%)'},{transform:'translateX(100%)'}],{duration:720})
  })
 })
 if(document.querySelector('#beranda')){
  const throne=document.createElement('section')
  throne.id='throne'
  throne.className='wrap azThrone'
  throne.innerHTML='<h2>The God of <span>Stories</span></h2><div class="azSeat"><img loading="lazy" width="1672" height="941" src="assets/throne-denim.webp" alt="'+tr('Azriel di singgasana dengan empat cabang waktu','Azriel on a throne holding four timelines')+'"><div class="azPaths"></div></div><blockquote>“Every choice creates a timeline. Every timeline tells a story. And this is mine.”</blockquote>'
  const links=[['proyek','Proyek','Projects'],['galeri','Kenangan','Memories'],['pengalaman','Pengalaman','Experience'],['tentang','Tentang saya','About me']]
  links.forEach(([page,id,eng])=>{
   const a=document.createElement('a')
   a.href=page+'.html'+location.search
   a.textContent=tr(id,eng)+' ↗'
   throne.querySelector('.azPaths').append(a)
  })
  document.querySelector('main').append(throne)
  if(location.hash==='#throne')requestAnimationFrame(()=>throne.scrollIntoView())
 }
})()
