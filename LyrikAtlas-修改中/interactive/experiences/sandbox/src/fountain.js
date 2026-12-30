// Composite fountain in cast bronze. All heights are relative to the monument,
// including the .50 high stone steps supplied by the town square.
import {T,U,group,mesh,live,ring,orb,box,pi,tau,sin,cos} from './core.js'

const bronze=new T.MeshPhongMaterial({color:0x42534b,specular:0xbaa078,shininess:68})
bronze.onBeforeCompile=sh=>{
  sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 n=inverseTransformDirection(normal,viewMatrix);
    vec3 viewRay=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
    vec3 reflected=reflect(-viewRay,n);
    float edge=pow(1.-clamp(dot(n,viewRay),0.,1.),3.);
    float strip=pow(1.-abs(reflected.y-.17)*.78,22.);
    float sky=smoothstep(.03,.37,reflected.y);
    float shine=pow(max(dot(reflected,normalize(vec3(.49,.53,-.57))),0.),22.);
    outgoingLight*=vec3(.64,.69,.66);
    outgoingLight+=vec3(.11,.164,.18)*(.59*sky+.44*edge);
    outgoingLight+=vec3(.42,.282,.126)*(.67*strip+shine);
    #include <opaque_fragment>`)
}
const brass=0xd9a052,stone=0xe3be93
// Each receiving bowl defines the splash radius and count for its feeder above.
const bowls=[
  {y:.687,r:1.514,impact:1.302,count:26,offset:.031},
  {y:2.005,r:1.061,impact:.882,count:18,offset:.093},
  {y:3.052,r:.702,impact:.539,count:13,offset:.173},
  {y:3.897,r:.403,impact:.264,count:7,offset:.254},
  {y:4.295,r:.043}
]
function lathe(g,points,material=bronze,n=56){
  const section=points.map(([r,y])=>new T.Vector2(r,y))
  mesh(g,new T.LatheGeometry(section,n),material)
}
function bead(g,y,r,t,c=bronze,n=48){
  ring(g,c,0,y,0,r,t,pi/2,0,tau,n)
}
function ironwork(g){
  // Rounded limestone coping and capstones around the reflecting pool.
  lathe(g,[[1.601,.478],[1.64,.516],[1.647,.625],[1.68,.658],[1.687,.714],
    [1.647,.777],[1.536,.777],[1.507,.736],[1.507,.491]],stone,96)
  bead(g,.551,1.642,.016,0xaf8968,80)
  for(let j=0;j<32;j++){
    const f=group(g,0,0,0,tau*j/32)
    box(f,0xa67f61,0,.777,1.596,.012,.005,.112)
  }
  lathe(g,[[.57,.509],[.556,.721],[.547,.773],[.48,.803],[.48,.854],[.438,.864],
    [.411,.955],[.355,1.047],[.326,1.179],[.273,1.243],[.222,1.336],[.218,1.532],
    [.247,1.578],[.296,1.609],[.282,1.685],[.177,1.807],[.174,2.13],
    [.218,2.151],[.186,2.238],[.124,2.333],[.118,2.527],[.148,2.651],
    [.214,2.687],[.207,2.753],[.147,2.804],[.133,3.128],[.161,3.164],
    [.144,3.204],[.094,3.298],[.087,3.531],[.128,3.628],[.098,3.784],
    [.085,3.966],[.112,4.016],[.104,4.06],[.068,4.128],[.074,4.232],
    [.092,4.249],[.089,4.291],[.037,4.302],[.036,4.207]])
  for(const [y,r] of [[.767,.553],[.881,.449],[1.204,.308],[1.579,.259],
    [2.108,.178],[2.265,.165],[2.647,.161],[3.186,.162],[4.045,.11],[4.272,.092]])
    bead(g,y,r,.016,y===.881||y===2.265||y===4.272?brass:bronze,36)
  for(let j=0;j<16;j++){
    const g1=group(g,0,0,0,j*tau/16)
    orb(g1,bronze,0,1.047,.379,.048,.182,.066,7).rotation.x=-.417
    orb(g1,bronze,0,1.404,.224,.029,.165,.026,6)
    if(j%2)orb(g1,brass,0,.933,.436,.025,.035,.021,6)
  }
  for(let i=1;i<4;i++){
    const {r,y}=bowls[i],s=.29+.71*r
    const path=[[.17,-.366],[.29,-.327],[.46,-.307],[.645,-.273],[.827,-.197],
      [.938,-.135],[.968,-.094],[1,-.078],[1.009,-.032],[.984,-.014],
      [.942,-.033],[.899,-.095],[.776,-.156],[.58,-.209],[.342,-.235],[.1,-.239]]
    lathe(g,path.map(([x,h])=>[r*x,y+s*h]))
    bead(g,y-.055*s,r*1.006,.022*s)
    bead(g,y-.12*s,r*.939,.013*s,brass)
    bead(g,y-.311*s,r*.458,.025*s)
    const n=bowls[i-1].count
    for(let j=0;j<n;j++){
      const a=j*tau/n+bowls[i-1].offset
      const f=group(g,0,0,0,pi/2-a)
      orb(f,bronze,0,y-.237*s,r*.654,r*.054,s*.049,r*.298,7).rotation.x=-.303*s/r
      orb(f,bronze,0,y-.066*s,r*.988,r*.056,s*.051,.052*s,7)
    }
  }
}
const common=`
uniform float time;
float hash(vec2 p){
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
    mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);
}`
const uniforms={time:U.time}
const surface=new T.ShaderMaterial({
  uniforms,
  vertexShader:`
    attribute vec4 basin;
    varying vec4 pool;
    varying vec3 localP,worldP;
    varying vec2 axis;
    void main(){
      pool=basin; localP=position;
      worldP=(modelMatrix*vec4(position,1.)).xyz;
      axis=modelMatrix[0].xz;
      gl_Position=projectionMatrix*viewMatrix*vec4(worldP,1.);
    }`,
  fragmentShader:common+`
    varying vec4 pool;
    varying vec3 localP,worldP;
    varying vec2 axis;
    void main(){
      vec2 p=localP.xz;
      float d=length(p);
      float sector=6.2831853/pool.z;
      float angle=atan(p.y,p.x)-pool.w;
      float theta=sector*floor(angle/sector+.5)+pool.w;
      vec2 impact=vec2(cos(theta),sin(theta))*pool.y;
      vec2 delta=p-impact;
      float radius=length(delta);
      float stamp=hash(ceil(impact*370.));
      float foam=noise(p*44.+vec2(.94,-.25)*time*3.2);
      float wave=noise(p*14.-vec2(.47,.61)*time);
      float crest=sin(78.*radius-time*11.+stamp*.64+.72*wave);
      float falloff=exp(-10.*radius);
      vec2 norm=vec2(sin(37.*p.x+13.*p.y+time*3.9),cos(21.*p.y-time*3.+p.x*28.))*.044;
      norm+=vec2(wave-.5,foam-.5)*.137;
      norm+=.43*falloff*crest*delta/max(radius,.002);
      norm+=.06*sin(46.*(d-pool.y)-time*7.)*p/max(d,.001);
      vec2 worldN=mat2(axis,vec2(-axis.y,axis.x))*norm;
      vec3 n=normalize(vec3(worldN.x,1.,worldN.y));
      vec3 eye=normalize(cameraPosition-worldP);
      vec3 refl=reflect(-eye,n);
      float fresnel=pow(1.-max(0.,dot(eye,n)),3.);
      float sky=smoothstep(.28,.83,refl.y);
      float glare=pow(max(0.,dot(refl,normalize(vec3(.46,.43,-.75)))),42.);
      float light=pow(max(0.,dot(refl,normalize(vec3(-.48,.43,-.73)))),58.);
      float shade=.51+.49*smoothstep(.15,.61,d/pool.x);
      vec3 color=mix(vec3(.011,.052,.056),vec3(.083,.139,.146),.36*sky+fresnel*.48);
      color*=shade*(.91+.18*wave+.084*crest);
      color+=vec3(.56,.33,.154)*(.11*sky+glare*1.29);
      color+=vec3(.84,.86,.94)*(.49*light+.08*falloff*crest*crest);
      color+=vec3(.22,.27,.286)*smoothstep(.36,.84,foam)*exp(-25.*radius);
      color+=vec3(.23,.29,.35)*(.11+.44*foam)*(1.-smoothstep(.0,.026,abs(d-pool.y)));
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`
})
// A streamline is parameterised by the particle's age, not its height. Its
// transverse section narrows with increasing speed and breaks into rivulets.
const streams=new T.ShaderMaterial({
  uniforms,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
  vertexShader:`
    uniform float time;
    attribute vec4 trajectory;
    attribute vec4 flow;
    varying vec4 tint;
    void main(){
      float a=position.x, u=position.y, edge=position.z;
      float seed=flow.z;
      float age=u*flow.x;
      float phase=time-age;
      float wind=sin(phase*11.27+seed)*.006+sin(phase*22.4+seed*.63)*.004;
      float pulse=.68*sin(phase*20.+seed)+.32*cos(phase*38.+seed);
      float y=trajectory.y+age*(flow.y-1.635*age);
      float radius=mix(trajectory.x,trajectory.z,u)+u*wind;
      float heading=a+wind*u*.49;
      vec3 p=vec3(radius*cos(heading),y,radius*sin(heading));
      vec4 view=modelViewMatrix*vec4(p,1.);
      float speed=abs(flow.y-3.27*age);
      float width=flow.w*(1.+.17*pulse)/sqrt(1.+.72*speed);
      float screenWidth=clamp(-view.z*.000172,.002,.0135);
      vec3 tangent=mat3(modelViewMatrix)*vec3((trajectory.z-trajectory.x)*cos(heading),
              flow.x*(flow.y-3.27*age),(trajectory.z-trajectory.x)*sin(heading));
      vec2 lateral=vec2(-tangent.y,tangent.x);
      lateral/=max(length(lateral),.0001);
      view.xy+=lateral*edge*max(width,screenWidth);
      tint=vec4(edge,phase,seed,min(1.,width/screenWidth));
      gl_Position=projectionMatrix*view;
    }`,
  fragmentShader:`
    varying vec4 tint;
    void main(){
      float v=tint.y,seed=tint.z,x=tint.x;
      float thin=sin(v*31.+seed)+.58*cos(v*46.+seed*2.);
      float shine=pow(.5+.5*sin(v*68.+seed*.43+1.55*x),5.);
      float visibility=(1.-smoothstep(.66,1.,abs(x)))*(.53+.198*thin);
      vec3 col=mix(vec3(.37,.53,.59),vec3(.94,.74,.44),.51+.46*sin(seed+v*6.));
      col+=vec3(.62,.66,.71)*(shine+.34*abs(x));
      gl_FragColor=vec4(col,visibility*sqrt(tint.w));
      #include <colorspace_fragment>
    }`
})
// Ballistic droplets above each point of impact and a few that have split off
// from their parent stream. The drop's projected velocity stretches its glint.
const spray=new T.ShaderMaterial({
  uniforms,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
  vertexShader:`
    uniform float time;
    attribute vec4 launch;
    attribute vec4 life;
    varying vec2 corner;
    varying vec2 sparkle;
    void main(){
      float u=fract(time/life.x+life.y),age=u*life.x;
      vec3 p=position+launch.xyz*age-vec3(0.,1.635*age*age,0.);
      vec4 eye=modelViewMatrix*vec4(p,1.);
      vec2 drift=(mat3(modelViewMatrix)*(launch.xyz-vec3(0.,3.27*age,0.))).xy;
      float speed=length(drift);
      vec2 dir=drift/max(.001,speed),side=vec2(-dir.y,dir.x);
      float scale=launch.w*(.7+.3*sin(3.14159*u));
      float size=max(scale,-eye.z*.000256);
      eye.xy+=size*(dir*life.z*(1.+.65*speed)+side*life.w);
      corner=life.zw;
      sparkle=vec2(.65+.35*sin(age*33.+life.y*13.),sin(u*3.14159)*scale/size);
      gl_Position=projectionMatrix*eye;
    }`,
  fragmentShader:`
    varying vec2 corner,sparkle;
    void main(){
      float weight=1.-smoothstep(.3,1.,dot(corner,corner));
      vec3 col=mix(vec3(.41,.64,.72),vec3(1.26,1.09,.86),sparkle.x);
      gl_FragColor=vec4(col,.79*weight*sqrt(max(sparkle.y,0.)));
      #include <colorspace_fragment>
    }`
})
function streamGeometry(g,material,data,indices,order){
  const geo=new T.BufferGeometry()
  for(const [name,values] of Object.entries(data))
    geo.setAttribute(name,new T.Float32BufferAttribute(values,name==='position'?3:4))
  geo.setIndex(indices)
  geo.userData.merged=true
  // Keep custom vertex data out of the static masonry batch.
  const m=live(mesh(g,geo,material))
  m.frustumCulled=false
  m.renderOrder=order
}
function water(g){
  const pool={position:[],basin:[]},poolIndices=[]
  const jets={position:[],trajectory:[],flow:[]},jetIndices=[]
  const drops={position:[],launch:[],life:[]},dropIndices=[]
  let state=51248
  const random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)
  function particle(x,y,z,dx,dy,dz,width,lifetime){
    const phase=random(),n=drops.position.length/3
    for(const u of [-1,1])for(const v of [-1,1]){
      drops.position.push(x,y,z)
      drops.launch.push(dx,dy,dz,width)
      drops.life.push(lifetime,phase,u,v)
    }
    dropIndices.push(n,n+1,n+2,n+2,n+1,n+3)
  }
  for(let i=0;i<4;i++){
    const {y,r,impact,count,offset}=bowls[i],upper=bowls[i+1]
    const n=pool.position.length/3
    for(let k=0;k<=72;k++){
      const a=k*tau/72
      for(const d of [i===0?.508:i===1?.16:i===2?.118:.079,r]){
        pool.position.push(d*cos(a),y,d*sin(a))
        pool.basin.push(r,impact,count,offset)
      }
      const j=n+2*k
      if(k<72)poolIndices.push(j,j+2,j+1,j+2,j+3,j+1)
    }
    for(let j=0;j<count;j++){
      const a=j*tau/count+offset
      const top=i===3
      const startRadius=upper.r-.016
      const v=top?.642+.223*random():.029+.05*random()
      const startY=upper.y+.003
      const target=impact+.032*(random()-.5)
      const duration=(v+Math.sqrt(v*v+6.54*(startY-y)))/3.27
      const speed=(target-startRadius)/duration
      // Some lips spill a wide sheet, others produce one thin thread.
      const n=top?1:random()<.41?2:1
      for(let k=0;k<n;k++){
        const direction=a+k*.026
        const width=(top?.0083:i===0?.014:.011)*(.62+.67*random())*(k?.57:1)
        const seed=random()*114
        for(let b=0;b<=22;b++){
          const m=jets.position.length/3
          for(const edge of [-1,1]){
            jets.position.push(direction,b/22,edge)
            jets.trajectory.push(startRadius,startY,target,y)
            jets.flow.push(duration,v,seed,width)
          }
          if(b<22)jetIndices.push(m,m+1,m+2,m+2,m+1,m+3)
        }
      }
      for(let k=0;k<(top?4:7);k++){
        const heading=random()*tau,dy=.173+random()*(top?.225:.51)
        const horizontal=.057+random()*(top?.091:.202)
        particle(target*cos(a),y+.004,target*sin(a),cos(heading)*horizontal,dy,sin(heading)*horizontal,
          .006+.014*random(),2*dy/3.27)
      }
      for(let k=0;k<3;k++){
        const u=a+.026*(random()-.5),dx=speed*(.871+random()*.257)
        particle(startRadius*cos(u),startY,startRadius*sin(u),dx*cos(u),v,dx*sin(u),.006+.005*random(),duration)
      }
    }
  }
  streamGeometry(g,surface,pool,poolIndices,0)
  streamGeometry(g,streams,jets,jetIndices,4)
  streamGeometry(g,spray,drops,dropIndices,5)
}
export function fountain(g){
  ironwork(g)
  water(g)
}
