// A distant town and forest painted into a depth mask. Red is atmospheric
// density, green marks windows. Only rebuild the mask when a period changes.
import {T, U, canvas} from './core.js'
function random(seed){
 return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
}
function horizon(era){
 const rnd=random(378+era),sin=Math.sin
 const mask=canvas(2048,1024,(c,w,h)=>{
  c.fillStyle='black'
  c.fillRect(0,0,w,h)
  const poly=(...p)=>{
   c.beginPath()
   for(let k=0;k<p.length;k+=2)c.lineTo(p[k],p[k+1])
   c.closePath();c.fill()
  }
  function spire(x,y,b,H){
   c.fillRect(x-b*.5,y-H*.62,b,H*.75)
   for(const f of [.61,.53,.38])c.fillRect(x-.59*b,y-H*f,b*1.18,4)
   if(era===0||era===1){
    c.beginPath()
    c.ellipse(x,y-H*.68,b*.65,H*.11,0,0,Math.PI*2)
    c.fill()
    c.fillRect(x-.2*b,y-H*.85,.4*b,H*.15)
    poly(x-b*.38,y-.8*H,x,y-H,x+b*.38,y-.8*H)
   }else if(era!==4){
    poly(x-b*.64,y-H*.62,x,y-H,x+b*.64,y-H*.62)
   }else{
    c.fillRect(x-b*.33,y-H,b*.66,H*.5)
    c.fillRect(x-b*.4,y-H,b*.8,5)
   }
   if(era<4){
    c.fillRect(x-1,y-H-16,2,28);c.fillRect(x-6,y-H-9,12,2)
   }
  }
  for(let k=0;k<5;k++){
   const ink='rgb('+[42,77,116,168,214][k]+',0,0)'
   c.fillStyle=ink
   let bump=0
   for(let x=0;x<w;x+=2){
    bump=.94*bump+(rnd()-.5)*6
    const hill=sin(.008*x-k*2.2)+.54*sin(.018*x+k*4)+.23*sin(.04*x+k)
    const y=405+k*63+hill*(era===3?57:31)+bump
    c.fillRect(x,y,2,h)
    if(k===2&&x%16===0){
     const size=23+rnd()*42,b=14+rnd()*31
     c.fillRect(x-b/2,y-size,b,size+14)
     poly(x-b*.6,y-size,x,y-size*1.42,x+b*.6,y-size)
     if(rnd()<.18)c.fillRect(x+.24*b,y-size-23,4,25)
     if((x+era*48)%208===0)spire(x,y,13+rnd()*22,83+rnd()*127)
     if(era===5&&rnd()>.74){
      const block=60+105*rnd()
      c.fillRect(x,y-block,24,block)
      c.fillRect(x+4,y-block-10,16,10)
      for(let m=0;m<12;m++){
       c.fillStyle=rnd()<.68?ink:'rgb(116,146,0)'
       c.fillRect(x+4,y-block+5+7*m,10,2)
      }
      c.fillStyle=ink
     }
     for(let j=0;j<4;j++){
      c.fillStyle=rnd()>.46?'rgb(116,210,0)':ink
      c.fillRect(x+4*(j%2),y-size+6+10*Math.floor(j/2),2.7,5)
     }
     c.fillStyle=ink
    }else if(k>=3){
     const z=rnd()*rnd()*(k===3?55:107)
     if(era===3||era===2||rnd()<.33)poly(x-.16*z,y+5,x,y-z,x+.16*z,y+5)
     else{c.beginPath();c.arc(x,y,.32*z,0,6.29);c.fill()}
    }
   }
  }
 })
 mask.colorSpace=T.NoColorSpace
 mask.anisotropy=1
 return mask
}
const rng=random(3999)
const noise=new T.DataTexture(Uint8Array.from({length:256*256},()=>rng()*256),256,256,T.RedFormat)
noise.wrapS=noise.wrapT=T.RepeatWrapping
noise.magFilter=noise.minFilter=T.LinearFilter
noise.needsUpdate=true

