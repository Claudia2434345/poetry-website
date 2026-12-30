// Weimar. Local modelling units are centimetres. Coordinates run upwards from
// the soles, with the front of the plinth towards +Z. No images or billboards.
import {T,group,mesh,orb,box,geom,v,pi,tau,sin,cos,mix,smooth} from './core.js'

function casting(colour, sheen=1) {
  const m=new T.MeshLambertMaterial({color:colour,side:T.DoubleSide})
  m.customProgramCacheKey=()=>'bronze-casting-v1'
  m.onBeforeCompile=sh=>{
    sh.uniforms.sheenAmount={value:sheen}
    sh.vertexShader='varying vec3 castP;\n'+sh.vertexShader.replace('#include <project_vertex>',
      '#include <project_vertex>\ncastP=(modelMatrix*vec4(transformed,1.)).xyz;')
    sh.fragmentShader=`varying vec3 castP;
      uniform float sheenAmount;
      float fleckAt(vec3 p){
        p=fract(p*.1031);p+=dot(p,p.zyx+31.32);
        return fract((p.x+p.y)*p.z);
      }
      float oxideAt(vec3 p){
        vec3 a=floor(p),b=fract(p);
        b=b*b*(3.-2.*b);
        vec3 x=vec3(1.,0.,0.),y=x.yxz,z=x.zyx;
        return mix(mix(mix(fleckAt(a),fleckAt(a+x),b.x),mix(fleckAt(a+y),fleckAt(a+x+y),b.x),b.y),
                   mix(mix(fleckAt(a+z),fleckAt(a+z+x),b.x),mix(fleckAt(a+z+y),fleckAt(a+x+y+z),b.x),b.y),b.z);
      }
    `+sh.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 nCast=inverseTransformDirection(normal,viewMatrix);
      vec3 eye=normalize(cameraPosition-castP);
      float mottled=oxideAt(castP*106.);
      float spots=oxideAt(castP*8.1)*.36+oxideAt(castP*28.)*.37+mottled*.27;
      nCast=normalize(nCast+vec3(mottled-.5,spots-.5,.0)*.083);
      vec3 ref=reflect(-eye,nCast);
      float fresnel=pow(1.-clamp(dot(nCast,eye),0.,1.),2.45);
      vec3 sunCast=normalize(vec3(.86,.66,-.38));
      float sunEdge=pow(max(0.,dot(ref,sunCast)),11.);
      float shine=pow(max(0.,dot(ref,normalize(vec3(.97,.49,.25)))),13.);
      float skyCast=pow(max(0.,dot(ref,normalize(vec3(-.64,.71,-.22)))),6.);
      float facing=dot(nCast,normalize(vec3(-.26,.82,.49)));
      vec3 patina=mix(vec3(.72,.56,.51),vec3(.65,1.52,1.48),smoothstep(.48,.71,spots));
      outgoingLight=(outgoingLight*.37+diffuseColor.rgb*(.11+.32*max(0.,facing)))*patina;
      float grazing=max(0.,dot(sunCast,nCast));
      vec3 glint=vec3(.67,.82,.89)*skyCast*.19+vec3(1.,.79,.51)*(.7*sunEdge+.085*shine);
      glint+=fresnel*(vec3(.049,.063,.07)+vec3(.84,.65,.36)*grazing);
      float flank=pow(1.-clamp(dot(eye,nCast),0.,1.),1.54);
      vec3 warm=normalize(vec3(.27,.45,-.96));
      glint+=vec3(1.,.78,.44)*flank*pow(max(0.,dot(warm,nCast)),1.35)*2.12;
      glint+=vec3(.31,.47,.54)*flank*max(0.,dot(nCast,vec3(-.71,.44,.35)));
      vec3 keyDir=normalize(vec3(-.55,.83,.64));
      float keyLight=max(0.,dot(nCast,keyDir));
      float brushed=pow(max(0.,dot(ref,keyDir)),21.);
      float rim=pow(max(0.,dot(ref,normalize(vec3(.62,.54,.68)))),34.);
      glint+=vec3(.92,.79,.57)*(brushed*.79+rim*.65);
      glint+=vec3(.113,.122,.134)*pow(max(0.,ref.y),3.);
      outgoingLight*=.78+.23*mottled;
      outgoingLight+=diffuseColor.rgb*keyLight*keyLight*vec3(.57,.61,.68);
      outgoingLight+=glint*sheenAmount*(1.14-.89*spots);
      #include <opaque_fragment>`)
  }
  return m
}
export const footplate=casting(0x475652,.78)
const coat=casting(0x404848),edge=casting(0x54625e,1.13),shade=casting(0x2d302f,.44),
  hair=casting(0x3a4443,.98),flesh=casting(0x585249,.91),gold=casting(0x96805a,1.42),dark=casting(0x1a211e,.19)
