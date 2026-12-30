import {T,root,group as G,mesh,box as B,cyl as C,orb as O,ring,quad,geom,sheet,canvas,flat,shadowTexture,pi,updates} from './core.js'

// Local +z is the entrance. The side jazz-club door opens towards world +z.
const steel=0x342c3b,ash=0x584452,violet=0x603a4e,cap=0x343144,rose=0x81474e
const copper=0xab735c,stone=0xa78580,gilt=0xd9a052,iron=0x251f30,slate=0x535060
const lamp=flat(0xffdc90),cyan=flat(0x78f6ff),pink=flat(0xff5eb3)
const sides=[-1,1]
const light=(color,opacity)=>flat(color,{map:shadowTexture(),blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity})
const amber=light(0xff9437,.42),violetLight=light(0xf436ba,.38),blueLight=light(0x00a4ff,.42)
const posters=[]
function cabaret(n){
 if(posters[n])return posters[n]
 const map=canvas(256,416,(c,w,h)=>{
  const gradient=c.createLinearGradient(0,0,w,h)
  gradient.addColorStop(0,['#351b31','#18405b','#4f293e','#641b39'][n])
  gradient.addColorStop(1,'#1c112d')
  c.fillStyle=gradient;c.fillRect(0,0,w,h)
  function fill(color,path){
   c.fillStyle=color;c.fill(new Path2D(path))
  }
  if(n===0||n===1||n===3){
   const right=n===0
   fill(right?'#ae194b':'#9f2367','M0 416 L0 103 L216 0 L83 416 Z')
   fill(right?'#246875':'#42717b','M44 416 L256 129 L256 311 L231 416 Z')
   fill('#38183b','M53 0 L102 0 L212 416 L162 416 Z')
   c.save();c.translate(130,198);c.rotate(n===3?-.1:right?.15:-.15);c.scale(1.12,1.12)
   fill('#ffe5a4','M-84 -108 Q-14 -65 82 -108 Q78 34 0 100 Q-72 61 -84 -108')
   fill('#c78d79','M0 -81 Q38 -84 82 -108 Q78 34 0 100 L-14 23 L6 25 Z')
   fill('#32112e','M-63 -42 Q-29 -54 -12 -26 Q-50 -20 -63 -42 M15 -26 Q34 -52 63 -42 Q43 -19 15 -26')
   fill('#842343',right?'M-39 26 Q0 54 39 26 Q-5 90 -39 26':'M-29 61 Q0 6 29 61 Q0 47 -29 61')
   c.restore()
  }else{
   fill('#a64455','M0 51 L241 0 L156 416 L37 416 Z')
   fill('#265478','M0 382 L249 152 L256 351 L0 416 Z')
   fill('#fde8af','M44 75 L212 106 L140 223 L122 223 Z M124 216 L139 216 L129 321 L172 341 L72 330 L115 318 Z')
   fill('#861c59','M87 125 L183 141 L136 202 Z')
   fill('#ff9651','M114 68 L124 60 L169 158 L164 163 Z')
  }
  c.strokeStyle='#d69465';c.lineWidth=5;c.strokeRect(6,6,244,404)
 })
 return posters[n]=flat(0xffffff,{map})
}
const foyer=flat(0xffffff,{map:canvas(256,256,(c,w,h)=>{
 const g=c.createRadialGradient(132,77,6,119,112,168)
 g.addColorStop(0,'#fffacb');g.addColorStop(.24,'#ffd879');g.addColorStop(.78,'#b15c32');g.addColorStop(1,'#55312c')
 c.fillStyle=g;c.fillRect(0,0,w,h)
 c.fillStyle='#6f3528';c.fillRect(122,0,10,41)
 c.fillStyle='#fffdd6';c.beginPath();c.arc(127,60,25,0,2*pi);c.fill()
 c.fillStyle='#5d3327aa';c.fillRect(0,211,w,11)
 for(let i=0;i<13;i++)c.fillRect(i*21,215,6,50)
 c.fillStyle='#fff4b338';c.fill(new Path2D('M122 0 L179 0 L49 256 L0 256 Z'))
})})
function framed(g,x,y,z,w,h,n){
 B(g,iron,x,y,z,w+.106,h+.119,.09)
 B(g,copper,x,y,z+.049,w+.044,h+.044,.022)
 sheet(g,cabaret(n),x,y,z+.063,w,h)
}
function edge(g,c,a,b,w=.047){
 const x=a.map((p,i)=>b[i]-p)
 const bar=B(g,c,...a.map((p,i)=>(p+b[i])*.5),w,Math.hypot(...x),w)
 bar.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(...x).normalize())
}
function facet(g,c,a,b,d){
 const geometry=geom([...a,...b,...d],[0,1,2])
 mesh(g,geometry,c)
}
// A folded copper roof with alternating facets and seams that meet at ridges.
function roof(g){
 const pitch=[[-2.87,3.83],[-2.27,3.513],[-1.64,4.18],[-1.12,3.79],[0,4.825],[1.12,3.79],[1.64,4.18],[2.27,3.513],[2.87,3.83]]
 for(let i=0;i<pitch.length-1;i++){
  const [x,u]=pitch[i],[y,v]=pitch[i+1]
  const front1=[x,u,.634],front2=[y,v,.634],back1=[x,u-.385,-1.456],back2=[y,v-.385,-1.456]
  quad(g,i%2?cap:slate,front1,front2,back2,back1)
  quad(g,i%2?ash:violet,[x,2.622,.634],[y,2.622,.634],front2,front1)
  quad(g,steel,[y,2.57,-1.456],[x,2.57,-1.456],back1,back2)
  edge(g,stone,front1,front2,.058)
  edge(g,steel,front1,back1,.059)
  for(let j=1;j<=3;j++){
   const q=j/4,X=x+(y-x)*q,Y=u+(v-u)*q
   edge(g,steel,[X,Y,.634],[X,Y-.385,-1.456],.017)
  }
 }
 for(const s of sides){
  const f=G(g,s*2.87,0,0,s*pi/2)
  const q=[s*.634,3.83,.001],r=[-s*1.456,3.445,.001]
  const p=s===1?[q,r]:[r,q]
  quad(f,violet,[p[0][0],2.445,0],[p[1][0],2.445,0],p[1],p[0])
  edge(f,steel,q,r,.065)
  C(g,iron,s*1.64,4.38,.615,.057,.53,.022,8)
  O(g,gilt,s*1.64,4.661,.615,.057,.082,.057,8)
 }
}
// Tapered projecting blades cast angular shadows over the entrance.
function blade(g,x,top,width,z,lean){
 const base=1.26,a=[x-width/2,base,z],b=[x+width/2,base,z],p=[x+lean,top,z+.051]
 const a0=[a[0],base,.52],b0=[b[0],base,.52],p0=[p[0],top-.18,.519]
 facet(g,rose,a,b,p)
 quad(g,steel,b,b0,p0,p)
 quad(g,ash,a,p,p0,a0)
 edge(g,copper,a,p,.041);edge(g,steel,b,p,.069)
}
function vestibule(g,x,w,count){
 const bay=w/count
 B(g,iron,x,.878,.645,w+.102,1.459,.083)
 for(let j=0;j<count;j++){
  const u=x-w*.5+(j+.5)*bay
  sheet(g,foyer,u,.944,.695,bay-.036,1.041)
  B(g,copper,u,.372,.713,bay-.021,.218,.049)
  B(g,iron,u,1.217,.721,bay,.032,.042)
  B(g,iron,u+bay*.5,.917,.717,.049,1.274,.08)
  if(count>2)B(g,gilt,u+bay*.256,.692,.777,.023,.194,.03)
 }
 sheet(g,amber,x,.906,.764,w*1.45,1.716)
}
function jazz(g){
 const f=G(g,-2.876,0,-.383,-pi/2)
 B(f,steel,0,.893,.017,1.841,1.778,.051)
 const dark=0x232130
 for(let j=0;j<3;j++)B(f,j===2?0x7f506b:ash,0,.033+j*.059,.153-j*.042,1.706-j*.06,.066,.296-j*.066)
 B(f,dark,0,.887,.094,1.363,1.392,.128)
 C(f,dark,0,1.454,.093,.678,.124,.678,28).rotation.x=pi/2
 ring(f,copper,0,1.443,.174,.789,.078,0,0,pi,32)
 ring(f,pink,0,1.443,.248,.733,.025,0,0,pi,32)
 ring(f,cyan,0,1.443,.205,.598,.019,0,0,pi,32)
 for(const k of sides){
  B(f,violet,k*.256,.723,.166,.493,1.061,.042)
  B(f,0x46305c,k*.256,.793,.195,.377,.664,.021)
  B(f,iron,k*.78,.812,.101,.167,1.456,.177)
  B(f,pink,k*.732,.899,.237,.038,1.124,.044)
  B(f,gilt,k*.055,.709,.224,.026,.178,.044)
 }
 edge(f,cyan,[-.178,1.641,.215],[.278,1.78,.215],.053)
 for(const k of sides){
  const u=.05+k*.228
  B(f,cyan,u,1.521+k*.069,.215,.039,.408,.044)
  O(f,cyan,u-.083,1.33+k*.069,.217,.106,.073,.031,12).rotation.z=.43
 }
 sheet(f,blueLight,0,1.574,.264,1.622,1.333)
 sheet(f,violetLight,0,.745,.274,1.841,1.45)
 sheet(f,violetLight,0,.189,.14,1.562,.456,0,-pi/2)
 for(let j=-1;j<=1;j++){
  const x=j*.54
  B(f,iron,x,2.78,.032,.346,.784,.055)
  sheet(f,foyer,x,2.78,.068,.273,.677)
  B(f,iron,x,2.78,.082,.022,.719,.034)
  B(f,copper,x,2.498,.094,.375,.059,.062)
 }
}
export function theatre(){
 const g=G(root,11.84,0,-2.5,pi/2)
 B(g,steel,0,1.36,-.416,5.75,2.72,2.079)
 B(g,iron,0,.112,-.416,5.921,.224,2.179)
 B(g,cap,0,1.456,-.416,5.879,.116,2.173)
 B(g,copper,0,1.501,-.416,5.88,.015,2.191)
 for(let j=0;j<4;j++){
  const z=1.173-j*.073
  B(g,stone,0,.039+j*.079,z,2.42-j*.089,.079,.984-j*.155)
  B(g,steel,0,.022+j*.079,z+.492-j*.0775,2.424-j*.089,.028,.016)
 }
 roof(g)
 vestibule(g,0,1.942,4)
 for(const s of sides){
  vestibule(g,s*2.173,.899,2)
  for(const x of [.995,1.506,2.766]){
   B(g,ash,x*s,.876,.782,.187,1.307,.345)
   B(g,stone,x*s,.26,.788,.228,.293,.367)
   B(g,copper,x*s,1.33,.791,.225,.057,.371)
  }
  framed(g,s*1.251,.829,.757,.284,.642,s>0?2:0)
  blade(g,2.716*s,4.061,.368,.831,.179*s)
  blade(g,1.572*s,4.352,.309,.946,.062*s)
  blade(g,.677*s,3.879,.285,.973,.21*s)
  const bay=G(g,2.178*s,0,.715)
  B(bay,steel,0,2.412,.021,1.115,1.841,.23)
  framed(bay,0,2.436,.164,.823,1.476,s===1?2:1)
  for(let j=0;j<3;j++)B(bay,copper,0,1.542+j*.055,.182,1.092,.021,.061)
  for(let j=0;j<3;j++){
   const x=s*(.85+.235*j)
   B(g,iron,x,2.423,.722,.154,1.431,.172)
   sheet(g,foyer,x,2.483,.812,.107,1.093)
  }
  const rear=G(g,0,0,-1.459,pi)
  for(let j=0;j<4;j++){
   const x=s*(.451+j*.631)
   for(const y of [.874,2.156]){
    B(rear,iron,x,y,.016,.391,.871,.061)
    if(j%2===0)sheet(rear,foyer,x,y,.052,.29,.711)
    B(rear,copper,x,y,.063,.023,.755,.028)
    B(rear,ash,x,y-.414,.062,.452,.076,.085)
   }
  }
 }
 B(g,steel,0,2.957,.866,1.299,2.934,.516)
 facet(g,ash,[-.649,4.417,1.122],[.649,4.417,1.122],[0,4.972,1.122])
 for(const s of sides){
  const peak=[0,4.972,1.122],corner=[s*.649,4.417,1.122]
  const back=[s*.649,4.161,.578],ridge=[0,4.814,.578]
  if(s>0)quad(g,steel,peak,corner,back,ridge)
  else quad(g,steel,corner,peak,ridge,back)
  edge(g,copper,peak,corner,.057)
  edge(g,copper,corner,[s*.649,1.485,1.122],.052)
  edge(g,gilt,[0,2.79,1.148],[s*.548,1.91,1.148],.048)
  edge(g,copper,[0,4.769,1.148],[s*.43,4.389,1.148],.032)
 }
 framed(g,0,3.528,1.173,.874,1.483,3)
 for(let i=-4;i<=4;i++){
  const height=.772-Math.abs(i)*.143
  B(g,lamp,.116*i,1.861+height/2,1.151,.087,height,.038)
 }
 B(g,iron,0,1.537,1.07,3.533,.167,1.055)
 B(g,copper,0,1.632,1.07,3.648,.044,1.137)
 B(g,gilt,0,1.495,1.591,3.557,.033,.047)
 for(let j=-15;j<=15;j++)O(g,lamp,j*.111,1.572,1.604,.033,.033,.024,6)
 for(const s of sides){
  const logo=G(g,s*.216,1.879,1.467)
  logo.rotation.z=s*.201
  framed(logo,0,0,.019,.363,.509,s===1?0:1)
  for(let j=0;j<7;j++)O(g,lamp,s*1.778,1.557,.751+j*.129,.027,.029,.026,6)
  sheet(g,amber,s*2.135,.025,1.053,1.425,1.177,0,-pi/2)
 }
 sheet(g,amber,0,.329,1.031,2.255,.814,0,-pi/2)
 jazz(g)
 const side=G(g,2.88,0,-.407,pi/2)
 for(let j=-1;j<=1;j++){
  for(const y of [.921,2.439]){
   B(side,iron,.557*j,y,.016,.386,.975,.046)
   sheet(side,foyer,.557*j,y,.051,.291,.839)
   B(side,iron,.557*j,y,.089,.026,.859,.034)
   B(side,copper,.557*j,y-.476,.099,.406,.052,.091)
  }
 }
 // Fluctuation of the neon transformer, independent from the foyer.
 updates.push(t=>{
  pink.color.setHex(0xff5eb3).multiplyScalar(.931+.069*Math.cos(t*5.21)+.017*Math.sin(t*24.7))
  cyan.color.setHex(0x78f6ff).multiplyScalar(.92+.083*Math.sin(t*4.11))
 })
}
