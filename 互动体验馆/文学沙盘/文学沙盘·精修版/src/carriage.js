// All local lengths in metres. The rear axle, horse, and four wheels travel
// along concentric paths with a single instantaneous centre of rotation.
import {T,root,group as G,box as B,orb as O,cyl as C,ring,rod,wire,mesh,ao,
        mat,hearth,live,updates,pi,tau,sin,cos,mix} from './core.js'

const iron=0x231f24, leather=0x3b231c, gold=0xd9a052, brass=0xc28848
const sides=[-1,1], lamp=hearth(0xffd482), glass=mat(0x523e35,{emissive:0x8e4b23,emissiveIntensity:.54})
const skin=mat(0xffffff,{vertexColors:true})
const scale=.393, lane=3.35/scale, horseRadius=lane+.15, step=1.55, stance=.61
const drawAngle=3.95/horseRadius

// Loft an elliptical skin through anatomical sections. For moving sections the
// same indexed buffers are refitted each frame, including the surface normals.
function loft(parent,paint,rows,n=16,animated=false){
 const geo=new T.BufferGeometry(),count=n*rows.length,triangles=[]
 const xyz=new T.BufferAttribute(new Float32Array(3*count),3)
 if(animated)xyz.setUsage(T.DynamicDrawUsage)
 geo.setAttribute('position',xyz)
 geo.userData.merged=true
 for(let k=0;k<rows.length-1;k++)for(let j=0;j<n;j++){
  const a=k*n+j,b=k*n+(j+1)%n
  triangles.push(a,b,a+n,b,b+n,a+n)
 }
 if(Array.isArray(paint)){
  const colors=new T.BufferAttribute(new Float32Array(3*count),3)
  paint.forEach((p,k)=>{
   const c=new T.Color(p)
   for(let j=0;j<n;j++)colors.setXYZ(k*n+j,c.r,c.g,c.b)
  })
  geo.setAttribute('color',colors);paint=skin
 }
 geo.setIndex(triangles)
 const m=mesh(parent,geo,paint)
 if(animated){live(m);m.frustumCulled=false}
 const ax=Array.from({length:n},(_,j)=>cos(j*tau/n)),az=ax.map((_,j)=>sin(j*tau/n))
 function shape(sections){
  for(let k=0;k<sections.length;k++){
   const [x,y,z,h,w,angle=0]=sections[k],dx=h*cos(angle),dy=h*sin(angle)
   for(let j=0;j<n;j++)xyz.setXYZ(k*n+j,x+dx*ax[j],y+dy*ax[j],z+w*az[j])
  }
  xyz.needsUpdate=true
  geo.computeVertexNormals()
 }
 shape(rows)
 return shape
}

