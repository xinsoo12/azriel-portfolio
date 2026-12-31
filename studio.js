// A time branch selects a chapter. The universe controls its colour, independently.
;(()=>{
 const chapters=[
  ['2024',tr('Awal di Telkom','Starting at Telkom'),'lounge.png','tentang.html',tr('Saya masuk Teknologi Informasi di Telkom University. Dari sini saya mulai mendalami web dan jaringan.','I joined Information Technology at Telkom University and began exploring the web and networking.')],
  ['2025',tr('Di depan mikrofon','On the mic'),'stage.jpg','pengalaman.html#timeline',tr('Di MEGABIT 8.0, saya memandu permainan untuk mahasiswa baru. Setelah itu saya bergabung dengan HMIT sebagai staf muda.','I hosted games at MEGABIT 8.0 for new students and later joined HMIT as a junior member.')],
  ['2026',tr('Memimpin acara','Leading events'),'hmit.webp','pengalaman.html#timeline',tr('Saya memimpin MEGABIT 9.0, mengoordinasikan acara IT Connect dan ikut merancang rangkaian PROXIMITI.','I chaired MEGABIT 9.0, coordinated events at IT Connect and helped plan PROXIMITI.')],
  ['2026',tr('Belajar dari praktik','Learning by doing'),'iot.png','sertifikat.html',tr('Dua tahap Samsung Innovation Campus membawa saya dari pengolahan data dengan Python ke sensor dan komunikasi MQTT.','Two stages at Samsung Innovation Campus took me from Python data processing to sensors and MQTT.')],
  [tr('Proyek','Projects'),'Apprentice.ly','apprentice.png','proyek.html',tr('Saya mengerjakan alur lamaran magang agar mahasiswa dapat mengikuti keputusan dosen dan mitra industri.','I worked on an internship application flow that lets students track decisions by faculty and industry partners.')],
  [tr('Proyek','Projects'),'SewaKit','sewakit.png','proyek.html',tr('Saya mengerjakan login, pengelolaan akun, dan dashboard admin untuk platform sewa perlengkapan kuliah.','I built sign-in, account management and the admin dashboard for a campus equipment rental platform.')],
  [tr('Epilog','Epilogue'),tr('Di balik layar','Behind the scenes'),'crowd.jpg','galeri.html#videos',tr('Lihat dokumentasi kegiatan kampus, termasuk PROXIMITY dan MEGABIT 9.0.','Watch footage from campus events, including PROXIMITY and MEGABIT 9.0.')]
 ]
 const create=(tag,cls,markup)=>{
  const n=document.createElement(tag);n.className=cls;n.innerHTML=markup;return n
 }
 const count=chapters.length
 const branches=[0,1,2,4]
 const names=['Emerald','Amethyst','Asgard']
 const switcher=()=>'<div class="universeSwitch" role="group" aria-label="Multiverse">'+names.map(n=>'<button>'+n+'</button>').join('')+'</div>'
 const title=tr('Pohon cerita','Story tree')
 const playLabel=tr('Putar portofolio','Play portfolio')
 const rail=create('div','studioBar',`<div class="wrap"><a href="index.html#stories">✧ <b>AZ CINEMA</b> <span> / ${title}</span></a><button class="studioPlay">▶ ${playLabel}</button></div>`)
 $('main').prepend(rail)
 const home=!!$('#beranda')
 const tree=create('section','storyTree wrap',`<div class="storyTop"><div><small>AZ CINEMA &nbsp; / &nbsp; MULTIVERSE</small><h2>${tr('Pohon <span>cerita</span>','Story <span>tree</span>')}</h2></div>${switcher()}</div>
 <p>${tr('Pilih cabang untuk menonton kisahnya, atau putar semua bab dari awal.','Select a branch to watch its story, or play every chapter from the beginning.')}</p>
 <div class="threads">
  <svg viewBox="0 0 1000 420" preserveAspectRatio="none" aria-hidden="true"></svg>
  <button class="keeper" aria-label="${playLabel}"><b>AZ</b><small>▶ 01–07</small></button>
 </div>
 <div class="treeFoot"><a href="index.html#world">✦ Explore Mode ↗</a><a href="galeri.html#videos">${tr('Ruang film','Screening room')} ↗</a></div>`)
 tree.id='stories'
 if(home)$('#world').before(tree)
 else $('main').append(tree)
 const field=tree.querySelector('.threads'),drawing=field.querySelector('svg')
 // Braided lines fan out from the central seal. Endpoints line up with accessible buttons.
 const ends=[[18,22],[82,22],[18,78],[82,78]]
 let lines=''
 branches.forEach((index,i)=>{
  const [x,y]=ends[i],side=x<50?-1:1,up=y<50?-1:1
  const b=create('button','branchTicket','<small>'+tr('BAB','CHAPTER')+' '+['01','02','03–04','05–07'][i]+'</small><b>'+chapters[index][0]+'</b><span>'+[chapters[0][1],chapters[1][1],tr('Acara & prestasi','Events & awards'),tr('Aplikasi & epilog','Apps & epilogue')][i]+'</span>')
  b.style.left=x+'%';b.style.top=y+'%';field.append(b)
  b.onclick=()=>openStory(index)
  for(let j=-7;j<=7;j++){
   const d='M500 210 C'+(500+side*(155+j*9))+' '+(210+j*6)+' '+(x*10-side*j*11)+' '+(y*4.2+j*19)+' '+(x*10)+' '+y*4.2
   lines+='<path d="'+d+'" opacity="'+(1-Math.abs(j)*.12)+'" stroke-width="'+(j?1:2.5)+'"/>'
   if(j%3===0)lines+='<path class="spark" d="'+d+'" style="animation-delay:'+j*.37+'s"/>'
   lines+='<path opacity=".28" d="M'+x*10+' '+y*4.2+' Q'+(x*10+side*95)+' '+(y*4.2+j*14)+' '+(500+side*530)+' '+(210+up*115+j*25)+'"/>'
  }
 })
 drawing.innerHTML=lines
 const theater=create('dialog','storyCinema',`
 <div class="showBar"><b>✧ AZ CINEMA</b>${switcher()}<button class="exitShow" aria-label="${tr('Tutup','Close')}">×</button></div>
 <div class="storyScreen"><img alt=""><div class="subtitles"><small></small><h2></h2><p></p><a></a></div></div>
 <div class="reelChapters"></div>
 <div class="showControls"><button class="prevShot" aria-label="${tr('Sebelumnya','Previous')}">←</button><button class="runShot"></button><button class="nextShot" aria-label="${tr('Berikutnya','Next')}">→</button><a href="index.html#stories">${title} ↗</a></div>`)
 theater.setAttribute('aria-label',playLabel)
 document.body.append(theater)
 const q=s=>theater.querySelector(s)
 let current=0,running=false,elapsed=0,timer,last
 const duration=9500
 const buttons=chapters.map((chapter,i)=>{
  const b=create('button','shotMark','<i></i>')
  b.title=(i+1)+' · '+chapter[1];b.setAttribute('aria-label',b.title)
  b.onclick=()=>show(i);q('.reelChapters').append(b);return b
 })
 function universe(){
  const active=alternate?1:golden?2:0
  all('.universeSwitch').forEach(group=>Array.from(group.children).forEach((b,i)=>{
   b.setAttribute('aria-pressed',i===active)
   b.onclick=()=>all('.swatches .swatch')[i].click()
  }))
 }
 universe()
 new MutationObserver(universe).observe(root,{attributes:true,attributeFilter:['class']})
 function stamp(i){
  root.dataset.light=['dawn','day','sunset','sunset','stars','stars','stars'][i]
  tree.querySelectorAll('.branchTicket').forEach((b,k)=>b.setAttribute('aria-current',i>=branches[k]&&i<(branches[k+1]??count)?'step':'false'))
 }
 function show(i){
  current=(i+count)%count;elapsed=0;last=performance.now()
  const [year,label,image,link,copy]=chapters[current]
  stamp(current)
  const pic=q('.storyScreen img')
  pic.src='assets/'+image
  pic.classList.toggle('fitShot',[3,4,5].includes(current))
  q('.subtitles small').textContent='0'+(current+1)+' / 07  ·  '+year
  q('.subtitles h2').textContent=label
  q('.subtitles p').textContent=copy
  const a=q('.subtitles a')
  const target=new URL(link,location.href);target.search=url.search
  if(current===1||current===2)target.hash='year'+year
  a.href=target.href;a.textContent=tr('Buka halaman','Open page')+' ↗'
  buttons.forEach((b,j)=>{b.setAttribute('aria-pressed',j===current);b.style.setProperty('--played',j<current?'100%':'0%')})
  if(!reduced.matches&&!root.classList.contains('quiet'))pic.animate([{opacity:.35},{opacity:1}],{duration:420})
  labelPlay()
 }
 function labelPlay(){
  q('.runShot').textContent=running?tr('Ⅱ Jeda','Ⅱ Pause'):elapsed>=duration?tr('↻ Ulangi','↻ Replay'):tr('▶ Putar','▶ Play')
 }
 function tick(){
  const now=performance.now()
  if(!document.hidden)elapsed+=Math.min(300,now-last)
  last=now
  buttons[current].style.setProperty('--played',Math.min(100,elapsed/duration*100)+'%')
  if(elapsed>=duration){
   if(current===count-1){run(false);theater.close();document.dispatchEvent(new Event('az-finale'))}
   else show(current+1)
  }
 }
 function run(on){
  clearInterval(timer);running=on
  if(on){if(elapsed>=duration)show(0);last=performance.now();timer=setInterval(tick,80)}
  labelPlay()
 }
 function openStory(index){
  if($('dialog[open]'))return
  document.querySelector('.videoArea video')?.pause()
  show(index);theater.showModal();run(!reduced.matches&&!root.classList.contains('quiet'))
 }
 q('.exitShow').onclick=()=>theater.close()
 q('.runShot').onclick=()=>run(!running)
 q('.prevShot').onclick=()=>show(current-1)
 q('.nextShot').onclick=()=>{
  if(current===count-1){run(false);theater.close();document.dispatchEvent(new Event('az-finale'))}
  else show(current+1)
 }
 theater.onclose=()=>run(false)
 theater.onkeydown=e=>{
  if(e.key==='ArrowRight')show(current+1)
  if(e.key==='ArrowLeft')show(current-1)
 }
 theater.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>theater.close()))
 rail.querySelector('button').onclick=field.querySelector('.keeper').onclick=()=>openStory(0)
 if(home&&location.hash==='#stories')requestAnimationFrame(()=>tree.scrollIntoView())
 const goYear=()=>{
  const year=['#year2024','#year2025','#year2026'].indexOf(location.hash)
  if(year<0||!$('#pengalaman'))return
  all('.story .years button')[year]?.click()
  all('.yearRail button')[year]?.click()
 }
 addEventListener('hashchange',goYear)
 const yearButtons=all('.story .years button')
 yearButtons.forEach((b,i)=>b.addEventListener('click',()=>stamp(i)))
 const yearIndex=Array.from(yearButtons).findIndex(b=>b.getAttribute('aria-pressed')==='true')
 stamp(Math.max(0,yearIndex))
 if(location.hash.startsWith("#year"))requestAnimationFrame(goYear)
 theme()
})()
