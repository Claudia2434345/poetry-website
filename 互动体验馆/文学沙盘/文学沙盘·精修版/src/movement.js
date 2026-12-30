import {swanFamily} from './swan.js'
import {trainX} from './railway.js'
import {poems} from './poems.js'
import {T,root,live,updates,sheet,pi,tau,sin,cos,group,mesh,flat,box,canvas,rod} from './core.js'

// Billows are drawn as a field of soft, overlapping puffs. The train leaves
// the older puffs behind as it moves, including on its return journey.
const mist=canvas(128,128,c=>{
 const g=c.createRadialGradient(64,64,0,64,64,64)
 g.addColorStop(0,'#fff');g.addColorStop(.44,'#ffffff8a');g.addColorStop(1,'#ffffff00')
 c.fillStyle=g;c.fillRect(0,0,128,128)
})
const air=new T.PointsMaterial({size:1.14,color:0xffedd4,opacity:.205,map:mist,depthWrite:false,transparent:true})
const steam=air.clone()
steam.size=1.46;steam.opacity=.23
const smoke=air.clone()
smoke.size=2.22;smoke.opacity=.225;smoke.color.set(0x584d51)
function cloud(x,y,z,kind,number){
 const geo=new T.BufferGeometry()
 const pts=new T.BufferAttribute(new Float32Array(number*3),3).setUsage(T.DynamicDrawUsage)
 geo.setAttribute('position',pts)
 geo.userData.merged=true
 const puff=live(new T.Points(geo,kind))
 root.add(puff);puff.frustumCulled=false
 const phase=x*4+z
 updates.push(t=>{
  for(let j=0;j<number;j++){
   const u=(j/number+t*(kind===steam?.48:.266))%1
   const age=u*(kind===steam?2.08:3.76)
   const s=phase+j*2.399
   const drift=u*(kind===smoke?2.7:1.65)
   const start=kind===steam?trainX(t-age):0
   // End of the plume spreads with the wind.
   pts.setXYZ(j,x+start+drift*(.63+.53*u)+u*u*.83*cos(s)+.11*sin(t*1.7+u*5+phase),
    y+u*(kind===air?1.99:3.16)+.65*u*u*sin(s),z+u*(u*.9*sin(s*4)+.23*sin(t+u*6)))
  }
  pts.needsUpdate=true
 })
}
export function flue(x,y,z,industrial=false){cloud(x,y,z,industrial?smoke:air,industrial?29:13)}
export function locomotive(){cloud(1.07,3.685,-6.1,steam,22)}

