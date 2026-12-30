import {T,v} from './core.js'
import {OrbitControls} from './lib/OrbitControls.js'

const clamp=T.MathUtils.clamp

// Sample the already resolved depth buffer only when the user picks a new
// subject. A single pixel includes dynamic subjects (tram, boats, carriages).
export function depthPicker(renderer,source,camera){
 const probe=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
 const scene=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const uv=new T.Vector2(),bytes=new Uint8Array(4)
 const shader=new T.ShaderMaterial({
  uniforms:{zMap:{value:source.depthTexture},point:{value:uv}},
  vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`
    uniform sampler2D zMap;
    uniform vec2 point;
    void main(){
      float z=texture2D(zMap,point).r;
      vec3 rgb=fract(z*vec3(1.,255.,65025.));
      rgb.xy-=rgb.yz/255.;
      gl_FragColor=vec4(rgb,1.);
    }`
 })
 scene.add(new T.Mesh(new T.PlaneGeometry(2,2),shader))
 return (x,y)=>{
  uv.set(x/innerWidth,1-y/innerHeight)
  const prev=renderer.getRenderTarget()
  try{
   renderer.setRenderTarget(probe)
   renderer.render(scene,ortho)
   renderer.readRenderTargetPixels(probe,0,0,1,1,bytes)
  }finally{renderer.setRenderTarget(prev)}
  const z=(bytes[0]+(bytes[1]+bytes[2]/255)/255)/255
  if(z<=0||z>=1)return null
  const hit=v(uv.x*2-1,uv.y*2-1,2*z-1).unproject(camera)
  if(hit.y<-.2||hit.y>11||Math.abs(hit.x+1)>15.3||Math.abs(hit.z+1)>15.3)return null
  return hit
 }
}

