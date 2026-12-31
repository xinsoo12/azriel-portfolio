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
 ticket.innerHTML='<i aria-hidden="true">▶</i>'+tr('Putar film foto','Play photo reel')+' <small>01:08</small>'
 $('.tag').after(ticket)
 theme()
}
if($('#galeri')){
 const screen=$('#galeri dialog'),image=screen.querySelector('img')
 const total=all('.thumbs button').length
 const launch=document.createElement('button')
 launch.className='launch'
 launch.innerHTML='<i aria-hidden="true">▶</i>'+tr('Mode sinema','Cinema mode')+' <small>01:08</small>'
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
 titlebar.innerHTML='<b>AZ</b><span>'+tr('Di balik acara','Behind the scenes')+'</span><small>01:08</small>'
 screen.prepend(titlebar)
 const controls=document.createElement('div')
 controls.className='filmControls'
 controls.innerHTML='<button class="play"></button><time>00:00</time><input type="range" min="1" value="1" max="'+total+'" aria-label="'+tr('Pilih foto','Choose photo')+'"><button class="expand">⛶</button>'
 screen.append(controls)
 const play=controls.querySelector('.play'),expand=controls.querySelector('.expand'),seek=controls.querySelector('input')
 const time=controls.querySelector('time')
 const duration=4000
 let playing=false,index=0,elapsed=0,started=0,timer=0
 const pad=n=>String(n).padStart(2,'0')
 function clock(){
  const seconds=Math.floor((index*duration+elapsed)/1000)
  time.textContent=pad(Math.floor(seconds/60))+':'+pad(seconds%60)
  seek.style.setProperty('--progress',100*(index+elapsed/duration)/total+'%')
 }
 function select(n){document.dispatchEvent(new CustomEvent('selectPhoto',{detail:n}))}
 function tick(){
  if(!playing)return
  elapsed=performance.now()-started
  if(elapsed>=duration){
   if(index===total-1){elapsed=duration;clock();setPlaying(false);return}
   select(index+1)
  }
  clock()
  timer=setTimeout(tick,80)
 }
 function setPlaying(on){
  clearTimeout(timer)
  playing=on
  if(playing&&elapsed>=duration)select(0)
  play.textContent=playing?tr('Ⅱ  Jeda','Ⅱ  Pause'):tr('▶  Putar','▶  Play')
  screen.classList.toggle('rolling',on)
  if(on){started=performance.now()-elapsed;tick()}
 }
 screen.addEventListener('framechange',e=>{
  index=e.detail
  elapsed=0
  started=performance.now()
  seek.value=index+1
  seek.setAttribute('aria-valuetext',(index+1)+tr(' dari ',' of ')+total)
  stage.style.setProperty('--still','url("'+image.getAttribute('src')+'")')
  if(!reduced.matches)image.animate([{opacity:0},{opacity:1}],{duration:420})
  clock()
 })
 launch.onclick=()=>{
  if(!screen.open)screen.showModal()
  select(0)
  setPlaying(true)
 }
 play.onclick=()=>setPlaying(!playing)
 seek.oninput=()=>select(Number(seek.value)-1)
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
  if(ownsFullscreen&&document.fullscreenElement)document.exitFullscreen().catch(()=>{})
  ownsFullscreen=false
  if(location.hash==='#cinema')history.replaceState(null,'',location.pathname+location.search)
 })
 document.addEventListener('visibilitychange',()=>{if(document.hidden)setPlaying(false)})
 setPlaying(false)
 if(location.hash==='#cinema')launch.click()
}
restoreView()
