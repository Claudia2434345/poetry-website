import {root,group as G,box as B,orb as O,cyl as C,rod,rock,mesh,geom,ao,hearth,pi,tau,rand,pick,sin,cos} from './core.js'
const stone=[0x887b74,0xa69b89,0x766e68,0xa59a90,0xb6ac9c],cap=0xc4b59d,iron=0x403739
const light=hearth(0xffb355)
export function bridge(){
 const g=G(root,1.02,0,7.211),h=x=>.643-.143*x*x
 for(let j=-10;j<=10;j++){
  const x=j*.192,y=h(x)
  const f=G(g,x,y,0)
  f.rotation.z=-.286*x
  B(f,0x706967,0,-.093,0,.214,.155,1.519)
  for(let k=0;k<5;k++)B(f,pick(stone),0,-.018,(k-2)*.279,.195,.054,.274)
  for(const s of [-1,1]){
   B(f,pick(stone),0,.036,s*.72,.215,.177,.172)
   B(f,cap,0,.363,s*.72,.222,.089,.212)
   if(j%2===0){
    B(f,0x9b8e82,0,.21,s*.72,.126,.278,.133)
    B(f,cap,0,.29,s*.72,.153,.047,.157)
   }else{
    C(f,pick(stone),0,.228,s*.72,.053,.245,.041,8)
   }
  }
 }
 // Radially cut voussoirs with their joints following the intrados.
 for(let j=-9;j<=9;j++){
  const a=(j-.49)*.147,b=(j+.49)*.147
  const pts=[]
  for(let z of [-.821,.821])for(const [u,d] of [[a,0],[b,0],[b,1],[a,1]])
   pts.push((1.195+d*.289)*sin(u),.008+(.441+d*.184)*cos(u),z)
  const idx=[0,1,2,0,2,3,4,6,5,4,7,6,0,4,5,0,5,1,2,6,7,2,7,3,0,3,7,0,7,4,1,5,6,1,6,2]
  mesh(g,block(pts,idx),j===0?cap:pick(stone))
 }
 for(const s of [-1,1]){
  B(g,0x67594f,s*1.387,.067,0,.384,.319,1.586)
  for(const k of [-1,1]){
   const p=G(g,s*1.941,0,k*.72)
   B(p,0x847970,0,.316,0,.278,.676,.278)
   B(p,cap,0,.679,0,.32,.082,.32)
   if(s===k){
    C(p,iron,0,.858,0,.044,.324,.034)
    C(p,light,0,1.078,0,.083,.212,.104,8)
    C(p,iron,0,1.232,0,.148,.113,.026,8)
    for(let l=0;l<4;l++)B(p,iron,.092*sin(pi*l/2),1.077,.092*cos(pi*l/2),.014,.218,.014)
   }else O(p,cap,0,.799,0,.105)
  }
 }
}
function block(p,i){
 const g=geom(p,i).toNonIndexed();g.computeVertexNormals();return g
}
