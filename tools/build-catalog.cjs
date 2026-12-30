// Run with Node after replacing the original archive. The generated files are
// plain scripts so the same pages work on GitHub Pages and from the local disk.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const dir = path.join(__dirname, '../LyrikAtlas-修改中/archive');
const source = file => fs.readFileSync(path.join(dir, file), 'utf8');
const save = (file, content) => fs.writeFileSync(path.join(dir,file), content+'\n');
const catalog = vm.runInNewContext(source('catalog.js') + ';catalog');
const ids = [...source('../app.js').split('const openingPoems=new Map([')[1].split('].map(')[0].matchAll(/'([^']+)'/g)].map(m => m[1]);
const initial = ids.map(id => catalog.find(row => row.id===id));
if (initial.length!==20 || initial.some(r=>!r)) throw new Error('Missing opening poem');
// Keep first views independent of a second trip for the complete catalogue.
function embed(page, name, data) {
  const file = path.join(dir, '..', page+'.html');
  const html = fs.readFileSync(file,'utf8');
  const marker = /<script id="first-shelf">[\s\S]*?<\/script>/;
  if (!marker.test(html)) throw new Error('Missing shelf in '+page);
  const json = JSON.stringify(data).replaceAll('<','\\u003c');
  fs.writeFileSync(file, html.replace(marker, () => '<script id="first-shelf">const '+name+'='+json+';</script>'));
}
const openingText = {}, byYear = new Map();
const cityPoems = [...source('../interactive/experiences/planet/index.html')
  .matchAll(/read\.html\?id=([\w.]+)/g)].map(m=>m[1]);
const quickReads = new Set([...ids,...cityPoems]);
// Match the stable ranking used for the first poem of each year in timeline.js.
for (const {id,t,a,y} of initial.concat(catalog)) {
  if (!byYear.has(y)) byYear.set(y,{id,t,a,y,count:0});
}
const authors = new Map(), names = [...new Set(catalog.map(r=>r.a))];
const exceptions = {}, ranges = [], titles = [];
let volume, previous=0, parts;
for (const {id, t, a, y, s, v} of catalog) {
  const name=a==='作者待核实'?'作者不详':a;
  const stats=authors.get(name) || {name,min:y,max:y,n:0};
  stats.n++; stats.min=Math.min(stats.min,y); stats.max=Math.max(stats.max,y);
  authors.set(name,stats);
  const num=Number(id.split('.')[2]);
  if (id!==s+'.poem.'+num || num<=previous || !t.trim()) throw new Error('Unexpected record '+id);
  if (volume!==v) {
    const volumes={};
    vm.runInNewContext(source(v+'.js'),{volumes});
    parts=volumes[v]; volume=v;
  }
  if (parts[id][0][1]!==t) exceptions[id]=t;
  byYear.get(y).count++;
  if (quickReads.has(id)) openingText[id]=[{id,t,a,y,s,v},parts[id]];
  // Adjacent poems usually share their date and author. Invalid IDs are
  // rejected by looking up the exact key in the original volume.
  const author=names.indexOf(a), last=ranges.at(-1);
  if (!last || last[1]!==author || last[2]!==y || last[3]!==v || last[4]!==s)
    ranges.push([num,author,y,v,s]);
  titles.push([num,t,author,y,v,s==='dta'?0:1]);
  previous=num;
}
const overview = {total:catalog.length,authors:[...authors.values()],initial};
if (Object.keys(openingText).length!==quickReads.size) throw new Error('Unknown reading link');
save('overview.js','const overview='+JSON.stringify(overview)+';');
embed('poems','overview',overview);
embed('authors','overview',{authors:overview.authors});
embed('read','openingText',openingText);
embed('timeline','yearOverview',[...byYear.values()]);
save('reader.js',`const readerIndex=(()=>{
 const names=${JSON.stringify(names)}, ranges=${JSON.stringify(ranges)}, exceptions=${JSON.stringify(exceptions)};
 return id=>{
  const num=Number(id.split('.')[2]);
  let lo=0,hi=ranges.length;
  while(lo<hi){
   const mid=(lo+hi)>>>1;
   if(ranges[mid][0]<=num)lo=mid+1;
   else hi=mid;
  }
  const row=ranges[lo-1];
  if(!row || id!==row[4]+'.poem.'+num || num>${previous})return;
  const [,a,y,v,s]=row;
  return {id,a:names[a],y,v,s,t:exceptions[id]};
 };
})();`);
save('titles.js',`const catalog=(()=>{
 const names=${JSON.stringify(names)};
 return ${JSON.stringify(titles)}.map(([num,t,a,y,v,source])=>{
  const s=source?'textgrid':'dta';
  return {id:s+'.poem.'+num,t,a:names[a],y,v,s};
 });
})();`);
console.log(catalog.length,'poems,',authors.size,'authors,',ranges.length,'ranges,',Object.keys(exceptions).length,'title overrides');
