import {T,root,group,mesh,orb,wire,geom,v,live,updates,flat,shadowTexture,
        pi,tau,sin,cos,mix,smooth} from './core.js'

// The corolla opens around its local Z axis. Only the receptacle follows
// the stem. Each petal has its own bend and a slightly different timing.
const period=8.4
const delays=[.19,-.12,.27,-.23,.06]
function opening(time){
 const phase=(time+period)%period
 return 1-smooth(.84,3.75,phase)+smooth(4.43,7.83,phase)
}

const petals=new T.ShaderMaterial({
 side:T.DoubleSide,
 uniforms:{bloom:{value:1}},
 vertexShader:`
  varying vec2 st;
  varying vec3 eye,n;
  void main(){
    st=uv;
    vec4 p=modelViewMatrix*vec4(position,1.);
    eye=-p.xyz;
    n=normalMatrix*normal;
    gl_Position=projectionMatrix*p;
  }`,
 fragmentShader:`
  varying vec2 st;
  varying vec3 eye,n;
  uniform float bloom;
  float hash(float k){return fract(sin(k*45.72)*4375.173);}
  float noise(float x){
    float i=floor(x),a=fract(x);
    return mix(hash(i),hash(i+1.),a*a*(3.-2.*a));
  }
  void main(){
    float x=clamp(2.*st.x-1.,-1.,1.),t=clamp(st.y,0.,1.);
    float side=abs(x);
    vec3 N=n*inversesqrt(max(.0001,dot(n,n)))*(gl_FrontFacing?1.:-1.);
    vec3 V=normalize(eye);
    float facing=clamp(dot(N,V),0.,1.);
    float moon=max(0.,dot(N,normalize(vec3(-.48,.77,.45))));
    float sheen=pow(max(0.,dot(N,normalize(V+vec3(-.52,.81,.18)))),15.);
    // Fine fibres fan out from the throat. Filter them as the miniature recedes.
    float fan=x*(1.08-.19*t)+.021*sin(x*9.+t*6.)+.007*sin(16.*t+12.*x);
    float detail=1.-smoothstep(.012,.079,fwidth(fan));
    float fibres=(noise(fan*57.)-.5)*detail+.57*(noise(fan*19.+.3*t)-.5);
    float veins=pow(.5+.5*cos(38.*fan+2.*sin(4.*fan)),8.);
    float midrib=exp(-37.*side);
    float border=min((1.-side)*(.14+.86*sin(3.14159*t)),1.-t);
    float lip=1.-smoothstep(0.,.023+fwidth(border),border);
    float edge=exp(-8.*border);
    float base=exp(-10.8*t*t);
    float throat=exp(-t*(11.7+5.*side));
    vec3 blue=mix(vec3(.012,.026,.22),vec3(.016,.091,.49),base);
    blue*=.56+.55*moon+.21*bloom+.5*fibres+.16*veins;
    blue+=vec3(.014,.077,.283)*(.43+moon)*pow(max(0.,1.-side),2.4);
    blue+=vec3(.068,.218,.53)*(midrib*.35+veins*.11)*(.92-.67*t);
    blue+=vec3(.21,.436,.89)*(edge*.22+lip*1.57+sheen*.23+pow(1.-facing,2.)*.31);
    blue+=vec3(.135,.43,.93)*base*(.29+.65*fibres+veins*.23)*bloom;
    blue+=vec3(1.43,2.64,3.16)*throat*(.08+.73*bloom);
    if(!gl_FrontFacing)blue*=vec3(.81,.81,.93);
    gl_FragColor=vec4(clamp(blue,0.,4.),1.);
    #include <colorspace_fragment>
  }`
})

