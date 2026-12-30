import {eras} from './eras.js'
import {poems} from './poems.js'
import {poemTranslations} from './poems-zh.js'
import {riddles,fragments} from './riddles.js'

// Keep the reader independent of the discoveries. A disabled storage
// provider should only limit saved progress to this visit.
const key='literaturatlas.discovery.1'
const discoveries=new Set()
try{
 const saved=JSON.parse(localStorage.getItem(key))
 if(Array.isArray(saved))for(const p of poems)if(saved.includes(p.id))discoveries.add(p.id)
}catch{}
const symbols=['I','II','III']
const $=selector=>document.querySelector(selector)
const body=document.body
export function createQuest({view,read,streets,icon,reduced}){
 const panel=$('#searchPoem'),places=$('#places'),tabs=$('#verseTabs'),foot=$('#questFoot')
 let era,number,poem,route,names,buttons,lines,positions,delay,done=false
 let path=[],feedback
 const found=j=>discoveries.has(poems[era*3+j].id)
 const remaining=()=>symbols.findIndex((_,j)=>!found(j))
 function head(){
  $('#questPeriod').textContent=eras[era].name+' · 沙盘寻诗'
  tabs.innerHTML=symbols.map((s,j)=>`<button data-verse="${j}" aria-current="${number===j}" class="${found(j)?'found':''}" aria-label="第${j+1}首${found(j)?'，已找到':''}">${s}</button>`).join('')
 }
 function open(i){
  if(!view())return
  era=i
  names=[...eras[i].points.map(p=>p[2]),streets[i]]
  panel.hidden=false
  body.classList.add('hunting')
  select(Math.max(0,remaining()))
  $('#leaveSearch').focus({preventScroll:true})
 }
 function exit(){
  if(panel.hidden)return
  clearTimeout(delay);clearTimeout(feedback)
  body.classList.remove('hunting','revealed')
  panel.hidden=true
  view().search(null)
  $('.seek')?.focus({preventScroll:true})
 }
 function select(j,replay=false){
  clearTimeout(delay);clearTimeout(feedback)
  number=j
  head()
  body.classList.remove('revealed')
  poem=poems[era*3+j]
  route=riddles[era][j].slice(1)
  path=[];positions=null;done=false
  places.innerHTML=`<svg aria-hidden="true" class="threads"><g></g><g></g></svg>`+
   names.map((name,k)=>`<button hidden class="spark" data-place="${k}" aria-label="${name}"><b></b><span>${name}</span></button>`).join('')
  buttons=[...places.querySelectorAll('button')]
  lines=places.querySelectorAll('g')
  view().search(drawPins)
  if(!replay&&found(j)){reveal();return}
  ask()
 }
 // Use a short leader only when projected targets are too close to tap
 // independently. All path segments track moving trains and camera motion.
 function drawPins(points){
  positions=points
  const visible=[]
  for(const [i,p] of points.entries()){
   const b=buttons[i]
   b.hidden=p.z<0||p.z>1||p.x<9||p.x>innerWidth-9||p.y<16||p.y>innerHeight-24
   if(b.hidden)continue
   const x=p.x,y=p.y
   for(let n=0;n<5;n++){
    let collided=false
    for(const other of visible){
     const dx=p.x-other.x,dy=p.y-other.y,d=Math.hypot(dx,dy)
     if(d>=45)continue
     const angle=d>1?Math.atan2(dy,dx):0
     p.x=other.x+46*Math.cos(angle);p.y=other.y+46*Math.sin(angle)
     collided=true
    }
    if(!collided)break
   }
   visible.push(p)
   b.style.left=p.x+'px';b.style.top=p.y+'px'
   if(x!==p.x||y!==p.y){
    p.leader=`M${x} ${y}L${p.x} ${p.y}`
   }
  }
  trace()
 }
 function trace(){
  if(!positions)return
  const leaders=positions.map(p=>p.leader||'').join('')
  function paint(g,d){
   if(!d){if(g.firstChild)g.replaceChildren();return}
   if(!g.firstChild)g.append(document.createElementNS('http://www.w3.org/2000/svg','path'))
   if(g.firstChild.getAttribute('d')!==d)g.firstChild.setAttribute('d',d)
  }
  paint(lines[0],leaders)
  paint(lines[1],path.slice(1).map((id,k)=>{
   const a=positions[path[k]],b=positions[id]
   if(buttons[path[k]].hidden||buttons[id].hidden)return ''
   const h=Math.min(34,.15*Math.hypot(a.x-b.x,a.y-b.y))
   return `M${a.x} ${a.y}Q${(a.x+b.x)/2} ${(a.y+b.y)/2-h} ${b.x} ${b.y}`
  }).join(''))
 }
 function ask(){
  clearTimeout(feedback)
  const n=path.length
  const words=fragments[era][number]
  const word=n?'<span class="word"><em lang="de">'+words[n*2-2]+'</em> · '+words[n*2-1]+'</span>':'按线索点亮地标上的星芒'
  foot.innerHTML=`<div class="clueCount"><span>线索　${n+1} / ${route.length}</span></div>
   <p class="riddle">${route[n][1]}</p>
   <div class="clueTools"><button data-center>${icon('reset')}回正</button>
    <span id="clueStatus">${word}</span>
    <button data-help>${icon('quill')}提示</button></div>`
 }
 function pick(id){
  if(done||path.includes(id))return
  const b=buttons[id]
  if(id!==route[path.length][0]){
   const status=$('#clueStatus')
   if(!status.dataset.before)status.dataset.before=status.innerHTML
   status.textContent='这里是'+names[id]+'，再找找看'
   clearTimeout(feedback)
   feedback=setTimeout(()=>{status.innerHTML=status.dataset.before},2200)
   if(!reduced)b.animate([{translate:'0'},{translate:'-5px'},{translate:'5px'},{translate:'0'}],{duration:320})
   return
  }
  clearTimeout(feedback)
  path.push(id)
  view().illuminate(id)
  b.classList.remove('hinted')
  b.classList.add('lit')
  b.setAttribute('aria-label',names[id]+'已点亮')
  b.querySelector('b').textContent=symbols[path.length-1]
  trace()
  if(path.length<route.length){ask();return}
  done=true
  discoveries.add(poem.id)
  try{localStorage.setItem(key,JSON.stringify([...discoveries]))}catch{}
  $('#clueStatus').textContent='诗句已找到'
  delay=setTimeout(reveal,reduced?0:760)
 }
 function reveal(){
  done=true
  head()
  body.classList.add('revealed')
  const last=route.at(-1)[0]
  view().detailView(last,names[last])
  const start=riddles[era][number][0]
  const excerpt=poem.stanzas.flat().slice(start,start+2)
  const zh=poemTranslations[poem.id].flat()
  foot.innerHTML=`<div class="poemFound"><div class="discovery"><strong></strong><span lang="de"></span></div>
   <div class="extract"></div>
   <div class="readActions"><button data-retry>${icon('reset')}再解一次</button>
   <button data-read-full>${icon('book')}读全诗</button>
   <button data-more>${remaining()<0?'返回沙盘':'寻下一首'}${icon('arrow')}</button></div></div>`
  $('.discovery strong').textContent='《'+poem.zh+'》'
  $('.discovery span').textContent=poem.author
  for(const [k,line] of excerpt.entries()){
   const pair=document.createElement('p')
   pair.innerHTML='<em lang="de"></em><span lang="zh-Hans"></span>'
   pair.firstChild.textContent=line
   pair.lastChild.textContent=zh[start+k]
   $('.extract').append(pair)
  }
  if(!document.querySelector('dialog').open&&document.activeElement===body) $('[data-read-full]').focus({preventScroll:true})
  if(!reduced)$('#model').animate([{opacity:.34},{opacity:1}],{duration:640,easing:'ease-out'})
 }
 function center(){if(!done)view().search(drawPins)}
 function step(dir){select((number+dir+3)%3)}
 $('#leaveSearch').onclick=exit
 tabs.onclick=e=>{
  const b=e.target.closest('[data-verse]')
  if(!b||number===+b.dataset.verse)return
  select(+b.dataset.verse)
  tabs.children[number].focus({preventScroll:true})
 }
 places.onclick=e=>{
  const b=e.target.closest('[data-place]')
  if(b)pick(+b.dataset.place)
 }
 foot.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.hasAttribute('data-read-full'))read(number)
  else if(b.hasAttribute('data-retry'))select(number,true)
  else if(b.hasAttribute('data-more'))remaining()<0?exit():select(remaining())
  else if(!done){
   center()
   if(b.hasAttribute('data-help')){
    const id=route[path.length][0]
    buttons[id].classList.add('hinted')
    clearTimeout(feedback)
    const status=$('#clueStatus')
    delete status.dataset.before
    status.textContent='找一找'+names[id]
   }
  }
 }
 return {open,exit,step,center,pick,get active(){return !panel.hidden}}
}
