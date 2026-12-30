// Clothing and joints are measured in centimetres. The resulting crowd is
// skinned as one mesh, including the depth and mirror passes.
import {T,root,group,mesh,geom,box,rod,orb,ao,cos,sin,pi,tau,live,updates,batch,smooth} from './core.js'
const ink=0x28212a, shoe=0x342426, linen=0xffeacf, brass=0xc38d48
const fabrics=[
 [0x74232d,0x4b3c4e,0x3f605f,0x944331,0xbf8650,0x512739],
 [0x355571,0x817361,0x496860,0xc09054,0x874434,0x3a5362],
 [0x6e4739,0x5f696b,0x48414c,0xce7656,0xf2d6a5,0x7f9992],
 [0x5e5060,0x3f5674,0x544241,0x994332,0x648d98,0x794d61],
 [0x59453a,0x37404c,0x656260,0x794139,0x6a714e,0x445765],
 [0x342c41,0x353a48,0x4b3738,0x683558,0x316174,0x8a4443]
]
// A closed ribbon of sections. Subtle pleats grow towards the hem.
function tailor(g,c,rows,n=10,pleat=0){
 const xyz=[],ix=[]
 rows.forEach(([y,w,d,z=0],j)=>{
  for(let k=0;k<n;k++){
   const a=k*tau/n,h=1+(k%2?1:-1)*pleat*(1-j/(rows.length-1))
   const i=j*n+k,b=j*n+(k+1)%n
   xyz.push(w*h*sin(a),y,z+d*h*cos(a))
   if(j)ix.push(i-n,b-n,i,b-n,b,i)
  }
 })
 return mesh(g,geom(xyz,ix),c)
}
const oval=(g,c,x,y,z,a,b,d)=>orb(g,c,x,y,z,a,b,d,7)
function joint(g,x=0,y=0,z=0){
 const b=new T.Bone()
 b.position.set(x,y,z)
 g.add(b)
 return b
}
function parasol(g,c){
 const h=joint(g,17,121,23)
 h.rotation.x=-.19;h.rotation.z=.14
 rod(h,shoe,[0,-12,0],[0,108,0],1.12,.92,6)
 const canopy=group(h,0,72,0)
 tailor(canopy,c,[[0,0,0],[0,72,72],[10,62,62],[19,44,44],[26,21,21],[28,1,1]],32,.015)
 for(let j=0;j<8;j++){
  const a=j*tau/8
  const at=(r,y)=>[r*sin(a),y,r*cos(a)]
  rod(canopy,ink,[0,-13,0],at(47,-.3),.65,.5,4)
  rod(canopy,ink,at(47,-.3),at(72,-.7),.7,.52,4)
  rod(canopy,ink,at(72,-.7),at(62,10),.83,.62,5)
  rod(canopy,ink,at(62,10),at(44,19),.62,.53,5)
  rod(canopy,ink,at(44,19),at(21,26),.53,.47,5)
  oval(canopy,brass,...at(72,-.7),1.23,1.67,1.23)
 }
 oval(h,brass,0,102,0,2,3,2)
 return h
}
function inhabit(actor,era,i,pose,path){
 const gown=pose.includes('f'),read=pose.includes('r'),umbrella=pose.includes('u'),walk=pose.includes('w')
 const early=era<3
 const cloth=fabrics[era][(i%3)+(gown?3:0)]
 const vest=gown?cloth:[0xc99757,0x765234,0x7b8483][i%3]
 const skin=[0xd59469,0xf5c59a,0xedb087,0xb7754d][(i+era)%4]
 const hair=early&&!gown&&i%2?0xc7b5a1:[0x553224,0x9c633d,0x372320][i%3]
 const side=i%2?1:-1
 const spine=joint(actor,0,87,0),parent=group(spine,0,-87,0)
 const head=joint(parent,0,151,1)
 const pitch=read?.49:pose.includes('a')?-.31:.04
 const yaw=read?-.12:walk?.09:side*.24
 tailor(head,skin,[[0,3,3,5],[3,7,8,2],[10,9,10],[18,8,9],[21,2,3]])
 oval(head,skin,0,9,10,1.6,2.7,2.3)
 oval(head,hair,0,12,-4,10,12,9)
 oval(head,hair,0,18,1,10,6,10)
 for(const s of [-1,1]){
  oval(head,skin,s*8.55,9,-.25,1.48,2.45,1.73)
  oval(head,shoe,s*3.57,10.8,9.08,.98,.68,.56)
  rod(head,hair,[s*1.98,12.6,9.58],[s*5.47,12.9,7.42],.51,.31,4)
  oval(head,hair,s*7.5,15,3.12,2.42,4.71,3.86)
 }
 oval(head,0x9c5346,0,4.75,10.06,2.41,.53,.46)
 if(gown||early){
  oval(head,hair,0,7,-12,6,7,6)
  if(era<2&&!gown)oval(head,hair,0,-1,-12,4,11,4)
 }
 if(!gown&&(!early||i%3!==1)){
  const high=era===4||era===3&&i%2
  const brim=era===0?21:early?17:14
  const hat=group(head,0,18,0)
  hat.rotation.z=side*.07
  tailor(hat,ink,[[0,0,0],[0,brim,brim],[1.8,brim,brim],[2,10.5,10.5],[high?20:10,high?11:9,high?11:9],[high?21:12,0,0]],12)
  tailor(hat,early?brass:0x5a4951,[[2,10.9,10.9],[4,10.8,10.8]])
 }else if(gown&&(era>=4||i%3===0)){
  const hat=group(head,0,16,0)
  hat.rotation.z=-.16
  tailor(hat,era===5?cloth:0xcb9f68,[[0,0,0],[0,19,19],[2,18,18],[3,11,12],[10,9,10],[12,0,0]],12)
  oval(hat,linen,9,5,7,3,4,3)
 }
 const pants=early?0xab926f:0x39353a
 const limbs=[]
 for(const s of [-1,1]){
  if(walk){
   const thigh=joint(actor,s*8,87,0),shin=joint(thigh,0,-42,0),ankle=joint(shin,0,-41,0)
   if(!gown){
    rod(thigh,pants,[0,0,0],[0,-42,0],9.6,7.2,8)
    oval(shin,pants,0,0,0,7.25,7.2,7.25)
   }
   // The skirt hides the thigh but the stocking shows when the hem swings.
   rod(shin,early||gown?0xe5d5ba:pants,[0,0,0],[0,-41,0],7.1,5.2,8)
   const boot=group(ankle,0,0,0,s*.08)
   oval(boot,shoe,0,-1.53,4.3,6.28,4.4,12)
   oval(boot,ink,0,-4,4.2,6.13,2,12.12)
   limbs.push({thigh,shin,ankle,s})
  }else{
   const x=s*9,z=s*side*4,knee=[x,46,.53*z+4],ankle=[x,6,z]
   if(!gown){
    rod(actor,pants,[s*8,87,0],knee,10,7.6,7)
    rod(actor,early?0xe5d5ba:pants,knee,ankle,7.1,5.2,7)
   }
   oval(actor,shoe,x,4.57,z+4,6.5,4.6,12).rotation.y=s*.17
  }
 }
 const skirt=gown&&walk?joint(parent,0,94,0):null
 if(gown){
  const hem=[41,39,29,34,32,22][era]
  const drape=skirt?group(skirt,0,-94,0):parent
  const drop=walk?10:6
  tailor(drape,cloth,[[drop,0,0],[drop,hem,hem*.89,-4],[19,hem*.95,hem*.84,-4],[72,21,17,-2],[99,13,11]],24,.081)
  tailor(drape,era===5?shoe:0xd2ad74,[[drop+.8,hem*1.01,hem*.9,-4],[drop+2.7,hem*.998,hem*.89,-4]],24,.067)
 }else{
  const y=era===5?42:era===0?61:55
  tailor(parent,cloth,[[y,0,0,-9],[y,24,15,-9],[82,21,14,-4],[106,16,12]],12,.039)
  tailor(parent,vest,[[86,12,6,9],[113,10,6,10],[141,10,5,9]])
 }
 tailor(parent,cloth,[[82,20,14],[99,gown?13:17,11],[123,19,14,1],[135,22,12],[143,16,10],[146,6,6]])
 tailor(parent,skin,[[143,7,6],[156,6,6]])
 tailor(parent,linen,[[136,12,11,2],[144,era===0?18:10,11],[148,8,9]])
 oval(parent,gown?brass:linen,0,135,13,4,7,3)
 if(!gown)for(const y of [93,104,115,126])oval(parent,brass,0,y,16,1.45,1.45,1.2)
 if(!gown)for(const s of [-1,1]){
  rod(parent,cloth,[s*13,139,8],[s*6,113,15],3.48,1.32,5)
  oval(parent,linen,6*s,141,11,4.3,2.8,2.77).rotation.z=s*.29
 }
 const arms=[]
 for(const s of [-1,1]){
  const raised=umbrella&&s>0,speaks=pose.includes('t')&&s===side
  const shoulder=[s*16,134,0],elbow=[24*s,106,read||raised?5:-3]
  const hand=read?[s*16,114,31]:raised?[17,121,23]:speaks?[s*17,116,26]:[s*24,78,8]
  const cuff=hand.map((a,j)=>a*.82+elbow[j]*.18)
  const pivot=(walk&&!raised||speaks)?joint(parent,...shoulder):null
  const sleeve=pivot?group(pivot,-s*16,-134,0):parent
  rod(sleeve,cloth,shoulder,elbow,8,6.5,7)
  oval(sleeve,cloth,...elbow,6.55,6.53,6.53)
  rod(sleeve,cloth,elbow,cuff,6.6,5.5,7)
  rod(sleeve,linen,cuff,hand,5.6,4.1,6)
  oval(sleeve,skin,...hand,4.1,5.4,4.6)
  let bag
  if(s<0&&pose.includes('b')){
   bag=joint(sleeve,...hand)
   rod(bag,shoe,[0,0,0],[0,-10,0],1.9)
   box(bag,0x88462a,0,-18,0,10,21,32)
   box(bag,brass,-5,-15,0,1,3,5)
  }
  if(pivot)arms.push({s,pivot,speaks,bag})
 }
 if(read){
  const book=group(parent,0,115,30)
  book.rotation.x=-.53
  for(const s of [-1,1]){
   const page=group(book)
   page.rotation.z=.26*s
   box(page,0x84392d,s*9,0,0,18,1.9,23)
   box(page,linen,s*9,2,0,17,2.2,22)
   for(let j=0;j<7;j++)box(page,0x74605a,s*8.9,3.13,6.7-2.2*j,j===6?7:11.7,.16,.47)
  }
 }
 const canopy=umbrella?parasol(parent,[0x5b4257,0x304368,0x633143,0x3b3a47][i%4]):null
 const phase=i*2.399+era*.79
 return t=>{
  const now=t*(.83+.21*sin(phase))+phase
  const breath=sin(now*1.72)
  const glance=smooth(.26,.96,sin(now*.84))
  const gesture=glance*sin(now*4.71)
  const swing=walk?path(t,limbs,spine):0
  spine.rotation.set((walk?.066:read?.045:0)+.014*breath,
    .097*swing+.047*sin(now)+.09*gesture,.012*cos(now*1.31)+.022*swing)
  if(skirt)skirt.rotation.set(.047+.042*swing,.074*swing,-.031*swing)
  head.rotation.set(pitch+.043*sin(now*1.87)+.073*gesture-(read?.56:.14)*glance,
    yaw+.114*sin(now*.98)+.23*side*glance-.057*swing,.036*cos(now*.67))
  for(const {s,pivot,speaks,bag} of arms){
   const a=speaks?.19*gesture+.24*glance:s*(bag?.17:.31)*swing
   pivot.rotation.x=a
   if(speaks)pivot.rotation.y=s*(.22*gesture+.12*glance)
   if(bag)bag.rotation.x=-a*.71+.04*breath
  }
  if(canopy)canopy.rotation.set(-.19+.044*breath-.034*swing,.081*sin(now),.14+.043*cos(.79*now))
 }
}

