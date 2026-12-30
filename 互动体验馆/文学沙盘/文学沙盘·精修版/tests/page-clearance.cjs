// Exercise the real turnPage vertex callback across a complete 16-second cycle.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const source=fs.readFileSync(require('node:path').join(__dirname,'../src/movement.js'),'utf8')
const code=source.slice(source.indexOf('export function turnPage('),source.indexOf('// Autumn foliage')).replace('export ','')
let update
const scope={pi:Math.PI,sin:Math.sin,cos:Math.cos,paper:{},fabric:(_,__,callback)=>{update=callback}}
vm.runInNewContext(code+';turnPage({})',scope)
let clearance=Infinity
const pos={setXYZ(_,x,y){
 // Each fixed text face is y=.396 in a group tilted +/- .21 radians.
 const surface=.396/Math.cos(.21)+Math.abs(x)*Math.tan(.21)
 clearance=Math.min(clearance,y-surface)
}}
for(let frame=0;frame<=1920;frame++)for(let j=0;j<=16;j++)for(let k=0;k<=6;k++)update(pos,0,j/16,k/6,frame/120)
assert.ok(clearance>.015,'Turning page intersects printed pages: '+clearance)
console.log('Full turn cycle: minimum clearance '+clearance.toFixed(6)+'; no page intersections.')