// One indexed draw for all five petals. In a bud the two margins curl
// around the axis. As each petal opens its section flattens into a shallow
// trough, with the tip rolling back last.
function corolla(head){
 const rows=44,cols=26,stride=cols+1
 const coords=[],indices=[]
 for(let j=0;j<5;j++){
  for(let i=0;i<=rows;i++)for(let k=0;k<=cols;k++){
   const a=coords.length/2
   coords.push(k/cols,i/rows)
   if(i<rows&&k<cols)indices.push(a,a+1,a+stride,a+1,a+stride+1,a+stride)
  }
 }
 const geometry=new T.BufferGeometry()
 const pos=new T.BufferAttribute(new Float32Array(coords.length/2*3),3).setUsage(T.DynamicDrawUsage)
 geometry.setAttribute('position',pos)
 geometry.setAttribute('uv',new T.Float32BufferAttribute(coords,2))
 geometry.setIndex(indices)
 geometry.userData.merged=true
 geometry.boundingSphere=new T.Sphere(v(0,0,.45),1.95)
 live(mesh(head,geometry,petals))
 return time=>{
  let vertex=0
  for(let j=0;j<5;j++){
   const stage=opening(time-delays[j])
   const az=j*tau/5+.035*sin(j*4.2)
   const size=1+.022*cos(2.32*j)*stage
   for(let i=0;i<=rows;i++){
    const t=i/rows,s=sin(pi*t)
    const spread=mix(stage,opening(time-delays[j]-.48*t),t)
    const halfWidth=.522*Math.pow(s,.79)*(.68+.64*t)
    const closedRadius=.055*(1-t)+.007+.435*Math.pow(s,.88)
    const radius=mix(closedRadius,.033+1.423*t+.092*t**9,spread)+.195*sin(pi*spread)*t
    const tip=j===0?.407*sin(1.82*t)+.158*t:.502*sin(2.73*t)+.123*t-.105*t**6
    const rise=mix(1.49*t,tip,spread)+.42*t*sin(pi*spread)
    const curl=(1-spread)*(.78+.044*cos(3*j))*smooth(0,.09,t)*smooth(1,.985,t)
    const twist=az+.17*(1-spread)*t+.042*sin(5*t+j)
    for(let k=0;k<=cols;k++){
     const x=k*2/cols-1
     const angle=twist-x*curl
     const across=x*halfWidth*spread
     const fold=.019*sin(13*x+2*t+j)*t+.017*cos(6*x+t*4)
     const roll=(.126*x*x+.044*x*sin(j+3*t)+fold)*s
     const r=radius+(.046*x+.012*cos(j))*s*(1-spread)
     const z=rise+spread*roll+.013*x*s+.025*s*sin(2*j)+.049
     pos.setXYZ(vertex++,size*(across*cos(angle)-r*sin(angle)),
       size*(across*sin(angle)+r*cos(angle)),z*size)
    }
   }
  }
  pos.needsUpdate=true
  geometry.computeVertexNormals()
 }
}