// Local +Z faces forward. All paths stay on one level. Arc speeds are signed,
// and identical on the same lane so a whole group can walk indefinitely.
function arc(angle,r,speed,pose='w'){
 return [r*sin(angle),r*cos(angle),angle+Math.sign(speed)*pi/2,pose,.054,{angle,r,speed}]
}
function street(x,z,endX,endZ,pose='w',floor=0){
 return [x,z,Math.atan2(endX-x,endZ-z),pose,floor,{length:Math.hypot(endX-x,endZ-z)}]
}
// f skirt, w stride, r reading, t speaking, a looking up, b case, u umbrella.
// The coach runs at 3.35 with its passengers on the inside of the park lamps.
// Keep umbrellas clear of the tram's wider corners and overhead pickup.
const corners=[
 [
  [1.10,2.17,-2.64,'a'],[1.84,1.56,-2.03,'fa'],arc(.52,2.79,-.419),[-.9,-2.24,.14,'f'],
  arc(1.32,4.01,.461),[4.97,1.86,-2.44,'ft'],[-2.61,4.77,.68,'r'],street(-1.96,5.61,3.84,5.61,'fw'),
  [3.92,-7.23,.69,'t',.607],[5.24,-7.39,-.78,'ft',.607],[4.22,-5.36,2.83,'a'],[4.82,-5.18,3,'fa'],[5.43,-5.51,-2.9,'a'],
  [2.09,12.12,2.87,'r'],street(-5.34,10.51,3.26,10.51,'fw',-.002),street(13.48,-4.97,13.48,1.53,'w',-.002),[-11.05,5.72,1.16,'f',.022]
 ],
 [
  [-1.83,1.6,2.43,'a'],[-2.23,.92,1.68,'fa'],[2.42,-.27,-1.38,'r'],arc(.37,2.79,.365,'fw'),
  arc(1.87,4.01,-.437),[-2.52,4.52,.92,'t'],[-1.84,4.98,-2.17,'f'],street(-1.44,5.66,3.66,5.66),
  [-4.27,-2.11,.87,'a'],[-3.96,-1.71,-2.05,'f'],arc(-2.59,2.79,.365),
  street(-3.02,10.36,.63,10.36,'fw',-.002),[4.51,13.46,3.05,'r'],street(-10.42,12.64,-4.75,12.64,'w',-.002),[7.88,12.91,-2.72,'f'],
  [13.09,3.42,-1.57,'r'],street(11.56,-.32,11.56,9.08,'w',-.002)
 ],
 [
  arc(.42,4.01,-.412),[4.89,2.65,-1.84,'t'],[4.28,2.44,1.03,'f'],[-2.56,3.83,2.65,'fa'],
  [-2.13,4.34,2.31,'a'],[2.19,4.65,1.19,'t'],[2.98,4.91,-1.74,'f'],
  street(4.94,-3.49,4.94,1.91),[-4.25,-2.52,.82,'a'],[-3.92,-2.25,-2.06,'f'],arc(-2.34,4.01,-.412),
  street(-4.13,5.41,2.26,5.41,'fw'),[-1.74,12.31,2.87,'r'],[1.21,12.47,-2.66,'f'],[1.74,12.95,-2.29,'t'],
  street(10.32,-.24,10.32,6.86,'w',-.002),[9.89,1.43,-1.82,'r'],street(13.57,-6.85,13.57,.03,'fw',-.002)
 ],
 [
  [-2.28,1.23,2.16,'fa'],[-2.73,.74,1.95,'a'],[1.81,2.13,-2.68,'a'],[2.38,1.58,-2.32,'fa'],
  arc(.09,3.44,.391),[-3.91,2.89,2.27,'r'],arc(2.4,3.44,.391),arc(-1.94,3.44,.391,'fw'),
  [3.72,-1.26,2.02,'fa'],[4.15,-.64,2.33,'a'],[.61,7.43,.41,'f',.631],[1.39,7.41,-.57,'a',.635],
  [-.41,6.95,pi/2,'w',.36,{length:2.86,bridge:true}],[3.75,5.93,1.03,'r'],street(3.99,9.63,9.01,9.63)
 ],
 [
  arc(.51,2.79,.452),[2.36,.53,-1.88,'fa'],[2.45,-.19,-1.28,'a'],arc(-2.33,2.79,.452,'wb'),
  [4.21,1.24,2.76,'b'],street(-4.93,-2.52,-4.93,.26,'fw'),[2.42,4.42,-1.75,'r'],[-3.96,-3.05,-.66,'b'],
  arc(1.39,4.01,-.481),[-5.47,.74,-1.54,'t'],[-6.16,.89,1.96,'f'],street(-4.29,5.62,5.21,5.62,'fw'),
  [6.88,13.54,-2.78,'r'],street(-.38,13.46,3.06,13.46,'wb',-.002),street(-4.42,10.24,-2.34,10.24,'fw',-.002),street(-9.41,13.56,-5.86,13.56,'w',-.002),
  [12.43,6.55,.16,'b'],[11.93,-2.44,-1.24,'f']
 ],
 [
  [-1.29,2.22,1.23,'u'],[-.55,2.55,-1.92,'f'],[2.39,1.11,-1.98,'a'],[2.51,.57,-1.7,'fa'],
  arc(-1.95,3.22,-.505),arc(.51,3.89,.484,'uw'),arc(2.36,3.22,-.505,'wb'),arc(.24,3.22,-.505,'fw'),
  [-5.63,2.97,-.47,'fu'],street(-3.74,6.36,3.46,6.36),arc(-2.36,3.89,.484,'fuw'),[6.39,4.25,-2.48,'f'],
  street(6.29,-3.68,6.29,3.51,'wb'),[9.07,10.44,-.57,'fu'],[10.91,12.98,3.12,'r'],[7.49,13.07,3.1,'f'],
  street(-4.17,10.28,4.67,10.28,'uwb',-.002),street(5.45,10.29,8.27,10.29,'fw',-.002),[13.18,.83,-2.39,'u'],[-11.02,3.02,.32,'u',.022]
 ]
]

