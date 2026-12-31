// A self-contained title sequence. Keep the normal site available without JS.
const opening=document.createElement('dialog')
opening.className='opening'
opening.setAttribute('aria-labelledby','openingName')
opening.innerHTML=`
 <canvas aria-hidden="true"></canvas>
 <div class="marquee"><div class="languages"></div><a class="fastCV" href="recruiter.html"></a><button class="skip"></button></div>
 <div class="titleScene">
  <div class="seal" aria-hidden="true">
   <svg viewBox="-160 -160 320 320">
    <defs><linearGradient id="foil" x1="0" y1="0" x2=".35" y2="1"><stop stop-color="#b57b2c"/><stop offset=".26" stop-color="#fff6bd"/><stop offset=".52" stop-color="#cb9138"/><stop offset=".7" stop-color="#ffeb9b"/><stop offset="1" stop-color="#bb8738"/></linearGradient></defs>
    <g fill="none" stroke="url(#foil)" stroke-width=".8">
      <circle r="126"/><circle r="119" stroke-dasharray="1 5.23" stroke-width="5"/>
      <circle r="107"/><circle r="103" opacity=".4"/>
      <path d="M0 -150 L135 0 0 150 -135 0Z" opacity=".6"/>
      <path d="M0 -129 L151 0 0 129 -151 0Z" opacity=".6"/>
    </g>
    <g class="orbit" fill="#ffe198"><circle cy="-126" r="4"/><circle cy="126" r="4"/><circle cx="-126" r="2"/><circle cx="126" r="2"/></g>
    <path fill="url(#foil)" fill-rule="evenodd" d="M-80 51H-71L-21 -68L26 43L35 51H-6L4 44L-8 14H-46L-58 44L-46 51ZM-42 5H-12L-27 -33Z M-3 -50H76L22 42H61L79 23L73 51H2L53 -41H1Z"/>
    <path fill="#fff1b5" d="M-151 -14L-148 -3L-136 0L-148 3L-151 14L-154 3L-160 0L-154 -3Z M151 -14L154 -3L160 0L154 3L151 14L148 3L136 0L148 -3Z M0 -159L5 -145L0 -134L-5 -145Z M0 159L-5 145L0 134L5 145Z"/>
   </svg>
  </div>
  <div class="edition"></div>
  <h1 id="openingName">Azriel Raihan<br>Eldova Hartoto</h1>
  <button class="enter" autofocus></button>
 </div>
 <div class="credits">TELKOM UNIVERSITY <span>✦</span> <b></b></div>`