// Display-referred colours, from the zenith down to the shadowed foreground.
const skies=[
 ['100912','691b29','a96834','310d16','efa859'],
 ['92b6d5','d2e0eb','fff1dd','879aa9','fffbee'],
 ['edc098','ffd394','ffe7b4','b58262','fff2bc'],
 ['060f29','294570','91b1de','080e20','bde8ff'],
 ['75646b','b78464','ffc582','493539','ffe5a5'],
 ['091423','213959','47314c','0d1728','39a6ab']
]
export function atmosphere(){
 let lastSkyTime=-Infinity
 const scene=new T.Scene()
 const buffer=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
 const u={noiseTex:{value:noise},ridge:{value:null},time:U.time,
   palette:{value:[]},era:{value:0},aspect:{value:1},pan:{value:0}}
 const material=new T.ShaderMaterial({
  uniforms:u,depthWrite:false,depthTest:false,
  vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`
 varying vec2 q;
 uniform sampler2D noiseTex,ridge;
 uniform vec3 palette[5];
 uniform float time,era,aspect,pan;
 float n(vec2 p){return texture2D(noiseTex,p/256.).r;}
 float clouds(vec2 p){
   float f=0.,w=.51;
   for(int i=0;i<6;i++){
     f+=w*n(p);
     p=mat2(1.68,1.23,-1.23,1.68)*p+5.21;
     w*=.51;
   }
   return f;
 }
 void main(){
   bool moon=era==3.;
   bool day=era==1.||era==2.;
   vec2 uv=vec2(q.x,1.-q.y);
   float x=uv.x,y=uv.y;
   float portrait=1.-smoothstep(.65,1.22,aspect);
   vec2 p=vec2((x-.5)*aspect,y);
   vec2 light=vec2(mix(moon?.205:.298,.197,portrait)*aspect,mix(moon?.13:.278,.324,portrait));
   vec2 rel=p-light;
   float t=time*.016;
   vec2 a=p*vec2(4.,6.4)+vec2(41.+era*7.-t,12.);
   float warp=clouds(a*.71+vec2(0.,t*.56));
   float f=clouds(a+vec2(.5,1.4)*warp);
   float cirrus=clouds(a*vec2(.72,2.)+vec2(t*.7,4.)+warp*.8);
   float veil=smoothstep(.25,.81,f*.82+cirrus*.43-.15);
   float dist=length(rel);
   float glow=exp(-3.75*dist);
   float band=exp(-5.*abs(y-.43));
   vec3 sky=mix(palette[0],palette[1],smoothstep(-.09,.52,y+.29*(warp-.55)));
   sky=mix(sky,palette[2],clamp(.74*band+.46*glow+.4*(cirrus-.52),0.,1.));
   sky=mix(sky,palette[0],veil*(day?.47:.7));
   float rim=exp(-abs(f-.495)*19.)*max(0.,cirrus-.29);
   sky+=palette[4]*((day?.25:.51)+rim*.65-veil*.36)*glow;
   float rays=n(vec2((rel.x+.56*rel.y)/(y+.65)*44.+t,6.));
   sky+=palette[4]*rays*.12*glow;
   if(moon){
     float detail=clouds(rel*42.+33.);
     float m=1.-smoothstep(.065,.067,dist);
     vec3 lunar=mix(vec3(.97,.981,1.),vec3(.602,.708,.936),smoothstep(.41,.73,detail)*.84);
     sky+=palette[4]*.46*exp(-10.*abs(dist-.066));
     sky=mix(sky,lunar,m*(1.-.05*veil));
   }
   if(era==5.)sky+=vec3(.31,.032,.16)*exp(-length(p-vec2(-.16,.19))*5.)*f*1.9;
   if(era==2.)sky+=vec3(.38,.27,.11)*exp(-3.5*length(p-vec2(.435*aspect,.155)));
   if(era==5.)sky+=vec3(.016,.31,.29)*exp(-4.6*length(p-vec2(.285*aspect,.13)))*cirrus*1.91;
   if(!day&&era!=5.){
     vec2 cell=p*285.;
     float star=smoothstep(.983,1.,n(floor(cell)+.5))*(1.-smoothstep(.03,.41,length(fract(cell)-.5)));
     sky+=star*(1.-veil)*(.55+.28*sin(time+cell.x))*(1.-smoothstep(.1,.42,y));
   }
   vec2 uvR=vec2(.5+((x-.5)*min(1.,aspect/1.85))*.94+pan*.025,1.-y);
   vec2 layer=textureLod(ridge,uvR,1.45+portrait).rg;
   vec3 base=palette[3];
   float mist=clouds(vec2(p.x*3.+t,y*19.+warp*.8)+era*13.);
   vec3 col=mix(sky,base,layer.r*(day?.11:(era==0.?.17:.49))*(.94+.2*mist));
   col+=palette[4]*layer.g*(day?.08:.92);
   col+=palette[2]*smoothstep(.28,.78,mist)*exp(-7.*abs(y-.53))*(day?.12:.21);
   col=mix(col,base,smoothstep(.53,.86,y));
   float floorLight=exp(-length((p-vec2(.1*aspect,.79))*vec2(2.6,9.)));
   float pool=.19+mist*.29+.11*cirrus;
   col+=palette[2]*floorLight*pool;
   if(day)col=mix(col,palette[2],.61*smoothstep(.56,1.,y));
   if(era==0.)col*=vec3(.77,.68,.68);
   col=col/(1.+max(col-.83,vec3(0.))*.76);
   col*=1.-(day?.095:.22)*smoothstep(.32,.79,length(uv-.5));
   gl_FragColor=vec4(col,1.);
 }`
 })
 scene.add(new T.Mesh(new T.PlaneGeometry(2,2),material))
 return {
  buffer,
  set(i){
   lastSkyTime=-Infinity
   u.era.value=i
   u.ridge.value?.dispose()
   u.ridge.value=horizon(i)
   u.palette.value=skies[i].map(hex=>new T.Color('#'+hex).convertLinearToSRGB())
  },
  draw(renderer,ortho,camera){
   // Reuse the slower cloud layer between camera frames.
   const time=U.time.value
   if(u.aspect.value===camera.aspect&&Math.abs(camera.matrixWorld.elements[8]-u.pan.value)<.023&&time>=lastSkyTime&&time-lastSkyTime<.065)return
   lastSkyTime=time
   u.aspect.value=camera.aspect
   u.pan.value=camera.matrixWorld.elements[8]
   const h=Math.floor(Math.min(760,Math.sqrt(740000/camera.aspect)))
   buffer.setSize(Math.floor(h*camera.aspect),h)
   renderer.setRenderTarget(buffer)
   renderer.render(scene,ortho)
  }
 }
}
