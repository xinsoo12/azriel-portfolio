const $=s=>document.querySelector(s)
const all=s=>document.querySelectorAll(s)
const profiles={GitHub:'github.com/xinsoo12',LinkedIn:'www.linkedin.com/in/azriel-eldova',Instagram:'www.instagram.com/zrleldov'}
for(const el of all('.social')) for(const [name,url] of Object.entries(profiles)){
 el.innerHTML+='<a aria-label="'+name+'" title="'+name+'" href="https://'+url+'"><img alt="" src="assets/'+name+'.svg"></a>'
}
const menu=$('#menu'),nav=$('nav')
function toggle(open){
 nav.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',open)
 menu.textContent=open?'×':'☰'
}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(e.target!==menu)toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
// Keep existing bookmarks from the original single-page version working.
if($('#beranda') && location.hash){
 const destination=Array.from(all('header a')).find(a=>a.getAttribute('href')===location.hash.slice(1)+'.html')
 if(destination)location.replace(destination.href+url.search)
}
if($('#beranda')){
let next=false
for(const btn of all('.switch button'))btn.onclick=()=>{
 next=!next
 const img=$('#photo')
 img.src=next?'assets/lounge.png':'assets/azriel.png'
 img.alt=next?tr('Azriel di sofa biru','Azriel on a blue sofa'):tr('Azriel tersenyum dengan tangan bersilang','Azriel smiling with his arms crossed')
 $('.switch span').textContent=next?'02 / 02':'01 / 02'
 img.animate([{opacity:.45},{opacity:1}],{duration:220})
}
// Build the rotating dial and solid dice once, outside the portrait controls.
const art=$('.art')
const dial=document.createElement('div')
dial.className='dial'
dial.setAttribute('aria-hidden','true')
$('.rays').replaceWith(dial)
art.querySelectorAll('.flash').forEach((bolt,index)=>{
 const mount=document.createElement('div')
 mount.setAttribute('aria-hidden','true')
 mount.className='relic'+(index?' low':'')
 const cube=document.createElement('div')
 cube.className='die'
 for(const label of (index?['</>','{ }','JS','<>','✦','⚡']:['AZ','✦','AZ','✦','⚡','✦'])){
  const face=document.createElement('span')
  face.textContent=label
  cube.append(face)
 }
 mount.append(cube)
 bolt.replaceWith(mount)
})
$('.strip div').innerHTML=Array(4).fill((en?['Web Development','Networking','Cybersecurity','Visual Design','Event Management']:['Pengembangan Web','Jaringan','Keamanan Siber','Desain Visual','Manajemen Acara']).map(s=>'<span>'+s+'</span>').join('')).join('')
}
if($('#skill')){
const groups={
 'Pemrograman':['Next.js','Laravel','Python','Java','PostgreSQL','MySQL','REST API (Sanctum)','JDBC'],
 'Organisasi':['Manajemen Program & Acara','Koordinasi Tim','Public Speaking / MC','Perancangan Konsep & Ice-Breaking'],
 'Desain':['Desain Visual Branding']
}
for(const key of ['Semua',...Object.keys(groups)]){
 const btn=document.createElement('button')
 btn.textContent=key
 $('.controls').append(btn)
 btn.onclick=()=>{
  for(const b of all('.controls button'))b.setAttribute('aria-pressed',b===btn)
  $('.skills').innerHTML=(groups[key]||Object.values(groups).flat()).map(s=>'<span>'+s+'</span>').join('')
 }
}
$('.controls button').click()
}
if($('#pengalaman')){
const events=[
 ['IT Connect','Koordinator Divisi Acara','Agu – Sep 2026','Saya merancang alur penyambutan mahasiswa baru, mengarahkan MC dan pemateri, lalu memimpin evaluasi acara.'],
 ['Battle of Faculties','Staf Divisi Acara','Jun 2026 – sekarang','Sebagai Game Coordinator, saya merancang aturan permainan, menyiapkan properti, dan memandu sesi ice-breaking bersama MC.'],
 ['MEGABIT 9.0','Ketua Pelaksana','Mei – Sep 2026','Saya memimpin persiapan PKKMB Teknologi Informasi, menghubungkan panitia dengan himpunan dan program studi, serta menangani kendala di lapangan.'],
 ['EVEREST','Staf Divisi Badminton','Apr – Jun 2026','Saya menyusun regulasi, jadwal, dan bagan turnamen bulu tangkis serta memeriksa perlengkapan dan hasil pertandingan.'],
 ['PROXIMITI 2026','Wakil Koordinator Event Planner Team','Mar – Nov 2026','Saya membantu menyusun konsep kaderisasi, membagi tugas tim, dan menyelaraskan alur sesi dengan pemateri dan tim lapangan.'],
 ['HMIT','Staf Bidang Kemahasiswaan','Feb 2026 – sekarang','Bersama Himpunan Mahasiswa Information Technology, saya merancang dan mengevaluasi program orientasi agar mahasiswa baru lebih mudah beradaptasi.'],
 ['HMIT','Staf Magang / Muda','Okt – Des 2025','Saya mendukung pelaksanaan program kerja Divisi Kemahasiswaan Himpunan Mahasiswa Information Technology.'],
 ['MEGABIT 8.0','Staf Divisi Acara & MC','Mei – Sep 2025','Saya menyiapkan sesi permainan, menjelaskan aturan, dan memandu peserta sebagai MC.']
]
$('.events').innerHTML=events.map(([name,role,date,desc])=>'<details><summary><b>'+name+'</b><span>'+role+'</span><small>'+date+'</small></summary><p>'+desc+'</p></details>').join('')

}
if($('#galeri')){
const gallery=["hmit.webp","ept.jpg","duo.jpg","garden.jpg","pleno.jpg","team.jpg","plenary-team.jpg","tim.webp","stairs.jpg","proxi-outdoor.jpg","proxi-table.jpg","proxi-hall.jpg","proxi-friends.jpg","proxi-peace.jpg","campus.jpg","outdoor.jpg","maba-arrival.jpg","maba-class.jpg","maba-seats.jpg","megabit.jpg","crowd.jpg","maba-stage.jpg","stage.jpg","talk.jpg","bof-mic.jpg","award.jpg","bof-certificate.jpg","bof-winner.jpg","bof.jpg"]
const englishAlbum=en
const captions=englishAlbum?["Indoor group portrait","Team in the garden","Two team members in the garden","Garden portrait","Group portrait in the hall","Participants in the courtyard","Group selfie in the hall","Team pose","Team on the stairs","Outdoor activities under the trees","Two organizers at the event table","Organizers in the corridor","The crew posing in the stands","A smiling organizer in the classroom","Campus discussion","Group with a poster","New students arriving at the venue","Classroom presentation","Students facing the stage","Auditorium","Audience in the auditorium","Participants on stage","Hosts on stage","Panel discussion","Battle of Faculties on stage","Award presentation","Battle of Faculties certificate presentation","Celebrating an award","Group on stage"]:["Foto bersama di dalam ruangan","Tim berkumpul di taman","Dua panitia di taman","Foto di taman","Foto bersama di aula","Peserta di halaman","Swafoto bersama di aula","Pose bersama tim","Tim di tangga","Kegiatan panitia di bawah pepohonan","Dua panitia di meja kegiatan","Tim panitia di lorong","Panitia berpose di tribun","Senyum panitia di kelas","Diskusi di kampus","Kelompok dengan poster","Mahasiswa baru menuju ruang acara","Presentasi di kelas","Peserta menghadap panggung","Suasana auditorium","Peserta di auditorium","Barisan peserta di atas panggung","Pembawa acara di panggung","Sesi bincang-bincang","Sesi panggung Battle of Faculties","Penyerahan penghargaan","Penyerahan sertifikat Battle of Faculties","Selebrasi penerima penghargaan","Foto bersama di panggung"]
const thumbs=document.createElement('div')
thumbs.className='thumbs'
$('.album').append(thumbs)
const deck=$('.deck'), viewer=$('dialog')
let selected=0
const cards=gallery.map((file,i)=>{
 const y=({'hmit.webp':'68%','ept.jpg':'59%','megabit.jpg':'54%','duo.jpg':'55%','bof.jpg':'48%','tim.webp':'68%','pleno.jpg':'55%'})[file]||'50%'
 const caption=captions[i]
 const thumb=document.createElement('button')
 thumb.innerHTML='<img loading="lazy" alt="'+caption+'" src="assets/'+file+'">'
 thumb.onclick=()=>{viewer.showModal();showFrame(i)}
 thumbs.append(thumb)
 const card=document.createElement('button')
 card.className='print'
 card.innerHTML='<img loading="lazy" src="assets/'+file+'" alt="'+caption+'" style="object-position:center '+y+'">'
 card.onclick=()=>{
  if(i!==selected)return showFrame(i)
  viewer.showModal()
  showFrame(i)
 }
 deck.append(card)
 return card
})
function showFrame(i){
 const count=gallery.length
 selected=(i+count)%count
 cards.forEach((card,j)=>{
  const d=(j-selected+count)%count
  card.dataset.place=d===0?'front':d===1?'right':d===count-1?'left':'hidden'
  card.inert=card.dataset.place==='hidden'
  card.tabIndex=d===0?0:-1
  card.setAttribute('aria-label',(englishAlbum?(d===0?'Enlarge ':'View '):(d===0?'Perbesar ':'Lihat '))+captions[j])
 })
 const file=gallery[selected]
 Array.from(thumbs.children).forEach((b,j)=>b.setAttribute('aria-pressed',j===selected))
 for(const out of all('.selector output'))out.value=String(selected+1).padStart(2,'0')+' / '+count
 if(viewer.open){
  $('dialog img').src='assets/'+file
  $('dialog img').alt=captions[selected]
  viewer.dispatchEvent(new CustomEvent('framechange',{detail:selected}))
 }
}
document.addEventListener('selectPhoto',e=>showFrame(e.detail))
for(const area of [$('.album'),viewer]){
 area.querySelector('.selector button:first-child').onclick=()=>showFrame(selected-1)
 area.querySelector('.selector button:last-child').onclick=()=>showFrame(selected+1)
 area.onkeydown=e=>{
  if(e.target.matches('input'))return
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault()
  showFrame(selected+(e.key==='ArrowLeft'?-1:1))
  if(deck.contains(e.target))cards[selected].focus({preventScroll:true})
 }
 let start
 area.addEventListener('touchstart',e=>start=e.touches[0].clientX,{passive:true})
 area.addEventListener('touchend',e=>{
  if(e.target.matches('input'))return
  const dx=e.changedTouches[0].clientX-start
  if(Math.abs(dx)>55)showFrame(selected-Math.sign(dx))
 },{passive:true})
}
$('.close').onclick=()=>viewer.close()
viewer.onclose=()=>cards[selected].focus({preventScroll:true})
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
showFrame(Math.max(0,gallery.findIndex(file=>file.split(".")[0]===location.hash.slice(1))))

}
if($('#tentang')){
 const photo=$('.bio img'),card=document.createElement('figure')
 card.className='identity'
 photo.replaceWith(card)
 card.append(photo)
 card.insertAdjacentHTML('beforeend','<figcaption><small>TEKNOLOGI INFORMASI · 2024</small><strong>Azriel Raihan<br>Eldova Hartoto</strong>Fakultas Informatika<br>Telkom University</figcaption>')
}
if($('#skill')){
 const tree=$('.skills'),items=[...tree.children].map(el=>el.textContent)
 const notes=['Antarmuka Apprentice.ly dan SewaKit.','Pengelolaan akun dan akses admin di SewaKit.','Fungsi, struktur data, dan pengolahan CSV di Samsung Innovation Campus.','Alur persetujuan lamaran magang di Apprentice.ly dengan Spring Boot.','Basis data relasional untuk Apprentice.ly dan SewaKit.','Menyusun tabel, relasi, dan kueri untuk mengelola data aplikasi.','Autentikasi pengguna melalui API Laravel di SewaKit.','Menghubungkan aplikasi Java ke basis data dan menjalankan kueri SQL.','Memimpin persiapan dan pelaksanaan MEGABIT 9.0.','Membagi tugas tim acara IT Connect dan menyelaraskan sesi dengan pemateri.','Menjelaskan aturan dan memandu permainan peserta MEGABIT 8.0.','Merancang mekanisme permainan dan kebutuhan properti untuk Battle of Faculties.','Menyatukan warna, tipografi, dan komposisi agar identitas visual konsisten.']
 tree.insertAdjacentHTML('beforebegin','<div class="insight" aria-live="polite"></div>')
 const render=()=>{
  const chosen=[...tree.children].map(el=>el.textContent)
  tree.replaceChildren()
  ;['Aplikasi','Data & API','Organisasi','Desain'].forEach((title,k)=>{
   const group=items.slice(k*4,k*4+4).filter(t=>chosen.includes(t))
   if(!group.length)return
   const col=document.createElement('div')
   col.className='branch'
   col.innerHTML='<h3>'+title+'</h3>'
   tree.append(col)
   for(const item of group){
    const node=document.createElement('button'),i=items.indexOf(item)
    node.textContent=item
    node.onclick=()=>{
     for(const b of all('.branch button'))b.setAttribute('aria-pressed',b===node)
     $('.insight').innerHTML='<div><b>'+item+'</b><p>'+notes[i]+'</p></div><a href="'+(i===2?'sertifikat':i<8?'proyek':i===12?'index':'pengalaman')+'.html">Lihat contoh ↗</a>'
    }
    col.append(node)
   }
  })
  $('.branch button').click()
 }
 for(const btn of all('.controls button'))btn.addEventListener('click',render)
 render()
}
if($('#pengalaman')){
 const shots=['hmit.webp','bof.jpg','megabit.jpg',null,'ept.jpg']
 const timeline=$('.events'),rows=[...timeline.children]
 rows.reverse().forEach((row,i)=>{
  const shot=shots[7-i]
  if(shot)row.insertAdjacentHTML('beforeend','<a class="moment" href="galeri.html#'+shot.split('.')[0]+'"><img loading="lazy" src="assets/'+shot+'" alt="Dokumentasi '+row.querySelector('b').textContent+'"><span>Lihat di galeri ↗</span></a>')
  if(i===0||i===2)timeline.insertAdjacentHTML('beforeend','<h3>'+(i===0?'2025':'2026')+'</h3>')
  timeline.append(row)
 })
 rows[7].open=true
}
if($('#proyek')){
 const modal=document.createElement('dialog')
 modal.innerHTML='<button class="close" aria-label="Tutup pratinjau">×</button><img alt="">'
 document.body.append(modal)
 modal.onclick=e=>{if(e.target===modal||e.target.closest('button'))modal.close()}
 all('.cover').forEach((cover,i)=>{
  const title=cover.textContent,src='assets/'+(i?'sewakit':'apprentice')+'.png'
  cover.innerHTML='<button class="laptop" aria-label="Perbesar tampilan '+title+'"><img loading="lazy" decoding="async" src="'+src+'" alt="Beranda '+title+'"><i></i></button><label>Putar <input type="range" min="-40" max="40" value="'+(i?14:-14)+'" aria-label="Putar laptop '+title+'"></label>'
  cover.nextElementSibling.insertAdjacentHTML('afterbegin','<h3>'+title+'</h3>')
  const slider=cover.querySelector('input'),device=cover.querySelector('button')
  slider.oninput=()=>device.style.setProperty('--turn',slider.value+'deg')
  slider.oninput()
  device.onclick=()=>{
   modal.querySelector('img').src=src
   modal.querySelector('img').alt=tr('Beranda ','Home page · ')+title
   modal.showModal()
  }
 })
}

