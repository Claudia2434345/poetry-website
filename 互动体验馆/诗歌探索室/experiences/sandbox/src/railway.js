import {root,group as G,box as B,rod,cyl as C,ring,hearth,live,updates,pi,tau,sin,cos} from './core.js'
const iron=0x343239,brass=0xc28b48,timber=0x65332a,lit=hearth(0xf6b767)
// A short terminus-to-terminus run with a brief rest for reversing at either end.
export function trainX(t){
 const a=sin(t*.197-.16)
 return 1.22+9.31*a*(1.36-.36*a*a)
}
export function viaduct(){
 const base=G(root,0,0,-6.1)
 B(base,0x58423b,0,1.51,0,27.4,.166,1.54)
 for(let k=-3;k<=3;k++){
  const x=k*3.83
  B(base,0x846b5c,x,.413,0,.569,1.63,1.36)
  B(base,0xb39c86,x,1.105,0,.723,.214,1.52)
  B(base,iron,x,1.323,0,.617,.253,1.46)
 }
 for(const s of [-1,1]){
  const g=G(base,0,0,s*.715)
  B(g,iron,0,1.399,0,27.34,.217,.115)
  B(g,iron,0,1.957,0,27.32,.047,.036)
  B(g,brass,0,1.828,0,27.32,.019,.023)
  for(let i=-35;i<=35;i++)B(g,iron,i*.386,1.786,0,.029,.398,.028)
  for(let k=-3;k<3;k++){
   const u=(k+.5)*3.83
   const arc=x=>1.216-.341*x*x
   for(let j=-6;j<6;j++){
    const x=j*.294
    rod(g,iron,[u+x,arc(x),0],[u+x+.294,arc(x+.294),0],.072,.072,6)
    B(g,iron,u+x,(arc(x)+1.37)*.5,0,.036,1.37-arc(x),.067)
   }
  }
 }
}
export function passenger(p){
 const g=G(p,-3.285,.14,0)
 B(g,iron,0,.33,0,3.06,.193,1.12)
 B(g,timber,0,.885,0,2.897,.99,1.061)
 B(g,iron,0,1.466,0,3.1,.16,1.243,0,.067)
 B(g,iron,0,1.584,0,2.627,.132,.75)
 B(g,iron,1.532,.36,0,.694,.1,.225)
 for(const s of [-1,1]){
  for(const y of [.674,1.328])B(g,brass,0,y,s*.543,2.895,.025,.031)
  for(let k=-3;k<=3;k++){
   B(g,lit,.403*k,1.061,s*.54,.304,.397,.027)
   B(g,timber,.403*k,1.145,s*.564,.318,.032,.023)
  }
  for(const x of [-1.043,1.043]){
   const wheel=live(G(g,x,.249,s*.464))
   ring(wheel,iron,0,0,0,.229,.048,0,0,tau,20)
   for(let j=0;j<5;j++)B(wheel,iron,0,0,0,.035,.426,.048).rotation.z=j*pi/5
   C(wheel,brass,0,0,0,.073,.103).rotation.x=pi/2
   updates.push(t=>wheel.rotation.z=-trainX(t)/.249)
  }
 }
}