const leafMat=new T.ShaderMaterial({
 side:T.DoubleSide,
 vertexShader:`
  varying vec2 st;
  varying vec3 n;
  void main(){
   st=uv;
   n=normalMatrix*normal;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,
 fragmentShader:`
  varying vec2 st;
  varying vec3 n;
  void main(){
   float x=abs(st.x*2.-1.);
   float t=st.y;
   float rib=exp(-65.*x);
   float veins=pow(.5+.5*cos(95.*t-13.*x+1.7*sin(7.*x)),9.);
   float light=.26+.74*abs(dot(normalize(n),normalize(vec3(-.33,.82,.47))));
   vec3 c=mix(vec3(.009,.048,.059),vec3(.087,.319,.241),t)*light;
   c+=vec3(.13,.29,.23)*(rib*.64+.09*veins+.46*pow(x,14.));
   c+=vec3(.018,.058,.17)*t*t;
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
  }`
})
function leaf(parent,anchor,az,length,rise,width){
 const blade=group(parent,anchor.x,anchor.y,anchor.z,az)
 const pts=[],uv=[],faces=[]
 for(let i=0;i<=24;i++){
  const t=i/24
  for(let j=0;j<=12;j++){
   const x=j/6-1,w=width*Math.pow(sin(pi*t),.79)
   const h=t*rise+.128*sin(pi*t)+w*(.39*Math.abs(x)+.26*sin(4*t)*x)
   pts.push(length*t,h,w*x+.09*sin(t*pi))
   uv.push(j/12,t)
   const a=i*13+j
   if(i<24&&j<12)faces.push(a,a+1,a+13,a+1,a+14,a+13)
  }
 }
 mesh(blade,geom(pts,faces,uv),leafMat)
}
const filament=flat(0xaee6ff),pollen=flat(0xffefce),core=flat(0xd2faff)
pollen.color.multiplyScalar(2.1)
core.color.multiplyScalar(2.25)
function stamens(head){
 const stems=[]
 for(let i=0;i<9;i++){
  const az=tau*i/9,h=.495+.125*cos(4*i)
  const stem=live(group(head,.042*cos(az),.042*sin(az),.019))
  stem.rotation.order='ZXY'
  stem.rotation.z=az-pi*.5
  wire(stem,filament,[[0,0,0],[.013,.025,h*.43],[0,.094,h]],.0085,10,6)
  orb(stem,pollen,0,.094,h,.019,.021,.039,12).rotation.x=-.33
  stems.push(stem)
 }
 orb(head,core,0,0,.119,.074,.074,.06,20)
 return open=>{
  stems.forEach((stem,i)=>stem.rotation.x=-open*(.37+.142*sin(i*3)))
 }
}

const glowTexture=shadowTexture()
function glow(color){
 const m=new T.SpriteMaterial({color,map:glowTexture,transparent:true,depthWrite:false})
 m.blending=T.CustomBlending
 m.blendSrc=T.SrcAlphaFactor
 m.blendDst=T.OneFactor
 m.blendSrcAlpha=T.OneFactor
 m.blendDstAlpha=T.OneMinusSrcAlphaFactor
 return m
}
const aura=glow(0x3b70ff),heart=glow(0xb5faff)
function light(parent,material,z){
 const sprite=live(new T.Sprite(material))
 sprite.position.z=z
 parent.add(sprite)
 return sprite
}

// A single batch of camera-facing motes. Each mote has a small luminous
// centre and a soft falloff, with no opaque geometry in the depth buffer.
const motes=new T.ShaderMaterial({
 transparent:true,depthWrite:false,
 blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneFactor,
 blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,
 uniforms:{time:{value:0},bloom:petals.uniforms.bloom},
 vertexShader:`
  uniform float time,bloom;
  attribute float seed;
  varying vec2 point;
  varying vec3 tint;
  varying float alpha;
  void main(){
   bool warm=mod(seed,5.)==0.;
   float phase=fract(time*(.096+.019*sin(4.*seed))+seed*.618034);
   float az=seed*2.4+.24*time+.18*sin(seed+time);
   float r=.75+1.23*(.5+.5*sin(seed*52.7))+.29*phase;
   float h=(warm?.32:1.35)+3.63*phase;
   alpha=sin(3.141593*phase)*(.7+.3*cos(2.07*time+seed))*(.63+.37*bloom);
   point=position.xy*2.;
   vec4 eye=modelViewMatrix*vec4(cos(az)*r,h,r*sin(az),1.);
   eye.xy+=position.xy*(warm?.33:.145)*(.7+.3*alpha);
   tint=warm?vec3(1.8,1.22,.28):vec3(.37,1.12,1.9);
   gl_Position=projectionMatrix*eye;
  }`,
 fragmentShader:`
  varying vec2 point;
  varying vec3 tint;
  varying float alpha;
  void main(){
   float d=dot(point,point);
   float light=exp(-95.*d)+.29*exp(-5.7*d);
   gl_FragColor=vec4(tint,alpha*light);
   #include <colorspace_fragment>
  }`
})
function sparks(plant){
 const quad=new T.PlaneGeometry(1,1)
 const batch=new T.InstancedBufferGeometry()
 batch.setAttribute('position',quad.attributes.position)
 batch.setIndex(quad.index)
 batch.instanceCount=52
 batch.setAttribute('seed',new T.InstancedBufferAttribute(Float32Array.from({length:52},(_,i)=>i),1))
 batch.userData.merged=true
 const field=live(mesh(plant,batch,motes))
 field.frustumCulled=false
}

// Five narrow sepals cradle the bud at the point where the stem bends.
function calyx(head){
 for(let j=0;j<5;j++){
  const blade=group(head)
  blade.rotation.z=(j+.5)*tau/5
  const points=[],uv=[],faces=[]
  for(let i=0;i<=15;i++){
   const t=i/15,curve=sin(pi*t)
   for(let k=0;k<=8;k++){
    const x=k/4-1
    points.push(.115*curve*x,.044+.35*t-.054*x*x*curve,-.211+.438*t+.026*curve)
    uv.push(k/8,t)
    if(k<8&&i<15){
     const n=i*9+k
     faces.push(n,n+1,n+9,n+1,n+10,n+9)
    }
   }
  }
  mesh(blade,geom(points,faces,uv),leafMat)
 }
}

export function blossom(){
 const plant=live(group(root,5.6,0,-2,.83))
 const path=[v(0,.02,0),v(.024,.84,-.022),v(-.079,1.91,-.18),v(-.063,2.73,-.135),v(0,3.16,0)]
 const stem=new T.CatmullRomCurve3(path)
 const stalk=new T.TubeGeometry(stem,38,.052,12,false)
 stalk.userData.merged=true
 mesh(plant,stalk,0x3b7262)
 for(const [y,az,length,rise,width] of [
   [.33,3.14,.93,.3,.21],[.57,.32,1.12,.34,.207],[.93,2.68,.91,.48,.22],
   [1.18,-.43,.81,.6,.204],[1.48,3.4,1.16,.72,.26],[1.88,.21,1.22,.57,.254]
 ])leaf(plant,stem.getPointAt(y/3.16),az,length,rise,width)
 const head=live(group(plant,0,3.16,0))
 const bend=corolla(head),fan=stamens(head)
 calyx(head)
 sparks(plant)
 const glowOuter=light(head,aura,.12),glowInner=light(head,heart,.32)
 orb(head,0x376358,0,0,-.062,.11,.11,.145,16)
 updates.push(time=>{
  const open=opening(time)
  head.rotation.x=-1.32+.364*open+.024*sin(.88*time)
  head.rotation.z=.033*sin(.97*time)
  bend(time)
  fan(open)
  petals.uniforms.bloom.value=open
  glowOuter.scale.setScalar(2.24+2.1*open)
  aura.opacity=.29+.23*open
  glowInner.scale.setScalar(.35+.72*open)
  heart.opacity=.16+.26*open
  motes.uniforms.time.value=time
 })
}
