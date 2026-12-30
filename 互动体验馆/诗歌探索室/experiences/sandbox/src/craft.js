import {spray} from './sprigs.js'
import {reach} from './water.js'
import {trainX} from './railway.js'
import {pennant} from './movement.js'
import { hearth,T,root,group,box,cyl,orb,rock,rod,ring,mesh,quad,flat,wire,live,rand,pick,updates,pi,tau,ao,cos,sin } from './core.js'

const gilt=0xd9a052, slate=0x38404b, lime=0xead4b2, sandstone=0xc4a587, umber=0x594433
const glass=0x242330, iron=0x322831, mahogany=0x6e3324, sides=[-1,1]
const fire=hearth(0xffbe61),soft=flat(0xffe0a4)
function radial(parent,n,build){
 for(let k=0;k<n;k++)build(group(parent,0,0,0,tau*k/n),k)
}
function profile(parent,x,y,z,points,color,segments=32){
 const path=points.map(([r,h])=>new T.Vector2(r,h))
 mesh(parent,new T.LatheGeometry(path,segments),color,x,y,z)
}
function band(parent,x,y,z,w,d,depth=.15){
 for(const [dy,growth,thick,c] of [[-.055,0,.07,umber],[0,.05,.06,sandstone],[.066,.13,.08,lime]]){
  box(parent,c,x,y+dy,z,w+growth,thick,d+growth)
 }
}
function arch(parent,x,y,z,r,h,lit=false){
 const g=group(parent,x,y,z)
 const c=lit?fire:glass
 box(g,c,0,h/2,0,r*2,h,.062)
 cyl(g,c,0,h,0,r,.067,r,24).rotation.x=pi/2
 ring(g,lime,0,h,.021,r+.036,.054,0,0,pi,20)
 for(const s of sides){
  box(g,lime,s*(r+.035),h/2,0,.092,h,.105)
  box(g,sandstone,s*(r+.035),h,0,.138,.075,.138)
 }
 box(g,umber,0,h/2,.043,.03,h+r,.024)
 box(g,umber,0,h,.044,r*2,.032,.024)
 box(g,umber,0,h*.49,.044,r*2,.032,.024)
 box(g,lime,0,0,.03,r*2+.21,.075,.155)
 box(g,gilt,0,h+r+.041,.058,.075,.137,.08)
}
function balustrade(parent,x,y,z,w,angle=0){
 const g=group(parent,x,y,z,angle)
 box(g,sandstone,0,.042,0,w,.085,.13)
 box(g,lime,0,.38,0,w,.066,.14)
 const count=Math.ceil(w/.165)
 for(let i=0;i<=count;i++){
  const u=w*(i/count-.5)
  cyl(g,lime,u,.206,0,.056,.263,.032,7)
  if(i%7===0||i===count){
   box(g,lime,u,.22,0,.165,.44,.165)
   orb(g,gilt,u,.506,0,.073)
  }
 }
}
function finial(parent,x,y,z){
 cyl(parent,gilt,x,y+.24,z,.044,.53,.008)
 orb(parent,gilt,x,y+.185,z,.078)
}
function roof(parent,w,d,h,top,color){
 const corners=[[-1,1],[1,1],[1,-1],[-1,-1]]
 const vertex=([x,z],level)=>[x*(w+.19)*.5*(level?top:1),h+level,z*(d+.19)*.5*(level?top:1)]
 for(let j=0;j<4;j++){
  const a=corners[j],b=corners[(j+1)%4]
  quad(parent,color,vertex(a,0),vertex(b,0),vertex(b,1),vertex(a,1))
 }
 for(const s of sides)for(const k of sides){
  rod(parent,umber,[s*(w+.19)/2,h,k*(d+.19)/2],[s*(w+.19)*top/2,h+1,k*(d+.19)*top/2],.048)
 }
 box(parent,slate,0,h+1,0,(w+.19)*top,.067,(d+.19)*top)
}
function dormer(g,x,y,z){
 box(g,sandstone,x,y,z,.372,.396,.39)
 box(g,glass,x,y,z+.207,.22,.255,.021)
 box(g,lime,x,y,z+.225,.024,.26,.023)
 for(const s of sides)box(g,slate,x+s*.11,y+.262,z,.298,.062,.49).rotation.z=-s*.56
}
export function palace(){
 const g=group(root,-9.23,.56,-.7,pi/2)
 box(g,sandstone,0,-.3,1.47,8.53,.59,6.35)
 box(g,lime,0,-.035,1.47,8.62,.1,6.4)
 for(const [x,w,d,h] of [[0,2.25,2.84,3.49],[-2.25,2.25,2.32,3.12],[2.25,2.25,2.32,3.12],[-3.8,.87,2.76,3.43],[3.8,.87,2.76,3.43]]){
  const wing=group(g,x,0,0)
  box(wing,sandstone,0,h*.5,0,w,h,d)
  for(const y of [.15,1.25,h-.12])band(wing,0,y,0,w,d)
  roof(wing,w,d,h,.6,slate)
  for(const s of sides){
   const face=group(wing,0,0,s*d/2,s>0?0:pi)
   const n=w<1?1:3
   for(let i=0;i<n;i++){
    const u=(i-(n-1)*.5)*w/n
    arch(face,u,.19,.025,.199,.672,rand()<.24)
    arch(face,u,1.51,.025,.182,.776,rand()<.19)
    box(face,glass,u,h-.454,.025,.237,.187,.031)
    dormer(face,u,h+.306,-.124)
   }
   for(let i=0;i<=n;i++){
    const u=w*(i/n-.5)
    cyl(face,lime,u,1.66,.112,.079,h-.38,.063,10)
    for(const y of [.21,1.37,h-.29])box(face,lime,u,y,.113,.186,.112,.19)
    finial(face,u,h,.108)
   }
   if(!x){
    balustrade(face,0,1.31,.36,w)
    box(face,lime,0,1.28,.21,w,.103,.52)
    ring(face,gilt,0,3.13,.158,.255,.044)
    for(const k of sides)box(face,lime,k*.578,3.62,.094,1.31,.108,.21).rotation.z=-k*.377
   }
  }
  if(w<1){
   const f=group(wing,Math.sign(x)*w/2,0,0,Math.sign(x)*pi/2)
   for(let k=-1;k<=1;k++)for(const y of [.24,1.53])arch(f,k*.84,y,0,.22,.82)
  }
 }
 for(const s of sides){
  balustrade(g,s*2.61,0,4.52,3.17)
  balustrade(g,s*4.19,0,2.89,3.24,pi/2)
  const garden=group(g,s*2.45,0,2.96)
  box(garden,0x526337,0,.06,0,2.88,.11,2.38)
  for(const a of sides)for(const b of sides){
   ring(garden,0x394721,.65*a,.15,.49*b,.442,.093,pi/2)
   for(let k=0;k<8;k++)orb(garden,pick([lime,0xe7b449,0xb85243]),.65*a+.24*sin(k),.184,.49*b+.24*cos(k),.058)
  }
  cyl(garden,sandstone,0,.155,0,.524,.23,.53,32)
  cyl(garden,0x659696,0,.28,0,.465,.033,.465,32)
  profile(garden,0,.29,0,[[.22,0],[.055,.23],[.275,.31],[.26,.37],[.04,.35],[.03,.58]],lime)
  finial(garden,0,.8,0)
 }
 for(let j=0;j<6;j++)box(g,lime,0,-.54+j*.091,4.99-j*.143,1.97,.108,.189)
 ao(g,0,0,0,10,5)
}
export function church(){
 const g=group(root,.05,0,-7.86)
 box(g,sandstone,0,1.78,0,3.61,3.56,3.32)
 roof(g,3.63,3.23,3.56,.53,slate)
 for(const s of sides){
  const f=group(g,s*1.81,0,0,s*pi/2)
  for(const x of [-1,0,1])arch(f,x,.66,.04,.26,1.81,true)
  const belfry=group(g,s*1.326,0,1.42)
  box(belfry,sandstone,0,2.23,0,1.28,4.46,1.28)
  for(const h of [.24,2.61,3,4.39])band(belfry,0,h,0,1.33,1.33)
  radial(belfry,4,f=>{
   arch(f,0,3.17,.65,.229,.606)
   arch(f,0,.58,.65,.214,1.38)
   for(const k of sides)cyl(f,lime,k*.519,2.18,.68,.084,4.3,.071,8)
   box(f,lime,0,4.51,.68,.62,.098,.12)
  })
  profile(belfry,0,4.48,0,[[.77,0],[.55,.26],[.69,.6],[.66,.91],[.32,1.31],[.175,1.45],[.31,1.5],[.202,1.72],[.09,2.07],[.001,2.32]],slate)
  for(const [h,r] of [[4.52,.745],[5.09,.696],[5.98,.32],[6.12,.27]])ring(belfry,gilt,0,h,0,r,.029,pi/2)
  finial(belfry,0,6.71,0)
  box(belfry,gilt,0,7.083,0,.348,.037,.044)
 }
 arch(g,0,.13,1.72,.47,1.33)
 ring(g,gilt,0,2.78,1.734,.44,.061)
 cyl(g,glass,0,2.78,1.7,.41,.099,.41,32).rotation.x=pi/2
 for(let j=0;j<9;j++)box(g,lime,0,2.78,1.765,.83,.024,.025).rotation.z=j*pi/9
 for(const s of sides)box(g,lime,s*.46,3.64,1.74,1.18,.125,.28).rotation.z=-s*.53
 finial(g,0,3.95,1.71)
}
export function instrument(g){
 const stone=0x98816a
 profile(g,0,.48,0,[[1.39,0],[1.39,.065],[1.22,.14],[1.22,.26],[.95,.32],[.762,.5],[.656,1.24],[.94,1.48],[1.04,1.57],[1.04,1.72],[.78,1.82],[.16,1.82],[.11,2.3]],stone,48)
 for(const [y,r] of [[.57,1.36],[.763,1.2],[1.94,.964],[2.14,1.056],[2.25,.9]])ring(g,gilt,0,y,0,r,.031,pi/2,0,tau,72)
 radial(g,8,f=>{
  wire(f,sandstone,[[0,.795,1.11],[0,.976,1.18],[0,1.34,.861],[0,1.837,.76],[0,2.02,.95]],.109,16,9)
  ring(f,stone,0,.957,1.1,.152,.058,0,pi/2)
  const sun=group(f,.334,1.382,.81,pi/8)
  orb(sun,gilt,0,0,0,.108,.108,.054)
  for(let j=0;j<8;j++)box(sun,gilt,0,0,0,.402,.019,.022).rotation.z=j*pi/8
 })
 const body=group(g,0,4.197,0)
 orb(body,gilt,0,0,0,.554,.554,.554,48)
 cyl(body,gilt,0,0,0,.044,4.24)
 for(const s of sides){
  orb(body,gilt,0,s*1.973,0,.099)
  ring(body,gilt,0,s*.072,0,1.87,.032,pi/2,0,tau,128)
 }
 profile(body,0,0,0,[[1.75,-.068],[1.88,-.068],[1.88,.068],[1.75,.068],[1.75,-.068]],gilt,128)
 radial(body,120,(f,k)=>box(f,umber,0,.07,1.83,.015,.011,k%5?.055:.122))
 const rotor=live(group(body))
 for(const [a,b,r] of [[0,0,1.72],[0,pi/2,1.68],[.87,.5,1.5],[-.67,-.4,1.31],[.52,1.8,1.19]]){
  const f=group(rotor,0,0,0,b)
  f.rotation.order='YXZ';f.rotation.x=a
  for(const z of [-.04,.04])ring(f,gilt,0,0,z,r,.041,0,0,tau,96)
  for(let j=0;j<12;j++)orb(f,gilt,r*cos(j*pi/6),r*sin(j*pi/6),0,.072)
 }
 const planets=live(group(body))
 for(let j=0;j<3;j++){
  const arm=group(planets,0,0,0,j*tau/3)
  arm.rotation.z=.39*sin(j*4)
  rod(arm,gilt,[0,0,0],[1.05,0,0],.019)
  orb(arm,j?gilt:slate,1.05,0,0,j?.103:.16,.13,.13,16)
 }
 updates.push(t=>{rotor.rotation.y=t*.137;planets.rotation.y=-t*.29})
}
import {shopWindow,sign} from './roofs.js'
export function facade(g,w,d,h,era,paint,timber){
 const wood=0x4a2b21,stone=era===5?0x928283:lime
 for(const side of sides){
  const f=group(g,0,0,side*d/2,side===1?0:pi)
  if(timber){
   // Keep braces clear of the casements.
   for(const x of [-.468,-.166,.166,.468])box(f,wood,x*w,h/2,.049,.084,h,.084)
   for(let j=1;j<h-.5;j++){
    const y=j*.97+.092
    for(const k of sides){
     for(const q of [-1,1]){
      box(f,wood,k*w*.322+q*.114,y+.114,.054,.284,.042,.055).rotation.z=q*.646
     }
    }
    box(f,wood,0,y+.212,.056,w,.054,.072)
    box(f,wood,0,y+.758,.056,w,.054,.072)
   }
  }else if(era===0||era===2){
   for(const x of sides)for(let y=.31;y<h-.12;y+=.36)box(f,stone,x*(.5*w-.094),y,.044,.167,.165,.069)
  }else if(era===5){
   for(const x of sides)box(f,0x382e38,x*.428*w,h/2,.043,.085,h,.094)
  }
  const shop=group(f,0,0,.131)
  const frame=era===1?0x395469:era===5?0x362735:pick([wood,0x43362e,0x6d3727,0x37433f])
  box(f,frame,0,.582,.051,w-.17,.914,.101)
  for(const k of sides){
   const x=k*w*.303
   shopWindow(shop,x,.497,.009,w*.317)
   box(shop,frame,k*w*.458,.517,.032,.076,.909,.167)
   box(shop,frame,k*w*.147,.517,.034,.062,.909,.162)
   if(rand()<.56)for(let j=0;j<6;j++){
    const height=rand(.085,.171)
    box(shop,pick([lime,umber,mahogany,gilt,slate]),x+(j-2.5)*.069,.303+height*.5,.163,.062,height,.108).rotation.z=j===0?.144:0
   }
  }
  box(shop,frame,0,1.016,.033,w+.038,.121,.282)
  box(shop,gilt,0,1.062,.182,w+.038,.016,.025)
  if(rand()<.55){
   const ironwork=group(shop,-w*.385,1.294,.341,pi/2)
   box(ironwork,iron,0,.184,0,.671,.028,.022)
   box(ironwork,iron,-.117,.082,0,.017,.188,.022)
   box(ironwork,iron,.117,.082,0,.017,.188,.022)
   for(const s of sides)sign(group(ironwork,0,0,0,s===1?0:pi),0,-.126,.005,.285,era===5)
  }
  if(era>=4&&rand()<.57){
   const deck=group(f,0,1.105,.224)
   box(deck,stone,0,0,-.018,w*.862,.061,.412)
   box(deck,iron,0,.311,.171,w*.83,.036,.044)
   for(let j=-7;j<=7;j++)box(deck,iron,w*.058*j,.158,.17,.022,.307,.021)
   for(const j of sides)box(deck,iron,w*.409*j,.311,.026,.028,.036,.311)
  }else if((era===2||era===3)&&rand()<.69){
   for(const k of sides){
    const b=group(f,k*w*.333,1.195,.138)
    box(b,mahogany,0,0,0,.514,.143,.15)
    for(let i=0;i<5;i++){
     const x=i*.094-.194
     box(b,pick([0x37512c,0x678237]),x,.111,0,.102,rand(.11,.16),.143,rand(-.39,.39))
     orb(b,pick([0xb83729,0xecd6a7,0xeab673]),x,.183,.043,.039,.04,.034,6)
    }
   }
  }
 }
}
export function market(x,z,a){
 const f=group(root,x,0,z,a)
 for(const s of sides){
  rod(f,umber,[s*.749,0,.39],[s*.749,1.46,0],.03)
  rod(f,umber,[s*.749,0,-.39],[s*.749,1.46,0],.03)
 }
 box(f,umber,0,1.36,0,1.74,.06,.06)
 box(f,umber,0,.343,.12,1.534,.108,.78)
 for(let j=-2;j<=2;j++){
  const x=j*.273
  const page=group(f,x,1.063,.058)
  page.rotation.x=-.242
  box(page,lime,0,0,0,.25,.484,.024)
  for(let k=0;k<5;k++)box(page,umber,0,k*.047-.071,.016,.16,.011,.009)
  box(page,mahogany,0,.113,.014,.067,.062,.012)
  for(let k=0;k<3;k++){
   const book=group(f,x,.438+k*.085,.21,rand(-.11,.11))
   box(book,lime,0,0,0,.216,.071,.31)
   box(book,pick([mahogany,slate,gilt,umber]),0,.04,0,.233,.014,.323)
  }
 }
 ao(f,0,.016,0,2.1,1.33)
}
export function fair(){
 for(let k=0;k<4;k++){
  const g=group(root,8.33,0,-8.86+k*1.67,.28)
  cyl(g,0xb77f4f,0,.54,0,.834,1.084,.57,8)
  cyl(g,k%2?0x893626:0xcaa365,0,1.33,0,.73,.74,.048,8)
  radial(g,8,f=>rod(f,sandstone,[0,.017,.838],[0,1.66,.048],.021))
  cyl(g,umber,0,1.928,0,.024,.63)
  pennant(g,k*.84)
  ao(g,0,.019,0,2.53,2.53)
 }
 const stage=group(root,4.72,0,-7.94)
 for(let i=0;i<4;i++)box(stage,mahogany,0,i*.124+.063,1.988-i*.169,3.34,.133,.214)
 for(let j=-6;j<=6;j++){
  orb(stage,fire,j*.333,.676,1.346,.04)
  box(stage,mahogany,j*.33,.593,0,.326,.027,2.61)
 }
 for(const s of sides){
  box(stage,gilt,s*1.177,3.83,1.34,2.53,.136,.14).rotation.z=-s*.324
  for(let j=0;j<8;j++)orb(stage,0x8b1522,s*(.134+j*.26),3.27,1.31,.189,.18+.22*sin(j*.46),.14)
  for(let j=0;j<4;j++)box(stage,gilt,s*1.732,1.692+j*.036,1.077,1,.029,.429)
 }
 ring(stage,gilt,0,3.823,1.44,.22,.038)
}

