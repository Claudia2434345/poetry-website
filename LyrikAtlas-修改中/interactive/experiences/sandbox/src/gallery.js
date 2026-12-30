import {createQuest} from './quest.js'
import { landmarkPhotos } from './landmarkPhotos.js'
import {poems} from './poems.js'
import {poemTranslations} from './poems-zh.js'
import {eras} from './eras.js'
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const body=document.body, rail=$('#rail'),track=$('#track'),modal=$('dialog'),article=$('article')
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const num=i=>String(i+1).padStart(2,'0'),wrap=i=>(i+6)%6,img=(i,p='scene')=>window.galleryAssets?.[p+num(i)]??'assets/'+p+num(i)+'.png'
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
const followButton=$('#follow')
const follows=['跟随马车','跟随马车','跟随马车','沿溪漫游','跟随马车','跟随电车']
const backstreets=['城门钟楼','天文台','古典柱廊','林中教堂','印刷厂','电影院']
function closeup(id,title){
 modal.close()
 engine?.detailView(id,title)
}
let index=Math.max(0,eras.findIndex(e=>e.id===location.hash.slice(1))), engine,loading
const quest=createQuest({view:()=>engine,read:j=>sheet('read'+j),streets:backstreets,icon,reduced})
function carousel(dir){
 track.getAnimations().forEach(a=>a.cancel())
 track.innerHTML=[-2,-1,0,1,2].map(n=>{
  const i=wrap(index+n),e=eras[i]
  return '<button class="thumb" tabindex="'+(Math.abs(n)>1?'-1':'0')+'" aria-current="'+(!n)+'" aria-label="'+e.name+'" title="'+e.name+' · '+e.date+'" data-i="'+i+'" style="background-image:url('+img(i,'thumb')+')"></button>'
 }).join('')
 if(dir&&!reduced){
  const step=track.children[1].offsetLeft-track.children[0].offsetLeft
  track.animate([{transform:'translateX('+((dir-1)*step)+'px)'},{transform:'translateX('+(-step)+'px)'}],{duration:430,easing:'cubic-bezier(.2,.75,.25,1)'})
 }
 all('#dots button').forEach((b,i)=>b.setAttribute('aria-current',String(i===index)))
}
$('#dots').innerHTML=eras.map((e,i)=>'<button data-i="'+i+'" aria-label="切换到'+e.name+'"></button>').join('')
function syncLandmarkView(open){
 body.classList.toggle('landmarksOpen',open)
 const button=$('.period-toggle')
 if(button){
  const label=open?'恢复沙盘视角':'查看沙盘地标'
  button.setAttribute('aria-pressed',String(open))
  button.setAttribute('aria-label',label)
  button.title=label
 }
}
function toggleLandmarkView(){
 const open=!body.classList.contains('landmarksOpen')
 if(!engine?.setLandmarkView(open))return
 syncLandmarkView(open)
}
function change(i,dir=0){
 quest.exit()
 index=wrap(i)
 syncLandmarkView(false)
 const e=eras[index]
 document.title=e.name+' · 德国文学沙盘 · 精修版'
 body.classList.toggle('light',!!e.light)
 body.style.setProperty('--tone',e.tone)
 body.style.setProperty('--gold',e.gold)
 // The haze is only visible until the first 3D frame is ready.
 if(!body.classList.contains('sceneReady'))$('#haze').style.backgroundImage='url('+img(index,'thumb')+')'
 $('#intro').className=e.name.length>4?'long':''
 $('#intro').innerHTML='<div class="date">'+e.date+'</div><h1>'+e.name+'</h1><div class="de" lang="de">'+e.de+'</div><p>'+e.lead+'</p><button class="period-toggle" aria-pressed="false" aria-label="查看沙盘地标" title="查看沙盘地标" aria-controls="stage"></button><button class="guide">时期导览<span>'+icon('arrow')+'</span></button><button class="seek" aria-controls="searchPoem">沙盘寻诗<span>'+icon('quill')+'</span></button>'
 followButton.querySelector('span').textContent=follows[index]
 followButton.title=follows[index]
 $('.seek').onclick=()=>quest.open(index)
 $('.guide').onclick=()=>sheet('guide')
 $('.period-toggle').onclick=toggleLandmarkView
 if(!reduced)$('#intro').animate([{opacity:0,translate:'-10px'},{opacity:1,translate:'0px'}],{duration:480})
 carousel(dir)
 show()
}
function go(i){
 const delta=wrap(i-index)
 if(!delta)return
 change(i,delta===1?1:delta===5?-1:0)
 location.hash=eras[index].id
}
window.onhashchange=()=>{const i=Math.max(0,eras.findIndex(e=>e.id===location.hash.slice(1)));if(i!==index){modal.close();change(i)}}
function onChapter(j){
 const b=$('#chapter')
 b.hidden=j<0
 if(j<0)return
 const reading=index===1?[1,2,0][j]:j
 const poem=poems[index*3+reading]
 b.innerHTML=`<small>${poem.author}　·　《${poem.zh}》</small><em lang="de"></em>`
 b.querySelector('em').textContent=poem.id==='dta.poem.4220'?poem.stanzas[0].slice(0,2).join(' '):poem.stanzas[0][0]
 b.onclick=()=>sheet('read'+reading)
}
$('#markers').onclick=event=>{
 const pin=event.target.closest('.pin')
 if(pin)sheet(+pin.dataset.pin)
}
async function show(){
 const e=eras[index]
 engine?.pause()
 $('#hint').textContent=''
 body.classList.remove('explore')
 body.classList.add('model')
 $('#model').hidden=false
 try{
  loading??=import('./viewer.js').then(m=>m.viewer(reduced,onChapter,syncLandmarkView,quest.pick))
  engine=await loading
  if(e!==eras[index])return
  $('#markers').innerHTML=e.points.map((point,i)=>`<button class="pin" data-pin="${i}" aria-label="${point[2]}" hidden><b>${point[2]}</b></button>`).join('')
  engine.start(index)
  body.classList.add('sceneReady')
 }catch(err){
  if(e!==eras[index])return
  location.replace('../../../epochen/index.html')
  loading=null
  $('#model').hidden=true
  $('#markers').replaceChildren()
  body.classList.remove('model','sceneReady')
  $('#hint').textContent='无法启动三维沙盘'
 }
}
followButton.onclick=()=>closeup(-1,follows[index])
$('#returnScene').onclick=()=>reset()
$('#rotate').onclick=()=>engine?.rotate()
function zoom(f){engine?.zoom(f)}
$('#tour').onclick=()=>engine?.tour()
function reset(){syncLandmarkView(false);engine?.reset()}
$('#in').onclick=()=>zoom(1.35);$('#out').onclick=()=>zoom(1/1.35);$('#home').onclick=reset
let swipe
rail.onpointerdown=ev=>{swipe=ev.clientX}
rail.onpointerup=ev=>{
 if(Math.abs(ev.clientX-swipe)>36){go(index+Math.sign(swipe-ev.clientX));swipe=null}
}
rail.onclick=ev=>{
 if(swipe===null&&ev.detail)return
 const b=ev.target.closest('button');if(!b)return
 go(b.dataset.i!=null?+b.dataset.i:index+(b.id==='prev'?-1:1))
}