// The centre of an off-axis overview is deliberately shifted to make room
// for the caption. Ease that shift out as the model fills the screen.
export class DioramaControls extends OrbitControls{
 constructor(camera,canvas){
  super(camera,canvas)
  this.enableDamping=true
  this.dampingFactor=.20
  this.minDistance=3.1
  this.maxDistance=130
  this.minPolarAngle=.17
  this.maxPolarAngle=Math.PI/2-.125
  this.rotateSpeed=.43
  this.origin=v(-1,1,-1)
  this.clearMotion()
 }
 clearMotion(){
  this._sphericalDelta.set(0,0,0)
  this._panOffset.set(0,0,0)
  this._scale=1
  this.pending=0
  this.anchor=null
  this.pickedAt=-Infinity
  this.tickAt=performance.now()
 }
 _rotateUp(value){
  super._rotateUp(value*.68)
 }
 _pan(dx,dy){
  const zoom=this.object.zoom
  super._pan(dx/zoom,dy/zoom)
 }
 _handleMouseWheel(event){
  this.dolly(clamp(-event.deltaY*.00155,-.34,.34),event.clientX,event.clientY)
 }
 _handleMouseDownDolly(event){
  super._handleMouseDownDolly(event)
  this.middle=[event.clientX,event.clientY]
 }
 _handleMouseMoveDolly(event){
  this.dolly((this._dollyStart.y-event.clientY)*.005,...this.middle)
  this._dollyStart.y=event.clientY
 }
 _handleTouchMoveDolly(event){
  const p=this._getSecondPointerPosition(event)
  const span=Math.hypot(p.x-event.pageX,p.y-event.pageY)
  if(span>5&&this._dollyStart.y>5){
   this.dolly(Math.log(span/this._dollyStart.y),(p.x+event.pageX)/2,(p.y+event.pageY)/2,true)
  }
  this._dollyStart.y=span
 }
 dolly(amount,x,y,direct=false){
  if(!Number.isFinite(amount)||!amount)return
  const now=performance.now()
  if(x==null){
   this.anchor=null
  }else if(now-this.pickedAt>270||Math.hypot(x-this.px,y-this.py)>52){
   this.anchor=this.pick(x,y)
   // The gap between two figures, a spoke or an arch may expose a building
   // on the other side of the square. Keep the current plane in close-ups.
   const radius=this.getDistance()
   if(radius<24&&(!this.anchor||this.anchor.distanceTo(this.object.position)>radius*1.33)){
    const ray=v(2*x/innerWidth-1,1-2*y/innerHeight,.5).unproject(this.object).sub(this.object.position)
    this.anchor=ray.multiplyScalar(radius/ray.dot(this.object.getWorldDirection(v()))).add(this.object.position)
   }
   this.px=x;this.py=y
  }
  this.pickedAt=x==null?-Infinity:now
  if(this.pending*amount<0)this.pending=0
  this.pending=clamp(this.pending+amount,-2.7,2.7)
  if(direct||this.reduced)this.stepZoom(1)
 }
 stepZoom(fraction){
  const cam=this.object,old=this.getDistance()
  const step=Math.abs(this.pending)<.001?this.pending:this.pending*fraction
  this.pending-=step
  const radius=clamp(old*Math.exp(-step),this.minDistance,this.maxDistance)
  if(Math.abs(radius-old)<1e-7){this.pending=0;return}
  const displacement=cam.position.clone().sub(this.target).multiplyScalar(radius/old)
  // Interpolate *both* camera and pivot towards the world-space hit. As
  // distance falls the pivot converges on the roof, face or street itself.
  if(this.anchor)this.target.lerp(this.anchor,1-radius/old)
  if(radius>old&&this.overview){
   const wide=this.overview.radius
   const blend=clamp((radius-Math.max(old,.48*wide))/Math.max(.01,wide-Math.max(old,.48*wide)),0,1)
   this.target.lerp(this.origin,blend)
  }
  cam.position.copy(this.target).add(displacement)
  this.update()
 }
 advance(now){
  const dt=clamp(now-this.tickAt,1,85)
  this.tickAt=now
  if(this.pending)this.stepZoom(1-Math.exp(-dt/65))
  this.update()
 }
 update(dt){
  const changed=super.update(dt)
  if(!this.origin)return changed
  const cam=this.object,r=this.getDistance()
  this.rotateSpeed=.23+.24*T.MathUtils.smoothstep(r,4,48)
  const t=this.target
  const x=clamp(t.x,-15.8,13.8),y=clamp(t.y,.08,9.4),z=clamp(t.z,-15.8,13.8)
  cam.position.x+=x-t.x;cam.position.y+=y-t.y;cam.position.z+=z-t.z
  t.set(x,y,z)
  if(this.overview&&cam.view){
   const {radius,ox,oy}=this.overview
   const weight=T.MathUtils.smoothstep(r/radius,.39,1)
   if(cam.view.offsetX!==ox*weight||cam.view.offsetY!==oy*weight){
    cam.view.offsetX=ox*weight;cam.view.offsetY=oy*weight
    cam.updateProjectionMatrix()
   }
  }
  return changed
 }
 // Keep the camera's elevation and heading as we approach the chosen
 // surface. Store the orbit itself so a second double click can undo a pan
 // or rotation as well as restore a non-default viewing distance.
 pose(){
  const offset=this.object.position.clone().sub(this.target)
  return {target:this.target.clone(),orbit:new T.Spherical().setFromVector3(offset),zoom:this.object.zoom}
 }
 closePose(x,y){
  const pose=this.pose(),radius=pose.orbit.radius
  const hit=this.pick(x,y)
  if(hit&&hit.distanceTo(this.object.position)<radius*1.5)pose.target.lerp(hit,.76)
  pose.orbit.radius=Math.max(this.minDistance,radius/2)
  pose.zoom*=2*pose.orbit.radius/radius
  return pose
 }
 blendPose(from,to,u,guided){
  const camera=this.object
  camera.zoom=from.zoom+(to.zoom-from.zoom)*u
  camera.updateProjectionMatrix()
  if(guided)return
  const a=from.orbit,b=to.orbit
  const delta=b.theta-a.theta
  const theta=a.theta+Math.atan2(Math.sin(delta),Math.cos(delta))*u
  this.target.lerpVectors(from.target,to.target,u)
  camera.position.setFromSphericalCoords(a.radius*(b.radius/a.radius)**u,a.phi+(b.phi-a.phi)*u,theta).add(this.target)
  this.update()
 }
 frame(isOverview){
  this.clearMotion()
  const {offsetX:ox,offsetY:oy}=this.object.view
  this.overview=isOverview?{ox,oy,radius:this.getDistance()}:null
  if(isOverview)this.origin.copy(this.target)
  this.update()
 }
}
