import {T,live,updates,root,group as G,box as B,orb as O,cyl as C,mesh,ring,rod,wire,flat,hearth,pi,tau,cos,sin,rand,pick,shadowTexture,sheet,ao} from './core.js'
const gold=0xd9a052,wood=0x583625,bronze=0x34271d,light=hearth(0xffc977),blue=flat(0x7ecaff)
const mist=flat(0xffaa38,{map:shadowTexture(),transparent:true,opacity:.31,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})
const glow=flat(0x4989ff,{map:shadowTexture(),transparent:true,opacity:.51,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})
const sides=[-1,1]
export function linden(g){
 const colors=[0x1d422f,0x233d2c,0x365737,0x3e5d39,0x41663e,0x305449,0x39594e]
 C(g,0x364128,0,.501,0,1.524,.083,1.52,40)
 ring(g,0x827263,0,.516,0,1.556,.079,pi/2,0,tau,64)
 C(g,wood,0,1.71,0,.435,2.785,.279,14)
 // The branches share a twisting, buttressed trunk. Narrow twigs support small, wind-stirred leaves.
 const leaves=[]
 for(let k=0;k<13;k++){
  const a=k*2.399,f=G(g,0,0,0,a),r=rand(1.34,2.61),h=rand(4.3,5.26)-.53*(r-1.43)
  const p=[[1.45,.493,-.18],[.701,.684,.013],[.358,1.075,.198],[.247,1.72,.115],[.331,2.255,-.171],[r*.61,h-.93,-.164],[r,h,0]]
  const path=new T.CatmullRomCurve3(p.map(v=>new T.Vector3(...v)))
  const geo=new T.TubeGeometry(path,32,1,8,false),pts=geo.attributes.position
  const v=new T.Vector3()
  for(let j=0;j<pts.count;j++){
   const u=Math.floor(j/9)/32,anchor=path.getPointAt(u)
   const size=.024+.179*Math.pow(sin(pi*u),.82)
   v.fromBufferAttribute(pts,j).sub(anchor).multiplyScalar(size).add(anchor)
   pts.setXYZ(j,v.x,v.y,v.z)
  }
  geo.computeVertexNormals()
  mesh(f,geo,pick([wood,0x493425,0x563c28,0x664632]))
  for(let i=0;i<5;i++){
   const A=i*2.4,X=r+.566*cos(A),Z=.533*sin(A),Y=h+rand(.02,.54)
   rod(f,wood,[r*.71,h-.665,-.155],[X,Y,Z],.075,.029)
   for(let j=0;j<69;j++){
    const alpha=2.4*j,dy=rand(-1,1),D=Math.sqrt(1-dy*dy)*rand(.213,.631)
    const x=X+D*cos(alpha),z=Z+D*sin(alpha)
    leaves.push([x*cos(a)+z*sin(a),Y+.398*dy,z*cos(a)-x*sin(a),pick(colors),rand(.107,.234)])
   }
  }
  for(let j=0;j<8;j++)O(f,pick([0x62773c,0x484c26,0x656333,0x7675b4]),rand(.8,1.437),.567,rand(-.29,.28),.084,.074,.091,6)
  if(k%4!==3){
   const x=r*.94,y=h-rand(1.013,1.735)
   C(f,bronze,x,(y+h)*.5,0,.012,h-y,.012,6)
   const lamp=G(f,x,y,0)
   C(lamp,light,0,0,0,.114,.249,.142,8)
   C(lamp,bronze,0,.175,0,.173,.118,.041,8)
   C(lamp,bronze,0,-.146,0,.095,.044,.139,8)
   for(let j=0;j<4;j++){
    const t=j*pi/2
    rod(lamp,bronze,[.113*sin(t),-.14,.113*cos(t)],[.143*sin(t),.14,.143*cos(t)],.014)
   }
   for(const b of [0,pi/2])sheet(lamp,mist,0,0,0,1.46,1.46,b)
  }
  if(k%2===0){
   const pts=[]
   for(let j=0;j<=13;j++){
    const t=j/13,x=.3+(r-.332)*t,y=1.397+(h-1.7)*t+.154*sin(t*12+a)
    const p=[x,y,.194*cos(a+t*16)]
    pts.push(p)
    O(f,blue,...p,rand(.019,.043),.032,.032,6)
    if(j%3===0)sheet(f,glow,...p,.47,.47,.27)
   }
   wire(f,0x395085,pts,.009,19,4)
  }
 }
 for(let j=0;j<80;j++){
  const t=j/79,a=t*14,D=.49+.053*cos(13*t)
  const p=[D*sin(a),.672+t*2.14,D*cos(a)]
  O(g,blue,...p,.024,.028,.026,6)
  if(j%4===0)sheet(g,glow,...p,.337,.337,a)
 }
 const geometry=new T.IcosahedronGeometry(1,0)
 geometry.userData.merged=true
 const m=live(new T.InstancedMesh(geometry,foliage,leaves.length)),dummy=new T.Object3D()
 const tint=new T.Color()
 leaves.forEach(([x,y,z,c,s],i)=>{
  dummy.position.set(x,y,z);dummy.rotation.set(i,.7*i,1.7*i)
  dummy.scale.set(s,.62*s,.92*s)
  dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);m.setColorAt(i,tint.set(c))
 })
 m.receiveShadow=true;m.castShadow=true;g.add(m)
}
import {U} from './core.js'
const foliage=new T.MeshLambertMaterial()
foliage.onBeforeCompile=s=>{
 s.uniforms.time=U.time
 s.vertexShader='uniform float time;\n'+s.vertexShader.replace('#include <begin_vertex>',`
 #include <begin_vertex>
 vec3 center=instanceMatrix[3].xyz;
 transformed.x+=.097*sin(time*1.71+center.z*1.76+center.x)+.033*sin(time*4.41+center.y*16.);
 `)
}
const panes=[0xffc264,0xfd9841,0x6ebfaf,0xffde98,0xc55a37,0xffca77,0x50a4a9].map(c=>{
 const m=flat(c)
 m.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec3 glassP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nglassP=position;')
  sh.fragmentShader='varying vec3 glassP;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 p=glassP;
    float ripple=sin(25.*p.z+1.7*sin(17.*p.x))*cos(30.*p.y+.91*sin(31.*p.z));
    float grain=fract(sin(dot(floor(p*72.),vec3(.37,1.82,4.55)))*182.73);
    outgoingLight*=.98+.28*ripple+.26*grain+.56*(1.-p.y*.42);
    outgoingLight+=vec3(1.,.61,.25)*pow(max(0.,dot(normalize(p),normalize(vec3(.62,.53,.53)))),18.);
    #include <opaque_fragment>`)
 }
 return m
})
export function cupola(g){
 C(g,wood,0,1.41,0,2.12,2.82,2.12,40)
 const d=G(g,0,2.83,0)
 for(let j=0;j<24;j++){
  const a=tau*j/24
  const f=G(d,0,0,0,a)
  for(let k=0;k<8;k++){
   const lower=k*.181,upper=lower+.18
   const section=new T.SphereGeometry(2.143,3,3,a,.26,pi/2-upper,upper-lower)
   const glass=panes[k===0?(j%3===0?2:1):k===1?(j%2?3:0):k===4?(j%2?4:1):k===6?5:(j+k)%3===2?5:3]
   mesh(d,section,glass)
  }
  wire(f,bronze,Array.from({length:12},(_,k)=>[0,2.159*sin(k*.132),2.159*cos(k*.132)]),.022,12,5)
  if(j%2===0){
   for(const s of sides)wire(f,bronze,[[0,.018,2.143],[s*.245,.458,2.095],[s*.536,.693,1.971]],.017)
  }
 }
 for(let i=0;i<9;i++){
  const a=i*.181
  ring(d,bronze,0,2.15*sin(a),0,2.152*cos(a),i===0?.09:.025,pi/2,0,tau,64)
 }
 C(d,bronze,0,2.108,0,.39,.246,.283,18)
 C(d,light,0,2.286,0,.244,.192,.231,14)
 C(d,bronze,0,2.529,0,.338,.298,.066,16)
 O(d,gold,0,2.701,0,.082)
 for(let k=0;k<12;k++){
  const f=G(g,0,0,0,k*pi/6)
  C(f,light,0,2.088,2.092,.386,.094,.386,18).rotation.x=pi/2
  B(f,light,0,1.43,2.095,.766,1.343,.091)
  ring(f,bronze,0,2.078,2.144,.387,.042,0,0,pi,24)
  for(const s of sides){
   B(f,bronze,s*.132,1.588,2.163,.031,1.622,.046)
   B(f,gold,s*.445,1.471,2.084,.116,2.72,.161)
  }
  B(f,wood,0,2.055,2.166,.818,.05,.053)
  B(f,bronze,0,1.651,2.166,.818,.061,.042)
  for(let j=-3;j<=3;j++)C(f,bronze,j*.121,.566,2.26,.021,.612,.021,6)
 }
 for(const y of [.269,.874,2.585,2.726])ring(g,gold,0,y,0,y<1?2.29:2.16,.054,pi/2,0,tau,64)
}