function leg(parent,front,side,coat,sock){
 const x0=front?.505:-.655,z0=side*(front?.152:.176)
 const dark=0x412720,stocking=sock?0xe3cfb3:0x30201f,hoof=0x211c1b
 const colors=[coat,coat,coat,coat,coat,coat,coat,coat,dark,dark,dark,dark,dark,stocking,stocking,stocking,stocking,hoof,hoof,hoof]
 const update=loft(parent,colors,colors.map(()=>[0,0,0,0,0]),12,true)
 const shadow=live(ao(parent,x0,-.007,z0,.37,.22))
 return (phase,bob,roll)=>{
  // Four-beat walk. A loaded hoof stays at one fixed point on the street.
  // The transfer arc starts and ends at the ground-speed of the stance phase.
  const p=(phase+(front?.75:0)+(side>0?.5:0))%1
  const lift=Math.max(0,(p-stance)/(1-stance))
  const swing=sin(pi*lift)**2
  const stride=step*(stance*.5-p+lift-sin(tau*lift)/tau)
  const a=stride/horseRadius
  const x=x0*cos(a)+(horseRadius+z0)*sin(a)
  const z=(horseRadius+z0)*cos(a)-x0*sin(a)-horseRadius
  const h=(front?.168:.145)*swing
  const pitch=-swing*(.46+.42*sin(tau*lift))
  const toe=.095*Math.abs(sin(pitch))
  const fx=x-.072*cos(pitch)-.192*sin(pitch),fy=h+.192*cos(pitch)-.072*sin(pitch)+toe
  // Solve the carpus and the hock in opposite directions. Flexion in the
  // upper leg absorbs the vertical movement of the shoulder / pelvic girdle.
  const yOffset=bob+side*roll
  const ex=(front?.399:-.476)+.32*stride+(front?0:.073)*swing
  const ey=(front?.897:.878)+yOffset+.015*swing
  const dx=fx-ex,dy=fy-ey,d=Math.hypot(dx,dy)
  const upper=front?.392:.446,lower=front?.348:.368
  const along=(upper*upper-lower*lower+d*d)/(2*d)
  const bend=Math.sqrt(Math.max(.001,upper*upper-along*along))*(front?1:-1)
  const kx=ex+(along*dx-bend*dy)/d,ky=ey+(along*dy+bend*dx)/d
  const kz=mix(z0,z,.55),upperA=Math.atan2(kx-ex,ey-ky),lowerA=Math.atan2(fx-kx,ky-fy)
  const kneeA=(upperA+lowerA)*.5
  const xHip=(front?.42:-.642)+.035*stride
  const hoofRow=(u,v,r,w)=>[x+u*cos(pitch)-v*sin(pitch),h+toe+u*sin(pitch)+v*cos(pitch),z,r,w,pitch]
  update([
   [xHip,1.493+yOffset,z0*.78,.02,.02],
   [xHip,1.421+yOffset,z0*.85,front?.17:.217,.109],
   [xHip+.046*stride,1.267+yOffset,z0*.94,front?.236:.277,.15],
   [mix(xHip,ex,.34),1.083+yOffset,z0,front?.184:.233,.139],
   [mix(xHip,ex,.78),ey+.077,z0,front?.132:.173,.12,upperA*.12],
   [ex,ey,z0,front?.111:.126,.095,upperA*.37],
   [mix(ex,kx,.24),mix(ey,ky,.24),mix(z0,kz,.24),.087,.079,upperA],
   [mix(ex,kx,.75),mix(ey,ky,.75),mix(z0,kz,.75),.052,.049,upperA],
   [kx,ky,kz,front?.061:.078,.056,kneeA],
   [mix(kx,fx,.096),mix(ky,fy,.096),mix(kz,z,.096),.053,.048,lowerA*.74+kneeA*.26],
   [mix(kx,fx,.21),mix(ky,fy,.21),mix(kz,z,.21),.044,.041,lowerA],
   [mix(kx,fx,.59),mix(ky,fy,.59),mix(kz,z,.59),.035,.032,lowerA],
   [mix(kx,fx,.72),mix(ky,fy,.72),mix(kz,z,.72),.036,.035,lowerA],
   [mix(kx,fx,.74),mix(ky,fy,.74),mix(kz,z,.74),.038,.037,lowerA],
   [fx,fy,z,.058,.052,(lowerA+pitch)*.5],
   hoofRow(-.05,.143,.045,.04),
   hoofRow(-.024,.095,.06,.053),
   hoofRow(-.022,.09,.066,.054),
   hoofRow(.006,0,.085,.071),
   hoofRow(.006,0,0,0)
  ])
  shadow.position.set(x,.003,z)
  shadow.scale.set(.37*(1-.5*swing),.22*(1-.55*swing),1)
 }
}

