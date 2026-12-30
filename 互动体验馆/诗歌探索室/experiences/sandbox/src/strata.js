// The edges of a cut block: lichen at the cap, an uneven layer of earth,
// and fractured bedrock. Keep the seed independent of the street plan.
import {T,group,mesh,geom,box,pi,sin,cos} from './core.js'
export function strata(parent,era){
 let seed=48713+era
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const tints=[
  [0x70614d,0x573932,0x423537,0x29232a],
  [0xbdb0a0,0xb8afa3,0x948a80,0x918674],
  [0x889046,0xb9815a,0x90644e,0x85705e],
  [0x365242,0x443831,0x393139,0x282834],
  [0x6f764a,0x85533c,0x56382f,0x3b3133],
  [0x645763,0x584136,0x3b3236,0x24232c]
 ][era]
 const hue=(c,s)=>new T.Color(c).multiplyScalar(s).getHex()
 const block=(f,x,y,z,w,h,d,t)=>{
   // Irregular chamfered profile on a recessed core. Shared vertices stay
   // on the same side of a fracture, with a hard normal at each bevel.
   const vertices=[],indices=[]
   const profile=[[-.47,-.32],[-.28,-.52],[.32,-.49],[.5,-.25],[.47,.33],[.29,.49],[-.32,.5],[-.5,.24]]
   const tilt=(rnd()-.5)*.3
   const pts=profile.map(([a,b])=>[a+.09*(rnd()-.5),b+tilt*a+.14*(rnd()-.5)])
   for(let j=0;j<3;j++)for(let k=0;k<8;k++){
     const [a,b]=pts[k],s=j===0?1:j===1?.91:.66+rnd()*.12
     vertices.push(a*w*s,b*h*s,d*([-.65,.33,.55][j]+.18*(rnd()-.5)))
     const A=j*8+k,B=j*8+(k+1)%8
     if(j!==2)indices.push(A,B,A+8,B,B+8,A+8)
     else indices.push(A,B,24)
   }
   vertices.push(0,0,.63*d)
   const g=geom(vertices,indices).toNonIndexed()
   g.computeVertexNormals()
   mesh(f,g,t,x,y,z)
 }
 for(let k=0;k<4;k++){
  const f=group(parent,-1,0,-1,pi*k/2)
  if(era===1)continue
  for(let i=0;i<75;i++){
    const x=(i-37)*.4,wave=.07*sin(x*1.24)+.041*cos(4*x)
    const h=.16+wave+.053*rnd()
    box(f,hue(tints[0],.72+.48*rnd()),x,-.177-.5*h,15.013,.405,h,.072+rnd()*.051)
  }
  for(let j=1;j<=3;j++){
    let x=-15
    while(x<14.99){
      let w=Math.min(15-x,.34+j*.22+rnd()*.61)
      const y=-.16-.415*j+.113*sin(1.39*x+.4*j)+.12*(rnd()-.5)
      block(f,x+w*.5,y,15.014,w*1.14,.49+.29*rnd(),.12+j*.063,hue(tints[j],.73+.54*rnd()))
      x+=w
    }
  }
  for(let i=0;i<100;i++){
    const x=rnd()*29.8-14.9,h=.037+.15*rnd()
    const y=-.4-1.14*rnd()
    block(f,x,y,15.098,h*(.86+rnd()),h,.058,hue(tints[y<-1?3:1],.63+.76*rnd()))
  }
 }
}
