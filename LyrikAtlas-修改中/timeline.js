'use strict';
function timeline(){
 const $=s=>app.querySelector(s), field=$('#field'), canvas=$('#cloud'), ctx=canvas.getContext('2d');
 const guide=$('#guide'), peek=$('#peek'), panel=$('#preview'), pins=$('#highlights');
 const rail=$('.track'), lo=$('#lo'), hi=$('#hi'), list=$('.year-list');
 const first=+lo.min,last=+hi.max,extent=last-first+1;
 const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 // The annual summaries have the exact counts needed to lay out the field.
 // Until titles arrive, each year's dots open its actual first poem.
 const counts=new Map(yearOverview.map(r=>[r.y,r.count]));
 let shelf=new Map(yearOverview.map(r=>[r.y,[r]]));
 const years=[...shelf.keys()].sort((a,b)=>a-b);
 const rank=r=>openingPoems.get(r.id)??Infinity;
 const nearest=(year,choices=years)=>choices.reduce((a,b)=>Math.abs(b-year)<Math.abs(a-year)?b:a);
 const author=r=>displayAuthor(authorKey(r.a));
 const title=r=>cleanTitle(r.t)||r.f||'无题';
 let start=clamp(parseInt(get('lo'))||first,first,last);
 let end=clamp(parseInt(get('hi'))||last,start,last);
 let year=nearest(clamp(parseInt(get('year'))||1837,start,end));
 let width=0,height=0,dots=[],active=[],individual=false,card=null,hover=null,drag=null;
 let frame=0,began=0,settleTimer,retractTimer,offset=0,zoomValue=end-start+1;
 let scrubbed=false,scrubTimer;
 const span=()=>end-start+1;
 const xFor=y=>(y-start+.5)*width/span();
 const yFor=x=>clamp(start+Math.floor(x/width*span()),start,end);
 const random=i=>{const n=Math.sin(i*127.1+72.7)*43758.5453;return n-Math.floor(n)};

 // A small, deterministic paper texture shared by the whole field.
 const paper=document.createElement('canvas'),ink=paper.getContext('2d');
 paper.width=paper.height=550;
 const texture=ink.createImageData(550,550);
 for(let i=0;i<texture.data.length;i+=4){
  texture.data[i+3]=Math.random()*15;
 }
 ink.putImageData(texture,0,0);
 for(let i=0;i<780;i++){
  ink.fillStyle='rgba(43,46,45,'+Math.random()*.4+')';
  ink.beginPath();ink.arc(Math.random()*550,Math.random()*550,Math.random()*1.15,0,Math.PI*2);ink.fill();
 }
 field.style.setProperty('--grain','url('+paper.toDataURL()+')');

 $('#year').innerHTML=years.map(y=>`<option>${y}</option>`).join('');
 list.innerHTML=years.map(y=>`<button data-year="${y}">${y}<small>${num(counts.get(y))} 首</small></button>`).join('');
 function selectYear(y,scroll=true){
  year=y;
  $('#chosen').textContent=y;
  $('#year').value=y;
  $('#prevYear').disabled=y===first;
  $('#nextYear').disabled=y===last;
  list.querySelector('[aria-current]')?.removeAttribute('aria-current');
  const row=list.querySelector('[data-year="'+y+'"]');
  if(row){
   row.setAttribute('aria-current','true');
   if(scroll)list.scrollTop=row.offsetTop-(list.clientHeight-row.offsetHeight)/2;
  }
 }
 function header(){
  $('#dates').innerHTML=start===end?String(start):`${start}<span>${end}</span>`;
  $('#total').textContent=num(active.reduce((sum,y)=>sum+counts.get(y),0))+' 首诗歌';
  $('#out').disabled=span()===extent;$('#in').disabled=span()===1;
  lo.value=start;hi.value=end;
  $('#interval').style.left=(start-first)/(extent-1)*100+'%';
  $('#interval').style.right=(last-end)/(extent-1)*100+'%';
  lo.style.zIndex=start===last?2:0;
  hi.style.zIndex=1;
 }
 function clearHover(){
  clearTimeout(scrubTimer);scrubbed=false;
  guide.hidden=peek.hidden=true;hover=null;
  guide.classList.remove('focused');
 }
 function close(){
  panel.hidden=true;card=null;field.classList.remove('open');
 }
 function show(r,x=xFor(r.y),y=height*.51,scroll=true){
  clearHover();selectYear(r.y,scroll);card=r;
  const books=shelf.get(year),i=books.indexOf(r);
  const read=$('#readPoem');
  read.href='read.html?'+new URLSearchParams({id:r.id,origin:'timeline',lo:start,hi:end});
  read.querySelector('strong').textContent=title(r);
  read.querySelector('small').textContent=year;
  read.querySelector('em').textContent=author(r);
  $('.more span').textContent=num(i+1)+' / '+num(counts.get(year));
  $('#prevPoem').disabled=$('#nextPoem').disabled=books.length===1;
  $('#allPoems').href='poems.html?years='+year;
  const opening=panel.hidden;
  panel.hidden=false;field.classList.add('open');
  if(opening){
   const w=panel.offsetWidth,h=panel.offsetHeight;
   const left=clamp(x-w*.75,6,width-w-6),top=clamp(y-h*.43,6,height-h-6);
   panel.style.left=left+'px';panel.style.top=top+'px';
   panel.style.setProperty('--ox',clamp(x-left,0,w)+'px');
   panel.style.setProperty('--oy',clamp(y-top,0,h)+'px');
  }else{
   panel.style.top=Math.max(4,Math.min(panel.offsetTop,height-panel.offsetHeight-6))+'px';
  }
 }
 function browse(direction){
  const a=shelf.get(year);
  show(a[(a.indexOf(card)+direction+a.length)%a.length]);
 }
 $('#prevPoem').onclick=()=>browse(-1);
 $('#nextPoem').onclick=()=>browse(1);
 $('#dismiss').onclick=()=>{close();canvas.focus()};
 $('#readPoem').onclick=()=>{
  try{history.replaceState(null,'','timeline.html?'+new URLSearchParams({lo:start,hi:end,year,poem:card.id}))}catch{}
 };

 // At wide scales each column samples its years. At close range every poem gets its own dot.
 function layout(){
  const count=active.reduce((n,y)=>n+counts.get(y),0);
  individual=span()===1||(span()<=12&&count<width*height/43);
  const result=[],mid=height*.52;
  if(individual){
   const cell=width/span(),max=Math.max(...active.map(y=>counts.get(y)));
   const pitch=clamp(Math.sqrt(cell*height*.56/max),2.5,Math.min(54,cell*.8));
   for(const y of active){
    const a=shelf.get(y),total=counts.get(y),cols=Math.max(1,Math.floor(cell/pitch)),rows=Math.ceil(total/cols);
    const step=Math.min(pitch,height*.76/rows);
    for(let i=0;i<total;i++){
     const r=a[i]||a[0],row=Math.floor(i/cols),n=Math.min(cols,total-row*cols);
     result.push({x:xFor(y)+(i%cols-(n-1)/2)*pitch,y:mid+(row-(rows-1)/2)*step,r,size:Math.min(12,step*.33)});
    }
   }
   return result;
  }
  const columns=Math.max(1,Math.floor(width/6)),step=width/columns;
  const bins=Array.from({length:columns},()=>[]);
  for(const y of active){
   const a=shelf.get(y),total=counts.get(y);
   for(let j=0;j<total;j++){
    const i=Math.floor((y-start+(j+.5)/total)/span()*columns);
    bins[Math.min(columns-1,i)].push(a[j]||a[0]);
   }
  }
  // A short weighted average keeps isolated large editions from obscuring nearby years.
  const weights=[1,2,3,4,5,4,3,2,1];
  const density=bins.map((a,i)=>weights.reduce((s,k,j)=>s+k*(bins[i+j-4]?.length||0),0)/25);
  const scale=height*.86/6/Math.sqrt(Math.max(1,...density));
  bins.forEach((a,i)=>{
   const n=Math.round(Math.sqrt(density[i])*scale*(.86+.28*random(i))+.04*Math.sqrt(a.length));
   if(!n)return;
   let group=a;
   for(let k=1;!group.length&&k<=4;k++)group=bins[i-k]?.length?bins[i-k]:bins[i+k]||[];
   for(let j=0;j<n;j++){
    const r=group[Math.floor(j/n*group.length)];
    result.push({x:(i+.5)*step,y:mid+(j-(n-1)/2)*6,size:1.95,r});
   }
  });
  return result;
 }

 function animate(now,advanceOnly=false){
  const t=reduced.matches?1:clamp((now-began)/620,0,1);
  if(!advanceOnly){
   ctx.clearRect(0,0,width,height);
   ctx.fillStyle='#383b3d';
   ctx.beginPath();
  }
  for(const d of dots){
   const p=Math.min(1,t*(1+d.speed*.42)),v=(1-p)**3,scatter=4*p*(1-p);
   d.cx=d.x+(d.fromX-d.x)*v+d.dx*scatter;
   d.cy=d.y+(d.fromY-d.y)*v+d.dy*scatter;
   if(advanceOnly)continue;
   const radius=d.size*(1-.21*scatter);
   ctx.moveTo(d.cx+radius,d.cy);ctx.arc(d.cx,d.cy,radius,0,2*Math.PI);
  }
  if(advanceOnly)return;
  ctx.fill();
  if(t<1)frame=requestAnimationFrame(animate);
 }
 function markers(){
  pins.replaceChildren();
  if(individual)return;
  const count=clamp(Math.floor(width/202),1,5);
  const placed=[];
  const candidates=active.map(y=>shelf.get(y)[0]).sort((a,b)=>rank(a)-rank(b)||counts.get(b.y)-counts.get(a.y));
  for(const r of candidates){
   const x=xFor(r.y);
   if(x<72||x>width-72||placed.some(px=>Math.abs(x-px)<Math.min(width/count*.8,160)))continue;
   const y=Math.min(height*.52+(placed.length%2?1:-1)*Math.min(37,height*.055),Math.max(50,height-112));
   const b=document.createElement('button');
   b.className='marker';b.style.left=x+'px';b.style.top=y+'px';
   b.innerHTML=`<span><b>${esc(title(r))}</b><small>${esc(author(r))} · ${r.y}</small></span>`;
   b.onpointerenter=()=>{clearHover();selectYear(r.y)};
   b.onclick=()=>show(shelf.get(r.y)[0],x,y);
   pins.append(b);placed.push(x);
   if(placed.length===count)break;
  }
  requestAnimationFrame(()=>{for(const b of pins.children)b.classList.add('reveal')});
  retractTimer=setTimeout(()=>{for(const b of pins.children)b.classList.remove('reveal')},2900);
 }
 function rebuild(){
  active=years.filter(y=>y>=start&&y<=end);
  const now=performance.now();
  // Advance the in-flight transition even when trackpad events arrive before the next frame.
  if(dots.length&&now-began<620)animate(now,true);
  const old=dots;
  dots=layout();
  dots.forEach((d,i)=>{
   const prev=old[Math.floor(i*old.length/dots.length)];
   d.cx=d.fromX=prev?.cx??d.x;
   d.cy=d.fromY=prev?.cy??height*.52;
   d.dx=(random(i+2)-.5)*65;d.dy=(random(i+4301)-.5)*Math.min(140,height*.35);
   d.speed=random(i+481);
  });
  cancelAnimationFrame(frame);
  began=now;frame=requestAnimationFrame(animate);
  header();
  clearTimeout(settleTimer);clearTimeout(retractTimer);pins.replaceChildren();
  field.classList.add('moving');
  settleTimer=setTimeout(()=>{field.classList.remove('moving');markers()},reduced.matches?0:540);
 }
 function range(a,b,focus=year){
  close();clearHover();
  start=clamp(Math.round(a),first,last);end=clamp(Math.round(b),start,last);
  const available=years.filter(y=>y>=start&&y<=end);
  if(!available.length){
   const target=nearest(focus),size=span();
   start=clamp(target-Math.floor(size/2),first,last-size+1);
   end=start+size-1;
  }
  selectYear(nearest(focus,years.filter(y=>y>=start&&y<=end)));
  rebuild();
 }
 function resize(){
  width=field.clientWidth;height=field.clientHeight;
  const ratio=Math.min(2,devicePixelRatio||1);
  canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
  ctx.setTransform(ratio,0,0,ratio,0,0);
  const old=card;
  range(start,end);if(old)show(old);
 }
 function jump(y,scroll=true){
  if(y<start||y>end){
   const size=span(),a=clamp(y-Math.floor(size/2),first,last-size+1);
   range(a,a+size-1,y);
  }
  show(shelf.get(y)[0],xFor(y),height*.52,scroll);
 }
 const stepYear=direction=>jump(years[clamp(years.indexOf(year)+direction,0,years.length-1)]);
 $('#prevYear').onclick=()=>stepYear(-1);
 $('#nextYear').onclick=()=>stepYear(1);
 $('#year').onchange=e=>jump(+e.target.value);
 list.onclick=e=>{const b=e.target.closest('button');if(b)jump(+b.dataset.year,false)};
 function zoom(size,fraction){
  size=clamp(Math.round(size),1,extent);
  const target=nearest(yFor(fraction*width),active);
  const a=clamp(target-Math.floor(clamp(fraction,0,.999999)*size),first,last-size+1);
  range(a,a+size-1,target);
 }
 $('#in').onclick=()=>{zoomValue=Math.max(1,Math.floor(span()/4));zoom(zoomValue,xFor(year)/width)};
 $('#out').onclick=()=>{zoomValue=Math.min(extent,span()*4);zoom(zoomValue,xFor(year)/width)};
 $('#reset').onclick=()=>range(first,last);
 function locate(x,y){
  let best=null,distance=individual?196:90;
  for(const d of dots){
   const delta=(x-d.cx)**2+(y-d.cy)**2;
   if(delta<distance){distance=delta;best=d}
  }
  return best;
 }
 function track(x,y,point){
  const y0=point?.r.y??nearest(yFor(x),active);
  if(year!==y0)selectYear(y0);
  guide.hidden=false;guide.style.left=clamp(x,0,width-1)+'px';
  guide.firstElementChild.textContent=y0;
  guide.firstElementChild.style.left=x>width-48?'-42px':'0';
  guide.lastElementChild.style.top=y+'px';
  if(hover===point)return;
  guide.classList.toggle('focused',Boolean(point));
  hover=point;
  peek.hidden=!point;
  if(!point)return;
  const r=point.r;
  peek.innerHTML=`<b>${esc(title(r))}</b><small>${esc(author(r))} · ${r.y}</small>`;
  peek.style.left=clamp(x-peek.offsetWidth/2,4,width-peek.offsetWidth-4)+'px';
  peek.style.top=(y+peek.offsetHeight+24<height?y+18:Math.max(4,y-peek.offsetHeight-16))+'px';
 }
 function scrub(){
  clearHover();
  scrubbed=true;
  track(xFor(year),height*.52,null);
  scrubTimer=setTimeout(()=>{
   if(scrubbed&&!card)show(shelf.get(year)[0]);
  },420);
 }
 function shift(delta){
  const size=span();
  const a=clamp(start+delta,first,last-size+1);
  if(a!==start){
   let target=nearest(year+delta);
   if(size===1&&target===year)target=years[clamp(years.indexOf(year)+Math.sign(delta),0,years.length-1)];
   range(a,a+size-1,target);
  }else{
   let target=nearest(clamp(year+delta,start,end),active);
   if(target===year)target=active[clamp(active.indexOf(year)+Math.sign(delta),0,active.length-1)];
   selectYear(target);
  }
  scrub();
 }
 let wheelEnd=0;
 field.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey)return;
  if(panel.contains(e.target)&&panel.scrollHeight>panel.clientHeight&&Math.abs(e.deltaY)>Math.abs(e.deltaX))return;
  e.preventDefault();
  const rect=field.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;
  if(performance.now()-wheelEnd>180){zoomValue=span();offset=0}
  wheelEnd=performance.now();
  const pixels=e.deltaMode===1?18:e.deltaMode===2?height:1;
  close();
  if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey){
   offset+=(e.deltaX||e.deltaY)*pixels*Math.max(span()/width,.03);
   const delta=Math.trunc(offset);
   if(delta){offset-=delta;shift(delta)}
   else if(scrubbed)scrub();
  }else{
   if(scrubbed)clearHover();
   zoomValue=clamp(zoomValue*Math.exp(clamp(e.deltaY*pixels*.004,-1.5,1.5)),1,extent);
   if(Math.round(zoomValue)!==span())zoom(zoomValue,x/width);
   track(x,y,null);
  }
 },{passive:false});

 canvas.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  canvas.setPointerCapture(e.pointerId);
  drag={x:e.offsetX,y:e.offsetY,start,year,size:span(),moved:false};
 };
 canvas.onpointermove=e=>{
  if(!e.isPrimary)return;
  const x=e.offsetX,y=e.offsetY;
  if(drag){
   const dx=drag.x-x,dy=drag.y-y;
   if(!drag.moved&&Math.hypot(dx,dy)<5)return;
   if(!drag.moved)drag.axis=Math.abs(dx)>Math.abs(dy)?'x':'y';
   drag.moved=true;close();
   if(drag.axis==='x'){
    const delta=Math.round(dx*Math.max(span()/width,.04));
    if(span()===extent){
     const target=nearest(drag.year+delta);
     track(xFor(target),y,null);
    }else{
     const a=clamp(drag.start+delta,first,last-span()+1);
     if(a!==start)range(a,a+span()-1,drag.year+a-drag.start);
    }
   }else{
    const size=Math.round(drag.size*Math.exp(-dy*.012));
    if(size!==span())zoom(size,drag.x/width);
   }
  }else if(!card&&e.pointerType!=='touch'){
   if(scrubbed)clearHover();
   track(x,y,locate(x,y));
  }
 };
 canvas.onpointerup=e=>{
  if(!drag||!e.isPrimary)return;
  const {moved,axis}=drag;drag=null;
  if(moved){
   if(axis==='x')scrub();
   return;
  }
  if(card){close();return}
  if(scrubbed){jump(year);return}
  const x=e.offsetX,y=e.offsetY;
  const point=hover||locate(x,y);
  show(point?.r||shelf.get(nearest(yFor(x),active))[0],x,y);
 };
 canvas.onpointercancel=()=>{drag=null};
 canvas.onpointerleave=()=>{if(!drag)clearHover()};
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){close();clearHover();return}
  if(e.target.matches('select,input')||e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   const d=e.key==='ArrowLeft'?-1:1;
   if(card)browse(d);else stepYear(d);
  }else if(e.key==='+'||e.key==='=')$('#in').click();
  else if(e.key==='-')$('#out').click();
  else if(e.key==='Enter'&&e.target===canvas){
   if(card)$('#readPoem').click();else jump(year);
  }else return;
  e.preventDefault();
 });
 lo.oninput=()=>range(Math.min(+lo.value,end),end,+lo.value);
 hi.oninput=()=>range(start,Math.max(+hi.value,start),+hi.value);
 let slide=null;
 rail.onpointerdown=e=>{
  if(e.target.matches('input'))return;
  rail.setPointerCapture(e.pointerId);
  slide={x:e.clientX,start,size:span()};
 };
 rail.onpointermove=e=>{
  if(!slide)return;
  const a=clamp(slide.start+Math.round((e.clientX-slide.x)/rail.clientWidth*(extent-1)),first,last-slide.size+1);
  if(a!==start)range(a,a+slide.size-1);
 };
 rail.onpointerup=rail.onpointercancel=()=>{slide=null};
 for(const [a,b] of [[first,last],[first,1599],[1600,1699],[1700,1799],[1800,1899],[1900,last]]){
  const button=document.createElement('button');
  button.textContent=a===first&&b===last?'全部年代':a+' – '+b;
  button.onclick=()=>range(a,b);$('#epochs').append(button);
 }
 resize();
 document.fonts.ready.then(()=>selectYear(year));
 let restoreId=get('poem');
 const cancelRestore=()=>{restoreId=''};
 if(restoreId){
  for(const event of ['keydown','pointerdown','wheel'])app.addEventListener(event,cancelRestore,{once:true,passive:true});
 }
 async function completeShelf(){
  try{
   await loadIndex('titles').catch(()=>loadIndex('catalog'));
  }catch{
   // The year list, zoom controls and one reading per year remain available.
   $('#hint').textContent='每年可预览一首诗 · 点击圆点阅读';
   window.addEventListener('online',completeShelf,{once:true});
   return;
  }
  const full=new Map(years.map(y=>[y,[]]));
  for(const r of catalog)full.get(r.y).push(r);
  for(const books of full.values())books.sort((a,b)=>rank(a)-rank(b));
  shelf=full;
  // Keep the current animation, zoom and selection. Only update the records.
  const records=layout();
  dots.forEach((dot,i)=>{dot.r=records[i].r});
  clearHover();
  $('#hint').textContent='上下滑动缩放 · 左右拖动浏览 · 点击圆点选诗';
  if(card)show(shelf.get(card.y)[0]);
  else if(restoreId){
   const restored=shelf.get(year).find(r=>r.id===restoreId);
   if(restored)show(restored);
  }
 }
 completeShelf();
 new ResizeObserver(()=>{
  if(width!==field.clientWidth||height!==field.clientHeight)resize();
 }).observe(field);
}