document.body.append(opening)
const replay=document.createElement('button')
replay.className='replay'
replay.textContent=tr('↻  Putar ulang intro','↻  Replay intro')
$('#beranda').append(replay)
const entry=opening.querySelector('.enter')
const skip=opening.querySelector('.skip')
const languages=opening.querySelector('.languages')
let introEnglish=en
function setTitleLanguage(english){
 introEnglish=english
 opening.lang=english?'en':'id'
 languages.setAttribute('aria-label',english?'Language':'Bahasa')
 for(const btn of languages.children)btn.setAttribute('aria-pressed',btn.lang===opening.lang)
 const fast=opening.querySelector('.fastCV')
 fast.textContent=english?'Recruiter view ↗':'Untuk perekrut ↗'
 fast.href='recruiter.html?lang='+opening.lang
 skip.textContent=english?'Skip ↗':'Lewati ↗'
 entry.textContent=english?'Enter portfolio   →':'Masuk portofolio   →'
 opening.querySelector('.edition').textContent=english?'AZ CINEMA · STORY TREE':'AZ CINEMA · POHON CERITA'
 opening.querySelector('.credits b').textContent=english?'INFORMATION TECHNOLOGY':'TEKNOLOGI INFORMASI'
}
for(const code of ['id','en']){
 const button=document.createElement('button')
 button.lang=code
 button.textContent=code.toUpperCase()
 button.onclick=()=>setTitleLanguage(code==='en')
 languages.append(button)
}
const sky=opening.querySelector('canvas')
const pen=sky.getContext('2d')
let frame,closing=false
// Paint the sky once per resize. Only the light points need redrawing each frame.
function landscape(){
 cancelAnimationFrame(frame)
 if(!opening.open)return
 const w=opening.clientWidth,h=opening.clientHeight
 const ratio=Math.min(devicePixelRatio,1.6)
 sky.width=Math.round(w*ratio);sky.height=Math.round(h*ratio)
 const backdrop=document.createElement('canvas')
 backdrop.width=sky.width;backdrop.height=sky.height
 const c=backdrop.getContext('2d')
 c.scale(ratio,ratio)
 let seed=897
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const violet=root.classList.contains('night')
 const hue=violet?270:159
 const g=c.createLinearGradient(0,0,0,h)
 g.addColorStop(0,'#010808');g.addColorStop(.54,violet?'#211432':'#03211f')
 g.addColorStop(.8,violet?'#9354aa':'#157957');g.addColorStop(1,'#000')
 c.fillStyle=g;c.fillRect(0,0,w,h)
 for(let i=0;i<1050;i++){
  c.fillStyle='rgba(255,245,200,'+rand()*.7+')'
  c.fillRect(rand()*w,rand()*h,rand()*1.6,1)
 }
 c.globalCompositeOperation='lighter'
 for(let layer=0;layer<3;layer++){
  for(let x=-w*.1;x<w*1.1;x+=1.4){
   const u=x/w
   const y=h*(.49+.11*Math.sin(u*6+layer*.46)+.072*Math.sin(u*12+.8+layer*.47)+.027*Math.cos(u*17)+layer*.046)
   const length=h*(.32+.15*Math.sin(11*u)+.14*rand())
   const alpha=(.04+.12*rand())*(.25+Math.abs(u-.5)*1.7)
   const light=c.createLinearGradient(x,y,x,y-length)
   light.addColorStop(0,'transparent')
   light.addColorStop(.12,'hsla('+hue+',94%,57%,'+alpha+')')
   light.addColorStop(.45,'hsla('+(hue+12)+',80%,42%,'+alpha*.58+')')
   light.addColorStop(1,'transparent')
   c.strokeStyle=light;c.lineWidth=2
   c.beginPath();c.moveTo(x,y);c.lineTo(x+(u-.5)*length*.55,y-length);c.stroke()
  }
 }
 c.globalCompositeOperation='source-over'
 for(let i=0;i<6;i++){
  c.beginPath();c.moveTo(0,h)
  let noise=0
  for(let x=0;x<=w+2;x+=2){
   const u=x/w
   noise=.84*noise+(rand()-.5)*5
   const y=h*(.80+i*.046-.39*Math.abs(.5-u)+.048*Math.sin(u*10+i*4)+.02*Math.sin(u*34+i)+.007*Math.sin(u*75+i))+noise
   c.lineTo(x,y)
  }
  c.lineTo(w,h);c.closePath()
  c.fillStyle='hsl('+hue+',50%,'+(13-i*2)+'%)';c.fill()
 }
 const shade=c.createRadialGradient(w*.5,h*.47,0,w*.5,h*.47,Math.max(w,h)*.6)
 shade.addColorStop(0,'#0005');shade.addColorStop(.65,'#0001');shade.addColorStop(1,'#0009')
 c.fillStyle=shade;c.fillRect(0,0,w,h)
 const points=Array.from({length:95},()=>[rand()*w,rand()*h,rand()*1.5+.3])
 const start=performance.now()
 let last=-100
 function render(now){
  const t=(now-start)/1000
  if(now-last>32){
   pen.drawImage(backdrop,0,0)
   pen.save();pen.scale(ratio,ratio)
   pen.fillStyle='#ffdb89';pen.shadowColor='#ffd265';pen.shadowBlur=6
   for(const [x,y,r] of points){
    pen.globalAlpha=.55+.42*Math.sin(t+x)
    pen.beginPath();pen.arc(x+9*Math.sin(t*.45+y),((y-t*8*r)%h+h)%h,r,0,Math.PI*2);pen.fill()
   }
   for(let i=0;i<28;i++){
    const x=(i%2?w:0)+(i%2?-1:1)*w*(.03+(i*13%29)/110)
    const y=h*((i*83%101)/101)+Math.sin(t*.6+i)*14
    pen.lineWidth=.65;pen.globalAlpha=.18+.1*Math.cos(i+t)
    pen.strokeStyle=i%3?'#53ffd2':'#ffda88';pen.beginPath()
    pen.moveTo(x,y);pen.quadraticCurveTo((x+w*.5)/2,y+35*Math.sin(i),w*.5,h*.48)
    pen.stroke()
   }
   pen.restore();last=now
  }
  if(!reduced.matches&&!root.classList.contains('quiet'))frame=requestAnimationFrame(render)
 }
 render(start)
}
const trailer=document.createElement('div')
trailer.className='teaser'
trailer.innerHTML=`<video playsinline muted preload="none" poster="assets/film3.jpg" aria-label="MEGABIT 9.0"></video>
 <div class="transport">
  <button class="playIntro"></button>
  <input aria-label="Trailer" type="range" min="0" max="61" step=".01" value="0">
  <time>00:00</time><button class="sound"></button>
 </div>`