$('#directory').onclick=()=>sheet('index')
$('#dismiss').onclick=()=>modal.close()
modal.onclick=ev=>{if(ev.target===modal)modal.close()}
const escapeHtml=value=>String(value).replace(/[&<>"']/g,char=>({
 '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
}[char]))

function references(sources){
 if(!sources.length)return ''
 const links=sources.map(({organization,title,url})=>
  `<li><a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(organization)} · ${escapeHtml(title)} <span aria-hidden="true">↗</span></a></li>`
 ).join('')
 return `<section class="sourceList" aria-label="参考资料"><h3>参考资料</h3><ul>${links}</ul></section>`
}

function poemEntries(selection,selected=-1){
 return selection.map((poem,i)=>`<button class="entry poemLink" data-read="${i}" ${i===selected?'aria-current="true"':''}>
  <span><strong lang="de">${escapeHtml(poem.title)}</strong>
  <small>${poem.zh} · ${escapeHtml(poem.author)}</small></span>${icon('arrow')}
 </button>`).join('')
}

function bilingualStanzas(poem){
 const translation=poemTranslations[poem.id]
 return poem.stanzas.map((lines,stanzaIndex)=>`
  <div class="stanza">${lines.map((line,lineIndex)=>`
   <div class="versePair">
    <span lang="de">${escapeHtml(line)}</span>
    <span lang="zh-Hans">${escapeHtml(translation[stanzaIndex][lineIndex])}</span>
   </div>`).join('')}</div>`).join('')
}

