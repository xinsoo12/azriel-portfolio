// Azriel • The Multiverse Experience 2.0
;(()=>{
const q=s=>document.querySelector(s),h=document.documentElement,t=tr
const still=()=>reduced.matches||h.matches('.lightSite,.quiet')
const el=(tag,cls,html='')=>{const a=document.createElement(tag);a.className=cls;a.innerHTML=html;return a}
const read=k=>{try{return localStorage.getItem('az2-'+k)}catch{return null}}
const save=(k,v)=>{try{localStorage.setItem('az2-'+k,v)}catch{}}
const modes=q('.modes')
const titles=['First Arrival','Time Traveler','Variant Hunter','Keeper of Stories']
let seen=Number(read('visited'))&7,travel=read('travel')==='1',keeper=read('keeper')==='1'
const badges=el('details','mvBadges')
const hints=t(['Otomatis saat berkunjung','Pilih tahun atau cabang Yggdrasil','Pilih ketiga karakter','Buka Earth-00'],['Visit this portfolio','Select a year or a Yggdrasil branch','Select all three characters','Open Earth-00'])
const summary=el('summary','')
badges.append(summary)
const rows=titles.map((title,i)=>{
 const row=el('div','', '<b></b> '+title+'<small>'+hints[i]+'</small>')
 badges.append(row);return row
})
modes?.prepend(badges)
const cards=[...document.querySelectorAll('.cast .roleArt')]
const keys=['Developer','Creative','Leader']
const end=el('button','mvUnlock')
const ultimate=el('button','mvUltra','For All Time. Always.')
function boost(on){
 h.classList.toggle('mvGold',on)
 ultimate.setAttribute('aria-pressed',on)
 try{sessionStorage.setItem('az2-gold',on?'1':'0')}catch{}
}
ultimate.onclick=()=>boost(!h.classList.contains('mvGold'))
if(keeper)try{boost(sessionStorage.getItem('az2-gold')==='1')}catch{}
function render(){
 const flags=[true,travel,seen===7,keeper]
 summary.textContent=t('Pencapaian','Achievements')+' · '+flags.filter(Boolean).length+'/4'
 rows.forEach((row,i)=>row.firstChild.textContent=flags[i]?'✦':'◇')
 cards.forEach((b,i)=>b.querySelector('span').textContent='Earth-0'+(i+1)+(seen&(1<<i)?' ✓':''))
 end.disabled=seen!==7
 end.textContent=seen===7?'Earth-00 · '+t('Buka akhir rahasia','Open secret ending')+' ↗':'Earth-00 · '+t('Pilih tiga karakter','Select three characters')+' ('+[1,2,4].filter(n=>seen&n).length+'/3)'
 ultimate.hidden=!keeper
}
function progress(){travel=true;save('travel',1);render()}
document.addEventListener('click',e=>{
 if(e.target.closest('#journey .azDates button,.mvTree a,.azPaths a,.yearRail button,.years button'))progress()
},true)
cards.forEach((b,i)=>b.addEventListener('click',()=>{
 seen|=1<<i;save('visited',seen);render()
}))
if(cards.length){
 const bar=el('div','mvTrack')
 bar.setAttribute('aria-live','polite')
 bar.append(end,ultimate)
 q('.cast').after(bar)
 const final=el('dialog','mvEnd','<button class="mvClose" aria-label="'+t('Tutup','Close')+'">×</button><small></small><blockquote>“You were never just exploring my story. You were becoming part of it.”</blockquote><p></p><div></div>')
 final.setAttribute('aria-label','Earth-00 · Keeper of Stories')
 document.body.append(final)
 final.querySelector('button').onclick=()=>final.close()
 final.addEventListener('close',()=>bar.append(ultimate))
 end.onclick=()=>{
  if(seen!==7||final.open)return
  const i=Math.max(0,cards.findIndex(b=>b.getAttribute('aria-pressed')==='true'))
  final.querySelector('small').textContent='EARTH-00   /   '+keys[i].toUpperCase()
  final.querySelector('p').textContent=[
   'You built the bridge between worlds.',
   'You imagined a world where every path could meet.',
   'You brought three paths together and led the way home.'
  ][i]
  if(!final.querySelector('img')){
   const img=new Image()
   img.src='assets/keeper.webp'
   img.alt=t('Azriel memegang cabang waktu di antara galaksi','Azriel holding the timelines between galaxies')
   final.querySelector('small').before(img)
  }
  keeper=true;save('keeper',1);render()
  final.lastElementChild.append(ultimate)
  final.showModal()
 }
}
render()
window.addEventListener('pageshow',()=>{
 seen|=Number(read('visited'))&7;travel||=read('travel')==='1';keeper||=read('keeper')==='1';render()
})
// The portrait is a portfolio illustration, the bars carry no student data.
const id=q('.spin .identity')
if(id){
 const img=id.querySelector('img')
 const original=[img.getAttribute('src'),img.alt]
 const swap=el('button','mvSwap')
 let illustrated=true
 function portrait(){
  img.src=illustrated?'assets/az-dev-v7.webp':original[0]
  img.alt=illustrated?t('Ilustrasi Azriel memakai jahim HMIT','Azriel wearing the HMIT jacket'):original[1]
  swap.textContent=illustrated?t('Lihat foto asli','View photo'):t('Lihat ilustrasi HMIT','View HMIT portrait')
 }
 swap.onclick=()=>{illustrated=!illustrated;portrait()}
 q('.rotateControl').after(swap)
 id.append(el('i','mvFoil'))
 const code=el('div','mvCode');code.setAttribute('aria-hidden','true')
 q('.cardBack').append(code)
 id.onpointermove=e=>{
  if(still())return
  const rect=id.getBoundingClientRect()
  id.style.setProperty('--shine',(e.clientX-rect.left)/rect.width*100+'%')
 }
 portrait()
}
// Gallery corridor keeps the same captions, photo viewer and keyboard navigation.
const album=q('.album'),thumbs=[...document.querySelectorAll('.thumbs button')]
if(album&&thumbs.length){
 const room=el('section','mvRoom','<h3>Multiverse Gallery</h3><div class="mvHall"></div><div class="mvRail"><button>←</button><output aria-live="polite"></output><button>→</button></div>')
 room.id='gallery3d'
 const hall=room.querySelector('.mvHall'),[prev,next]=room.querySelectorAll('button')
 prev.setAttribute('aria-label',t('Mundur satu foto','Previous memory'))
 next.setAttribute('aria-label',t('Maju satu foto','Next memory'))
 let index=Math.max(0,thumbs.findIndex(a=>a.matches('[aria-pressed=true]'))),start
 const slots=[-2,-1,0,1,2].map(d=>{
  const b=el('button','mvFrame','<img alt="" loading="lazy">')
  b.style.setProperty('--step',d);b.style.setProperty('--dist',Math.abs(d))
  b.style.zIndex=3-Math.abs(d)
  b.tabIndex=d===0?0:-1
  b.onclick=()=>{
   if(d)return move(d)
   const viewer=q('#galeri dialog')||q('dialog')
   thumbs[index].click()
   if(viewer?.open)viewer.addEventListener('close',()=>b.focus({preventScroll:true}),{once:true})
  }
  hall.append(b);return b
 })
 function move(step){
  index=(index+step+thumbs.length)%thumbs.length
  slots.forEach((b,k)=>{
   const ref=thumbs[(index+k-2+thumbs.length)%thumbs.length].querySelector('img')
   const img=b.firstChild;img.src=ref.src;img.alt=ref.alt
   if(step&&!still()&&img.animate)img.animate([{opacity:.25,transform:'translateX('+Math.sign(step)*16+'%) scale(.94)'},{opacity:1,transform:'none'}],{duration:320})
  })
  room.querySelector('output').textContent=(index+1)+' / '+thumbs.length+' · '+slots[2].firstChild.alt
 }
 prev.onclick=()=>move(-1);next.onclick=()=>move(1)
 room.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}}
 hall.ontouchstart=e=>{start=e.touches[0].clientX}
 hall.ontouchend=e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>50){e.preventDefault();move(-Math.sign(dx))}}
 album.after(room);move(0)
}