function horse(base,era){
 const coat=[0xa96e47,0xbd8656,0x995332,0,0x80533b][era],mane=0x2b1b19
 const trunk=live(G(base))
 // Slightly sloped croup, rib cage, withers, brisket.
 loft(trunk,coat,[
  [-.933,1.29,0,0,0],[-.898,1.293,0,.151,.149],[-.807,1.286,0,.232,.247],
  [-.673,1.294,0,.275,.296],[-.54,1.289,0,.283,.288],[-.4,1.26,0,.269,.265],
  [-.22,1.215,0,.286,.301],[-.035,1.19,0,.311,.32],[.147,1.207,0,.335,.307],
  [.31,1.236,0,.352,.288],[.424,1.253,0,.364,.274],[.526,1.248,0,.334,.261],
  [.64,1.245,0,.268,.221],[.735,1.238,0,.166,.156],[.766,1.26,0,0,0]
 ].map(row=>[...row,pi/2]),22)
 const neck=live(G(trunk,.44,1.364,0))
 loft(neck,coat,[
  [-.108,-.095,0,0,0,2.55],[-.018,-.032,0,.294,.223,2.55],
  [.108,.09,0,.283,.222,2.55],[.223,.228,0,.246,.184,2.5],
  [.309,.356,0,.209,.16,2.46],[.412,.46,0,.162,.128,2.35],
  [.49,.511,0,.138,.118,2.2],[.566,.531,0,.089,.097,2],[.63,.536,0,0,0,2]
 ])
 // A dark crest and tapering locks sitting just off the neck.
 wire(neck,mane,[[-.197,.204,0],[-.049,.352,0],[.136,.525,0],[.316,.627,0],[.512,.654,0],[.608,.646,0]],.044,24,8)
 for(let j=0;j<26;j++){
  const u=j/25
  const x=-.167+.73*u,y=.228+.423*sin(1.65*u)
  const end=.134+.047*sin(j*3.71)+.021*cos(j)
  wire(neck,j%4?mane:0x39241e,[[x+.027,y-.04,0],[x,y,.018],[x-.065,y-.044,.073],[x-.118,y-end,.14-.046*u]],.028-.007*u,6,5)
 }
 const head=live(G(neck,.579,.557,0))
 loft(head,coat,[
  [-.113,0,0,0,0,pi/2],[-.078,0,0,.102,.088,pi/2],[0,0,0,.139,.121,pi/2],
  [.098,-.012,0,.166,.125,pi/2],[.187,-.032,0,.174,.115,pi/2],
  [.253,-.029,0,.143,.104,pi/2],[.347,.005,0,.098,.082,pi/2],
  [.479,.004,0,.081,.067,pi/2],[.526,0,0,.074,.074,pi/2],[.555,0,0,0,0,pi/2]
 ])
 O(head,0x4b3126,.522,.001,0,.116,.088,.087,16)
 O(head,mane,.603,-.033,0,.034,.041,.063,12)
 O(head,0xefe3d5,.186,.139,0,.072,.013,.04,14).rotation.z=-.135
 for(let j=-2;j<=2;j++)wire(head,mane,[[-.079,.036,.015*j],[-.013,.153,.021*j],[.091-.013*Math.abs(j),.159,.023*j]],.019,6,5)
 for(const s of sides){
  const ear=G(head,-.026,.072,s*.082)
  ear.rotation.z=.885;ear.rotation.x=.21*s
  O(ear,coat,.006,.059,0,.044,.113,.04,12).rotation.z=-.085
  O(ear,0x4a2823,.042,.07,0,.015,.084,.024,10)
  O(head,mane,.153,.056,s*.103,.042,.031,.019,12)
  O(head,0xffeed6,.166,.068,s*.119,.007)
  O(head,0x191719,.545,.039,s*.074,.035,.019,.009).rotation.z=.48
  wire(head,leather,[[.505,.088,0],[.51,.062,s*.07],[.508,-.021,s*.09],[.492,-.084,s*.056],[.473,-.091,0]],.012)
  wire(head,leather,[[-.091,.058,0],[-.053,.026,s*.113],[.109,-.051,s*.133],[.315,-.045,s*.1],[.505,-.053,s*.084]],.013)
  ring(head,brass,.507,-.055,s*.088,.034,.009)
  O(head,brass,.109,-.046,s*.14,.019)
  wire(trunk,leather,[[-.094,1.547,0],[-.087,1.464,s*.253],[-.078,1.227,s*.327],[-.071,.955,s*.248],[-.065,.865,0]],.025)
  wire(trunk,leather,[[.351,1.614,0],[.381,1.532,s*.219],[.53,1.327,s*.294],[.673,1.18,s*.245],[.744,1.13,0]],.044)
  wire(trunk,brass,[[.319,1.62,0],[.354,1.52,s*.226],[.502,1.324,s*.305],[.644,1.175,s*.251],[.711,1.103,0]],.011)
  wire(trunk,leather,[[.591,1.181,s*.282],[.176,1.113,s*.335],[-.057,1.107,s*.34],[-.645,1.104,s*.319],[-.908,1.121,s*.198],[-.944,1.132,0]],.019)
  for(const x of [-.089,.492])ring(trunk,brass,x,1.178,s*.335,.044,.01)
  ring(trunk,brass,-.07,1.551,s*.245,.045,.012,0,pi/2)
  rod(trunk,leather,[-.07,1.506,s*.245],[-.079,1.405,s*.269],.025)
 }
 const tail=live(G(trunk,-.855,1.444,0))
 loft(tail,mane,[[.02,0,0,0,0],[-.065,-.013,0,.065,.058],[-.131,-.104,0,.069,.066],
   [-.182,-.298,0,.073,.068],[-.226,-.55,0,.065,.074],[-.296,-.799,0,.071,.064],[-.328,-.96,0,0,0]])
 for(let j=-2;j<=2;j++)wire(tail,mane,[[-.17,-.3,0],[-.265,-.733,j*.03],[-.373+.028*j,-.974+.023*j*j,j*.033]],.016,7,5)
 const feet=[]
 for(const fore of [true,false])for(const s of sides)feet.push(leg(base,fore,s,coat,(s>0)!==fore))
 ao(base,0,-.007,0,2.73,1.11)
 return {head,update(phase,t){
  const beat=phase*tau,bob=.024*sin(2*beat+.23),roll=.014*cos(beat+.42)
  trunk.position.set(0,bob,roll*1.34)
  trunk.rotation.x=roll*.95
  neck.rotation.z=.057*sin(2*beat-.84)+.027*sin(t*1.56)
  neck.rotation.y=.054*sin(t*.87)-.054
  head.rotation.z=-.93+.057*sin(2*beat-1.66)
  tail.rotation.x=.165*sin(beat-.53)+.27*sin(t*2.22)*Math.pow(.5+.5*cos(t*1.72),4)
  tail.rotation.z=.052*sin(2*beat-.2)
  for(const foot of feet)foot(phase,bob,roll)
 }}
}

