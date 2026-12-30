'use strict';
const app=document.querySelector('#app'), params=new URLSearchParams(location.search);
const get=k=>params.get(k)||'', esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const num=n=>n.toLocaleString('en-US'), lower=x=>x.toLowerCase().normalize('NFC').replaceAll('ß','ss');
const link=(page,values={},keep=false)=>{
 const p=new URLSearchParams(keep?params:'');
 for(const [k,v] of Object.entries(values)) v?p.set(k,v):p.delete(k);
 return page+'.html?'+esc(p.toString());
};
const ICON_SEARCH='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
const eyebrow=(text)=>`<p class="eyebrow">${esc(text)}</p>`;
const volumes={};
function load(i){
 if(volumes[i])return Promise.resolve();
 return new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src='archive/'+i+'.js';script.onload=resolve;script.onerror=()=>{script.remove();const retry=document.createElement('script');retry.onload=resolve;retry.onerror=reject;retry.src=script.src;document.body.append(retry)};
  document.body.append(script);
 });
}
const unknownAuthor='作者不详';
const authorKey=name=>name==='作者待核实'?unknownAuthor:name;
const isUnknown=name=>authorKey(name)===unknownAuthor;
const authorLast=(a,b)=>Number(isUnknown(a))-Number(isUnknown(b));
const collator=new Intl.Collator('de');
const authors=new Map();
let names;
function loadIndex(file){
 return new Promise((resolve,reject)=>{
  const script=document.createElement('script');
  script.src='archive/'+file+'.js';
  script.onload=resolve;
  script.onerror=reject;
  document.head.append(script);
 });
}
function prepareAuthors(){
 if(typeof overview!=='undefined'){
  for(const a of overview.authors)authors.set(a.name,a);
 }else{
  for(const r of catalog){
   const name=authorKey(r.a);
   if(!authors.has(name))authors.set(name,{name,min:r.y,max:r.y,n:0});
   const a=authors.get(name);
   a.min=Math.min(a.min,r.y);a.max=Math.max(a.max,r.y);a.n++;
  }
 }
 names=[...authors.keys()].sort((a,b)=>authorLast(a,b)||collator.compare(a,b));
}
// 诗歌库默认顺序的前 20 首，编号对应本地馆藏中的具体版本。
const openingPoems=new Map([
 'dta.poem.14596','textgrid.poem.55081','textgrid.poem.55932','dta.poem.11528',
 'textgrid.poem.48286','textgrid.poem.34988','textgrid.poem.55045','textgrid.poem.59231',
 'textgrid.poem.55855','textgrid.poem.35630','dta.poem.19531','dta.poem.8231',
 'textgrid.poem.55131','textgrid.poem.26678','textgrid.poem.56992','dta.poem.13492',
 'textgrid.poem.55010','textgrid.poem.55022','textgrid.poem.55018','dta.poem.927'
].map((id,index)=>[id,index]));
const options=(key,items)=>items.map(([v,t])=>`<option value="${esc(v)}" ${v===get(key)?'selected':''}>${esc(t)}</option>`).join('');
function displayAuthor(name){
 if(name==='Dranmor, (Schmid, Ludwig Ferdinand)')return 'Dranmor (Ludwig Ferdinand Schmid)';
 const comma=name.indexOf(',');
 if(comma===-1)return name;
 const surname=name.slice(0,comma).trim();
 const givenNames=name.slice(comma+1).trim();
 return `${givenNames} ${surname}`;
}
// 馆藏标题开头常带有转录残留的破折号、省略号、引号、节号等标点；仅清洗页面展示，馆藏原文与下载内容保持原样。
const QUOTE_CLOSE={'„':'“','“':'”','»':'«','«':'»','›':'‹','‹':'›','"':'"','『':'』','「':'」'};
function cleanTitle(raw){
 const original=String(raw??'').trim();
 let t=original;
 for(let guard=0;guard<10;guard++){
  const before=t;
  t=t.replace(/^[\s\u00a0\u200b-\u200d\ufeff]+/,'');
  t=t.replace(/^§+\s*\d*\s*[·.:)\-–—]?\s*/,'');
  t=t.replace(/^(?:[-–—―]+|…+|\.{2,}|[·•*†‡§¶#]+)\s*/,'');
  t=t.replace(/^[(\[]\s*\d+\s*[)\]]\s*[.,:;·\-–—]?\s*/,'');
  const close=QUOTE_CLOSE[t.charAt(0)];
  if(close){
   const end=t.indexOf(close,1);
   t=end>0?t.slice(1,end)+t.slice(end+1):t.slice(1);
  }
  if(t.length>2&&t.charAt(0)==='('&&t.charAt(t.length-1)===')'){
   let depth=0,whole=true;
   for(let i=0;i<t.length;i++){
    if(t[i]==='(')depth++;
    else if(t[i]===')'&&--depth===0&&i<t.length-1){whole=false;break}
   }
   if(whole&&depth===0)t=t.slice(1,-1);
  }
  t=t.trim();
  if(!t)return original;
  if(t===before)break;
 }
 return t;
}
function renderPager(pager,page,total,go,{href}={}){
 pager.hidden=total<=1;
 if(pager.hidden){pager.replaceChildren();return}

 function control(target,label,className,aria=''){
  if(target<1||target>total)return `<button type="button" class="${className}" disabled>${label}</button>`;
  if(href)return `<a class="${className}" href="${href(target)}"${aria}>${label}</a>`;
  return `<button type="button" class="${className}" data-page="${target}"${aria}>${label}</button>`;
 }

 const short=total<4;
 const pages=short
  ?Array.from({length:total},(_,i)=>{
    const n=i+1;
    return n===page
     ?`<span class="pager-page" aria-current="page" aria-label="第 ${n} 页">${n}</span>`
     :control(n,n,'pager-page',` aria-label="第 ${n} 页"`);
   }).join('')
  :`<span class="page-number" aria-current="page">第 ${num(page)} 页<span class="pager-total">共 ${num(total)} 页</span></span>`;
 pager.innerHTML=`<div class="pager-controls">
 ${control(page===1?0:1,'首页','pager-direction')}
 ${control(page-1,'← 上一页','pager-direction')}
 <div class="pager-pages">${pages}</div>
 ${control(page+1,'下一页 →','pager-direction')}
 ${control(page===total?total+1:total,'末页','pager-direction')}
 </div>
 ${short?'':`<form class="pager-jump"><label>前往 <input type="number" name="page" value="${page}" min="1" max="${total}" step="1" required aria-label="跳转页码"> 页</label></form>`}`;
 pager.onclick=event=>{
  const button=event.target.closest('button[data-page]');
  if(button)go(Number(button.dataset.page));
 };
 function jump(input){
  if(!input.checkValidity()){input.reportValidity();return}
  const target=input.valueAsNumber;
  if(Number.isInteger(target)&&target>=1&&target<=total&&target!==page)go(target);
 }
 pager.onchange=event=>{
  if(event.target.matches('.pager-jump input'))jump(event.target);
 };
 pager.onsubmit=event=>{
  event.preventDefault();
  jump(event.target.elements.page);
 };
}
function poets(){
 app.innerHTML=`<div class="page-head">
  <div><h1>诗人</h1></div>
  <p class="page-meta" id="author-total">共 <strong>${num(names.length)}</strong> 位诗人</p>
 </div>
 <div class="toolbar">
  <label class="field">${ICON_SEARCH}<input type="search" aria-label="查找诗人" placeholder="输入德语姓名，如 Rilke" value="${esc(get('q'))}"></label>
  <select aria-label="诗人排序"><option>姓氏 A–Z</option><option>姓氏 Z–A</option><option>馆藏数量从多到少</option></select>
 </div>
 <div class="empty no-results" id="no-authors" role="status" hidden></div>
 <div class="author-grid" id="people"></div>
 <div id="author-pager" class="pager" role="navigation" aria-label="诗人列表分页" hidden></div>`;
 const input=app.querySelector('input'),sort=app.querySelector('select');
 const pager=app.querySelector('#author-pager');
 const people=app.querySelector('#people');
 const empty=app.querySelector('#no-authors');
 const totalLabel=app.querySelector('#author-total');
 const pageSize=24;
 let page=1;
 function update(){
  const query=lower(input.value.trim());
  const list=names.filter(n=>lower(displayAuthor(n)).includes(query)||lower(n).includes(query)).map(n=>authors.get(n));
  if(sort.selectedIndex===1)list.sort((a,b)=>authorLast(a.name,b.name)||collator.compare(b.name,a.name));
  if(sort.selectedIndex===2)list.sort((a,b)=>authorLast(a.name,b.name)||b.n-a.n);
  totalLabel.hidden=!list.length;
  totalLabel.innerHTML=query
   ?`找到 <strong>${num(list.length)}</strong> 位诗人`
   :`共 <strong>${num(names.length)}</strong> 位诗人`;
  if(!list.length){
   people.hidden=true;people.innerHTML='';
   empty.hidden=false;
   empty.innerHTML='<h2>无结果</h2>';
   renderPager(pager,1,0,go);
   return;
  }
  empty.hidden=true;empty.innerHTML='';
  people.hidden=false;
  const total=Math.ceil(list.length/pageSize);
  people.innerHTML=list.slice((page-1)*pageSize,page*pageSize).map(a=>`<a class="author-card" href="${link('poems',{author:a.name})}">
 <h3>${esc(displayAuthor(a.name))}</h3>
 <p class="author-meta"><span class="author-years">${a.min}${a.max===a.min?'':'–'+a.max}</span><span>${num(a.n)} 首</span><span class="list-arrow" aria-hidden="true">→</span></p>
</a>`).join('');
  renderPager(pager,page,total,go);
 }
 function go(target){
  page=target;
  update();
  people.querySelector('a')?.focus({preventScroll:true});
  people.scrollIntoView({block:'start'});
 }
 input.oninput=sort.onchange=()=>{page=1;update()};
 update();
}
function parseYears(value){
 const normalized=value.trim().normalize('NFKC');
 if(!normalized)return {start:1497,end:1923};
 const match=/^(\d{4})(?:\s*[-–—~〜至到]\s*(\d{4}))?$/.exec(normalized);
 if(!match)return {error:'请输入单个年份或年份范围，如 1837 或 1800–1850。'};
 const start=Number(match[1]),end=Number(match[2]??match[1]);
 if(start>end)return {error:'年份范围请从早到晚填写。'};
 if(start<1497||end>1923)return {error:'请输入 1497 到 1923 年之间的年份。'};
 return {start,end};
}
async function library(){
 const q=lower(get('q').trim()),field=get('field')||'title';
 const selectedAuthor=authorKey(get('author'));
 const from=get('from'),to=get('to');
 const linkedYears=from===to?from:`${from||1497}–${to||1923}`;
 const years=params.has('years')?get('years'):linkedYears;
 const authorOptions=names.map(name=>[name,displayAuthor(name)]);
 authorOptions.sort(([a,labelA],[b,labelB])=>authorLast(a,b)||collator.compare(labelA,labelB));
 const scopes=[['title','标题'],['text','正文'],['author','作者']];
 app.innerHTML=`<div class="page-head">
  <div><h1>诗歌库</h1></div>
  <p class="page-meta">支持标题、正文与诗人检索</p>
 </div>
 <form class="search-panel" role="search">
  <div class="search-row">
   <div class="scope" role="radiogroup" aria-label="搜索范围">${scopes.map(([v,t])=>`<label><input type="radio" name="field" value="${v}" ${v===field?'checked':''}><span>${t}</span></label>`).join('')}</div>
   <label class="search-field">${ICON_SEARCH}<input type="search" placeholder="输入关键词" name="q" aria-label="关键词" value="${esc(get('q'))}"></label>
   <button class="primary" type="submit">搜索</button>
  </div>
  <div class="filter-row">
   <span class="filter-label">筛选</span>
   <select class="filter-author" aria-label="筛选诗人" name="author">${options('author',[['','全部诗人'],...authorOptions])}</select>
   <label class="year-filter"><span>年份</span><input type="text" name="years" placeholder="如 1837 或 1800–1850" value="${esc(years)}"></label>
   <select class="filter-sort" aria-label="排序" name="sort">${options('sort',[['','默认排序'],['asc','年份从早到晚'],['desc','年份从晚到早'],['az','标题 A–Z']])}</select>
   <a class="reset-link" href="poems.html">清除筛选</a>
  </div>
 </form>
 <div id="results" aria-live="polite"></div>`;
 const out=document.querySelector('#results');
 app.querySelector('[name=author]').value=authors.has(selectedAuthor)?selectedAuthor:'';
 const yearInput=app.querySelector('[name=years]');
 const qInput=app.querySelector('[name=q]');
 const placeholders={title:'输入标题关键词',text:'输入诗句片段，如 Mond',author:'输入诗人姓名，如 Rilke'};
 const syncPlaceholder=()=>{qInput.placeholder=placeholders[(app.querySelector('[name=field]:checked')||{}).value||'title']};
 app.querySelectorAll('[name=field]').forEach(r=>r.onchange=syncPlaceholder);
 syncPlaceholder();
 yearInput.oninput=()=>yearInput.setCustomValidity('');
 yearInput.form.onsubmit=event=>{
  const {error}=parseYears(yearInput.value);
  if(!error)return;
  event.preventDefault();
  yearInput.setCustomValidity(error);
  yearInput.reportValidity();
 };
 const {start,end,error}=parseYears(years);
 if(error){
  out.innerHTML=`<div class="empty">${eyebrow('年份格式')}<h2>请检查年份区间</h2><p>${esc(error)}</p><a class="button" href="poems.html">查看全部诗歌</a></div>`;
  return;
 }
 // The unfiltered first page is already ranked in the small overview.
 const firstPage=!q&&!selectedAuthor&&start===1497&&end===1923&&!get('sort')
  && (parseInt(get('page'),10)||1)===1 && typeof overview!=='undefined';
 if(!firstPage&&typeof catalog==='undefined'){
  out.innerHTML='<div class="loading"><p>正在读取诗歌目录…</p></div>';
  await loadIndex('titles').catch(()=>loadIndex('catalog'));
 }
 let rows=firstPage?overview.initial.slice():catalog.filter(r=>r.y>=start&&r.y<=end&&(!selectedAuthor||selectedAuthor===authorKey(r.a)));
 const hits=new Map();
 if(q&&field==='text'){
 const ids=[...new Set(rows.map(r=>r.v))];
 out.innerHTML=`<div class="results-bar"><p class="result-count">正在检索正文…</p><p class="result-range">0 / ${num(ids.length)} 卷</p></div><div class="loading"><span class="loading-bar" aria-hidden="true"></span><p>正在逐卷检索诗歌正文，请稍候</p></div>`;
 const pending=new Map();
 for(const [j,i] of ids.entries()){
 for(const k of ids.slice(j,j+3))if(!pending.has(k))pending.set(k,load(k).then(()=>true,()=>false));
 out.querySelector('.result-range').textContent=`${num(j+1)} / ${num(ids.length)} 卷`;
 if(!await pending.get(i))throw new Error("Volume "+i);
 for(const [id,parts] of Object.entries(volumes[i])){
 find:for(const part of parts)for(const stanza of part[2])for(const line of stanza)if(lower(line).includes(q)){hits.set(id,line);break find}
 }
 delete volumes[i];
 }
 rows=rows.filter(r=>hits.has(r.id));
 }else if(q){
  rows=field==='author'
   ?rows.filter(r=>lower(displayAuthor(authorKey(r.a))).includes(q)||lower(r.a).includes(q))
   :rows.filter(r=>lower(r.t).includes(q));
 }
 const sort=get('sort');
 const rank=r=>openingPoems.get(r.id)??openingPoems.size;
 const order={
  az:(a,b)=>collator.compare(a.t,b.t),
  asc:(a,b)=>a.y-b.y,
  desc:(a,b)=>b.y-a.y
 };
 const compare=Object.hasOwn(order,sort)?order[sort]:(a,b)=>rank(a)-rank(b)||collator.compare(a.t,b.t);
 rows.sort((a,b)=>authorLast(a.a,b.a)||compare(a,b));
 if(!rows.length){
  out.innerHTML='<div class="empty no-results" role="status"><h2>无结果</h2></div>';
  return;
 }
 const count=firstPage?overview.total:rows.length;
 const total=Math.ceil(count/20),page=Math.max(1,Math.min(total,parseInt(get('page'))||1));
 const href=p=>link('poems',{page:p},true);
 const fromN=(page-1)*20+1,toN=Math.min(page*20,rows.length);
 const filtered=!firstPage&&count<catalog.length;
 out.innerHTML=`<div class="results-bar">
  <p class="result-count">${filtered?`找到 <strong>${num(count)}</strong> 首`:`全部馆藏 <strong>${num(count)}</strong> 首`}</p>
  <p class="result-range">第 ${num(fromN)}–${num(toN)} 首 · 共 ${num(total)} 页</p>
 </div>`+
 rows.slice((page-1)*20,page*20).map(r=>`<a class="row" href="${link('read',{id:r.id},true)}">
 <div class="row-title" lang="de"><h3>${esc(cleanTitle(r.t))}</h3></div>
 <div class="row-meta"><span class="row-author">${esc(displayAuthor(authorKey(r.a)))}</span><span class="row-year">${r.y}</span></div>
 <span class="list-arrow" aria-hidden="true">→</span>
</a>`).join('')+
 `<div class="pager" role="navigation" aria-label="诗歌结果分页" hidden></div>`;
 renderPager(out.querySelector('.pager'),page,total,target=>{
  const query=new URLSearchParams(params);
  query.set('page',target);
  location.href='poems.html?'+query;
 },{href});
}
function save(name,text){
 const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
async function read(){
 const id=get('id');
 let r,parts;
 if(typeof openingText!=='undefined'&&Object.hasOwn(openingText,id)){
  [r,parts]=openingText[id];
 }else{
  if(typeof readerIndex==='undefined')await loadIndex('reader').catch(()=>loadIndex('catalog'));
  r=typeof readerIndex==='function'?readerIndex(id):catalog.find(x=>x.id===id);
  if(r){
   await load(r.v);
   parts=volumes[r.v][id];
  }
 }
 if(!parts){
  app.innerHTML=`<div class="empty">${eyebrow('未找到')}<h2>没有这首诗的记录</h2><p>它可能不在当前馆藏版本中，请返回诗歌库重新选择。</p><a class="button" href="poems.html">返回诗歌库</a></div>`;
  return;
 }
 r.t??=parts[0][1];
 document.title=cleanTitle(r.t)+' · LyrikAtlas';
 const format=p=>(p[1]!==r.t?p[1]+'\n\n':'')+p[2].map(lines=>lines.join('\n')).join('\n\n');
 const text=parts.map(format).join('\n\n');
 const sources=[...new Set(parts.flatMap(p=>p.slice(3)).filter(Boolean))];
 const author=displayAuthor(authorKey(r.a));
 const viaTimeline=get('origin')==='timeline';
 const back=viaTimeline?link('timeline',{lo:get('lo'),hi:get('hi'),year:r.y,poem:r.id}):link('poems',{id:null},true);
 const sourceName=r.s==='dta'?'Deutsches Textarchiv（DTA）':'TextGrid';
 app.innerHTML=`<div class="reader-toolbar">
 <a class="reader-back" href="${back}"><span aria-hidden="true">←</span> 返回${viaTimeline?'时间轴':'诗歌库'}</a>
 <div class="reader-actions">
  <div class="size-group" role="group" aria-label="正文字号">
   <button id="minus" type="button" aria-label="减小字号" title="减小字号">A−</button>
   <button id="plus" type="button" aria-label="放大字号" title="放大字号">A+</button>
  </div>
  <button class="ghost-btn" id="download" type="button">下载原文 ↓</button>
 </div></div>
 <article class="poem">
 <header class="poem-heading">
  <h1 lang="de">${esc(cleanTitle(r.t))}</h1>
  <p class="poem-meta"><span>${esc(author)}</span><span class="poem-year">${r.y}</span></p>
 </header>
 <div class="verse" lang="de">${esc(text)}</div>
 <footer class="poem-record">
  <h2>馆藏记录</h2>
  <dl>
   <div><dt>诗人</dt><dd>${esc(author)}</dd></div>
   <div><dt>年份</dt><dd>${r.y}</dd></div>
   <div><dt>来源</dt><dd>${sourceName}</dd></div>
   <div><dt>馆藏编号</dt><dd>${esc(r.id)}</dd></div>
   ${sources.length?`<div class="record-wide"><dt>文献标识</dt><dd>${sources.map(esc).join('<br>')}</dd></div>`:''}
  </dl>
 </footer>
 </article>`;
 const verse=app.querySelector('.verse');
 const sizeKey='lyrikatlas.fontSize';
 let saved=NaN;try{saved=parseFloat(localStorage.getItem(sizeKey))}catch(err){}
 let base=parseFloat(getComputedStyle(verse).fontSize);
 let size=Number.isFinite(saved)?Math.max(14,Math.min(38,saved)):base;
 verse.style.fontSize=size+'px';
 for(const [id,delta] of [['minus',-2],['plus',2]])document.getElementById(id).onclick=()=>{
  size=Math.max(14,Math.min(38,size+delta));
  verse.style.fontSize=size+'px';
  try{localStorage.setItem(sizeKey,size)}catch(err){}
 };
 document.querySelector('#download').onclick=()=>save(r.id+'.txt',[r.t,author,r.y,text,sources.join(' · '),r.id].join('\n\n'));
}
async function init(){
 try{
  const page=document.body.dataset.page;
  const listing=page==='authors'||page==='poems';
  if(listing&&typeof overview==='undefined')await loadIndex('catalog');
  if(listing)prepareAuthors();
  await ({authors:poets,poems:library,timeline:window.timeline,read})[page]();
 }
 catch(error){console.error(error);app.innerHTML=`<div class="empty"><h2>无法读取馆藏</h2><p>请检查网络连接后重试。</p><p><button type="button" onclick="location.reload()">重新加载</button></p></div>`}
}
init();
