// The clip sources are assigned only after the visitor requests playback.
const films=[
 {id:'film1',duration:'03:54',name:tr('Film dokumentasi','Aftermovie')},
 {id:'film2',duration:'05:22',name:tr('Cerita kampus','Campus stories')},
 {id:'film3',duration:'00:55',name:tr('Kilas balik','Highlights')}
]
const galleryHeading=$('.filmHeading')
const formats=document.createElement('div')
formats.className='formats'
formats.setAttribute('role','group')
formats.setAttribute('aria-label',tr('Jenis media','Media type'))
formats.innerHTML='<button data-kind="photos">'+tr('Foto','Photos')+' <small>'+all('.thumbs button').length+'</small></button><button data-kind="videos">'+tr('Video','Videos')+' <small>03</small></button>'
galleryHeading.after(formats)
const videoArea=document.createElement('div')
videoArea.className='videoArea'
videoArea.hidden=true
videoArea.innerHTML=`
 <div class="feature">
  <div class="playerShell">
   <video controls playsinline preload="none"></video>
   <button class="posterPlay"><span>▶</span></button>
  </div>
  <div class="featureLine"><h3></h3><time></time></div>
  <p role="status" class="videoError" hidden></p>
 </div>
 <div class="playlist"></div>`
formats.after(videoArea)
const player=videoArea.querySelector('video')
const startFilm=$('.posterPlay')
const videoError=$('.videoError')
const list=$('.playlist')
let filmIndex=0
const positionKey='az-film-position'
function saveFilm(){
 try{sessionStorage.setItem(positionKey,JSON.stringify([filmIndex,player.currentTime]))}catch{}
}
let resumeAt=0
function displayFilm(index){
 player.pause()
 if(player.hasAttribute('src')){
  player.removeAttribute('src')
  player.load()
 }
 filmIndex=index
 const film=films[index]
 player.controls=false
 player.poster='assets/'+film.id+'.jpg'
 player.setAttribute('aria-label',film.name)
 startFilm.setAttribute('aria-label',tr('Putar ','Play ')+film.name)
 startFilm.hidden=false
 videoError.hidden=true
 $('.featureLine h3').textContent=film.name
 $('.featureLine time').textContent=film.duration
 all('.playlist button').forEach((button,i)=>button.setAttribute('aria-pressed',i===index))
}
function playFilm(){
 if(!player.hasAttribute('src')){
  player.src='assets/'+films[filmIndex].id+'.mp4'
  if(resumeAt>0)player.currentTime=resumeAt
  resumeAt=0
 }
 player.controls=true
 startFilm.hidden=true
 player.play().catch(error=>{
  if(error.name==='NotAllowedError')startFilm.hidden=false
 })
}
startFilm.onclick=playFilm
player.addEventListener('play',()=>startFilm.hidden=true)
player.addEventListener('error',()=>{
 if(!player.hasAttribute('src'))return
 videoError.hidden=false
 videoError.textContent=tr('Video gagal dimuat. Pastikan folder assets sudah diekstrak bersama halaman ini.','Unable to load the video. Extract the assets folder alongside this page.')
})
player.addEventListener('ended',()=>{
 startFilm.hidden=false
 player.controls=false
 player.currentTime=0
})
films.forEach((film,i)=>{
 const item=document.createElement('button')
 item.innerHTML='<span class="clipArt"><img loading="lazy" src="assets/'+film.id+'.jpg" alt=""><time>'+film.duration+'</time></span><span><small>0'+(i+1)+'</small><b>'+film.name+'</b></span>'
 item.onclick=()=>{
  if(i!==filmIndex){resumeAt=0;displayFilm(i)}
  playFilm()
 }
 list.append(item)
})
function selectFormat(videos){
 $('.album').hidden=videos
 $('.launch').hidden=videos
 videoArea.hidden=!videos
 for(const btn of formats.children)btn.setAttribute('aria-pressed',(btn.dataset.kind==='videos')===videos)
 if(!videos)player.pause()
}
formats.onclick=e=>{
 const btn=e.target.closest('button')
 if(!btn)return
 const videos=btn.dataset.kind==='videos'
 history.replaceState(null,'',location.pathname+location.search+(videos?'#videos':'#photos'))
 selectFormat(videos)
}
function readFormat(){
 selectFormat(location.hash==='#videos')
}
let saved
try{saved=JSON.parse(sessionStorage.getItem(positionKey));sessionStorage.removeItem(positionKey)}catch{}
displayFilm(films[saved?.[0]]?saved[0]:0)
resumeAt=saved?.[1]||0
readFormat()
addEventListener('hashchange',readFormat)
$('.languages').addEventListener('click',e=>{
 if(!videoArea.hidden&&e.target.closest('button[aria-pressed="false"]'))saveFilm()
},true)
addEventListener('pagehide',()=>player.pause())


