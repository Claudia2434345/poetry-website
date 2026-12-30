import {T,U,root,live,geom,cos,sin} from './core.js'

// Three curled leaves meet at the same node. The centre line is lifted
// above the two edges so the light changes across the blade as it turns.
function cluster(){
 const pos=[],idx=[],tints=[]
 for(let j=0;j<3;j++){
  const a=j*2.399,dx=cos(a),dz=sin(a),reach=j===0?.46:.93
  const add=(along,w,y,tint)=>{
   const d=along*reach
   pos.push(d*dx-w*dz,y*(j===0?1:.69),d*dz+w*dx)
   tints.push(tint,tint,.91*tint)
  }
  const k=pos.length/3
  add(0,0,0,.34)
  add(.32,-.2,.39,.76);add(.32,0,.48,.98);add(.32,.2,.39,.7)
  add(.71,-.19,.78,.86);add(.71,0,.86,1.15);add(.71,.19,.78,.81)
  add(1,0,.96,1.32)
  for(const i of [0,1,2,0,2,3,1,4,2,2,4,5,2,5,3,3,5,6,4,7,5,5,7,6])idx.push(k+i)
 }
 const g=geom(pos,idx)
 g.setAttribute('color',new T.Float32BufferAttribute(tints,3))
 return g
}
const leaves=cluster()
const green=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
green.onBeforeCompile=shader=>{
 shader.uniforms.elapsed=U.time
 shader.vertexShader='uniform float elapsed;\n'+shader.vertexShader.replace('#include <project_vertex>',`
  vec4 blade=instanceMatrix*vec4(transformed,1.);
  vec3 node=instanceMatrix[3].xyz;
  float pulse=dot(node.xz,vec2(1.6,.81))-elapsed*1.85;
  float flutter=sin(pulse)+.31*sin(pulse*3.6+node.y*17.);
  blade.xz+=vec2(.205,.089)*flutter*position.y*length(instanceMatrix[1].xyz);
  vec4 mvPosition=modelViewMatrix*blade;
  gl_Position=projectionMatrix*mvPosition;
 `)
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
  outgoingLight+=diffuseColor.rgb*vec3(.12,.135,.055);
  #include <opaque_fragment>
 `)
}
const buds=[]
export function spray(x,y,z,w,h,az,lean,color){
 buds.push([x,y,z,w,h,az,lean,color])
}
export function flushSprigs(){
 if(!buds.length)return
 const field=live(new T.InstancedMesh(leaves,green,buds.length))
 const twig=new T.Object3D(),c=new T.Color()
 buds.forEach(([x,y,z,w,h,az,lean,color],i)=>{
  twig.position.set(x,y,z)
  twig.rotation.set(0,az,lean,'YXZ')
  twig.scale.set(w,h,w)
  twig.updateMatrix()
  field.setMatrixAt(i,twig.matrix)
  field.setColorAt(i,c.set(color).multiplyScalar(.85+.23*sin(7.81*i)))
 })
 field.receiveShadow=true
 root.add(field)
 buds.length=0
}
