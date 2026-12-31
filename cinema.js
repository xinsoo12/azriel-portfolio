// Localize the remaining static labels and dynamically generated controls.
if(en){
 const meta=$('meta[name=description]')
 if(meta)meta.content='Web projects, campus activities and certificates by Azriel, an Information Technology student at Telkom University.'
 for(const img of all('img[alt]')){
  img.alt=img.alt.replace('Azriel tersenyum dengan tangan bersilang','Azriel smiling with his arms crossed')
   .replace('Azriel memakai jas cokelat di sofa biru','Azriel in a brown jacket on a blue sofa')
   .replace(/^Dokumentasi /,'Photo · ').replace(/^Beranda /,'Home page · ')
 }
 $('.album')?.setAttribute('aria-roledescription','carousel')
 $('.white[download]')?.setAttribute('aria-label','Download CV in Indonesian')
}else{
 document.title=document.title.replace(/— Skill$/,'— Keahlian')
 for(const link of all('nav a,.pager a'))link.textContent=link.textContent.replace('Skill','Keahlian')
 if($('#skill')){
  $('main h2').innerHTML='Keahlian <span>Saya</span>'
  const names={'Public Speaking / MC':'Berbicara di Depan Umum / MC','Perancangan Konsep & Ice-Breaking':'Konsep Acara & Permainan','Desain Visual Branding':'Desain Identitas Visual'}
  const localizeSkills=()=>{
   for(const el of all('.branch button,.insight b'))if(names[el.textContent])el.textContent=names[el.textContent]
  }
  $('#skill').addEventListener('click',localizeSkills)
  localizeSkills()
 }
 if($('.events')){
  const roles=all('.events summary span')
  roles[3].textContent='Wakil Koordinator Tim Perencana Acara'
  all('.events details p')[6].textContent='Sebagai koordinator permainan, saya merancang aturan, menyiapkan properti, dan memandu permainan bersama pembawa acara.'
 }
}
if($('#beranda')){
 const ticket=document.createElement('a')
 ticket.className='reelLink'
 ticket.href='galeri.html#cinema'
 ticket.innerHTML='<i aria-hidden="true">▶</i>'+tr('Putar film foto','Play photo reel')+' <small>02:49</small>'
 $('.tag').after(ticket)
 theme()
}
if($('#galeri')){
 const screen=$('#galeri dialog'),image=screen.querySelector('img')
 const total=all('.thumbs button').length
 const launch=document.createElement('button')
 launch.className='launch'
 launch.innerHTML='<i aria-hidden="true">▶</i>'+tr('Mode sinema','Cinema mode')+' <small>02:49</small>'
 const title=$('#galeri h2')
 const heading=document.createElement('div')
 heading.className='filmHeading'
 title.replaceWith(heading)
 heading.append(title,launch)
 screen.classList.add('cinema')
 const stage=document.createElement('div')
 stage.className='stage'
 image.replaceWith(stage)
 stage.append(image)
 const titlebar=document.createElement('div')
 titlebar.className='filmTitle'
 titlebar.innerHTML='<b>AZ</b><span>'+tr('Di balik acara','Behind the scenes')+'</span><small>02:49</small>'
 screen.prepend(titlebar)
 const controls=document.createElement('div')
 controls.className='filmControls'
 controls.innerHTML='<button class="play"></button><time>00:00</time><input type="range" min="1" value="1" max="'+total+'" aria-label="'+tr('Pilih foto','Choose photo')+'"><button class="expand">⛶</button>'
 screen.append(controls)
 const play=controls.querySelector('.play'),expand=controls.querySelector('.expand'),seek=controls.querySelector('input')
 const time=controls.querySelector('time')
 const cuts=[0,5.77,11.43,17.54,23.35,28.9,35,40.73,46.37,52.49,58.17,63.86,69.97,75.81,81.32,87.19,93.01,98.81,104.92,110.47,116.27,122.12,128.02,133.76,139.58,145.48,151.27,157.07,162.89,168.71]
 const length=cuts.at(-1)
 const track=new Audio()
 track.preload='none'
 track.src='assets/cinema-score.m4a'
 track.volume=.65
 const music=document.createElement('button')
 music.className='musicKey'
 const volume=document.createElement('input')
 volume.type='range';volume.min=0;volume.max=100;volume.value=65;volume.className='gain'
 volume.setAttribute('aria-label',tr('Volume musik','Music volume'))
 expand.before(music,volume)
 const segments=[[0,tr('Bersama tim','The team')],[8,'PROXIMITY'],[16,'MEGABIT 9.0'],[23,'Battle of Faculties']]
 const card=document.createElement('div')
 card.className='filmCaption'
 card.innerHTML='<small></small><strong></strong>'
 stage.append(card)
 const chapters=document.createElement('div')
 chapters.className='sceneTabs'
 const filmstrip=document.createElement('div')
 filmstrip.className='shotStrip'
 const picker=document.createElement('button')
 picker.className='browseShots'
 picker.textContent=tr('Adegan','Scenes')
 titlebar.append(picker)
 stage.after(chapters,filmstrip)
 const stills=[...all('.thumbs img')]
 function browse(open){
  picker.setAttribute('aria-expanded',open)
  filmstrip.hidden=!open
  chapters.hidden=open
  if(open)centerStrip()
 }
 function centerStrip(){
  const b=filmstrip.children[index]
  if(b&&!filmstrip.hidden)filmstrip.scrollLeft=b.offsetLeft-(filmstrip.clientWidth-b.offsetWidth)/2
 }
 picker.onclick=()=>browse(filmstrip.hidden)
 stills.forEach((img,i)=>{
  const btn=document.createElement('button')
  btn.append(img.cloneNode())
  btn.onclick=()=>{select(i);browse(false);picker.focus()}
  filmstrip.append(btn)
 })
 segments.forEach(([start,title],i)=>{
  const btn=document.createElement('button')
  btn.textContent='0'+(i+1)+' · '+title
  btn.onclick=()=>select(start)
  chapters.append(btn)
 })
 let playing=false,index=0,position=0,elapsedStart=0,raf=0,blocked=false,serial=0,internal=false
 const lowMotion=()=>reduced.matches||root.classList.contains('quiet')
 const pad=n=>String(n).padStart(2,'0')
 function clock(){
  const seconds=Math.floor(position)
  time.textContent=pad(Math.floor(seconds/60))+':'+pad(seconds%60)
  seek.style.setProperty('--progress',100*position/length+'%')
  seek.value=position
 }
 seek.min=0;seek.max=length;seek.step=.1
 seek.setAttribute('aria-label',tr('Posisi film','Film position'))
 function select(n){document.dispatchEvent(new CustomEvent('selectPhoto',{detail:n}))}
 function jump(t){
  position=t;elapsedStart=performance.now()-t*1000
  if(track.readyState)track.currentTime=t
  if(t<length&&screen.classList.contains('finalShot')){screen.classList.remove('finalShot');card.hidden=true}
  seek.value=t
  clock()
 }
 function soundLabel(){
  const off=track.muted||blocked
  music.textContent=off?'♪ ×':'♫'
  music.setAttribute('aria-pressed',!off)
  music.title=off?tr('Aktifkan musik','Enable music'):tr('Matikan musik','Mute music')
  music.setAttribute('aria-label',music.title)
  volume.style.setProperty('--progress',volume.value+'%')
 }
 function startMusic(){
  const attempt=++serial
  blocked=false;soundLabel()
  track.currentTime=position
  track.play().catch(()=>{
   if(attempt!==serial||!playing)return
   blocked=true;elapsedStart=performance.now()-position*1000;soundLabel()
   if(!track.muted)music.textContent=tr('♪ Aktifkan','♪ Enable')
  })
 }
 music.onclick=()=>{
  if(blocked){track.muted=false;if(playing)startMusic();else setPlaying(true)}
  else track.muted=!track.muted
  if(!track.muted&&track.volume===0){volume.value=65;track.volume=.65}
  soundLabel()
 }
 volume.oninput=()=>{track.volume=Number(volume.value)/100;track.muted=track.volume===0;soundLabel()}
 function frameAt(t){
  const n=Math.max(0,Math.min(total-1,cuts.findLastIndex(c=>c<=t)))
  if(index!==n){internal=true;select(n);internal=false}
 }
 const countdown=document.createElement('div')
 countdown.className='countIn';countdown.hidden=true
 const sub=document.createElement('div')
 sub.className='photoLine';sub.hidden=true
 stage.append(countdown,sub)
 function finish(){
  position=length;clock();setPlaying(false)
  screen.classList.add('finalShot')
  card.hidden=false
  card.getAnimations().forEach(a=>a.cancel())
  card.firstChild.textContent='AZ CINEMA  /  2026'
  card.lastChild.textContent=tr('Terima kasih sudah menonton','Thank you for watching')
  if(screen.open){screen.close();document.dispatchEvent(new Event('az-finale'))}
 }
 function tick(){
  if(!playing)return
  position=blocked?(performance.now()-elapsedStart)/1000:track.currentTime
  if(position>=length||track.ended){finish();return}
  countdown.hidden=position>=3||lowMotion()
  if(!countdown.hidden)countdown.textContent=Math.max(1,3-Math.floor(position))
  frameAt(position);clock()
  raf=requestAnimationFrame(tick)
 }
 function setPlaying(on){
  cancelAnimationFrame(raf)
  playing=on
  if(!on)countdown.hidden=true
  if(on&&position>=length){select(0);jump(0)}
  play.textContent=on?tr('Ⅱ Jeda','Ⅱ Pause'):tr('▶ Putar','▶ Play')
  screen.classList.toggle('rolling',on)
  if(on){startMusic();raf=requestAnimationFrame(tick)}
  else{serial++;track.pause()}
 }
 screen.addEventListener('framechange',e=>{
  index=e.detail
  screen.classList.remove('finalShot')
  if(!internal)jump(cuts[index])
  const chapter=segments.findLastIndex(([start])=>start<=index)
  Array.from(chapters.children).forEach((b,i)=>b.setAttribute('aria-pressed',chapter===i))
  Array.from(filmstrip.children).forEach((b,i)=>b.setAttribute('aria-pressed',index===i))
  centerStrip()
  const [first,name]=segments[chapter]
  if(screen.open&&chapters.scrollWidth>chapters.clientWidth){
   const tab=chapters.children[chapter]
   chapters.scrollLeft+=tab.getBoundingClientRect().left-chapters.getBoundingClientRect().left-12
  }
  card.firstChild.textContent='AZ CINEMA   ✦   '+tr('BAB ','CHAPTER ')+pad(chapter+1)
  card.lastChild.textContent=index===0?tr('Di balik acara','Behind the scenes'):name
  card.hidden=first!==index
  sub.hidden=first===index
  sub.textContent=image.alt
  if(!card.hidden&&!lowMotion()){
   card.getAnimations().forEach(a=>a.cancel())
   card.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,offset:.15},{opacity:1,offset:.74},{opacity:0}],{duration:index===0?2350:3400,delay:index===0?3000:0,fill:'both'})
  }
  seek.setAttribute('aria-valuetext',pad(index+1)+tr(' dari ',' of ')+total+' · '+image.alt)
  stage.style.setProperty('--still','url("'+image.getAttribute('src')+'")')
  image.getAnimations().forEach(a=>a.cancel())
  if(!lowMotion()){
   image.animate([{opacity:.12},{opacity:1}],{duration:540})
   if(playing)image.animate([{transform:'scale(1.035)'},{transform:'scale(1)'}],{duration:(cuts[index+1]-cuts[index])*1000})
  }
  if(stills[index+1])stills[index+1].loading='eager'
 })
 browse(false);soundLabel()
 launch.onclick=()=>{
  if(!screen.open)screen.showModal()
  browse(false);select(0)
  setPlaying(true)
 }
 play.onclick=()=>setPlaying(!playing)
 seek.oninput=()=>{const t=Number(seek.value);jump(t);frameAt(t)}
 expand.hidden=!document.fullscreenEnabled
 function fullLabel(){
  const label=document.fullscreenElement?tr('Keluar layar penuh','Exit fullscreen'):tr('Layar penuh','Fullscreen')
  expand.title=label
  expand.setAttribute('aria-label',label)
 }
 fullLabel()
 document.addEventListener('fullscreenchange',fullLabel)
 // Fullscreen the document because browsers do not allow a modal dialog as the fullscreen element.
 let ownsFullscreen=false
 expand.onclick=async()=>{
  try{
   if(document.fullscreenElement){await document.exitFullscreen();ownsFullscreen=false}
   else{await document.documentElement.requestFullscreen();ownsFullscreen=true}
  }catch{expand.hidden=true}
 }
 screen.addEventListener('keydown',e=>{
  if(e.code==='Space'&&!e.target.closest('button,input')){e.preventDefault();setPlaying(!playing)}
 })
 screen.addEventListener('close',()=>{
  setPlaying(false)
  browse(false)
  if(ownsFullscreen&&document.fullscreenElement)document.exitFullscreen().catch(()=>{})
  ownsFullscreen=false
  if(location.hash==='#cinema')history.replaceState(null,'',location.pathname+location.search)
 })
 document.addEventListener('visibilitychange',()=>{if(document.hidden)setPlaying(false)})
 setPlaying(false)
 if(location.hash==='#cinema')launch.click()
}
restoreView()