// A step transfers one foot between two fixed ground contacts. Smooth the
// body's speed only at the first and last *half* step of a street crossing.
function stroll(actor,shadow,route,i,skirt){
 const {x,z}=actor.position,bearing=actor.rotation.y,scale=actor.scale.x
 const {r,speed,angle,length,bridge}=route
 const stride=scale*(skirt?48:55)
 const steps=r?Infinity:Math.round(length/stride)
 const pitch=r?stride:length/steps
 const cadence=r?Math.abs(speed)/pitch:1.74+.17*sin(i*4.7)
 const pause=2.07+.18*sin(i)
 const pass=(steps+1)/cadence+pause
 const stance=n=>n<=0?0:n>=3?4:n+.5
 const phase=r?i*.327:(.24+.19*cos(i*2.3))*pass
 return function move(t,limbs,spine){
  let p=2+(t+phase)*cadence,turn=0,reverse=false
  if(r){
   const a=angle+t*speed/r
   actor.position.x=r*sin(a)
   actor.position.z=r*cos(a)
   actor.rotation.y=bearing+t*speed/r
  }else{
   const now=(t+phase)%(2*pass),back=now>=pass
   const elapsed=now%pass
   reverse=back
   p=Math.min(steps+1,elapsed*cadence)
   const d=p<1?p*p*.5:p>steps?steps-.5*(steps+1-p)**2:p-.5
   const travel=pitch*(back?steps-d:d)
   actor.position.x=x+sin(bearing)*travel
   actor.position.z=z+cos(bearing)*travel
   turn=smooth(.31,1.55,elapsed-(steps+1)/cadence)
   actor.rotation.y=bearing+pi*(back?1-turn:turn)
  }
  if(bridge){
   const u=actor.position.x-1.02
   actor.position.y=.652-.143*u*u
   shadow.position.y=actor.position.y+.006
   shadow.rotation.set(-pi/2,0,Math.atan(-.286*u),'ZXY')
  }
  shadow.position.x=actor.position.x
  shadow.position.z=actor.position.z
  const n=Math.floor(p),u=p-n,parity=n%2?-1:1
  const active=Math.min(1,p,steps+1-p)
  const bounce=sin(pi*u)**2
  let hip=87+active*(-4.55+5.16*bounce)
  for(const leg of limbs){
   const {s}=leg
   const swinging=parity===s
   const reach=swinging?smooth(0,1,u):0
   let dz=.5-u
   if(n===0)dz=-.5*u*u
   if(n===steps)dz=.5*(1-u)**2
   if(swinging)dz+=reach*(n===steps?0:1)-(1-reach)*(n===0?0:1)
   dz=p>=steps+1?0:dz*pitch/scale
   const lift=swinging?bounce:0
   let x=s*8,yaw=0,h=6+9.6*lift,tilt=0
   if(r){
    // The outside shoe covers the larger arc. A planted foot retains its
    // world orientation while the hips continue to turn around the square.
    yaw=Math.sign(speed)*dz*scale/r
    const lateral=Math.sign(speed)*r/scale-x
    dz=lateral*sin(yaw)
    x+=lateral*(1-cos(yaw))
   }else if(turn>0&&turn<1){
    const step=Math.floor(turn*4),v=turn*4-step
    const swing=(step%2?-1:1)===s
    const target=swing?stance(step-1)*(1-smooth(0,1,v))+stance(step+1)*smooth(0,1,v):stance(step)
    yaw=(target-4*turn)*pi*.25*(reverse?-1:1)
    if(swing)h+=5.6*sin(pi*v)**2
    dz=-x*sin(yaw)
    x*=cos(yaw)
   }
   if(bridge){
    // Match the arched paving at each boot, even while turning at a parapet.
    const heading=actor.rotation.y
    const u=actor.position.x-1.02+scale*(dz*sin(heading)+x*cos(heading))
    h+=(.652-.143*u*u-actor.position.y)/scale
    tilt=Math.atan(.286*u*sin(heading+yaw))
    hip=Math.min(hip,h+Math.sqrt(82.95**2-dz*dz))
   }
   leg.thigh.position.x=x
   leg.ankle.rotation.y=yaw
   leg.h=h
   leg.dz=dz
   leg.pitch=tilt+.38*sin(tau*u)*lift
  }
  spine.position.y=hip
  for(const {thigh,shin,ankle,h,dz,pitch} of limbs){
   const dy=hip-h
   // Two-link sagittal IK. Solve down from the pelvis, then cancel both
   // rotations at the ankle so the sole stays level through the loaded step.
   const d=Math.hypot(dy,dz),a=Math.atan2(dz,dy)
   const b=Math.acos(Math.min(1,(d*d+83)/(84*d)))
   const c=Math.acos(Math.min(1,(d*d-83)/(82*d)))
   thigh.position.y=hip
   thigh.rotation.x=-a-b
   shin.rotation.x=b+c
   ankle.rotation.x=a-c+pitch
  }
  return -cos(pi*p)*active
 }
}

