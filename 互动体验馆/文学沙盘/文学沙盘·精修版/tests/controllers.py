from pathlib import Path
p=Path('src/viewer.js')
s=p.read_text().replace('import {stops,shot}', 'import {stops,shot,closeup}').replace('let fence,flight,savedView','let fence,flight,savedView,detail,sim=0')
s=s.replace(' function rotate(){',' function rotate(){\n  if(detail)reset()')
s=s.replace(" function stop(){",""" const body=document.body
 function detailView(id,label){
  setLandmarkView(false)
  stop();spin(false)
  detail={id,at:t}
  document.querySelector('#detailTitle').textContent=label
  body.classList.add('detail','explore')
  dirty=true
 }
 function follow(){
  const {aim,bearing,elevation,distance}=closeup(era,detail.id,sim,t-detail.at)
  const r=distance*Math.max(1,.86/camera.aspect),l=r*Math.cos(elevation)
  ctl.target.set(...aim)
  camera.position.set(l*Math.sin(bearing),r*Math.sin(elevation),l*Math.cos(bearing)).add(ctl.target)
  camera.view.offsetY=0;camera.view.offsetX=0
  camera.updateProjectionMatrix()
  ctl.update()
 }
 function stop(){
  if(detail){
   detail=null;body.classList.remove('detail');dirty=true
  }""")
s=s.replace(' function tour(){',' function tour(){\n  if(detail)reset()').replace('shot(era,chapter,u,reduced?0:t)','shot(era,chapter,u,sim)')
s=s.replace('pin.hidden=Boolean(flight)','pin.hidden=Boolean(flight||detail)').replace('projection.applyAxisAngle(axis,reduced?0:t*.17)','projection.applyAxisAngle(axis,sim*.17)').replace('projection.x=reduced?0:trainX(t)','projection.x=trainX(sim)')
s=s.replace('Math.abs(projection.y)>.83','Math.abs(projection.y)>.83||projection.y<-.69')
s=s.replace('mobile?93:119','mobile?93:123').replace('innerWidth*.092','innerWidth*.106').replace('mobile?-.028','mobile?-.031').replace('Math.min(.083,Math.max(.04,(innerHeight-dock.top)/innerHeight-.105))','Math.min(.094,Math.max(.063,(innerHeight-dock.top)/innerHeight-.051))')
s=s.replace('innerHeight*(inset+(landmarks&&!mobile?.032:0))','innerHeight*(inset+(landmarks&&!mobile?.035:0))')
s=s.replace('  if(!dirty&&((reduced&&!flight&&!spinning)||now-last<30))return','  if(!dirty&&((reduced&&!flight&&!spinning&&!detail)||now-last<24))return')
s=s.replace('  if(flight)travel()', '  if(!reduced||detail||flight)sim+=delta\n  if(flight)travel()\n  if(detail)follow()')
s=s.replace('f(reduced?0:t)','f(sim)').replace('draw(reduced?0:t)','draw(sim)').replace('era=i;t=0','era=i;t=0;sim=0')
s=s.replace('return {start,reset,zoom,tour,rotate,setLandmarkView','return {start,reset,zoom,tour,rotate,detailView,setLandmarkView')
s=s.replace('if(active)reset()', 'if(active){size();if(flight||detail){camera.setViewOffset(innerWidth,innerHeight,0,0,innerWidth,innerHeight);dirty=true}else reset()}')
p.write_text(s)
p=Path('index.html')
s=p.read_text().replace('<div class="tools">','<div class="tools"><button id="switchView" aria-label="查看场景图鉴"><svg><use href="#photo"/></svg><span>场景图鉴</span></button><i></i>').replace('<div id="intro"',"""<div id="detailBar"><span id="detailTitle"></span><button id="returnScene"><svg><use href="#reset"/></svg>返回全景</button></div>
 <div id="intro" """)
p.write_text(s)
p=Path('src/gallery.js')
s=p.read_text().replace("let index=Math.max","""let illustrated=false
const follows=['跟随马车','跟随马车','跟随马车','沿溪漫游','跟随马车','跟随电车']
function closeup(id,title){
 modal.close()
 if(mode==='model')engine?.detailView(id,title)
}
let index=Math.max""")
s=s.replace("document.title=e.name+' · 德国文学沙盘'", "document.title=e.name+' · 德国文学沙盘 · 优化版'")
s=s.replace("""+icon('arrow')+'</span></button>'""","""+icon('arrow')+'</span></button><button id="follow">'+icon('map')+follows[index]+'</button>'""",1)
s=s.replace(" $('.guide').onclick", " $('#follow').onclick=()=>closeup(-1,follows[index])\n $('.guide').onclick")
a=s.index('async function show(){')
b=s.index("$('#rotate').onclick",a)
s=s[:a]+"""function viewLabel(){
 const label=illustrated?'三维沙盘':'场景图鉴'
 $('#switchView').innerHTML=icon(illustrated?'cube':'photo')+'<span>'+label+'</span>'
 $('#switchView').ariaLabel=$('#switchView').title='查看'+label
}
function showArt(e){
 mode='art'
 body.classList.remove('model')
 $('#model').hidden=true
 $('#markers').replaceChildren()
 art.hidden=false
 art.innerHTML='<div class="picture"><img draggable="false" src="'+img(index)+'" alt="'+e.name+'沙盘全景">'+
   e.points.map(([a,b,label],j)=>'<button class="pin" style="left:'+a+'%;top:'+b+'%" data-pin="'+j+'" aria-label="'+label+'"><b>'+label+'</b></button>').join('')+'</div>'
}
async function show(){
 const e=eras[index]
 engine?.pause()
 clearTimeout(timer);$('#hint').textContent=''
 body.classList.remove('explore')
 art.replaceChildren()
 scale=1;x=y=0
 hands.clear()
 viewLabel()
 if(illustrated){showArt(e);return}
 body.classList.add('model')
 $('#model').hidden=false
 art.hidden=true
 try{
  loading??=import('./viewer.js').then(m=>m.viewer(reduced,onChapter,syncLandmarkView))
  engine=await loading
  if(e!==eras[index]||illustrated)return
  mode='model'
  $('#markers').innerHTML=e.points.map((point,i)=>`<button class="pin" data-pin="${i}" aria-label="${point[2]}" hidden><b>${point[2]}</b></button>`).join('')
  engine.start(index)
 }catch(err){
  console.error(err)
  loading=null;illustrated=true;viewLabel();showArt(e)
  hint('无法启动三维沙盘，已显示场景图鉴')
 }
}
$('#switchView').onclick=()=>{illustrated=!illustrated;syncLandmarkView(false);show()}
$('#returnScene').onclick=()=>reset()
"""+s[b:]
s=s.replace('  const landmarks=e.points','  const landmarks=e.points')
s=s.replace('全屏观看','全屏观看')
s=s.replace('   <img class="landmarkPhoto"',"""   ${mode==='model'?'<button class="entry" data-camera="'+page+'"><span>近看'+label+'</span>'+icon('cube')+'</button>':''}
   <img class="landmarkPhoto" """)
s=s.replace(" if(button.dataset.i!=null){modal.close();go(+button.dataset.i)}",""" if(button.dataset.camera!=null){
  const id=+button.dataset.camera
  closeup(id,eras[index].points[id][2])
 }
 else if(button.dataset.i!=null){modal.close();go(+button.dataset.i)}""")
p.write_text(s)
