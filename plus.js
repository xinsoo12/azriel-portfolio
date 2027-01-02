const snapshot={"public_repos":2,"following":0,"followers":0,"date":"2026-12-31"}
const reduced=matchMedia('(prefers-reduced-motion:reduce)')

root.lang=en?'en':'id'
let alternate=url.searchParams.has('night')
let golden=url.searchParams.has('gold')&&!alternate
const bar=$('.bar')
const lang=document.createElement('div')
lang.className='languages'
lang.role='group'
lang.setAttribute('aria-label',tr('Bahasa','Language'))
for(const code of ['id','en']){
 const button=document.createElement('button')
 button.textContent=code.toUpperCase()
 button.title=code==='id'?'Bahasa Indonesia':'English'
 button.setAttribute('aria-label',button.title)
 button.setAttribute('aria-pressed',code===root.lang)
 button.onclick=()=>{
  if(code===root.lang)return
  saveView()
  url.hash=location.hash
  url.searchParams.set('lang',code)
  location.assign(url)
 }
 lang.append(button)
}
bar.insertBefore(lang,$('.small'))
function theme(){
 root.classList.toggle('night',alternate)
 root.classList.toggle('golden',golden)
 root.classList.toggle('quiet',url.searchParams.has('quiet'))
 if(golden)url.searchParams.set('gold','1')
 else url.searchParams.delete('gold')
 if(alternate)url.searchParams.set('night','1')
 else url.searchParams.delete('night')
 for(const a of all('a[href*=".html"]')){
  if(a.classList.contains('fastCV'))continue
  const target=new URL(a.href)
  target.search=url.search
  a.setAttribute('href',target.pathname.split('/').pop()+target.search+target.hash)
 }
}
const logo=$('.logo')
let taps=0,resetTaps
logo.addEventListener('click',e=>{
 if(!$('#beranda'))return
 e.preventDefault()
 clearTimeout(resetTaps)
 resetTaps=setTimeout(()=>taps=0,2200)
 if(++taps===5){
  taps=0
  golden=false
  alternate=!alternate
  theme()
  history.replaceState(null,'',url)
  document.dispatchEvent(new Event('az-variant'))
  const notice=document.createElement('div')
  notice.className='notice'
  notice.role='status'
  notice.textContent=alternate?'✦ Midnight Amethyst':'✦ Emerald Gold'
  document.body.append(notice)
  setTimeout(()=>notice.remove(),1800)
 }
})
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(root.matches('.quiet,.lightSite')||!a||e.defaultPrevented||e.button||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey||a.target||reduced.matches||!a.getAttribute('href')?.match(/^[a-z]+\.html/))return
 e.preventDefault()
 if(a.pathname===location.pathname&&a.search===location.search&&a.hash){
  if(location.hash===a.hash)window.dispatchEvent(new Event('hashchange'))
  else location.hash=a.hash
  return
 }
 if($('.gate'))return
 document.body.insertAdjacentHTML('beforeend','<div class="gate" aria-hidden="true"></div>')
 const gate=$('.gate')
 gate.insertAdjacentHTML('beforeend','<svg class="azCracks" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 6L19 32 37 33 50 50 46 75 37 81 34 100M19 32L8 47 0 45M50 50L72 40 80 23 100 11M72 40L89 47 100 45M50 50L68 58 71 80 87 100M50 50L23 60 0 91M37 33L42 16 34 0"/></svg>')
 for(let i=0;i<5;i++){
  const ring=document.createElement('i')
  ring.style.setProperty('--delay',(-i*68)+'ms')
  gate.append(ring)
 }
 gate.style.setProperty('--gx',(e.clientX||innerWidth/2)+'px')
 gate.style.setProperty('--gy',(e.clientY||innerHeight/2)+'px')
 setTimeout(()=>location.assign(a.href),465)
})
addEventListener('pageshow',()=>$('.gate')?.remove())
if(motion.matches){
 const cursor=document.createElement('div')
 cursor.className='halo'
 cursor.hidden=true
 document.body.append(cursor)
 document.addEventListener('pointermove',e=>{
  cursor.hidden=!motion.matches||e.pointerType!=='mouse'
  cursor.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0)'
  cursor.classList.toggle('point',!!e.target.closest('button,a,summary,input'))
 })
 document.addEventListener('mouseleave',()=>cursor.hidden=true)
}
function dialogBox(label){
 const box=document.createElement('dialog')
 box.className='reader'
 box.setAttribute('aria-label',label)
 box.innerHTML='<button class="close" aria-label="'+tr('Tutup','Close')+'">×</button><div class="pageBody"></div>'
 box.onclick=e=>{if(e.target===box||e.target.closest('.close'))box.close()}
 document.body.append(box)
 return box
}
if($('#beranda')||$('#tentang')){
 const open=document.createElement('button')
 open.className='readCV'
 open.textContent=tr('Baca CV','Read CV')+' ↗'
 if($('.social'))$('.social').append(open)
 else $('.bio>div').append(open)
 const box=dialogBox(tr('Daftar riwayat hidup','Curriculum vitae'))
 const body=box.querySelector('.pageBody')
 body.innerHTML='<small>'+tr('DAFTAR RIWAYAT HIDUP','CURRICULUM VITAE')+'</small><h2>Azriel Raihan<br><span>Eldova Hartoto</span></h2><p>Telkom University · '+tr('S1 Teknologi Informasi','BSc Information Technology')+' · 2024–2028 '+tr('(perkiraan)','(expected)')+'</p>'
 const blocks=[
 [tr('Profil','Profile'),tr('Saya mengembangkan aplikasi web dan mengoordinasikan acara mahasiswa di Telkom University. Minat saya mencakup keamanan siber, jaringan, dan desain visual.','I build web applications and coordinate student events at Telkom University. My interests include cybersecurity, networking and visual design.'),'tentang'],
 [tr('Pengalaman','Experience'),tr('Ketua Pelaksana MEGABIT 9.0, Koordinator Divisi Acara IT Connect, dan Wakil Koordinator Event Planner Team PROXIMITI 2026.','Chair of MEGABIT 9.0, IT Connect events coordinator and deputy coordinator of the PROXIMITI 2026 event planning team.'),'pengalaman'],
 [tr('Keahlian','Skills'),'Next.js · Laravel · Python · Java · PostgreSQL · MySQL · Sanctum · JDBC','skill'],
 [tr('Sertifikat','Certificates'),'Samsung Innovation Campus 8 · Python (96/100) · IoT (81/100)','sertifikat']]
 for(const [title,text,link] of blocks)body.insertAdjacentHTML('beforeend','<details><summary>'+title+'</summary><p>'+text+'</p><a href="'+link+'.html">'+tr('Selengkapnya','Read more')+' ↗</a></details>')
 body.querySelector('details').open=true
 body.insertAdjacentHTML('beforeend','<a class="btn" download="CV-Azriel.pdf" href="assets/cv.pdf">'+tr('Unduh CV asli','Download CV in Indonesian')+' (PDF)</a>')
 open.onclick=()=>box.showModal()
}
if($('#proyek')){
 const cases=en?[
 ['A student application needs two decisions. How can the faculty and industry partner review it in the right order?','I represented the application as a Java object and separated verification through a shared interface. The dashboard validates decisions and displays their timestamps.','Students can follow the application from submission through faculty review to the partner’s decision.'],
 ['Students and administrators share one rental platform, but only administrators should change the catalog categories.','I connected the account interface to Laravel Sanctum, added category management and restricted the admin routes by role.','Administrators can manage categories from their dashboard while students use their own accounts to access the catalog.']
 ]:[
 ['Satu lamaran perlu dua keputusan. Bagaimana dosen dan mitra industri bisa meninjau pengajuan dalam urutan yang tepat?','Saya memodelkan lamaran sebagai objek Java dengan antarmuka verifikasi. Dashboard memvalidasi pilihan keputusan dan menampilkan waktu keputusan.','Mahasiswa dapat mengikuti proses dari pengajuan, peninjauan dosen, hingga keputusan mitra industri.'],
 ['Mahasiswa dan admin memakai platform yang sama, tetapi hanya admin yang boleh mengubah kategori barang.','Saya menghubungkan antarmuka akun dengan Laravel Sanctum, membuat pengelolaan kategori, dan membatasi rute admin berdasarkan peran.','Admin dapat mengelola kategori dari dashboard, sementara mahasiswa mengakses katalog dengan akun masing-masing.']]
 all('.pad').forEach((el,i)=>{
  const labels=en?['Challenge','Approach','Result']:['Tantangan','Pendekatan','Hasil']
  el.insertAdjacentHTML('beforeend','<details class="study"><summary>'+tr('Studi kasus','Case study')+'</summary>'+cases[i].map((v,k)=>'<p><b>'+labels[k]+'</b><br>'+v+'</p>').join('')+'</details>')
 })
 const stats=document.createElement('aside')
 stats.className='stats'
 stats.innerHTML='<a href="https://github.com/xinsoo12">GitHub · @xinsoo12 ↗</a><div></div><small aria-live="polite"></small>'
 $('#proyek').append(stats)
 function draw(d,live){
  const labels=en?['Public repos','Followers','Following']:['Repo publik','Pengikut','Mengikuti']
  stats.querySelector('div').innerHTML=[d.public_repos,d.followers,d.following].map((v,i)=>'<span><b>'+v+'</b>'+labels[i]+'</span>').join('')
  stats.querySelector('small').textContent=live?tr('Diperbarui dari GitHub','Updated from GitHub'):tr('Data tersimpan · ','Saved data · ')+snapshot.date
 }
 draw(snapshot,false)
 fetch('https://api.github.com/users/xinsoo12',{signal:AbortSignal.timeout(5500)}).then(r=>r.ok?r.json():null).then(d=>{if(d?.login==='xinsoo12')draw(d,true)}).catch(()=>{})
}
if($('#sertifikat')){
 const reader=dialogBox(tr('Sertifikat','Certificate'))
 all('.cert').forEach((a,i)=>{
  const title=i?'Internet of Things':'Python Programming'
  const desc=i?tr('ESP32, sensor, komunikasi serial, MQTT, dan dashboard Python.','ESP32, sensors, serial communication, MQTT and Python dashboards.'):tr('Struktur data, perulangan, fungsi, dan pengolahan file CSV.','Data structures, loops, functions and CSV file handling.')
  const date=i?tr('1 Desember 2026','1 December 2026'):tr('31 Oktober 2026','31 October 2026')
  const img=a.querySelector('img')
  const card=document.createElement('div')
  card.className='medal'
  a.replaceWith(card)
  card.innerHTML='<button class="flip" aria-pressed="false"><span class="face"><small>SAMSUNG INNOVATION CAMPUS · 08</small><b>0'+(i+1)+'</b><strong>'+title+'</strong><small>'+tr('Balik kartu','Flip card')+' ↻</small></span><span class="face reverse"><strong>'+(i?81:96)+'/100</strong><span>'+desc+'</span><small>'+date+' · '+(i?22:26)+tr(' jam',' hours')+'</small><small>↶ '+tr('Kembali','Back')+'</small></span></button><div class="medalActions"><button>'+tr('Perbesar','Enlarge')+' ⤢</button></div>'
  const flip=card.querySelector('.flip')
  flip.onclick=()=>flip.setAttribute('aria-pressed',flip.getAttribute('aria-pressed')!=='true')
  card.querySelector('.face b').insertAdjacentElement('afterend',img)
  card.querySelector('.medalActions button').onclick=()=>{
   reader.querySelector('.pageBody').innerHTML='<img alt="'+title+'" src="'+img.src+'">'
   reader.showModal()
  }
  a.className='pdfLink'
  a.textContent=tr('Buka PDF','Open PDF')+' ↗'
  card.lastElementChild.append(a)
 })
}
if($('#pengalaman')){
 const section=$('#pengalaman')
 const journey=document.createElement('div')
 journey.className='story'
 section.insertBefore(journey,$('.events'))
 const chapters=en?[
 ['2024','Starting at Telkom','I joined the Information Technology program at Telkom University and began exploring web development and networks.','lounge.png','tentang.html','Profile'],
 ['2025','Taking the mic','At MEGABIT 8.0 I hosted the games. Later, I joined the student association as a junior member.','azriel.png','pengalaman.html#timeline','Experience'],
 ['2026','Leading the team','I chaired MEGABIT 9.0, coordinated events for IT Connect and helped lead the event planning team at PROXIMITI.','hmit.webp','galeri.html','Gallery']
 ]:[
 ['2024','Awal di Telkom','Saya masuk program studi Teknologi Informasi di Universitas Telkom dan mulai mendalami pengembangan web serta jaringan.','lounge.png','tentang.html','Profil'],
 ['2025','Pertama memegang mikrofon','Di MEGABIT 8.0, saya memandu sesi permainan. Setelah itu saya bergabung dengan HMIT sebagai staf muda.','azriel.png','pengalaman.html#timeline','Pengalaman'],
 ['2026','Memimpin tim','Saya memimpin MEGABIT 9.0, mengoordinasikan divisi acara IT Connect, dan ikut memimpin tim perencana acara PROXIMITI.','hmit.webp','galeri.html','Galeri']]
 journey.innerHTML='<div class="years"><strong>'+tr('Perjalanan saya','The Journey')+'</strong></div><div class="chapterView"></div>'
 $('.events').id='timeline'
 for(const [year,title,copy,pic,link,label] of chapters){
  const btn=document.createElement('button')
  btn.textContent=year
  $('.years').append(btn)
  btn.onclick=()=>{
   for(const b of all('.years button'))b.setAttribute('aria-pressed',b===btn)
   $('.chapterView').innerHTML='<img src="assets/'+pic+'" width="380" height="222" decoding="async" alt=""><div><h3>'+title+'</h3><p>'+copy+'</p><a href="'+link+'">'+label+' ↗</a></div>'
   theme()
  }
 }
 $('.years button:last-child').click()
}
theme()

