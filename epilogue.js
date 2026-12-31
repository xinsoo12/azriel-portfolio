// One shared epilogue for the story tour, photo film and closing credits.
;(()=>{
 const still=()=>reduced.matches||root.classList.contains('quiet')
 const create=(tag,cls,markup)=>{
  const node=document.createElement(tag);node.className=cls;node.innerHTML=markup;return node
 }
 let seed=8401
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 function tree(){
  let paths='',buds=''
  function strand(x,y,angle,length,level,width,delay){
   const endX=x+Math.cos(angle)*length,endY=y+Math.sin(angle)*length
   const sway=(rand()-.5)*length*.62
   const cx=(x+endX)/2-Math.sin(angle)*sway,cy=(y+endY)/2+Math.cos(angle)*sway
   paths+='<path pathLength="1" d="M'+x.toFixed(1)+' '+y.toFixed(1)+' Q'+cx.toFixed(1)+' '+cy.toFixed(1)+' '+endX.toFixed(1)+' '+endY.toFixed(1)+'" stroke="'+(rand()<.23?'#ffe298':'#60ffd0')+'" stroke-width="'+width.toFixed(2)+'" style="--d:'+delay.toFixed(2)+'s"/>'
   if(level===0){
    buds+='<circle cx="'+endX.toFixed(1)+'" cy="'+endY.toFixed(1)+'" r="'+(.6+rand()*1.7).toFixed(1)+'"/>'
    return
   }
   for(const side of [-1,1])strand(endX,endY,angle+side*(.19+rand()*.62),length*(.52+rand()*.2),level-1,width*.72,delay+.27)
  }
  for(let i=-5;i<=5;i++){
   const x=450+i*3
   paths+='<path pathLength="1" d="M'+(450+i*13)+' 410 C'+(450-i*17)+' 366 '+(450+i*10)+' 294 '+x+' 247" stroke="'+(i%3?'#73fbc6':'#ffd980')+'" stroke-width="2.8" style="--d:0s"/>'
   strand(x,247,-Math.PI/2+i*.258,75+Math.abs(i)*10,4,3.6,.48)
   strand(450+i*13,410,Math.PI/2+i*.298,34+Math.abs(i)*11,2,2.1,.06)
  }
  return '<svg viewBox="0 -30 900 545" aria-hidden="true"><g fill="none" stroke-linecap="round">'+paths+'</g><g fill="#ffe297">'+buds+'</g></svg>'
 }
 const finale=create('dialog','destiny',`
 <button class="exitDestiny" aria-label="${tr('Tutup','Close')}">×</button>
 <div class="endQuote" lang="en"><small>AZ CINEMA &nbsp; ✦ &nbsp; EPILOGUE</small>
 <blockquote><span>I know what I want.</span><span>I know what kind of god I need to be.</span><span>For you.</span><strong>For all of us.</strong></blockquote>
 <cite>LOKI &nbsp; / &nbsp; GLORIOUS PURPOSE</cite></div>
 <div class="endName"><div class="lifeTree"></div><h2>Azriel Raihan Eldova Hartoto</h2><p lang="en">One Person. Infinite Stories.</p></div>
 <div class="endActions"><button class="advance"></button><button class="backHome">${tr('Beranda','Home')} ↗</button></div>`)
 finale.setAttribute('aria-label',tr('Epilog','Epilogue'))
 document.body.append(finale)
 const q=s=>finale.querySelector(s)
 const after=create('div','azAfter','<small>AZ CINEMA &nbsp; ✦ &nbsp; AFTER CREDITS</small><p lang="en">Azriel will return.</p>')
 q('.endActions').before(after)
 let alarm,step=0
 function phase(n){
  step=n
  clearTimeout(alarm)
  q('.endQuote').hidden=n!==0
  q('.endName').hidden=n!==1
  after.hidden=n!==2
  q('.advance').textContent=n===2?tr('↻ Ulangi','↻ Replay'):n===1?tr('Setelah kredit →','After credits →'):tr('Lanjut →','Continue →')
  if(n<2&&!still())alarm=setTimeout(()=>phase(n+1),n?6800:7600)
 }
 function openFinale(){
  if(finale.open)return
  if(!q('.lifeTree').firstChild)q('.lifeTree').innerHTML=tree()
  phase(0);finale.showModal()
 }
 finale.onclose=()=>{
  clearTimeout(alarm)
  if(location.hash==='#finale')history.replaceState(null,'',location.pathname+location.search)
 }
 q('.advance').onclick=()=>phase((step+1)%3)
 q('.exitDestiny').onclick=()=>finale.close()
 q('.backHome').onclick=()=>{finale.close();location.assign('index.html'+url.search+'#home')}
 document.addEventListener('az-finale',openFinale)
 const ending=create('button','endLink',tr('Tonton epilog','Watch epilogue')+' &nbsp; ▶')
 ending.onclick=openFinale
 $('.treeFoot').append(ending)
 function deep(){
  if(location.hash==='#finale')openFinale()
  if(location.hash==='#screening'&&!$('dialog[open]'))$('.studioPlay').click()
 }
 addEventListener('hashchange',deep)
 deep()
 // Branch reactions and universe changes share the existing reduced-motion preference.
 const field=$('.threads')
 field.onpointermove=e=>{
  if(still()||e.pointerType==='touch')return
  const r=field.getBoundingClientRect()
  const x=e.clientX-r.left,y=e.clientY-r.top
  field.style.setProperty('--beamX',x+'px');field.style.setProperty('--beamY',y+'px')
  field.querySelector('svg').style.transform='translate('+((x/r.width-.5)*22)+'px,'+((y/r.height-.5)*16)+'px)'
 }
 field.onpointerleave=()=>field.querySelector('svg').style.transform=''
 const portal=()=>{
  if(still())return
  const wave=create('div','azPortal','')
  ;($('dialog[open]')||document.body).append(wave)
  wave.animate([{transform:'scale(.05)',opacity:0},{opacity:.9,offset:.32},{transform:'scale(1.2)',opacity:0}],{duration:780,easing:'ease-out'}).onfinish=()=>wave.remove()
 }
 document.addEventListener('click',e=>{
  if(e.target.closest('.swatch'))portal()
 })
 if($('#pengalaman')){
  const school=create('details','schoolBranch','<summary>'+tr('Sebelum Telkom','Before Telkom')+'</summary><p>SDN Sukaresmi 06 → SMPIT Insan Taqwa → SMAN 2 Cikarang Selatan → Telkom University</p>')
  $('.story').before(school)
 }
 const activity=$('.stats')
 if(activity){
  const log=create('section','recentWork','<h3>'+tr('Aktivitas GitHub','GitHub activity')+'</h3><a href="https://github.com/xinsoo12/azriel-portfolio/commits/main/">'+tr('Riwayat perubahan ↗','Commit history ↗')+'</a>')
  activity.after(log)
  fetch('https://api.github.com/repos/xinsoo12/azriel-portfolio/commits?per_page=3').then(r=>r.ok?r.json():[]).then(data=>{
   for(const item of data){
    const link=document.createElement('a')
    link.href=item.html_url
    link.textContent=item.commit.author.date.slice(0,10)+' · '+item.commit.message.split('\n')[0]
    log.append(link)
   }
  }).catch(()=>{})
 }
 if($('#galeri')){
  const room=create('section','posterLobby','<h3>'+tr('Lobi bioskop','Cinema lobby')+'</h3>')
  const cards=[['stage.jpg',tr('Di balik acara','Behind the scenes')],['film1.jpg',tr('Film dokumentasi','Aftermovie')],['film2.jpg','PROXIMITY'],['film3.jpg','AZRIEL × MEGABIT 9.0 · 01:02']]
  cards.forEach(([file,title],i)=>{
   const b=create('button','',`<img loading="lazy" src="assets/${file}" alt=""><span>▶ ${title}</span>`)
   b.onclick=()=>{
    if(i===3){location.assign('index.html?lang='+root.lang+'&v=megacut3#intro');return}
    if(!i){$('.formats button[data-kind="photos"]').click();$('.launch').click();return}
    $('.formats button[data-kind="videos"]').click()
    all('.playlist button')[i-1].click()
   }
   room.append(b)
  })
  $('#galeri').append(room)
 }
 const modes=$('.modes')
 const lite=create('button','readCV lightMode',tr('Mode ringan','Performance mode'))
 function performanceMode(on){
  root.classList.toggle('lightSite',on)
  lite.setAttribute('aria-pressed',on)
  lite.textContent=tr('Mode ringan','Performance mode')+(on?' ✓':'')
  if(on)url.searchParams.set('lite','1')
  else url.searchParams.delete('lite')
  theme()
 }
 modes.append(lite)
 performanceMode(url.searchParams.has('lite'))
 lite.onclick=()=>{
  const next=!root.classList.contains('lightSite')
  if(next!==root.classList.contains('quiet'))$('.effects').click()
  performanceMode(next);url.hash=location.hash;history.replaceState(null,'',url)
 }
 const skillId=location.pathname.split('/').pop()||'index.html'
 try{
  const visited=new Set(JSON.parse(localStorage.getItem('az-seen-chapters')||'[]'))
  if(!visited.has(skillId)){
   visited.add(skillId);localStorage.setItem('az-seen-chapters',JSON.stringify([...visited]))
   if([3,6,8].includes(visited.size)&&!still()){
    const toast=create('div','notice',tr('✦ Penjelajah semesta','✦ Universe explorer')+' · '+visited.size+'/8')
    toast.role='status';document.body.append(toast);setTimeout(()=>toast.remove(),3000)
   }
  }
 }catch{}
})()