const both=[-1,1]
const ball=(g,m,x,y,z,a,b,c,r=0)=>{const o=orb(g,m,x,y,z,a,b,c,14);o.rotation.z=r;return o}
const gauss=(x,s)=>Math.exp(-x*x/(s*s))

// A seam-free parametric grid, with an optional open edge for the coats.
function surface(g,m,N,M,fn,closed=true,facet=0){
  const pos=[],ix=[],stride=closed?N:N+1
  for(let j=0;j<=M;j++)for(let i=0;i<stride;i++){
    const k=pos.length/3
    pos.push(...fn(i/N,j/M,j))
    if(j!==M&&i<N){
      const next=k+(i===stride-1?1-stride:1)
      ix.push(k,next,k+stride,next,next+stride,k+stride)
    }
  }
  const geo=geom(pos,ix)
  if(!facet)return mesh(g,geo,m)
  const flat=geo.toNonIndexed(),n=flat.attributes.normal
  const old=n.array.slice()
  flat.computeVertexNormals()
  for(let i=0;i<old.length;i++)n.array[i]=mix(old[i],n.array[i],facet)
  flat.normalizeNormals()
  return mesh(g,flat,m)
}
// Section rows are [height,half width,half depth,x,z].
function lathe(g,m,rows,N=20,ripple=()=>1,facet=.6){
  return surface(g,m,N,rows.length-1,(u,t,j)=>{
    const [y,w,d,x=0,z=0]=rows[j],a=tau*u,s=ripple(a,y,t)
    return [x+w*sin(a)*s,y,z+d*cos(a)*s]
  },true,facet)
}
// Sweep a tapering elliptical profile in a rotation-minimising frame.
function sweep(g,m,rows,n=10,fold=()=>1,facet=0){
  const centres=rows.map(r=>v(...r))
  let x=v(0,0,1),y
  return surface(g,m,n,rows.length-1,(u,t,j)=>{
    if(!u){
      const tangent=centres[Math.min(j+1,rows.length-1)].clone().sub(centres[Math.max(0,j-1)]).normalize()
      if(Math.abs(x.dot(tangent))>.985)x=v(1,0,0)
      y=tangent.clone().cross(x).normalize()
      x=y.clone().cross(tangent).normalize()
    }
    const a=tau*u,r=rows[j][3],d=rows[j][4]??r,f=fold(a,t)
    return centres[j].clone().addScaledVector(x,r*f*cos(a)).addScaledVector(y,d*f*sin(a)).toArray()
  },true,facet)
}
function strand(g,m,pts,r,segments=10){
  const curve=new T.CatmullRomCurve3(pts.map(p=>v(...p)))
  sweep(g,m,curve.getPoints(segments).map((p,i)=>[...p.toArray(),r*(.13+.87*Math.pow(sin(pi*i/segments),.54))]),6)
}

