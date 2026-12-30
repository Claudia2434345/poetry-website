import {eras} from './eras.js'
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const body=document.body, stage=$('#stage'),art=$('#art'),rail=$('#rail'),track=$('#track'),modal=$('dialog'),article=$('article')
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const num=i=>String(i+1).padStart(2,'0'),wrap=i=>(i+6)%6,img=(i,p='scene')=>'assets/'+p+num(i)+'.webp'
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
let index=Math.max(0,eras.findIndex(e=>e.id===location.hash.slice(1))), mode='art', scale=1,x=0,y=0,timer,engine,loading
function hint(text){clearTimeout(timer);$('#hint').textContent=text;timer=setTimeout(()=>$('#hint').textContent='',3100)}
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
function change(i,dir=0){
 index=wrap(i)
 const e=eras[index]
 document.title=e.name+' · 德国文学沙盘'
 body.classList.toggle('light',!!e.light)
 body.style.setProperty('--tone',e.tone)
 body.style.setProperty('--gold',e.gold)
 $('#haze').style.backgroundImage='url('+img(index,'thumb')+')'
 $('#intro').className=e.name.length>4?'long':''
 $('#intro').innerHTML='<div class="date">'+e.date+'</div><h1>'+e.name+'</h1><div class="de" lang="de">'+e.de+'</div><p>'+e.lead+'</p><button class="guide">时期导览<span>'+icon('arrow')+'</span></button>'
 $('.guide').onclick=()=>sheet('guide')
 if(!reduced)$('#intro').animate([{opacity:0,translate:'-10px'},{opacity:1,translate:'0px'}],{duration:480})
 carousel(dir)
 show(mode)
}
function go(i){
 const delta=wrap(i-index)
 if(!delta)return
 change(i,delta===1?1:delta===5?-1:0)
 location.hash=eras[index].id
}
window.onhashchange=()=>{const i=Math.max(0,eras.findIndex(e=>e.id===location.hash.slice(1)));if(i!==index){modal.close();change(i)}}
async function show(next){
 mode=next
 const e=eras[index]
 engine?.pause()
 body.classList.toggle('plan',mode==='plan')
 body.classList.toggle('model',mode==='model')
 all('#views button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)))
 $('#model').hidden=mode!=='model'
 art.hidden=mode==='model'
 art.replaceChildren()
 scale=1;x=y=0;paint()
 if(mode==='model'){
  hint('正在布置三维沙盘…')
  try{
   loading??=import('./viewer.js').then(m=>m.viewer(reduced))
   engine=await loading
   if(mode!=='model')return
   engine.start(index)
   hint('拖动旋转 · 滚轮或双指缩放 · 双击复位')
  }catch(err){console.error(err);if(mode==='model'){show('art');hint('此设备无法启动 WebGL，已返回全景')}}
 }else{
  hint('')
  art.innerHTML='<div class="picture"><img draggable="false" src="'+img(index,mode==='art'?'scene':'plan')+'" alt="'+e.name+(mode==='art'?'沙盘全景':'俯视平面图')+'">'+
   (mode==='art'?e.points.map(([a,b,label],j)=>'<button class="pin" style="left:'+a+'%;top:'+b+'%;animation-delay:'+j*.3+'s" data-pin="'+j+'" aria-label="'+label+'"><b>'+label+'</b></button>').join(''):'')+'</div>'
 }
}
function paint(){
 const el=$('.picture'),zoomed=scale>1.01
 body.classList.toggle('explore',zoomed)
 if(!el)return
 const limX=el.offsetWidth*(scale-1)*.54,limY=el.offsetHeight*(scale-1)*.54
 x=Math.max(-limX,Math.min(limX,x));y=Math.max(-limY,Math.min(limY,y))
 el.style.transform='translate(-50%,-50%) translate('+x+'px,'+y+'px) scale('+scale+')'
 all('.pin').forEach(b=>b.style.transform='translate(-50%,-50%) scale('+1/scale+')')
}
function zoom(f,cx,cy){
 if(mode==='model')return engine?.zoom(f)
 const el=$('.picture'), rect=el.getBoundingClientRect(),s=Math.max(1,Math.min(5,scale*f))
 x+=((cx??el.offsetLeft)-rect.left-rect.width/2)*(1-s/scale)
 y+=((cy??el.offsetTop)-rect.top-rect.height/2)*(1-s/scale)
 scale=s;paint()
}
function reset(){if(mode==='model')engine?.reset();scale=1;x=y=0;paint()}
$('#in').onclick=()=>zoom(1.35);$('#out').onclick=()=>zoom(1/1.35);$('#home').onclick=reset
stage.ondblclick=ev=>{if(!ev.target.closest('button'))mode==='model'||scale>1?reset():zoom(2,ev.clientX,ev.clientY)}
art.onwheel=ev=>{ev.preventDefault();zoom(Math.exp(-ev.deltaY*.00165),ev.clientX,ev.clientY)}
const hands=new Map()
let start,pinch,moved,swipe
const distance=()=>{const [a,b]=hands.values();return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
art.onpointerdown=ev=>{
 if(ev.target.closest('button'))return
 art.setPointerCapture(ev.pointerId);hands.set(ev.pointerId,ev);start=ev;moved=false
 if(hands.size===2){pinch=distance();start=null}
}
art.onpointermove=ev=>{
 if(!hands.has(ev.pointerId))return
 const old=hands.get(ev.pointerId)
 hands.set(ev.pointerId,ev)
 if(hands.size===2){
  const [a,b]=hands.values(),d=distance()
  if(pinch>0)zoom(d/pinch,(a.clientX+b.clientX)/2,(a.clientY+b.clientY)/2)
  pinch=d
 }else if(scale>1){moved=true;x+=ev.clientX-old.clientX;y+=ev.clientY-old.clientY;paint()}
}
art.onlostpointercapture=ev=>{
 hands.delete(ev.pointerId)
 if(!moved&&start&&Math.abs(ev.clientX-start.clientX)>60&&Math.abs(ev.clientY-start.clientY)<90)go(index+Math.sign(start.clientX-ev.clientX))
 start=null
}
art.onclick=ev=>{const b=ev.target.closest('.pin');if(b)sheet(+b.dataset.pin)}
rail.onpointerdown=ev=>{swipe=ev.clientX}
rail.onpointerup=ev=>{
 if(Math.abs(ev.clientX-swipe)>36){go(index+Math.sign(swipe-ev.clientX));swipe=null}
}
rail.onclick=ev=>{
 if(swipe===null&&ev.detail)return
 const b=ev.target.closest('button');if(!b)return
 go(b.dataset.i!=null?+b.dataset.i:index+(b.id==='prev'?-1:1))
}
all('#views button').forEach(b=>b.onclick=()=>show(b.dataset.mode))
$('#directory').onclick=()=>sheet('index')
$('#dismiss').onclick=()=>modal.close()
modal.onclick=ev=>{if(ev.target===modal)modal.close()}
function sheet(page){
 const e=eras[index],p=e.poem
 let html='<small>展厅 '+num(index)+'　 /　 '+e.date+'</small>'
 if(page==='index'){
  html='<small>LITERATURATLAS　 /　 1600 — 1925</small><h2 id="heading">展览目录</h2>'+eras.map((v,i)=>'<button class="entry" data-i="'+i+'" aria-current="'+(index===i)+'"><u style="background-image:url('+img(i,'thumb')+')"></u><span>'+v.name+'<small>'+v.date+'　 '+v.de+'</small></span>'+icon('arrow')+'</button>').join('')+'<p id="credit">六座沙盘按起始年代排列。文学思潮常在同一时期并存，年份为展览采用的近似分期。<a href="https://www.schulthess.com/annot/564C427C7C36313931646634656132663534376664623630333530353630643132613163617C7C504446.pdf?sq=2#page=12" target="_blank" rel="noopener">分期参考 ↗</a><br>使用 ← → 切换时期，点击光点阅读地标故事。<br>三维场景依据概念图重建，建筑位置与原画有差异。</p>'
 }else if(page==='guide'){
  html+='<h2 id="heading">'+e.name+'</h2><em>'+e.de+'</em><p>'+e.essay.replace('\n','\n\n')+'</p><hr><small>诗选　 /　 '+p[0]+'</small><h3>《'+p[1]+'》</h3><em>'+p[2]+'</em><p class="verse" lang="de">'+p[3]+'</p><p>'+p[4]+'</p><div id="credit">德文选句与中文试译 · '+p[5]+'</div><hr><h3>代表作品</h3>'+e.books.map(([a,b,c])=>'<div class="ref"><time>'+c+'</time><div>'+a+'<br>'+b+'</div></div>').join('')+'<h3>沙盘细读</h3>'+e.points.map((v,i)=>'<button class="entry" data-pin="'+i+'"><small>'+num(i)+'</small><span>'+v[2]+'</span>'+icon('arrow')+'</button>').join('')
 }else{
  const [a,b,label,desc]=e.points[page]
  html+='<h2 id="heading">'+label+'</h2><small>'+e.name+'　 /　 '+e.de+'</small>'+(page===0?'<img src="'+img(index,'detail')+'" alt="'+label+'三视图"><small>图版 '+num(index)+'　 ·　 地标三视图</small>':'<div style="height:230px;margin-top:24px;background:url('+img(index)+') '+a+'% '+b+'% / cover;background-size:auto 205%"></div>')+'<p>'+desc+'</p><hr><button class="entry" data-pin="'+((page+1)%4)+'"><span><small>下一处地标</small>'+e.points[(page+1)%4][2]+'</span>'+icon('arrow')+'</button><button class="entry" data-guide><span>阅读时期导览</span>'+icon('book')+'</button>'
 }
 article.innerHTML=html
 if(!modal.open)modal.showModal()
 article.scrollTop=0
 $('#dismiss').focus()
}
article.onclick=ev=>{
 const b=ev.target.closest('button');if(!b)return
 if(b.dataset.i!=null){modal.close();go(+b.dataset.i)}
 else sheet(b.dataset.pin!=null?+b.dataset.pin:'guide')
}
const full=$('#full')
if(!document.fullscreenEnabled)full.hidden=true
full.onclick=async()=>{try{await(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())}catch{hint('浏览器未允许全屏显示')}}
document.onfullscreenchange=()=>{full.innerHTML=icon(document.fullscreenElement?'shrink':'expand');full.title=full.ariaLabel=document.fullscreenElement?'退出全屏':'全屏观看'}
window.onkeydown=ev=>{
 if(modal.open||ev.altKey||ev.metaKey||ev.ctrlKey)return
 if(ev.key==='ArrowLeft')go(index-1)
 if(ev.key==='ArrowRight')go(index+1)
 if(['+','='].includes(ev.key))zoom(1.25)
 if(ev.key==='-')zoom(.8)
 if(['0','Escape'].includes(ev.key))reset()
}
const dust=$('#dust'),ctx=dust.getContext('2d')
const motes=Array.from({length:105},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6])
function resize(){dust.width=innerWidth;dust.height=innerHeight;paint();engine?.resize()}
let prev=0
function drift(t){
 requestAnimationFrame(drift)
 if(t-prev<33)return
 prev=t;ctx.clearRect(0,0,dust.width,dust.height)
 if(mode!=='art'||modal.open)return
 ctx.fillStyle=eras[index].light?'#fffdf4':eras[index].gold
 for(const [a,b,c,d] of motes){
  const px=a*dust.width+13*Math.sin(d+t*.00036),py=((b+1-(t*(1+c)*.000006)%1)%1)*dust.height
  ctx.globalAlpha=(.25+.22*Math.sin(t*.0015+d))*c
  ctx.beginPath();ctx.arc(px,py,.4+c*1.25,0,Math.PI*2);ctx.fill()
 }
}
window.addEventListener('resize',resize)
change(index);resize();if(!reduced)requestAnimationFrame(drift)
