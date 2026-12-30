import {types} from './personality.js';

// Only a completed journey can earn a card. Previewing never changes this collection.
const collectionKey='poetic-journey.earned-endings.v1';
const validIndex=i=>Number.isInteger(i)&&i>=0&&i<types.length;
// 自然断行，保留原判词的每一个字和标点。
const judgmentLines=[
 ['你把春天收进抽屉，','只在自己点灯时打开。'],
 ['你先怀疑，再收藏；','连怀念都要核对过出处。'],
 ['别人往前走，','你回头把消逝的东西','一件件捡起来。'],
 ['你记录一切，','却不轻易相信记录。'],
 ['你在门前等一个','还没到的季节，','等得很安静。'],
 ['黑暗里你不闭眼，','也不喊叫。'],
 ['你听见布谷鸟就先动身，','还顺手拉上别人。'],
 ['你从故事里取走教训，','把故事留在原地。']
];
// 各张原图文字区域的色阶：仅柔和覆盖低分辨率的印刷字，不更换画作、装饰或金边。
const frontInk=[
 ['#382919','#332719','#2c2518'],['#424030','#343529','#292d21'],
 ['#45392f','#352c23','#2b241d'],['#3a291a','#332518','#2e2417'],
 ['#413b2c','#353225','#2c2b1e'],['#27303a','#22292e','#1c2124'],
 ['#3d3e22','#353620','#2c2e1b'],['#412d26','#392824','#352322']
];
const backInk=[
 ['#4b331f','#3f2d1b','#3c2919'],['#444735','#373b2b','#33382a'],
 ['#492f2b','#3e2924','#3c2823'],['#4a3c25','#3d321e','#3b301c'],
 ['#394744','#34413e','#354340'],['#1a293b','#17232f','#162433'],
 ['#33371f','#2d301b','#2a301c'],['#402b28','#392823','#3d2828']
];
const earned=new Set();
try {
 const saved=JSON.parse(localStorage.getItem(collectionKey)||'[]');
 if(Array.isArray(saved))saved.filter(validIndex).forEach(i=>earned.add(i));
} catch {}

const album=document.createElement('dialog');
album.id='endingAlbum';
album.setAttribute('aria-labelledby','endingAlbumTitle');
album.innerHTML=`<header class="albumHeader">
 <h2 id="endingAlbumTitle">结局册</h2>
 <div class="albumCount" aria-live="polite"></div>
 <button type="button" class="albumClose" aria-label="关闭结局册" autofocus>×</button>
 </header>
 <div class="albumGrid"></div>
 <p class="albumHint">点击任意卡片，翻阅正反面</p>`;
document.body.append(album);

const dialog=document.createElement('dialog');
dialog.id='literaryEnding';
dialog.setAttribute('aria-label','文学人格结局卡');
dialog.innerHTML='<button type="button" class="endClose" aria-label="关闭结局卡" autofocus>×</button><button type="button" class="endCard"><span class="endSpin"><span class="endFace front"><span class="endTypography"><span class="endName"></span><span class="endGerman" lang="de"></span></span></span><span class="endFace back"><span class="endingJudgment"></span></span></span></button><button type="button" class="endFlip">翻看判词</button>';
document.body.append(dialog);
const card=dialog.querySelector('.endCard'),spin=card.firstChild,flip=dialog.querySelector('.endFlip');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let index,reverse=false;

function paintFace(el,i,face='front'){
 const col=i%4,row=Math.floor(i/4);
 const [x,y,w,h]=face==='front'
  ? [[17,376,736,1096][col],row?545:16,335,506]
  : [[15,372,730,1089][col],row?549:15,344,520];
 el.style.backgroundSize=(1448/w*100)+'% '+(1086/h*100)+'%';
 el.style.backgroundPosition=(x/(1448-w)*100)+'% '+(y/(1086-h)*100)+'%';
 const [top,mid,bottom]=(face==='front'?frontInk:backInk)[i];
 el.style.setProperty('--patch-top',top);
 el.style.setProperty('--patch-mid',mid);
 el.style.setProperty('--patch-bottom',bottom);
 if(face==='front'){
  el.querySelector('.endName').textContent=types[i][0];
  el.querySelector('.endGerman').textContent=types[i][1];
 }else{
  el.querySelector('.endingJudgment').textContent=judgmentLines[i].join('\n');
 }
}

const thumbnails=types.map(([name,de],i)=>{
 const button=document.createElement('button');
 button.type='button';
 button.className='albumTile';
 button.innerHTML='<span class="albumArt" aria-hidden="true"><span class="endTypography"><span class="endName"></span><span class="endGerman" lang="de"></span></span></span><span class="albumStatus"></span>';
 paintFace(button.querySelector('.albumArt'),i);
 button.onclick=()=>reveal(i);
 album.querySelector('.albumGrid').append(button);
 return button;
});
function refreshAlbum(){
 thumbnails.forEach((button,i)=>{
  const collected=earned.has(i);
  button.classList.toggle('collected',collected);
  button.querySelector('.albumStatus').textContent=collected?'已获得':'未获得';
  button.setAttribute('aria-label',types[i].slice(0,2).join(' ')+'，'+(collected?'已获得':'未获得')+'，查看卡片');
 });
 album.querySelector('.albumCount').textContent=earned.size+' / '+types.length;
}
export function awardEnding(i){
 if(!validIndex(i)||earned.has(i))return;
 earned.add(i);
 try {localStorage.setItem(collectionKey,JSON.stringify([...earned]));} catch {}
 refreshAlbum();
}
export function openEndingBook(){
 if(album.open||dialog.open)return;
 refreshAlbum();
 album.showModal();
}
album.querySelector('.albumClose').onclick=()=>album.close();
album.onkeydown=e=>e.stopPropagation();

function label(){
 card.setAttribute('aria-label',reverse?types[index][2]+' 翻回正面':types[index].slice(0,2).join(' ')+' 翻看判词');
 flip.textContent=reverse?'翻回正面':'翻看判词';
}
function turn(){
 if(card.classList.contains('turning'))return;
 reverse=!reverse;
 card.classList.toggle('reverse',reverse);
 if(!motion.matches)card.classList.add('turning');
 label();
}
card.addEventListener('animationend',e=>{if(e.animationName==='cardLift')card.classList.remove('turning')});
card.onclick=flip.onclick=turn;
dialog.querySelector('.endClose').onclick=()=>dialog.close();
dialog.onkeydown=e=>e.stopPropagation();
dialog.onclose=()=>{card.classList.remove('turning','reverse');};
export function reveal(i){
 if(!validIndex(i)||dialog.open)return;
 index=i;reverse=false;
 card.classList.remove('turning','reverse');
 paintFace(spin.querySelector('.front'),i,'front');
 paintFace(spin.querySelector('.back'),i,'back');
 label();dialog.showModal();
}
export function endingOpen(){return dialog.open||album.open;}
refreshAlbum();