// Heads are modelled from the chin upward. A slightly squared cross-section
// carries the cheekbones into the temple without a seam at the jaw.
function portrait(parent,side){
 const schiller=side>0
 const g=group(parent,-side*.62,151.54,2.47,schiller?-.587:.43)
 g.rotation.order='YXZ'
 g.rotation.x=schiller?.022:.038
 g.rotation.z=schiller?.032:-.027
 g.scale.set(schiller?.984:1.055,schiller?1.01:.977,.998)
 const skull=[
  [0,1.86,1.08,6.42],[.57,3.03,2.8,5.51],[1.4,4.36,5.18,3.54],
  [2.37,5.29,6.93,1.74],[3.3,5.73,7.81,.79],[5.53,6.37,8.88,.11],
  [8.46,7.05,9.28,-.46],[9.2,7.23,9.43,-.56],[11.1,7.16,9.43,-.8],
  [12.62,7.24,9.46,-.71],[15.33,7.26,9.34,-.81],[17.1,7.03,8.99,-.98],
  [19,6.55,8.41,-1.26],[21,4.95,6.72,-1.35],[22.2,3.32,4.08,-1.31],[23,.02,.02,-1.3]]
 function shape(h){
  const i=Math.max(1,skull.findIndex(p=>p[0]>=h)),a=skull[i-1],b=skull[i]
  return a.map((x,k)=>mix(x,b[k],(h-a[0])/(b[0]-a[0])))
 }
 function face(x,h){
  const [,w,d,o]=shape(h),l=Math.abs(x)
  let z=o+d*Math.pow(Math.max(0,1-(l/w)**2),.432)
  const arch=12.47+.38*gauss(l-3,1.75)-.19*gauss(l-1,.75)
  z+=1.02*gauss(h-arch,.98)*gauss(l-2.43,2.28)
  z-=1.08*gauss(h-10.94,1.15)*gauss(l-3.02,1.96)
  z+=.59*gauss(h-9.07,1.43)*gauss(l-4.26,1.86)
  z-=(schiller?.79:.47)*gauss(h-6.12,2.23)*gauss(l-4.34,1.62)
  z+=.38*gauss(h-5.11,1.51)*gauss(l,2.27)
  // Radix, straight dorsum, tip and wing of each nostril.
  z+=(schiller?3.53:3.14)*gauss(l,.95+.23*gauss(h-7.9,.9))*gauss(h-7.88,4.61)*smooth(6.91,7.89,h)
  z+=1.07*gauss(l-1.16,.61)*gauss(h-7.44,.61)
  z-=.31*gauss(l-1.06,.35)*gauss(h-7.11,.22)
  z-=.19*gauss(l,.22)*gauss(h-6.28,.69)
  z-=.18*gauss(l-2.35+.45*(h-6),.35)*gauss(h-6,1.6)
  const line=4.91+.084*gauss(l-.65,.48)-.17*gauss(l-2.39,.66)
  z+=.56*gauss(h-line-.32,.29)*gauss(l,2.02)
  z+=.48*gauss(h-line+.39,.32)*gauss(l,1.85)
  z-=.21*gauss(h-line,.116)*gauss(l,2.38)
  z-=.4*gauss(h-3.62,.55)*gauss(l,2.45)
  z+=.59*gauss(h-2,1.05)*gauss(l,2.42)
  return z
 }
 const N=108
 surface(g,flesh,N,104,(u,t)=>{
  const h=t*23,[,w,d,o]=shape(h),a=u*tau,x=w*sin(a)
  return [x,h,cos(a)>0?face(x,h):o+cos(a)*d]
 },true,.19)
 for(const k of both){
  ball(g,flesh,k*6.99,9.53,-.21,1.01,2.27,1.46,-k*.14)
  ball(g,shade,k*7.79,9.66,-.09,.26,1.36,.94)
  strand(g,flesh,[[7.7*k,8.46,.61],[8*k,10.7,.55],[7.6*k,11.14,-.86],[7.49*k,9.3,-1.29],[7.37*k,7.63,.08]],.28)
  const lid=(u,b)=>{
   const x=1.43+3.45*u,h=10.83+.2*u+(b?.43:-.35)*sin(pi*u)
   return [k*x,h,face(k*x,h)+.62*sin(pi*u)+.04]
  }
  surface(g,shade,20,6,(u,t)=>{
   const [x,y,z]=lid(u,0),[,Y,Z]=lid(u,1)
   return [x,mix(y,Y,t),mix(z,Z,t)+.11*sin(pi*t)*sin(pi*u)]
  },false)
  for(const b of [0,1]){
   surface(g,flesh,18,4,(u,t)=>{
    const [x,y,z]=lid(u,b),Y=y+(b?.69:-.61)*t
    return [x,Y,mix(z+.08,face(x,Y)-.05,t)+.12*sin(pi*t)]
   },false)
  }
  const line=(a,b,fn,r,m)=>strand(g,m,Array.from({length:9},(_,j)=>{
   const x=mix(a,b,j/8),h=fn(x)
   return [k*x,h,face(x,h)+.02]
  }),r,14)
  line(.41,5.57,x=>12.45+.41*gauss(x-3.31,1.46)-.1*gauss(x-1,.69),.194,shade)
  line(.65,1.51,x=>7.1+.1*gauss(x-1,.38),.124,dark)
  line(0,2.53,x=>4.91+.084*gauss(x-.65,.48)-.17*gauss(x-2.39,.66),.091,dark)
 }
 // Locks grow in separate overlapping fans, parting above the brow. Each
 // lock is an asymmetric folded ribbon with a ridge and a recessed channel.
 function curl(points,w,d=w*.58){
  const curve=new T.CatmullRomCurve3(points.map(p=>v(...p)))
  const rows=curve.getPoints(14).map((p,i)=>{
   const f=.028+Math.pow(sin(pi*i/14),.61)
   return [...p.toArray(),d*f,w*f]
  })
  sweep(g,hair,rows,10,(a,t)=>1+.17*cos(a*3+t*2)+.064*sin(a*5-3*t),.58)
 }
 surface(g,hair,42,16,(u,t)=>{
  const a=u*tau,h=6.9+11.07*smooth(.13,.88,cos(a))+.52*cos(6*a)
  const b=(1-t)*Math.acos((h-12)/11.9)
  return [(8.16+.36*sin(a*5+4*t))*sin(b)*sin(a),12+11.82*cos(b),-1.54+10.21*sin(b)*cos(a)]
 },true,.46)
 for(const k of both){
  const part=schiller?-2.97:2.51
  for(let j=0;j<6;j++){
   const z=6.67-j*1.61,h=.61*sin(j*4.61+side)
   curl([[part-.6*k,17.19+.35*j,z-.83],[part+1.78*k,20.87+.27*j+h,z+.94],
    [5.31*k,20.51+h+.23*j,z+.14],[7.4*k,18.38+h,z-1.14],
    [8.4*k,16.62+h,z-2.91],[7.48*k,14.37,z-4.05]],1.84+.24*cos(j*3),1.33)
  }
  for(let j=0;j<6;j++){
   const z=5.37-j*2.09,h=15.23-j*.65+1.12*cos(j*3.7+side),x=k*(7.45-.21*j)
   curl([[x*.68,h+3.4,z],[x,h+1.28,z+.52],[x*1.14,h-.52,z-.72],[x*1.18,h-1.86,z-2.58],
    [x*1.09,h-3.52,z-2.95],[x*.9,h-4.68,z-1.42]],2.06,1.38)
  }
  for(let j=0;j<4;j++){
   const x=k*(1.53+j*1.62)
   curl([[.32*x,22.83,-3],[x,19.34,-8.62],[x*1.11,14.28,-10.34+j*.69],
    [x,10.35,-11.51+j*.58],[x*1.14,6.6,-9.56+j*.49],[x*.73,4.67,-8.35+j*.52]],2.56,1.58)
  }
  curl([[6.79*k,16.53,5.42],[7.6*k,14.11,4.67],[7.35*k,12.42,3.47],[6.72*k,9.53,2.36]],1.24)
 }
}

