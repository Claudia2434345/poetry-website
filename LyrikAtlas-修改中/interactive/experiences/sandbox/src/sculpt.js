import {T,mesh,geom,orb,tau,cos,sin,live,group,root} from './core.js'

// Swept oval sections with a parallel transported frame. Rows specify
// centre, lateral radius and optional depth in the perpendicular plane.
export function sweep(g,color,rows,sides=16,steps=4){
 const pts=rows.map(p=>new T.Vector3(...p))
 const path=new T.CatmullRomCurve3(pts,false,'catmullrom',.5)
 const widths=new T.CatmullRomCurve3(rows.map((p,i)=>new T.Vector3(p[3],p[4]??p[3],i)),false,'catmullrom',.5)
 const n=(rows.length-1)*steps,pos=[],ix=[]
 const x=new T.Vector3(1,0,0),y=new T.Vector3()
 for(let j=0;j<=n;j++){
  const p=path.getPoint(j/n),dir=path.getTangent(j/n),w=widths.getPoint(j/n)
  if(Math.abs(dir.dot(x))>.997)x.set(0,0,1)
  y.crossVectors(dir,x).normalize();x.crossVectors(y,dir).normalize()
  for(let k=0;k<sides;k++){
   const u=cos(tau*k/sides)*Math.max(.0002,w.x),v=sin(tau*k/sides)*Math.max(.0002,w.y)
   pos.push(p.x+x.x*u+y.x*v,p.y+x.y*u+y.y*v,p.z+x.z*u+y.z*v)
   const a=j*sides+k,b=j*sides+(k+1)%sides
   if(j)ix.push(a-sides,b-sides,a,b-sides,b,a)
  }
 }
 for(let k=1;k<sides-1;k++)ix.push(0,k+1,k,sides*n,sides*n+k,sides*n+k+1)
 return mesh(g,geom(pos,ix),color)
}
export const joint=(p,...args)=>live(group(p,...args))
export function oval(g,c,x,y,z,a,b=a,d=a,rx=0,rz=0,ry=0,n=20){
 const m=orb(g,c,x,y,z,a,b,d,n)
 m.rotation.set(rx,ry,rz,'YXZ')
 return m
}
// The miniature animals share a separate soft, backlit surface. Give them
// vertex colour batches without projecting the town's masonry onto them.
const satin=new T.MeshLambertMaterial({vertexColors:true})
satin.onBeforeCompile=sh=>{
 sh.vertexShader='varying vec3 localP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalP=position;')
 sh.fragmentShader='varying vec3 localP;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 p=fract(floor(localP*vec3(325.,172.,289.))*.1031);
   p+=dot(p,p.yzx+33.33);
   float grain=fract((p.x+p.y)*p.z)-.5;
   vec3 V=normalize(vViewPosition);
   vec3 N=normalize(normal);
   float rim=pow(1.-clamp(dot(N,V),0.,1.),2.7);
   float edge=.25+.75*max(0.,dot(N,vec3(.75,.57,.32)));
   outgoingLight=outgoingLight*(.91+.084*grain)+diffuseColor.rgb*.13;
   outgoingLight+=rim*edge*(vec3(.07,.061,.055)+sqrt(diffuseColor.rgb)*vec3(.49,.409,.33));
   #include <opaque_fragment>`)
}
export function finishSculptures(){
 for(const figure of root.children)if(figure.userData.sculpture){
  figure.traverse(o=>{
   if(o.isMesh&&o.material.vertexColors&&o.material.isMeshLambertMaterial)o.material=satin
  })
 }
}
