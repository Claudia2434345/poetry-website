import {T,U,world,root,mesh,group,live} from './core.js'
const mirror=new T.PerspectiveCamera()
const target=new T.WebGLRenderTarget(1,1,{colorSpace:T.SRGBColorSpace})
const matrix=new T.Matrix4(),aim=new T.Vector3(),up=new T.Vector3()
const level=.071
const plane=new T.Plane(new T.Vector3(0,1,0),-level-.006)
let surfaces,last=-1
export function beginWater(){
 surfaces=live(group(root));last=-1;U.street.value=null
}
export function reflect(renderer,camera){
 const wet=U.era.value===5
 if((!wet&&!surfaces?.children.length)||camera.position.y<=level)return
 const time=U.time.value
 if(time>last&&time-last<.048)return
 last=time
 const h=Math.min(620,Math.floor(Math.sqrt(540000/camera.aspect)))
 target.setSize(Math.floor(h*camera.aspect),h)
 mirror.copy(camera)
 mirror.layers.set(0)
 mirror.position.y=2*level-camera.position.y
 camera.getWorldDirection(aim);aim.y*=-1
 up.set(0,1,0).applyQuaternion(camera.quaternion);up.y*=-1
 mirror.up.copy(up)
 mirror.lookAt(aim.add(mirror.position));mirror.updateMatrixWorld()
 matrix.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
 const previous=renderer.clippingPlanes
 surfaces.visible=false
 U.street.value=null
 try{
  renderer.clippingPlanes=[plane]
  renderer.setRenderTarget(target)
  renderer.render(world,mirror)
 }finally{
  if(wet){U.street.value=target.texture;U.reflectionVP.value.copy(matrix)}
  surfaces.visible=true
  renderer.clippingPlanes=previous
 }
}
const water=new T.ShaderMaterial({
 uniforms:{time:U.time,era:U.era,VP:{value:matrix},reflection:{value:target.texture}},
 side:T.DoubleSide,
 vertexShader:`
 varying vec3 pos;
 varying vec2 st;
 uniform float time;
 void main(){
  st=uv;
  pos=(modelMatrix*vec4(position,1.)).xyz;
  pos.y+=.007*sin(4.8*pos.z-time*2.+pos.x*1.7)+.006*sin(6.4*pos.x-3.*pos.z+time*2.3);
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
 }`,
 fragmentShader:`
 varying vec3 pos;
 varying vec2 st;
 uniform sampler2D reflection;
 uniform mat4 VP;
 uniform float time,era;
 float hash(vec2 p){
  vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));
  v+=dot(v,v.yzx+31.32);return fract((v.x+v.y)*v.z);
 }
 float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
 }
 void main(){
  vec2 p=pos.xz;
  float t=time;
  bool moon=era==3.;
  vec2 v=normalize(vec2(.39,1.));
  vec2 u=vec2(dot(p,vec2(v.y,-v.x)),dot(p,v));
  u.y-=t*(moon?.51:.218);
  float n=noise(p*1.63-vec2(.12,.26)*t);
  float a=noise(u*vec2(1.73,8.93)+vec2(n,.54*t));
  float b=noise(u*vec2(3.44,14.08)-vec2(.18*t,.71*t+n));
  float c=noise(u*vec2(1.13,4.37)+vec2(.23*t,-.42*t+n));
  float h=(a-.5)*.61+(b-.5)*.39+(c-.5)*.71;
  float foam=0.;
  if(moon){
   vec2 river=vec2(p.x-.83*sin(max(0.,p.y-9.7)*1.031),p.y-.62*t);
   float thread=noise(vec2(river.x*11.,river.y*4.15)+.52*n);
   float ripple=sin(river.y*21.3+thread*2.4+river.x*4.);
   h+=.095*ripple+.106*(thread-.5);
   foam=.24*smoothstep(.58,.89,thread)*smoothstep(.73,.986,abs(river.x-1.02))*smoothstep(.33,.79,b);
  }
  if(era==1.||era==4.){
   float phase=t*.156;
   float s=cos(phase);
   vec2 d=p-vec2(9.46,2.73+4.16*sin(phase));
   float behind=1.21-sign(s)*d.y;
   float wake=abs(d.x)-.49-.21*behind+.043*h;
   float k=smoothstep(-.2,.59,behind)*exp(-.36*max(behind,0.))*abs(s);
   h+=.48*sin(24.*wake)*exp(-3.7*abs(wake))*k;
   foam=k*smoothstep(.21,.74,b)*(1.-smoothstep(.0,.27,abs(wake)));
  }
  vec4 clip=VP*vec4(pos.x,.071,pos.z,1.);
  vec2 uv=clip.xy/clip.w*.5+.5+vec2((a-.5)*.38,h)*clamp(.94/clip.w,.009,.078);
  vec4 ref=texture2D(reflection,clamp(uv,.001,.999));
  vec3 deep=moon?vec3(.008,.043,.115):era==4.?vec3(.044,.059,.066):vec3(.027,.147,.161);
  vec3 sky=moon?vec3(.173,.34,.76):era==4.?vec3(.98,.55,.25):vec3(.55,.81,.91);
  vec3 eye=normalize(cameraPosition-pos);
  float fresnel=pow(1.-max(eye.y,0.),3.);
  float shade=smoothstep(.0,.19,min(st.x,1.-st.x))*.33+.67;
  vec3 col=deep*(.8+.38*h+.3*n);
  col=mix(col,mix(sky,ref.rgb,ref.a),.12+.31*ref.a+.34*fresnel);
  float sparkle=smoothstep(.39,.71,h)*smoothstep(.27,.72,n);
  if(moon)col+=sky*smoothstep(.19,.58,h)*(.13+.37*c);
  col+=sky*(.057*h+.093*smoothstep(.19,.61,h)+.82*sparkle);
  col+=ref.rgb*ref.r*.49+vec3(.39,.47,.52)*foam;
  gl_FragColor=vec4(col*shade,1.);
  #include <colorspace_fragment>
 }`
})
export function reach(x,z,w,d,y=level,curve=0){
 const g=new T.PlaneGeometry(w,d,Math.ceil(w*6),Math.ceil(d*8))
 const a=g.attributes.position
 if(curve)for(let i=0;i<a.count;i++)a.setX(i,a.getX(i)+curve(z-a.getY(i)))
 g.userData.merged=true
 live(mesh(surfaces,g,water,x,y,z)).rotation.x=-Math.PI/2
}
