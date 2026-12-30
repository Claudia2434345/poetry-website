import {root,group as G,box as B,cyl as C,ring,rod,wire,orb as O,hearth,ao,pi,tau,sin,cos,live,updates,pick,rand} from './core.js'
const  brass=0xc29752,wood=0x784930,oak=0x492a20,iron=0x313337,gold=0xd9a052,paper=0xeed6b1,sides=[-1,1]
const amber=hearth(0xffbf66)
export function printShop(x,z){
 const g=G(root,x,.031,z,.057)
 B(g,wood,0,.082,0,4.44,.182,2.76)
 for(let j=-6;j<=6;j++)B(g,pick([0x82573a,0x906445,0x76563e]),0,.193,j*.211,4.43,.043,.206)
 B(g,0xbd996f,0,1.27,-1.279,4.441,2.22,.144)
 B(g,0xc4a982,-2.161,1.27,0,.139,2.22,2.657)
 for(const y of [.269,1.945,2.398]){
  B(g,oak,0,y,-1.237,4.493,.114,.168)
  B(g,wood,-2.143,y,0,.193,.122,2.731)
 }
 for(let j=0;j<5;j++)B(g,oak,-2.15+j*1.076,1.33,-1.194,.107,2.202,.108)
 for(const x of [-1.612,1.607]){
  B(g,wood,x,1.382,-1.068,.883,.992,.133)
  B(g,amber,x,1.382,-.991,.729,.823,.031)
  for(let j=-1;j<=1;j++){
   B(g,oak,x+.207*j,1.382,-.951,.027,.826,.029)
   B(g,oak,x,1.382+j*.26,-.951,.74,.027,.028)
  }
 }
 const printing=G(g,-.262,.208,-.104)
 for(const s of sides){
  B(printing,oak,s*.581,.117,0,.207,.218,1.728)
  B(printing,wood,s*.581,.97,0,.166,1.86,.218)
  rod(printing,oak,[s*.581,.148,.719],[s*.581,.599,0],.059)
  B(printing,iron,s*.58,1.172,0,.183,.128,.231)
 }
 for(const y of [.586,1.435,1.839])B(printing,oak,0,y,0,1.574,.161,.32)
 B(printing,wood,0,.677,.137,.928,.121,1.513)
 B(printing,iron,0,.761,.148,.798,.052,1.397)
 B(printing,paper,0,.798,.552,.662,.019,.611)
 C(printing,iron,0,1.579,0,.098,.983)
 for(let j=0;j<5;j++)ring(printing,gold,0,1.573+j*.041,0,.102,.014,pi/2)
 const platen=live(G(printing))
 B(platen,oak,0,0,0,.896,.142,.618)
 B(platen,iron,0,-.081,0,.891,.034,.594)
 C(platen,iron,0,.241,0,.116,.434)
 const lever=live(G(printing,0,1.246,.02))
 rod(lever,wood,[0,0,0],[0,0,1.05],.042,.029)
 O(lever,oak,0,0,1.057,.069)
 updates.push(t=>{
  const angle=.5+.5*cos(t*1.29)
  lever.rotation.y=1.157*angle-.69;platen.position.y=1.107-.209*angle
 })
 for(const x of [1.41,-1.582]){
  B(g,wood,x,.824,0,.912,.135,1.88)
  for(const s of sides)for(const a of sides)B(g,oak,x+.38*s,.509,a*.826,.091,.682,.091)
  for(let k=-1;k<=1;k++){
   const h=rand(.134,.384)
   B(g,paper,x,.892+h/2,k*.562,.743,h,.51)
   for(let j=0;j<6;j++)B(g,oak,x, .899+h,k*.562+(j-2.5)*.059,j===0?.374:.614,.009,.018)
   for(let j=0;j<5;j++)B(g,0xbda584,x,.925+h*j/6,k*.562,.758,.011,.514)
  }
 }
 for(let j=-2;j<=2;j++){
  B(g,paper,j*.376,1.656,-1.096,.34,.466,.019)
  for(let k=0;k<6;k++)B(g,oak,j*.376,1.519+k*.051,-1.079,.263,.012,.012)
 }
 ao(root,x,.022,z,5,3)
}
export function motorCar(x,z,a){
 const g=G(root,x,.017,z,a),tint=pick([0x473b38,0x532b24,0x182735])
 B(g,iron,0,.241,0,1.284,.137,.639,0,.045)
 B(g,tint,.062,.459,0,1.347,.364,.596,0,.081)
 B(g,tint,-.179,.737,0,.876,.625,.61,0,.106)
 B(g,iron,-.183,1.036,0,.908,.112,.665,0,.047)
 B(g,oak,.733,.463,0,.04,.24,.443)
 for(let j=-4;j<=4;j++)B(g,iron,.761,.464,j*.045,.037,.24,.021)
 for(let s of sides){
  B(g,0x48505a,-.182,.82,s*.305,.706,.305,.034,0,.012)
  B(g,tint,-.082,.798,s*.326,.037,.344,.042)
  B(g,brass,-.222,.619,s*.326,.094,.024,.036)
  B(g,0x535761,-.189+s*.426,.814,0,.042,.289,.446)
  O(g,amber,.732,.493,s*.269,.059,.077,.074)
  for(let t of sides){
   const f=G(g,t*.448,.189,s*.365)
   C(f,0x18171a,0,0,0,.186,.104,.186,20).rotation.x=pi/2
   C(f,0x767473,0,0,s*.064,.099,.03,.102,16).rotation.x=pi/2
   O(f,gold,0,0,s*.087,.045,.046,.025)
   ring(f,tint,0,0,0,.228,.039,0,0,pi,20)
  }
 }
 ao(root,x,.03,z,1.964,1.13,a)
}
export function tramDetails(g){
 for(let s of sides){
  B(g,gold,0,.841,s*.609,3.064,.031,.017)
  B(g,wood,0,.401,s*.611,3.123,.047,.018)
  for(let j=-3;j<=3;j++){
   const f=G(g,j*.437,1.192,s*.603,s===1?0:pi)
   B(f,0x57392a,0,-.247,0,.298,.094,.036)
   B(f,0xa87643,-.12,-.17,0,.052,.137,.034)
   B(f,wood,0,.155,0,.423,.032,.028)
   B(f,wood,.166,0,0,.025,.684,.028)
   B(f,oak,-.159,0,0,.027,.678,.034)
  }
  for(const x of [-1.465,1.465]){
   B(g,oak,x,1.186,s*.603,.092,.662,.047)
   B(g,brass,x,.764,s*.631,.022,.557,.024)
  }
  for(let k=-2;k<=2;k++){
   B(g,wood,s*1.619,1.183,.19*k,.028,.606,.037)
  }
  B(g,iron,s*1.654,1.482,0,.054,.192,.578,0,.019)
  for(let k=-2;k<=2;k++)B(g,amber,s*1.686,1.479,k*.087,.015,.072,.038)
  ring(g,brass,s*1.635,.676,0,.132,.026,0,pi/2)
  for(let j=-3;j<=3;j++)B(g,0x50505a,j*.42,1.77,s*.489,.053,.023,.144)
 }
 for(let j=-5;j<=5;j++)B(g,0x574f4b,j*.177,1.909,0,.066,.026,.562)
 for(let s of sides)rod(g,iron,[-1.153,2.47,s*.096],[.618,2.18,s*.195],.019)
 B(g,brass,-1.239,2.501,0,.075,.046,.56)
}
