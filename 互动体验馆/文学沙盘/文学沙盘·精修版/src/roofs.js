// Details shared by the old town houses. Canvas textures are created once,
// independently of the scene seed, and shared by the static draw batches.
import { T,U,box as B,group as G,cyl as C,mesh,quad,sheet,canvas,flat,mat,shadowTexture,pick,rand,pi,tau } from './core.js'
const brown=0x543223, dark=0x312733, sand=0xd9bb93, alabaster=0xffe7c3, gilt=0xd9a052
const sides=[-1,1]
const cache=new Map()
function get(key,make){
 if(!cache.has(key))cache.set(key,make())
 return cache.get(key)
}
function noiseGenerator(){
 let seed=7919
 return ()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
}
const pool=flat(0xffa13a,{map:shadowTexture(),transparent:true,depthWrite:false,opacity:.23,blending:T.AdditiveBlending})
export function brick(color){
 return get('brick'+color,()=>mat(color,{map:get('masonry',()=>canvas(512,512,(c,w,h)=>{
  const n=noiseGenerator()
  c.fillStyle='#e6d7c6';c.fillRect(0,0,w,h)
  for(let j=0;j<32;j++)for(let i=-1;i<14;i++){
   const x=(i+j%2*.5)*w/14,y=j*16
   const b=Math.round(183+69*n())
   c.fillStyle='rgb('+b+','+(b-3)+','+(b-6)+')'
   c.fillRect(x,y,w/14-1.3,14.5)
   c.fillStyle='#52321e45';c.fillRect(x,y,35,1.4)
   for(let k=0;k<18;k++){
    c.fillStyle=n()>.5?'#ffffff28':'#33281924'
    c.fillRect(x+n()*33,y+13*n(),n()*4,1.3)
   }
  }
 }))}))
}
// The batcher retains UVs but removes individual transforms. Use a spare UV
// tile as a stable room number, shared by the whole pane, even in reflections.
const center=new T.Vector3()
function glazing(g,kind,x,y,z,w,h){
 const pane=sheet(g,interior(kind),x,y,z,w,h)
 g.localToWorld(center.set(x,y,z))
 const id=Math.abs(Math.round(center.x*107+center.y*83+center.z*197))%64
 pane.geometry=get('pane'+id,()=>{
  const geo=new T.PlaneGeometry(),uv=geo.attributes.uv
  for(let j=0;j<uv.count;j++)uv.setX(j,uv.getX(j)+id*2)
  return geo
 })
}
// Two profiles cross the lamp at different times. The neck and shoulders
// extend below the sill, so no silhouette ever floats above the frame.
function profiles(){
 return get('profiles',()=>canvas(256,192,c=>{
  c.fillStyle='#fff'
  for(let k=0;k<2;k++){
   c.save();c.translate(128*k,0)
   c.fill(new Path2D('M17 192 L22 100 Q24 75 51 68 L51 57 Q34 45 42 25 Q47 8 69 11 Q86 12 87 32 L93 40 L88 42 L87 53 Q86 58 77 58 L77 67 Q100 80 104 103 L111 192 Z'))
   if(k){
    c.beginPath();c.arc(38,34,13,0,tau);c.fill()
    c.fill(new Path2D('M17 192 Q23 135 36 123 L87 123 Q107 144 112 192 Z'))
   }else c.fill(new Path2D('M29 27 L48 24 L47 5 L84 4 L86 24 L107 27 L107 30 L29 30 Z'))
   c.restore()
  }
 }))
}
function windowShader(sh,kind){
 sh.uniforms.time=U.time
 sh.uniforms.era=U.era
 sh.uniforms.kind={value:kind}
 sh.uniforms.profileMap={value:profiles()}
 const vary='varying float room; varying vec3 localEye;\n'
 sh.vertexShader=vary+sh.vertexShader.replace('#include <project_vertex>',`
  #include <project_vertex>
  room=floor((vMapUv.x+.5)*.5);
  vMapUv.x-=2.*room;
  vec3 normalW=normalize(mat3(modelMatrix)*normal);
  vec3 eyeW=cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz;
  localEye=vec3(dot(eyeW,vec3(normalW.z,0.,-normalW.x)),eyeW.y,dot(eyeW,normalW));
 `)
 sh.fragmentShader=vary+`
  uniform float time,era,kind;
  uniform sampler2D profileMap;
 `+sh.fragmentShader.replace('#include <map_fragment>',`
  vec2 q=vMapUv;
  vec2 aa=max(fwidth(q),vec2(.0001));
  vec3 viewDir=normalize(localEye);
  float facing=clamp(viewDir.z,0.,1.);
  vec2 ray=viewDir.xy/(.62+facing);
  float id=fract(room*.618034+.11);
  bool shop=kind>2.5;
  bool lit=kind>.5;
  bool electric=era==5.;
  // The shelf, occupant, drapery and glazing have different setbacks.
  vec2 rear=(q-.5)*.84+.5-ray*vec2(.097,.079);
  if(id>.5)rear.x=1.-rear.x;
  vec3 color=texture2D(map,rear).rgb;
  float closeView=1.-smoothstep(.045,.19,max(aa.x,aa.y));
  if(lit){
   float flicker=.038*sin(2.4*time+room)+.026*sin(6.3*time+17.*id)+.01*sin(9.9*time+room);
   float flame=1.+(electric?.09:1.)*flicker;
   color*=vec3(1.12,.86+.19*id,.63+.37*id)*(.99+.75*id)*flame;
   if(!shop){
    float phase=fract(time/(18.+17.*id)+fract(room*.379));
    float across=phase*8.6-.35;
    float walk=id<.5?1.-q.x+.05*ray.x:q.x-.05*ray.x;
    vec2 person=vec2((walk-across)*1.74+.5,(q.y-.045*ray.y)*1.14);
    person.y+=.013*sin(41.*across);
    float cover=texture2D(profileMap,vec2((clamp(person.x,0.,1.)+mod(floor(room+.5),2.))*.5,person.y)).a;
    color*=1.-cover*.78*closeView;
    if(kind>1.5){
     vec2 fabric=q-ray*.023;
     float side=min(fabric.x,1.-fabric.x);
     float width=.085+.46*pow(abs(fabric.y-.37),1.5)+.019*(1.-q.y)*sin(1.58*time+room+3.*q.y);
     float fold=side/max(.02,width);
     float cloth=1.-smoothstep(width-aa.x*.6,width+aa.x*.6,side);
     vec3 velvet=vec3(.31,.058,.035)*(.86+.33*cos(16.*fold)*closeView);
     color*=mix(vec3(1.),velvet,cloth);
    }
   }
  }
  // Reflection breaks at each piece of old glass. Keep the outside light
  // cool after nightfall, and the books legible through it at grazing angles.
  vec3 skylight=era==3.||electric?vec3(.14,.27,.55):era==0.||era==4.?vec3(.62,.36,.24):vec3(.69,.84,.97);
  float facet=sin(dot(floor(q*vec2(shop?3.:2.,3.)),vec2(12.7,7.1))+room);
  float strip=q.x-.61*q.y+.68*ray.x+.36*ray.y+.081*facet+.45*id;
  float reflection=1.-smoothstep(.071,.176+aa.x,abs(strip-.49));
  float fresnel=pow(1.-facing,4.);
  color=mix(color,skylight*(.17+.25*q.y+.24*reflection),.037+.42*fresnel);
  color+=skylight*reflection*(lit?.058:.103)*closeView;
  vec2 edge=min(q,1.-q);
  float inner=smoothstep(.022-aa.x*.5,.022+aa.x*.5,edge.x)*smoothstep(.021-aa.y*.5,.021+aa.y*.5,edge.y);
  float rail=abs(q.y-.68);
  if(!shop)rail=min(rail,abs(q.y-.347));
  float clearPane=smoothstep(.010-aa.y*.5,.010+aa.y*.5,rail);
  float transmission=mix(.92,inner,.45+.55*closeView)*mix(1.,clearPane,.24+.76*closeView);
  diffuseColor.rgb=mix(lit?vec3(.095,.036,.012):vec3(.14,.116,.085),color,transmission);
 `)
}
function interior(kind){
 return get('window'+kind,()=>{
  const light=kind>0,boutique=kind>2
  const m=flat(0xffffff)
  m.onBeforeCompile=sh=>windowShader(sh,kind)
  m.map=canvas(256,256,(c,w,h)=>{
   const n=noiseGenerator()
   const gradient=c.createLinearGradient(0,0,65,260)
   gradient.addColorStop(0,light?'#883718':'#6b7375')
   gradient.addColorStop(.52,light?'#ffc678':'#30333a')
   gradient.addColorStop(1,light?'#d26a35':'#151721')
   c.fillStyle=gradient;c.fillRect(0,0,w,h)
   if(boutique){
    for(const y of [112,172,239]){
     c.fillStyle='#401d15';c.fillRect(0,y,w,9)
     for(let x=0;x<256;){
      const width=5+11*n(),height=27+n()*24
      c.fillStyle=['#ffeeaf','#88452a','#653832','#9e5b2f','#c28753','#525346'][Math.floor(n()*6)]
      c.fillRect(x,y-height,width,height)
      c.fillStyle='#ffcd7388';c.fillRect(x,y-height+6,width,3)
      x+=width+1
     }
    }
    c.fillStyle='#452622';c.fillRect(125,0,5,52)
    c.fillStyle='#fffccc';c.beginPath();c.arc(127,61,16,0,tau);c.fill()
   }
   const halo=c.createRadialGradient(130,80,8,130,76,153)
   halo.addColorStop(0,light?'#ffffcdc4':'#b8e3ed20')
   halo.addColorStop(.53,light?'#ffbf540d':'#596c770d')
   halo.addColorStop(1,'#240e0a67')
   c.fillStyle=halo;c.fillRect(0,0,w,h)
  })
  return m
 })
}
export function paneGlass(g,x,y,z,w,h,chance){
 const k=rand()<chance?pick([1,2]):0
 glazing(g,k,x,y,z,w,h)
 if(k>0)sheet(g,pool,x,y,z+.019,w*1.97,h*1.42)
 B(g,k?brown:0x98836f,x,y,z+.007,.016,h,.018)
 if(h>.95){
  B(g,brown,x,y,z+.009,w,.024,.022)
  for(const s of sides)B(g,brown,x+s*w*.25,y,z+.007,.011,h,.015)
 }
}
export function shopWindow(g,x,y,z,w){
 B(g,brown,x,y,z,w,.68,.156)
 B(g,dark,x,y+.047,z+.076,w-.046,.512,.045)
 glazing(g,3,x,y+.047,z+.103,w-.079,.48)
 for(const s of sides)B(g,brown,x+s*w*.14,y+.047,z+.12,.023,.48,.035)
 B(g,brown,x,y+.14,z+.115,w-.037,.027,.043)
 B(g,sand,x,y-.219,z+.115,w+.06,.038,.167)
 B(g,gilt,x,y-.276,z+.08,w-.11,.013,.023)
 sheet(g,pool,x,.021,z+.14,w*1.84,1.48,0,-pi/2)
 sheet(g,pool,x,y+.02,z+.151,w*1.57,1.05)
}
// Period shop emblems, rendered directly on enamelled or neon signboards.
function emblemMaterial(i){
 return get('shop'+i,()=>{
  const neon=i>2
  const map=canvas(256,256,(c,w,h)=>{
   c.fillStyle=['#4f2922','#273e43','#6e2f26','#1f1738','#162b41','#1d1e34'][i];c.fillRect(0,0,w,h)
   c.lineCap='round';c.lineJoin='round';c.lineWidth=7
   c.strokeStyle=neon?['#ff79cf','#89ecff','#ffbb54'][i-3]:'#ffdb88'
   if(neon){c.shadowColor=c.strokeStyle;c.shadowBlur=14}
   c.strokeRect(10,10,236,236)
   c.translate(128,128);c.lineWidth=9
   function trace(d){c.stroke(new Path2D(d))}
   function circle(x,y,r){c.beginPath();c.arc(x,y,r,0,tau);c.stroke()}
   if(i===0){
    for(const dir of sides){
     c.save();c.scale(dir,1);trace('M0 -44 Q40 -72 82 -54 L82 58 Q42 43 0 69 Z M8 84 Q40 60 94 73 L94 -30');c.restore()
    }
   }else if(i===1){
    trace('M-72 74 Q-48 42 41 -42 M-43 32 Q-15 -83 78 -76 Q69 -28 40 -20 L17 -17 L29 -10 Q9 22 -43 32')
   }else if(i===2){
    circle(0,0,46)
    for(let k=0;k<16;k++){c.rotate(pi/8);trace('M0 62 L0 85')}
   }else if(i===3){
    trace('M-91 0 Q-3 -102 91 0 Q-3 102 -91 0 Z');circle(0,0,29)
   }else if(i===4){
    trace('M-37 49 L-37 -49 L66 -79 L66 18 M-35 -24 L65 -54');circle(-58,52,21);circle(45,20,21)
   }else{
    circle(0,0,77);circle(0,0,7)
    for(let k=0;k<5;k++){c.rotate(tau/5);circle(0,42,17)}
   }
  })
  const m=flat(0xffffff,{map})
  if(neon)m.onBeforeCompile=sh=>{
   // Raise only the tube to HDR. The painted backing remains matte.
   sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`
    float tube=smoothstep(.11,.89,max(max(outgoingLight.r,outgoingLight.g),outgoingLight.b));
    outgoingLight+=tube*(outgoingLight*1.24+vec3(.12));
    #include <opaque_fragment>`)
  }
  return m
 })
}
export function sign(g,x,y,z,size,modern=false){
 B(g,dark,x,y,z,size*1.1,size*1.1,.094)
 sheet(g,emblemMaterial(pick(modern?[3,4,5]:[0,1,2])),x,y,z+.049,size,size)
}
function triangle(g,w,h,z,c){
 const shape=new T.Shape()
 shape.moveTo(-w/2,0);shape.lineTo(w/2,0);shape.lineTo(0,h);shape.closePath()
 mesh(g,new T.ShapeGeometry(shape),c,0,0,z)
}
export function tympanum(g,w,h,c){
 triangle(g,w,h,.015,c)
 const a=Math.atan2(h,w/2),l=Math.hypot(h,w/2)
 for(const dir of sides){
  B(g,sand,dir*w/4,h/2-.08,.03,l,.089,.091).rotation.z=-dir*a
  B(g,alabaster,dir*w/4,h/2,.066,l+.132,.093,.192).rotation.z=-dir*a
 }
 B(g,alabaster,0,.019,.044,w+.166,.121,.179)
 for(let i=-8;i<9;i++)B(g,alabaster,w*i/18,-.087,.036,.096,.088,.144)
 for(const dir of sides){
  for(let i=0;i<10;i++){
   const a=i*.145
   B(g,alabaster,dir*(.37+.99*Math.sin(a)),.171+.24*(1-Math.cos(a)),.053,.166-.007*i,.077,.065).rotation.z=dir*(.68+.18*i)
  }
 }
 C(g,alabaster,0,.416,.068,.226,.12,.226,20).rotation.x=pi/2
 C(g,gilt,0,.416,.133,.162,.028,.162,20).rotation.x=pi/2
}
function attic(g,x,z,y,c,wood){
 const f=G(g,x,y,z)
 B(f,wood?brown:sand,0,.214,-.24,.386,.429,.516)
 B(f,wood?dark:alabaster,0,.177,.014,.303,.36,.061)
 paneGlass(f,0,.193,.047,.222,.245,.33)
 triangle(G(f,0,.423,0),.393,.138,.026,wood?brown:alabaster)
 for(const s of sides)B(f,c,s*.098,.487,-.255,.289,.059,.686).rotation.z=-s*.592
 B(f,wood?brown:alabaster,0,.036,.048,.394,.04,.092)
}
function volute(g,w,h,c){
 const shape=new T.Shape()
 shape.moveTo(-.5,0)
 shape.lineTo(-.5,.23);shape.bezierCurveTo(-.56,.51,-.345,.55,-.378,.344)
 shape.bezierCurveTo(-.233,.39,-.243,.595,-.237,.692)
 shape.lineTo(-.2,.692);shape.bezierCurveTo(-.2,1.19,.2,1.19,.2,.692)
 shape.lineTo(.237,.692);shape.bezierCurveTo(.243,.595,.233,.39,.378,.344)
 shape.bezierCurveTo(.345,.55,.56,.51,.5,.23)
 shape.lineTo(.5,0);shape.closePath()
 const geo=get('volute',()=>new T.ExtrudeGeometry(shape,{bevelEnabled:false,curveSegments:6,depth:1}))
 const cap=mesh(g,geo,alabaster,0,-.011,-.073)
 cap.scale.set(w,h,.137)
 mesh(g,geo,c,0,-.02,.061).scale.set(w*.916,h*.935,.028)
 for(const s of sides){
  B(g,sand,s*w*.389,h*.212,.097,w*.244,.059,.093)
  B(g,alabaster,s*w*.18,h*.646,.092,w*.126,.068,.093)
  C(g,gilt,s*w*.43,h*.363,.105,.049,.024,.049,10).rotation.x=pi/2
 }
 B(g,alabaster,0,0,.091,w+.067,.094,.105)
 C(g,gilt,0,h*1.058,0,.058,.312,.004,8)
 C(g,alabaster,0,h*.732,.101,.126,.048,.126,16).rotation.x=pi/2
 C(g,gilt,0,h*.732,.13,.081,.024,.081,16).rotation.x=pi/2
}
export function pitched(g,w,d,y,h,paint,c,style){
 const timber=style==='timber',baroque=style==='volute'
 const l=Math.hypot(h,w/2),a=Math.atan2(h,w/2)
 for(const s of sides){
  const face=G(g,0,y,s*d/2,s===1?0:pi)
  triangle(face,w,h,.006,paint)
  B(g,c,s*w/4,y+h*.5,0,l+.217,.082,d+(baroque?.128:.208)).rotation.z=-s*a
  B(g,0x433633,s*(w*.5+.058),y-.064,0,.061,.073,d+.207)
  if(baroque)volute(G(face,0,0,.13),w,h+.118,paint)
  else{
   for(const k of sides){
    B(face,timber?brown:alabaster,k*w/4,h/2,.074,l+.183,.081,.096).rotation.z=-k*a
    if(timber){
     B(face,brown,k*w*.115,h*.31,.025,.063,h*.62,.05)
     B(face,brown,k*w*.232,h*.233,.025,.055,h*.434,.05).rotation.z=-k*.993
    }
   }
   B(face,timber?brown:sand,0,.026,.045,w+.08,.089,.076)
  }
  const recess=G(face,0,h*.328,baroque?.141:0)
  B(recess,timber?brown:alabaster,0,0,.107,.364,.484,.051)
  paneGlass(recess,0,0,.138,.249,.361,timber?.78:.24)
  B(recess,timber?brown:sand,0,-.213,.142,.413,.053,.075)
  const flank=G(g,0,y,0,s*pi/2)
  if(rand()<.78)for(const j of sides)attic(flank,j*d*.217,w*.349,h*.34,c,timber)
  else attic(flank,0,w*.344,h*.33,c,timber)
 }
 B(g,c,0,y+h+.019,0,.125,.122,d+.265)
}
export function hipped(g,w,d,y,h,c,metal=false){
 // A slightly bellied two-pitch mansard, with proper flashing on each hip.
 const a=(w+.166)*.5,b=(d+.166)*.5
 for(let j=0;j<4;j++){
  const f=G(g,0,y,0,j*pi/2),len=j%2?b:a,r=j%2?a:b
  const vert=(k,u)=>[k*len*[1,.71,.42][u],h*[0,.741,1][u],r*[1,.71,.42][u]]
  for(let k=0;k<2;k++){
   quad(f,c,vert(-1,k),vert(1,k),vert(1,k+1),vert(-1,k+1))
   const v=vert(1,k),p=vert(1,k+1)
   const beam=B(f,metal?0x56887d:c,(v[0]+p[0])/2,(v[1]+p[1])/2,(v[2]+p[2])/2,.043,Math.hypot(...v.map((n,i)=>p[i]-n)),.043)
   beam.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(...p).sub(new T.Vector3(...v)).normalize())
  }
  if(metal)continue
  if(j%2===0)for(const k of sides)attic(f,k*len*.395,r*.958,h*.112,c,false)
  else if(rand()<.62)attic(f,0,r*.958,h*.112,c,false)
 }
 B(g,c,0,y+h,0,a*.85,.06,b*.85)
}