// Weight rests on the interior leg. The free foot is set forward and turned
// outwards, so the calf and the heel never line up in silhouette.
function leg(parent,side,k){
  const forward=k===side
  const foot=k*(forward?(side<0?14.7:13.3):9.1),z=forward?(side<0?3.3:7.1):side<0?-3.6:-7.7
  const shoe=group(parent,foot,0,z,k*(forward?.39:.11))
  lathe(shoe,shade,[[.15,4.31,12.99,0,6.4],[1,4.72,13.7,0,6.56],[2.3,4.77,13.7,0,6.56],[2.65,4.52,13.33,0,6.5]],26)
  lathe(shoe,coat,[[2.55,4.57,13.43,0,6.58],[4,4.56,13.11,0,6.6],[5.21,4.51,12.57,0,6.1],[6.11,4.32,8.54,0,2.74],[8.23,4.17,6.46,0,1.05],[11,3.99,5.02,0,.1]],28)
  for(let i=0;i<3;i++)strand(shoe,edge,[[-3.86,5.32,8+i],[-2.06,7.14,7+i],[1.09,7.36,7+i],[3.78,5.13,8+i]],.39)
  const knee=11.4*k
  lathe(parent,coat,[[8,4.1,4.77,foot,z],[11,4.32,5.1,foot,z],[12.8,4.78,5.2,foot,z],[14,4.27,4.67,foot,z],[16,4.07,4.9,foot,z-.25],[23,4.93,5.75,foot*.74+knee*.26,z-.9],[30,5.86,6.71,foot*.52+knee*.48,z-1.55],[34,6.21,6.48,foot*.44+knee*.56,z-.99],[41,5.55,5.7,knee,z+.67],[45,5.87,5.97,knee,z+1.47],[49,5.66,6.4,knee,z+1.78],[52,5.6,6.13,knee,z+.91]],11,(a,y)=>1+.021*sin(a*4+y*.4)+.07*gauss(y-13,3.1)*sin(y*2+cos(a)*2))
  const kn=z+1.55
  lathe(parent,shade,[[43.7,5.68,6.12,knee,kn],[44.22,6.25,6.41,knee,kn],[45.41,6.31,6.54,knee,kn],[46.18,5.69,6.29,knee,kn]],22)
  lathe(parent,coat,[[45.2,5.52,6.31,knee,kn],[47,6.42,7.17,knee,kn],[49,6.76,7.28,knee,kn],[51,6.19,7.33,knee,kn],[54,6.93,7.82,knee,kn],[57,6.41,7.56,knee,kn],[60,7.36,8.02,knee,kn*.9],[63,7.61,8.33,knee,kn*.87],[68,7.85,9.33,10.5*k,kn*.74],[76,8.92,10.15,9.12*k,kn*.53],[83,10.23,11.19,8.01*k,kn*.29],[91,10.19,11.57,8.23*k,0],[103,9.1,10,8.22*k,0]],13,(a,y)=>1+.025*sin(6*a+.13*y)+.057*gauss(y-54,9)*sin(y*1.5+sin(a)*3))
  for(let j=0;j<5;j++){
    const y=47.7+j*2.79+.94*sin(j*2.45+side)
    strand(parent,j===0?edge:coat,[[knee+5.42*k,y+.4,kn+1.4],[knee+4*k,y+.93,kn+5.47],[knee+k,y-.69,kn+7.13],[knee-5*k,y-1.86,kn+4.09]],.39)
  }
  for(let j=0;j<4;j++)ball(parent,edge,knee+k*6.25,45.12+2.23*j,kn+1.52,.57,.69,.57)
}