// One shared particle and timeline layer, suspended while media or dialogs are open.
{
 const canvas=document.createElement('canvas')
 canvas.id='dust'
 canvas.setAttribute('aria-hidden','true')
 document.body.prepend(canvas)
 const ctx=canvas.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const stars=Array.from({length:145},()=>({x:Math.random(),y:Math.random(),z:.35+Math.random()}))
 const colors=['#51f4be','#ffca66','#c699ff']
 const photos=[]
 let x=0,y=0,tx=0,ty=0,last=-100,frame,small,staticView,scroll=0,reverse=0,clock=0
 function paint(time){
  const dt=Math.min(70,time-last)
  if(dt>=(small?47:32)||staticView){
   last=time
   clock+=staticView?0:dt*(time<reverse?-7:1)
   const t=clock*.00035,w=canvas.width,h=canvas.height
   const gold=document.documentElement.classList.contains('mvGold')
   const variant=Number(document.documentElement.dataset.cast)||0
   const tint=gold?'#ffdc5c':colors[variant]||colors[0]
   x+=(tx-x)*.1;y+=(ty-y)*.1
   scroll+=(scrollY-scroll)*.12
   const px=(.5-x)*w,py=(.5-y)*h
   ctx.clearRect(0,0,w,h)
   ctx.save()
   if(!staticView){
    for(let i=0;i<(small?2:3);i++){
     const a=w*(.5+.47*Math.cos(t*.32+i*2.6))+x*70
     const b=h*(.5+.42*Math.sin(t*.5+i*2.9))+y*55
     const g=ctx.createRadialGradient(a,b,0,a,b,Math.max(w,h)*.57)
     g.addColorStop(0,(i?colors[i]:tint)+(i?'12':'24'))
     g.addColorStop(1,'transparent')
     ctx.fillStyle=g;ctx.fillRect(0,0,w,h)
    }
    for(let i=0;i<(small?4:8);i++){
     const side=i%2?-1:1,depth=.45+i*.1
     const color=gold?(i%2?'#5fffb6':'#ffcd58'):(i%3?tint:'#ffcf76')
     const point=u=>{
      const a=w*(side<0?1-u:u)
      const b=h*(.51+side*(.31-i*.023)*Math.cos(u*4.4+t*.38+scroll*.00055)+Math.sin(u*7+t*.6)*.047)+y*depth*64
      const bend=small?0:Math.exp(-((a-px)**2+(b-py)**2)/22000)
      return [a+x*depth*50+(a-px)*bend*.52,b+(b-py)*bend*.52]
     }
     ctx.beginPath()
     for(let j=-2;j<=62;j++)ctx.lineTo(...point(j/60))
     ctx.strokeStyle=color;ctx.globalAlpha=gold?.34:.17;ctx.lineWidth=depth;ctx.stroke()
     ctx.globalAlpha=.032;ctx.lineWidth=6;ctx.stroke()
     const u=((t*.18+i*.31)%1+1)%1
     const [a,b]=point(u)
     ctx.beginPath();ctx.arc(a,b,2*depth,0,7);ctx.fillStyle=color;ctx.globalAlpha=.78;ctx.fill()
     const [ax,ay]=point(.26),[bx,by]=point(.68)
     ctx.beginPath();ctx.moveTo(ax,ay);ctx.bezierCurveTo(ax+w*side*.17,ay,bx-w*side*.16,by+side*90,bx,by+side*115)
     ctx.globalAlpha=.14;ctx.lineWidth=.9;ctx.stroke()
    }
    if(!small)photos.forEach((img,i)=>{
     if(!img.naturalWidth)return
     const k=i%2?1:-1,r=Math.min(66,w*.05)
     ctx.save()
     ctx.translate(w*(.5+k*.46)+x*42,h*(((i*.27+.15+t*.019-scroll*.00015)%1+1)%1))
     ctx.rotate(.24*Math.sin(i+t*.5))
     ctx.beginPath();ctx.moveTo(-r*.78,-r);ctx.lineTo(r,-r*.62);ctx.lineTo(r*.22,r);ctx.lineTo(-r*.9,r*.36);ctx.closePath()
     ctx.clip();ctx.globalAlpha=.26
     const n=Math.min(img.width,img.height)
     ctx.drawImage(img,i*n,0,n,n,-r,-r,r*2,r*2)
     ctx.strokeStyle='#ffe398';ctx.lineWidth=2;ctx.globalAlpha=.55;ctx.stroke();ctx.restore()
    })
   }
   ctx.fillStyle=gold?'#ffdc64':tint
   for(const {x:a,y:b,z} of stars.slice(0,small?50:145)){
    const sx=a*w+x*58*z,sy=((b-(t*.034+scroll*.00022)*z)%1+1)%1*h+y*48*z
    ctx.globalAlpha=.36*z
    ctx.beginPath()
    if(variant===1||gold){ctx.moveTo(sx,sy-3*z);ctx.lineTo(sx+1.4*z,sy);ctx.lineTo(sx,sy+3*z);ctx.lineTo(sx-1.4*z,sy)}
    else if(variant===2)ctx.arc(sx,sy,1.7*z,0,7)
    else ctx.rect(sx,sy,2*z,2*z)
    ctx.fill()
   }
   ctx.restore()
  }
  if(!staticView)frame=requestAnimationFrame(paint)
 }
 function reset(){
  cancelAnimationFrame(frame)
  if(!ctx||document.hidden||$('dialog[open]'))return
  small=innerWidth<800||navigator.connection?.saveData||navigator.deviceMemory<=2
  staticView=reduce.matches||document.documentElement.matches('.quiet,.lightSite')
  if(!small&&!staticView&&!photos.length&&$('#beranda')){
   const img=new Image()
   img.decoding='async';img.fetchPriority='low';img.src='assets/glass-memories.webp'
   photos.push(img,img,img,img)
  }
  canvas.width=Math.min(innerWidth,1700);canvas.height=Math.min(innerHeight,1350)
  last=-100;paint(performance.now())
 }
 addEventListener('pointermove',e=>{tx=.5-e.clientX/innerWidth;ty=.5-e.clientY/innerHeight},{passive:true})
 addEventListener('resize',reset)
 addEventListener('pageshow',e=>{
  if(e.persisted||performance.getEntriesByType('navigation')[0]?.type==='back_forward')reverse=performance.now()+970
  reset()
 })
 reduce.addEventListener('change',reset)
 document.addEventListener('visibilitychange',reset)
 const dustWatch=new MutationObserver(reset)
 dustWatch.observe(document.documentElement,{attributes:true,attributeFilter:['class']})
 dustWatch.observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']})
 reset()
}

// Tilt each panel around its own center, with a separate layer for foreground art.
const motion=matchMedia('(prefers-reduced-motion: no-preference) and (pointer:fine)')
for(const panel of all('.art,.cert,.identity,.channels a,.branch button,h1 strong')){
 const isArt=panel.matches('.art')
 const surface=isArt?panel.closest('.hero'):panel
 const strength=isArt?1.4:panel.matches('.channels a,.branch button') ? 0.65 : 1
 surface.addEventListener('pointermove',e=>{
  if(!motion.matches||document.documentElement.classList.contains('quiet'))return
  const box=surface.getBoundingClientRect()
  const x=(e.clientX-box.left)/box.width-.5,y=(e.clientY-box.top)/box.height-.5
  panel.style.setProperty('--pitch',(-y*14*strength)+'deg')
  panel.style.setProperty('--yaw',(x*18*strength)+'deg')
  panel.style.setProperty('--shine',(50+x*90)+'%')
 })
 surface.addEventListener('pointerleave',()=>{
  for(const name of ['--pitch','--yaw','--shine'])panel.style.removeProperty(name)
 })
}


