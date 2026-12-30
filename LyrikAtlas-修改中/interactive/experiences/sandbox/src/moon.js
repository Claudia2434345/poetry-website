import {root,group as G,box as B,orb as O,cyl as C,rock,rand,pick,pi,tau,sin,cos,hearth} from './core.js'
const cold=0x383e52,rim=0x656575,lit=hearth(0xffb453)
export function fortress(){
 const g=G(root,5.43,0,-7.19,.27)
 for(let k=0;k<24;k++){
  const a=k*2.4,r=rand(1.33,2.73),h=5.1-r*.89+rand(-.37,.31)
  const crag=rock(g,pick([0x313440,0x444355,0x454861]),cos(a)*r,h*.49,sin(a)*r,.93,h*.83,.81)
  crag.rotation.z=-.28*cos(a)
  rock(g,0x355143,cos(a)*r,h*1.06,sin(a)*r,.68,.31,.81)
 }
 for(let k=0;k<4;k++){
  const w=G(g,0,0,0,k*pi/2)
  B(w,cold,0,3.46,1.51,3.04,3.14,.59)
  B(w,rim,0,5.04,1.51,3.07,.16,.667)
  for(let j=-4;j<=4;j++)if(rand()>.15)B(w,cold,j*.356,5.204,1.51,.207,.293,.47)
  for(const x of [-.71,0,.71])B(w,x==0?lit:0x151a2b,x,4.413,1.811,.085,.359,.047)
  const tower=G(w,1.51,0,1.51)
  const h=[5.69,6.14,5.33,5.01][k]
  C(tower,cold,0,h*.5,0,.87,h,.61,14)
  for(let y of [h-1.71,h-.373,h])C(tower,rim,0,y,0,.715,.096,.72,14)
  for(let j=0;j<10;j++){
   const f=G(tower,0,h,0,j*tau/10)
   B(f,cold,0,.16,.57,.225,.38,.231)
   if(j%2===0)B(f,j===4?lit:0x17162b,0,-.96,.667,.106,.43,.034)
  }
 }
 C(g,cold,0,4.52,0,.82,4.58,.679,14)
 C(g,rim,0,6.71,0,.78,.37,.841,14)
 C(g,0x1a2538,0,7.65,0,.872,1.66,.041,14)
 for(let j=0;j<8;j++)B(G(g,0,0,0,j*pi/4),0x1a1e2b,0,6.106,.713,.129,.478,.053)
}
