import {clockTower} from './clock.js'
import {strata} from "./strata.js"
import {terrace} from './garden.js'
import {citizens} from './citizens.js'
import {weimar} from './plinth.js'
import {bridge} from './bridge.js'
import {printShop,motorCar,tramDetails} from './workshops.js'
import {linden,cupola} from './landmarks.js'
import {fountain} from './fountain.js'
import {theatre} from './theatre.js'
import {carriage} from './carriage.js'
import {districts} from './districts.js'
import {viaduct,trainX,passenger} from './railway.js'
import {beginWater} from './water.js'
import {landscape} from './landscape.js'
import {airLife,verse,flue,locomotive,turnPage,skylight} from './movement.js'
import {palace,church,instrument,facade,market,fair,river,launch,boulevard,moss,forest,jets} from './craft.js'
// Square town plans. +z is a building's front, 1 unit is about 3 metres.
import {hearth,T,root as R,group as G,box as B,orb as O,cyl as C,ring,rod,rock,ao,rand,pick,pi,tau,sin,cos,live,updates,flat,shadowTexture,sheet} from './core.js'
const stone=0xe2c9a4,ivory=0xffebc9,bronze=0x41605b,ink=0x302d36,oak=0x684232,gold=0xd9a052,red=0x9c4035
const solar=flat(0xffdb87)
solar.onBeforeCompile=sh=>{
 sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`
  float limb=1.-smoothstep(.0,.55,abs(dot(normalize(cross(dFdx(vView),dFdy(vView))),normalize(vView))));
  outgoingLight=vec3(2.35,1.19,.36)+vec3(.25,.5,.71)*limb;
  #include <opaque_fragment>`)
 sh.vertexShader='varying vec3 vView;\n'+sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvView=mvPosition.xyz;')
 sh.fragmentShader='varying vec3 vView;\n'+sh.fragmentShader
}
const lit=hearth(0xffcc78),pale=hearth(0xffebac),pink=flat(0xfb75ae),ice=flat(0x77caff)
import {fortress} from './moon.js'
import {blossom} from './blossom.js'
const halo=flat(0xffb238,{map:shadowTexture(),transparent:true,opacity:.52,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})
let era,night,paving,trim,roof
const around=(n,fn)=>{for(let k=0;k<n;k++)fn(k*tau/n,k)}
const disk=(g,c,y,r,h=.08)=>C(g,c,0,y,0,r,h,r,64)
function glow(g,x,y,z,s=1){
 sheet(g,halo,x,y,z,s,s,.77)
 sheet(g,halo,x,y,z,s,s,-.8)
}
function base(){
 paving=[0xb69779,0xd9d3bf,0xd8ba8e,0x53657a,0xb8a18c,0x606173][era]
 trim=[stone,ivory,ivory,0xbba89b,0xdaa980,0xb49a8b][era]
 roof=[0x43404b,0x485e75,0xc66943,0x273355,0x495263,0x303443][era]
 B(R,0x302931,0,-.84,0,19.94,1.46,19.94)
 B(R,gold,0,-1.36,0,20.04,.045,20.04)
 B(R,0x2a2730,0,-1.59,0,20.1,.22,20.1)
 for(let i=0;i<4;i++){
  const g=G(R,0,0,0,i*pi/2)
  for(let j=0;j<4;j++)for(let k=0;k<28;k++){
   B(g,pick([0x736052,0x66554d,0x534946,0x94806b]),(k-13.5)*.714,-.297-j*.294,9.95,.704,.28,rand(.13,.2))
  }
  for(let k=0;k<40;k++)B(g,trim,(k-19.5)*.5,-.087,9.87,.49,.22,.31)
 }
 B(R,paving,0,-.12,0,20,.23,20)
 for(let i=-12;i<=12;i++)for(let j=-12;j<=12;j++){
  const color=new T.Color(paving).multiplyScalar(rand(.86,1.1)).getHex()
  B(R,color,i*.8,-.023,j*.8,.794,.045,.794)
 }
 disk(R,trim,.02,4.82,.04)
 disk(R,paving,.041,4.61,.025)
 for(const r of [2.18,2.33,3.92,4.5,4.77])ring(R,r===2.18?gold:trim,0,.053,0,r,.026,pi/2,0,tau,96)
 around(32,a=>{const g=G(R,0,.057,0,a);B(g,trim,0,0,3.11,.017,.009,1.55);B(g,gold,0,0,4.2,.13,.012,.13,.785)})
 ao(R,0,.06,0,6,6)
}
import {brick,paneGlass,pitched,hipped,tympanum,sign} from './roofs.js'
function pane(g,x,y,z,w=.32,h=.52,litChance=.5,timber=false){
 const edge=timber?0x493025:trim
 B(g,edge,x,y,z+.019,w+.077,h+.091,.077)
 paneGlass(g,x,y,z+.059,w,h,litChance)
 B(g,edge,x,y-h*.5-.028,z+.071,w+.131,.053,.136)
 if(!timber&&(era===4||era===2||h>.81)){
  B(g,edge,x,y+h/2+.044,z+.057,w+.103,.041,.117)
  B(g,edge,x,y+h/2+.044,z+.112,.056,.097,.042)
 }
}
function shop(x,z,a,w=2.23,floors=2,d=2.08){
 const g=G(R,x,0,z,a),h=floors*.97+.13,half=d/2
 const paint=pick([
  [0x9e4c37,0xd4a374,0xdac7a4,0xb6845c,0x97715f,0x8e6146],
  [0xfff1de,0xebe3cf,0xdeceaf],
  [0xfbd69d,0xf0d8b5,0xeeb988],
  [0xdab58b,0xcdad94,0xb48364,0xe9c79d],
  [0xb5593b,0xb36b55,0xa8583c,0xdbaa82],
  [0x774d50,0x725962,0x7a696c,0x82685e]
 ][era])
 const style=era===0?pick(['volute','volute','gable','timber']):era===3?'timber':
   era===5?'flat':era===1&&rand()<.55?'gable':era===4&&rand()<.3?'gable':'hip'
 const timber=style==='timber',edge=timber?0x492d21:trim
 g.scale.y=rand(.84,1.105)
 B(g,era>=4?brick(paint):paint,0,h/2,0,w,h,d)
 B(g,edge,0,.099,0,w+.095,.177,d+.091)
 for(const s of [-1,1])for(const t of [-1,1])B(g,edge,s*(w/2-.051),h/2,t*half,.119,h,.113)
 for(let j=0;j<floors;j++){
  B(g,edge,0,j*.97+1,0,w+.092,.082,d+.119)
  for(let side=0;side<4;side++){
   const f=G(g,0,0,0,side*pi/2),len=side%2?d:w,r=side%2?w/2:half
   if(!j&&side%2===0){
    const door=G(f,0,0,r+.143)
    B(door,oak,0,.487,0,.496,.914,.142)
    B(door,ink,0,.482,.082,.391,.809,.041)
    paneGlass(door,0,.623,.105,.313,.425,.77)
    for(const k of [-1,1])B(door,oak,k*.084,.256,.111,.137,.243,.037)
    B(door,gold,.129,.394,.134,.037,.039,.042)
    B(door,trim,0,.066,.12,.653,.117,.341)
    continue
   }
   const n=side%2?Math.max(2,Math.round(len/.758)):3
   for(let i=0;i<n;i++){
    const px=len*((i+.5)/n-.5)
    pane(f,px,j*.97+.55,r,era===5?.364:.312,era===5?.611:.499,night?(era===3?.61:.38):.128,timber)
   }
  }
 }
 facade(g,w,d,h,era,paint,timber)
 const c=pick([
  [0x96462f,0x9b4d3a,0x48424a,0x584049,0x783f36],
  [0x40546b,0x526779,0x65778b],
  [0xc46944,0x9e5339,0xb15834],
  [0x28324a,0x473242,0x33415a,0x48373b],
  [0x5a616e,0x444d5b,0x644841],
  [0x303341,0x474652]
 ][era])
 B(g,edge,0,h-.069,0,w+.157,.062,d+.154)
 B(g,timber?edge:0x705746,0,h-.003,0,w+.163,.064,d+.163)
 if(style==='flat'){
  B(g,ink,0,h+.033,0,w+.1,.191,d+.1)
  B(g,c,0,h+.139,0,w*.93,.136,d*.938)
  for(const k of [-1,1]){
   B(g,trim,k*w*.473,h+.246,0,.074,.181,d)
   B(g,trim,0,h+.246,k*d*.463,w,.181,.072)
  }
  skylight(g,-w*.13,h+.22,.11,w*.48)
  for(let k=0;k<3;k++)B(g,trim,-w*.27+.22*k,h+.31,-.44,.089,.392,.109)
  for(const side of [-1,1]){
   const face=G(g,0,0,side*half,side===1?0:pi)
   if(rand()<.5){
    for(const k of [-1,1])B(face,ink,k*.303,h+.139,.077,.043,.691,.051)
    sign(face,0,h+.519,.083,.763,true)
   }else sign(face,0,h-.547,.157,.827,true)
  }
 }else if(style==='hip')hipped(g,w,d,h,rand(.683,.959),c)
 else pitched(g,w,d,h,w*rand(era===3?.532:.393,era===3?.651:.528),paint,c,style)
 const stackX=pick([-1,1])*w*rand(.07,.251),stackZ=-d*.274
 const chimneyHeight=h+(era===5?.651:rand(1.155,1.447))
 B(g,era>=4?paint:trim,stackX,(h+chimneyHeight)/2,stackZ,.252,chimneyHeight-h,.227)
 B(g,trim,stackX,chimneyHeight-.083,stackZ,.301,.067,.286)
 B(g,ink,stackX,chimneyHeight+.003,stackZ,.182,.016,.157)
 if(era===1||era>=4)for(const k of [-1,1]){
  C(g,0x733e29,stackX+k*.061,chimneyHeight+.062,stackZ,.048,.13,.042,8)
  C(g,ink,stackX+k*.061,chimneyHeight+.127,stackZ,.032,.007,.032,8)
 }
 const chimney=g.localToWorld(new T.Vector3(stackX,chimneyHeight+.075,stackZ))
 if(sin(x*33+z*9)>.28&&era!==2)flue(chimney.x,chimney.y,chimney.z)
 if(rand()<(era===3?.19:.66)){
  const stripe=era===1?0x43617a:pick([0x8f3825,0x35534a,0xc07839])
  const side=pick([-1,1]),street=G(g,0,0,side*half,side===1?0:pi)
  for(let i=0;i<11;i++){
   let color=i%2?ivory:stripe,u=(i-5)*w/12
   B(street,color,u,.993,.433,w/12,.031,.512).rotation.x=.334
   B(street,color,u,.853,.671,w/12,.116,.038)
  }
  B(street,oak,-w*.303,.182,.521,.593,.36,.313)
  for(let i=0;i<7;i++){
   const height=rand(.169,.271)
   B(street,pick([ivory,red,gold,bronze]),-w*.303+(i-3)*.076,.353+height/2,.51,.072,height,.195).rotation.x=-.265
  }
 }
 ao(g,0,.035,0,w*1.82,d*1.82)
}
function column(g,x,z,h){
 C(g,ivory,x,h/2,z,.149,h,.118,20)
 for(let j=0;j<16;j++){
   const a=j*pi/8
   rod(g,0xedd3ae,[x+.145*cos(a),.226,z+.145*sin(a)],[x+.118*cos(a),h-.187,z+.118*sin(a)],.011,.009,5)
 }
 for(const y of [.167,.251,h-.19,h-.286])C(g,0xf6deb6,x,y,z,.171,.039,.175,20)
 for(const y of [.1,.21,h-.13,h-.25])C(g,stone,x,y,z,.2,.09)
 for(let y of [0,h])B(g,trim,x,y,z,.41,.18,.41)
}
function hall(x,z,a,w,d,dome=false){
 const g=G(R,x,0,z,a)
 for(let j=0;j<4;j++)B(g,stone,0,.06+j*.105,.21,w+.7-j*.18,.12,d+1.3-j*.23)
 B(g,trim,0,1.75,-.31,w,2.76,d-.53)
 for(let k=0;k<7;k++){
  if(k!==3)pane(g,(k-3)*w/7,1.82,d/2-.56,.41,1.67,.28)
  const rear=G(g,(k-3)*w/7,0,-d/2-.047,pi)
  pane(rear,0,1.83,0,.39,1.49,.206)
  B(rear,stone,0,.643,.009,.526,.273,.061)
 }
 const gate=G(g,0,.423,d/2-.559)
 B(gate,oak,0,1.064,.013,.658,2.119,.096)
 B(gate,ink,0,.946,.076,.549,1.825,.04)
 paneGlass(gate,0,1.971,.07,.546,.242,.93)
 for(const s of [-1,1]){
  B(gate,trim,s*.34,1.06,.068,.081,2.12,.18)
  B(gate,0x5d3425,s*.134,.909,.105,.247,1.783,.025)
  for(let j=0;j<3;j++)B(gate,0x432721,s*.134,.304+j*.579,.124,.182,.494,.024)
  B(gate,gold,s*.045,.905,.151,.024,.138,.035)
 }
 B(gate,ivory,0,2.152,.097,.836,.096,.208)
 for(let k=0;k<8;k++)column(G(g,0,.4,0),(k-3.5)*(w-.32)/7,d/2+.14,2.73)
 for(let s of [-1,1]){
  const f=G(g,s*w/2,0,0,s*pi/2)
  for(let k=0;k<4;k++)pane(f,(k-1.5)*.74+s*.311,1.83,0,.41,1.43,.23)
 }
 for(let j=0;j<3;j++)B(g,j===1?trim:ivory,0,3.2+j*.14,-.1,w+.23-j%2*.14,.14,d+.95)
 if(dome){
  tympanum(G(g,0,3.58,d/2+.32),w-.27,.748,trim)
  hipped(g,w+.06,d+.711,3.531,.59,0x78a196,true)
  C(g,trim,0,3.94,0,1.38,.65,1.38,32)
  C(g,ivory,0,4.198,0,1.48,.124,1.48,32)
  O(g,0x638b80,0,4.27,0,1.426,1.266,1.426,32)
  around(12,a=>{
   const f=G(g,0,4,0,a)
   B(f,ink,0,.045,1.379,.205,.194,.049)
   ring(f,bronze,0,.27,0,1.431,.023,0,pi/2,pi).scale.y=.889
  })
  C(g,stone,0,5.611,0,.278,.356,.263,16)
  C(g,bronze,0,5.805,0,.34,.377,.083,16)
  C(g,gold,0,6.092,0,.041,.34,.012)
  O(g,gold,0,6.188,0,.069)
 }else{
  for(let s of [-1,1]){
   const a=Math.atan2(1.02,w/2),l=Math.hypot(w/2,1.02)
   const tile=era===1?0x73988b:x<0?0x5b5150:roof
   B(g,tile,s*w/4,4.09,-.12,l+.14,.14,d+.8).rotation.z=-s*a
   for(let j=-10;j<=10;j++)B(g,tile,s*w/4,4.17,j*(d+.6)/21-.13,l+.08,.036,.03).rotation.z=-s*a
  }
  const f=G(g,0,3.58,d/2+.31)
  tympanum(f,w,1.02,trim)
  tympanum(G(g,0,3.58,-d/2-.502,pi),w,1.02,trim)
  for(let k=-8;k<=8;k++)B(g,gold,0+k*w/18,3.36,d/2+.382,.085,.17,.045)
 }
}
function lamp(x,z){
 const g=G(R,x,.06,z)
 C(g,ink,0,.68,0,.036,1.36,.024)
 C(g,ink,0,.19,0,.113,.36,.055)
 for(const y of [.08,.34,1.11,1.41])C(g,gold,0,y,0,.081,.058)
 C(g,pale,0,1.26,0,.085,.25,.115,6)
 C(g,ink,0,1.45,0,.17,.14,.021,6)
 if(night)glow(g,0,1.26,0,1.14)
 else if(era===2||era===4)glow(g,0,1.26,0,.59)
}
function tree(x,z,h,pine=false){
 const g=G(R,x,0,z)
 ao(g,0,.045,0,h,h)
 C(g,oak,0,h*.27,0,.104,h*.54,.062,7)
 if(pine&&era===2){
  const olive=[0x424e21,0x536030,0x7e873f,0x364420,0x838e43]
  O(g,0x47592b,0,h*.566,0,h*.112,h*.49,h*.112,14)
  for(let k=0;k<133;k++){
    const a=k*2.399,u=k/133,r=h*.123*Math.pow(1-u,.55)*(.89+.159*sin(k*43.21))
    const s=h*(.024+.025*(1.-u))
    O(g,olive[(k*3+1)%5],r*cos(a),h*(.16+.86*u),r*sin(a),s,2.11*s,s,6)
  }
 }else if(pine){
  for(let k=0;k<5;k++){
   const r=h*(.19-.027*k),y=h*(.31+.145*k)
   C(g,k%2?0x214947:0x233c40,0,y,0,r,.36*h,0,9)
   for(let j=0;j<8;j++){
    const a=2.4*k+j*pi/4+x+z
    const b=C(g,j%2?0x245049:0x1e3b3a,r*.65*cos(a),y-.054*h+.021*h*sin(3*a),r*.65*sin(a),r*.42,.21*h,0,5)
    b.rotation.order='YXZ';b.rotation.y=-a;b.rotation.z=.54
   }
  }
 }
 else{
  for(let j=0;j<4;j++){
   const x=cos(j*2.4)*h*.147,z=sin(j*2.4)*h*.147,y=h*(.62+.099*j)
   rod(g,oak,[0,.36*h,0],[x,y,z],.068,.029)
   moss(g,x,y,z,.179*h)
  }
 }
}
function stall(x,z,a){
 const g=G(R,x,0,z,a)
 for(let s of [-1,1]){C(g,oak,s*.73,.72,0,.04,1.44);B(g,ivory,0,1.27,s*.32,1.72,.053,.74).rotation.x=s*.47}
 B(g,oak,0,.25,.16,1.42,.47,.71)
 for(let i=0;i<5;i++)B(g,pick([ivory,stone,red]),i*.25-.5,.53,.17,.21,rand(.12,.24),.44,rand(-.1,.1))
}
function monument(){
 const g=G(R,0,.1,0,.73)
 if(era===2)terrace(g)
 else for(let j=0;j<4;j++)disk(g,j===2?trim:stone,.068+j*.122,2.02-j*.135,.135)
 if(era===0){
  instrument(g)
 }else if(era===1){
  disk(g,0x5798a1,.49,1.58,.04);disk(g,ivory,.71,.91,.48)
  const book=G(g,0,1.4,0);book.rotation.x=.54
  for(let s of [-1,1]){
   const leaf=G(book);leaf.rotation.z=s*.21
   B(leaf,oak,s*.86,0,0,1.77,.14,2.3)
   for(let j=0;j<7;j++)B(leaf,j%2?ivory:stone,s*.84,.1+j*.044,0,1.62,.045,2.19)
   verse(leaf,s)
  }
  turnPage(book)
  const sun=live(G(g,0,3.68,0))
  O(sun,solar,0,0,0,.49,.49,.49,48);glow(sun,0,0,0,2.38)
  ring(sun,gold,0,0,0,.77,.04,0,0,tau,64)
  around(28,(a,i)=>B(sun,gold,.93*cos(a),.93*sin(a),0,i%2?.19:.44,.034,.036).rotation.z=a)
  updates.push(t=>{sun.rotation.z=.11*t;sun.position.y=3.68+.1*sin(t)})
 }else if(era===2){
  weimar(g)
 }else if(era===3){
  linden(g)
 }else if(era===4){
  fountain(g)
 }else{
  clockTower(g)
 }
}
function spire(x,z,h,baroque=false){
 const g=G(R,x,0,z)
 around(4,a=>{
  const part=G(g,0,0,0,a)
  B(part,trim,.66,h*.5,.72,.125,h,.15)
  for(let k=0;k<6;k++)B(part,stone,(k-2.5)*.247,h+.112,.694,.136,.29,.167)
  ring(part,trim,0,h-.39,.74,.245,.037,0,0,pi)
  B(part,gold,0,h*.65+.12,.745,1.46,.045,.04)
 })
 for(let k of [.18,.29,.43])C(g,trim,0,h+k,0,1.02-k*.3,.06,1.02-k*.3,8)
 B(g,baroque?stone:0x686177,0,h*.5,0,1.42,h,1.42)
 for(let y of [.17,h*.65,h-.1])B(g,trim,0,y,0,1.56,.15,1.56)
 around(4,a=>{const f=G(g,0,0,0,a);pane(f,0,h-.86,.72,.39,.91,.28);pane(f,0,h*.4,.72,.26,1.25,.3)})
 if(baroque)O(g,roof,0,h+.58,0,.85,.84,.85,16)
 C(g,roof,0,h+1.27,0,baroque?.62:1.13,2.59,0,8)
 C(g,gold,0,h+2.57,0,.032,.71);O(g,gold,0,h+2.65,0,.083)
}
function transport(modern){
 const line=G(R,0,modern?0:1.6,modern?0:-6.1)
 if(!modern)viaduct()
 for(let s of [-1,1]){
  if(modern)ring(line,ink,0,.077,0,5.05+s*.385,.046,pi/2,0,tau,120)
  else B(line,ink,0,.14,s*.37,27.2,.097,.09)
 }
 if(!modern)for(let k=-44;k<=44;k++)B(line,oak,k*.304,.064,0,.14,.115,1.14)
 const path=live(G(line)),train=G(path,0,.14,modern?5.05:0)
 B(train,ink,0,.34,0,3.16,.27,1.16)
 for(let s of [-1,1])for(let j of [-1,1])C(train,ink,s*.97,.23,j*.43,.25,.18).rotation.x=pi/2
 boulevard(train,modern)
 if(modern){
  B(train,0xe5942e,0,.65,0,3.1,.51,1.12)
  B(train,lit,0,1.21,0,3.07,.66,1.1,0,.05)
  for(let j=-3;j<=3;j++)B(train,oak,j*.5,1.21,0,.075,.69,1.15)
  B(train,ink,0,1.64,0,3.27,.23,1.19,0,.084);tramDetails(train)
  rod(train,ink,[0,1.68,0],[-1.26,2.48,0],.031)
  updates.push(t=>path.rotation.y=t*.17)
 }else{
  C(train,ink,.39,.891,0,.467,2.25).rotation.z=pi/2
  B(train,0x623533,-1,.97,0,1.12,1.33,1.16)
  B(train,lit,-1,1.29,0,.77,.41,1.18)
  B(train,ink,-1,1.68,0,1.31,.13,1.38)
  C(train,ink,1.07,1.57,0,.146,.71,.215)
  O(train,lit,1.53,.92,0,.11)
  passenger(path);locomotive()
  updates.push(t=>{path.position.x=trainX(t)})
 }
}
function district(){
 if(era===0){
  palace()
  church()
  fair()
  for(let j=0;j<3;j++){shop(-8.42+2.33*j,-8.42,0,2.17,2+j%2);shop(7.92,-2.24+2.42*j,-pi/2,2.22,2+j%2)}
  printShop(1.424,8.32);market(5.11,8.77,.42)
  shop(7.95,7.97,-pi/2,2.22,2)
  for(let j=0;j<4;j++)shop(-8.52+j*2.42,8.03,pi,2.28,j%2+2)
  const theater=G(R,4.72,0,-7.94)
  B(theater,oak,0,.28,0,4.58,.59,2.82);B(theater,red,0,1.91,-1.11,4.3,2.98,.34)
  B(theater,oak,0,3.46,0,4.62,.22,2.83)
  B(theater,gold,0,3.475,0,4.68,.056,2.87)
  for(const s of [-1,1]){
   B(theater,red,s*1.145,3.899,0,2.47,.105,2.892).rotation.z=-s*.324
   for(let k=-4;k<=4;k++)B(theater,oak,s*1.145,3.944,k*.32,2.433,.038,.049).rotation.z=-s*.324
   B(theater,oak,s*2.082,1.965,-.17,.132,2.83,2.173)
   for(let j=0;j<7;j++)B(theater,gold,s*2.154,1.98,-1.21+.344*j,.046,2.79,.034)
  }
  for(let j=0;j<15;j++)B(theater,0x6e3324,0,3.577+j*.045,0,4.54-j*.29,.049,2.79)
  for(let s of [-1,1])for(let j=0;j<5;j++)C(theater,red,s*(1.34+.16*j),1.92,1.05+.13*sin(j),.134,2.97,.21)

  glow(theater,0,1.8,-.75,2.3)
 }else if(era===1||era===2){
  hall(-7.44,-2.87,pi/2,5.04,3.68,era===1)
  hall(1.33,-7.42,0,5.92,3.61)
  for(let j=0;j<2;j++){
   shop(-8.17+j*2.54,-8.23,0,2.45,2)
   shop(-1+j*2.61,7.97,pi,2.47,2)
   shop(6.52,-7.53+j*2.63,-pi/2,2.49,2)
  }
  if(era===1){
   for(let j=0;j<3;j++)shop(-8.1,2.56+j*2.58,pi/2,2.4,2)
   shop(5.77,4.87,-pi/2,3.41,2)
   for(let j=0;j<2;j++)stall(-5.7,3+j*2,pi/2)
  }else{
   for(let j=0;j<3;j++)shop(8.28,-2+j*2.74,-pi/2,2.59,2+j%2)
   for(let j=0;j<3;j++){
    B(R,0x7e9242,-7.19,.08,2.15+2.81*j,4.7,.15,2.41)
    if(j!==1)for(let s of [-1,1])tree(-7.19+s*1.81,2.15+2.81*j,2.12,true)
   }
   const pavilion=G(R,-7.21,.21,5)
   disk(pavilion,ivory,.14,1.57,.25)
   around(8,a=>column(pavilion,1.23*cos(a),1.23*sin(a),2.12))
   O(pavilion,0x837667,0,2.44,0,1.588,.709,1.588,32)
   C(pavilion,ivory,0,2.421,0,1.636,.167,1.636,32)
   C(pavilion,bronze,0,3.154,0,.126,.178,.045,12)
   around(12,a=>{const f=G(pavilion,0,2.44,0,a);ring(f,0x9b8867,0,0,0,1.599,.023,0,0,pi,28).scale.y=.449})
   O(pavilion,gold,0,3.252,0,.083)
   for(let j=0;j<15;j++){
    const x=5.4+2.21*cos(j*.419),z=7.65+2.04*sin(j*.419)
    if(x<6.67)moss(R,x,.31,z,.37)
   }
   for(let j=0;j<6;j++){
    const x=-8.86+j*.67
    for(const z of [1.4,2.79,6.97,8.48])moss(R,x,.412,z,.25)
   }
   O(R,0x297885,5.4,.034,7.65,1.43,.088,1.81)
   around(24,a=>rock(R,0x817567,5.4+1.57*cos(a),.19,7.65+1.8*sin(a),.4,.43,.4))
  }
 }else if(era===3){
  for(let j=0;j<4;j++)shop(-8+j*2.46,-7.97,0,2.38,2+j%2)
  for(let j=0;j<3;j++)shop(8.35,2+j*2.57,-pi/2,2.42,1+j%2)
  for(let j=0;j<3;j++)shop(-8.3,1.1+j*2.52,pi/2,2.4,2+j%2)
  spire(-6.9,-4.14,5.04);shop(-8.42,-3.91,0,1.72,2)
  for(let j=0;j<37;j++)rock(R,0x454461,rand(3,8),rand(.19,1.64),rand(-8,-5.62),1.67,1.83,1.49)
  fortress()
  for(let j=0;j<24;j++)tree(rand(8.1,9.62),rand(-8,.12),rand(1.78,3.6),true)
  for(let j=0;j<22;j++)tree(rand(-9.25,-3.15),rand(7.81,9.37),rand(1.78,3.6),true)
  blossom()
  river(1.02,7.18,1.97,5.04,true)
  forest()
  bridge()
 }else if(era===4){
  transport(false)
  for(let j=0;j<5;j++){
   shop(-8+j*2.4,-8.38,0,2.22,3)
   shop(-8+j*2.4,8.39,pi,2.23,2+j%2)
  }
  B(R,red,6.47,1.4,-8.35,6.13,2.81,2.48)
  for(let k=0;k<12;k++)pane(R,3.74+k*.495,1.57,-7.1,.28,1.42,.65)
  for(let k=0;k<3;k++){
   flue(4.27+k*2.38,6.13,-8.4,true)
   C(R,red,4.27+k*2.38,3,-8.4,.41,6,.24)
   C(R,ink,4.27+k*2.38,6,-8.4,.33,.17)
   shop(-8.27,-3.1+k*2.7,pi/2,2.54,3)
   shop(6.43,-2.2+k*2.73,-pi/2,2.51,2,1.75)
  }
  for(let j=0;j<2;j++)shop(4.03+j*2.58,8.04,pi,2.56,2)
 }else{
  transport(true);theatre()
  for(let j=0;j<5;j++)shop(-8.25+j*2.66,-8.12,0,2.54,3+j%2)
  for(let j=0;j<6;j++)if(j!==2&&j!==3)shop(8.17,-8.15+j*2.71,-pi/2,2.57,3+j%2)
  for(let j=0;j<3;j++)shop(-8.16,2.71+j*2.62,pi/2,2.47,3)
  motorCar(-4.73,7.274,.32);motorCar(3.417,7.913,2.963);motorCar(8.239,-1.49,-1.386)
  const cafe=G(R,-7.26,0,-2.4)
  cafe.position.x=-7.964
  cupola(cafe)
  for(let j=-2;j<=2;j++){tree(j*2.88,9.02,1.52);lamp(j*2.88+1.2,8.81)}
 }
}
export function city(i){
 era=i;night=[0,3,5].includes(i)
 beginWater();base();monument();district();airLife(i)
 around(10,a=>{
  if(i!==5&&(i!==0||cos(a)*4.26>-3.52))lamp(cos(a)*4.26,sin(a)*4.26)
 })
 const extras=[
  [[-5.65,4.53],[5.9,4.16],[6.7,6.571],[2.81,-4.87],[-4.41,-5.64]],
  [[-4.16,7.9],[3.54,6.8],[5.69,-1.2],[-5.31,-6.95],[4.37,-4.27]],
  [[-4.13,6.36],[-4.79,-5.42],[5.83,-4.33],[5.86,4.42],[-3.1,8.6]],
  [[-4.36,5.4],[4.9,6.4],[-5.56,3.17],[6.19,4.06]],
  [[-5.36,5.93],[6.16,5.25],[-2.16,-4.23],[-5.4,-3.54]],
  [[-5.15,5.66],[5.92,5.98],[-4.75,-5.05],[5.43,-4.88]]
 ]
 for(let [x,z] of extras[i]){
  B(R,trim,x,.14,z,.92,.28,.92)
  B(R,0x4b602f,x,.32,z,.82,.21,.82)
  tree(x,z,rand(1.76,2.52),era===3)
 }
 if(i===0){
  for(let j=0;j<2;j++)market(8.62,3.61+j*1.61,pi/2)
  for(let j=0;j<2;j++)stall(-6.8+j*2.05,5.21,0)
  for(let j=0;j<2;j++)lamp(5.81+j*1.51,8.9)
 }
 for(let k=0;k<4;k++){
  if(i===5||i===0&&k===3||i===3&&k===0)continue
  const f=G(R,0,.06,0,k*pi/2+.39)
  for(let j=-3;j<=3;j++)B(f,oak,j*.17,.29,4.39,.16,.09,.42)
  for(let s of [-1,1])B(f,ink,.42*s,.14,4.39,.084,.29,.36)
 }
 districts(i);landscape(i,{shop,lamp,tree,market,stall,launch});carriage(i);citizens(i);strata(R,i)
}