opening.append(trailer)
const movie=trailer.querySelector('video')
const sound=trailer.querySelector('.sound')
const pause=trailer.querySelector('.playIntro')
const scrub=trailer.querySelector('input')
const scene=opening.querySelector('.titleScene')
const score=new Audio()
score.preload='none'
score.src='assets/cinema-score.m4a'
const slate=document.createElement('section')
slate.className='nameSlate'
slate.innerHTML=`<div class="slateText"><h2 id="slateName">Azriel Raihan <br>Eldova Hartoto</h2>
 <p lang="en">“This is my glorious purpose.”</p></div>
 <div class="slateActions"><button class="watchMegabit">▶ &nbsp; Trailer &nbsp; · &nbsp; MEGABIT 9.0</button><button class="goPrologue"></button></div>`
opening.append(slate)
const watch=slate.querySelector('.watchMegabit')
const forward=slate.querySelector('.goPrologue')
// The first musical accent ends the title. The gallery clip always remains muted.
const lead=5.77
let active=false,rolling=false,position=0,updateId=0,serial=0
const stampTime=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(Math.floor(t%60)).padStart(2,'0')
function labels(){
 forward.textContent=introEnglish?'Continue →':'Lanjut →'
 sound.textContent=score.muted?(introEnglish?'Sound on':'Nyalakan suara'):(introEnglish?'Mute':'Matikan suara')
 pause.textContent=rolling?(introEnglish?'Ⅱ Pause':'Ⅱ Jeda'):(introEnglish?'▶ Play':'▶ Putar')
}
languages.addEventListener('click',labels)
function paintTrailer(){
 scrub.value=position
 trailer.querySelector('time').textContent=stampTime(position)
 slate.hidden=position>=lead
 const push=slate.querySelector('.slateText').getAnimations()[0]
 if(push){push.pause();push.currentTime=position*1000}
 const remaining=Number(scrub.max)-position
 score.volume=.76*Math.min(1,Math.max(0,remaining/1.8))
 movie.style.opacity=remaining<1?String(Math.max(0,remaining)):'1'
}
function halt(){
 serial++
 rolling=false
 cancelAnimationFrame(updateId)
 movie.pause();score.pause()
 labels()
}
function endMovie(){
 halt();active=false
 trailer.hidden=true;slate.hidden=true;scene.hidden=true;prologue.hidden=false
 opening.classList.remove('hasMovie')
 opening.removeAttribute('aria-label')
 opening.setAttribute('aria-labelledby','openingName')
 if(opening.open)cinemaWay.focus({preventScroll:true})
}
function runTrailer(){
 if(position>=Number(scrub.max)-.02){endMovie();return}
 const attempt=++serial
 rolling=true;labels()
 const intro=position<lead
 score.currentTime=position
 const fail=()=>{if(attempt===serial)halt()}
 const tick=()=>{
  if(!rolling||serial!==attempt)return
  if(position<lead){
   position=score.currentTime
   if(position>=lead){
    movie.currentTime=0
    movie.play().catch(fail)
   }
  }else{
   position=lead+movie.currentTime
   if(movie.ended||position>=Number(scrub.max)-.02){endMovie();return}
   if(!movie.seeking&&movie.readyState>=2&&Math.abs(score.currentTime-position)>.25)score.currentTime=position
  }
  paintTrailer()
  updateId=requestAnimationFrame(tick)
 }
 score.play().catch(fail)
 if(!intro)movie.play().catch(fail)
 updateId=requestAnimationFrame(tick)
}
movie.onloadedmetadata=()=>{if(Number.isFinite(movie.duration))scrub.max=lead+movie.duration}
movie.onwaiting=()=>{if(active&&position>=lead)score.pause()}
movie.onplaying=()=>{
 if(!active||!rolling){movie.pause();return}
 score.currentTime=lead+movie.currentTime
 if(score.paused)score.play().catch(halt)
}
movie.onended=()=>{if(active)endMovie()}
movie.onerror=score.onerror=()=>{
 if(!active)return
 endMovie()
 prologue.querySelector('.previewIntro').textContent=introEnglish?'Retry trailer ↻':'Coba lagi ↻'
}
pause.onclick=()=>rolling?halt():runTrailer()
sound.onclick=()=>{score.muted=!score.muted;labels()}
scrub.oninput=()=>{
 const resume=rolling
 halt()
 position=Number(scrub.value)
 if(position>=Number(scrub.max)-.01){endMovie();return}
 movie.currentTime=Math.max(0,position-lead)
 paintTrailer()
 if(resume)runTrailer()
}
function startMovie(){
 halt()
 active=true;position=0
 scene.hidden=true;prologue.hidden=true;trailer.hidden=false
 opening.classList.add('hasMovie')
 opening.setAttribute('aria-label','MEGABIT 9.0')
 opening.removeAttribute('aria-labelledby')
 movie.muted=true
 movie.preload='auto'
 if(!movie.hasAttribute('src')||movie.error)movie.src='assets/film3.mp4'
 else movie.load()
 if(score.error)score.load()
 movie.currentTime=0
 slate.hidden=false;paintTrailer()
 pause.focus({preventScroll:true})
 runTrailer()
}
watch.onclick=startMovie
forward.onclick=endMovie
document.addEventListener('visibilitychange',()=>{if(document.hidden&&active)halt()})
addEventListener('pagehide',halt)
const prologue=document.createElement('section')
prologue.className='prologue'
prologue.innerHTML=`<small>AZ CINEMA &nbsp; ✦ &nbsp; PROLOGUE</small>
<blockquote lang="en"><span>Burn it down, easy.</span> <span>Annihilating it, easy.</span>
<span>Razing things to the ground is easy.</span>
<span>Trying to fix what’s broken is hard.</span>
<strong>Hope is hard.</strong></blockquote>
<cite>LOKI &nbsp; / &nbsp; HEART OF THE TVA</cite>
<div class="destinies"><button>▶ &nbsp; Cinema</button><button>✧ &nbsp; Explore</button><button>▤ &nbsp; Professional</button></div>
<button class="previewIntro">Trailer &nbsp; ▷</button>`
opening.append(prologue)
const [cinemaWay,worldWay,cvWay]=prologue.querySelectorAll('.destinies button')
function chooseWay(page,hash){
 const target=new URL(page,location.href)
 target.search=url.search;target.searchParams.set('lang',opening.lang)
 target.hash=hash
 try{sessionStorage.setItem('az-opening-purpose-1','seen')}catch{}
 if(page==='index.html'&&opening.lang===root.lang&&document.querySelector('.studioPlay')){
  leave(true)
  if(hash==='world')document.querySelector('#world').scrollIntoView()
  else document.querySelector('.studioPlay').click()
 }else location.assign(target.href)
}
cinemaWay.onclick=()=>chooseWay('index.html','screening')
worldWay.onclick=()=>chooseWay('index.html','world')
cvWay.onclick=()=>chooseWay('recruiter.html','')
prologue.querySelector('.previewIntro').onclick=()=>{prologue.hidden=true;startMovie()}
function showOpening(){
 if(opening.open)return
 closing=false
 opening.classList.remove('leaving')
 setTitleLanguage(en)
 trailer.hidden=true;scene.hidden=true;prologue.hidden=true;slate.hidden=false
 opening.removeAttribute('aria-label')
 opening.setAttribute('aria-labelledby','slateName')
 labels()
 opening.classList.remove('hasMovie')
 opening.showModal()
 watch.focus({preventScroll:true})
 landscape()
}
function leave(immediate){
 if(closing)return
 closing=true
 halt();active=false
 opened=true
 try{sessionStorage.setItem('az-opening-purpose-1','seen')}catch{}
 const finish=()=>{
  cancelAnimationFrame(frame)
  if(location.hash==='#intro')history.replaceState(null,'',location.pathname+location.search)
  if(introEnglish!==en){
   const target=new URL(location.href)
   target.searchParams.set('lang',opening.lang)
   location.replace(target)
   return
  }
  opening.close()
  sky.width=1
  scrollTo({top:0,behavior:'instant'})
 }
 if(immediate||reduced.matches)return finish()
 opening.classList.add('leaving')
 setTimeout(finish,640)
}
entry.onclick=()=>leave(false)
skip.onclick=()=>leave(true)
opening.oncancel=e=>{e.preventDefault();leave(true)}
opening.onkeydown=e=>{
 if(e.key==='Enter'&&!e.target.matches('button,input,a'))leave(false)
 if(e.code==='Space'&&!trailer.hidden&&!e.target.matches('button,input')){e.preventDefault();pause.click()}
}
addEventListener('resize',landscape)
reduced.addEventListener('change',landscape)
replay.onclick=showOpening
let opened=false
try{opened=sessionStorage.getItem('az-opening-purpose-1')==='seen'}catch{}
if(location.hash==='#intro'||(!opened&&(!location.hash||location.hash==='#beranda')))showOpening()
addEventListener('hashchange',()=>{if(location.hash==='#intro')showOpening()})