// A riverbank with dressed stones and a tow path. The water shader follows world coordinates.
export function river(x,z,width,length,moonlight){
 const g=group(root,x,0,z)
 reach(x,z,width,length)
 for(const s of sides){
  const n=Math.ceil(length/.42)
  for(let j=0;j<n;j++){
   const u=(j-(n-1)*.5)*length/n
   if(moonlight){
    if(Math.abs(u)<1.04)continue
    rock(g,pick([slate,0x696356,0x3f574c]),s*width*.5,.112,u,.357,rand(.18,.42),.39,1)
    for(let k=0;k<6;k++)rod(g,0x66835b,[s*width*.55,.22,u],[s*width*.55+rand(-.185,.185),rand(.4,.67),u+rand(-.11,.11)],.023,.004,4)
   }else{
    box(g,sandstone,s*width*.48,.136,u,.186,.24,length/n-.018)
    if(j%5===2){
     cyl(g,iron,s*width*.48,.39,u,.056,.42)
     cyl(g,gilt,s*width*.48,.612,u,.078,.08)
     if(j<n-3)wire(g,iron,[[s*width*.48,.54,u],[s*width*.48,.371,u+2.5*length/n],[s*width*.48,.54,u+5*length/n]],.015)
    }
   }
  }
 }

}
export function launch(boat){
 for(const s of sides){
  for(let k=0;k<12;k++){
   const z=(k-5.5)*.23
   box(boat,mahogany,0,.429,z,1.007,.037,.215)
   cyl(boat,slate,s*.502,.567,z,.017,.303)
  }
  box(boat,gilt,s*.502,.713,0,.028,.044,2.74)
  box(boat,glass,s*.47,.735,-.61,.042,.284,.94)
  for(const z of [-1.08,-.77,-.43,-.13])box(boat,lime,s*.497,.735,z,.041,.296,.036)
  box(boat,fire,0,.794,s*1.413,.112,.197,.109)
  for(const z of [.16,.48,.8])box(boat,umber,0,.513,z,.86,.125,.176)
 }
 cyl(boat,iron,0,1.237,-.75,.096,.53)
 cyl(boat,mahogany,0,1.43,-.75,.115,.116)
 cyl(boat,gilt,0,1.515,-.75,.119,.036)
}
export function boulevard(train,modern){
 if(modern){
  for(const s of sides){
   for(let j=0;j<7;j++){
    const x=(j-3)*.437
    box(train,umber,x,1.35,s*.573,.398,.037,.038)
    box(train,mahogany,x+.201,1.2,s*.574,.058,.728,.043)
    box(train,0x934218,x,.61,s*.574,.36,.313,.048)
    box(train,0xe2a436,x,.615,s*.604,.29,.248,.017)
   }
   for(const z of [-.356,0,.356]){
    box(train,fire,s*1.565,1.197,z,.046,.528,.28)
    box(train,umber,s*1.596,1.289,z,.032,.031,.3)
   }
   orb(train,soft,s*1.59,.676,0,.07,.116,.116)
   box(train,iron,s*1.58,.255,0,.17,.112,1.24)
  }
  box(train,slate,0,1.812,0,2.274,.162,.851)
  rod(train,iron,[-.31,1.86,0],[.619,2.17,0],.029)
  rod(train,iron,[.619,2.17,0],[-1.26,2.48,0],.029)
  ring(root,iron,0,2.642,0,5.05,.015,pi/2,0,tau,96)
  radial(root,10,f=>{
   cyl(f,iron,0,1.544,5.996,.037,3.05)
   rod(f,iron,[0,2.64,6],[0,2.64,4.956],.024)
   rod(f,iron,[0,3,6],[0,2.64,5.19],.014)
   orb(f,fire,0,3.1,6,.068)
  })
 }else{
  for(const s of sides){
   for(const x of [-.1,.34,.78,1.22]){
    ring(train,slate,x,.902,0,.471,.034,0,pi/2)
    ring(train,mahogany,x,.268,s*.573,.193,.052,0,0,tau,16)
    const hub=live(group(train,x,.266,s*.607))
    for(let j=0;j<4;j++)box(hub,sandstone,0,0,0,.028,.344,.032).rotation.z=j*pi/4
    orb(hub,gilt,0,0,0,.041)
    updates.push(t=>hub.rotation.z=-trainX(t)/.193)

   }
   const link=live(box(train,gilt,.51,.328,s*.642,1.79,.046,.043))
   updates.push(t=>{
    const roll=-trainX(t)/.193
    link.position.set(.51+.117*cos(roll),.266+.117*sin(roll),s*.642)
   })
   box(train,iron,-1,1.29,s*.604,.051,.442,.024)
  }
  cyl(train,iron,1.53,.91,0,.359,.077,.359,24).rotation.z=pi/2
  box(train,mahogany,1.559,.39,0,.154,.149,1.13)
  for(let i=0;i<3;i++){
   const f=group(root,4.27+i*2.38,0,-8.4)
   for(let h=3.16;h<5.99;h+=.29)ring(f,umber,0,h,0,.418-h*.027,.019,pi/2)
   for(let k=0;k<17;k++)box(f,iron,.342,3.17+k*.166,.023,.035,.024,.271)
   for(const s of sides)box(f,iron,.342,4.57,s*.139,.038,2.86,.039)
   for(const s of sides)box(f,slate,0,3.04,s*.658,2.306,.119,1.522).rotation.x=s*.36
   box(f,umber,0,2.71,1.278,2.347,.127,.219)
   box(f,umber,0,.55,1.278,2.347,.153,.219)
  }
 }
}
export function moss(g,x,y,z,r){
 const colors=[0x4c683a,0x879045,0x2d513a,0x778446,0x577640]
 for(let k=0;k<17;k++){
  const a=k*2.399,dist=r*rand(.42,.95)
  const tint=pick(colors),X=x+dist*cos(a),Y=y+rand(-.47,.84)*r,Z=z+dist*sin(a)
  rock(g,tint,X,Y,Z,r*.34,r*.43,r*.35)
  for(let i=0;i<14;i++){
   const b=i*2.399+a,u=(i+.5)/14-.37,d=.32*r*Math.sqrt(1.-u*u)
   const size=r*(.23+.06*cos(i*6.91+k))
   spray(g.position.x+X+d*cos(b),Y+.41*r*u,g.position.z+Z+d*sin(b),size*.72,size,-b,-1.26+1.35*u,colors[(k+i)%5])
  }
 }
}
export function forest(){
 for(let j=0;j<150;j++){
  const x=rand(2.5,9.55),z=rand(-3.78,1.49)
  if(Math.hypot(x,z)<4.88)continue
  rock(root,0x324d39,x,.057,z,.49,.137,.45)
  for(let k=0;k<2;k++)orb(root,pick([0x649ac2,0x8477bb,0x496ad7,0xa0c7ec]),x+rand(-.12,.12),.214,z,.043,.087,.054,5)
 }
 for(let j=0;j<38;j++){
  const x=rand(-9.5,9.41),z=rand(4.74,9.41)
  if(Math.abs(x-1)<2.34||x>6.72)continue
  rock(root,0x344838,x,.033,z,.534,.142,.382,1)
  if(j%3===0){
   const g=group(root,x,0,z,rand())
   cyl(g,sandstone,0,.376,0,.12,.347,.084)
   orb(g,0xa94432,0,.612,0,.335,.248,.335)
   for(let k=0;k<6;k++)orb(g,lime,.217*sin(k),.798,.217*cos(k),.037)
  }
 }
 const moonGlow=flat(0x9fc8ff)
 for(let j=0;j<52;j++){
  const a=j*2.4,r=rand(2.1,3.47),offset=rand(0,5)
  const light=live(orb(root,moonGlow,cos(a)*r,0,sin(a)*r,.025,.025,.025,5))
  updates.push(t=>{
   light.position.y=1.84+1.15*sin(t*.49+offset)+.64*cos(a)
   light.scale.setScalar(.018+.014*sin(t*1.39+a))
  })
 }
}

const bead=flat(0xcfeaf2,{transparent:true,opacity:.7})
export function jets(parent){
 const drops=[]
 for(let k=0;k<6;k++){
  const g=live(group(parent))
  drops.push(g)
  for(let j=0;j<14;j++){
   const a=j*tau/14
   orb(g,bead,cos(a),0,sin(a),.013,.036,.013,5)
  }
 }
 updates.push(time=>{
  drops.forEach((g,j)=>{
   const p=(time*1.3+j/drops.length)%1
   g.scale.set(1.15+.392*p,1,1.15+.392*p)
   g.position.y=1.564+.61*p-1.636*p*p
  })
 })
}