function garment(g,side){
  lathe(g,coat,[[78,2,2],[83,6,5.52],[88,13.47,8.41],[92,17,10.3],[103,15.91,11.65],[113,14.75,10.33],[125,17,10.91],[137,19.72,11.11],[142,18.11,10.31],[147,9.31,7.86],[149,5,5]],32)
  // Silk waistcoat, double edge and button holes.
  lathe(g,coat,[[94,15.36,12.51,0,.47],[96,17.2,12.99,0,.23],[104,16.55,12.71,0,.76],[113,15.35,11.55,0,.93],[126,17.71,11.88,0,.87],[133,17.9,12.1,0,.58],[143,12,8,0,1],[147,6,6.1]],32,(a,y)=>1+.017*sin(a*4+.54*y)+.015*sin(y*1.05+5*a))
  strand(g,edge,[[-1,94,13.01],[.16,102,13.69],[-.29,112,12.88],[0,126,13.11],[.23,130,12.93]],.49)
  for(let j=0;j<7;j++)ball(g,j%3?edge:gold,1.35,97.55+j*4.21,j<3?13.48:12.68,.69,.77,.67)

  // Full-length coat. The flared skirts open below the hip. A separate
  // fold runs down each front edge so that the bronze hem catches the sky.
  const profile=[
    [39,29.1,21.1,-3.3,.846],[61,24.8,19.5,-3.6,.76],[73,21.83,18.41,-2.72,.772],
    [84,20.13,16.83,-1.59,.614],[96,18.72,15.84,-.94,.379],[107,17.7,14.64,-.47,.288],
    [113,17.41,14.5,-.55,.249],[122,18.57,14.57,-.53,.365],
    [132,20.35,14.58,.32,.441],[139,22.17,13.56,.46,.507],
    [144,21.5,11.38,.47,.536],[148,13.71,9.15,.22,.464],[150,8.24,8.11,0,.376]]
  function drape(u,t){
    const p=t*(profile.length-1),j=Math.min(Math.floor(p),profile.length-2)
    const [h,w,d,z,gap]=profile[j].map((v,i)=>mix(v,profile[j+1][i],p-j))
    const spread=gap*(side>0?.92:1.04)
    const a=spread+u*(tau-2*spread),s=sin(a),c=cos(a)
    const rise=gauss(h-44,23)
    const flutter=1+.009*sin(7*a+.1*h)+(.009+.067*rise)*sin(12*a+.019*h)+.018*sin(18*a-.011*h)
    const y=h+rise*(side<0?3.5:-.92)+rise*(1.23*sin(a*4)+1.22*c+1.35*s*side)
    return [s*w*flutter+.062*(h-114)*rise*side,y,c*d*flutter+z]
  }
  surface(g,coat,42,12,drape,false,.77)
  for(const k of both){
    const front=k===1?0:1
    const seam=Array.from({length:37},(_,j)=>[...drape(front,j/36),.41])
    sweep(g,edge,seam)
    strand(g,shade,[[k*12,86,12],[k*13.21,94,10.32],[k*12.43,106,10.27],[k*14.73,123,9.03],[k*16.71,134,8.56]],.39)
    // Wide period revers, with a notch where they meet the raised collar.
    const rows=[[108,4.16,14.63,4.31,14.8],[119,5.61,14.79,9.88,12.34],[130,6.37,14.78,14.26,11.82],[136,7.51,14.27,15.12,11.35],[136.7,7.62,14.04,12.28,11.95],[139.73,7.81,13.65,15.06,10.41],[146,7.19,10.73,11.61,8.42],[151,6.12,8.41,9.51,5.19]]
    surface(g,edge,3,rows.length-1,(u,t,j)=>{
      const [h,x,z,X,Z]=rows[j]
      return [k*mix(x,X,u*(side<0?.87:1.02)),h+u*1.29,mix(z,Z,u)+.76*sin(pi*u)]
    },false,.8)
    strand(g,coat,rows.map(([h,x,z])=>[k*x,h,z]),.62,15)
    for(let j=0;j<5;j++)ball(g,edge,k*(6.86+.53*j),95+j*4.03,13.07-j*.19,.81,.83,.72)
  }
  // Centre vent, paired rear buttons, side pockets and narrow pleats.
  for(const k of both){
    const at=(i,j)=>drape(.5+k*i,j/12)
    const rows=[0,1,2,3,4,5].map(j=>{
     const [x,y,z]=at(.082,j)
     return [x,y,z-.26,.76-j*.057]
    })
    sweep(g,shade,rows,6)
    const [x,y,z]=at(.082,4)
    ball(g,edge,x,y,z-.64,1.1,1.12,.74)
    surface(g,coat,6,3,(u,t)=>{
     const [x,y,z]=at(.18+u*.10,4-t*.73)
     return [x-k*(.75+.83*t),y+.78*sin(5*u),z-.36]
    },false,.7)
  }
  sweep(g,shade,Array.from({length:89},(_,i)=>[...drape(i/88,0),.67]),7)
  lathe(g,flesh,[[144,6.36,6.14],[153,5.91,6.74,0,.53],[160,5.92,6.49,0,1.03],[164,5.41,5.91]],24)
  lathe(g,edge,[[143,8.81,9.59],[147,8.38,9.31],[149,8.01,8.53],[151.74,7.59,8.37],[152.14,5.86,6.07]],28,(a,y)=>1+.046*sin(1.47*y+1.32*sin(a)))
  for(const k of both){
    strand(g,edge,[[7.91*k,153,3.7],[5.42*k,150,7.92],[0,148,10.84],[-4.43*k,143,11.92],[-5.45*k,138.22,12.5]],.99)
    if(side>0)continue
    ball(g,coat,k*2.34,146.08,10.71,2.6,1.54,1.69,k*.32)
    strand(g,edge,[[1.3*k,146,11],[2.21*k,142,12.43],[2.47*k,137,12.73],[1.29*k,137+k*1.8,13.08]],1.21)
  }
  if(side<0)ball(g,coat,0,146.65,11.95,1.96,1.69,1.57)
  else{
    const silk=(u,t)=>{
      const x=(u-.5)*13.2
      const y=132.6+t*15.9+2.48*(u-.5)+1.9*sin(pi*u+.55+t)
      const z=11.91+2.36*sin(pi*u)-3.7*t*t+.38*sin(15*t+u*3.6)
      return [x,y,z]
    }
    surface(g,coat,18,34,silk,false)
    for(const h of [.34,.75])strand(g,edge,Array.from({length:12},(_,j)=>silk(j/11,h-.19*j/11)),.48)
    for(let i=0;i<5;i++)ball(g,edge,-3.68,100+i*5.83,13.63,.71,.71,.57)
  }
}