const portrait=$('#photo')
const lens=document.createElement('button')
lens.className='portraitLens'
portrait.replaceWith(lens)
lens.append(portrait)
lens.insertAdjacentHTML('beforeend','<img src="assets/loki.png" alt="" class="ink" draggable="false"><span></span>')
portrait.draggable=false
let fixed=false,origin=null,drag=false
function setPortrait(on){
 fixed=on
 lens.classList.toggle('pinned',on)
 lens.setAttribute('aria-pressed',on)
 lens.setAttribute('aria-label',on?tr('Lihat foto asli','Show original photo'):tr('Lihat versi komik Loki','Show Loki comic portrait'))
 lens.querySelector('span').textContent=on?tr('✦ Foto asli','✦ Original'):tr('✦ Versi Loki','✦ Loki mode')
}
function point(e){
 if(lens.disabled||fixed)return
 lens.style.setProperty('--px',e.offsetX+'px')
 lens.style.setProperty('--py',e.offsetY+'px')
 lens.classList.add('looking')
}
lens.onpointerdown=e=>{
 if(lens.disabled)return
 origin=[e.clientX,e.clientY]
 drag=false
 lens.setPointerCapture(e.pointerId)
}
lens.onpointermove=e=>{
 if(origin&&Math.hypot(e.clientX-origin[0],e.clientY-origin[1])>6)drag=true
 if(!origin||drag)point(e)
}
lens.onpointerleave=()=>lens.classList.remove('looking')
lens.onpointerup=lens.onpointercancel=()=>{
 origin=null
 lens.classList.remove('looking')
}
lens.onclick=e=>{
 if(!drag||!e.detail)setPortrait(!fixed)
 drag=false
}
function resetLens(){
 lens.disabled=!portrait.getAttribute('src').endsWith('azriel.png')
 lens.classList.remove('looking')
 setPortrait(false)
}
new MutationObserver(resetLens).observe(portrait,{attributes:true,attributeFilter:['src']})
resetLens()

