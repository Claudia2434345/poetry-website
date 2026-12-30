import {T,root,live,U} from './core.js'

// Rasterise the upper surface once, looking *along* the fall vector.
// The address of a drop stays constant throughout the fall, even on eaves.
// Each cell records the first intersection of the rain with the town.
const drift=.119,slide=-.047
function catchment(){
 const n=640,k=n/32,heights=new Float32Array(n*n)
 for(const o of root.children){
  if(!o.isMesh||o.userData.live||!o.geometry.userData.merged||o.material.transparent)continue
  const p=o.geometry.attributes.position.array,I=o.geometry.index.array
  for(let i=0;i<I.length;i+=3){
   const a=3*I[i],b=3*I[i+1],c=3*I[i+2]
   const A=p[a+1],B=p[b+1],C=p[c+1]
   if(Math.max(A,B,C)<.001)continue
   const x=(p[a]+drift*A+17)*k,z=(p[a+2]+slide*A+17)*k
   const u=(p[b]+drift*B+17)*k-x,v=(p[b+2]+slide*B+17)*k-z
   const s=(p[c]+drift*C+17)*k-x,t=(p[c+2]+slide*C+17)*k-z
   const det=u*t-s*v
   if(Math.abs(det)<.01)continue
   const left=Math.max(0,Math.ceil(x+Math.min(0,u,s))),right=Math.min(n-1,Math.floor(x+Math.max(0,u,s)))
   const top=Math.max(0,Math.ceil(z+Math.min(0,v,t))),bottom=Math.min(n-1,Math.floor(z+Math.max(0,v,t)))
   for(let j=top;j<=bottom;j++)for(let l=left;l<=right;l++){
    const r=((l-x)*t-(j-z)*s)/det,q=((j-z)*u-(l-x)*v)/det
    if(r>=0&&q>=0&&r+q<=1){
     const idx=j*n+l
     heights[idx]=Math.max(heights[idx],A+(B-A)*r+(C-A)*q)
    }
   }
  }
 }
 return (x,z)=>heights[Math.round((x+17)*k)+Math.round((z+17)*k)*n]
}

// Four little quads share a time line: streak, expanding wave and two beads.
// All distances and trajectories are in town coordinates, including the
// rotating footprint of the electric tram. Only the streak width faces us.
const material=new T.ShaderMaterial({
 uniforms:{time:U.time},
 transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
 vertexShader:`
 uniform float time;
 attribute vec4 seed;
 varying vec2 st;
 varying vec4 tint;
 varying float kind,age;
 vec3 atHeight(float y){
  return vec3(seed.x-${drift}*y,y,seed.z-(${slide})*y);
 }
 void main(){
  kind=position.z;
  st=position.xy;
  float scale=fract(seed.w*47.112);
  float speed=5.8+3.1*scale;
  float phase=fract(time*speed/16.5+seed.w);
  float y=12.5-phase*16.5;
  float level=seed.y+.009;
  float a=time*.17;
  vec2 tram=mat2(cos(a),sin(a),-sin(a),cos(a))*atHeight(1.91).xz;
  if(abs(tram.x)<1.63&&abs(tram.y-5.05)<.59)level=max(level,1.90);
  age=(level-y)/speed;
  bool streak=kind<.5;
  bool wave=kind<1.5;
  if((streak&&age>.0)||(!streak&&(age<0.||age>(wave?.43:.135)||scale<.46||level>.165))){
    gl_Position=vec4(2.,2.,2.,1.);return;
  }
  vec3 foot=atHeight(level),p=foot;
  vec3 look=cameraPosition-foot;
  float range=length(look);
  float wide=smoothstep(13.,47.,range);
  float brightness=.4+.6*scale;
  float halo=exp(-.52*max(0.,length(tram-vec2(0.,5.05))-1.2));
  float amber=exp(-.37*abs(length(foot.xz)-3.))*.36+halo;
  vec3 color=mix(vec3(.46,.68,1.),vec3(1.38,.84,.39),min(1.,amber));
  float opacity;
  if(streak){
   float travel=(.020+.015*scale+.009*wide)*speed;
   float h=max(level,y+travel*(st.y+1.)*.5);
   p=atHeight(h);
   vec3 axis=normalize(cross(cameraPosition-p,vec3(-${drift},1.,-(${slide}))));
   float width=mix(.0058,.027,wide)*(.71+.49*scale);
   p+=axis*width*st.x;
   opacity=(.175+.25*scale)*mix(1.,.67,wide)*brightness;
   opacity*=smoothstep(.95,3.7,distance(cameraPosition,p))*(1.-smoothstep(7.6,12.,h));
   opacity*=.78+.36*halo+.27*sin(seed.w*66.+y*2.8);
  }else if(wave){
   p.xz+=st*.195;
   opacity=.32*(1.-smoothstep(.01,.405,age))*brightness;
  }else{
   float theta=seed.w*289.+kind*2.57;
   float radius=age*(.42+.24*scale);
   p.xz+=vec2(cos(theta),sin(theta))*radius;
   p.y+=age*(1.46-10.9*age);
   vec2 radiusXY=vec2(.006,.009)*(.6+.55*scale);
   p+=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*st.x*radiusXY.x;
   p.y+=st.y*radiusXY.y;
   opacity=.68*(1.-smoothstep(.05,.135,age));
  }
  tint=vec4(color,opacity);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,
 fragmentShader:`
 varying vec2 st;
 varying vec4 tint;
 varying float kind,age;
 void main(){
  float mask;
  if(kind<.5){
   float x=st.x;
   float head=exp(-20.*(st.y+.69)*(st.y+.69));
   mask=exp(-3.8*x*x)*smoothstep(-1.,-.75,st.y)*(1.-smoothstep(-.55,1.,st.y))*(.77+.55*head);
  }else if(kind<1.5){
   float r=length(st);
   float w=max(.026,fwidth(r)*.83);
   float d=r-(.05+age*2.13);
   float wave=exp(-d*d/(w*w))+.46*exp(-pow(abs(d+.147)/w,2.));
   mask=wave*min(1.,.054/w)*(.61+.39*sin(atan(st.y,st.x)*3.+age*17.));
   mask+=exp(-r*r*74.-age*41.);
  }else mask=1.-smoothstep(.25,1.,length(st));
  gl_FragColor=vec4(tint.rgb,tint.a*mask);
  #include <colorspace_fragment>
 }`
})

export function rain(){
 const height=catchment(),geometry=new T.InstancedBufferGeometry()
 const corners=[],indices=[],seeds=[]
 for(let i=0;i<4;i++){
  for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1]])corners.push(x,y,i)
  const k=i*4
  indices.push(k,k+1,k+2,k,k+2,k+3)
 }
 let state=13544
 const rng=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<8350;i++){
  const x=rng()*29.92-15.96,z=rng()*29.92-15.96
  seeds.push(x,height(x,z),z,rng())
 }
 geometry.setAttribute('position',new T.Float32BufferAttribute(corners,3))
 geometry.setIndex(indices)
 geometry.setAttribute('seed',new T.InstancedBufferAttribute(new Float32Array(seeds),4))
 geometry.instanceCount=seeds.length/4
 geometry.userData.merged=true
 const field=live(new T.Mesh(geometry,material))
 field.frustumCulled=false
 field.renderOrder=8
 field.layers.set(1)
 root.add(field)
}
