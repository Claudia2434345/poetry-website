import {T,root,cos,sin,smooth,wire,pi,live,mesh,updates} from './core.js'
import {joint,sweep,oval} from './sculpt.js'

const pearl=0xfff9eb,down=0xe3e6ee,ink=0x1c1820
export const swanPosition=[1,.23,9]
function swan(j){
 const nestling=j!==0,g=joint(root)
 g.userData.sculpture=true
 const body=nestling?0xd2c7b9:pearl,wing=nestling?0xb6a99c:down
 g.scale.setScalar(nestling?(j===1?.55:.49):1.24)
 sweep(g,body,[[0,.105,-.267,.002],[0,.092,-.207,.051,.027],
  [0,.049,-.133,.104,.075],[0,.042,-.035,.125,.099],[0,.044,.063,.115,.096],
  [0,.057,.133,.08,.075],[0,.066,.168,.042,.043],[0,.064,.18,.004,.005]],24)
 const wings=[]
 for(const s of [-1,1]){
  const w=joint(g,s*.058,.085,.059)
  wings.push(w)
  if(nestling){
   oval(w,wing,s*.029,.006,-.071,.05,.056,.118,.22)
   for(let i=0;i<7;i++)oval(w,0xded4c4,s*(.063-.002*i),.014+i*.003,-.013-i*.019,.022,.029,.059,.29)
  }else{
   // Layered flight feathers fold under a curved mantle of coverts.
   sweep(w,down,[[0,-.021,.039,.008],[s*.033,.002,-.039,.039,.046],
    [s*.029,.042,-.137,.036,.048],[s*.017,.068,-.214,.023,.034],
    [s*.006,.102,-.268,.004]],18)
   for(let i=0;i<10;i++){
    const f=i/9,a=.047+.035*sin(f*3.1)
    // Long tapered primaries roll inwards at the tip.
    sweep(w,i%3?down:0xfaf9f4,[
     [s*.041,-.015+.054*f,-.036,.006,.008],
     [s*a,.009+.05*f,-.141,.014,.018],
     [s*(a-.022),.028+.063*f,-.205-.024*f,.009,.013],
     [s*(a-.039),.039+.08*f,-.23-.057*f,.0011,.0014]
    ],10,3)
   }
   // The upper row curls over the leading edge, leaving shorter overlapping
   // scallops in shadow below it.
   for(let i=0;i<12;i++){
    const f=i/11
    oval(w,i%3===1?0xe1e4ed:0xf9f8f2,s*(.039+.019*sin(f*3.8)),.025+.063*f,
     -.013-.19*f,.02,.017,.056+.019*f,.48+.09*sin(f*4),-s*.23,s*.176,16)
   }
   for(let k=0;k<3;k++)for(let i=0;i<9-k;i++){
    const f=i/(8-k)
    oval(w,(i+k)%3?pearl:0xe7e9ed,s*(.055+.025*sin(f*3.1)-.004*k),-.028+.021*k+f*.064,
     -.011-.142*f-.013*k,.014,.016,.042+.021*f,.39+.24*f,-s*.28,s*.16,16)
   }
  }
 }
 const neck=joint(g,0,.078,.099)
 const h=nestling?.109:.262
 if(nestling)oval(neck,body,0,.051,.029,.052,.081,.055,.26)
 else sweep(neck,pearl,[[0,-.035,-.021,.075,.068],[0,.011,.019,.057,.054],
  [0,.06,.042,.037,.039],[0,.111,.036,.028,.03],[0,.172,.002,.023,.025],
  [0,.216,-.004,.0225,.024],[0,.248,.005,.027,.028],[0,.263,.027,.03,.032]],22,6)
 const head=joint(neck,0,h,.032)
 if(nestling)head.scale.setScalar(1.23)
 oval(head,body,0,0,.006,.041,.043,.055,.18)
 oval(head,body,0,-.013,.028,.032,.027,.036)
 const beak=nestling?0x65535a:0xfe7b21
 sweep(head,beak,[[0,-.009,.04,.024,.02],[0,-.015,.064,.02,.0135],
  [0,-.026,.089,.0175,.009],[0,-.031,.102,.012,.006],[0,-.031,.105,.002,.002]],14)
 oval(head,ink,0,-.031,.101,.009,.004,.006)
 if(!nestling)oval(head,ink,0,.001,.054,.016,.015,.014)
 for(const s of [-1,1]){
  if(!nestling){
   oval(head,ink,s*.027,.0002,.039,.006,.0078,.021,.42,0,-s*.67)
   oval(head,ink,s*.015,-.012,.072,.003,.002,.006,.38)
   wire(head,0x61341f,[[s*.017,-.024,.061],[s*.016,-.029,.08],[s*.013,-.033,.098]],.001,7)
  }
  oval(head,ink,s*.0365,.008,.024,.0068,.0072,.0078)
  oval(head,0xfffcf4,s*.042,.011,.026,.0018)
 }
 return (t,x,z,bearing)=>{
  const y=.071+.007*sin(4.8*z-2*t+1.7*x)+.006*sin(6.4*x-3*z+2.3*t)
  if(!nestling){swanPosition[0]=x;swanPosition[2]=z}
  g.position.set(x,y,z)
  g.rotation.set(.026*sin(t*2.12+j),bearing,.031*sin(t*2.57+j),'YXZ')
  const dip=smooth(.72,.998,sin(.71*t+3.34*j-.5))
  const glance=.34*sin(1.1*t+2*j)+.19*cos(1.71*t+4*j)
  neck.rotation.set(.031*sin(t*2+j)+dip*.53,.47*glance,-.047*cos(t+j),'YXZ')
  head.rotation.set(.13*dip+.064*sin(t*2.3+j),glance,.084*sin(t*1.4+j))
  wings.forEach((w,k)=>{
   w.rotation.x=-.106+.026*sin(2.62*t+j)+.125*smooth(.85,1,sin(t*.93+2*j))
   w.rotation.z=(k?1:-1)*.041*sin(t*2.4+j)
  })
 }
}

