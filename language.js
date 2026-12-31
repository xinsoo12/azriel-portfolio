// URLs carry the language between pages even when opened directly from disk.
const url=new URL(location.href)
const root=document.documentElement
let preference
try{preference=localStorage.getItem('az-language')}catch{}
const en=(url.searchParams.get('lang')||preference)==='en'
const tr=(id,english)=>en?english:id
root.lang=tr('id','en')
if(en||url.searchParams.has('lang'))url.searchParams.set('lang',root.lang)
try{localStorage.setItem('az-language',root.lang)}catch{}
const languageStateKey='az-view:'+location.pathname
function saveView(){
 const find=selector=>Array.from(document.querySelectorAll(selector)).findIndex(el=>el.getAttribute('aria-pressed')==='true')
 const state={
  scroll:scrollY,filter:find('.controls button'),skill:find('.branch button'),year:find('.years button'),
  photo:find('.thumbs button'),portrait:document.querySelector('#photo')?.src.endsWith('lounge.png'),
  cards:Array.from(document.querySelectorAll('.flip'),el=>el.getAttribute('aria-pressed')==='true'),
  details:Array.from(document.querySelectorAll('details'),el=>el.open),
  ranges:Array.from(document.querySelectorAll('.cover input'),el=>el.value)
 }
 try{sessionStorage.setItem(languageStateKey,JSON.stringify(state))}catch{}
}
function restoreView(){
 let state
 try{
  state=JSON.parse(sessionStorage.getItem(languageStateKey))
  sessionStorage.removeItem(languageStateKey)
 }catch{}
 if(!state)return
 const select=(selector,i)=>document.querySelectorAll(selector)[i]?.click()
 select('.controls button',state.filter)
 select('.branch button',state.skill)
 select('.years button',state.year)
 if(state.portrait)select('.switch button',0)
 state.cards.forEach((back,i)=>{if(back)select('.flip',i)})
 document.querySelectorAll('details').forEach((d,i)=>d.open=!!state.details[i])
 document.querySelectorAll('.cover input').forEach((el,i)=>{el.value=state.ranges[i];el.oninput()})
 if(state.photo>=0)document.dispatchEvent(new CustomEvent('selectPhoto',{detail:state.photo}))
 requestAnimationFrame(()=>scrollTo({top:state.scroll,behavior:'instant'}))
}
