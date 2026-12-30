import {group,mesh,geom,orb,wire,ao,sin,cos} from './core.js'
import {poets,footplate} from './poets.js'

// A cut-corner limestone die with projecting cap, bevels and recessed fillets.
function course(g,y,h,w,d,c,r){
 const pts=[],ids=[]
 const path=(a,b)=>{
  const l=a*.154
  return [[a-l,b],[a,b-l],[a,-b+l],[a-l,-b],[-a+l,-b],[-a,-b+l],[-a,b-l],[-a+l,b]]
 }
 const rings=[[-h*.5,r],[r-h*.5,0],[h*.5-r,0],[h*.5,r]].map(([level,inset])=>
  path(w*.5-inset,d*.5-inset).map(([x,z])=>[x,y+level,z]))
 for(let i=0;i<8;i++){
  const j=(i+1)%8
  for(let l=0;l<3;l++){
   const a=rings[l],b=rings[l+1],n=pts.length/3
   pts.push(...a[i],...a[j],...b[j],...b[i])
   ids.push(n,n+1,n+2,n,n+2,n+3)
  }
  const n=pts.length/3
  pts.push(0,y+h*.5,0,...rings[3][i],...rings[3][j])
  ids.push(n,n+1,n+2)
 }
 mesh(g,geom(pts,ids),c)
}
export function weimar(g){
 const lime=0xe2d7c8,sand=0xc4b5a3,light=0xf3e8d7
 for(const [y,h,w,d,c,r] of [
   [.655,.31,2.99,2.35,lime,.015],[.989,.36,2.34,1.94,lime,.016],
   [1.188,.049,2.28,1.89,sand,.009],[1.237,.055,2.24,1.85,light,.011],
   [1.299,.073,2.12,1.73,lime,.023],[1.77,.88,2.035,1.65,0xdacfc1,.012],
   [2.223,.045,2.086,1.7,sand,.01],[2.277,.066,2.16,1.76,lime,.014],
   [2.332,.046,2.25,1.84,sand,.01],[2.414,.125,2.34,1.93,lime,.014],
   [2.508,.077,2.41,1.97,light,.009],[2.615,.134,2.11,1.55,footplate,.012]
 ])course(g,y,h,w,d,c,r)
 const b=group(g,0,1.757,.831)
 for(const s of [-1,1]){
  ao(g,s*.46,2.677,.07,1.06,1.16)
  const branch=t=>[s*.392*sin(t),-.225*cos(t)+.084*t,.004]
  wire(b,sand,Array.from({length:14},(_,i)=>branch(i*.179-.45)),.014)
  for(let j=0;j<9;j++)for(const k of [-1,1]){
   const a=.11+j*.195,tilt=s*(a-1.26+k*.58)
   const [x,y]=branch(a)
   const leaf=orb(b,lime,x-.061*sin(tilt),y+.061*cos(tilt),.014+.007*k,.031,.093-j*.002,.024,12)
   leaf.rotation.z=tilt
   wire(b,light,[[x,y,.025],[x-.062*sin(tilt),y+.062*cos(tilt),.04+.007*k],[x-.124*sin(tilt),y+.124*cos(tilt),.027]],.004)
  }
  const knot=orb(b,light,.042*s,-.221,.037,.034,.079,.023)
  knot.rotation.z=s*.94
 }
 poets(g)
}