// Project a seeded branching tree into a perspective camera.
const throne=q('#throne')
if(throne){
 const tree=el('section','wrap mvTree','<small>AZRIEL  /  MULTIVERSE 2.0</small><h2>Yggdrasil</h2><div class="mvForest"><canvas aria-hidden="true"></canvas></div><label>'+t('Putar pohon','Rotate tree')+' <input type="range" min="-180" max="180" value="0"></label>')
 tree.id='yggdrasil';throne.before(tree)
 const stage=tree.querySelector('.mvForest'),canvas=stage.firstChild,ctx=canvas.getContext('2d'),slider=tree.querySelector('input')
 const routes=[['proyek','Proyek','Projects'],['galeri','Galeri 3D','3D gallery','#gallery3d'],['pengalaman','Pengalaman','Experience'],['tentang','Kartu HMIT','HMIT card','#idcard']]
 routes.forEach(([page,a,b,hash=''],i)=>{
  const link=el('a','mvLeaf',t(a,b)+' ↗')
  link.href=page+'.html'+location.search+hash
  stage.append(link)
 })
 const lines=[]
 let seed=197
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 function branch(p,angle,slope,length,depth,down){
  const r=length*Math.sin(slope)
  const next=[p[0]+r*Math.cos(angle),p[1]+length*Math.cos(slope)*(down?-1:1),p[2]+r*Math.sin(angle)]
  lines.push([p,next,depth,rand()])
  if(depth>0)for(const side of [-1,1])branch(next,angle+side*(.22+rand()*.74),Math.max(.1,slope+(rand()-.4)*.86),length*(.61+rand()*.21),depth-1,down)
 }
 for(let k=0;k<12;k++){
  const a=k*2.4
  branch([0,-.46,0],a,.07,.31,0,false)
  branch([.022*Math.cos(a),-.16,.022*Math.sin(a)],a,.12+rand()*.7,.32,5,false)
  branch([0,-.46,0],a,1.2,.22,3,true)
 }
 let angle=0,drag,scheduled=false
 function draw(){
  scheduled=false
  const view=throne.getBoundingClientRect()
  const amount=still()?1:Math.min(1,Math.max(0,(innerHeight-view.top)/(innerHeight*.94)))
  throne.style.setProperty('--scale',1+.095*amount)
  throne.querySelectorAll('a').forEach((a,i)=>a.classList.toggle('mvLit',amount>.18+i*.17))
  if(!ctx)return
  const rect=stage.getBoundingClientRect()
  if(rect.bottom<0||rect.top>innerHeight)return
  const w=stage.clientWidth,b=stage.clientHeight,k=Math.min(devicePixelRatio,1.5)
  if(!w||!b)return
  if(canvas.width!==Math.round(w*k)||canvas.height!==Math.round(b*k)){canvas.width=Math.round(w*k);canvas.height=Math.round(b*k)}
  ctx.setTransform(k,0,0,k,0,0);ctx.clearRect(0,0,w,b)
  const spin=angle+(still()?0:rect.top*.00048),s=Math.sin(spin),c=Math.cos(spin)
  function point([x,y,z]){
   const f=2.9/(3+x*s+z*c)
   return [w*.5+(x*c-z*s)*f*Math.min(w*.55,b*.84),b*(.54-y*f*.56),f]
  }
  const shade=h.classList.contains('mvGold')?'#ffd85b':['#45f7bf','#ffb545','#d997ff'][Number(h.dataset.cast)||0]
  ctx.globalCompositeOperation='lighter';ctx.lineCap='round'
  for(const [p,v,d,r] of lines){
   const [x,y]=point(p),[X,Y,f]=point(v)
   ctx.strokeStyle=r>.72?'#ffcd67':shade;ctx.lineWidth=(.55+d*.53)*f
   ctx.globalAlpha=Math.min(.92,(.24+r*.45)*f)
   ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x*.74+X*.26,(y+Y)/2,X,Y);ctx.stroke()
   if(!d){
    ctx.fillStyle=ctx.strokeStyle;ctx.beginPath();ctx.arc(X,Y,(.65+r*1.65)*f,0,7);ctx.fill()
    if(r>.7){ctx.globalAlpha=.09;ctx.beginPath();ctx.arc(X,Y,7*f,0,7);ctx.fill()}
   }
  }
 }
 function redraw(){if(!scheduled){scheduled=true;requestAnimationFrame(draw)}}
 slider.oninput=()=>{angle=slider.value*Math.PI/180;if(!travel)progress();redraw()}
 canvas.onpointerdown=e=>{drag=[e.clientX,angle];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{
  if(!drag)return
  angle=drag[1]+(e.clientX-drag[0])*.011
  slider.value=Math.atan2(Math.sin(angle),Math.cos(angle))*180/Math.PI;redraw()
 }
 canvas.onlostpointercapture=()=>{drag=null;progress()}
 addEventListener('scroll',redraw,{passive:true});addEventListener('resize',redraw);addEventListener('load',redraw)
 new MutationObserver(redraw).observe(h,{attributes:true,attributeFilter:['class','data-cast']})
 reduced.addEventListener('change',redraw)
 redraw()
}
function jump(){if(['#gallery3d','#yggdrasil'].includes(location.hash))q(location.hash)?.scrollIntoView()}
addEventListener('hashchange',jump);requestAnimationFrame(jump)
})()