if(en){
 const words={Beranda:'Home',Tentang:'About',Skill:'Skills',Proyek:'Projects',Pengalaman:'Experience',Galeri:'Gallery',Sertifikat:'Certificates',Kontak:'Contact',Pendidikan:'Education','Minat & tujuan karier':'Interests & career goals','Lihat Proyek':'View projects','Unduh CV':'CV (ID)','Halo!':'Hi!','TEKNOLOGI INFORMASI · 2024':'INFORMATION TECHNOLOGY · 2024','Fakultas Informatika':'School of Computing','Telkom University · S1 Teknologi Informasi, Fakultas Informatika (2024–sekarang)':'Telkom University · BSc Information Technology, School of Computing (2024–present)','Putar':'Rotate','Kontribusi saya':'My contribution','Buka repositori ↗':'View repository ↗','Lihat di galeri ↗':'View gallery ↗','Semua':'All',Pemrograman:'Programming',Organisasi:'Organization',Desain:'Design',Aplikasi:'Applications','Manajemen Program & Acara':'Event management','Koordinasi Tim':'Team coordination','Perancangan Konsep & Ice-Breaking':'Concepts & icebreakers','Desain Visual Branding':'Visual branding','Lihat contoh ↗':'See example ↗','Baca CV ↗':'Read CV ↗'}
 document.title=document.title.replace(/[^ ]+$/,m=>words[m]||m)
 const section=$('main section').id
 const headings={tentang:['About','me'],skill:['My','skills'],proyek:['Selected','projects'],pengalaman:['Campus','experience'],galeri:['Photo','gallery'],sertifikat:['Achievement','vault'],kontak:['Let’s','talk!']}
 if(headings[section]){
  const [first,last]=headings[section]
  $('main h2').innerHTML=first+' <span>'+last+'</span>'
 }
 if($('#beranda')){
  $('.tag').textContent='Portfolio'
  $('.intro p').innerHTML='I study <b>Information Technology</b> at <b>Telkom University</b>. I enjoy building web apps, designing visuals and bringing campus events to life.'
 }
 if($('#tentang')){
  $('.bio>div>p').textContent='I’m Azriel, an Information Technology student at Telkom University since 2024. I’m curious about how systems, interfaces and programs go from an idea to something people can use. My interests span web development, networking, cybersecurity, visual design and student activities. This is where I document what I’ve built and learned.'
  $('.bio details p').textContent='I want to become a full-stack developer who builds intuitive interfaces and keeps the data behind them secure. I also want to bring what I learned leading campus events to a product development team.'
 }
 if($('#kontak'))$('#kontak p').textContent='Have a web project, a collaboration idea or a campus event in mind? Get in touch through any of these channels.'
 if($('#proyek')){
  all('.pad>p').forEach((p,i)=>p.textContent=i?'A peer rental platform for campus equipment, from IoT devices to multimedia gear.':'An internship portal connecting students, faculty and industry partners.')
  all('.pad details:first-of-type p').forEach((p,i)=>p.textContent=i?'I built sign-in, account management, item categories and the admin dashboard. I also restricted category management to administrators.':'I worked on the multi-stage application flow, from submission to faculty and industry decisions. I also updated the dashboard and decision validation.')
 }
 if($('#pengalaman')){
  const roles=['Events staff & MC','Junior member','Student affairs staff','Deputy event planning coordinator','Badminton division staff','Chair','Events staff','Events coordinator']
  const texts=['I prepared activities, explained the rules and hosted games for new students.','I supported programs run by the student affairs division of HMIT.','I helped design and evaluate orientation programs to help new students settle in.','I helped plan orientation, assign tasks and coordinate speakers and operations.','I prepared tournament rules, schedules and brackets, checked equipment and verified scores.','I led orientation planning, coordinated the committee with HMIT and the department, and handled issues on site.','I designed icebreakers, prepared equipment and led the games alongside the MC.','I planned the welcome sessions, briefed hosts and speakers and led the event review.']
  all('.events details').forEach((d,i)=>{
   d.querySelector('summary span').textContent=roles[i]
   d.querySelector('p').textContent=texts[i]
   const date=d.querySelector('small')
   date.textContent=date.textContent.replace('sekarang','present').replace('Mei','May').replace('Okt','Oct').replace('Des','Dec').replace('Agu','Aug')
  })
 }
 const convert=node=>{
  const raw=node.nodeValue,word=raw.trim().replace(/^← | →$/g,'')
  if(Object.hasOwn(words,word))node.nodeValue=raw.replace(word,words[word])
 }
 const translate=el=>{
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT)
  while(walker.nextNode())convert(walker.currentNode)
 }
 translate(document.body)
 if($('#skill')){
  const notes=['Interfaces for Apprentice.ly and SewaKit.','Account management and administrator access in SewaKit.','Data structures, loops, functions and CSV handling at Samsung Innovation Campus.','Multi-stage internship reviews in Apprentice.ly using Spring Boot.','Relational databases for Apprentice.ly and SewaKit.','Tables, relationships and database queries.','User authentication through the Laravel API in SewaKit.','Connecting Java to databases and running SQL queries.','Leading MEGABIT 9.0 from planning to delivery.','Coordinating IT Connect staff and speakers.','Hosting games and explaining rules at MEGABIT 8.0.','Creating games and planning props for Battle of Faculties.','Combining color, typography and composition into a consistent identity.']
  const keys=[...all('.branch button')].map(b=>b.textContent)
  function translateTree(){
   translate($('.skills'))
   translate($('.insight'))
   $('.insight p').textContent=notes[keys.indexOf($('.insight b').textContent)]
  }
  $('#skill').addEventListener('click',translateTree)
  translateTree()
 }
 const labels={'Menu navigasi':'Navigation menu','Foto sebelumnya':'Previous photo','Foto berikutnya':'Next photo','Galeri kegiatan':'Photo gallery','Dokumentasi sebelumnya':'Previous image','Dokumentasi berikutnya':'Next image','Foto kegiatan':'Event photo','Tutup foto':'Close photo','Foto sebelumnya di galeri':'Previous photo','Foto berikutnya di galeri':'Next photo','Tutup pratinjau':'Close preview'}
 for(const el of all('[aria-label]')){
  const label=el.getAttribute('aria-label')
  el.setAttribute('aria-label',labels[label]||label.replace('Perbesar tampilan','Enlarge').replace('Putar laptop','Rotate laptop'))
 }
}




