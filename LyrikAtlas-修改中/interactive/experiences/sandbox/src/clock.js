import {group,box,cyl,ring,orb,sheet,canvas,flat,live,updates,sin,cos,pi,tau} from './core.js'
const iron=0x262735,brass=0xb18a59,pewter=0x545263
const filament=flat(0xffe7ba),porcelain=flat(0xffecc7)
const posters=['reel','mouth','glass','eye','notes','mask'].map((icon,i)=>{
 const tex=canvas(256,320,c=>{
  const paper=['#25233e','#e6c2a2','#433342','#bac4c2','#30203c','#843757'][i]
  const ink=['#eddfbb','#ac215c','#ffdeb0','#31223a','#ffc09b','#f4c997'][i]
  c.fillStyle=paper;c.fillRect(0,0,256,320)
  c.lineWidth=4;c.strokeStyle=ink;c.strokeRect(8,8,240,304)
  c.translate(128,160)
  const path=(d,color=ink)=>{c.fillStyle=color;c.fill(new Path2D(d))}
  const disc=(x,y,r,col=ink)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
  if(icon==='reel'){
   path('M-26 45 Q-15 117 85 111 Q-7 89 4 45')
   disc(0,-9,83)
   for(let j=0;j<6;j++)disc(53*sin(j*pi/3),53*cos(j*pi/3)-9,18,paper)
   disc(0,-9,10,paper)
  }else if(icon==='mouth'){
   path('M-94 0 Q-29 -69 0 -36 Q24 -68 94 0 Q0 11 -94 0 M-91 5 Q0 103 91 5 Q0 16 -91 5')
  }else if(icon==='glass'){
   path('M-71 -99 H71 L6 4 V90 L53 102 H-53 L-6 90 V4 Z')
   path('M-58 -91 H58 L0 -3 Z',paper)
   path('M-46 -74 H46 L0 -3 Z','#dc425e')
   path('M26 -72 L52 -122 H81 V-116 H57 L31 -72')
  }else if(icon==='eye'){
   path('M-104 0 Q0 -112 104 0 Q0 112 -104 0')
   path('M-86 0 Q0 -88 86 0 Q0 88 -86 0','#fdf1cf')
   disc(0,0,42,'#488793');disc(0,0,21);disc(10,-14,6,'#fffcea')
  }else if(icon==='notes'){
   path('M-61 56 V-61 L72 -102 V39 H59 V-64 L-48 -32 V56')
   disc(-81,64,26);disc(46,44,26)
  }else{
   path('M-74 -95 Q0 -67 74 -95 Q78 55 0 101 Q-78 64 -74 -95')
   path('M-57 -28 Q-32 -33 -13 -8 Q-55 -6 -57 -28 M57 -28 Q32 -33 13 -8 Q55 -6 57 -28 M-38 27 Q0 53 38 27 Q0 85 -38 27',paper)
  }
 })
 return flat(0xffffff,{map:tex})
})
export function clockTower(g){
 const tier=(y,r,h,c)=>cyl(g,c,0,y,0,r,h,r,64)
 tier(2.25,1.021,3.62,iron)
 for(const [y,r,h,c] of [[.6,1.29,.16,iron],[.731,1.19,.1,pewter],[1.19,1.17,.16,iron],
 [1.29,1.17,.04,filament],[1.35,1.14,.07,brass],[3.94,1.14,.09,pewter],[4.04,1.21,.126,iron],
 [4.136,1.25,.058,filament],[4.20,1.23,.08,brass],[4.3,1.16,.13,iron],[4.38,1.13,.028,filament]])tier(y,r,h,c)
 for(let j=0;j<8;j++){
  const f=group(g,0,0,0,j*pi/4)
  box(f,pewter,0,2.635,1.011,.838,2.56,.096,0,.018)
  box(f,iron,.414,2.635,1.031,.051,2.57,.092)
  for(let i=0;i<3;i++){
   const y=3.478-.835*i
   box(f,iron,0,y,1.068,.739,.833,.074,0,.019)
   sheet(f,posters[(i+[0,3,1,4,2,5,3,5][j])%6],0,y,1.108,.672,.778)
  }
  box(f,iron,0,.92,1.09,.807,.51,.16)
  if(j===0){
   box(f,0x171420,0,.929,1.177,.469,.493,.041)
   box(f,filament,0,1.144,1.206,.444,.024,.038)
   for(let i=0;i<4;i++)box(f,pewter,0,.6+.059*i,1.447-i*.082,.54,.071,.156)
  }else sheet(f,posters[(j+1)%6],0,.922,1.176,.388,.446)
 }
 const housing=group(g,0,5.15,0)
 const drum=(z,r,d,c)=>{cyl(housing,c,0,0,z,r,d,r,80).rotation.x=pi/2}
 drum(0,.79,.622,iron)
 for(const s of [-1,1]){
  const face=group(housing,0,0,.315*s,s<0?pi:0)
  for(const [r,t,c] of [[.768,.024,pewter],[.718,.017,porcelain],[.663,.044,iron],[.603,.015,brass]])ring(face,c,0,0,.02,r,t,0,0,tau,80)
  cyl(face,porcelain,0,0,.005,.607,.025,.607,72).rotation.x=pi/2
  for(let k=0;k<60;k++){
   const a=k*tau/60,long=k%5===0,r=long?.511:.551
   box(face,iron,r*sin(a),r*cos(a),.023,long?.019:.008,long?.115:.043,.011).rotation.z=-a
  }
  const hand=(len,w,z)=>{
   const h=live(group(face,0,0,z))
   box(h,iron,0,len*.395,0,w,len,.016)
   return h
  }
  const minute=hand(.523,.031,.054),hour=hand(.398,.043,.035)
  orb(face,brass,0,0,.075,.058,.058,.021,18)
  updates.push(t=>{minute.rotation.z=-1.05-t*.035;hour.rotation.z=.98-t*.035/12})
 }
 for(let i=0;i<3;i++)tier(5.958+.061*i,.162-.046*i,.077,iron)
}