function poemReader(era,selection,j){
 const poem=selection[j]
 return `<div class="readerLayout">
  <aside class="readerIndex" aria-label="本期诗选">
   <div class="readerIndexContent">
    <button class="readerBack" data-poetry>${icon('left')} ${era.name}诗选</button>
    <nav aria-label="选择诗歌">${poemEntries(selection,j)}</nav>
   </div>
  </aside>
  <section class="readerPage">
   <div class="readerMobileNav">
    <button class="readerBack" data-poetry>${icon('left')} 诗选</button>
    <label>选诗
     <select aria-label="选择诗歌" data-poem-select>${selection.map((item,i)=>`<option value="${i}" ${i===j?'selected':''}>${item.zh}</option>`).join('')}</select>
    </label>
   </div>
   <div class="poemMasthead">
    <div class="readerLabel">${era.name} <span aria-hidden="true">/</span> ${poem.zh}</div>
    <h2 id="heading" tabindex="-1" lang="de">${escapeHtml(poem.title)}</h2>
    <p class="byline" lang="de">${escapeHtml(poem.author)}</p>
   </div>
   <div class="poemText">${bilingualStanzas(poem)}</div>
  </section>
 </div>`
}

function sheet(page){
 const e=eras[index]
 const selection=poems.slice(index*3,index*3+3)
 const isReading=typeof page==='string'&&page.startsWith('read')
 const readingIndex=isReading?Number(page.slice(4)):-1
 const entries=poemEntries(selection)
 modal.classList.toggle('readingMode',isReading)
 let html=`<small>${e.date}</small>`
 if(page==='index'){
  html='<small>LITERATURATLAS　 /　 1600 — 1925</small><h2 id="heading">展览目录</h2>'+eras.map((v,i)=>'<button class="entry" data-i="'+i+'" aria-current="'+(index===i)+'"><u style="background-image:url('+img(i,'thumb')+')"></u><span>'+v.name+'<small>'+v.date+'　 '+v.de+'</small></span>'+icon('arrow')+'</button>').join('')+'<p id="credit">年代为本展采用的近似分期，各思潮的活动时间有所重叠。<a href="https://www.schulthess.com/annot/564C427C7C36313931646634656132663534376664623630333530353630643132613163617C7C504446.pdf?sq=2#page=12" target="_blank" rel="noopener">分期参考 ↗</a><br>使用 ← → 切换时期，拖动旋转，滚轮或双指缩放，右键拖动平移，双击沙盘放大，再双击恢复原来的大小。<br>三维场景为示意重建。</p>'
  html+='<button class="entry" data-credits><span>照片来源与授权</span>'+icon('arrow')+'</button>'
 }else if(page==='credits'){
  html=`<h2 id="heading">照片来源与授权</h2>`+eras.map(era=>
   `<h3>${era.name}</h3><ul class="photoCredits">${era.points.map((point,k)=>{
    const photo=landmarkPhotos[`${era.id}-${k+1}`]
    return `<li><a href="${photo.page}" target="_blank" rel="noopener noreferrer">${escapeHtml(photo.label)} ↗</a><br>
     <span>${photo.authorUrl?`<a href="${photo.authorUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(photo.author)}</a>`:escapeHtml(photo.author)} · <a href="${photo.licenseUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(photo.license)}</a>${photo.license==='公有领域'?'':' · 等比缩放'}</span></li>`
   }).join('')}</ul>`
  ).join('')
 }else if(page==='poetry'){
  html+=`<h2 id="heading">${e.name}诗选</h2><div class="poemCatalogue">${entries}</div><p id="credit">德文标题和正文采用 DLK 馆藏版本。</p>`
 }else if(isReading){
  html=poemReader(e,selection,readingIndex)
 }else if(page==='guide'){
  const landmarks=e.points.map((point,i)=>`<button class="entry" data-pin="${i}"><span>${point[2]}</span>${icon('arrow')}</button>`).join('')
  html+=`<h2 id="heading">${e.name}</h2><em lang="de">${e.de}</em>
   <p>${e.essay}</p>${references(e.sources)}
   <h3>本期诗选</h3><button class="entry" data-search><span>沙盘寻诗<small>按线索点亮地标，寻回三首诗</small></span>${icon('quill')}</button>${entries}
   <h3>沙盘地标</h3>${landmarks}`
 }else{
  const [, , label,description]=e.points[page]
  const next=(page+1)%e.points.length
  const related=e.id==='romantik'?(page===0?1:page===3?2:-1):e.id==='jahrhundert'?(page===1?2:page===2?1:-1):-1
  const key=`${e.id}-${page+1}`
  const photo=landmarkPhotos[key]
  const url=window.galleryAssets?.[`landmark-${key}`]??`assets/landmark-${key}.webp`
  html+=`<h2 id="heading">${label}</h2><small>${e.name}</small>
   <p>${description}</p>
   <button class="entry" data-camera="${page}"><span>近看${label}</span>${icon('cube')}</button>
   <img class="landmarkPhoto"  src="${url}" alt="${escapeHtml(photo.label)}">
   ${related>=0?`<button class="entry" data-read="${related}"><span lang="de">${escapeHtml(selection[related].title)}</span>${icon('arrow')}</button>`:''}
   <button class="entry" data-pin="${next}"><span><small>下一处地标</small>${e.points[next][2]}</span>${icon('arrow')}</button>
   <button class="entry" data-guide><span>时期导览</span>${icon('book')}</button>`
 }
 article.innerHTML=html
 if(!modal.open)modal.showModal()
 article.scrollTop=0
 if(isReading)$('#heading').focus({preventScroll:true})
 else $('#dismiss').focus()
}

article.onchange=event=>{
 if(event.target.matches('[data-poem-select]'))sheet('read'+event.target.value)
}

article.onclick=event=>{
 const button=event.target.closest('button')
 if(!button)return
 if(button.dataset.camera!=null){
  const id=+button.dataset.camera
  closeup(id,eras[index].points[id][2])
 }
 else if(button.hasAttribute('data-search')){modal.close();quest.open(index)}
 else if(button.dataset.i!=null){modal.close();go(+button.dataset.i)}
 else if(button.hasAttribute('data-credits'))sheet('credits')
 else if(button.hasAttribute('data-poetry'))sheet('poetry')
 else if(button.dataset.read!=null)sheet('read'+button.dataset.read)
 else sheet(button.dataset.pin!=null?+button.dataset.pin:'guide')
}
window.onkeydown=ev=>{
 if(modal.open||ev.altKey||ev.metaKey||ev.ctrlKey)return
 if(quest.active){
  if(ev.key==='ArrowLeft')quest.step(-1)
  if(ev.key==='ArrowRight')quest.step(1)
  if(ev.key==='Escape')quest.exit()
  if(ev.key==='0')quest.center()
  return
 }
 if(ev.key==='ArrowLeft')go(index-1)
 if(ev.key==='ArrowRight')go(index+1)
 if(['+','='].includes(ev.key))zoom(1.25)
 if(ev.key==='-')zoom(.8)
 if(['0','Escape'].includes(ev.key))reset()
}
const dust=$('#dust'),ctx=dust.getContext('2d')
const motes=Array.from({length:105},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6])
function resize(){dust.width=innerWidth;dust.height=innerHeight;engine?.resize()}
let prev=0
function drift(t){
 requestAnimationFrame(drift)
 if(t-prev<42||modal.open)return
 prev=t;ctx.clearRect(0,0,dust.width,dust.height)
 if(index===5)return
 ctx.fillStyle=eras[index].light?'#fffdf4':eras[index].gold
 for(const [a,b,c,d] of motes){
  const px=a*dust.width+13*Math.sin(d+t*.00036),py=((b+1-(t*(1+c)*.000006)%1)%1)*dust.height
  ctx.globalAlpha=(.25+.22*Math.sin(t*.0015+d))*c
  ctx.beginPath();ctx.arc(px,py,.4+c*1.25,0,Math.PI*2);ctx.fill()
 }
}
window.addEventListener('resize',resize)
change(index);resize();if(!reduced)requestAnimationFrame(drift)
