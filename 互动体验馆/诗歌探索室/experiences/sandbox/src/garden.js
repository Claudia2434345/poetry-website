// Weimar. The terrace belongs to the street grid. The bronze above it
// looks diagonally across the square. Keep every corner inside the coach lane.
import { T, group as G, mesh, box as B, cyl as C, orb as O, flat, shadowTexture, sheet, ao, pi, sin, cos } from './core.js'

const alabaster=0xf3ddb8, honey=0xd7b993, shell=0xe4ccab, bronze=0x796349
const bulb=flat(0xfff7cf)
const glow=flat(0xffab40,{map:shadowTexture(),transparent:true,opacity:.46,depthWrite:false,
  blending:T.AdditiveBlending,side:T.DoubleSide})
const spindle=new T.LatheGeometry([
  [.043,0],[.043,.025],[.032,.032],[.041,.077],[.022,.137],[.018,.166],[.037,.193],[.037,.212]
].map(([x,y])=>new T.Vector2(x,y)),7)
const bush=new T.IcosahedronGeometry(1,0)
const olive=[0x465623,0x7a8138,0x475528,0x626f2f,0x85883e]
const roses=[0xb13e24,0xf3c985,0xc45d39,0xffead2,0xea8454]
const sides=[-1,1]

function finial(g,x){
  for(const [y,w,h,c] of [[.537,.224,.084,honey],[.689,.185,.244,shell],[.81,.211,.039,honey],[.843,.249,.043,alabaster]]){
    B(g,c,x,y,0,w,h,w)
  }
  C(g,bronze,x,.883,0,.071,.039,.062,10)
  C(g,0xd9a052,x,.922,0,.043,.05,.085,10)
  O(g,bulb,x,.992,0,.066,.085,.066,10)
  for(const a of [.73,-.84])sheet(g,glow,x,.993,0,.52,.52,a)
}
function rail(g,x1,x2,n){
  const mid=(x1+x2)/2,span=x2-x1-.17
  B(g,honey,mid,.521,0,span,.055,.126)
  B(g,alabaster,mid,.551,0,span,.022,.136)
  B(g,honey,mid,.772,0,span,.037,.108)
  B(g,alabaster,mid,.798,0,span,.041,.142)
  for(let i=0;i<n;i++)mesh(g,spindle,shell,mid+span*((i+.5)/n-.5),.556,0)
}
function stairs(face){
  const front=1.886, tread=.124
  for(let i=0;i<6;i++){
    const top=.422-i*.078, z=front+(i+.5)*tread
    B(face,honey,0,top*.5-.037,z,1.712,top+.069,tread)
    B(face,alabaster,0,top-.013,z+.009,1.73,.026,tread+.017,0,.006)
  }
  for(const s of sides){
    const x=.898*s
    for(let i=0;i<6;i++){
      const h=.575-.078*i
      B(face,shell,x,h*.5-.042,front+(i+.5)*tread,.163,h+.084,tread+.003)
    }
    B(face,alabaster,x,.379,front+tread*3,.187,.064,.895,0,.012).rotation.x=Math.atan(.078/tread)
    B(face,honey,x,.048,2.619,.189,.191,.158)
    B(face,alabaster,x,.155,2.619,.207,.04,.18)
  }
}

function border(face,x,span,seed){
  const bed=G(face,x,0,2.111)
  B(bed,0x534328,0,.003,0,span,.109,.444)
  for(const s of sides){
    B(bed,honey,0,.014,s*.218,span+.042,.121,.049)
    B(bed,honey,s*span*.5,.014,0,.048,.121,.402)
  }
  const cluster=(paint,x,y,z,w,h,d,angle)=>{
    const m=mesh(bed,bush,paint,x,y,z,angle)
    m.scale.set(w,h,d)
  }
  // Local variation leaves the city's seeded building plan untouched.
  const count=Math.ceil(span/.097)
  for(let j=0;j<count;j++){
    const u=seed+j*2.39996,px=span*((j+.5)/count-.5)
    cluster(olive[j%5],px,.118,.141,.108,.097+.022*cos(7*u),.072,u)
    cluster(olive[(j+2)%5],px,.142,-.069,.124,.125+.054*sin(u),.134,-u)
    if(j%5===0||j===count-1)continue
    for(let i=0;i<3;i++){
      const a=u+i*2.094
      cluster(roses[Math.floor((seed+j)/5)%5],px+.046*cos(a),.235+.033*sin(u)+.034*cos(2*a),
        -.013+.054*sin(a),.045,.046,.044,a)
    }
  }
}

export function terrace(parent){
  const g=G(parent,0,0,0,-parent.rotation.y)
  ao(g,0,-.045,0,5.75,5.75)
  B(g,0xb39979,0,.168,0,3.64,.454,3.64)
  B(g,honey,0,.009,0,3.797,.123,3.797)
  B(g,honey,0,.389,0,3.729,.051,3.729)
  B(g,alabaster,0,.456,0,3.772,.088,3.772,0,.014)
  ao(g,0,.493,0,3.75,3.57,parent.rotation.y)
  for(let k=0;k<4;k++){
    const side=G(g,0,0,0,k*pi/2)
    const railLine=G(side,0,0,1.764)
    for(let course=0;course<2;course++){
      const n=course?7:6,pitch=3.644/n
      for(let j=0;j<n;j++)B(side,(j+k)%3===0?0xd1b48e:0xdcbf9a,(j+.5-n/2)*pitch,
        .15+.154*course,1.811,pitch-.007,.148,.055)
    }
    finial(railLine,-1.764)
    if(k===0){
      stairs(side)
      for(const s of sides){
        finial(railLine,.898*s)
        rail(railLine,Math.min(.898*s,1.764*s),Math.max(.898*s,1.764*s),5)
        border(side,s*1.324,.582,7+s)
      }
    }else{
      for(const s of sides)rail(railLine,Math.min(0,1.764*s),Math.max(0,1.764*s),11)
      finial(railLine,0)
      border(side,0,3.136,7*k)
    }
  }
}