function coach(frame,era){
 const lacquer=[0x8e2624,0x175269,0x57342b,0,0x1d292e][era]
 const spoke=era===4?0x543928:0x9e5b2d
 const wheels=[]
 for(const front of [false,true]){
  const x=front?1.76:0,r=front?.435:.616
  rod(frame,iron,[x,r,-.75],[x,r,.75],.054)
  for(const s of sides){
   const z=.728*s,steer=Math.atan2(x,lane+z)
   const wheel=live(G(frame,x,r,z,steer))
   wheel.rotation.order='YXZ'
   wheels.push({wheel,ratio:Math.hypot(x,lane+z)/r})
   ring(wheel,iron,0,0,0,r-.032,.032,0,0,tau,44)
   ring(wheel,spoke,0,0,0,r-.063,.026,0,0,tau,44)
   ring(wheel,brass,0,0,.022*s,r-.053,.009,0,0,tau,44)
   for(let j=0;j<(front?12:14);j++){
    const a=tau*j/(front?12:14)
    rod(wheel,spoke,[0,0,s*.014],[(r-.06)*cos(a),(r-.06)*sin(a),0],.022,.015,6)
   }
   C(wheel,leather,0,0,0,.103,.177,.103,18).rotation.x=pi/2
   C(wheel,brass,0,0,.096*s,.075,.052,.075,18).rotation.x=pi/2
   O(wheel,gold,0,0,.13*s,.044,.044,.023)
   ao(frame,x,-.007,z,.48,.195,steer)
   const spring=s*.431
   for(let l=0;l<3;l++){
    const len=.414-.052*l,y=r+.056+l*.024
    wire(frame,iron,[[x-len,y+.12,spring],[x-.17,y+.031,spring],[x,y,spring],[x+.17,y+.031,spring],[x+len,y+.12,spring]],.019,10)
   }
  }
 }
 ao(frame,.82,-.008,0,3.64,1.96)
 for(const s of sides){
  const z=s*.414
  wire(frame,iron,[[-.39,.846,z],[.324,.855,z],[.545,.742,z],[1.272,.689,z],[1.69,.695,z],[2.165,.713,z]],.047)
  B(frame,iron,.879,.493,s*.593,.55,.055,.296)
  for(const k of sides)rod(frame,brass,[.87+.19*k,.49,s*.588],[.87+.24*k,.819,s*.505],.02)
 }
 const cabin=live(G(frame))
 const roof=era===1?0xbf812f:iron
 B(cabin,lacquer,.68,1.188,0,1.79,.701,1.146,0,.174)
 B(cabin,iron,.68,1.872,0,1.716,.758,1.082,0,.078)
 B(cabin,brass,.68,1.51,0,1.821,.052,1.169,0,.026)
 B(cabin,leather,.68,2.255,0,1.969,.112,1.278,0,.052)
 B(cabin,roof,.68,2.306,0,1.925,.139,1.261,0,.066)
 B(cabin,brass,.68,2.27,0,1.96,.021,1.283,0,.01)
 O(cabin,roof,.68,2.353,0,.939,.091,.6,26)
 for(const s of sides){
  const z=s*.558
  for(let i=-1;i<=1;i++){
   const x=.68+i*.541
   B(cabin,brass,x,1.874,z,.498,.623,.032,0,.015)
   B(cabin,glass,x,1.874,z+s*.018,.463,.588,.032,0,.014)
   B(cabin,iron,x,2.009,z+s*.036,.457,.017,.014)
   if(i){
    const folds=G(cabin,x+i*.178,1.82,z+s*.036)
    for(let j=0;j<3;j++)O(folds,0x69291d,j*.036*i,.014,0,.032,.244,.023).rotation.z=-i*.16
   }
   for(const k of sides){
    B(cabin,lacquer,x+.257*k,1.86,z,.039,.679,.059)
    rod(cabin,brass,[x+.248*k,1.025,z+s*.018],[x+.248*k,1.508,z+s*.018],.011)
   }
  }
  B(cabin,brass,.68,1.018,z+s*.013,1.541,.024,.04)
  B(cabin,brass,.846,1.433,z+s*.051,.123,.034,.054,0,.01)
  O(cabin,leather,.68,1.262,z+s*.029,.151,.146,.026,14)
  ring(cabin,gold,.68,1.262,z+s*.063,.134,.012)
  for(const k of sides)wire(cabin,gold,[[.624,1.279,z+s*.063],[.574,1.243+.046*k,z+s*.065],[.514,1.251+.084*k,z+s*.065],[.423,1.295+.099*k,z+s*.061]],.011,9)
  for(let j=-1;j<=1;j++)B(cabin,gold,.68+.045*j,1.264,z+s*.063,.021,.181-.07*Math.abs(j),.022).rotation.z=-.3*j
  const end=.68+.868*s
  B(cabin,brass,end,1.869,0,.053,.617,.802,0,.025)
  B(cabin,glass,end+s*.018,1.869,0,.046,.567,.756)
  B(cabin,iron,end+s*.047,1.869,0,.03,.564,.036)
  const light=G(cabin,1.561,1.657,s*.638)
  C(light,iron,0,-.202,0,.027,.294)
  C(light,brass,0,-.106,0,.051,.077,.096,8)
  C(light,lamp,0,.009,0,.081,.184,.108,8)
  C(light,iron,0,.145,0,.136,.098,.035,8)
  O(light,gold,0,.213,0,.039)
  for(const a of sides)for(const b of sides)rod(light,iron,[a*.064,-.08,b*.064],[a*.08,.105,b*.08],.008)
  rod(cabin,iron,[1.49,1.292,s*.463],[2.081,.831,s*.463],.039)
  rod(cabin,iron,[1.809,1.197,s*.468],[1.809,.712,s*.468],.033)
  B(cabin,leather,-.383,1.164,s*.264,.326,.426,.485,0,.046)
  B(cabin,brass,-.396,1.165,s*.264,.346,.437,.044)
 }
 B(cabin,leather,1.777,1.233,0,.445,.145,1.008,0,.053)
 B(cabin,leather,1.591,1.363,0,.134,.305,1.009,0,.05).rotation.z=.08
 B(cabin,iron,2.091,.854,0,.328,.067,1.02)
 B(cabin,iron,2.207,.951,0,.065,.245,1.02).rotation.z=-.22
 B(cabin,brass,2.243,1.089,0,.069,.054,1.067)
 return (angle,phase)=>{
  for(const {wheel,ratio} of wheels)wheel.rotation.z=-angle*ratio
  const f=phase*tau
  cabin.position.y=.011*sin(2*f-.43)+.008*sin(f*3.72)
  cabin.rotation.z=.007*sin(f*2+.27)+.004*sin(5.81*f)
  cabin.rotation.x=.009*sin(f-.63)
 }
}

