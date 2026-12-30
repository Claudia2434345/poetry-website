import {T,root as R,group as G,mesh,box as B,orb as O,cyl as C,rod,wire,ring,rock,rand as r,pick,pi,tau,cos,sin,ao,live,updates,flat,U} from './core.js'
import {spray,flushSprigs} from './sprigs.js'
import {reach} from './water.js'

const stone=0xc7af8c,iron=0x2a3841,wood=0x724637,bark=0x543d33,gold=0xc29451
const warm=flat(0xffda89)
const green=[0x416237,0x698343,0x8c9c46,0x365c38,0x739045]
const autumn=[0x953e21,0xdd8030,0xc7943a,0x927131,0x737433]
const blue=[0x254e46,0x214738,0x3c664f,0x376052]
const gravel=[0x968372,0x75675e,0x546363,0x827b6a]
let era,colors
// Every twig is attached to a branch. The smaller leaf clusters and reeds
// share one instanced draw and bend in phase with the prevailing wind.
const foliage=new T.MeshLambertMaterial({side:T.DoubleSide})
foliage.onBeforeCompile=sh=>{
 sh.uniforms.time=U.time
 sh.vertexShader='uniform float time;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
 #include <begin_vertex>
 vec3 anchor=instanceMatrix[3].xyz;
 float wind=sin(anchor.x*1.3+anchor.z*.83+time*1.78)+.42*sin(time*3.42+anchor.z*3.);
 transformed.x+=wind*.14*(.35+position.y);
 transformed.z+=wind*.07;
 `)
}
const leafGeo=new T.IcosahedronGeometry(1,0)
let blades
function leaf(x,y,z,w,h,d,color,tilt=0,az=0){
 blades.push([x,y,z,w,h,d,color,tilt,az])
}
function plant(){
 const m=live(new T.InstancedMesh(leafGeo,foliage,blades.length)),dummy=new T.Object3D(),tone=new T.Color()
 blades.forEach(([x,y,z,w,h,d,color,tilt,az],i)=>{
  dummy.position.set(x,y,z);dummy.scale.set(w,h,d)
  dummy.rotation.set(0,az,tilt,'YXZ')
  dummy.updateMatrix()
  m.setMatrixAt(i,dummy.matrix);m.setColorAt(i,tone.set(color))
 })
 m.receiveShadow=true
 R.add(m);blades=null
}
function crown(x,y,z,radius,shade){
 for(let j=0;j<34;j++){
  const a=j*2.399,depth=r(.34,.95),size=r(.26,.51)*radius
  const dx=cos(a)*depth*radius,dz=sin(a)*depth*radius
  const Y=y+radius*(r(-.32,.54)-.29*depth),tint=pick(shade)
  leaf(x+dx,Y,z+dz,size*.87,size*.67,size*.87,tint,r(-.57,.57),a)
  for(let i=0;i<5;i++){
   const b=i*2.4+a,l=size*(.51+.21*sin(b*5.))
   spray(x+dx+.55*size*cos(b),Y+.27*size,z+dz+.55*size*sin(b),l,l*1.6,-b,-.65,tint)
  }
 }
}
function grove(x,y,z,h,willow=false){
 const lean=r(-.116,.116)*h
 ao(R,x,y+.02,z,h*.83,h*.8)
 rod(R,bark,[x,y-.07,z],[x+lean,y+h*.57,z],h*.041,h*.023,8)
 for(let j=0;j<7;j++){
  const a=j*2.399+r(-.3,.3),d=h*(.31-.034*j)
  const X=x+lean+cos(a)*d,Z=z+sin(a)*d,H=y+h*(.58+.063*j)
  rod(R,bark,[x+lean*.72,y+h*.414,z],[X,H,Z],h*.023,h*.007,6)
  crown(X,H,Z,h*.161,colors)
  if(willow)for(let m=0;m<14;m++){
   const b=m*2.4,l=r(.115,.29)*h
   leaf(X+.13*h*cos(b),H-.54*l,Z+.13*h*sin(b),.059,l*.66,.064,pick(colors),r(-.16,.16),a)
  }
 }
}
function bed(x,z,d,clr){
 for(let k=0;k<24;k++){
  const a=k*2.4,u=r(.19,.91)*d,h=r(.12,.34)
  const X=x+cos(a)*u,Z=z+sin(a)*u
  leaf(X,.19,Z,.113,h*.94,.09,pick(green),-.45,a)
  const paint=pick(clr)
  if(era===3){
   for(let j=0;j<5;j++){
    const alpha=a+j*tau/5
    leaf(X+.051*cos(alpha),h+.149,Z+.051*sin(alpha),.062,.022,.037,paint,.46,-alpha)
   }
   leaf(X,h+.167,Z,.027,.024,.026,0xe7e2b1,0,0)
  }else leaf(X,h+.15,Z,.072,.072,.076,paint,0,a)
 }
}
function orange(x,z,y){
 C(R,0xa2603e,x,y+.19,z,.18,.39,.25,12)
 ring(R,0xc18154,x,y+.36,z,.248,.027,pi/2)
 C(R,bark,x,y+.69,z,.038,.72)
 crown(x,y+1.15,z,.39,green)
 for(let j=0;j<14;j++)O(R,0xe88827,x+.355*cos(j*2.4),y+1.04+.13*cos(j),z+.355*sin(j*2.4),.064,.063,.064,6)
}
const sides=[-1,1], cream=0xffe5b7, brass=0xd9a052
function foundation(){
 const tile=[0xb49879,0xd4cbb8,0xe0c397,0x456052,0xaa9183,0x585564][era]
 const edge=[0x514036,0xb7a991,0x9a7151,0x464452,0x65473b,0x4a4150][era]
 // 30 by 30 cutaway. The streets, river basins and hills share one solid plinth.
 B(R,edge,-1,-.857,-1,29.98,1.675,29.98)
 B(R,0x25222a,-1,-1.69,-1,30.02,.18,30.02)
 B(R,era===3?0x46576e:0xa1784d,-1,-1.572,-1,30.03,.047,30.03)
 B(R,tile,-1,-.086,-1,30,.166,30)
 for(let i=0;i<4;i++){
  const f=G(R,-1,0,-1,i*pi/2)
  for(let j=0;j<33;j++){
   const x=(j-16)*.908
   B(f,era===3?0x365247:era===1?0xdbc9ae:edge,x,-.095,14.864,.898,.217,.304)
   for(let k=0;k<4;k++){
    const c=new T.Color(edge).multiplyScalar(r(.74,1.22))
    B(f,c.getHex(),x+(k%2?.113:0),-.361-.337*k,14.961,.899,.328,r(.098,.171))
   }
   if((era===2||era===3||era===4)&&r()<.42)rock(f,pick(gravel),x,r(-1.37,-.53),14.99,r(.21,.51),r(.19,.4),.158)
  }
 }
}
function border(x,z,w,d,palette,low=false){
 B(R,stone,x,.086,z,w,.172,d)
 B(R,0x465731,x,.171,z,w-.112,.173,d-.112)
 const n=Math.max(1,Math.floor(Math.max(w,d)/.52))
 for(let j=0;j<n;j++){
  const k=(j+.5)/n-.5,X=x+(w>d?w*k:0),Z=z+(d>=w?d*k:0)
  if(low)bed(X,Z,.36,palette)
  else{
   crown(X,.4,Z,.349,colors)
   for(let i=0;i<6;i++){
    const px=X+.269*sin(i),pz=Z+.265*cos(i),y=.53+r(0,.089),tone=pick(palette)
    for(let b=0;b<6;b++){
     const a=i+b*tau/6
     leaf(px+.04*cos(a),y,pz+.04*sin(a),.049,.023,.034,tone,.42,-a)
    }
    leaf(px,y+.024,pz,.026,.018,.026,0xffcb68)
   }
  }
 }
}
function cafe(x,z,a){
 const g=G(R,x,0,z,a)
 C(g,iron,0,.212,0,.046,.429,.036,8)
 C(g,iron,0,.034,0,.149,.062,.112,10)
 C(g,wood,0,.445,0,.417,.057,.417,20)
 for(const s of sides){
  const chair=G(g,s*.604,0,.051,s*1.43)
  C(chair,wood,0,.25,0,.176,.053,.18,12)
  for(const t of sides){
   B(chair,iron,t*.116,.275,.116,.031,.541,.03)
   B(chair,iron,t*.116,.127,-.116,.031,.251,.03)
  }
  B(chair,wood,0,.486,.121,.317,.09,.042)
  C(g,cream,s*.218,.488,0,.105,.012,.105,12)
  C(g,cream,s*.218,.546,0,.049,.104,.07,18)
  ring(g,brass,s*.218,.594,0,.069,.004,pi/2)
  ring(g,cream,s*.218,.602,0,.066,.006,pi/2)
  C(g,0x452922,s*.218,.601,0,.061,.007,.061,10)
  ring(g,cream,s*.291,.55,0,.039,.012)
 }
 const note=G(g,-.069,.481,.199,.297)
 B(note,cream,0,0,0,.231,.017,.168)
 for(let i=0;i<6;i++)B(note,0x8b6647,-.019,.009,-.051+.017*i,i===5?.076:.138,.002,.004)
 B(note,0x994133,.071,.009,.025,.049,.003,.056)
 C(note,cream,.071,.012,.025,.016,.002,.016,9)
 ao(R,x,.035,z,2.24,1.29,a)
}
function cart(x,z,a,cargo){
 const g=G(R,x,0,z,a)
 for(let j=-3;j<=3;j++)B(g,wood,j*.173,.39,0,.169,.092,.747)
 for(let s of sides){
  B(g,bark,.51,.357,s*.214,2.136,.071,.068).rotation.z=-.082
  ring(g,iron,-.098,.326,s*.433,.285,.038,0,0,tau,22)
  for(let k=0;k<5;k++)B(g,wood,-.098,.326,s*.433,.034,.542,.046).rotation.z=k*pi/5
  C(g,brass,-.098,.326,s*.451,.078,.112).rotation.x=pi/2
  for(let j=0;j<3;j++)B(g,wood,0,.47+.112*j,s*.348,1.196,.095,.049)
  for(let t of sides)B(g,bark,t*.541,.574,s*.383,.081,.411,.047)
 }
 for(let i=0;i<3;i++){
  const u=(i-1)*.377
  if(cargo){
   C(g,0x906142,u,.673,0,.18,.5,.178,10)
   for(let h of [.486,.841])ring(g,iron,u,h,0,.182,.018,pi/2)
  }else for(let j=0;j<7+i%2*3;j++)B(g,j%3?cream:0x986641,u,.443+.04*j,.04,.338,.037,.491,r(-.062,.062))
 }
 ao(R,x,.02,z,2,1,a)
}
function books(x,z,angle){
 const g=G(R,x,.022,z,angle)
 B(g,wood,0,.295,0,1.63,.56,.653)
 B(g,bark,0,.589,.269,1.72,.181,.111)
 for(let i=-8;i<=8;i++){
  const h=r(.234,.373),u=i*.092
  B(g,pick([0x273f5d,0xae5333,0xa99557,0x713833,0xe5bb8d,0x314f48]),u,.592+h*.5,-.04,.087,h,.316).rotation.x=-.27
  B(g,cream,u,.59+h,-.066,.074,.026,.282).rotation.x=-.27
 }
}
function court({shop,market,stall,lamp,tree}){
 // The book fair spills out towards the gates and then yields to a kitchen garden.
 for(const [x,z,a] of [[-12.72,11.81,.13],[-10.28,11.78,.13],[5.41,11.88,.01],[7.83,11.79,.01],[11.96,6.77,1.57],[11.96,9.16,1.57]])shop(x,z,a,2.27,2,2.15)
 for(let k=0;k<3;k++){market(-3.45+k*2.21,12.42,.047);stall(11.79,-11.97+k*2.32,pi/2)}
 for(let k=0;k<4;k++)orange(10.51,-4.13+k*2.51,.03)
 for(let z of [-3.43,.417,4.11]){
  border(12.03,z,1.74,2.69,[0xf2d5af,0xf1b973,0xb74b3d])
  C(R,stone,12,.47,z,.361,.321,.284,18)
  O(R,0x374c22,12,.872,z,.438,.671,.438)
 }
 for(const x of [-14.89,-7.87,3.71,9.41]){lamp(x,12.67);tree(x,11.31,2.05)}
 cart(-5.89,11.92,.42,false);cart(10.66,12.44,.35,true)
 books(2.41,11.26,-.29);books(12.71,11.75,1.57)
 border(-6.42,13.39,3.1,.65,[0xb73431,0xe0974f])
 for(const z of [-14.27,-5.67,2.08,10.84])lamp(13.37,z)
 for(let j=0;j<4;j++){
  const x=10.81+j*.732
  C(R,wood,x,.417,-14.21,.329,.844,.311,12)
  for(const y of [.15,.69])ring(R,iron,x,y,-14.21,.328,.026,pi/2)
 }
}
function canal({launch,lamp,shop},industrial){
 // An inland basin between the warehouses and the book quays.
 const x=9.46
 reach(x,2.6,3.04,16.4)
 for(const s of sides){
  const X=x+s*1.552
  B(R,stone,X,.103,2.6,.261,.229,16.6)
  for(let j=0;j<23;j++){
   const z=-5.27+j*.724
   B(R,era===1?0xcbbea8:0x89705b,X,.251,z,.362,.121,.713)
   if(j%3===1){
    C(R,iron,X,.446,z,.081,.318,.069,10)
    C(R,brass,X,.614,z,.109,.043,.111,10)
    if(j<19)wire(R,iron,[[X,.546,z],[X,.347,z+1.086],[X,.546,z+2.172]],.018)
   }
  }
  for(let j=0;j<4;j++)lamp(X+s*.15,-3.66+j*4.35)
 }
 for(const z of [-5.68,10.91])B(R,stone,x,.122,z,3.51,.278,.356)
 const boat=live(G(R,x,.064,0))
 for(let k=-10;k<=10;k++){
  const w=.607*(1-.977*Math.pow(Math.abs(k)/10,4))
  B(boat,0x482e28,0,.159,k*.166,w*2,.341,.177)
  B(boat,industrial?0x835842:0x25596d,0,.216,k*.166,w*2+.061,.134,.174)
  B(boat,cream,0,.323,k*.166,w*2+.071,.044,.174)
 }
 B(boat,wood,0,.359,0,1.04,.104,2.72)
 B(boat,industrial?iron:0x395354,0,.699,-.61,.936,.562,1.071)
 B(boat,stone,0,.969,-.61,1.141,.077,1.129)
 launch(boat)
 for(let j=0;j<8;j++)B(boat,pick([cream,wood,0x6e4636,0x455954]),0,.65,.122+j*.145,.856,r(.291,.472),.141)
 updates.push(t=>{
  boat.position.z=2.73+4.16*sin(t*.156)
  boat.position.y=.055+.011*sin(2.12*t)
  boat.rotation.z=.027*sin(1.67*t);boat.rotation.x=.017*cos(t*1.33)
 })
 for(const z of [-13.29,-10.51,-7.83])shop(11.81,z,pi/2,2.51,industrial?3:2,2.16)
 for(const z of [-3.51,1.16,7.63,12.43])grove(12.62,.01,z,r(1.82,2.64))
 if(industrial){
  for(let j=0;j<3;j++)cart(12.02,3.36+j*1.18,-.083,true)
  for(let j=0;j<3;j++)shop(-11.46+j*2.71,11.86,0,2.59,3-j%2)
  for(let j=0;j<2;j++)shop(4.36+2.65*j,11.67,0,2.51,2+j)
  for(let i=0;i<3;i++)cafe(-3.366+i*2.12,12.296,r(-.34,.65))
  cart(8.6,12.62,.173,true)
  border(-1.15,10.77,5.17,.637,[0xb85331,0xfac376])
 }else{
  for(let j=0;j<3;j++)cafe(-9.63+j*2.09,11.75,.233)
  for(let j=0;j<2;j++)shop(2.171+2.97*j,11.72,0,2.75,2)
  shop(-12.66,11.79,0,3.36,2)
  for(let j=0;j<3;j++)books(12.39,3.31+j*1.37,pi/2)
  books(7.59,11.81,.71);cart(-1.633,12.38,-.43,false)
  for(let j=0;j<3;j++){
   const u=-9.63+j*2.09
   for(let k=0;k<7;k++)
    B(R,k%2?0x406189:0xffedc5,u+.28*(k-3),1.749,10.57,.283,.053,1.459).rotation.x=.189
   for(const s of sides)C(R,wood,u+s*.944,.838,11.162,.033,1.657,.027,8)
  }
  for(let k=0;k<4;k++)books(7.155,3.01+k*1.11,pi/2)
  border(-7.61,13.281,6.8,.648,[0xa04436,0xfffcce])
  border(-3.87,11.55,.82,2.478,[0xb3b9fb,0xf6daa4])
 }
 for(const [u,v] of [[12.47,-1.267],[12.35,9.938],[11.75,12.273]]){
  border(u,v,1.585,.841,[0xc87041,0xe4be86,0xa53929])
 }
 for(let j=0;j<6;j++)lamp(-14.33+j*4.44,13.42)
}
function gardens({lamp,shop,tree}){
 for(let i=0;i<4;i++)shop(11.872,-11.724+3.157*i,pi/2,2.954,2)
 for(let j=0;j<6;j++){
  const x=-14.581+j*2.315
  border(x,11.88,1.792,2.968,[0xffffcb,0x9f392f,0xebab42])
  const h=r(.816,1.36)
  O(R,0x425533,x,.966,11.84,.361,h,.366)
  for(let k=0;k<145;k++){
    const u=(k+.5)/145,theta=k*2.399,rad=.32*Math.sqrt(1-u*u)*(.96+.1*sin(k*33))
    leaf(x+rad*cos(theta),.965+u*h,11.84+rad*sin(theta),.09,.108,.077,green[(k*3+j)%5],.26*sin(k),theta)
  }
  lamp(x+.831,10.204)
 }
 for(let j=0;j<3;j++){
  const z=1.58+j*2.781
  border(12.162,z,2.886,2.276,[0xf7f3d2,0xda6e3a,0xb83b27])
  tree(12.18,z,2.78,true)
 }
 // A stone grotto, split stair and curved descent at the end of the promenade.
 const g=G(R,7.86,0,11.1,.58)
 for(let k=0;k<53;k++){
  const x=r(-3.96,3.96),z=r(-1.13,.57)
  if(Math.abs(x)<1.04)continue
  const h=r(.36,1.66)
  rock(g,pick(gravel),x,.21,z,.736,h,.645)
  rock(g,pick(green),x,h+.171,z,.509,.218,.51)
 }
 B(g,0x282123,0,.544,-.41,1.489,1.099,.136)
 C(g,0x282123,0,1.082,-.414,.749,.142,.75,24).rotation.x=pi/2
 for(let s of sides){
  B(g,stone,s*.854,.572,-.42,.297,1.129,.482)
  for(let j=0;j<12;j++){
   const u=j/11,X=s*(1.336+1.72*u),Z=1.416-.68*u*u
   const a=s*(.094+u*.601),Y=.18+j*.162
   const stair=G(g,X,0,Z,a)
   B(stair,0xb29878,0,Y*.5,0,.231,Y,.992)
   B(stair,0xf0dab5,0,Y+.023,0,.234,.068,1.041)
   for(let k of sides)B(stair,stone,0,Y+.164,k*.517,.238,.324,.132)
  }
  for(let j=0;j<8;j++){
   const x=s*(1.428+.316*j)
   rock(g,pick([0x58612f,0x414b24,0x496034]),x,.228,1.977-.39*j/7,.473,r(.191,.441),.397)
   if(j%2===0)for(let k=0;k<13;k++)O(g,pick([cream,0xe2a641,0x979152]),x+r(-.21,.21),.57+r(-.12,.08),1.973-.39*j/7+r(-.163,.163),.044,.053,.042,6)
  }
  C(g,0x414c29,s*3.416,1.351,-.386,.284,2.31,.072,10)
  for(let k=0;k<5;k++)rock(g,pick(green),s*3.476,.789+k*.426,-.376,.36-.035*k,.491,.378-.04*k)
  B(g,stone,s*2.923,2.055,.211,.983,.19,1.074)
  C(g,iron,s*1.149,.588,1.843,.039,1.16,.03,8)
  C(g,warm,s*1.149,1.236,1.843,.094,.235,.112,6)
  C(g,iron,s*1.149,1.398,1.843,.135,.127,.012,8)
 }
 for(let j=0;j<=14;j++){
  const a=pi*j/14
  B(g,stone,.892*cos(a),1.08+.892*sin(a),-.382,.298,.188,.496).rotation.z=a
 }
 for(let j=0;j<11;j++){
  const x=(j-5)*.594
  B(g,stone,x,2.073,-.399,.587,.166,1.142)
  B(g,0xeed2a4,x,2.322,-.827,.588,.339,.19)
  B(g,0xffe4bd,x,2.517,-.826,.59,.058,.248)
  if(j%2===0){
   B(g,stone,x,2.352,.078,.137,.463,.138)
   O(g,brass,x,2.631,.079,.084)
  }
 }
 B(g,stone,0,2.574,.086,5.988,.076,.122)
 for(let j=0;j<54;j++){
  const x=r(-3.43,3.43)
  rock(g,pick(green),x,2.119,-1.262,.267,r(.177,.624),.249)
 }
 for(let j=0;j<7;j++)B(g,0xb8a083,0,.02,.127+.366*j,2.021,.066,.346)
 for(const x of [-1.9,.51,2.52])books(x,11.56,.13)
 for(const x of [-2.91,3.43,12.73])grove(x,.019,12.26,2.312,true)
}
function woodlands({tree,shop,lamp}){
 // Overlapping tufts and irises soften the transition from paving to stream.
 for(let s of sides)for(let j=0;j<55;j++){
  const z=4.87+j*.152
  if(Math.abs(z-7.2)<1.02)continue
  const off=.83*sin(Math.max(0,z-9.7)*1.031)
  const x=1.02+s*r(1.14,1.65)+off
  const h=r(.126,.49)
  rock(R,pick([0x344834,0x304b34,0x305244,0x364f42]),x,.091,z,.49,h,.328,1)
  for(let k=0;k<22;k++){
   const X=x+r(-.281,.287),Z=z+r(-.265,.273),A=r(-1,1)
   const l=r(.084,.26),shade=pick(blue)
   spray(X,h-.019,Z,.097,.114+l,k*.365,A*.53,shade)
   if(k%5===0){
    const tint=pick([0x518cd5,0x8ea7e4,0xafcced])
    for(let b=0;b<5;b++){
     const a=k+b*tau/5
     leaf(X+.032*cos(a),h+.207,Z+.032*sin(a),.045,.017,.026,tint,.51,-a)
    }
    leaf(X,h+.221,Z,.016,.015,.016,0xffdeb1)
   }
  }
 }
 const bend=z=>.83*sin((z-9.7)*1.031)
 reach(1.02,11.66,2.006,4.02,.071,bend)
 for(let s of sides)for(let j=0;j<13;j++){
  const z=9.62+.317*j,x=1.02+s*1.16+bend(z)
  rock(R,pick(gravel),x,.143,z,.359,r(.137,.389),.401,1)
  if(j%3===0)bed(x+s*.297,z,.28,[0x6092e0,0xbcceff])
 }
 for(let j=0;j<18;j++){
  const z=-14.48+1.498*j
  if(j<8||j>14)tree(r(11.224,12.741),z,r(2.218,4.87),true)
  else if(j%2)grove(12,.027,z,r(1.93,2.67))
  const X=r(12.5,13.53)
  for(let k=0;k<4;k++){
   const Z=z+r(-.712,.725)
   rock(R,pick(gravel),X,.085,Z,r(.213,.548),r(.141,.396),.347)
   crown(X-.12,.312,Z,r(.157,.514),blue)
   if(k%2)bed(X-.32,Z,.355,[0x5473c1,0x3d71cb,0x9aa5ff])
  }
  bed(10.641,z,.701,[0x316dca,0x719bf5,0x7783ec])
 }
 for(let j=0;j<16;j++){
  const x=-14.9+1.74*j
  if(x>-.52&&x<3.12)continue
  if(x<-6.6||x>8.29)tree(x,r(11.193,12.664),r(1.727,3.74),true)
  for(let k=0;k<4;k++){
   const X=x+r(-.597,.598),Z=r(12.572,13.486)
   rock(R,pick([0x304734,0x2b473d,0x273c30]),X,.123,Z,.438,.202,.403)
   bed(X,Z,.43,[0x97c1f9,0x7b75e4,0x5396d3])
  }
 }
 shop(-4.94,11.42,.35,2.28,1);shop(5.25,11.58,-.23,2.143,1)
 for(const [x,z] of [[-2.427,11.444],[8.114,11.68],[11.936,3.87]]){
  const g=G(R,x,0,z,.81)
  C(g,0xb39779,0,.492,0,.641,.984,.476,16)
  C(g,0x893e3a,0,1.248,0,1.017,.764,.236,22)
  O(g,0x893e3a,0,1.611,0,.249,.136,.257)
  for(let j=0;j<12;j++){
   const a=j*2.4,d=r(.282,.841)
   O(g,0xd5ab91,cos(a)*d,1.871-d,sin(a)*d,.089,.051,.08,6)
  }
  B(g,wood,0,.359,.578,.405,.718,.149)
  for(let s of sides){
   const f=G(g,0,.577,0,s*1.21)
   B(f,warm,0,0,.539,.269,.294,.089)
   B(f,wood,0,.021,.61,.312,.036,.033);B(f,wood,0,0,.607,.032,.336,.037)
  }
 }
 for(const x of [-6.531,-1.163,3.338,7.45])lamp(x,10.35)
}
function boulevard({lamp,shop}){
 for(const z of [-13.821,-10.941,-8.07,3.252,6.116])shop(11.797,z,pi/2,2.649,3,2.27)
 for(let j=0;j<3;j++)shop(-12.691+j*2.982,11.571,0,2.83,j===0?3:2)
 for(let j=0;j<4;j++)cafe(-3.67+j*2.27,11.742,.052)
 for(const x of [7.5,10.713]){
  const g=G(R,x,0,11.832,.272)
  B(g,iron,0,.55,0,1.879,1.079,1.11)
  B(g,warm,0,1.365,0,1.656,.773,.943)
  B(g,0x385557,0,1.839,0,2.22,.218,1.487)
  B(g,brass,0,1.75,0,2.286,.044,1.544)
  for(const s of sides){
   for(const t of sides)B(g,iron,s*.856,1.366,t*.508,.106,.798,.103)
   for(let j=-3;j<=3;j++){
    const f=G(g,j*.244,.637,s*.643,s===1?0:pi)
    f.rotation.x=-.29
    B(f,cream,0,0,0,.219,.316,.037)
    for(let k=-3;k<=3;k++)B(f,bark,0,k*.032,.021,.176,.011,.009)
   }
  }
 }
 for(let j=0;j<9;j++)lamp(-14.211+j*3.416,13.18)
 for(const x of [-5.386,5.089,12.53])grove(x,.04,11.469,2.381)
 for(let j=0;j<3;j++)border(-2.76+2.749*j,13.25,2.215,.713,[0xffbacd,0xce5f54])
}
export function landscape(i,tools){
 era=i;blades=[]
 colors=[green,green,green,blue,autumn,green][i]
 foundation()
 if(i===0)court(tools)
 if(i===1||i===4)canal(tools,i===4)
 if(i===2)gardens(tools)
 if(i===3)woodlands(tools)
 if(i===5)boulevard(tools)
 plant()
 flushSprigs()
}