// Flags and leaves use subdivided cloth with one fixed edge.
const banner=flat(0xffffff,{side:T.DoubleSide})
banner.map=canvas(192,96,(c,w,h)=>{
 c.fillStyle='#8e2026';c.fillRect(0,0,w,h)
 c.fillStyle='#ebaf5b';c.fillRect(0,3,w,4);c.fillRect(0,h-7,w,4)
 c.translate(94,48);c.rotate(pi/4);c.fillRect(-18,-18,36,36)
})
// Use the two stanzas of Brockes' poem, in the spelling of the DLK record.
function folio(page){
 const poem=poems[4]
 const map=canvas(768,1024,(c,w,h)=>{
  const paper=c.createLinearGradient(0,0,w,0)
  paper.addColorStop(0,'#c4a27b')
  paper.addColorStop(.12,'#ead3ac')
  paper.addColorStop(.7,'#efddbd')
  paper.addColorStop(1,'#dcc093')
  c.fillStyle=paper;c.fillRect(0,0,w,h)
  c.lineWidth=4;c.strokeStyle='#ac8054';c.strokeRect(35,39,w-70,h-78)
  c.lineWidth=1.5;c.strokeRect(44,48,w-88,h-96)
  c.fillStyle='#5a3220';c.textAlign='center'
  c.font='italic 32px Georgia, serif'
  c.fillText(poem.author,w/2,116)
  c.font='bold 59px Georgia, serif'
  c.fillText(poem.title,w/2,212)
  if(page>=0){
   const lines=poem.stanzas[page]
   c.font='29px Georgia, serif';c.textAlign='left'
   lines.forEach((line,i)=>c.fillText(line,line.length<18?161:83,295+i*38,598))
  }
  if(page!==0){
   c.save()
   c.translate(384,page===1?735:550)
   c.scale(page===1?.64:1,page===1?.64:1)
   for(let i=0;i<72;i++){
    c.rotate(pi/36)
    c.beginPath();c.moveTo(0,116);c.lineTo(0,i%2===0?214:169);c.stroke()
   }
   for(const r of [86,94,108,225]){
    c.beginPath();c.arc(0,0,r,0,tau);c.stroke()
   }
   c.restore()
  }
  c.textAlign='center';c.font='italic 24px Georgia, serif'
  c.fillText(page===0?'I':page===1?'II':'✦',384,949)
 })
 const mat=flat(0xffffff,{map,side:T.DoubleSide})
 if(page===-1)mat.onBeforeCompile=sh=>{
  sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',
   'diffuseColor*=texture2D(map,gl_FrontFacing?vMapUv:vec2(1.-vMapUv.x,vMapUv.y));')
 }
 return mat
}
const paper=folio(-1),pages=[folio(0),folio(1)]
export function verse(leaf,s){
 const page=sheet(leaf,pages[s===1?1:0],s*.84,.396,0,1.616,2.178,0,-pi/2)
 page.castShadow=false
}
function fabric(g,mat,update){
 const geo=new T.PlaneGeometry(1,1,16,6)
 geo.userData.merged=true
 const cloth=live(mesh(g,geo,mat))
 cloth.frustumCulled=false
 const {position,uv}=geo.attributes
 updates.push(t=>{
  for(let j=0;j<position.count;j++)update(position,j,uv.getX(j),uv.getY(j),t)
  position.needsUpdate=true
 })
}
export function pennant(g,offset){
 fabric(g,banner,(pos,j,u,v,t)=>{
  const phase=t*3.9-u*6.5+offset
  pos.setXYZ(j,.68*u,1.895+.32*v+.045*u*sin(phase+.53*v),.119*u*sin(phase+v*.56)+.04*u*cos(t*2.5))
 })
}
export function turnPage(book){
 fabric(book,paper,(pos,j,u,v,t)=>{
  const phase=1-Math.abs((t%16)/8-1)
  const f=Math.min(1,Math.max(0,(phase-.075)/.39))
  const a=.21+(pi-.42)*f*f*(3-2*f)
  const bend=sin(pi*f)*sin(u*pi)*.31
  // Keep the curl above both resting pages. Rotating its vertical lift by
  // cos(a) pushed it under the left page just before landing, exposing text.
  pos.setXYZ(j,u*1.61*cos(a)+bend*sin(a),.421+u*1.61*sin(a)+bend,(.5-v)*2.14)
 })
}

// Autumn foliage in world space.
const leafMat=flat(0xd88d33,{side:T.DoubleSide})
function breeze(){
 const geo=new T.OctahedronGeometry(1)
 geo.userData.merged=true
 const n=88
 const field=live(new T.InstancedMesh(geo,leafMat,n))
 root.add(field);field.frustumCulled=false
 const dummy=new T.Object3D()
 updates.push(t=>{
  for(let j=0;j<n;j++){
   const u=(t*.137+j*.618)%1,angle=j*2.398+t*.24
   const r=2+6.8*Math.abs(sin(j))
   dummy.position.set(r*cos(angle)+.43*sin(j+t*1.6),.12+(1-u)*4.5,r*sin(angle))
   dummy.rotation.set(j+t*2,angle,j+sin(t+j)*1.3)
   const size=.077*sin(pi*u)
   dummy.scale.set(size,size*.41,size*.13)
   dummy.updateMatrix();field.setMatrixAt(j,dummy.matrix)
  }
  field.instanceMatrix.needsUpdate=true
 })
}

// Roof lanterns break up the silhouette of the later city blocks.
export function skylight(parent,x,y,z,w){
 const g=group(parent,x,y,z)
 box(g,0x403838,0,0,0,w,.12,.66)
 for(const side of [-1,1]){
  box(g,0x627581,0,.16,side*.156,w,.035,.4).rotation.x=side*.6
  for(let k=-2;k<=2;k++)rod(g,0x453e3d,[k*w*.24,.27,0],[k*w*.24,.055,side*.34],.021)
 }
 box(g,0xb48758,0,.28,0,w+.055,.038,.053)
}
export function airLife(era){
 if(era===3)swanFamily()
 if(era===2)breeze()
}
