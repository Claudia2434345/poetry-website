import {embers} from './embers.js'
import {finishSculptures} from './sculpt.js'
import {rain} from './rain.js'
import {trainX} from './railway.js'
import {stops,shot,closeup,rear} from './route.js'
import {v,root,updates,batch,reseed,U} from './core.js'
import {draw,camera,renderer,ctl,resize as size,lighting} from './render.js'
import {city} from './city.js'
export function viewer(reduced,onChapter,onLandmarkView,onPick){
 let active=false,frame,t=0,last=0,era=-1,dirty=true
 ctl.reduced=reduced
 const axis=v(0,1,0)
 const gl=renderer.getContext()
 let fence,flight,savedView,detail,sim=0
 let searchPins=null
 const sparks=embers()
 function illuminate(id){
  if(!reduced&&searchPins)sparks.light(landmarkPoint(id),t)
 }
 let spinning=false,preferred=spinning
 const rotateButton=document.querySelector('#rotate')
 function spin(on){
  spinning=on;dirty=true
  rotateButton.setAttribute('aria-pressed',String(on))
  const label=on?'暂停旋转':'自动旋转'
  rotateButton.querySelector('span').textContent=label
  rotateButton.title=label
  rotateButton.setAttribute('aria-label',label)
  rotateButton.querySelector('path').setAttribute('d',on?'M8 5v14M16 5v14':'M21 12a9 7 0 1 1-3-5M18 3v5h-5')
 }
 // Double click / double tap is a reversible visit to a closer view.
 // A tour or a tracked subject keeps moving underneath the optical zoom.
 let previous,tween,lastTap,waitPick
 function clearZoom(){
  clearTimeout(waitPick)
  lastTap=null
  if(previous){
   camera.zoom=previous.pose.zoom
   camera.updateProjectionMatrix()
  }
  previous=tween=null
 }
 function toggleZoom(x,y){
  clearTimeout(waitPick)
  if(!active||document.querySelector('dialog[open]'))return
  ctl.clearMotion()
  const from=ctl.pose(),returning=!!previous
  if(!returning){
   previous={pose:from,spinning,exploring:body.classList.contains('explore'),guided:!!(flight||detail)}
   spin(false)
   body.classList.add('explore')
  }
  const to=returning?previous.pose:previous.guided?{zoom:from.zoom*2}:ctl.closePose(x,y)
  tween={from,to,returning,start:performance.now()}
  advanceZoom(tween.start)
 }
 function advanceZoom(now){
  if(!tween)return
  const {from,to,start,returning}=tween
  const f=reduced?1:Math.min(1,Math.max(0,(now-start)/400))
  ctl.blendPose(from,to,f*f*(3-2*f),previous.guided)
  dirty=true
  if(f===1){
   tween=null
   if(returning){
    body.classList.toggle('explore',previous.exploring)
    spin(previous.spinning)
    previous=null
   }
  }
 }
 function rotate(){
  clearZoom()
  if(detail)reset()
  setLandmarkView(false)
  stop()
  preferred=!spinning
  spin(preferred)
 }
 const tourButton=document.querySelector('#tour')
 function showTour(on){
  tourButton.setAttribute('aria-pressed',String(on))
  const label=on?'停止巡游':'镜头巡游'
  tourButton.querySelector('span').textContent=label
  tourButton.title=label
  tourButton.setAttribute('aria-label',label)
  tourButton.querySelector('path').setAttribute('d',on?'M7 5v14M17 5v14':'M7 4l12 8-12 8z')
 }
 showTour(false)
 const body=document.body
 function detailView(id,label){
  clearZoom()
  setLandmarkView(false)
  stop();spin(false)
  ctl.frame(false)
  camera.zoom=1
  detail={id,at:t}
  document.querySelector('#detailTitle').textContent=label
  const swan=document.querySelector('#nearSwan')
  swan.hidden=era!==3||![3,-1,6].includes(id)||!!searchPins
  swan.textContent=id===6?'回到石桥':'近看天鹅'
  swan.onclick=()=>id===6?detailView(3,'林间石桥'):detailView(6,'天鹅一家')
  body.classList.add('detail','explore')
  dirty=true
 }
 function follow(){
  const {aim,bearing,elevation,distance}=closeup(era,detail.id,sim,t-detail.at)
  const r=distance*Math.max(1,(era===2&&detail.id===0?.593:.86)/camera.aspect),l=r*Math.cos(elevation)
  ctl.target.set(...aim)
  camera.position.set(l*Math.sin(bearing),r*Math.sin(elevation),l*Math.cos(bearing)).add(ctl.target)
  camera.view.offsetY=searchPins?innerHeight*.092:0
  camera.view.offsetX=0
  camera.updateProjectionMatrix()
  ctl.update()
 }
 function stop(){
  if(detail){
   detail=null;body.classList.remove('detail');dirty=true
  }
  if(!flight)return
  dirty=true
  flight=null
  document.body.classList.remove('cinema')
  onChapter(-1)
  renderer.domElement.style.opacity=''
  camera.view.offsetX=0
  camera.updateProjectionMatrix()
  showTour(false)
 }
 function tour(){
  clearZoom()
  if(detail)reset()
  setLandmarkView(false)
  if(flight){reset();return}
  spin(false)
  document.body.classList.add('explore')
  document.body.classList.add('cinema')
  ctl.frame(false)
  camera.zoom=1
  flight={at:t,last:-1}
  dirty=true
  showTour(true)
 }
 function travel(){
  const elapsed=t-flight.at
  const chapter=Math.floor(elapsed/12)
  if(chapter>=3){
   reset()
   document.body.classList.remove('explore')
   return
  }
  if(flight.last!==chapter){
   flight.last=chapter
   onChapter(chapter)
  }
  const u=(elapsed%12)/12
  const {aim,bearing,elevation,distance}=shot(era,chapter,u,sim)
  const radius=distance*Math.max(1,.94/camera.aspect)
  const lateral=radius*Math.cos(elevation)
  ctl.target.set(...aim)
  camera.position.set(lateral*Math.sin(bearing),radius*Math.sin(elevation),lateral*Math.cos(bearing)).add(ctl.target)
  camera.view.offsetY=innerHeight*.019
  camera.view.offsetX=0
  camera.updateProjectionMatrix()
  renderer.domElement.style.opacity=String(Math.min(1,.08+u*26,.08+(1-u)*26))
  ctl.update()
 }
 const projection=v()
 function landmarkPoint(id){
  projection.set(...(id===4?rear[era]:stops[era][id]))
  if(era===4&&id===1)projection.x=trainX(sim)
  if(era===5&&id===2)projection.applyAxisAngle(axis,sim*.17)
  if(id===0)projection.y=[3.2,2.84,3.28,2.58,1.9,4.31][era]
  return projection
 }
 // Also accept clicks on the visible 3D objects, not only on their stars.
 // Compare the picked surface to the footprints of the current five motifs.
 const bounds=[
  [2,3.1,3.3,1.9,3.2],[2.2,3.3,2.3,2.3,3.3],[1.85,3.7,2.7,2.65,3.55],
  [2.85,1.55,3.05,2.42,3.75],[1.8,2.4,3.6,2.55,3.4],[1.92,3.58,1.56,3.23,3.14]
 ]
 function pickedLandmark(x,y){
  if(!searchPins||detail)return -1
  const surface=ctl.pick(x,y)
  if(!surface)return -1
  let best=-1,score=1
  bounds[era].forEach((radius,id)=>{
   const p=landmarkPoint(id)
   const d=Math.hypot(p.x-surface.x,p.z-surface.z)/radius
   if(d<score&&surface.y<=p.y+radius*1.65){best=id;score=d}
  })
  return best
 }
 function projectPins(){
  if(searchPins){
   if(detail)return
   const points=[]
   for(let id=0;id<5;id++){
    landmarkPoint(id).project(camera)
    points.push({x:(projection.x+1)*innerWidth*.5,y:(1-projection.y)*innerHeight*.5,z:projection.z})
   }
   searchPins(points)
   return
  }
  const pins=document.querySelectorAll('#markers button')
  pins.forEach((pin,k)=>{
   pin.hidden=Boolean(flight||detail)
   if(pin.hidden)return
   projection.set(...stops[era][k])
   if(k===0)projection.y=[1.32,.77,1.63,.73,.66,1.02][era]
   if(era===2&&k===0)projection.set(.55,1.63,.62)
   if(era===3&&k===1)projection.y=1.67
   if(era===5&&k===2)projection.applyAxisAngle(axis,sim*.17)
   if(era===4&&k===1)projection.x=trainX(sim)
   projection.project(camera)
   pin.hidden=projection.z>1||projection.z<0||Math.abs(projection.x)>.96||Math.abs(projection.y)>.83||projection.y<-.69
   pin.style.left=(projection.x+1)*50+'%'
   pin.style.top=(1-projection.y)*50+'%'
  })
 }
 function frameScene(landmarks=false){
  const aspect=innerWidth/innerHeight,mobile=aspect<1.1
  camera.zoom=1
  const dock=document.querySelector('#dock').getBoundingClientRect()
  const compact=innerHeight<570
  const inset=mobile?-.031:Math.min(.094,Math.max(.063,(innerHeight-dock.top)/innerHeight-.051))
  const radius=Math.max(mobile?99:(compact?82:72.5),(mobile?93:123)/aspect)
  ctl.maxDistance=radius*1.4
  camera.far=Math.max(135,ctl.maxDistance+30)
  camera.setViewOffset(innerWidth,innerHeight,mobile?0:-innerWidth*.106,innerHeight*(inset+(landmarks&&!mobile?.035:0)),innerWidth,innerHeight)
  ctl.target.set(-1,landmarks?1.45:.86,-1)
  const angle=landmarks?v(27,31,36):v(32,21.4,33)
  camera.position.copy(ctl.target).add(angle.normalize().multiplyScalar(landmarks&&!mobile?radius*1.10:radius))
  ctl.frame(true)
  dirty=true
 }
 function search(callback){
  clearZoom()
  sparks.update(t,false)
  searchPins=callback
  if(!callback){reset();return}
  setLandmarkView(false)
  stop();spin(false)
  body.classList.remove('explore')
  ctl.frame(false)
  const aspect=innerWidth/innerHeight
  const distance=Math.max(innerHeight<530?101:86,94/aspect)
  camera.zoom=1
  camera.far=Math.max(135,distance*1.6+28)
  ctl.maxDistance=distance*1.33
  camera.setViewOffset(innerWidth,innerHeight,0,innerHeight*(aspect<1?.026:.051),innerWidth,innerHeight)
  ctl.target.set(-1,1,-1)
  camera.position.copy(ctl.target).add(v(26,31,38).normalize().multiplyScalar(distance))
  ctl.update();dirty=true
 }
 function setLandmarkView(open){
  if(!active||flight)return false
  clearZoom()
  if(open){
   if(savedView)return true
   savedView={position:camera.position.clone(),target:ctl.target.clone(),view:{...camera.view},overview:ctl.overview,spinning}
   spin(false)
   frameScene(true)
  }else if(savedView){
   camera.position.copy(savedView.position)
   ctl.target.copy(savedView.target)
   Object.assign(camera.view,savedView.view)
   camera.updateProjectionMatrix()
   spin(savedView.spinning)
   ctl.clearMotion();ctl.overview=savedView.overview
   savedView=null
   ctl.update()
  }
  onLandmarkView(open)
  return true
 }
 function reset(){
  clearZoom()
  stop()
  savedView=null
  onLandmarkView(false)
  size()
  spin(preferred)
  document.body.classList.remove('explore')
  frameScene()
 }
 function zoom(f){
  takeCamera()
  ctl.dolly(Math.log(f));dirty=true
 }
 ctl.addEventListener('change',()=>{dirty=true})
 const canvas=renderer.domElement
 let cameraPress,touchZoomAt=-Infinity
 function takeCamera(){
  cameraPress=lastTap=null
  clearTimeout(waitPick)
  if(previous?.guided)clearZoom()
  tween=null
  stop()
  spin(false)
  document.body.classList.add('explore')
 }
 canvas.addEventListener('pointerdown',event=>{
  if(event.isPrimary){ctl.clearMotion();cameraPress=[event.pointerId,event.clientX,event.clientY]}
  else takeCamera()
 },true)
 canvas.addEventListener('pointermove',event=>{
  if(cameraPress?.[0]!==event.pointerId||Math.hypot(event.clientX-cameraPress[1],event.clientY-cameraPress[2])<=8)return
  cameraPress=null
  takeCamera()
 },true)
 function clearCameraPress(){cameraPress=null}
 canvas.addEventListener('pointerup',event=>{
  if(event.pointerId!==cameraPress?.[0])return
  clearCameraPress()
  if(event.button!==0)return
  const {clientX:x,clientY:y}=event,now=performance.now()
  if(event.pointerType==='touch'){
   if(lastTap&&now-lastTap.at<330&&Math.hypot(x-lastTap.x,y-lastTap.y)<28){
    lastTap=null
    touchZoomAt=now
    toggleZoom(x,y)
    return
   }
   lastTap={at:now,x,y}
  }
  // Let a double click zoom without also submitting a landmark as a guess.
  if(searchPins&&!detail){
   const id=pickedLandmark(x,y)
   clearTimeout(waitPick)
   if(id>=0)waitPick=setTimeout(()=>{
    if(!document.querySelector('dialog[open]'))onPick(id)
   },335)
  }
 },true)
 canvas.addEventListener('dblclick',event=>{
  event.preventDefault()
  // Some browsers synthesize a mouse double click after touchend.
  if(event.button===0&&performance.now()-touchZoomAt>500)toggleZoom(event.clientX,event.clientY)
 })
 canvas.addEventListener('pointercancel',()=>{clearCameraPress();lastTap=null},true)
 canvas.addEventListener('wheel',takeCamera,{capture:true,passive:true})
 function loop(now){
  if(!active)return
  frame=requestAnimationFrame(loop)
  if(document.hidden||document.querySelector('dialog[open]')){last=now;return}
  if(fence&&gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED)return
  ctl.advance(now)
  advanceZoom(now)
  if(!dirty&&((reduced&&!flight&&!spinning&&!detail)||now-last<24))return
  if(fence){gl.deleteSync(fence);fence=null}
  const delta=Math.min(.25,(now-last)/1000)
  t+=delta;last=now
  if(spinning){
   camera.position.sub(ctl.target).applyAxisAngle(axis,delta*.049).add(ctl.target)
   ctl.update()
  }
  if(!reduced||detail||flight)sim+=delta
  U.cloud.value=-50
  for(const f of updates)f(sim)
  if(flight)travel()
  if(detail)follow()
  sparks.update(t,searchPins&&!detail)
  draw(sim);projectPins();dirty=false
  fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush()
 }
 function start(i){
  if(i!==era){
   root.traverse(o=>{
    if(o.geometry?.userData.merged)o.geometry.dispose()
    if(o.isInstancedMesh)o.dispose()
   })
   root.clear();updates.length=0
   lighting(i);reseed(i);city(i);batch()
   if(i===3)finishSculptures()
   if(i===5)rain()
   era=i;t=0;sim=0
  }
  // A fence from the previous era must not defer the new scene's first frame.
  if(fence){gl.deleteSync(fence);fence=null}
  reset();active=true;last=performance.now()
  cancelAnimationFrame(frame);loop(last)
 }
 return {start,reset,zoom,tour,rotate,detailView,search,illuminate,setLandmarkView,resize(){
  if(!active||!size())return
  if(searchPins&&!detail)search(searchPins)
  else if(previous&&!previous.guided&&!previous.exploring)reset()
  else if(flight||detail||body.classList.contains('explore')){
   ctl.overview=null
   camera.setViewOffset(innerWidth,innerHeight,0,0,innerWidth,innerHeight)
   dirty=true
  }else reset()
 },pause(){clearZoom();stop();active=false;cancelAnimationFrame(frame)}}
}