function hitch(frame,head){
 const reins=[]
 for(const s of sides){
  // Convert horse-local coordinates to carriage-local coordinates.
  const pt=(x,y,z)=>[x*cos(drawAngle)+(horseRadius+z)*sin(drawAngle),y,
                     (horseRadius+z)*cos(drawAngle)-x*sin(drawAngle)-lane]
  const shaft=[1.765,.49,.362*s]
  wire(frame,leather,[shaft,[2.337,.718,-.112+.439*s],pt(-1.129,.88,s*.438),pt(-.19,1.068,s*.419),pt(.373,1.144,s*.367)],.034,17)
  wire(frame,brass,[pt(.216,1.132,s*.377),pt(.311,1.141,s*.373),pt(.388,1.146,s*.367)],.038,4)
  wire(frame,leather,[[2.009,.62,s*.379],pt(-1.24,.858,s*.39),pt(-.1,1.132,s*.369),pt(.522,1.202,s*.3)],.018)
  ring(frame,brass,...pt(-.09,1.099,s*.367),.079,.012,0,drawAngle)
  // Dynamic sag from the dashboard to the snaffle bit. The reins track
  // head movement in the carriage's coordinate system before world updates.
  const start=new T.Vector3(2.24,1.098,s*.383)
  const guide=new T.Vector3(...pt(-.07,1.558,s*.245))
  const bit=new T.Vector3()
  const points=Array.from({length:14},()=>[0,0,0,.012,.012,pi/2])
  const line=loft(frame,leather,points,5,true),next=new T.Vector3()
  reins.push((t)=>{
   bit.set(.508,-.055,s*.092)
   for(let node=head;node!==frame.parent;node=node.parent)bit.applyQuaternion(node.quaternion).add(node.position)
   bit.z-=lane
   for(let j=0;j<points.length;j++){
    const f=j<7?j/6:(j-6)/7
    if(j<7)next.lerpVectors(start,guide,f)
    else next.lerpVectors(guide,bit,f)
    next.y-=sin(pi*f)*(.077+.012*sin(t*9-f*pi))
    next.z+=s*sin(pi*f)*(j<7?.16:.106)
    next.toArray(points[j])
   }
   line(points)
  })
 }
 return t=>{for(const animate of reins)animate(t)}
}

const distance=t=>1.48*t+.155*sin(.64*t)+.056*sin(1.42*t)
const bearing=t=>.367+distance(t)/horseRadius
export function carriagePose(t){
 const a=bearing(t)+.285
 return [3.437*sin(a),.52,3.437*cos(a)]
}

export function carriage(era){
 if(![0,1,2,4].includes(era))return
 const orbit=live(G(root,0,.0535,0))
 orbit.scale.setScalar(scale)
 const chassis=live(G(orbit,0,0,lane))
 const mount=live(G(orbit,horseRadius*sin(drawAngle),0,horseRadius*cos(drawAngle),drawAngle))
 const vehicle=coach(chassis,era),animal=horse(mount,era),reins=hitch(chassis,animal.head)
 function drive(t){
  const phase=distance(t)/step,angle=bearing(t)
  orbit.rotation.y=angle
  animal.update(phase,t)
  vehicle(angle,phase)
  reins(t)
 }
 drive(0)
 updates.push(drive)
}
