// Extra scenes share the current language, theme and motion settings.
;(()=>{
 const make=(tag,cls,html='')=>{
  const node=document.createElement(tag)
  node.className=cls;node.innerHTML=html
  return node
 }
 const quiet=()=>root.classList.contains('quiet')||reduced.matches
 const link=path=>path.replace('.html','.html'+url.search)
 const years=[
  ['2024','lounge.png',tr('Awal di Telkom','First days at Telkom'),tr('Saya mulai kuliah Teknologi Informasi di Telkom University. Web dan jaringan jadi dua hal pertama yang saya dalami.','I started studying Information Technology at Telkom University and began exploring the web and networks.')],
  ['2025','azriel.png',tr('Mikrofon pertama','My first mic'),tr('Di MEGABIT 8.0 saya memandu permainan sebagai MC. Oktober itu, saya bergabung dengan HMIT sebagai staf muda.','I hosted games at MEGABIT 8.0. That October, I joined HMIT as a junior member.')],
  ['2026','megabit.jpg',tr('Kembali ke MEGABIT','Back at MEGABIT'),tr('Setahun setelah jadi MC, saya kembali sebagai ketua pelaksana MEGABIT 9.0. Kali ini saya menghubungkan panitia, himpunan, dan program studi.','A year after hosting, I returned to chair MEGABIT 9.0 and coordinate the committee, student association and department.')]
 ]
 function timeline(secret){
  const box=make('section','azTrack','<div class="azStill"><img alt="" loading="lazy" decoding="async"><b></b></div><div class="azCopy"><small></small><div class="azDates"></div><div aria-live="polite"><h3></h3><p></p><a></a></div></div>')
  box.querySelector('small').textContent=secret?'VARIANT 05   /   WHAT IF…?':tr('LINI MASA   /   AZRIEL','TIMELINE   /   AZRIEL')
  const list=secret?[
   ['01','proxi-table.jpg',tr('Di balik meja','Behind the desk'),tr('Kalau ceritanya dimulai dari dua panitia di meja kegiatan, siapa saja yang ada di luar bingkai?','If the story opens on two organizers at a table, who else is outside the frame?'),'galeri.html#behind'],
   ['02','stage.jpg',tr('Dari sisi panggung','From the wings'),tr('Sekarang pindah ke depan panggung. Coba ikuti perjalanan dari MC sampai ketua pelaksana.','Move to the stage and follow the journey from host to committee chair.'),'pengalaman.html#year2025'],
   ['03','crowd.jpg',tr('Kursi penonton','In the audience'),tr('Dari kursi penonton, semua cabang bertemu di satu layar.','From the audience, every branch meets on one screen.'),'index.html#intro']
  ]:years
  const rail=box.querySelector('.azDates')
  function show(i){
   const [year,img,title,copy,path]=list[i]
   box.querySelector('img').src='assets/'+img
   box.querySelector('b').textContent=year
   box.querySelector('h3').textContent=title
   box.querySelector('p').textContent=copy
   const a=box.querySelector('a')
   a.href=link(path||'pengalaman.html#year'+year)
   a.textContent=secret?tr('Masuk ke adegan →','Enter scene →'):tr('Lihat perjalanan →','Explore the journey →')
   a.onclick=()=>box.closest('dialog')?.close()
   Array.from(rail.children).forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
   if(!quiet())box.querySelector('img').animate([{opacity:.25,transform:'scale(1.08)'},{opacity:1,transform:'scale(1)'}],{duration:500})
  }
  list.forEach(([year],i)=>{
   const b=make('button','',year)
   b.onclick=()=>show(i)
   b.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return
    e.preventDefault()
    const next=rail.children[(i+(e.key==='ArrowRight'?1:2))%3]
    next.focus();next.click()
   }
   rail.append(b)
  })
  show(0);return box
 }
 if($('#beranda')){
  const strip=timeline(false)
  strip.id='journey';strip.classList.add('wrap')
  $('#beranda').after(strip)
  if(location.hash==='#journey')requestAnimationFrame(()=>strip.scrollIntoView())
  const variant=make('dialog','azVariant','<button class="azExit" aria-label="'+tr('Tutup','Close')+'">×</button>')
  variant.setAttribute('aria-label','Variant 05')
  variant.firstChild.onclick=()=>variant.close()
  document.body.append(variant)
  document.addEventListener('az-variant',()=>{
   if(!variant.querySelector('section'))variant.append(timeline(true))
   variant.showModal();fx(true)
  })
 }
 if($('#galeri')){
  const backstage=make('section','azBts','<small>AZ CINEMA &nbsp; / &nbsp; B-ROLL</small><h3>'+tr('Di balik layar','Behind the scenes')+'</h3><div></div>')
  backstage.id='behind'
  const thumbs=all('.thumbs button')
  for(const i of [10,11,12,13,6,8]){
   const img=thumbs[i]?.querySelector('img')
   if(!img)continue
   const shot=make('button','')
   const preview=img.cloneNode()
   preview.decoding='async';preview.loading='lazy';preview.alt=''
   shot.append(preview)
   const cap=make('span','')
   cap.textContent=img.alt
   shot.append(cap)
   shot.onclick=()=>thumbs[i].click()
   backstage.lastChild.append(shot)
  }
  $('.posterLobby').after(backstage)
  if(location.hash==='#behind')requestAnimationFrame(()=>backstage.scrollIntoView())
 }
 if($('#proyek')){
  const lines=[
   tr('Saya mulai dari satu pertanyaan. Kalau dosen sudah menyetujui lamaran, apakah mahasiswa tahu siapa yang mengambil keputusan berikutnya? Di dashboard Apprentice.ly, saya tampilkan urutan persetujuan dan waktu tiap keputusan.','I started with a question. After a lecturer approves an application, can the student tell who decides next? On the Apprentice.ly dashboard I showed the review order and the time of each decision.'),
   tr('Di SewaKit, saya mengerjakan dua sisi dari akun yang sama. Mahasiswa perlu masuk untuk mencari alat. Admin juga perlu mengatur kategori. Saya membatasi akses ke rute pengelolaan kategori berdasarkan peran pengguna.','I worked on two sides of SewaKit. Students sign in to look for equipment, while administrators manage categories. I restricted the category management routes by user role.')
  ]
  all('#proyek article .pad').forEach((pad,i)=>{
   if(!lines[i])return
   const note=make('details','azNote','<summary>✦ &nbsp; Director’s Commentary</summary><p></p>')
   note.lastChild.textContent=lines[i]
   pad.append(note)
  })
 }
 if($('.hall')){
  const pieces=all('.hall .exhibit')
  const inventory=make('div','azRelics','<small>SAMSUNG INNOVATION CAMPUS &nbsp; / &nbsp; 48 '+tr('JAM','HOURS')+'</small><div></div>')
  pieces.forEach((piece,i)=>{
   const b=make('button','','<i aria-hidden="true">'+(i?'◈':'⬡')+'</i><span>0'+(i+1)+' &nbsp; / &nbsp; '+(i?'IoT':'Python')+'</span><strong>'+(i?'81':'96')+'<small> / 100</small></strong>')
   const sync=()=>b.setAttribute('aria-pressed',piece.getAttribute('aria-pressed'))
   new MutationObserver(sync).observe(piece,{attributes:true,attributeFilter:['aria-pressed']})
   b.onclick=()=>piece.click()
   inventory.lastChild.append(b);sync()
  })
  $('.hall .room').after(inventory)
 }
 // Brief filtered-noise sweeps, independent of the film soundtrack.
 let ac,enabled=false
 try{enabled=localStorage.getItem('az-sfx')==='yes'}catch{}
 const sound=make('button','readCV azFx')
 function sync(){
  sound.textContent=tr('Efek suara','Sound effects')+(enabled?' ✓':' ○')
  sound.setAttribute('aria-pressed',enabled)
 }
 function fx(long,tick=false){
  if(!enabled||!window.AudioContext)return
  try{
   ac??=new AudioContext()
   if(ac.state==='suspended')ac.resume().catch(()=>{})
   const d=tick ? .046 : long ? .35 : .11,t=ac.currentTime
   const noise=ac.createBuffer(1,Math.ceil(d*ac.sampleRate),ac.sampleRate)
   const data=noise.getChannelData(0)
   for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
   const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain()
   src.buffer=noise;filter.type='bandpass';filter.Q.value=2
   filter.frequency.setValueAtTime(long?280:1800,t)
   filter.frequency.exponentialRampToValueAtTime(long?2300:480,t+d)
   gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.13,t+d*.25);gain.gain.linearRampToValueAtTime(0,t+d)
   src.connect(filter).connect(gain).connect(ac.destination);src.start()
  }catch{}
 }
 sound.onclick=()=>{
  enabled=!enabled;sync()
  try{localStorage.setItem('az-sfx',enabled?'yes':'no')}catch{}
  fx(true)
 }
 sync();$('.modes').append(sound)
 document.addEventListener('click',e=>{
  if(e.target.closest('.azDates button,.yearRail button,.years button,.mvRail button,.rotateControl button'))fx(false,true)
  else if(e.target.closest('.mvUnlock,.mvUltra'))fx(true)
  else if(e.target.closest('.cast .roleArt,.mvFrame,.azRelics button,.branch button,.azBts button,.azNote summary'))fx(false)
  else if(e.target.closest('.swatch')||e.target.closest('a')&&$('.gate'))fx(true)
 })
 theme()
})()
