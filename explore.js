;(()=>{
const el=(tag,cls,html='')=>{const x=document.createElement(tag);x.className=cls;x.innerHTML=html;return x}
const btn=(cls,text)=>el('button',cls,text)
const panel=(cls,title)=>{
 const d=el('dialog',cls,'<button class="dismiss" aria-label="'+tr('Tutup','Close')+'">×</button>')
 d.setAttribute('aria-label',title)
 document.body.append(d)
 d.firstChild.onclick=()=>d.close()
 d.addEventListener('click',e=>{if(e.target===d)d.close()})
 return d
}
const quick=panel('quick',tr('Jelajahi','Explore'))
const launcher=btn('launcher','<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><span>'+tr('Jelajahi','Explore')+'</span>')
launcher.title=tr('Jelajahi · Ctrl + K','Explore · Ctrl + K')
launcher.setAttribute('aria-label',launcher.title)
document.body.append(launcher)
const menuBody=el('div','quickBody','<h2>'+tr('Jelajahi','Explore')+'</h2><input type="search" autocomplete="off" placeholder="'+tr('Cari halaman atau fitur…','Find a page or feature…')+'"><div class="results"></div><div class="modes"></div>')
quick.append(menuBody)
const search=menuBody.querySelector('input')
search.setAttribute('aria-label',search.placeholder)
const results=menuBody.querySelector('.results')
const modes=menuBody.querySelector('.modes')
const choices=[
 ['index.html#yggdrasil','Yggdrasil','pohon waktu tree'],
 ['galeri.html#gallery3d','Multiverse Gallery','galeri 3d foto memories'],
 ['index.html#throne','The God of Stories','singgasana timeline throne'],
 ['index.html#cut','Director’s Cut','film perjalanan journey'],
 ['proyek.html#playground','Project Playground','simulasi demo apprentice sewa'],
 ['skill.html#radar','Skill Radar','teknologi pengalaman'],
 ['tentang.html#roadmap','Roadmap 2027','target belajar'],

 ['index.html#journey',tr('Lini masa Azriel','Azriel’s timeline'),'tahun timeline perjalanan'],
 ['galeri.html#behind',tr('Di balik layar','Behind the scenes'),'bts behind the scenes'],
 ['index.html#finale',tr('Tonton epilog','Watch epilogue'),'loki hope ending credits'],
 ['index.html#stories',tr('Pohon cerita','Story tree'),'multiverse timeline bioskop az cinema'],
 ['index.html#world','Explore Mode','islands map pulau peta 3d'],
 ['kontak.html#guestbook',tr('Buku tamu','Guestbook'),'message pesan'],
 ['index.html#roles',tr('Pilih karakter','Character selection'),'developer leader creative'],
 ['recruiter.html',tr('Untuk perekrut','Recruiter mode'),'cv resume'],
 ['index.html#comic',tr('Cerita komik','Comic story'),'story mode'],
 ['tentang.html#idcard',tr('Kartu 3D','3D card'),'identity'],
 ['galeri.html#videos','Video','films'],
 ['kontak.html#credits',tr('Kredit penutup','End credits'),'credits'],
 ['index.html#intro',tr('Putar intro','Play intro'),'trailer'],
 ...Array.from(all('nav a,.bar .small'),a=>[a.pathname.split('/').pop(),a.textContent.trim(),''])
]
for(const [link,title,tags] of choices){
 const item=el('a','result',title+' <span>↗</span>')
 item.href=link
 item.dataset.key=(title+' '+link+' '+tags).toLowerCase()
 item.onclick=e=>{
  quick.close()
  if(item.pathname===location.pathname&&item.search===location.search&&item.hash){
   e.preventDefault()
   if(location.hash===item.hash)direct()
   else location.hash=item.hash
  }
 }
 results.append(item)
}
const empty=el('p','none',tr('Tidak ada hasil.','No results.'))
results.append(empty)
search.oninput=()=>{
 let count=0
 for(const a of results.querySelectorAll('a')){
  a.hidden=!a.dataset.key.includes(search.value.trim().toLowerCase())
  if(!a.hidden)count++
 }
 empty.hidden=!!count
 results.scrollTop=0
}
const settings=el('div','settingTitle','Multiverse')
const effects=btn('effects','')
settings.append(effects)
modes.append(settings)
const swatches=el('div','swatches')
modes.append(swatches)
function sync(){
 theme()
 const now=alternate?1:golden?2:0
 Array.from(swatches.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===now))
 const quiet=root.classList.contains('quiet')
 effects.textContent=quiet?tr('Aktifkan efek','Enable effects'):tr('Matikan efek','Disable effects')
 effects.setAttribute('aria-pressed',!quiet)
}
function apply(){
 sync()
 url.hash=location.hash
 history.replaceState(null,'',url)
}
;['Emerald','Amethyst','Asgard'].forEach((name,i)=>{
 const b=btn('swatch','<i></i>'+name)
 b.title=['Emerald Gold','Midnight Amethyst','Golden Asgard'][i]
 swatches.append(b)
 b.onclick=()=>{alternate=i===1;golden=i===2;apply()}
})
effects.onclick=()=>{
 if(url.searchParams.has('quiet'))url.searchParams.delete('quiet')
 else url.searchParams.set('quiet','1')
 apply()
}
launcher.onclick=()=>{
 sync()
 search.value=''
 search.oninput()
 quick.showModal()
 search.focus()
}
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
  if($('dialog[open]')&&!quick.open)return
  e.preventDefault()
  if(quick.open)quick.close()
  else launcher.click()
 }
})
quick.addEventListener('keydown',e=>{
 if(e.target!==search&&!e.target.matches('.result'))return
 const hits=Array.from(results.querySelectorAll('a:not([hidden])'))
 if(e.target===search&&e.key==='Enter'){e.preventDefault();hits[0]?.click()}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  e.preventDefault()
  const i=hits.indexOf(e.target)+(e.key==='ArrowDown'?1:-1)
  ;(hits[i]||search).focus()
 }
})
document.addEventListener('click',e=>{
 if(!e.isTrusted||!e.detail||reduced.matches||root.classList.contains('quiet')||!e.target.closest('button,summary,a'))return
 const parent=e.target.closest('dialog')||document.body
 for(let i=0;i<8;i++){
  const spark=el('i','spark')
  spark.setAttribute('aria-hidden','true')
  spark.style.left=e.clientX+'px'
  spark.style.top=e.clientY+'px'
  parent.append(spark)
  const rad=Math.PI*i/4
  const length=24+Math.random()*28
  spark.animate([{opacity:1},{transform:'translate('+Math.cos(rad)*length+'px,'+Math.sin(rad)*length+'px) scale(.1)',opacity:0}],{duration:380,easing:'ease-out'}).finished.then(()=>spark.remove())
 }
})
if($('#beranda')){
 const box=el('section','wrap roles','<div class="roleTitle"><h2>'+tr('Tiga sisi','Three sides of')+' <span>Azriel</span></h2><button class="readCV">'+tr('Baca komik','Read comic')+' ↗</button></div><div class="cast"></div><div class="profileText" aria-live="polite"></div><div class="roleLinks"><a href="tentang.html#idcard">'+tr('Putar kartu 3D','Explore 3D card')+' ↗</a><a href="recruiter.html">'+tr('Untuk perekrut','Recruiter view')+' ↗</a></div>')
 box.id='roles'
 $('.replay').before(box)
 const jump=el('a','castLink',tr('Pilih karakter','Choose a character')+' ↓')
 jump.href='#roles'
 $('.social').after(jump)
 const profiles=[
 [tr('Pengembang','Developer'),tr('Di Apprentice.ly, saya mengerjakan alur lamaran magang. Di SewaKit, saya membangun fitur akun dan membatasi akses pengelolaan kategori untuk admin.','I worked on internship applications in Apprentice.ly and built account features and admin permissions for SewaKit.'),'proyek.html',tr('Lihat proyek','View projects')],
 [tr('Pemimpin','Leader'),tr('Saya mulai sebagai pembawa acara permainan di MEGABIT 8.0. Setahun kemudian, saya memimpin panitia MEGABIT 9.0.','I started as a games host at MEGABIT 8.0. A year later, I chaired MEGABIT 9.0.'),'pengalaman.html',tr('Lihat pengalaman','See experience')],
 [tr('Kreator','Creative'),tr('Saya suka merancang konsep acara, permainan interaktif, dan identitas visual. Galeri ini merekam kegiatan yang saya ikuti bersama tim.','I enjoy designing events, interactive games and visual identities. The gallery captures moments from our team activities.'),'galeri.html',tr('Buka galeri','Open gallery')]
 ]
 // Preserve saved profile IDs while displaying Creative before Leader.
 const order=[0,2,1]
 order.forEach((id,i)=>{
  const [name,desc,page,cta]=profiles[id]
  const b=btn('roleArt art'+i,'<span>0'+(i+1)+'</span><strong>'+name+'</strong>')
  $('.cast').append(b)
  b.onclick=()=>{
   try{sessionStorage.setItem('az-role',String(id))}catch{}
   for(const a of all('.roleArt'))a.setAttribute('aria-pressed',a===b)
   $('.profileText').innerHTML='<p>'+desc+'</p><a href="'+page+'">'+cta+' ↗</a>'
   theme()
  }
 })
 let role=0
 try{role=Number(sessionStorage.getItem('az-role'))}catch{}
 ;(all('.roleArt')[order.indexOf(role)]||$('.roleArt')).click()
 const comic=panel('comic',tr('Komik Azriel','Azriel’s comic'))
 const book=el('div','book','<div class="pageArt"></div><div class="narration"><small></small><h3></h3><p></p><div class="bookNav"><button>←</button><button>→</button></div></div>')
 comic.append(book)
 const pages=[
 ['art0','2024',tr('Mulai dari layar','Starting on screen'),tr('Saya masuk Teknologi Informasi di Telkom University. Pertanyaan yang paling bikin penasaran waktu itu sederhana. Bagaimana ide di kepala bisa jadi aplikasi yang benar-benar dipakai orang?','I started studying Information Technology at Telkom University. One question kept coming back. How does an idea become something people can actually use?')],
 ['art1','2025',tr('Giliran saya bicara','My turn at the mic'),tr('Di MEGABIT 8.0, saya pegang mikrofon. Tantangannya menjelaskan aturan permainan dengan ringkas, lalu mengajak satu ruangan ikut bermain.','At MEGABIT 8.0 I picked up the microphone. I had to explain the rules quickly and get a whole room to join the game.')],
 ['art2','2026',tr('Dari ide ke arena','From sketch to stage'),tr('Di Battle of Faculties, saya menyusun konsep permainan, aturan, dan daftar properti. Saat acara dimulai, saya memandu permainan bersama MC.','For Battle of Faculties I designed the games, wrote the rules and planned the props. Then I ran the games with the host.')],
 ['teamArt','2026',tr('Satu tim','One team'),tr('Di MEGABIT 9.0, saya kembali sebagai ketua pelaksana. Kali ini saya menghubungkan panitia, himpunan, dan program studi agar orientasi berjalan sesuai rencana.','I returned to MEGABIT 9.0 as chair. This time I coordinated the committee, student association and department to deliver orientation.')]
 ]
 let n=0
 const [prev,next]=book.querySelectorAll('button')
 function turn(i){
  n=Math.max(0,Math.min(i,pages.length-1))
  const [art,year,title,text]=pages[n]
  $('.pageArt').className='pageArt '+art
  $('.narration small').textContent=year+'  /  '+(n+1)+' — '+pages.length
  $('.narration h3').textContent=title
  $('.narration p').textContent=text
  prev.disabled=n===0
  prev.setAttribute('aria-label',tr('Sebelumnya','Previous'))
  next.textContent=n===pages.length-1?tr('Selesai','Finish'):tr('Lanjut →','Next →')
  if(!reduced.matches&&!root.classList.contains('quiet'))book.animate([{opacity:.4,transform:'translateX(8px)'},{opacity:1,transform:'none'}],{duration:230})
 }
 prev.onclick=()=>turn(n-1)
 next.onclick=()=>n===pages.length-1?comic.close():turn(n+1)
 comic.onkeydown=e=>{if(e.key==='ArrowLeft')turn(n-1);if(e.key==='ArrowRight')turn(n+1)}
 $('.roleTitle button').onclick=()=>{turn(0);comic.showModal()}
}
if($('#skill')||$('#beranda')){
 const ribbon=el('div','techRibbon')
 const tech=['Nextdotjs','Laravel','Python','Openjdk','Postgresql','Mysql','Github'].map((id,i)=>'<span><img src="assets/tech-'+id+'.svg" alt="">'+['Next.js','Laravel','Python','Java','PostgreSQL','MySQL','GitHub'][i]+'</span>').join('')
 ribbon.innerHTML='<div>'+tech+'<div aria-hidden="true">'+tech+'</div></div>'
 ;($('#skill')||$('.roles')).append(ribbon)
}
if($('#tentang')){
 const card=$('.identity')
 const wrap=el('div','spinWrap')
 wrap.id='idcard'
 card.replaceWith(wrap)
 const spinner=el('div','spin')
 const back=el('div','cardBack','<strong>AZ</strong><b>Azriel Raihan Eldova Hartoto</b><p>Telkom University<br>'+tr('Teknologi Informasi','Information Technology')+'</p><a href="https://github.com/xinsoo12">GitHub · xinsoo12 ↗</a><a href="https://www.linkedin.com/in/azriel-eldova">LinkedIn ↗</a><a href="kontak.html">'+tr('Kontak','Contact')+' ↗</a>')
 wrap.append(spinner)
 spinner.append(card,back)
 const rotate=el('div','rotateControl','<button>'+tr('Balik','Flip')+' ↻</button><input type="range" min="0" max="360" value="0" aria-label="'+tr('Putar kartu','Rotate card')+'"><output>0°</output>')
 wrap.append(rotate)
 const slider=rotate.querySelector('input')
 function spin(value){
  const angle=Math.round(((value%360)+360)%360)
  slider.value=value===360?360:angle
  spinner.style.setProperty('--angle3d',slider.value+'deg')
  rotate.querySelector('output').textContent=slider.value+'°'
  card.inert=angle>90&&angle<270
  back.inert=!card.inert
 }
 slider.oninput=()=>spin(+slider.value)
 rotate.querySelector('button').onclick=()=>spin(back.inert?180:0)
 let start
 spinner.onpointerdown=e=>{
  if(e.target.closest('a'))return
  spinner.setPointerCapture(e.pointerId)
  start=e.clientX-Number(slider.value)
 }
 spinner.onpointermove=e=>{if(start!==undefined)spin(e.clientX-start)}
 spinner.onlostpointercapture=()=>start=undefined
 spinner.ondragstart=()=>false
 spin(0)
}
if($('#kontak')){
 const show=btn('readCV creditsBtn',tr('Kredit penutup','End credits')+' ▶')
 $('#kontak').append(show)
 const end=panel('ending',tr('Kredit penutup','End credits'))
 const roll=el('div','roll','<strong>AZ</strong><h2>Azriel Raihan<br>Eldova Hartoto</h2><small>Telkom University · 2024</small><p>'+tr('Proyek tim','Team projects')+'</p><b>Apprentice.ly · SewaKit</b><p>'+tr('Organisasi & kepanitiaan','Campus organizations & events')+'</p><b>HMIT · IT Connect<br>MEGABIT 8.0 & 9.0 · EVEREST<br>Battle of Faculties · PROXIMITI 2026</b><p>'+tr('Terima kasih untuk teman-teman satu tim.','Thank you to everyone on my teams.')+'</p><a href="index.html">'+tr('Kembali ke Beranda','Return home')+' ↑</a>')
 const pause=btn('readCV','')
 end.append(roll,pause)
 let animation
 function label(){pause.textContent=animation?.playState==='running'?tr('Jeda','Pause'):tr('Putar','Play')}
 function play(){
  animation?.cancel()
  animation=roll.animate([{transform:'translateY(78dvh)'},{transform:'translateY(0)'}],{duration:13000,fill:'forwards'})
  animation.onfinish=()=>{label();if(end.open){end.close();document.dispatchEvent(new Event('az-finale'))}}
  label()
 }
 pause.onclick=()=>{
  if(!animation||animation.playState==='finished')play()
  else if(animation.playState==='running')animation.pause()
  else animation.play()
  label()
 }
 show.onclick=()=>{
  end.showModal()
  if(!reduced.matches&&!root.classList.contains('quiet'))play()
  else label()
 }
 end.onclose=()=>{animation?.cancel();animation=null}
}
sync()
function direct(){
 const key=location.hash
 if(key==='#comic')$('.roleTitle button')?.click()
 if(key==='#credits')$('.creditsBtn')?.click()
 if(['#yggdrasil','#gallery3d','#throne','#stories','#world','#guestbook','#roles','#idcard','#journey','#behind','#playground','#roadmap','#radar'].includes(key))$(key)?.scrollIntoView()
}
addEventListener('hashchange',direct)
direct()
})()

