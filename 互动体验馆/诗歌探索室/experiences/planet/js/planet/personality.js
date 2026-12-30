// 百分位整数，直接采用给定归一化表，避免浮点舍入。
export const cities=[1,2,4,5,7,8,10];
const scores=[
[[67,-100,33],[67,100,-67],[-133,0,33]],
[[0,67,133],[0,67,-67],[0,-133,-67]],
[[0,67,-67],[0,-133,-67],[0,67,133]],
[[0,67,67],[-100,-133,-33],[100,67,-33]],
[[-33,-100,-33],[67,0,67],[-33,100,-33]],
[[-33,67,33],[-33,-133,33],[67,67,-67]],
[[-33,-100,0],[-33,100,0],[67,0,0]]
];
export const types=[
['守灯人','Der Lampenwärter','你把春天收进抽屉，只在自己点灯时打开。'],
['校勘者','Der Philologe','你先怀疑，再收藏；连怀念都要核对过出处。'],
['拾遗者','Der Sammler','别人往前走，你回头把消逝的东西一件件捡起来。'],
['编年史家','Der Chronist','你记录一切，却不轻易相信记录。'],
['候鸟','Der Wartende','你在门前等一个还没到的季节，等得很安静。'],
['守夜人','Der Nachtwächter','黑暗里你不闭眼，也不喊叫。'],
['报春者','Der Bote','你听见布谷鸟就先动身，还顺手拉上别人。'],
['寓言家','Der Fabeldichter','你从故事里取走教训，把故事留在原地。']
];
export function result(visited,answers){
 if(visited.size!==12||!Array.from({length:12},(_,i)=>visited.has(i)).every(Boolean))return null;
 const sums=[0,0,0];
 for(const [q,city] of cities.entries()){
  const a=answers.get(city);
  if(![0,1,2].includes(a))return null;
  scores[q][a].forEach((v,j)=>sums[j]+=v);
 }
 return sums.reduce((index,v)=>index*2+Number(v<0),0);
}