// The hands are posed in palm coordinates, with fingers bending towards
// the manuscript. Rotate the palm up for Schiller's questioning gesture.
function hand(parent,start,k,open){
 const g=group(parent,...start,k>0?(open?pi+.38:pi-.29):-.22)
 g.rotation.order='YXZ'
 g.rotation.z=open?-.23:k>0?-.26:-.192
 g.rotation.x=open?-1.21*k:.21*k
 sweep(g,flesh,[[-1.9,0,0,2.24,2.44],[.98,0,0,2.76,3.04],[4.4,0,0,2.2,3.82],
  [7.28,-.11,.21,1.66,3.67],[8.6,.12,0,.74,3.1]],12,()=>1,.38)
 for(let j=0;j<4;j++){
  const y=2.55-1.68*j,L=[6.1,6.85,6.3,5.19][j]
  const z=(j-1.5)**2*.15
  const f=k*(open?1.28:1.0)
  sweep(g,flesh,[[5.25,y,f*z,1.04],[7.71,y,f*(z+.32),.97],
   [8.92,y-.18,f*.2,.87],[7.8+L*.55,y-.29,f*.66,.82],
   [7.8+L*.83,y-.51,f*1.45,.72],[7.8+L,y-.57,f*2.17,.65],[8.07+L,y-.67,f*2.48,.16]],8,()=>1,.31)
 }
 sweep(g,flesh,[[.6,1.05,k*.21,1.48],[3.17,2.45,k*1.12,1.62],[5.67,3.81,k*1.56,1.26],
 [8.53,4.32,k*1.84,1.08],[10.31,4.31,k*2.44,.88],[10.92,4.16,k*2.85,.24]],10,()=>1,.4)
}
function sleeve(g,side,k){
 const outer=k===side,back=!outer&&side<0,open=!outer&&side>0
 const elbow=outer?[29.8*k,side<0?112.7:115.4,5.36]:back?[20,113,-10]:[-21.83,111.2,4.9]
 const wrist=outer?[k*(side<0?12.75:16.2),side<0?110.2:111.32,23.6]:
   back?[16.1,99,-18.2]:[-22.31,118.51,29.24]
 const d=v(...wrist).sub(v(...elbow)).normalize()
 const along=(offset,r)=>[...v(...wrist).addScaledVector(d,offset).toArray(),r]
 const roll=back?-1:1
 const rows=[
  [14.8*k,138.29,-1.36,5.37],[18.15*k,136.85,-.86,8.17],
  [21.11*k,133.67,.21*roll,8.36],[mix(21.56*k,elbow[0],.43),126.3,elbow[2]*.47,7.89],
  [mix(21.56*k,elbow[0],.87),elbow[1]+3.91,elbow[2]*.77,7.42],
  [...elbow,7.32], [...v(...elbow).addScaledVector(d,4).toArray(),7.18],
  [...v(...elbow).lerp(v(...wrist),.46).toArray(),6.67],
  along(-7.81,6.29),along(-4.1,5.71),along(0,5.31)]
 sweep(g,coat,rows,11,(a,t)=>1+.044*sin(4*a+t*3.21)+.076*gauss(t-.57,.16)*sin(29*t+cos(a)*2),.79)
 sweep(g,edge,[along(-7.28,6.23),along(-7.09,6.69),along(-6.61,6.7),along(-.56,6.09),
   along(-.19,6.21),along(.24,6.15),along(.38,4.11),along(.94,3.68),along(1.03,.4)],13,()=>1,.59)
 if(back){
  sweep(g,flesh,[along(.1,3.44),along(3,3.11),along(8,3.59),along(12,.31)],9)
  return
 }
 hand(g,wrist,open?1:k,open)
 if(side<0){
  const pages=group(g,-.17,108.27,24.13,-.17)
  pages.rotation.z=-.31
  pages.rotation.x=.23
  for(let i=0;i<3;i++)box(pages,i===1?shade:edge,0,.57*i,0,13.7,.42,7.89,.04*i,.14)
 }
}
export function poets(parent){
  const base=group(parent,0,2.68,0)
  base.scale.setScalar(.0192)
  for(const side of both){
    const figure=group(base,side*24.66,0,-side*2.72,-side*(side===1?.205:.104))
    if(side===1)figure.scale.set(.957,1.012,1)
    for(const k of both)leg(figure,side,k)
    garment(figure,side)
    for(const k of both)sleeve(figure,side,k)
    portrait(figure,side)
  }
}