// All wardrobe pieces are solid colors. Record their joint ranges in the same
// depth-first order used by batch(), then bind the merged geometry once.
function bindCrowd(wardrobe){
 const bones=[],ranges=[]
 let count=0
 function walk(node,id){
  if(node.isBone)id=bones.push(node)-1
  if(node.isMesh){
   count+=node.geometry.attributes.position.count
   ranges.push([id,count])
  }else for(const child of node.children)walk(child,id)
 }
 walk(wardrobe)
 batch(wardrobe)
 const merged=wardrobe.children.find(o=>o.isMesh)
 merged.removeFromParent()
 const {geometry,material}=merged
 const indices=new Uint16Array(count*4),weights=new Uint8Array(count*4)
 let vertex=0
 for(const [id,end] of ranges){
  for(;vertex<end;vertex++){
   indices[vertex*4]=id
   weights[vertex*4]=1
  }
 }
 geometry.setAttribute('skinIndex',new T.BufferAttribute(indices,4))
 geometry.setAttribute('skinWeight',new T.BufferAttribute(weights,4))
 const crowd=live(new T.SkinnedMesh(geometry,material))
 crowd.castShadow=true
 crowd.receiveShadow=true
 crowd.boundingSphere=new T.Sphere(new T.Vector3(),22)
 crowd.add(wardrobe)
 crowd.bind(new T.Skeleton(bones))
 geometry.addEventListener('dispose',()=>crowd.skeleton.dispose())
 root.add(crowd)
}
export function citizens(era){
 const wardrobe=new T.Group(),animators=[],moving=[]
 corners[era].forEach(([x,z,bearing,pose,y,route],i)=>{
  const radius=Math.hypot(x,z)
  const floor=y??(radius<4.61?.054:radius<4.82?.04:0)
  const actor=joint(wardrobe,x,floor,z)
  actor.name='citizen'+i
  actor.rotation.y=bearing
  const size=(pose.includes('f')?.00376:.00403)*(1+.044*sin(4.89*i+era))
  actor.scale.setScalar(size)
  const shadow=ao(root,x,floor,z,.53,.53,bearing)
  if(route){
   shadow.removeFromParent()
   moving.push(shadow)
  }
  const path=route?stroll(actor,shadow,route,i,pose.includes('f')):null
  animators.push(inhabit(actor,era,i,pose,path))
 })
 bindCrowd(wardrobe)
 const {geometry,material}=moving[0]
 const contacts=live(new T.InstancedMesh(geometry,material,moving.length))
 contacts.instanceMatrix.setUsage(T.DynamicDrawUsage)
 contacts.frustumCulled=false
 root.add(contacts)
 updates.push(t=>{
  for(const animate of animators)animate(t)
  for(let i=0;i<moving.length;i++){
   moving[i].updateMatrix()
   contacts.setMatrixAt(i,moving[i].matrix)
  }
  contacts.instanceMatrix.needsUpdate=true
 })
}