const ripples=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true,transparent:true,depthWrite:false})
ripples.forceSinglePass=true
const sides=[-1,1]

// Arc-length sampling keeps the cygnets spaced through each turn.
function channel(){
 const path=[]
 const add=(x,z)=>{
  const bend=.83*sin(1.031*Math.max(0,z-9.7))
  path.push(new T.Vector3(x+1.02+bend,0,z))
 }
 for(const side of sides){
  const z=side<0?12.05:8.78
  for(let i=0;i<=5;i++)add(side*.256*cos(i*pi/5),z-side*.31*sin(i*pi/5))
  for(let i=1;i<10;i++)add(-side*.256,z+side*3.27*i/10)
 }
 const curve=new T.CatmullRomCurve3(path,true)
 const length=curve.getLength()
 return (d,p)=>curve.getPointAt(((d%length)+length)%length/length,p)
}

export function swanFamily(){
 const distance=[5.52,4.91,4.472]
 const swim=distance.map((_,j)=>j),path=channel()
 const birds=swim.map(j=>swan(j))
 const g=new T.BufferGeometry(),index=[],colors=[]
 const steps=14
 for(const j of swim)for(const side of sides)for(let k=0;k<=steps;k++){
  const f=k/steps
  for(let l=0;l<2;l++){
   const i=colors.length/4
   colors.push(.59,.82,1,.185*sin(pi*Math.sqrt(f)))
   if(k&&l)index.push(i-3,i-2,i,i-3,i,i-1)
  }
 }
 const position=new T.Float32BufferAttribute(new Float32Array(3*colors.length/4),3).setUsage(T.DynamicDrawUsage)
 g.setAttribute('position',position)
 g.setAttribute('color',new T.Float32BufferAttribute(colors,4))
 g.setIndex(index);g.userData.merged=true
 const wake=live(mesh(root,g,ripples))
 wake.frustumCulled=false;wake.layers.set(1)
 const p=new T.Vector3(),q=new T.Vector3()
 updates.push(t=>{
  let i=0
  for(const j of swim){
   const d=t*.342+.039*sin(t*2+j)+distance[j]
   path(d,p);path(d+.043,q)
   birds[j](t,p.x,p.z,Math.atan2(q.x-p.x,q.z-p.z))
   const scale=j?.52:1
   // The wake remembers the path behind each bird, even on a tight turn.
   for(const side of sides)for(let k=0;k<=steps;k++){
    const f=k/steps,at=d+scale*(.128-.71*f)
    path(at,p);path(at+.025,q)
    q.sub(p).normalize()
    for(let l=0;l<2;l++){
     const w=side*scale*(.083+.146*f+.012*sin(f*13-t*4+j)+.036*l)
     const x=p.x+w*q.z,z=p.z-w*q.x
     position.setXYZ(i++,x,.076+.007*sin(4.8*z-2*t+1.7*x)+.006*sin(6.4*x-3*z+2.3*t),z)
    }
   }
  }
  position.needsUpdate=true
 })
}

