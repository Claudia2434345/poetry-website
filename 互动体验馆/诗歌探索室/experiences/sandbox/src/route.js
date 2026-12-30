import {swanPosition} from './swan.js'
import {trainX} from './railway.js'
// Coordinates of the four motifs in each city, in guide order.
export const stops=[
 [[0,4.2,0],[-6.16,1.23,1.75],[4.72,1.8,-7.1],[1.49,1.35,8.55]],
 [[0,2.3,0],[-7.44,4,-2.87],[-8.22,.83,11.674],[5.77,1.73,4.87]],
 [[0,4.31,0],[-7.44,2.5,-2.87],[-7.2,2.15,5],[7.68,1.29,10.75]],
 [[0,3.2,0],[5.6,3.11,-2],[5.4,5.83,-7],[1,.45,7.23]],
 [[0,2.35,0],[0,2.75,-6.1],[-8.27,1.94,-.4],[4.84,1.76,11.653]],
 [[0,3.72,0],[-7.964,3,-2.4],[0,1,5.05],[11.84,2.38,-2.5]]
]
// Subject, arrival bearing, arc, elevation, initial and final distance.
const shots=[
 [[0,.33,.94,.38,17,13],[1,1.02,.48,.71,14,11],[2,.15,-.34,.38,12,10]],
 [[0,.35,.73,.39,16,13],[1,.78,.88,.51,14,11],[3,1.87,-.44,.48,13,10]],
 [[0,.724,.43,.22,15.1,12.65],[1,.695,.248,.384,16,14.4],[2,1.18,.51,.43,12,9]],
 [[0,.51,.9,.32,18,14],[1,.18,.66,.29,10,8],[3,.12,.77,.35,11,8]],
 [[0,.23,.97,.31,15,11],[2,1.08,.84,.42,12,10],[1,.48,-.79,.68,16,12]],
 [[0,.27,.71,.26,16,13],[1,.9,.54,.3,14,12],[2,2.06,.28,.5,11,9]]
]
export function shot(era,chapter,u,time){
 const [point,start,sweep,pitch,near,far]=shots[era][chapter]
 const aim=[...stops[era][point]]
 let bearing=start+sweep*u
 if(era===4&&point===1)aim[0]=trainX(time)
 if(era===5&&point===2){
  const turn=time*.17
  aim[0]=5.05*Math.sin(turn)
  aim[2]=5.05*Math.cos(turn)
  bearing+=turn
 }
 return {aim,bearing,elevation:pitch+.11*(1-u),distance:near+(far-near)*u}
}

import {carriagePose} from './carriage.js'
const angles=[
 [[.76,.38,16],[1.18,.92,12],[-.085,.38,10],[.276,.56,11]],
 [[.73,.45,14],[1.06,.51,16],[.46,.41,10],[1.56,.53,11]],
 [[.83,.138,10.42],[.724,.387,15.8],[.85,.46,12],[.62,.56,15]],
 [[.68,.39,15],[.83,.30,10.2],[.75,.38,16],[.32,.48,9]],
 [[.6,.43,12],[.36,.68,14],[1.39,.55,12],[.29,.458,12]],
 [[.46,.27,15.46],[1.08,.48,13],[0,.33,10],[1.09,.32,13]]
]
export const rear=[
 [-13,3.46,-13],[-13,5.05,-13],[-13,2.45,-13],[-12.79,4.1,-12.79],[-13,3.49,-13],[-11.39,4.41,-11.39]
]
export function closeup(i,id,t,elapsed){
 if(id===6){
  // Keep the lens above the near bank and its lamp as the family turns back.
  const rise=Math.max(0,Math.min(1,(swanPosition[0]-.96)*2.4))
  const bank=rise*rise*(3-2*rise)
  const bend=Math.max(0,Math.min(1,(swanPosition[2]-8.64)*.72))
  const bearing=.657+.41*bend*bend*(3-2*bend)+.089*Math.sin(elapsed*.39)
  return {aim:swanPosition,bearing,elevation:.458+.32*bank,distance:3.14}
 }
 if(id===-1){
  if(i===3){
   const u=.5+.5*Math.sin(elapsed*.269-.76)
   return {aim:[1.02,.43,6.42+4.19*u],bearing:.32+.37*u,elevation:.46+.16*u,distance:9.73-2.58*u}
  }
  if(i===5){
   const turn=t*.17
   return {aim:[5.05*Math.sin(turn),1.15,5.05*Math.cos(turn)],bearing:turn+Math.PI-.92,elevation:.46,distance:8.91}
  }
  const aim=carriagePose(t)
  return {aim,bearing:Math.atan2(aim[0],aim[2])+2.21+.115*Math.sin(.24*elapsed),elevation:.469+.084*Math.sin(.16*elapsed),distance:5.79+.39*Math.sin(elapsed*.34)}
 }
 let [bearing,elevation,distance]=angles[i][id]
 const aim=stops[i][id].slice()
 if(i===4&&id===1)aim[0]=trainX(t)
 if(i===5&&id===2)return closeup(5,-1,t,elapsed)
 if(i===2&&id===3)aim.splice(0,3,7.65,1.027,10.73)
 return {aim,bearing,elevation,distance}
}
