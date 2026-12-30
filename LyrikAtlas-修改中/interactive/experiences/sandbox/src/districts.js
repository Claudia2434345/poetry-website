// The two rear streets share a local frame, with shop fronts looking toward +z.
// A diagonal lot is reserved for the building that terminates both streets.
import {T,glass,root,group as G,mesh,box as B,cyl as C,orb as O,ring,rock,rod,wire,
  flat,hearth,live,updates,ao,rand,pick,pi,tau,sin,cos} from './core.js'
import {flue,skylight} from './movement.js'

const sides=[-1,1], ink=0x252635, oak=0x523226, brass=0xd9a052, cream=0xf4dfbc,
  ochre=0xb68d69, slate=0x3d4a5d, copper=0x66938a, tile=0xa74f3c, bone=0xd6ba97,
  stone=0x726977, spruce=0x294940, metal=0x34303a, brick=0x934833
const amber=hearth(0xffbb5e), pearl=flat(0xffe3a4), cyan=flat(0x77eaff),
  rose=flat(0xff63be), viola=flat(0x9e97ff), blue=flat(0x4384ed)
let era
const disc=(p,c,x,y,z,r,h=.04,n=24)=>C(p,c,x,y,z,r,h,r,n).rotation.x=pi/2
function circle(p,n,fn){
  for(let j=0;j<n;j++)fn(G(p,0,0,0,j*tau/n),j)
}
function profile(p,c,x,y,z,points,n=20){
  const shape=points.map(([r,h])=>new T.Vector2(r,h))
  mesh(p,new T.LatheGeometry(shape,n),c,x,y,z)
}
function prism(p,c,w,d,h,y){
  const shape=new T.Shape()
  shape.moveTo(-w/2,0);shape.lineTo(w/2,0);shape.lineTo(0,h);shape.closePath()
  mesh(p,new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false}),c,0,y,-d/2)
}
function pitched(p,h,w,d,rise,c,wall,trim=bone){
  prism(p,wall,w,d,rise,h)
  const angle=Math.atan2(2*rise,w),run=Math.hypot(w/2,rise)
  for(const s of sides){
    B(p,c,s*w/4,h+rise/2+.03,0,run+.15,.105,d+.16).rotation.z=-s*angle
    for(const t of sides)B(p,trim,s*w/4,h+rise/2+.01,t*(d/2+.082),run+.17,.128,.056).rotation.z=-s*angle
  }
  B(p,c,0,h+rise+.068,0,.121,.118,d+.24)
}
function pediment(p,x,y,z,w,h,c){
  const f=G(p,x,y,z)
  pitched(f,0,w,.086,h,c,c,cream)
  B(f,cream,0,0,0,w+.21,.09,.38)
}
function chim(p,x,h,z,c){
  B(p,c,x,h-.55,z,.31,1.1,.29)
  B(p,ochre,x,h,z,.38,.1,.36)
  for(const s of sides){
    C(p,brick,x+s*.084,h+.114,z,.071,.18,.062,8)
    C(p,ink,x+s*.084,h+.21,z,.045,.015,.045,8)
  }
}
function dormer(p,x,h,z,w,c,roof){
  const f=G(p,x,h,z)
  B(f,c,0,0,-.17,w,.46,.45)
  B(f,ink,0,0,.064,w-.13,.325,.03)
  B(f,bone,0,0,.09,.017,.33,.019)
  B(f,bone,0,.046,.09,w-.13,.025,.02)
  pitched(f,.22,w,.55,.162,roof,c,c)
}
function cornice(p,w,d,h,c){
  B(p,c,0,h,0,w+.12,.136,d+.12)
  B(p,c,0,h+.105,0,w+.25,.081,d+.24)
}
// Individual sash, arched or leaded casement in a masonry surround.
function windowBay(f,x,y,w,h,c,glass,arch=false){
  const y0=y-h/2,r=w/2,top=y+h/2-(arch?r:0)
  B(f,c,x,(top+y0)/2,.014,w+.108,top-y0+.099,.1)
  B(f,glass,x,(top+y0)/2,.072,w,top-y0,.046)
  if(arch){
    disc(f,c,x,top,.018,r+.054,.099,14)
    disc(f,glass,x,top,.07,r,.048,14)
    B(f,c,x,y+h/2,.081,.11,.135,.091)
  }
  B(f,c,x,y0,.065,w+.166,.064,.161)
  B(f,oak,x,y,.104,.029,h,.023)
  B(f,oak,x,arch?top:y+.07,.105,w,.026,.023)
}
function clock(p,x,y,z,r){
  disc(p,brass,x,y,z,r,.084)
  disc(p,pearl,x,y,z+.048,r*.86)
  for(let k=0;k<12;k++){
    const a=k*pi/6
    B(p,oak,x+.7*r*sin(a),y+.7*r*cos(a),z+.075,.024,.122*r,.02).rotation.z=-a
  }
  rod(p,oak,[x-r*.42,y+r*.21,z+.09],[x,y,z+.09],.024)
  rod(p,oak,[x+r*.46,y+r*.42,z+.09],[x,y,z+.09],.019)
}
function lamp(p,x,z){
  const g=G(p,x,.028,z)
  C(g,ink,0,.655,0,.042,1.31,.024,8)
  C(g,ink,0,.17,0,.098,.33,.049,8)
  C(g,brass,0,1.18,0,.096,.074,.109,8)
  C(g,pearl,0,1.34,0,.091,.261,.128,6)
  C(g,ink,0,1.541,0,.163,.144,.011,6)
  ao(g,0,.012,0,.61,.6)
}
function flowers(p,x,z,y,w,c){
  B(p,oak,x,y,z,w,.177,.28)
  B(p,0x47703f,x,y+.108,z,w+.027,.112,.314)
  for(let j=0;j<w*10;j++){
    const u=rand(-.49,.49)*w
    O(p,pick(c),x+u,y+rand(.127,.22),z+rand(-.145,.145),.061,.066,.061,5)
  }
}
function tree(p,x,z,h,slim=false){
  const g=G(p,x,0,z,rand(0,tau))
  ao(g,0,.058,0,h*.91,h*.91)
  g.scale.setScalar(h)
  C(g,oak,0,.327,0,.042,.646,.018,7)
  const colors=era===4?[0xd9782f,0xb45127,0x8a5a2c,0xb38832]:
    slim?[0x345031,0x52612a,0x455f31,0x305235]:[0x435a34,0x5a7034,0x849244,0x647e43]
  if(slim){
    O(g,colors[0],0,.602,0,.106,.436,.104,7)
    for(let k=0;k<11;k++)rock(g,pick(colors),.061*cos(k*2.4),.26+k*.062,.059*sin(k*2.4),.081,.149,.087)
  }else{
    for(let j=0;j<6;j++){
      const a=j*2.4,x=.166*cos(a),z=.166*sin(a),y=.602+j*.051
      rod(g,oak,[0,.337,0],[x,y,z],.026,.008,5)
      rock(g,pick(colors),x,y,z,.157,.2,.148)
      for(let k=0;k<3;k++)rock(g,pick(colors),x+.113*cos(k*2.1),y+.092,z+.113*sin(k*2.1),.116,.11,.11)
    }
    rock(g,colors[2],0,.907,0,.195,.147,.19)
  }
}
function hedge(p,x,z,w,d){
  B(p,0x485c2e,x,.207,z,w,.38,d)
  const n=Math.ceil(Math.max(w,d)*4)
  for(let j=0;j<n;j++){
    const u=(j+.5)/n-.5
    rock(p,pick([0x53713a,0x577432,0x415a2d]),x+(w>d?u*w:0),.333,z+(w>d?0:u*d),.2,.12,.208)
  }
}
function paving(p){
  const warm=[0xba9375,0xe0d3ba,0xe8c99f,0x5a6171,0xa58f7b,0x645766][era]
  B(p,warm,0,.009,1.867,19.88,.026,2.18)
  for(const z of [1.25,2.6]){
    for(let i=0;i<25;i++)B(p,era===5?stone:bone,(i-12)*.793,.037,z,.779,.067,.118)
  }
}
// Burgher houses, print shops, and half-timbered lodges.
function house(p,x,z,w,d,n,wall,roof,style){
  const g=G(p,x,0,z),h=n*.98+.165
  const timber=style==='timber',baroque=style==='scroll',c=timber?oak:era===4?bone:cream
  const step=w/(w<2.85?3:4)
  B(g,wall,0,h/2,0,w,h,d)
  B(g,ochre,0,.141,0,w+.07,.272,d+.08)
  ao(g,0,.043,0,w*1.6,d*1.7)
  for(let k=0;k<n;k++)B(g,c,0,1.09+k*.98,0,w+.108,.092,d+.115)
  for(const s of sides){
    const f=G(g,0,0,s*d/2,s>0?0:pi)
    for(const k of sides)B(f,c,k*(w/2-.042),h/2,.041,.11,h,.127)
    for(let j=0;j<n;j++)for(let k=0;k<w/step-.01;k++){
      const u=(k+.5)*step-w/2
      if(j===0&&k===1){
        B(f,c,u,.566,.062,.593,1.01,.175)
        B(f,oak,u,.518,.161,.467,.911,.063)
        B(f,ink,u,.734,.197,.36,.3,.018)
        B(f,bone,u,.091,.23,.698,.157,.427)
        O(f,brass,u+.162,.491,.209,.038)
      }else{
        const lit=rand()<([.38,.09,.14,.67,.35,.43][era])
        windowBay(f,u,j*.98+.613,.385,.598,c,lit?amber:ink,j===0&&!timber)
        if(s===1&&j===1&&rand()<.3)flowers(f,u,.205,1.229,.524,[tile,cream,0xc34055])
      }
      if(timber){
        B(f,oak,u+step*.5,j*.98+.585,.074,.073,.99,.098)
        if(k===0||k===2)B(f,oak,u-.274,j*.98+.577,.078,.047,.86,.049).rotation.z=.146
      }
    }
    const side=G(g,s*w/2,0,0,s*pi/2)
    for(let j=0;j<n;j++)for(const k of sides){
      B(side,c,k*d*.243,.611+.98*j,.029,.386,.61,.069)
      B(side,rand()<.17?amber:ink,k*d*.243,.611+.98*j,.069,.307,.516,.041)
      B(side,c,k*d*.243,.664+.98*j,.104,.309,.033,.039)
    }
  }
  if(timber||baroque){
    pitched(g,h,w,d,w*.51,roof,wall,c)
    for(const s of sides){
      const f=G(g,0,h,s*(d/2+.092),s===1?0:pi)
      windowBay(f,0,.39,.357,.453,c,amber,false)
      if(timber){
        for(const k of sides)B(f,oak,k*w*.205,.312,.017,.08,.637,.085)
        B(f,oak,0,.63,.024,w*.55,.087,.081)
      }else{
        for(const k of sides){
          for(let j=0;j<3;j++){
            const r=.149-j*.029
            B(f,wall,k*w*(.407-.134*j),w*(.085+.133*j),.014,w*.254,w*.187,.134)
            B(f,c,k*w*(.409-.134*j),w*(.169+.133*j),.03,w*.27,.074,.181)
            ring(f,c,k*w*(.363-.134*j),w*(.2+.133*j),.081,r,.028,0,0,tau,10)
          }
        }
        pediment(f,0,w*.495,.029,w*.313,.189,wall)
        O(f,brass,0,w*.495+.285,.012,.077)
      }
    }
  }else{
    const f=G(g,0,0,0,pi/2)
    pitched(f,h,d,w,.971,roof,wall,c)
    for(const s of sides)dormer(g,s*w*.21,h+.45,d*.441,.447,wall,roof)
  }
  chim(g,-.234*w,h+1.16,-d*.174,wall)
  if(style==='striped'||(baroque&&rand()<.52)){
    const c=era===1?0x42698c:0x994230
    for(let k=-4;k<=4;k++){
      const u=k*w*.096
      B(g,k%2?cream:c,u,1.078,d/2+.322,w*.096,.048,.678).rotation.x=.292
      B(g,k%2?cream:c,u,.925,d/2+.643,w*.096,.145,.042)
    }
  }
  return g
}
function clockTower(g){
  B(g,0xb86946,0,2.19,0,2.66,4.38,2.66)
  for(const h of [.17,2.15,2.55,4.27])cornice(g,2.68,2.68,h,bone)
  circle(g,4,f=>{
    clock(f,0,3.463,1.378,.561)
    windowBay(f,0,1.168,.87,1.722,bone,oak,true)
    for(const s of sides){
      B(f,cream,s*1.139,2.16,1.32,.151,4.34,.135)
      B(f,ochre,s*.714,1.189,1.416,.174,1.875,.191)
      B(f,cream,s*.714,2.012,1.416,.261,.135,.26)
    }
    pediment(f,0,2.119,1.45,1.72,.332,ochre)
  })
  profile(G(g,0,0,0,pi/4),slate,0,4.43,0,[[1.92,0],[1.24,.21],[1.02,.54],[.58,.82],[.51,.89]],4)
  for(let k=0;k<8;k++){
    const a=k*pi/4
    C(g,bone,.455*cos(a),5.621,.455*sin(a),.058,.765,.051,8)
  }
  C(g,brass,0,5.64,0,.291,.517,.178)
  profile(g,slate,0,5.99,0,[[.66,0],[.49,.147],[.48,.31],[.31,.55],[.07,.757],[.016,1.189]],16)
  for(const [y,r] of [[5.287,.58],[6.012,.665],[6.366,.456]])ring(g,brass,0,y,0,r,.033,pi/2)
  O(g,brass,0,6.927,0,.123)
}
function market(p,x,z){
  const g=G(p,x,0,z)
  ao(g,0,.037,0,2.8,1.45)
  for(const s of sides){
    rod(g,oak,[s*1.11,.03,0],[s*1.11,1.716,0],.046)
    rod(g,oak,[s*1.095,1.052,0],[s*1.095,1.34,.585],.026)
  }
  for(let k=-5;k<=5;k++){
    const c=k%2?0x923440:0xdcad62
    for(const side of sides)B(g,c,k*.224,1.494,side*.363,.224,.035,.822).rotation.x=side*.508
    B(g,c,k*.224,1.202,.721,.224,.173,.061)
  }
  B(g,oak,0,.278,.051,2.36,.496,1)
  for(let j=-2;j<=2;j++){
    B(g,bone,j*.441,.548,.142,.424,.08,.58)
    for(let k=0;k<7;k++){
      const c=pick([tile,slate,0x743344,0x386050,0x85432d])
      B(g,c,j*.441,.63+(k%3)*.065,.245-.117*k,.31,.062,.103).rotation.x=-.426
    }
  }
}
function baroque(c,n,w){
  clockTower(c)
  const walls=[0xd49060,0xc9a582,0xa85e4d,0xc08158,0xd1ad77,0xb26042]
  for(const [p,i] of [[w,0],[n,1]]){
    for(let j=0;j<6;j++){
      if(j===2+i*2)continue
      const x=-8.16+j*3.24
      house(p,x,rand(-1.18,-.75),rand(2.61,2.94),rand(2.39,2.86),j%3===i?2:3,
        walls[(j+i*2)%6],pick([0x80372b,tile,0x7f4034,slate]),(i+j)%3?'scroll':'timber')
    }
    const x=i?4.8:-1.68
    tree(p,x-.44,-1.82,2.87)
    market(p,x,-.06)
    for(let j=0;j<4;j++)lamp(p,-7.32+j*4.76,2.625)
    for(const k of [-1,1]){
      const g=G(p,x+k*1.094,0,-1.27)
      profile(g,oak,0,0,0,[[.194,0],[.242,.279],[.193,.559],[0,.559]],10)
      for(const y of [.077,.459])ring(g,ink,0,y,0,.217,.023,pi/2,0,tau,10)
    }
  }
}
function observatory(g){
  for(let j=0;j<4;j++)C(g,bone,0,.058+.104*j,0,2.54-j*.149,.117,2.54-j*.149,32)
  C(g,0xe6d2b1,0,2.13,0,1.728,3.52,1.728,36)
  for(const [h,r] of [[.52,1.79],[1.95,1.791],[3.471,1.788],[3.672,1.992],[3.811,2.073]])
    C(g,cream,0,h,0,r,.129,r,36)
  circle(g,12,(f,j)=>{
    const bay=G(f,0,0,1.714)
    windowBay(bay,0,1.235,.423,1.076,cream,j%3?ink:amber,true)
    windowBay(bay,0,2.69,.426,1.035,cream,j%2?ink:amber,true)
    B(f,bone,.421,2,1.679,.117,3.03,.138,.246)
    C(f,copper,0,4.143,1.955,.033,.554)
  })
  for(const y of [4.061,4.38])ring(g,brass,0,y,0,1.956,.026,pi/2,0,tau,48)
  C(g,slate,0,4.169,0,1.468,.564,1.468,32)
  O(g,copper,0,4.447,0,1.521,1.33,1.521,30)
  circle(g,8,f=>{
    const rib=ring(f,0x496d65,0,4.411,0,1.56,.024,0,0,pi,20)
    rib.scale.y=.879
    B(f,ink,0,4.149,1.47,.255,.309,.052)
  })
  ring(g,brass,0,4.399,0,1.551,.043,pi/2,0,tau,40)
  C(g,brass,0,5.856,0,.231,.502,.172)
  const turret=live(G(g,0,6.112,0))
  const tube=G(turret)
  C(tube,0x9e763b,.292,0,0,.176,2.878,.249,24).rotation.z=-pi/2
  for(const [x,r] of [[-1.17,.209],[-.597,.218],[.364,.245],[1.54,.281],[1.725,.292]]){
    C(tube,brass,x,0,0,r,.1,r,24).rotation.z=pi/2
  }
  C(tube,ink,-1.37,0,0,.089,.357).rotation.z=pi/2
  C(tube,0x19344a,1.785,0,0,.243,.032,.243,24).rotation.z=pi/2
  updates.push(t=>{turret.rotation.y=.28+.39*sin(.089*t);tube.rotation.z=.212+.077*sin(.124*t)})
}
function glasshouse(p,x,z,w,d){
  const g=G(p,x,0,z)
  B(g,bone,0,.22,0,w,.428,d)
  const steel=0x47716e
  for(let j=0;j<6;j++){
    const u=(j/5-.5)*(w-.033)
    for(const s of sides){
      B(g,steel,u,1.117,s*d*.5,.073,1.486,.074)
      rod(g,steel,[u,1.842,s*d*.5],[u,2.704,0],.043)
    }
  }
  for(const s of sides){
    B(g,steel,0,1.84,s*d*.5,w,.113,.089)
    B(g,steel,0,.987,s*d*.5,w,.04,.04)
    const h=Math.hypot(d*.5,.862),theta=Math.atan2(.862,d/2)
    B(g,0x92bfbb,0,2.234,s*d*.249,w,.045,h).rotation.x=theta*s
    B(g,steel,s*w/2,1.372,0,.067,2.63,.07)
    B(g,steel,s*w/2,1.818,0,.061,.047,d)
    B(g,steel,s*w/2,.987,0,.04,.036,d)
  }
  B(g,glass,0,1.13,0,w-.013,1.458,d-.013)
  B(g,steel,0,2.704,0,w+.17,.087,.098)
  for(let j=0;j<12;j++){
    const u=(j/12-.455)*(w-.41)
    C(g,brick,u,.618,0,.117,.38,.165,9)
    const h=rand(.28,.645)
    O(g,pick([0x316948,0x527632,0x467242]),u,.796+h*.64,0,.235,h,.252,7)
    O(g,era===3?blue:pick([pearl,0xe78e42]),u,.796+h*1.53,.052,.092,.094,.09,6)
  }
  for(const s of sides)O(g,brass,s*w/2,2.797,0,.093)
}
function sundial(p,x,z){
  const g=G(p,x,0,z)
  C(g,cream,0,.149,0,1.356,.286,1.23,32)
  C(g,copper,0,.301,0,1.176,.024,1.176,32)
  circle(g,24,(f,j)=>B(f,brass,0,.348,.973,.042,.083,j%2?.155:.297))
  const vane=G(g,0,.315,0,.352)
  prism(vane,brass,1.13,.06,1.09,0)
}
function enlightenment(c,n,w){
  observatory(c)
  for(const p of [n,w]){
    for(const [j,x] of [-8.07,1.15,4.432,7.78].entries()){
      house(p,x,-.933,3.012,2.963,2+(j%2),j%2?0xe2d5c1:0xf2ebd7,j%3?slate:0x4d6478,j%2?'plain':'striped')
    }
    for(const x of [-6.44,-.612,5.86]){
      lamp(p,x,2.57)
      tree(p,x,.845,1.813)
    }
    for(let j=0;j<3;j++)flowers(p,-7.48+6.1*j,2.577,.122,1.73,[cream,0xc598ba,0xdb8b4f])
  }
  glasshouse(w,-3.475,-.962,4.82,2.388)
  B(n,0x7a924e,-3.493,.055,-.801,5.721,.105,3.947)
  sundial(n,-3.528,-.572)
  for(const s of sides){
    tree(n,-3.539+s*2.151,-1.79,2.54)
    hedge(n,-3.537+s*2.118,.531,1.245,.337)
  }
}
function colonnade(p,x,z,w,n,h,roof){
  const g=G(p,x,0,z)
  B(g,bone,0,.163,0,w+.313,.287,1.027)
  for(let j=0;j<n;j++){
    const u=(j/(n-1)-.5)*(w-.371)
    C(g,cream,u,h/2+.161,0,.142,h-.26,.112,12)
    for(const y of [.313,h-.108]){
      C(g,cream,u,y,0,.186,.149,.184,12)
      B(g,bone,u,y+(y<1?-.117:.1),0,.396,.11,.386)
    }
  }
  B(g,bone,0,h+.128,0,w+.081,.264,.702)
  B(g,cream,0,h+.297,0,w+.216,.087,.859)
  B(g,roof,0,h+.385,0,w+.264,.091,1.078)
}
function classicHall(g){
  B(g,0xeac593,0,1.581,-.377,3.62,3.162,2.832)
  const shell=G(g,0,0,-.377)
  for(const y of [.18,1.262,3.085])cornice(shell,3.64,2.935,y,cream)
  for(const s of sides){
    const f=G(g,1.815*s,0,-.371,s*pi/2)
    for(const x of [-.792,0,.792]){
      windowBay(f,x,1.973,.379,1.343,bone,ink,true)
      windowBay(f,x,.682,.345,.672,bone,oak)
    }
  }
  const f=G(g,0,0,1.066)
  for(const k of [-1,0,1]){
    windowBay(f,k*.877,1.463,.521,2.18,bone,k===0?oak:amber,true)
  }
  colonnade(g,0,1.55,3.821,6,2.885,tile)
  for(let j=0;j<3;j++)B(g,bone,0,.039+j*.081,2.449-j*.156,3.435,.101,.264)
  pitched(g,3.291,3.836,3.867,.859,tile,0xe2bd8d)
  for(let j=-7;j<=7;j++)B(g,cream,j*.247,3.27,1.971,.108,.127,.166)
  ring(g,brass,0,3.642,1.978,.207,.038)
  ao(g,0,.046,0,6.165,6.084)
}
function knotGarden(p,x,z,size){
  const g=G(p,x,0,z)
  g.scale.setScalar(size)
  B(g,0x7f8a41,0,.052,0,4.526,.116,4.318)
  for(const s of sides){
    hedge(g,0,s*1.981,4.454,.292)
    hedge(g,s*2.091,0,.292,3.734)
    for(const k of sides){
      const h=G(g,s*1.141,0,k*1.061)
      C(h,0x594f29,0,.129,0,.655,.123,.653,16)
      ring(h,0x39491f,0,.257,0,.641,.119,pi/2,0,tau,16)
      C(h,oak,0,.404,0,.061,.611,.04,7)
      O(h,0x365330,0,.934,0,.37,.43,.369,9)
      for(let i=0;i<11;i++)O(h,pick([0xedb739,0xcf5046,cream]),.471*cos(i*tau/11),.273,.471*sin(i*tau/11),.083,.123,.081,6)
    }
  }
}
function classic(c,n,w){
  classicHall(c)
  for(let j=0;j<3;j++)house(n,-7.65+3.63*j,-.887,3.422,3.164,j===1?3:2,
    [0xedc8a7,0xe0bd82,0xf2dfb5][j],j===1?slate:tile,'villa')
  colonnade(n,5.605,-1.82,7.363,10,2.027,tile)
  for(let i=0;i<3;i++)knotGarden(n,3.081+2.556*i,.381,.499)
  house(w,-7.854,-.859,3.358,3.225,2,0xf7d09f,tile,'villa')
  B(w,0xe8d3ae,1.9,.01,-.049,15.737,.064,5.76)
  for(const x of [-3.521,7.156])knotGarden(w,x,-.401,1)
  const pool=G(w,1.837,0,-.413)
  for(let j=0;j<3;j++)C(pool,j===2?0x297885:bone,0,.116+j*.136,0,1.911-j*.221,.135,1.911-j*.221,40)
  profile(pool,0x45746a,0,.441,0,[[.55,0],[.49,.129],[.27,.264],[.13,.716],[.45,.896],[.51,.978],[.434,1.067],[.227,1.245],[.39,1.519],[.411,1.599],[.06,1.628]],24)
  for(const s of sides){
    for(const k of sides)tree(w,1.837+2.193*s,-.432+1.626*k,rand(2.32,3.46),true)
    tree(n,1.535,s*.85-.43,rand(2.194,2.592),true)
  }
  for(const p of [w,n])for(let j=0;j<5;j++)lamp(p,-8.934+4.62*j,2.574)
}
// Multi-coloured, pointed windows are formed from two lancets with one shared hood.
function lancet(p,x,y,z,w,h){
  const g=G(p,x,y,z)
  const rise=w*.836
  B(g,ink,0,h/2,0,w,h,.097)
  prism(g,ink,w,.096,rise,h)
  for(const s of sides){
    B(g,bone,s*w/2,h/2,.044,.065,h+.067,.071)
    rod(g,bone,[s*w/2,h,.044],[0,h+rise,.044],.042)
    for(let j=0;j<5;j++){
      const color=[amber,blue,pearl,viola,amber][(j+(s>0?0:2))%5]
      B(g,color,s*w*.214,(j+.5)*h/5,.056,w*.337,h/5-.032,.028)
    }
  }
  B(g,stone,0,0,.077,w+.143,.072,.172)
  disc(g,rose,0,h+rise*.282,.056,w*.141,.022,12)
}
function peak(g,x,y,z,r,h){
  C(g,slate,x,y+.5*h,z,r,h,.011,8)
  C(g,stone,x,y,z,r*1.026,.109,r,8)
  C(g,brass,x,y+h+.073,z,.024,.286,.016,6)
  O(g,brass,x,y+h-.011,z,.061,.061,.061,6)
}
function minster(g){
  const masonry=0x605867
  B(g,masonry,0,2.041,0,2.97,4.082,4.909)
  pitched(g,4.046,2.991,4.954,1.438,0x26324b,masonry,stone)
  for(const s of sides){
    const f=G(g,1.491*s,0,0,s*pi/2)
    for(let j=-2;j<=2;j++){
      lancet(f,j*.948,1.036,.023,.572,1.963)
      for(let k=0;k<2;k++)if(j===2||k===0){
        const u=j*.948+.474*(2*k-1)
        B(f,stone,u,1.98,.148,.173,3.96,.33)
        B(f,masonry,u,.75,.321,.235,1.5,.32)
        peak(f,u,4.051,.143,.143,.52)
      }
    }
    B(f,stone,0,.267,.073,4.99,.157,.199)
    B(f,bone,0,3.854,.057,4.99,.082,.216)
    const b=G(g,1.084*s,0,1.991)
    const base=s>0?5.42:6.112
    B(b,masonry,0,base/2,0,1.094,base,1.086)
    for(const h of [.22,3.1,base-1.541,base-.133])cornice(b,1.096,1.096,h,stone)
    circle(b,4,f=>{
      for(const k of sides)B(f,stone,k*.47,base/2,.549,.119,base,.165)
      lancet(f,0,base-1.374,.555,.525,.705)
      lancet(f,0,.916,.555,.435,1.322)
    })
    for(const x of sides)for(const z of sides)peak(b,x*.479,base,.479*z,.151,.858)
    peak(b,0,base+.111,0,.698,s>0?1.963:2.46)
  }
  const f=G(g,0,0,2.511)
  B(f,oak,0,.695,0,.909,1.39,.116)
  prism(f,oak,.906,.114,.569,1.374)
  for(const s of sides)rod(f,bone,[s*.454,1.361,.079],[0,1.949,.079],.055)
  disc(f,ink,0,3.599,.047,.579,.151,36)
  for(let k=0;k<12;k++){
    const a=k*pi/6
    O(f,[rose,viola,amber,blue][k%4],.325*cos(a),3.594+.325*sin(a),.138,.19,.061,.019,7).rotation.z=a
  }
  ring(f,stone,0,3.599,.151,.588,.072)
  disc(f,pearl,0,3.599,.143,.123,.023)
  for(let k=0;k<3;k++)B(f,bone,0,.046+.092*k,.461-.146*k,1.218,.101,.261)
  C(g,brass,0,5.766,2.502,.027,.66)
  B(g,brass,0,5.921,2.502,.299,.047,.044)
  ao(g,0,.039,0,5.137,6.252)
}
// Jagged, asymmetric bough tiers avoid evenly spaced conical firs.
function fir(p,x,z,h){
  const g=G(p,x,0,z,rand(0,tau))
  g.scale.setScalar(h)
  C(g,oak,0,.411,0,.033,.822,.013,7)
  for(let j=0;j<7;j++){
    const r=.181-j*.018,y=.167+j*.109
    C(g,j%2?0x1f4540:0x243a39,0,y+.153,0,r*.82,.274,.007,7)
    for(let k=0;k<6;k++){
      const a=k*tau/6+2.4*j,u=r*rand(.53,.78)
      const b=C(g,pick([0x294542,0x1c403d,0x28444a]),u*cos(a),y+.086+rand(-.02,.02),u*sin(a),r*.429,.178,.009,5)
      b.rotation.set(0,-a,.639,'YXZ')
    }
  }
}
function mushroom(p,x,z){
  const g=G(p,x,0,z,.496)
  profile(g,bone,0,0,0,[[.661,0],[.526,.305],[.433,.831],[.582,1.058],[.53,1.194]],16)
  profile(g,0x833c35,0,1.015,0,[[.442,0],[.975,.047],[1.09,.185],[.827,.367],[.627,.598],[.454,.821],[.292,.916],[0,.946]],20)
  windowBay(G(g,0,0,.54),0,.391,.339,.752,oak,amber,true)
  for(let i=0;i<11;i++){
    const a=i*2.401,r=.675+.156*sin(i*1.47)
    O(g,cream,r*cos(a),2.356-r*1.168,r*sin(a),.066,.061,.067,6)
  }
}
function romantic(c,n,w){
  c.position.set(-12.79,0,-12.79)
  minster(c)
  for(const [j,p] of [n,w].entries()){
    B(p,spruce,0,.013,0,19.869,.068,5.878)
    for(let k=0;k<17;k++){
      const x=-8.77+k*1.078,z=rand(-2.06,-1.857)
      const radius=rand(.46,.813),h=rand(.552,1.832)
      rock(p,pick([stone,0x4e5769,0x434459,0x465562]),x,.344,z,radius,h,.791)
      fir(p,x+.198,rand(-1.934,-1.281),rand(2.893,4.431))
      rock(p,pick([0x436245,0x273c38,0x344e44]),x,.14,2.616,.854,rand(.165,.498),.351)
    }
    for(const x of [-8.994,-4.922,-.684,4.773,8.899]){
      fir(p,x,.119,rand(2.129,3.921))
      for(let i=0;i<10;i++){
        const u=x+rand(-.684,.684),z=rand(.644,1.412)
        rock(p,0x3b6042,u,.123,z,.171,.215,.174)
        O(p,pick([viola,blue,blue]),u,.293,z,.066,.083,.074,5)
      }
    }
    for(const x of [-6.99,6.854])house(p,x,.296,2.447,2.18,2,0xac9989,slate,'timber')
    if(j===0){
      glasshouse(p,2.011,.226,3.895,2.24)
      mushroom(p,-2.991,.521)
    }else{
      house(p,-2.939,.259,2.39,2.261,2,0xc1a380,0x493b52,'timber')
      mushroom(p,1.053,.51);mushroom(p,3.158,.392)
    }
    for(let k=0;k<35;k++){
      const x=-9.344+k*.551
      B(p,pick([0x676574,0x7a727f,stone]),x,.069,2.062+.225*sin(x*1.215),.532,.073,rand(.552,.833),rand(-.117,.121))
    }
    for(let k=0;k<5;k++)lamp(p,-8.698+k*4.571,1.52)
  }
}
function foundry(p,w,d,h,paint){
  B(p,paint,0,h/2,0,w,h,d)
  cornice(p,w,d,h,bone)
  B(p,0x624944,0,.188,0,w+.111,.354,d+.126)
  const n=Math.round(w/.877)
  for(const s of sides){
    const g=G(p,0,0,s*d/2,s===1?0:pi)
    for(let k=0;k<n;k++){
      const x=((k+.5)/n-.5)*w
      for(let j=0;j<2;j++){
        const y=h*(.297+.44*j)
        windowBay(g,x,y,.427,h*.323,0xab6746,rand()<.643?amber:ink,true)
        for(let a=0;a<3;a++)B(g,metal,x,y-h*(.118-a*.08),.123,.431,.027,.022)
      }
      B(g,brick,x-w/(2*n)+.061,h/2,.071,.122,h,.151)
    }
    const f=G(p,s*w/2,0,0,s*pi/2)
    for(let k=-1;k<=1;k++)windowBay(f,k*d*.282,h*.573,.419,h*.448,0x9b5f47,k?ink:amber,true)
  }
  for(let k=0;k<2;k++){
    const g=G(p,(k-.5)*w/2,0,0)
    pitched(g,h+.132,w/2-.121,d,.619,slate,paint,bone)
    const theta=Math.atan2(.619,w/4-.06)
    for(const s of sides){
      const f=G(g,s*(w/8-.032),h+.571,0)
      f.rotation.z=-s*theta
      B(f,0x7f919a,0,0,0,w*.195,.076,d*.833)
      for(let j=-4;j<=4;j++)B(f,ink,0,.049,j*d*.104,w*.205,.04,.044)
    }
  }
  ao(p,0,.04,0,w+2,d+2)
}
function stack(p,x,z,h){
  const g=G(p,x,0,z)
  B(g,brick,0,.726,0,1.187,1.451,1.187)
  C(g,brick,0,h*.5,0,.57,h,.309,20)
  for(let j=0;j<6;j++){
    const u=.24+j*.143
    C(g,0x6f4337,0,h*u,0,.598-u*.261,.074,.598-u*.261,20)
  }
  C(g,0x753d26,0,h,0,.378,.154)
  C(g,ink,0,h+.084,0,.258,.021)
  const point=g.localToWorld(new T.Vector3(0,h+.11,0))
  flue(point.x,point.y,point.z,true)
}
function waterTower(p,x,y,z){
  const g=G(p,x,y,z)
  circle(g,4,f=>{
    for(const s of sides)rod(f,metal,[s*.576,0,.57],[s*.485,1.64,.485],.042)
    rod(f,metal,[-.58,.123,.575],[.47,1.526,.495],.028)
    rod(f,metal,[.58,.123,.575],[-.47,1.526,.495],.028)
  })
  C(g,metal,0,1.598,0,.887,.176,.887,24)
  C(g,0x78513f,0,2.226,0,.715,1.195,.715,24)
  for(const h of [1.746,2.22,2.738])C(g,metal,0,h,0,.744,.048,.744,24)
  C(g,slate,0,3.009,0,.856,.461,.033,24)
  C(g,brass,0,3.261,0,.048,.188,.042)
}
function industry(c,n,w){
  foundry(c,3.954,3.542,4.239,brick)
  clock(c,0,3.484,1.972,.473)
  stack(n,-8.72,-1.832,6.822)
  foundry(G(n,-4.55,0,-.854),5.863,3.31,3.459,0xab573b)
  foundry(G(n,2.103,0,-.993),6.221,3.149,2.892,0x864537)
  stack(n,6.272,-1.619,5.93)
  waterTower(n,8.42,0,-.912)
  for(let j=0;j<2;j++){
    const z=.711+j*.302
    wire(n,metal,[[-8.72,1.89,-1.43],[-8.58,1.86,z-.346],[-8.342,1.774,z],[-7.54,1.717,z],[-7.248,1.721,z-.271],[-7.193,1.681,-.12]],.098,22,8)
    wire(n,0x654333,[[6.272,1.357,-1.531],[6.242,1.29,z-.36],[5.954,1.215,z],[5.116,1.225,z],[4.953,1.205,z-.286],[4.893,1.239,.121]],.113,22,8)
  }
  house(w,-8.074,-.865,2.97,3.261,3,0xac694c,slate,'plain')
  house(w,-4.838,-.923,2.932,3.163,3,0x9c5941,slate,'striped')
  foundry(G(w,4.891,0,-.906),5.42,3.396,3.797,brick)
  tree(w,8.788,-.652,2.763)
  tree(w,-2.064,-1.745,2.518)
  for(let k=0;k<4;k++){
    const g=G(w,-1.834+(k%2)*1.641,0,-1.116*Math.floor(k/2)+.324)
    for(let i=0;i<4;i++){
      const f=G(g,(i%2)*.704,.288+.567*Math.floor(i/2),0)
      B(f,oak,0,0,0,.671,.552,.866)
      for(const s of sides){
        B(f,ochre,s*.262,0,.447,.059,.54,.034)
        B(f,ochre,0,.201*s,.448,.656,.054,.035)
      }
      B(f,ochre,0,0,.449,.68,.063,.062).rotation.z=.648
    }
  }
  for(const p of [n,w])for(let k=0;k<5;k++){
    const x=-8.86+k*4.386
    C(p,oak,x,1.466,2.6,.073,2.937,.048,8)
    B(p,metal,x,2.743,2.6,.091,.075,.543)
    for(const s of sides){
      const z=2.602+s*.238
      C(p,cream,x,2.837,z,.063,.129,.056,8)
      if(k<4)wire(p,metal,[[x,2.875,z],[x+2.193,2.533,z],[x+4.386,2.875,z]],.014,10,5)
    }
  }
}
function cinema(g){
  B(g,0x53404c,0,2.663,0,3.968,5.321,3.594)
  for(const y of [.193,1.702,4.869,5.346])cornice(g,3.986,3.611,y,metal)
  B(g,0x694554,0,3.087,1.735,2.708,6.183,.474)
  B(g,0x463343,0,3.318,1.891,2.023,6.618,.394)
  B(g,brass,0,4.409,2.137,2.428,2.458,.146)
  B(g,ink,0,4.409,2.229,2.257,2.279,.059)
  const reel=live(G(g,0,4.413,2.282))
  disc(reel,amber,0,0,0,.811,.042,40)
  ring(reel,pearl,0,0,.041,.813,.048,0,0,tau,40)
  for(let i=0;i<5;i++)disc(reel,metal,.488*sin(i*tau/5),.488*cos(i*tau/5),.045,.185,.046,14)
  disc(reel,ink,0,0,.045,.129)
  updates.push(t=>{reel.rotation.z=-t*.184})
  for(const s of sides){
    for(let j=-6;j<=6;j++){
      O(g,pearl,1.134*s,4.41+j*.176,2.296,.043,.044,.044,5)
      O(g,pearl,j*.176,4.41+1.15*s,2.296,.043,.044,.044,5)
    }
    const f=G(g,s*1.989,0,0,s*pi/2)
    for(const k of [-1,0,1])for(let j=0;j<3;j++)windowBay(f,k*.944,1.018+j*1.48,.47,.953,stone,(k+j)%2?ink:amber)
    for(let k=0;k<3;k++)B(g,k%2?brass:amber,s*(1.407+k*.178),3.378,1.883,.066,2.56-.42*k,.129)
  }
  for(let j=-2;j<=2;j++){
    B(g,metal,j*.677,.946,2.146,.647,1.717,.101)
    B(g,amber,j*.677,1.036,2.217,.543,1.455,.042)
    B(g,metal,j*.677,.842,2.244,.541,.054,.043)
  }
  B(g,metal,0,2.062,2.294,3.928,.583,.778)
  for(const h of [1.876,2.067,2.26])B(g,pearl,0,h,2.704,3.852,.055,.053)
  for(let j=-8;j<=8;j++)O(g,amber,j*.223,1.782,2.63,.054,.061,.058,6)
  // Fine neon outlines remain legible when the sign is viewed from across town.
  const gal=G(g,0,2.794,2.31)
  for(const k of sides)wire(gal,cyan,[[-.657,0,0],[0,.29*k,0],[.657,0,0]],.037,16,6)
  ring(gal,rose,0,0,0,.177,.047)
}
function block(p,x,z,w,d,n,c,j){
  const g=G(p,x,0,z),h=n*1.01+.272
  B(g,c,0,h/2,0,w,h,d)
  for(const y of [.22,1.19,h-.2,h])cornice(g,w,d,y,metal)
  for(const s of sides){
    const f=G(g,0,0,d*.5*s,s>0?0:pi)
    for(let k=-1;k<=1;k++)for(let m=0;m<n;m++){
      const u=k*w*.297,y=.716+1.014*m
      windowBay(f,u,y,m?.395:.631,m?.642:.881,stone,rand()<(m?.345:.74)?amber:ink)
      B(f,metal,u,y+.337,.132,m?.633:.818,.065,.132)
    }
    const side=G(g,w*.5*s,0,0,s*pi/2)
    for(let k=0;k<n;k++)for(const t of sides)windowBay(side,t*d*.274,.637+1.018*k,.442,.633,metal,rand()<.298?amber:ink)
    B(g,slate,s*(w/2-.041),h+.284,0,.081,.311,d)
  }
  skylight(g,0,h+.15,-.28,w*.611)
  chim(g,w*.29,h+.716,d*.299,brick)
  if(j%2){
    for(let k=0;k<n-1;k++){
      const y=1.26+k*1.015
      B(g,metal,0,y,d/2+.357,w*.823,.072,.59)
      B(g,metal,0,y+.352,d/2+.637,w*.828,.057,.052)
      for(let i=-5;i<=5;i++)B(g,metal,w*.08*i,y+.196,d/2+.634,.021,.376,.021)
      const s=k%2?1:-1
      for(let i=0;i<9;i++)B(g,metal,(i-4)*s*.168,y-i*.113,d/2+.477,.183,.057,.353)
      rod(g,metal,[-.689*s,y+.318,d/2+.667],[.684*s,y-.591,d/2+.667],.023)
    }
  }else{
    const neon=[rose,cyan,viola][j/2%3],a=G(g,-w*.284,h-.928,d/2+.272)
    B(a,ink,0,0,0,1.045,1.312,.175)
    ring(a,neon,0,.035,.131,.365,.043,0,0,tau,j===2?4:22)
    B(a,pearl,0,.026,.143,.139,.156,.029).rotation.z=.78
    C(g,metal,-w*.33,h+.936,-.261,.023,1.865)
    for(let k=0;k<3;k++)B(g,metal,-w*.33,h+1.537+k*.121,-.261,.663-k*.117,.029,.028)
  }
  ao(g,0,.04,0,w+1.6,d+1.5)
  return h
}
function modern(c,n,w){
  cinema(c)
  for(const p of [n,w]){
    const colors=[0x775752,0x765363,0x474959,0x77574f,0x444c56,0x644657]
    for(let j=0;j<6;j++){
      const x=-8.093+j*3.231
      if(p===w&&j===2){
        waterTower(p,x,0,-1.172)
        tree(p,x-.71,.473,1.679)
        continue
      }
      const k=p===n?j:5-j
      const h=block(p,x,-.957,2.946,3.071,[3,4,4,3,4,5][k],colors[k],k)
      if(k===3)waterTower(p,x,h+.166,-.87)
    }
    for(let j=0;j<5;j++)lamp(p,-8.967+j*4.343,2.585)
  }
}
export function districts(i){
  era=i
  const c=G(root,-13,0,-13,pi/4),n=G(root,0,0,-13),w=G(root,-13,0,0,pi/2)
  if(i!==3){paving(n);paving(w)}
  ao(c,0,.039,0,5.354,5.354)
  const build=[baroque,enlightenment,classic,romantic,industry,modern]
  build[i](c,n,w)
}
