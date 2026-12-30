(()=>{var Oh=[1,2,4,5,7,8,10],vm=[[[67,-100,33],[67,100,-67],[-133,0,33]],[[0,67,133],[0,67,-67],[0,-133,-67]],[[0,67,-67],[0,-133,-67],[0,67,133]],[[0,67,67],[-100,-133,-33],[100,67,-33]],[[-33,-100,-33],[67,0,67],[-33,100,-33]],[[-33,67,33],[-33,-133,33],[67,67,-67]],[[-33,-100,0],[-33,100,0],[67,0,0]]],Lr=[["守灯人","Der Lampenwärter","你把春天收进抽屉，只在自己点灯时打开。"],["校勘者","Der Philologe","你先怀疑，再收藏；连怀念都要核对过出处。"],["拾遗者","Der Sammler","别人往前走，你回头把消逝的东西一件件捡起来。"],["编年史家","Der Chronist","你记录一切，却不轻易相信记录。"],["候鸟","Der Wartende","你在门前等一个还没到的季节，等得很安静。"],["守夜人","Der Nachtwächter","黑暗里你不闭眼，也不喊叫。"],["报春者","Der Bote","你听见布谷鸟就先动身，还顺手拉上别人。"],["寓言家","Der Fabeldichter","你从故事里取走教训，把故事留在原地。"]];function bm(e,t){if(e.size!==12||!Array.from({length:12},(r,i)=>e.has(i)).every(Boolean))return null;const n=[0,0,0];for(const[r,i]of Oh.entries()){const a=t.get(i);if(![0,1,2].includes(a))return null;vm[r][a].forEach((s,o)=>n[o]+=s)}return n.reduce((r,i)=>r*2+ +(i<0),0)}var zh="poetic-journey.earned-endings.v1",Ru=e=>Number.isInteger(e)&&e>=0&&e<Lr.length,xm=[["你把春天收进抽屉，","只在自己点灯时打开。"],["你先怀疑，再收藏；","连怀念都要核对过出处。"],["别人往前走，","你回头把消逝的东西","一件件捡起来。"],["你记录一切，","却不轻易相信记录。"],["你在门前等一个","还没到的季节，","等得很安静。"],["黑暗里你不闭眼，","也不喊叫。"],["你听见布谷鸟就先动身，","还顺手拉上别人。"],["你从故事里取走教训，","把故事留在原地。"]],Em=[["#382919","#332719","#2c2518"],["#424030","#343529","#292d21"],["#45392f","#352c23","#2b241d"],["#3a291a","#332518","#2e2417"],["#413b2c","#353225","#2c2b1e"],["#27303a","#22292e","#1c2124"],["#3d3e22","#353620","#2c2e1b"],["#412d26","#392824","#352322"]],_m=[["#4b331f","#3f2d1b","#3c2919"],["#444735","#373b2b","#33382a"],["#492f2b","#3e2924","#3c2823"],["#4a3c25","#3d321e","#3b301c"],["#394744","#34413e","#354340"],["#1a293b","#17232f","#162433"],["#33371f","#2d301b","#2a301c"],["#402b28","#392823","#3d2828"]],wi=new Set;try{const e=JSON.parse(localStorage.getItem(zh)||"[]");Array.isArray(e)&&e.filter(Ru).forEach(t=>wi.add(t))}catch{}var Fn=document.createElement("dialog");Fn.id="endingAlbum",Fn.setAttribute("aria-labelledby","endingAlbumTitle"),Fn.innerHTML=`<header class="albumHeader">
 <h2 id="endingAlbumTitle">结局册</h2>
 <div class="albumCount" aria-live="polite"></div>
 <button type="button" class="albumClose" aria-label="关闭结局册" autofocus>×</button>
 </header>
 <div class="albumGrid"></div>
 <p class="albumHint">点击任意卡片，翻阅正反面</p>`,document.body.append(Fn);var pn=document.createElement("dialog");pn.id="literaryEnding",pn.setAttribute("aria-label","文学人格结局卡"),pn.innerHTML='<button type="button" class="endClose" aria-label="关闭结局卡" autofocus>×</button><button type="button" class="endCard"><span class="endSpin"><span class="endFace front"><span class="endTypography"><span class="endName"></span><span class="endGerman" lang="de"></span></span></span><span class="endFace back"><span class="endingJudgment"></span></span></span></button><button type="button" class="endFlip">翻看判词</button>',document.body.append(pn);var rr=pn.querySelector(".endCard"),Hh=rr.firstChild,Gh=pn.querySelector(".endFlip"),ym=matchMedia("(prefers-reduced-motion: reduce)"),Bu,Si=!1;function Pu(e,t,n="front"){const r=t%4,i=Math.floor(t/4),[a,s,o,u]=n==="front"?[[17,376,736,1096][r],i?545:16,335,506]:[[15,372,730,1089][r],i?549:15,344,520];e.style.backgroundSize=1448/o*100+"% "+1086/u*100+"%",e.style.backgroundPosition=a/(1448-o)*100+"% "+s/(1086-u)*100+"%";const[c,l,h]=(n==="front"?Em:_m)[t];e.style.setProperty("--patch-top",c),e.style.setProperty("--patch-mid",l),e.style.setProperty("--patch-bottom",h),n==="front"?(e.querySelector(".endName").textContent=Lr[t][0],e.querySelector(".endGerman").textContent=Lr[t][1]):e.querySelector(".endingJudgment").textContent=xm[t].join(`
`)}var Fm=Lr.map(([e,t],n)=>{const r=document.createElement("button");return r.type="button",r.className="albumTile",r.innerHTML='<span class="albumArt" aria-hidden="true"><span class="endTypography"><span class="endName"></span><span class="endGerman" lang="de"></span></span></span><span class="albumStatus"></span>',Pu(r.querySelector(".albumArt"),n),r.onclick=()=>Wh(n),Fn.querySelector(".albumGrid").append(r),r});function Lu(){Fm.forEach((e,t)=>{const n=wi.has(t);e.classList.toggle("collected",n),e.querySelector(".albumStatus").textContent=n?"已获得":"未获得",e.setAttribute("aria-label",Lr[t].slice(0,2).join(" ")+"，"+(n?"已获得":"未获得")+"，查看卡片")}),Fn.querySelector(".albumCount").textContent=wi.size+" / "+Lr.length}function Am(e){if(!(!Ru(e)||wi.has(e))){wi.add(e);try{localStorage.setItem(zh,JSON.stringify([...wi]))}catch{}Lu()}}function Mm(){Fn.open||pn.open||(Lu(),Fn.showModal())}Fn.querySelector(".albumClose").onclick=()=>Fn.close(),Fn.onkeydown=e=>e.stopPropagation();function Vh(){rr.setAttribute("aria-label",Si?Lr[Bu][2]+" 翻回正面":Lr[Bu].slice(0,2).join(" ")+" 翻看判词"),Gh.textContent=Si?"翻回正面":"翻看判词"}function Cm(){rr.classList.contains("turning")||(Si=!Si,rr.classList.toggle("reverse",Si),ym.matches||rr.classList.add("turning"),Vh())}rr.addEventListener("animationend",e=>{e.animationName==="cardLift"&&rr.classList.remove("turning")}),rr.onclick=Gh.onclick=Cm,pn.querySelector(".endClose").onclick=()=>pn.close(),pn.onkeydown=e=>e.stopPropagation(),pn.onclose=()=>{rr.classList.remove("turning","reverse")};function Wh(e){!Ru(e)||pn.open||(Bu=e,Si=!1,rr.classList.remove("turning","reverse"),Pu(Hh.querySelector(".front"),e,"front"),Pu(Hh.querySelector(".back"),e,"back"),Vh(),pn.showModal())}function jh(){return pn.open||Fn.open}Lu();var Nu="170",wm=2,Iu=0,ku=1,St=2,Ba=2,ri=100,Sm=101,Tm=102,Dm=200,Rm=201,Bm=202,Pm=203,Uu=204,Ou=205,Lm=206,Nm=207,Im=208,km=209,Um=210,Om=211,zm=212,Hm=213,Gm=214,Vm=0,Wm=1,jm=2,qm=3,Xm=4,Km=5,Ym=6,Jm=7,Zm=7,qh="attached",Qm="detached",Xh=300,Ti=301,Di=302,zu=303,Hu=304,ks=306,fr=1e3,Ri=1001,Us=1002,bn=1003,Kh=1004,Pa=1005,fn=1006,Os=1007,ir=1008,Nr=1009,Yh=1010,Jh=1011,La=1012,Gu=1013,ii=1014,zn=1015,Bi=1016,Vu=1017,Wu=1018,Pi=1020,Zh=35902,Qh=1021,$h=1022,An=1023,ed=1024,td=1025,Na=1026,Li=1027,ju=1028,qu=1029,Xu=1030,Ku=1031,Yu=1033,zs=33776,Hs=33777,Gs=33778,Vs=33779,Ju=35840,Zu=35841,Qu=35842,$u=35843,el=36196,tl=37492,nl=37496,rl=37808,il=37809,al=37810,sl=37811,ol=37812,ul=37813,ll=37814,cl=37815,hl=37816,dl=37817,pl=37818,fl=37819,ml=37820,gl=37821,Ws=36492,vl=36494,bl=36495,nd=36283,xl=36284,El=36285,_l=36286,Ia=2300,ka=2301,yl=2302,rd=2400,id=2401,ad=2402,$m=0,sd=1,Fl=2,Ni="",mt="srgb",nn="srgb-linear",js="linear",ut="srgb",Ii=7680,eg=512,tg=513,ng=514,rg=515,ig=516,ag=517,sg=518,og=519,qs=35044,ug=35048,od="300 es",ki=2e3,Xs=2001,Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const n=this._listeners[e];if(n!==void 0){const r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const t=this._listeners[e.type];if(t!==void 0){e.target=this;const n=t.slice(0);for(let r=0,i=n.length;r<i;r++)n[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ud=1234567,Oi=Math.PI/180,zi=180/Math.PI;function Mn(){const e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0,r=4294967295*Math.random()|0;return(Jt[255&e]+Jt[e>>8&255]+Jt[e>>16&255]+Jt[e>>24&255]+"-"+Jt[255&t]+Jt[t>>8&255]+"-"+Jt[t>>16&15|64]+Jt[t>>24&255]+"-"+Jt[63&n|128]+Jt[n>>8&255]+"-"+Jt[n>>16&255]+Jt[n>>24&255]+Jt[255&r]+Jt[r>>8&255]+Jt[r>>16&255]+Jt[r>>24&255]).toLowerCase()}function It(e,t,n){return Math.max(t,Math.min(n,e))}function Al(e,t){return(e%t+t)%t}function Ua(e,t,n){return(1-n)*e+n*t}function Hn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function at(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(4294967295*e);case Uint16Array:return Math.round(65535*e);case Uint8Array:return Math.round(255*e);case Int32Array:return Math.round(2147483647*e);case Int16Array:return Math.round(32767*e);case Int8Array:return Math.round(127*e);default:throw new Error("Invalid component type.")}}var Xt={DEG2RAD:Oi,RAD2DEG:zi,generateUUID:Mn,clamp:It,euclideanModulo:Al,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e!==t?(n-e)/(t-e):0},lerp:Ua,damp:function(e,t,n,r){return Ua(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(Al(e,2*t)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(6*e-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ud=e);let t=ud+=1831565813;return t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*Oi},radToDeg:function(e){return e*zi},isPowerOfTwo:function(e){return!(e&e-1)&&e!==0},ceilPowerOfTwo:function(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))},floorPowerOfTwo:function(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))},setQuaternionFromProperEuler:function(e,t,n,r,i){const a=Math.cos,s=Math.sin,o=a(n/2),u=s(n/2),c=a((t+r)/2),l=s((t+r)/2),h=a((t-r)/2),d=s((t-r)/2),p=a((r-t)/2),v=s((r-t)/2);switch(i){case"XYX":e.set(o*l,u*h,u*d,o*c);break;case"YZY":e.set(u*d,o*l,u*h,o*c);break;case"ZXZ":e.set(u*h,u*d,o*l,o*c);break;case"XZX":e.set(o*l,u*v,u*p,o*c);break;case"YXY":e.set(u*p,o*l,u*v,o*c);break;case"ZYZ":e.set(u*v,u*p,o*l,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:at,denormalize:Hn},he=class Vf{constructor(t=0,n=0){Vf.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,r=this.y,i=t.elements;return this.x=i[0]*n+i[3]*r+i[6],this.y=i[1]*n+i[4]*r+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this}clampLength(t,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(t)/n;return Math.acos(It(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,r=this.y-t.y;return n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,r){return this.x=t.x+(n.x-t.x)*r,this.y=t.y+(n.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const r=Math.cos(n),i=Math.sin(n),a=this.x-t.x,s=this.y-t.y;return this.x=a*r-s*i+t.x,this.y=a*i+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ie=class Wf{constructor(t,n,r,i,a,s,o,u,c){Wf.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,s,o,u,c)}set(t,n,r,i,a,s,o,u,c){const l=this.elements;return l[0]=t,l[1]=i,l[2]=o,l[3]=n,l[4]=a,l[5]=u,l[6]=r,l[7]=s,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,r=t.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(t,n,r){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const r=t.elements,i=n.elements,a=this.elements,s=r[0],o=r[3],u=r[6],c=r[1],l=r[4],h=r[7],d=r[2],p=r[5],v=r[8],b=i[0],m=i[3],x=i[6],g=i[1],f=i[4],E=i[7],y=i[2],_=i[5],F=i[8];return a[0]=s*b+o*g+u*y,a[3]=s*m+o*f+u*_,a[6]=s*x+o*E+u*F,a[1]=c*b+l*g+h*y,a[4]=c*m+l*f+h*_,a[7]=c*x+l*E+h*F,a[2]=d*b+p*g+v*y,a[5]=d*m+p*f+v*_,a[8]=d*x+p*E+v*F,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],r=t[1],i=t[2],a=t[3],s=t[4],o=t[5],u=t[6],c=t[7],l=t[8];return n*s*l-n*o*c-r*a*l+r*o*u+i*a*c-i*s*u}invert(){const t=this.elements,n=t[0],r=t[1],i=t[2],a=t[3],s=t[4],o=t[5],u=t[6],c=t[7],l=t[8],h=l*s-o*c,d=o*u-l*a,p=c*a-s*u,v=n*h+r*d+i*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/v;return t[0]=h*b,t[1]=(i*c-l*r)*b,t[2]=(o*r-i*s)*b,t[3]=d*b,t[4]=(l*n-i*u)*b,t[5]=(i*a-o*n)*b,t[6]=p*b,t[7]=(r*u-c*n)*b,t[8]=(s*n-r*a)*b,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,r,i,a,s,o){const u=Math.cos(a),c=Math.sin(a);return this.set(r*u,r*c,-r*(u*s+c*o)+s+t,-i*c,i*u,-i*(-c*s+u*o)+o+n,0,0,1),this}scale(t,n){return this.premultiply(Ml.makeScale(t,n)),this}rotate(t){return this.premultiply(Ml.makeRotation(-t)),this}translate(t,n){return this.premultiply(Ml.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),r=Math.sin(t);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,r=t.elements;for(let i=0;i<9;i++)if(n[i]!==r[i])return!1;return!0}fromArray(t,n=0){for(let r=0;r<9;r++)this.elements[r]=t[r+n];return this}toArray(t=[],n=0){const r=this.elements;return t[n]=r[0],t[n+1]=r[1],t[n+2]=r[2],t[n+3]=r[3],t[n+4]=r[4],t[n+5]=r[5],t[n+6]=r[6],t[n+7]=r[7],t[n+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ml=new Ie;function ld(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Oa(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function lg(){const e=Oa("canvas");return e.style.display="block",e}var cd={};function za(e){e in cd||(cd[e]=!0,console.warn(e))}var Xe={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(e,t,n){return this.enabled!==!1&&t!==n&&t&&n&&(this.spaces[t].transfer===ut&&(e.r=mr(e.r),e.g=mr(e.g),e.b=mr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===ut&&(e.r=Hi(e.r),e.g=Hi(e.g),e.b=Hi(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===Ni?js:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}};function mr(e){return e<.04045?.0773993808*e:Math.pow(.9478672986*e+.0521327014,2.4)}function Hi(e){return e<.0031308?12.92*e:1.055*Math.pow(e,.41666)-.055}var hd=[.64,.33,.3,.6,.15,.06],dd=[.2126,.7152,.0722],pd=[.3127,.329],fd=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),md=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Gi;Xe.define({[nn]:{primaries:hd,whitePoint:pd,transfer:js,toXYZ:fd,fromXYZ:md,luminanceCoefficients:dd,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:hd,whitePoint:pd,transfer:ut,toXYZ:fd,fromXYZ:md,luminanceCoefficients:dd,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}});var cg=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gi===void 0&&(Gi=Oa("canvas")),Gi.width=e.width,Gi.height=e.height;const n=Gi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Gi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Oa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let a=0;a<i.length;a++)i[a]=255*mr(i[a]/255);return n.putImageData(r,0,0),t}if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*mr(t[n]/255)):t[n]=mr(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hg=0,gd=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Mn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let i;if(Array.isArray(r)){i=[];for(let a=0,s=r.length;a<s;a++)r[a].isDataTexture?i.push(Cl(r[a].image)):i.push(Cl(r[a]))}else i=Cl(r);n.url=i}return t||(e.images[this.uuid]=n),n}};function Cl(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?cg.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dg=0,rn=class Tu extends Ui{constructor(t=Tu.DEFAULT_IMAGE,n=Tu.DEFAULT_MAPPING,r=1001,i=1001,a=1006,s=1008,o=1023,u=1009,c=Tu.DEFAULT_ANISOTROPY,l=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Mn(),this.name="",this.source=new gd(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=u,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fr:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case Us:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case fr:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case Us:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null,rn.DEFAULT_MAPPING=Xh,rn.DEFAULT_ANISOTROPY=1;var st=class jf{constructor(t=0,n=0,r=0,i=1){jf.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,r,i){return this.x=t,this.y=n,this.z=r,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,r=this.y,i=this.z,a=this.w,s=t.elements;return this.x=s[0]*n+s[4]*r+s[8]*i+s[12]*a,this.y=s[1]*n+s[5]*r+s[9]*i+s[13]*a,this.z=s[2]*n+s[6]*r+s[10]*i+s[14]*a,this.w=s[3]*n+s[7]*r+s[11]*i+s[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,r,i,a;const u=t.elements,c=u[0],l=u[4],h=u[8],d=u[1],p=u[5],v=u[9],b=u[2],m=u[6],x=u[10];if(Math.abs(l-d)<.01&&Math.abs(h-b)<.01&&Math.abs(v-m)<.01){if(Math.abs(l+d)<.1&&Math.abs(h+b)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const f=(c+1)/2,E=(p+1)/2,y=(x+1)/2,_=(l+d)/4,F=(h+b)/4,C=(v+m)/4;return f>E&&f>y?f<.01?(r=0,i=.707106781,a=.707106781):(r=Math.sqrt(f),i=_/r,a=F/r):E>y?E<.01?(r=.707106781,i=0,a=.707106781):(i=Math.sqrt(E),r=_/i,a=C/i):y<.01?(r=.707106781,i=.707106781,a=0):(a=Math.sqrt(y),r=F/a,i=C/a),this.set(r,i,a,n),this}let g=Math.sqrt((m-v)*(m-v)+(h-b)*(h-b)+(d-l)*(d-l));return Math.abs(g)<.001&&(g=1),this.x=(m-v)/g,this.y=(h-b)/g,this.z=(d-l)/g,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this.w=Math.max(t.w,Math.min(n.w,this.w)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this.w=Math.max(t,Math.min(n,this.w)),this}clampLength(t,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,r){return this.x=t.x+(n.x-t.x)*r,this.y=t.y+(n.y-t.y)*r,this.z=t.z+(n.z-t.z)*r,this.w=t.w+(n.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pg=class extends Ui{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const i=new rn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);i.flipY=!1,i.generateMipmaps=n.generateMipmaps,i.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let s=0;s<a;s++)this.textures[s]=i.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new gd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends pg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vd=class extends rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},bd=class extends rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},lt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,s){let o=n[r+0],u=n[r+1],c=n[r+2],l=n[r+3];const h=i[a+0],d=i[a+1],p=i[a+2],v=i[a+3];if(s===0)return e[t+0]=o,e[t+1]=u,e[t+2]=c,void(e[t+3]=l);if(s===1)return e[t+0]=h,e[t+1]=d,e[t+2]=p,void(e[t+3]=v);if(l!==v||o!==h||u!==d||c!==p){let b=1-s;const m=o*h+u*d+c*p+l*v,x=m>=0?1:-1,g=1-m*m;if(g>Number.EPSILON){const E=Math.sqrt(g),y=Math.atan2(E,m*x);b=Math.sin(b*y)/E,s=Math.sin(s*y)/E}const f=s*x;if(o=o*b+h*f,u=u*b+d*f,c=c*b+p*f,l=l*b+v*f,b===1-s){const E=1/Math.sqrt(o*o+u*u+c*c+l*l);o*=E,u*=E,c*=E,l*=E}}e[t]=o,e[t+1]=u,e[t+2]=c,e[t+3]=l}static multiplyQuaternionsFlat(e,t,n,r,i,a){const s=n[r],o=n[r+1],u=n[r+2],c=n[r+3],l=i[a],h=i[a+1],d=i[a+2],p=i[a+3];return e[t]=s*p+c*l+o*d-u*h,e[t+1]=o*p+c*h+u*l-s*d,e[t+2]=u*p+c*d+s*h-o*l,e[t+3]=c*p-s*l-o*h-u*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,i=e._z,a=e._order,s=Math.cos,o=Math.sin,u=s(n/2),c=s(r/2),l=s(i/2),h=o(n/2),d=o(r/2),p=o(i/2);switch(a){case"XYZ":this._x=h*c*l+u*d*p,this._y=u*d*l-h*c*p,this._z=u*c*p+h*d*l,this._w=u*c*l-h*d*p;break;case"YXZ":this._x=h*c*l+u*d*p,this._y=u*d*l-h*c*p,this._z=u*c*p-h*d*l,this._w=u*c*l+h*d*p;break;case"ZXY":this._x=h*c*l-u*d*p,this._y=u*d*l+h*c*p,this._z=u*c*p+h*d*l,this._w=u*c*l-h*d*p;break;case"ZYX":this._x=h*c*l-u*d*p,this._y=u*d*l+h*c*p,this._z=u*c*p-h*d*l,this._w=u*c*l+h*d*p;break;case"YZX":this._x=h*c*l+u*d*p,this._y=u*d*l+h*c*p,this._z=u*c*p-h*d*l,this._w=u*c*l-h*d*p;break;case"XZY":this._x=h*c*l-u*d*p,this._y=u*d*l-h*c*p,this._z=u*c*p+h*d*l,this._w=u*c*l+h*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],s=t[5],o=t[9],u=t[2],c=t[6],l=t[10],h=n+s+l;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(c-o)*d,this._y=(i-u)*d,this._z=(a-r)*d}else if(n>s&&n>l){const d=2*Math.sqrt(1+n-s-l);this._w=(c-o)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(i+u)/d}else if(s>l){const d=2*Math.sqrt(1+s-n-l);this._w=(i-u)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(o+c)/d}else{const d=2*Math.sqrt(1+l-n-s);this._w=(a-r)/d,this._x=(i+u)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,i=e._z,a=e._w,s=t._x,o=t._y,u=t._z,c=t._w;return this._x=n*c+a*s+r*u-i*o,this._y=r*c+a*o+i*s-n*u,this._z=i*c+a*u+n*o-r*s,this._w=a*c-n*s-r*o-i*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,i=this._z,a=this._w;let s=a*e._w+n*e._x+r*e._y+i*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;const o=1-s*s;if(o<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*i+t*this._z,this.normalize(),this}const u=Math.sqrt(o),c=Math.atan2(u,s),l=Math.sin((1-t)*c)/u,h=Math.sin(t*c)/u;return this._w=a*l+this._w*h,this._x=n*l+this._x*h,this._y=r*l+this._y*h,this._z=i*l+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class qf{constructor(t=0,n=0,r=0){qf.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(t,n,r){return r===void 0&&(r=this.z),this.x=t,this.y=n,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(xd.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(xd.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,r=this.y,i=this.z,a=t.elements;return this.x=a[0]*n+a[3]*r+a[6]*i,this.y=a[1]*n+a[4]*r+a[7]*i,this.z=a[2]*n+a[5]*r+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,r=this.y,i=this.z,a=t.elements,s=1/(a[3]*n+a[7]*r+a[11]*i+a[15]);return this.x=(a[0]*n+a[4]*r+a[8]*i+a[12])*s,this.y=(a[1]*n+a[5]*r+a[9]*i+a[13])*s,this.z=(a[2]*n+a[6]*r+a[10]*i+a[14])*s,this}applyQuaternion(t){const n=this.x,r=this.y,i=this.z,a=t.x,s=t.y,o=t.z,u=t.w,c=2*(s*i-o*r),l=2*(o*n-a*i),h=2*(a*r-s*n);return this.x=n+u*c+s*h-o*l,this.y=r+u*l+o*c-a*h,this.z=i+u*h+a*l-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,r=this.y,i=this.z,a=t.elements;return this.x=a[0]*n+a[4]*r+a[8]*i,this.y=a[1]*n+a[5]*r+a[9]*i,this.z=a[2]*n+a[6]*r+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Math.max(t.x,Math.min(n.x,this.x)),this.y=Math.max(t.y,Math.min(n.y,this.y)),this.z=Math.max(t.z,Math.min(n.z,this.z)),this}clampScalar(t,n){return this.x=Math.max(t,Math.min(n,this.x)),this.y=Math.max(t,Math.min(n,this.y)),this.z=Math.max(t,Math.min(n,this.z)),this}clampLength(t,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(t,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,r){return this.x=t.x+(n.x-t.x)*r,this.y=t.y+(n.y-t.y)*r,this.z=t.z+(n.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const r=t.x,i=t.y,a=t.z,s=n.x,o=n.y,u=n.z;return this.x=i*u-a*o,this.y=a*s-r*u,this.z=r*o-i*s,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const r=t.dot(this)/n;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return wl.copy(this).projectOnVector(t),this.sub(wl)}reflect(t){return this.sub(wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(t)/n;return Math.acos(It(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,r=this.y-t.y,i=this.z-t.z;return n*n+r*r+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,r){const i=Math.sin(n)*t;return this.x=i*Math.sin(r),this.y=Math.cos(n)*t,this.z=i*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,r){return this.x=t*Math.sin(n),this.y=r,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=r,this.z=i,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,4*n)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,3*n)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=2*Math.random()-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(t),this.y=n,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wl=new A,xd=new lt,Cn=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const i=n.getAttribute("position");if(t===!0&&i!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=i.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,Gn):Gn.fromBufferAttribute(i,a),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ks.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ks.copy(n.boundingBox)),Ks.applyMatrix4(e.matrixWorld),this.union(Ks)}const r=e.children;for(let i=0,a=r.length;i<a;i++)this.expandByObject(r[i],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ha),Ys.subVectors(this.max,Ha),Vi.subVectors(e.a,Ha),Wi.subVectors(e.b,Ha),ji.subVectors(e.c,Ha),Ir.subVectors(Wi,Vi),kr.subVectors(ji,Wi),si.subVectors(Vi,ji);let t=[0,-Ir.z,Ir.y,0,-kr.z,kr.y,0,-si.z,si.y,Ir.z,0,-Ir.x,kr.z,0,-kr.x,si.z,0,-si.x,-Ir.y,Ir.x,0,-kr.y,kr.x,0,-si.y,si.x,0];return!!Sl(t,Vi,Wi,ji,Ys)&&(t=[1,0,0,0,1,0,0,0,1],!!Sl(t,Vi,Wi,ji,Ys)&&(Js.crossVectors(Ir,kr),t=[Js.x,Js.y,Js.z],Sl(t,Vi,Wi,ji,Ys)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Gn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gr=[new A,new A,new A,new A,new A,new A,new A,new A],Gn=new A,Ks=new Cn,Vi=new A,Wi=new A,ji=new A,Ir=new A,kr=new A,si=new A,Ha=new A,Ys=new A,Js=new A,oi=new A;function Sl(e,t,n,r,i){for(let a=0,s=e.length-3;a<=s;a+=3){oi.fromArray(e,a);const o=i.x*Math.abs(oi.x)+i.y*Math.abs(oi.y)+i.z*Math.abs(oi.z),u=t.dot(oi),c=n.dot(oi),l=r.dot(oi);if(Math.max(-Math.max(u,c,l),Math.min(u,c,l))>o)return!1}return!0}var fg=new Cn,Ga=new A,Tl=new A,Vn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):fg.setFromPoints(e).getCenter(n);let r=0;for(let i=0,a=e.length;i<a;i++)r=Math.max(r,n.distanceToSquared(e[i]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ga.subVectors(e,this.center);const t=Ga.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=.5*(n-this.radius);this.center.addScaledVector(Ga,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ga.copy(e.center).add(Tl)),this.expandByPoint(Ga.copy(e.center).sub(Tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},vr=new A,Dl=new A,Zs=new A,Ur=new A,Rl=new A,Qs=new A,Bl=new A,Va=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=vr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vr.copy(this.origin).addScaledVector(this.direction,t),vr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Dl.copy(e).add(t).multiplyScalar(.5),Zs.copy(t).sub(e).normalize(),Ur.copy(this.origin).sub(Dl);const i=.5*e.distanceTo(t),a=-this.direction.dot(Zs),s=Ur.dot(this.direction),o=-Ur.dot(Zs),u=Ur.lengthSq(),c=Math.abs(1-a*a);let l,h,d,p;if(c>0)if(l=a*o-s,h=a*s-o,p=i*c,l>=0)if(h>=-p)if(h<=p){const v=1/c;l*=v,h*=v,d=l*(l+a*h+2*s)+h*(a*l+h+2*o)+u}else h=i,l=Math.max(0,-(a*h+s)),d=-l*l+h*(h+2*o)+u;else h=-i,l=Math.max(0,-(a*h+s)),d=-l*l+h*(h+2*o)+u;else h<=-p?(l=Math.max(0,-(-a*i+s)),h=l>0?-i:Math.min(Math.max(-i,-o),i),d=-l*l+h*(h+2*o)+u):h<=p?(l=0,h=Math.min(Math.max(-i,-o),i),d=h*(h+2*o)+u):(l=Math.max(0,-(a*i+s)),h=l>0?i:Math.min(Math.max(-i,-o),i),d=-l*l+h*(h+2*o)+u);else h=a>0?-i:i,l=Math.max(0,-(a*h+s)),d=-l*l+h*(h+2*o)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,l),r&&r.copy(Dl).addScaledVector(Zs,h),d}intersectSphere(e,t){vr.subVectors(e.center,this.origin);const n=vr.dot(this.direction),r=vr.dot(vr)-n*n,i=e.radius*e.radius;if(r>i)return null;const a=Math.sqrt(i-r),s=n-a,o=n+a;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,s,o;const u=1/this.direction.x,c=1/this.direction.y,l=1/this.direction.z,h=this.origin;return u>=0?(n=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(n=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),c>=0?(i=(e.min.y-h.y)*c,a=(e.max.y-h.y)*c):(i=(e.max.y-h.y)*c,a=(e.min.y-h.y)*c),n>a||i>r?null:((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),l>=0?(s=(e.min.z-h.z)*l,o=(e.max.z-h.z)*l):(s=(e.max.z-h.z)*l,o=(e.min.z-h.z)*l),n>o||s>r?null:((s>n||n!=n)&&(n=s),(o<r||r!=r)&&(r=o),r<0?null:this.at(n>=0?n:r,t)))}intersectsBox(e){return this.intersectBox(e,vr)!==null}intersectTriangle(e,t,n,r,i){Rl.subVectors(t,e),Qs.subVectors(n,e),Bl.crossVectors(Rl,Qs);let a,s=this.direction.dot(Bl);if(s>0){if(r)return null;a=1}else{if(!(s<0))return null;a=-1,s=-s}Ur.subVectors(this.origin,e);const o=a*this.direction.dot(Qs.crossVectors(Ur,Qs));if(o<0)return null;const u=a*this.direction.dot(Rl.cross(Ur));if(u<0||o+u>s)return null;const c=-a*Ur.dot(Bl);return c<0?null:this.at(c/s,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class Uh{constructor(t,n,r,i,a,s,o,u,c,l,h,d,p,v,b,m){Uh.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,s,o,u,c,l,h,d,p,v,b,m)}set(t,n,r,i,a,s,o,u,c,l,h,d,p,v,b,m){const x=this.elements;return x[0]=t,x[4]=n,x[8]=r,x[12]=i,x[1]=a,x[5]=s,x[9]=o,x[13]=u,x[2]=c,x[6]=l,x[10]=h,x[14]=d,x[3]=p,x[7]=v,x[11]=b,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Uh().fromArray(this.elements)}copy(t){const n=this.elements,r=t.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(t){const n=this.elements,r=t.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,r){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,n,r){return this.set(t.x,n.x,r.x,0,t.y,n.y,r.y,0,t.z,n.z,r.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,r=t.elements,i=1/qi.setFromMatrixColumn(t,0).length(),a=1/qi.setFromMatrixColumn(t,1).length(),s=1/qi.setFromMatrixColumn(t,2).length();return n[0]=r[0]*i,n[1]=r[1]*i,n[2]=r[2]*i,n[3]=0,n[4]=r[4]*a,n[5]=r[5]*a,n[6]=r[6]*a,n[7]=0,n[8]=r[8]*s,n[9]=r[9]*s,n[10]=r[10]*s,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,r=t.x,i=t.y,a=t.z,s=Math.cos(r),o=Math.sin(r),u=Math.cos(i),c=Math.sin(i),l=Math.cos(a),h=Math.sin(a);if(t.order==="XYZ"){const d=s*l,p=s*h,v=o*l,b=o*h;n[0]=u*l,n[4]=-u*h,n[8]=c,n[1]=p+v*c,n[5]=d-b*c,n[9]=-o*u,n[2]=b-d*c,n[6]=v+p*c,n[10]=s*u}else if(t.order==="YXZ"){const d=u*l,p=u*h,v=c*l,b=c*h;n[0]=d+b*o,n[4]=v*o-p,n[8]=s*c,n[1]=s*h,n[5]=s*l,n[9]=-o,n[2]=p*o-v,n[6]=b+d*o,n[10]=s*u}else if(t.order==="ZXY"){const d=u*l,p=u*h,v=c*l,b=c*h;n[0]=d-b*o,n[4]=-s*h,n[8]=v+p*o,n[1]=p+v*o,n[5]=s*l,n[9]=b-d*o,n[2]=-s*c,n[6]=o,n[10]=s*u}else if(t.order==="ZYX"){const d=s*l,p=s*h,v=o*l,b=o*h;n[0]=u*l,n[4]=v*c-p,n[8]=d*c+b,n[1]=u*h,n[5]=b*c+d,n[9]=p*c-v,n[2]=-c,n[6]=o*u,n[10]=s*u}else if(t.order==="YZX"){const d=s*u,p=s*c,v=o*u,b=o*c;n[0]=u*l,n[4]=b-d*h,n[8]=v*h+p,n[1]=h,n[5]=s*l,n[9]=-o*l,n[2]=-c*l,n[6]=p*h+v,n[10]=d-b*h}else if(t.order==="XZY"){const d=s*u,p=s*c,v=o*u,b=o*c;n[0]=u*l,n[4]=-h,n[8]=c*l,n[1]=d*h+b,n[5]=s*l,n[9]=p*h-v,n[2]=v*h-p,n[6]=o*l,n[10]=b*h+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mg,t,gg)}lookAt(t,n,r){const i=this.elements;return xn.subVectors(t,n),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Or.crossVectors(r,xn),Or.lengthSq()===0&&(Math.abs(r.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Or.crossVectors(r,xn)),Or.normalize(),$s.crossVectors(xn,Or),i[0]=Or.x,i[4]=$s.x,i[8]=xn.x,i[1]=Or.y,i[5]=$s.y,i[9]=xn.y,i[2]=Or.z,i[6]=$s.z,i[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const r=t.elements,i=n.elements,a=this.elements,s=r[0],o=r[4],u=r[8],c=r[12],l=r[1],h=r[5],d=r[9],p=r[13],v=r[2],b=r[6],m=r[10],x=r[14],g=r[3],f=r[7],E=r[11],y=r[15],_=i[0],F=i[4],C=i[8],M=i[12],k=i[1],P=i[5],S=i[9],B=i[13],R=i[2],L=i[6],O=i[10],Y=i[14],q=i[3],ie=i[7],j=i[11],ee=i[15];return a[0]=s*_+o*k+u*R+c*q,a[4]=s*F+o*P+u*L+c*ie,a[8]=s*C+o*S+u*O+c*j,a[12]=s*M+o*B+u*Y+c*ee,a[1]=l*_+h*k+d*R+p*q,a[5]=l*F+h*P+d*L+p*ie,a[9]=l*C+h*S+d*O+p*j,a[13]=l*M+h*B+d*Y+p*ee,a[2]=v*_+b*k+m*R+x*q,a[6]=v*F+b*P+m*L+x*ie,a[10]=v*C+b*S+m*O+x*j,a[14]=v*M+b*B+m*Y+x*ee,a[3]=g*_+f*k+E*R+y*q,a[7]=g*F+f*P+E*L+y*ie,a[11]=g*C+f*S+E*O+y*j,a[15]=g*M+f*B+E*Y+y*ee,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],r=t[4],i=t[8],a=t[12],s=t[1],o=t[5],u=t[9],c=t[13],l=t[2],h=t[6],d=t[10],p=t[14];return t[3]*(+a*u*h-i*c*h-a*o*d+r*c*d+i*o*p-r*u*p)+t[7]*(+n*u*p-n*c*d+a*s*d-i*s*p+i*c*l-a*u*l)+t[11]*(+n*c*h-n*o*p-a*s*h+r*s*p+a*o*l-r*c*l)+t[15]*(-i*o*l-n*u*h+n*o*d+i*s*h-r*s*d+r*u*l)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,r){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=n,i[14]=r),this}invert(){const t=this.elements,n=t[0],r=t[1],i=t[2],a=t[3],s=t[4],o=t[5],u=t[6],c=t[7],l=t[8],h=t[9],d=t[10],p=t[11],v=t[12],b=t[13],m=t[14],x=t[15],g=h*m*c-b*d*c+b*u*p-o*m*p-h*u*x+o*d*x,f=v*d*c-l*m*c-v*u*p+s*m*p+l*u*x-s*d*x,E=l*b*c-v*h*c+v*o*p-s*b*p-l*o*x+s*h*x,y=v*h*u-l*b*u-v*o*d+s*b*d+l*o*m-s*h*m,_=n*g+r*f+i*E+a*y;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/_;return t[0]=g*F,t[1]=(b*d*a-h*m*a-b*i*p+r*m*p+h*i*x-r*d*x)*F,t[2]=(o*m*a-b*u*a+b*i*c-r*m*c-o*i*x+r*u*x)*F,t[3]=(h*u*a-o*d*a-h*i*c+r*d*c+o*i*p-r*u*p)*F,t[4]=f*F,t[5]=(l*m*a-v*d*a+v*i*p-n*m*p-l*i*x+n*d*x)*F,t[6]=(v*u*a-s*m*a-v*i*c+n*m*c+s*i*x-n*u*x)*F,t[7]=(s*d*a-l*u*a+l*i*c-n*d*c-s*i*p+n*u*p)*F,t[8]=E*F,t[9]=(v*h*a-l*b*a-v*r*p+n*b*p+l*r*x-n*h*x)*F,t[10]=(s*b*a-v*o*a+v*r*c-n*b*c-s*r*x+n*o*x)*F,t[11]=(l*o*a-s*h*a-l*r*c+n*h*c+s*r*p-n*o*p)*F,t[12]=y*F,t[13]=(l*b*i-v*h*i+v*r*d-n*b*d-l*r*m+n*h*m)*F,t[14]=(v*o*i-s*b*i-v*r*u+n*b*u+s*r*m-n*o*m)*F,t[15]=(s*h*i-l*o*i+l*r*u-n*h*u-s*r*d+n*o*d)*F,this}scale(t){const n=this.elements,r=t.x,i=t.y,a=t.z;return n[0]*=r,n[4]*=i,n[8]*=a,n[1]*=r,n[5]*=i,n[9]*=a,n[2]*=r,n[6]*=i,n[10]*=a,n[3]*=r,n[7]*=i,n[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,r,i))}makeTranslation(t,n,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),r=Math.sin(t);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),r=Math.sin(t);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const r=Math.cos(n),i=Math.sin(n),a=1-r,s=t.x,o=t.y,u=t.z,c=a*s,l=a*o;return this.set(c*s+r,c*o-i*u,c*u+i*o,0,c*o+i*u,l*o+r,l*u-i*s,0,c*u-i*o,l*u+i*s,a*u*u+r,0,0,0,0,1),this}makeScale(t,n,r){return this.set(t,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,n,r,i,a,s){return this.set(1,r,a,0,t,1,s,0,n,i,1,0,0,0,0,1),this}compose(t,n,r){const i=this.elements,a=n._x,s=n._y,o=n._z,u=n._w,c=a+a,l=s+s,h=o+o,d=a*c,p=a*l,v=a*h,b=s*l,m=s*h,x=o*h,g=u*c,f=u*l,E=u*h,y=r.x,_=r.y,F=r.z;return i[0]=(1-(b+x))*y,i[1]=(p+E)*y,i[2]=(v-f)*y,i[3]=0,i[4]=(p-E)*_,i[5]=(1-(d+x))*_,i[6]=(m+g)*_,i[7]=0,i[8]=(v+f)*F,i[9]=(m-g)*F,i[10]=(1-(d+b))*F,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,n,r){const i=this.elements;let a=qi.set(i[0],i[1],i[2]).length();const s=qi.set(i[4],i[5],i[6]).length(),o=qi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),t.x=i[12],t.y=i[13],t.z=i[14],Wn.copy(this);const u=1/a,c=1/s,l=1/o;return Wn.elements[0]*=u,Wn.elements[1]*=u,Wn.elements[2]*=u,Wn.elements[4]*=c,Wn.elements[5]*=c,Wn.elements[6]*=c,Wn.elements[8]*=l,Wn.elements[9]*=l,Wn.elements[10]*=l,n.setFromRotationMatrix(Wn),r.x=a,r.y=s,r.z=o,this}makePerspective(t,n,r,i,a,s,o=2e3){const u=this.elements,c=2*a/(n-t),l=2*a/(r-i),h=(n+t)/(n-t),d=(r+i)/(r-i);let p,v;if(o===ki)p=-(s+a)/(s-a),v=-2*s*a/(s-a);else{if(o!==Xs)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-s/(s-a),v=-s*a/(s-a)}return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=l,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=p,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,n,r,i,a,s,o=2e3){const u=this.elements,c=1/(n-t),l=1/(r-i),h=1/(s-a),d=(n+t)*c,p=(r+i)*l;let v,b;if(o===ki)v=(s+a)*h,b=-2*h;else{if(o!==Xs)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);v=a*h,b=-1*h}return u[0]=2*c,u[4]=0,u[8]=0,u[12]=-d,u[1]=0,u[5]=2*l,u[9]=0,u[13]=-p,u[2]=0,u[6]=0,u[10]=b,u[14]=-v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){const n=this.elements,r=t.elements;for(let i=0;i<16;i++)if(n[i]!==r[i])return!1;return!0}fromArray(t,n=0){for(let r=0;r<16;r++)this.elements[r]=t[r+n];return this}toArray(t=[],n=0){const r=this.elements;return t[n]=r[0],t[n+1]=r[1],t[n+2]=r[2],t[n+3]=r[3],t[n+4]=r[4],t[n+5]=r[5],t[n+6]=r[6],t[n+7]=r[7],t[n+8]=r[8],t[n+9]=r[9],t[n+10]=r[10],t[n+11]=r[11],t[n+12]=r[12],t[n+13]=r[13],t[n+14]=r[14],t[n+15]=r[15],t}},qi=new A,Wn=new Me,mg=new A(0,0,0),gg=new A(1,1,1),Or=new A,$s=new A,xn=new A,Ed=new Me,_d=new lt,br=class Xf{constructor(t=0,n=0,r=0,i=Xf.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,r,i=this._order){return this._x=t,this._y=n,this._z=r,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,r=!0){const i=t.elements,a=i[0],s=i[4],o=i[8],u=i[1],c=i[5],l=i[9],h=i[2],d=i[6],p=i[10];switch(n){case"XYZ":this._y=Math.asin(It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-It(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(u,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(It(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(u,a));break;case"ZYX":this._y=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(u,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(It(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-It(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-l,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,r){return Ed.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ed,n,r)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return _d.setFromEuler(this),this.setFromQuaternion(_d,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};br.DEFAULT_ORDER="XYZ";var Pl=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},vg=0,yd=new A,Xi=new lt,xr=new Me,eo=new A,Wa=new A,bg=new A,xg=new lt,Fd=new A(1,0,0),Ad=new A(0,1,0),Md=new A(0,0,1),Cd={type:"added"},Eg={type:"removed"},Ki={type:"childadded",child:null},Ll={type:"childremoved",child:null},Tt=class Du extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Du.DEFAULT_UP.clone();const t=new A,n=new br,r=new lt,i=new A(1,1,1);n._onChange((function(){r.setFromEuler(n,!1)})),r._onChange((function(){n.setFromQuaternion(r,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Me},normalMatrix:{value:new Ie}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=Du.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Du.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Xi.setFromAxisAngle(t,n),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(t,n){return Xi.setFromAxisAngle(t,n),this.quaternion.premultiply(Xi),this}rotateX(t){return this.rotateOnAxis(Fd,t)}rotateY(t){return this.rotateOnAxis(Ad,t)}rotateZ(t){return this.rotateOnAxis(Md,t)}translateOnAxis(t,n){return yd.copy(t).applyQuaternion(this.quaternion),this.position.add(yd.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Fd,t)}translateY(t){return this.translateOnAxis(Ad,t)}translateZ(t){return this.translateOnAxis(Md,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xr.copy(this.matrixWorld).invert())}lookAt(t,n,r){t.isVector3?eo.copy(t):eo.set(t,n,r);const i=this.parent;this.updateWorldMatrix(!0,!1),Wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xr.lookAt(Wa,eo,this.up):xr.lookAt(eo,Wa,this.up),this.quaternion.setFromRotationMatrix(xr),i&&(xr.extractRotation(i.matrixWorld),Xi.setFromRotationMatrix(xr),this.quaternion.premultiply(Xi.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cd),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(Eg),Ll.child=t,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xr.multiply(t.parent.matrixWorld)),t.applyMatrix4(xr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cd),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let r=0,i=this.children.length;r<i;r++){const a=this.children[r].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,r=[]){this[t]===n&&r.push(this);const i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].getObjectsByProperty(t,n,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,t,bg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,xg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let r=0,i=n.length;r<i;r++)n[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let r=0,i=n.length;r<i;r++)n[r].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let r=0,i=n.length;r<i;r++)n[r].updateMatrixWorld(t)}updateWorldMatrix(t,n){const r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",r={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};function a(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(t)),u.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const u=o.shapes;if(Array.isArray(u))for(let c=0,l=u.length;c<l;c++){const h=u[c];a(t.shapes,h)}else a(t.shapes,u)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let u=0,c=this.material.length;u<c;u++)o.push(a(t.materials,this.material[u]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const u=this.animations[o];i.animations.push(a(t.animations,u))}}if(n){const o=s(t.geometries),u=s(t.materials),c=s(t.textures),l=s(t.images),h=s(t.shapes),d=s(t.skeletons),p=s(t.animations),v=s(t.nodes);o.length>0&&(r.geometries=o),u.length>0&&(r.materials=u),c.length>0&&(r.textures=c),l.length>0&&(r.images=l),h.length>0&&(r.shapes=h),d.length>0&&(r.skeletons=d),p.length>0&&(r.animations=p),v.length>0&&(r.nodes=v)}return r.object=i,r;function s(o){const u=[];for(const c in o){const l=o[c];delete l.metadata,u.push(l)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let r=0;r<t.children.length;r++){const i=t.children[r];this.add(i.clone())}return this}};Tt.DEFAULT_UP=new A(0,1,0),Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new A,Er=new A,Nl=new A,_r=new A,Yi=new A,Ji=new A,wd=new A,Il=new A,kl=new A,Ul=new A,Ol=new st,zl=new st,Hl=new st,zr=class Da{constructor(t=new A,n=new A,r=new A){this.a=t,this.b=n,this.c=r}static getNormal(t,n,r,i){i.subVectors(r,n),jn.subVectors(t,n),i.cross(jn);const a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(t,n,r,i,a){jn.subVectors(i,n),Er.subVectors(r,n),Nl.subVectors(t,n);const s=jn.dot(jn),o=jn.dot(Er),u=jn.dot(Nl),c=Er.dot(Er),l=Er.dot(Nl),h=s*c-o*o;if(h===0)return a.set(0,0,0),null;const d=1/h,p=(c*u-o*l)*d,v=(s*l-o*u)*d;return a.set(1-p-v,v,p)}static containsPoint(t,n,r,i){return this.getBarycoord(t,n,r,i,_r)!==null&&_r.x>=0&&_r.y>=0&&_r.x+_r.y<=1}static getInterpolation(t,n,r,i,a,s,o,u){return this.getBarycoord(t,n,r,i,_r)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(a,_r.x),u.addScaledVector(s,_r.y),u.addScaledVector(o,_r.z),u)}static getInterpolatedAttribute(t,n,r,i,a,s){return Ol.setScalar(0),zl.setScalar(0),Hl.setScalar(0),Ol.fromBufferAttribute(t,n),zl.fromBufferAttribute(t,r),Hl.fromBufferAttribute(t,i),s.setScalar(0),s.addScaledVector(Ol,a.x),s.addScaledVector(zl,a.y),s.addScaledVector(Hl,a.z),s}static isFrontFacing(t,n,r,i){return jn.subVectors(r,n),Er.subVectors(t,n),jn.cross(Er).dot(i)<0}set(t,n,r){return this.a.copy(t),this.b.copy(n),this.c.copy(r),this}setFromPointsAndIndices(t,n,r,i){return this.a.copy(t[n]),this.b.copy(t[r]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,n,r,i){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Er.subVectors(this.a,this.b),.5*jn.cross(Er).length()}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Da.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Da.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return Da.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return Da.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Da.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const r=this.a,i=this.b,a=this.c;let s,o;Yi.subVectors(i,r),Ji.subVectors(a,r),Il.subVectors(t,r);const u=Yi.dot(Il),c=Ji.dot(Il);if(u<=0&&c<=0)return n.copy(r);kl.subVectors(t,i);const l=Yi.dot(kl),h=Ji.dot(kl);if(l>=0&&h<=l)return n.copy(i);const d=u*h-l*c;if(d<=0&&u>=0&&l<=0)return s=u/(u-l),n.copy(r).addScaledVector(Yi,s);Ul.subVectors(t,a);const p=Yi.dot(Ul),v=Ji.dot(Ul);if(v>=0&&p<=v)return n.copy(a);const b=p*c-u*v;if(b<=0&&c>=0&&v<=0)return o=c/(c-v),n.copy(r).addScaledVector(Ji,o);const m=l*v-p*h;if(m<=0&&h-l>=0&&p-v>=0)return wd.subVectors(a,i),o=(h-l)/(h-l+(p-v)),n.copy(i).addScaledVector(wd,o);const x=1/(m+b+d);return s=b*x,o=d*x,n.copy(r).addScaledVector(Yi,s).addScaledVector(Ji,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hr={h:0,s:0,l:0},to={h:0,s:0,l:0};function Gl(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+6*(t-e)*n:n<.5?t:n<2/3?e+6*(t-e)*(2/3-n):e}var xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Xe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Xe.workingColorSpace){if(e=Al(e,1),t=It(t,0,1),n=It(n,0,1),t===0)this.r=this.g=this.b=n;else{const i=n<=.5?n*(1+t):n+t-n*t,a=2*n-i;this.r=Gl(a,i,e+1/3),this.g=Gl(a,i,e),this.b=Gl(a,i,e-1/3)}return Xe.toWorkingColorSpace(this,r),this}setStyle(e,t=mt){function n(i){i!==void 0&&parseFloat(i)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i;const a=r[1],s=r[2];switch(a){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const i=r[1],a=i.length;if(a===3)return this.setRGB(parseInt(i.charAt(0),16)/15,parseInt(i.charAt(1),16)/15,parseInt(i.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(i,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){const n=Sd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return Xe.fromWorkingColorSpace(Zt.copy(this),e),65536*Math.round(It(255*Zt.r,0,255))+256*Math.round(It(255*Zt.g,0,255))+Math.round(It(255*Zt.b,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.fromWorkingColorSpace(Zt.copy(this),t);const n=Zt.r,r=Zt.g,i=Zt.b,a=Math.max(n,r,i),s=Math.min(n,r,i);let o,u;const c=(s+a)/2;if(s===a)o=0,u=0;else{const l=a-s;switch(u=c<=.5?l/(a+s):l/(2-a-s),a){case n:o=(r-i)/l+(r<i?6:0);break;case r:o=(i-n)/l+2;break;case i:o=(n-r)/l+4}o/=6}return e.h=o,e.s=u,e.l=c,e}getRGB(e,t=Xe.workingColorSpace){return Xe.fromWorkingColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=mt){Xe.fromWorkingColorSpace(Zt.copy(this),e);const t=Zt.r,n=Zt.g,r=Zt.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*r)})`}offsetHSL(e,t,n){return this.getHSL(Hr),this.setHSL(Hr.h+e,Hr.s+t,Hr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hr),e.getHSL(to);const n=Ua(Hr.h,to.h,t),r=Ua(Hr.s,to.s,t),i=Ua(Hr.l,to.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new xe;xe.NAMES=Sd;var _g=0,qn=class extends Ui{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=Mn(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uu,this.blendDst=Ou,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ii,this.stencilZFail=Ii,this.stencilZPass=Ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];r!==void 0?r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(i){const a=[];for(const s in i){const o=i[s];delete o.metadata,a.push(o)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uu&&(n.blendSrc=this.blendSrc),this.blendDst!==Ou&&(n.blendDst=this.blendDst),this.blendEquation!==ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ii&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ii&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ii&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){const i=r(e.textures),a=r(e.images);i.length>0&&(n.textures=i),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let i=0;i!==r;++i)n[i]=t[i].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},kt=class extends qn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},zE=yg();function yg(){const e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let u=0;u<256;++u){const c=u-127;c<-27?(r[u]=0,r[256|u]=32768,i[u]=24,i[256|u]=24):c<-14?(r[u]=1024>>-c-14,r[256|u]=1024>>-c-14|32768,i[u]=-c-1,i[256|u]=-c-1):c<=15?(r[u]=c+15<<10,r[256|u]=c+15<<10|32768,i[u]=13,i[256|u]=13):c<128?(r[u]=31744,r[256|u]=64512,i[u]=24,i[256|u]=24):(r[u]=31744,r[256|u]=64512,i[u]=13,i[256|u]=13)}const a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let u=1;u<1024;++u){let c=u<<13,l=0;for(;!(8388608&c);)c<<=1,l-=8388608;c&=-8388609,l+=947912704,a[u]=c|l}for(let u=1024;u<2048;++u)a[u]=939524096+(u-1024<<13);for(let u=1;u<31;++u)s[u]=u<<23;s[31]=1199570944,s[32]=2147483648;for(let u=33;u<63;++u)s[u]=2147483648+(u-32<<23);s[63]=3347054592;for(let u=1;u<64;++u)u!==32&&(o[u]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:s,offsetTable:o}}var Pt=new A,no=new he,et=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qs,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),r=at(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),r=at(r,this.array),i=at(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qs&&(e.usage=this.usage),e}},Td=class extends et{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Dd=class extends et{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ae=class extends et{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fg=0,wn=new Me,Vl=new Tt,Zi=new A,En=new Cn,ja=new Cn,Vt=new A,Je=class Kf extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ld(t)?Dd:Td)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,r=0){this.groups.push({start:t,count:n,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const a=new Ie().getNormalMatrix(t);r.applyNormalMatrix(a),r.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,n,r){return wn.makeTranslation(t,n,r),this.applyMatrix4(wn),this}scale(t,n,r){return wn.makeScale(t,n,r),this.applyMatrix4(wn),this}lookAt(t){return Vl.lookAt(t),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const r=[];for(let i=0,a=t.length;i<a;i++){const s=t[i];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ae(r,3))}else{for(let r=0,i=n.count;r<i;r++){const a=t[r];n.setXYZ(r,a.x,a.y,a.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let r=0,i=n.length;r<i;r++){const a=n[r];En.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new A,1/0);if(t){const r=this.boundingSphere.center;if(En.setFromBufferAttribute(t),n)for(let a=0,s=n.length;a<s;a++){const o=n[a];ja.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(En.min,ja.min),En.expandByPoint(Vt),Vt.addVectors(En.max,ja.max),En.expandByPoint(Vt)):(En.expandByPoint(ja.min),En.expandByPoint(ja.max))}En.getCenter(r);let i=0;for(let a=0,s=t.count;a<s;a++)Vt.fromBufferAttribute(t,a),i=Math.max(i,r.distanceToSquared(Vt));if(n)for(let a=0,s=n.length;a<s;a++){const o=n[a],u=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)Vt.fromBufferAttribute(o,c),u&&(Zi.fromBufferAttribute(t,c),Vt.add(Zi)),i=Math.max(i,r.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");const r=n.position,i=n.normal,a=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new et(new Float32Array(4*r.count),4));const s=this.getAttribute("tangent"),o=[],u=[];for(let C=0;C<r.count;C++)o[C]=new A,u[C]=new A;const c=new A,l=new A,h=new A,d=new he,p=new he,v=new he,b=new A,m=new A;function x(C,M,k){c.fromBufferAttribute(r,C),l.fromBufferAttribute(r,M),h.fromBufferAttribute(r,k),d.fromBufferAttribute(a,C),p.fromBufferAttribute(a,M),v.fromBufferAttribute(a,k),l.sub(c),h.sub(c),p.sub(d),v.sub(d);const P=1/(p.x*v.y-v.x*p.y);isFinite(P)&&(b.copy(l).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(P),m.copy(h).multiplyScalar(p.x).addScaledVector(l,-v.x).multiplyScalar(P),o[C].add(b),o[M].add(b),o[k].add(b),u[C].add(m),u[M].add(m),u[k].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:t.count}]);for(let C=0,M=g.length;C<M;++C){const k=g[C],P=k.start;for(let S=P,B=P+k.count;S<B;S+=3)x(t.getX(S+0),t.getX(S+1),t.getX(S+2))}const f=new A,E=new A,y=new A,_=new A;function F(C){y.fromBufferAttribute(i,C),_.copy(y);const M=o[C];f.copy(M),f.sub(y.multiplyScalar(y.dot(M))).normalize(),E.crossVectors(_,M);const k=E.dot(u[C])<0?-1:1;s.setXYZW(C,f.x,f.y,f.z,k)}for(let C=0,M=g.length;C<M;++C){const k=g[C],P=k.start;for(let S=P,B=P+k.count;S<B;S+=3)F(t.getX(S+0)),F(t.getX(S+1)),F(t.getX(S+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new et(new Float32Array(3*n.count),3),this.setAttribute("normal",r);else for(let d=0,p=r.count;d<p;d++)r.setXYZ(d,0,0,0);const i=new A,a=new A,s=new A,o=new A,u=new A,c=new A,l=new A,h=new A;if(t)for(let d=0,p=t.count;d<p;d+=3){const v=t.getX(d+0),b=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(n,v),a.fromBufferAttribute(n,b),s.fromBufferAttribute(n,m),l.subVectors(s,a),h.subVectors(i,a),l.cross(h),o.fromBufferAttribute(r,v),u.fromBufferAttribute(r,b),c.fromBufferAttribute(r,m),o.add(l),u.add(l),c.add(l),r.setXYZ(v,o.x,o.y,o.z),r.setXYZ(b,u.x,u.y,u.z),r.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=n.count;d<p;d+=3)i.fromBufferAttribute(n,d+0),a.fromBufferAttribute(n,d+1),s.fromBufferAttribute(n,d+2),l.subVectors(s,a),h.subVectors(i,a),l.cross(h),r.setXYZ(d+0,l.x,l.y,l.z),r.setXYZ(d+1,l.x,l.y,l.z),r.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,r=t.count;n<r;n++)Vt.fromBufferAttribute(t,n),Vt.normalize(),t.setXYZ(n,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function t(o,u){const c=o.array,l=o.itemSize,h=o.normalized,d=new c.constructor(u.length*l);let p=0,v=0;for(let b=0,m=u.length;b<m;b++){p=o.isInterleavedBufferAttribute?u[b]*o.data.stride+o.offset:u[b]*l;for(let x=0;x<l;x++)d[v++]=c[p++]}return new et(d,l,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Kf,r=this.index.array,i=this.attributes;for(const o in i){const u=t(i[o],r);n.setAttribute(o,u)}const a=this.morphAttributes;for(const o in a){const u=[],c=a[o];for(let l=0,h=c.length;l<h;l++){const d=t(c[l],r);u.push(d)}n.morphAttributes[o]=u}n.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,u=s.length;o<u;o++){const c=s[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const c in u)u[c]!==void 0&&(t[c]=u[c]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const r=this.attributes;for(const u in r){const c=r[u];t.data.attributes[u]=c.toJSON(t.data)}const i={};let a=!1;for(const u in this.morphAttributes){const c=this.morphAttributes[u],l=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];l.push(p.toJSON(t.data))}l.length>0&&(i[u]=l,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const r=t.index;r!==null&&this.setIndex(r.clone(n));const i=t.attributes;for(const c in i){const l=i[c];this.setAttribute(c,l.clone(n))}const a=t.morphAttributes;for(const c in a){const l=[],h=a[c];for(let d=0,p=h.length;d<p;d++)l.push(h[d].clone(n));this.morphAttributes[c]=l}this.morphTargetsRelative=t.morphTargetsRelative;const s=t.groups;for(let c=0,l=s.length;c<l;c++){const h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rd=new Me,ui=new Va,ro=new Vn,Bd=new A,io=new A,ao=new A,so=new A,Wl=new A,oo=new A,Pd=new A,uo=new A,me=class extends Tt{constructor(e=new Je,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,i=n.length;r<i;r++){const a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const s=this.morphTargetInfluences;if(i&&s){oo.set(0,0,0);for(let o=0,u=i.length;o<u;o++){const c=s[o],l=i[o];c!==0&&(Wl.fromBufferAttribute(l,e),a?oo.addScaledVector(Wl,c):oo.addScaledVector(Wl.sub(t),c))}t.add(oo)}return t}raycast(e,t){const n=this.geometry,r=this.material,i=this.matrixWorld;if(r!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(i),ui.copy(e.ray).recast(e.near),ro.containsPoint(ui.origin)===!1&&(ui.intersectSphere(ro,Bd)===null||ui.origin.distanceToSquared(Bd)>(e.far-e.near)**2))return;Rd.copy(i).invert(),ui.copy(e.ray).applyMatrix4(Rd),n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,ui)}}_computeIntersections(e,t,n){let r;const i=this.geometry,a=this.material,s=i.index,o=i.attributes.position,u=i.attributes.uv,c=i.attributes.uv1,l=i.attributes.normal,h=i.groups,d=i.drawRange;if(s!==null)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){const b=h[p],m=a[b.materialIndex];for(let x=Math.max(b.start,d.start),g=Math.min(s.count,Math.min(b.start+b.count,d.start+d.count));x<g;x+=3)r=lo(this,m,e,n,u,c,l,s.getX(x),s.getX(x+1),s.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=b.materialIndex,t.push(r))}else for(let p=Math.max(0,d.start),v=Math.min(s.count,d.start+d.count);p<v;p+=3)r=lo(this,a,e,n,u,c,l,s.getX(p),s.getX(p+1),s.getX(p+2)),r&&(r.faceIndex=Math.floor(p/3),t.push(r));else if(o!==void 0)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){const b=h[p],m=a[b.materialIndex];for(let x=Math.max(b.start,d.start),g=Math.min(o.count,Math.min(b.start+b.count,d.start+d.count));x<g;x+=3)r=lo(this,m,e,n,u,c,l,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=b.materialIndex,t.push(r))}else for(let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);p<v;p+=3)r=lo(this,a,e,n,u,c,l,p,p+1,p+2),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}};function lo(e,t,n,r,i,a,s,o,u,c){e.getVertexPosition(o,io),e.getVertexPosition(u,ao),e.getVertexPosition(c,so);const l=(function(h,d,p,v,b,m,x,g){let f;if(f=d.side===1?v.intersectTriangle(x,m,b,!0,g):v.intersectTriangle(b,m,x,d.side===0,g),f===null)return null;uo.copy(g),uo.applyMatrix4(h.matrixWorld);const E=p.ray.origin.distanceTo(uo);return E<p.near||E>p.far?null:{distance:E,point:uo.clone(),object:h}})(e,t,n,r,io,ao,so,Pd);if(l){const h=new A;zr.getBarycoord(Pd,io,ao,so,h),i&&(l.uv=zr.getInterpolatedAttribute(i,o,u,c,h,new he)),a&&(l.uv1=zr.getInterpolatedAttribute(a,o,u,c,h,new he)),s&&(l.normal=zr.getInterpolatedAttribute(s,o,u,c,h,new A),l.normal.dot(r.direction)>0&&l.normal.multiplyScalar(-1));const d={a:o,b:u,c,normal:new A,materialIndex:0};zr.getNormal(io,ao,so,d.normal),l.face=d,l.barycoord=h}return l}var ar=class Yf extends Je{constructor(t=1,n=1,r=1,i=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:r,widthSegments:i,heightSegments:a,depthSegments:s};const o=this;i=Math.floor(i),a=Math.floor(a),s=Math.floor(s);const u=[],c=[],l=[],h=[];let d=0,p=0;function v(b,m,x,g,f,E,y,_,F,C,M){const k=E/F,P=y/C,S=E/2,B=y/2,R=_/2,L=F+1,O=C+1;let Y=0,q=0;const ie=new A;for(let j=0;j<O;j++){const ee=j*P-B;for(let se=0;se<L;se++){const le=se*k-S;ie[b]=le*g,ie[m]=ee*f,ie[x]=R,c.push(ie.x,ie.y,ie.z),ie[b]=0,ie[m]=0,ie[x]=_>0?1:-1,l.push(ie.x,ie.y,ie.z),h.push(se/F),h.push(1-j/C),Y+=1}}for(let j=0;j<C;j++)for(let ee=0;ee<F;ee++){const se=d+ee+L*j,le=d+ee+L*(j+1),Ee=d+(ee+1)+L*(j+1),oe=d+(ee+1)+L*j;u.push(se,le,oe),u.push(le,Ee,oe),q+=6}o.addGroup(p,q,M),p+=q,d+=Y}v("z","y","x",-1,-1,r,n,t,s,a,0),v("z","y","x",1,-1,r,n,-t,s,a,1),v("x","z","y",1,1,t,r,n,i,s,2),v("x","z","y",1,-1,t,r,-n,i,s,3),v("x","y","z",1,-1,t,n,r,i,a,4),v("x","y","z",-1,-1,t,n,-r,i,a,5),this.setIndex(u),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yf(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Qi(e){const t={};for(const n in e){t[n]={};for(const r in e[n]){const i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function an(e){const t={};for(let n=0;n<e.length;n++){const r=Qi(e[n]);for(const i in r)t[i]=r[i]}return t}function Ld(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xe.workingColorSpace}var Ag={clone:Qi,merge:an},mn=class extends qn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qi(e.uniforms),this.uniformsGroups=(function(t){const n=[];for(let r=0;r<t.length;r++)n.push(t[r].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const i=this.uniforms[r].value;i&&i.isTexture?t.uniforms[r]={type:"t",value:i.toJSON(e).uuid}:i&&i.isColor?t.uniforms[r]={type:"c",value:i.getHex()}:i&&i.isVector2?t.uniforms[r]={type:"v2",value:i.toArray()}:i&&i.isVector3?t.uniforms[r]={type:"v3",value:i.toArray()}:i&&i.isVector4?t.uniforms[r]={type:"v4",value:i.toArray()}:i&&i.isMatrix3?t.uniforms[r]={type:"m3",value:i.toArray()}:i&&i.isMatrix4?t.uniforms[r]={type:"m4",value:i.toArray()}:t.uniforms[r]={value:i}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},jl=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=ki}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gr=new A,Nd=new he,Id=new he,sn=class extends jl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=2*zi*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(.5*Oi*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*zi*Math.atan(Math.tan(.5*Oi*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gr.x,Gr.y).multiplyScalar(-e/Gr.z),Gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gr.x,Gr.y).multiplyScalar(-e/Gr.z)}getViewSize(e,t){return this.getViewBounds(e,Nd,Id),t.subVectors(Id,Nd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(.5*Oi*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const o=a.fullWidth,u=a.fullHeight;i+=a.offsetX*r/o,t-=a.offsetY*n/u,r*=a.width/o,n*=a.height/u}const s=this.filmOffset;s!==0&&(i+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$i=-90,kd=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new sn($i,1,e,t);r.layers=this.layers,this.add(r);const i=new sn($i,1,e,t);i.layers=this.layers,this.add(i);const a=new sn($i,1,e,t);a.layers=this.layers,this.add(a);const s=new sn($i,1,e,t);s.layers=this.layers,this.add(s);const o=new sn($i,1,e,t);o.layers=this.layers,this.add(o);const u=new sn($i,1,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,s,o]=t;for(const u of t)this.remove(u);if(e===ki)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else{if(e!==Xs)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1)}for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[i,a,s,o,u,c]=this.children,l=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,s),e.setRenderTarget(n,3,r),e.render(t,o),e.setRenderTarget(n,4,r),e.render(t,u),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,c),e.setRenderTarget(l,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ud=class extends rn{constructor(e,t,n,r,i,a,s,o,u,c){super(e=e!==void 0?e:[],t=t!==void 0?t:Ti,n,r,i,a,s,o,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Od=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ud(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ar(5,5,5),i=new mn({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;const a=new me(r,i),s=t.minFilter;return t.minFilter===ir&&(t.minFilter=fn),new kd(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){const i=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(i)}},ql=new A,Mg=new A,Cg=new Ie,li=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=ql.subVectors(n,t).cross(Mg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ql),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Cg.getNormalMatrix(e),r=this.coplanarPoint(ql).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ci=new Vn,co=new A,ho=class{constructor(e=new li,t=new li,n=new li,r=new li,i=new li,a=new li){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){const s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(n),s[3].copy(r),s[4].copy(i),s[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){const n=this.planes,r=e.elements,i=r[0],a=r[1],s=r[2],o=r[3],u=r[4],c=r[5],l=r[6],h=r[7],d=r[8],p=r[9],v=r[10],b=r[11],m=r[12],x=r[13],g=r[14],f=r[15];if(n[0].setComponents(o-i,h-u,b-d,f-m).normalize(),n[1].setComponents(o+i,h+u,b+d,f+m).normalize(),n[2].setComponents(o+a,h+c,b+p,f+x).normalize(),n[3].setComponents(o-a,h-c,b-p,f-x).normalize(),n[4].setComponents(o-s,h-l,b-v,f-g).normalize(),t===ki)n[5].setComponents(o+s,h+l,b+v,f+g).normalize();else{if(t!==Xs)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(s,l,v,g).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){return ci.center.set(0,0,0),ci.radius=.7071067811865476,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let i=0;i<6;i++)if(t[i].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(co.x=r.normal.x>0?e.max.x:e.min.x,co.y=r.normal.y>0?e.max.y:e.min.y,co.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(co)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function zd(){let e=null,t=!1,n=null,r=null;function i(a,s){n(a,s),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function wg(e){const t=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),t.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);const r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){const a=t.get(n);return void((!a||a.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}const i=t.get(n);if(i===void 0)t.set(n,(function(a,s){const o=a.array,u=a.usage,c=o.byteLength,l=e.createBuffer();let h;if(e.bindBuffer(s,l),e.bufferData(s,o,u),a.onUploadCallback(),o instanceof Float32Array)h=e.FLOAT;else if(o instanceof Uint16Array)h=a.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(o instanceof Int16Array)h=e.SHORT;else if(o instanceof Uint32Array)h=e.UNSIGNED_INT;else if(o instanceof Int32Array)h=e.INT;else if(o instanceof Int8Array)h=e.BYTE;else if(o instanceof Uint8Array)h=e.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);h=e.UNSIGNED_BYTE}return{buffer:l,type:h,bytesPerElement:o.BYTES_PER_ELEMENT,version:a.version,size:c}})(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(a,s,o){const u=s.array,c=s.updateRanges;if(e.bindBuffer(o,a),c.length===0)e.bufferSubData(o,0,u);else{c.sort(((h,d)=>h.start-d.start));let l=0;for(let h=1;h<c.length;h++){const d=c[l],p=c[h];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++l,c[l]=p)}c.length=l+1;for(let h=0,d=c.length;h<d;h++){const p=c[h];e.bufferSubData(o,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var Vr=class Jf extends Je{constructor(t=1,n=1,r=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:r,heightSegments:i};const a=t/2,s=n/2,o=Math.floor(r),u=Math.floor(i),c=o+1,l=u+1,h=t/o,d=n/u,p=[],v=[],b=[],m=[];for(let x=0;x<l;x++){const g=x*d-s;for(let f=0;f<c;f++){const E=f*h-a;v.push(E,-g,0),b.push(0,0,1),m.push(f/o),m.push(1-x/u)}}for(let x=0;x<u;x++)for(let g=0;g<o;g++){const f=g+c*x,E=g+c*(x+1),y=g+1+c*(x+1),_=g+1+c*x;p.push(f,E,_),p.push(E,y,_)}this.setIndex(p),this.setAttribute("position",new Ae(v,3)),this.setAttribute("normal",new Ae(b,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jf(t.width,t.height,t.widthSegments,t.heightSegments)}},Oe={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT )
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN )
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;

		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;

				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;

				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;

		#else

			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );

		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},ge={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},sr={basic:{uniforms:an([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:an([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new xe(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:an([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:an([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:an([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new xe(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:an([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:an([ge.points,ge.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:an([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:an([ge.common,ge.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:an([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:an([ge.sprite,ge.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:an([ge.common,ge.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:an([ge.lights,ge.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};sr.physical={uniforms:an([sr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var po={r:0,b:0,g:0},hi=new br,Sg=new Me;function Tg(e,t,n,r,i,a,s){const o=new xe(0);let u,c,l=a===!0?0:1,h=null,d=0,p=null;function v(m){let x=m.isScene===!0?m.background:null;return x&&x.isTexture&&(x=(m.backgroundBlurriness>0?n:t).get(x)),x}function b(m,x){m.getRGB(po,Ld(e)),r.buffers.color.setClear(po.r,po.g,po.b,x,s)}return{getClearColor:function(){return o},setClearColor:function(m,x=1){o.set(m),l=x,b(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,b(o,l)},render:function(m){let x=!1;const g=v(m);g===null?b(o,l):g&&g.isColor&&(b(g,1),x=!0);const f=e.xr.getEnvironmentBlendMode();f==="additive"?r.buffers.color.setClear(0,0,0,1,s):f==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||x)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(m,x){const g=v(x);g&&(g.isCubeTexture||g.mapping===ks)?(c===void 0&&(c=new me(new ar(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Qi(sr.backgroundCube.uniforms),vertexShader:sr.backgroundCube.vertexShader,fragmentShader:sr.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(f,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),hi.copy(x.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),c.material.uniforms.envMap.value=g,c.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(hi)),c.material.toneMapped=Xe.getTransfer(g.colorSpace)!==ut,h===g&&d===g.version&&p===e.toneMapping||(c.material.needsUpdate=!0,h=g,d=g.version,p=e.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(u===void 0&&(u=new me(new Vr(2,2),new mn({name:"BackgroundMaterial",uniforms:Qi(sr.background.uniforms),vertexShader:sr.background.vertexShader,fragmentShader:sr.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=g,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.toneMapped=Xe.getTransfer(g.colorSpace)!==ut,g.matrixAutoUpdate===!0&&g.updateMatrix(),u.material.uniforms.uvTransform.value.copy(g.matrix),h===g&&d===g.version&&p===e.toneMapping||(u.material.needsUpdate=!0,h=g,d=g.version,p=e.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null))}}}function Dg(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=c(null);let a=i,s=!1;function o(x){return e.bindVertexArray(x)}function u(x){return e.deleteVertexArray(x)}function c(x){const g=[],f=[],E=[];for(let y=0;y<n;y++)g[y]=0,f[y]=0,E[y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:f,attributeDivisors:E,object:x,attributes:{},index:null}}function l(){const x=a.newAttributes;for(let g=0,f=x.length;g<f;g++)x[g]=0}function h(x){d(x,0)}function d(x,g){const f=a.newAttributes,E=a.enabledAttributes,y=a.attributeDivisors;f[x]=1,E[x]===0&&(e.enableVertexAttribArray(x),E[x]=1),y[x]!==g&&(e.vertexAttribDivisor(x,g),y[x]=g)}function p(){const x=a.newAttributes,g=a.enabledAttributes;for(let f=0,E=g.length;f<E;f++)g[f]!==x[f]&&(e.disableVertexAttribArray(f),g[f]=0)}function v(x,g,f,E,y,_,F){F===!0?e.vertexAttribIPointer(x,g,f,y,_):e.vertexAttribPointer(x,g,f,E,y,_)}function b(){m(),s=!0,a!==i&&(a=i,o(a.object))}function m(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(x,g,f,E,y){let _=!1;const F=(function(C,M,k){const P=k.wireframe===!0;let S=r[C.id];S===void 0&&(S={},r[C.id]=S);let B=S[M.id];B===void 0&&(B={},S[M.id]=B);let R=B[P];return R===void 0&&(R=c(e.createVertexArray()),B[P]=R),R})(E,f,g);a!==F&&(a=F,o(a.object)),_=(function(C,M,k,P){const S=a.attributes,B=M.attributes;let R=0;const L=k.getAttributes();for(const O in L)if(L[O].location>=0){const Y=S[O];let q=B[O];if(q===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),Y===void 0||Y.attribute!==q||q&&Y.data!==q.data)return!0;R++}return a.attributesNum!==R||a.index!==P})(x,E,f,y),_&&(function(C,M,k,P){const S={},B=M.attributes;let R=0;const L=k.getAttributes();for(const O in L)if(L[O].location>=0){let Y=B[O];Y===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor));const q={};q.attribute=Y,Y&&Y.data&&(q.data=Y.data),S[O]=q,R++}a.attributes=S,a.attributesNum=R,a.index=P})(x,E,f,y),y!==null&&t.update(y,e.ELEMENT_ARRAY_BUFFER),(_||s)&&(s=!1,(function(C,M,k,P){l();const S=P.attributes,B=k.getAttributes(),R=M.defaultAttributeValues;for(const L in B){const O=B[L];if(O.location>=0){let Y=S[L];if(Y===void 0&&(L==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),L==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor)),Y!==void 0){const q=Y.normalized,ie=Y.itemSize,j=t.get(Y);if(j===void 0)continue;const ee=j.buffer,se=j.type,le=j.bytesPerElement,Ee=se===e.INT||se===e.UNSIGNED_INT||Y.gpuType===Gu;if(Y.isInterleavedBufferAttribute){const oe=Y.data,N=oe.stride,D=Y.offset;if(oe.isInstancedInterleavedBuffer){for(let H=0;H<O.locationSize;H++)d(O.location+H,oe.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let H=0;H<O.locationSize;H++)h(O.location+H);e.bindBuffer(e.ARRAY_BUFFER,ee);for(let H=0;H<O.locationSize;H++)v(O.location+H,ie/O.locationSize,se,q,N*le,(D+ie/O.locationSize*H)*le,Ee)}else{if(Y.isInstancedBufferAttribute){for(let oe=0;oe<O.locationSize;oe++)d(O.location+oe,Y.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let oe=0;oe<O.locationSize;oe++)h(O.location+oe);e.bindBuffer(e.ARRAY_BUFFER,ee);for(let oe=0;oe<O.locationSize;oe++)v(O.location+oe,ie/O.locationSize,se,q,ie*le,ie/O.locationSize*oe*le,Ee)}}else if(R!==void 0){const q=R[L];if(q!==void 0)switch(q.length){case 2:e.vertexAttrib2fv(O.location,q);break;case 3:e.vertexAttrib3fv(O.location,q);break;case 4:e.vertexAttrib4fv(O.location,q);break;default:e.vertexAttrib1fv(O.location,q)}}}}p()})(x,g,f,E),y!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(y).buffer))},reset:b,resetDefaultState:m,dispose:function(){b();for(const x in r){const g=r[x];for(const f in g){const E=g[f];for(const y in E)u(E[y].object),delete E[y];delete g[f]}delete r[x]}},releaseStatesOfGeometry:function(x){if(r[x.id]===void 0)return;const g=r[x.id];for(const f in g){const E=g[f];for(const y in E)u(E[y].object),delete E[y];delete g[f]}delete r[x.id]},releaseStatesOfProgram:function(x){for(const g in r){const f=r[g];if(f[x.id]===void 0)continue;const E=f[x.id];for(const y in E)u(E[y].object),delete E[y];delete f[x.id]}},initAttributes:l,enableAttribute:h,disableUnusedAttributes:p}}function Rg(e,t,n){let r;function i(a,s,o){o!==0&&(e.drawArraysInstanced(r,a,s,o),n.update(s,r,o))}this.setMode=function(a){r=a},this.render=function(a,s){e.drawArrays(r,a,s),n.update(s,r,1)},this.renderInstances=i,this.renderMultiDraw=function(a,s,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,a,0,s,0,o);let u=0;for(let c=0;c<o;c++)u+=s[c];n.update(u,r,1)},this.renderMultiDrawInstances=function(a,s,o,u){if(o===0)return;const c=t.get("WEBGL_multi_draw");if(c===null)for(let l=0;l<a.length;l++)i(a[l],s[l],u[l]);else{c.multiDrawArraysInstancedWEBGL(r,a,0,s,0,u,0,o);let l=0;for(let h=0;h<o;h++)l+=s[h]*u[h];n.update(l,r,1)}}}function Bg(e,t,n,r){let i;function a(d){if(d==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=n.precision!==void 0?n.precision:"highp";const o=a(s);o!==s&&(console.warn("THREE.WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);const u=n.logarithmicDepthBuffer===!0,c=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),l=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const d=t.get("EXT_texture_filter_anisotropic");i=e.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(d){return d===An||r.convert(d)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){const p=d===Bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Nr&&r.convert(d)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==zn&&!p)},precision:s,logarithmicDepthBuffer:u,reverseDepthBuffer:c,maxTextures:l,maxVertexTextures:h,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxCubemapSize:e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:e.getParameter(e.MAX_VERTEX_ATTRIBS),maxVertexUniforms:e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:e.getParameter(e.MAX_VARYING_VECTORS),maxFragmentUniforms:e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:h>0,maxSamples:e.getParameter(e.MAX_SAMPLES)}}function Pg(e){const t=this;let n=null,r=0,i=!1,a=!1;const s=new li,o=new Ie,u={value:null,needsUpdate:!1};function c(l,h,d,p){const v=l!==null?l.length:0;let b=null;if(v!==0){if(b=u.value,p!==!0||b===null){const m=d+4*v,x=h.matrixWorldInverse;o.getNormalMatrix(x),(b===null||b.length<m)&&(b=new Float32Array(m));for(let g=0,f=d;g!==v;++g,f+=4)s.copy(l[g]).applyMatrix4(x,o),s.normal.toArray(b,f),b[f+3]=s.constant}u.value=b,u.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,b}this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(l,h){const d=l.length!==0||h||r!==0||i;return i=h,r=l.length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(l,h){n=c(l,h,0)},this.setState=function(l,h,d){const p=l.clippingPlanes,v=l.clipIntersection,b=l.clipShadows,m=e.get(l);if(!i||p===null||p.length===0||a&&!b)a?c(null):(function(){u.value!==n&&(u.value=n,u.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0})();else{const x=a?0:r,g=4*x;let f=m.clippingState||null;u.value=f,f=c(p,h,g,d);for(let E=0;E!==g;++E)f[E]=n[E];m.clippingState=f,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}}}function Lg(e){let t=new WeakMap;function n(i,a){return a===zu?i.mapping=Ti:a===Hu&&(i.mapping=Di),i}function r(i){const a=i.target;a.removeEventListener("dispose",r);const s=t.get(a);s!==void 0&&(t.delete(a),s.dispose())}return{get:function(i){if(i&&i.isTexture){const a=i.mapping;if(a===zu||a===Hu){if(t.has(i))return n(t.get(i).texture,i.mapping);{const s=i.image;if(s&&s.height>0){const o=new Od(s.height);return o.fromEquirectangularTexture(e,i),t.set(i,o),i.addEventListener("dispose",r),n(o.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}var Xl=class extends jl{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let i=n-e,a=n+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=u*this.view.offsetX,a=i+u*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(i,a,s,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hd=[.125,.215,.35,.446,.526,.582],qa=20,Kl=new Xl,Gd=new xe,Yl=null,Jl=0,Zl=0,Ql=!1,di=(1+Math.sqrt(5))/2,ea=1/di,Vd=[new A(-di,ea,0),new A(di,ea,0),new A(-ea,0,di),new A(ea,0,di),new A(0,di,-ea),new A(0,di,ea),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],$l=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Yl=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),Zl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const i=this._allocateTargets();return i.depthBuffer=!0,this._sceneToCubeUV(e,n,r,i),t>0&&this._blur(i,0,0,t),this._applyPMREM(i),this._cleanup(i),i}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yl,Jl,Zl),this._renderer.xr.enabled=Ql,e.scissorTest=!1,fo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ti||e.mapping===Di?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yl=this._renderer.getRenderTarget(),Jl=this._renderer.getActiveCubeFace(),Zl=this._renderer.getActiveMipmapLevel(),Ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Bi,format:An,colorSpace:nn,depthBuffer:!1},r=Wd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wd(e,t,n);const{_lodMax:i}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){const s=[],o=[],u=[];let c=a;const l=a-4+1+Hd.length;for(let h=0;h<l;h++){const d=Math.pow(2,c);o.push(d);let p=1/d;h>a-4?p=Hd[h-a+4-1]:h===0&&(p=0),u.push(p);const v=1/(d-2),b=-v,m=1+v,x=[b,b,m,b,m,m,b,b,m,m,b,m],g=6,f=6,E=3,y=2,_=1,F=new Float32Array(E*f*g),C=new Float32Array(y*f*g),M=new Float32Array(_*f*g);for(let P=0;P<g;P++){const S=P%3*2/3-1,B=P>2?0:-1,R=[S,B,0,S+2/3,B,0,S+2/3,B+1,0,S,B,0,S+2/3,B+1,0,S,B+1,0];F.set(R,E*f*P),C.set(x,y*f*P);const L=[P,P,P,P,P,P];M.set(L,_*f*P)}const k=new Je;k.setAttribute("position",new et(F,E)),k.setAttribute("uv",new et(C,y)),k.setAttribute("faceIndex",new et(M,_)),s.push(k),c>4&&c--}return{lodPlanes:s,sizeLods:o,sigmas:u}})(i)),this._blurMaterial=(function(a,s,o){const u=new Float32Array(qa),c=new A(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:qa,CUBEUV_TEXEL_WIDTH:1/s,CUBEUV_TEXEL_HEIGHT:1/o,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:u},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})})(i,e,t)}return r}_compileMaterial(e){const t=new me(this._lodPlanes[0],e);this._renderer.compile(t,Kl)}_sceneToCubeUV(e,t,n,r){const i=new sn(90,1,t,n),a=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],o=this._renderer,u=o.autoClear,c=o.toneMapping;o.getClearColor(Gd),o.toneMapping=0,o.autoClear=!1;const l=new kt({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),h=new me(new ar,l);let d=!1;const p=e.background;p?p.isColor&&(l.color.copy(p),e.background=null,d=!0):(l.color.copy(Gd),d=!0);for(let v=0;v<6;v++){const b=v%3;b===0?(i.up.set(0,a[v],0),i.lookAt(s[v],0,0)):b===1?(i.up.set(0,0,a[v]),i.lookAt(0,s[v],0)):(i.up.set(0,a[v],0),i.lookAt(0,0,s[v]));const m=this._cubeSize;fo(r,b*m,v>2?m:0,m,m),o.setRenderTarget(r),d&&o.render(h,i),o.render(e,i)}h.geometry.dispose(),h.material.dispose(),o.toneMapping=c,o.autoClear=u,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Ti||e.mapping===Di;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=qd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jd());const i=r?this._cubemapMaterial:this._equirectMaterial,a=new me(this._lodPlanes[0],i);i.uniforms.envMap.value=e;const s=this._cubeSize;fo(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Kl)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let i=1;i<r;i++){const a=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),s=Vd[(r-i-1)%Vd.length];this._blur(e,i-1,i,a,s)}t.autoClear=n}_blur(e,t,n,r,i){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",i),this._halfBlur(a,e,n,n,r,"longitudinal",i)}_halfBlur(e,t,n,r,i,a,s){const o=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=new me(this._lodPlanes[r],u),l=u.uniforms,h=this._sizeLods[n]-1,d=isFinite(i)?Math.PI/(2*h):2*Math.PI/39,p=i/d,v=isFinite(i)?1+Math.floor(3*p):qa;v>qa&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);const b=[];let m=0;for(let f=0;f<qa;++f){const E=f/p,y=Math.exp(-E*E/2);b.push(y),f===0?m+=y:f<v&&(m+=2*y)}for(let f=0;f<b.length;f++)b[f]=b[f]/m;l.envMap.value=e.texture,l.samples.value=v,l.weights.value=b,l.latitudinal.value=a==="latitudinal",s&&(l.poleAxis.value=s);const{_lodMax:x}=this;l.dTheta.value=d,l.mipInt.value=x-n;const g=this._sizeLods[r];fo(t,3*g*(r>x-4?r-x+4:0),4*(this._cubeSize-g),3*g,2*g),o.setRenderTarget(t),o.render(c,Kl)}};function Wd(e,t,n){const r=new ai(e,t,n);return r.texture.mapping=ks,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function fo(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function jd(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function qd(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ec(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ec(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ng(e){let t=new WeakMap,n=null;function r(i){const a=i.target;a.removeEventListener("dispose",r);const s=t.get(a);s!==void 0&&(t.delete(a),s.dispose())}return{get:function(i){if(i&&i.isTexture){const a=i.mapping,s=a===zu||a===Hu,o=a===Ti||a===Di;if(s||o){let u=t.get(i);const c=u!==void 0?u.texture.pmremVersion:0;if(i.isRenderTargetTexture&&i.pmremVersion!==c)return n===null&&(n=new $l(e)),u=s?n.fromEquirectangular(i,u):n.fromCubemap(i,u),u.texture.pmremVersion=i.pmremVersion,t.set(i,u),u.texture;if(u!==void 0)return u.texture;{const l=i.image;return s&&l&&l.height>0||o&&l&&(function(h){let d=0;const p=6;for(let v=0;v<p;v++)h[v]!==void 0&&d++;return d===p})(l)?(n===null&&(n=new $l(e)),u=s?n.fromEquirectangular(i):n.fromCubemap(i),u.texture.pmremVersion=i.pmremVersion,t.set(i,u),i.addEventListener("dispose",r),u.texture):null}}}return i},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function Ig(e){const t={};function n(r){if(t[r]!==void 0)return t[r];let i;switch(r){case"WEBGL_depth_texture":i=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=e.getExtension(r)}return t[r]=i,i}return{has:function(r){return n(r)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(r){const i=n(r);return i===null&&za("THREE.WebGLRenderer: "+r+" extension not supported."),i}}}function kg(e,t,n,r){const i={},a=new WeakMap;function s(u){const c=u.target;c.index!==null&&t.remove(c.index);for(const h in c.attributes)t.remove(c.attributes[h]);for(const h in c.morphAttributes){const d=c.morphAttributes[h];for(let p=0,v=d.length;p<v;p++)t.remove(d[p])}c.removeEventListener("dispose",s),delete i[c.id];const l=a.get(c);l&&(t.remove(l),a.delete(c)),r.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,n.memory.geometries--}function o(u){const c=[],l=u.index,h=u.attributes.position;let d=0;if(l!==null){const b=l.array;d=l.version;for(let m=0,x=b.length;m<x;m+=3){const g=b[m+0],f=b[m+1],E=b[m+2];c.push(g,f,f,E,E,g)}}else{if(h===void 0)return;{const b=h.array;d=h.version;for(let m=0,x=b.length/3-1;m<x;m+=3){const g=m+0,f=m+1,E=m+2;c.push(g,f,f,E,E,g)}}}const p=new(ld(c)?Dd:Td)(c,1);p.version=d;const v=a.get(u);v&&t.remove(v),a.set(u,p)}return{get:function(u,c){return i[c.id]===!0||(c.addEventListener("dispose",s),i[c.id]=!0,n.memory.geometries++),c},update:function(u){const c=u.attributes;for(const h in c)t.update(c[h],e.ARRAY_BUFFER);const l=u.morphAttributes;for(const h in l){const d=l[h];for(let p=0,v=d.length;p<v;p++)t.update(d[p],e.ARRAY_BUFFER)}},getWireframeAttribute:function(u){const c=a.get(u);if(c){const l=u.index;l!==null&&c.version<l.version&&o(u)}else o(u);return a.get(u)}}}function Ug(e,t,n){let r,i,a;function s(o,u,c){c!==0&&(e.drawElementsInstanced(r,u,i,o*a,c),n.update(u,r,c))}this.setMode=function(o){r=o},this.setIndex=function(o){i=o.type,a=o.bytesPerElement},this.render=function(o,u){e.drawElements(r,u,i,o*a),n.update(u,r,1)},this.renderInstances=s,this.renderMultiDraw=function(o,u,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,u,0,i,o,0,c);let l=0;for(let h=0;h<c;h++)l+=u[h];n.update(l,r,1)},this.renderMultiDrawInstances=function(o,u,c,l){if(c===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let d=0;d<o.length;d++)s(o[d]/a,u[d],l[d]);else{h.multiDrawElementsInstancedWEBGL(r,u,0,i,o,0,l,0,c);let d=0;for(let p=0;p<c;p++)d+=u[p]*l[p];n.update(d,r,1)}}}function Og(e){const t={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:t,programs:null,autoReset:!0,reset:function(){t.calls=0,t.triangles=0,t.points=0,t.lines=0},update:function(n,r,i){switch(t.calls++,r){case e.TRIANGLES:t.triangles+=i*(n/3);break;case e.LINES:t.lines+=i*(n/2);break;case e.LINE_STRIP:t.lines+=i*(n-1);break;case e.LINE_LOOP:t.lines+=i*n;break;case e.POINTS:t.points+=i*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r)}}}}function zg(e,t,n){const r=new WeakMap,i=new st;return{update:function(a,s,o){const u=a.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,l=c!==void 0?c.length:0;let h=r.get(s);if(h===void 0||h.count!==l){let d=function(){F.dispose(),r.delete(s),s.removeEventListener("dispose",d)};h!==void 0&&h.texture.dispose();const p=s.morphAttributes.position!==void 0,v=s.morphAttributes.normal!==void 0,b=s.morphAttributes.color!==void 0,m=s.morphAttributes.position||[],x=s.morphAttributes.normal||[],g=s.morphAttributes.color||[];let f=0;p===!0&&(f=1),v===!0&&(f=2),b===!0&&(f=3);let E=s.attributes.position.count*f,y=1;E>t.maxTextureSize&&(y=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const _=new Float32Array(E*y*4*l),F=new vd(_,E,y,l);F.type=zn,F.needsUpdate=!0;const C=4*f;for(let M=0;M<l;M++){const k=m[M],P=x[M],S=g[M],B=E*y*4*M;for(let R=0;R<k.count;R++){const L=R*C;p===!0&&(i.fromBufferAttribute(k,R),_[B+L+0]=i.x,_[B+L+1]=i.y,_[B+L+2]=i.z,_[B+L+3]=0),v===!0&&(i.fromBufferAttribute(P,R),_[B+L+4]=i.x,_[B+L+5]=i.y,_[B+L+6]=i.z,_[B+L+7]=0),b===!0&&(i.fromBufferAttribute(S,R),_[B+L+8]=i.x,_[B+L+9]=i.y,_[B+L+10]=i.z,_[B+L+11]=S.itemSize===4?i.w:1)}}h={count:l,texture:F,size:new he(E,y)},r.set(s,h),s.addEventListener("dispose",d)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let d=0;for(let v=0;v<u.length;v++)d+=u[v];const p=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(e,"morphTargetBaseInfluence",p),o.getUniforms().setValue(e,"morphTargetInfluences",u)}o.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),o.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}}}function Hg(e,t,n,r){let i=new WeakMap;function a(s){const o=s.target;o.removeEventListener("dispose",a),n.remove(o.instanceMatrix),o.instanceColor!==null&&n.remove(o.instanceColor)}return{update:function(s){const o=r.render.frame,u=s.geometry,c=t.get(s,u);if(i.get(c)!==o&&(t.update(c),i.set(c,o)),s.isInstancedMesh&&(s.hasEventListener("dispose",a)===!1&&s.addEventListener("dispose",a),i.get(s)!==o&&(n.update(s.instanceMatrix,e.ARRAY_BUFFER),s.instanceColor!==null&&n.update(s.instanceColor,e.ARRAY_BUFFER),i.set(s,o))),s.isSkinnedMesh){const l=s.skeleton;i.get(l)!==o&&(l.update(),i.set(l,o))}return c},dispose:function(){i=new WeakMap}}}var Xd=class extends rn{constructor(e,t,n,r,i,a,s,o,u,c=1026){if(c!==Na&&c!==Li)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Na&&(n=ii),n===void 0&&c===Li&&(n=Pi),super(null,r,i,a,s,o,c,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:bn,this.minFilter=o!==void 0?o:bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Kd=new rn,Yd=new Xd(1,1),Jd=new vd,Zd=new bd,Qd=new Ud,$d=[],e0=[],t0=new Float32Array(16),n0=new Float32Array(9),r0=new Float32Array(4);function ta(e,t,n){const r=e[0];if(r<=0||r>0)return e;const i=t*n;let a=$d[i];if(a===void 0&&(a=new Float32Array(i),$d[i]=a),t!==0){r.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=n,e[s].toArray(a,o)}return a}function Ut(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ot(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function mo(e,t){let n=e0[t];n===void 0&&(n=new Int32Array(t),e0[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Gg(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Vg(e,t){const n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ut(n,t))return;e.uniform2fv(this.addr,t),Ot(n,t)}}function Wg(e,t){const n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)n[0]===t.r&&n[1]===t.g&&n[2]===t.b||(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ut(n,t))return;e.uniform3fv(this.addr,t),Ot(n,t)}}function jg(e,t){const n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ut(n,t))return;e.uniform4fv(this.addr,t),Ot(n,t)}}function qg(e,t){const n=this.cache,r=t.elements;if(r===void 0){if(Ut(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ot(n,t)}else{if(Ut(n,r))return;r0.set(r),e.uniformMatrix2fv(this.addr,!1,r0),Ot(n,r)}}function Xg(e,t){const n=this.cache,r=t.elements;if(r===void 0){if(Ut(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ot(n,t)}else{if(Ut(n,r))return;n0.set(r),e.uniformMatrix3fv(this.addr,!1,n0),Ot(n,r)}}function Kg(e,t){const n=this.cache,r=t.elements;if(r===void 0){if(Ut(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ot(n,t)}else{if(Ut(n,r))return;t0.set(r),e.uniformMatrix4fv(this.addr,!1,t0),Ot(n,r)}}function Yg(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Jg(e,t){const n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ut(n,t))return;e.uniform2iv(this.addr,t),Ot(n,t)}}function Zg(e,t){const n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ut(n,t))return;e.uniform3iv(this.addr,t),Ot(n,t)}}function Qg(e,t){const n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ut(n,t))return;e.uniform4iv(this.addr,t),Ot(n,t)}}function $g(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function e1(e,t){const n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y||(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ut(n,t))return;e.uniform2uiv(this.addr,t),Ot(n,t)}}function t1(e,t){const n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z||(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ut(n,t))return;e.uniform3uiv(this.addr,t),Ot(n,t)}}function n1(e,t){const n=this.cache;if(t.x!==void 0)n[0]===t.x&&n[1]===t.y&&n[2]===t.z&&n[3]===t.w||(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ut(n,t))return;e.uniform4uiv(this.addr,t),Ot(n,t)}}function r1(e,t,n){const r=this.cache,i=n.allocateTextureUnit();let a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(Yd.compareFunction=515,a=Yd):a=Kd,n.setTexture2D(t||a,i)}function i1(e,t,n){const r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Zd,i)}function a1(e,t,n){const r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Qd,i)}function s1(e,t,n){const r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Jd,i)}function o1(e,t){e.uniform1fv(this.addr,t)}function u1(e,t){const n=ta(t,this.size,2);e.uniform2fv(this.addr,n)}function l1(e,t){const n=ta(t,this.size,3);e.uniform3fv(this.addr,n)}function c1(e,t){const n=ta(t,this.size,4);e.uniform4fv(this.addr,n)}function h1(e,t){const n=ta(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function d1(e,t){const n=ta(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function p1(e,t){const n=ta(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function f1(e,t){e.uniform1iv(this.addr,t)}function m1(e,t){e.uniform2iv(this.addr,t)}function g1(e,t){e.uniform3iv(this.addr,t)}function v1(e,t){e.uniform4iv(this.addr,t)}function b1(e,t){e.uniform1uiv(this.addr,t)}function x1(e,t){e.uniform2uiv(this.addr,t)}function E1(e,t){e.uniform3uiv(this.addr,t)}function _1(e,t){e.uniform4uiv(this.addr,t)}function y1(e,t,n){const r=this.cache,i=t.length,a=mo(n,i);Ut(r,a)||(e.uniform1iv(this.addr,a),Ot(r,a));for(let s=0;s!==i;++s)n.setTexture2D(t[s]||Kd,a[s])}function F1(e,t,n){const r=this.cache,i=t.length,a=mo(n,i);Ut(r,a)||(e.uniform1iv(this.addr,a),Ot(r,a));for(let s=0;s!==i;++s)n.setTexture3D(t[s]||Zd,a[s])}function A1(e,t,n){const r=this.cache,i=t.length,a=mo(n,i);Ut(r,a)||(e.uniform1iv(this.addr,a),Ot(r,a));for(let s=0;s!==i;++s)n.setTextureCube(t[s]||Qd,a[s])}function M1(e,t,n){const r=this.cache,i=t.length,a=mo(n,i);Ut(r,a)||(e.uniform1iv(this.addr,a),Ot(r,a));for(let s=0;s!==i;++s)n.setTexture2DArray(t[s]||Jd,a[s])}var C1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return Gg;case 35664:return Vg;case 35665:return Wg;case 35666:return jg;case 35674:return qg;case 35675:return Xg;case 35676:return Kg;case 5124:case 35670:return Yg;case 35667:case 35671:return Jg;case 35668:case 35672:return Zg;case 35669:case 35673:return Qg;case 5125:return $g;case 36294:return e1;case 36295:return t1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return s1}})(t.type)}},w1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return o1;case 35664:return u1;case 35665:return l1;case 35666:return c1;case 35674:return h1;case 35675:return d1;case 35676:return p1;case 5124:case 35670:return f1;case 35667:case 35671:return m1;case 35668:case 35672:return g1;case 35669:case 35673:return v1;case 5125:return b1;case 36294:return x1;case 36295:return E1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return F1;case 35680:case 36300:case 36308:case 36293:return A1;case 36289:case 36303:case 36311:case 36292:return M1}})(t.type)}},S1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let i=0,a=r.length;i!==a;++i){const s=r[i];s.setValue(e,t[s.id],n)}}},tc=/(\w+)(\])?(\[|\.)?/g;function i0(e,t){e.seq.push(t),e.map[t.id]=t}function T1(e,t,n){const r=e.name,i=r.length;for(tc.lastIndex=0;;){const a=tc.exec(r),s=tc.lastIndex;let o=a[1];const u=a[2]==="]",c=a[3];if(u&&(o|=0),c===void 0||c==="["&&s+2===i){i0(n,c===void 0?new C1(o,e,t):new w1(o,e,t));break}{let l=n.map[o];l===void 0&&(l=new S1(o),i0(n,l)),n=l}}}var go=class{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const i=e.getActiveUniform(t,r);T1(i,e.getUniformLocation(t,i.name),this)}}setValue(e,t,n,r){const i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){const s=t[i],o=n[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,i=e.length;r!==i;++r){const a=e[r];a.id in t&&n.push(a)}return n}};function a0(e,t,n){const r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var D1=0,s0=new Ie;function o0(e,t,n){const r=e.getShaderParameter(t,e.COMPILE_STATUS),i=e.getShaderInfoLog(t).trim();if(r&&i==="")return"";const a=/ERROR: 0:(\d+)/.exec(i);if(a){const s=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+(function(o,u){const c=o.split(`
`),l=[],h=Math.max(u-6,0),d=Math.min(u+6,c.length);for(let p=h;p<d;p++){const v=p+1;l.push(`${v===u?">":" "} ${v}: ${c[p]}`)}return l.join(`
`)})(e.getShaderSource(t),s)}return i}function R1(e,t){const n=(function(r){Xe._getMatrix(s0,Xe.workingColorSpace,r);const i=`mat3( ${s0.elements.map((a=>a.toFixed(4)))} )`;switch(Xe.getTransfer(r)){case js:return[i,"LinearTransferOETF"];case ut:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[i,"LinearTransferOETF"]}})(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function B1(e,t){let n;switch(t){case 1:n="Linear";break;case 2:n="Reinhard";break;case 3:n="Cineon";break;case 4:n="ACESFilmic";break;case 6:n="AgX";break;case 7:n="Neutral";break;case 5:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var vo=new A;function P1(){return Xe.getLuminanceCoefficients(vo),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${vo.x.toFixed(4)}, ${vo.y.toFixed(4)}, ${vo.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xa(e){return e!==""}function u0(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function l0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var L1=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(e){return e.replace(L1,I1)}var N1=new Map;function I1(e,t){let n=Oe[t];if(n===void 0){const r=N1.get(t);if(r===void 0)throw new Error("Can not resolve #include <"+t+">");n=Oe[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r)}return nc(n)}var k1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function c0(e){return e.replace(k1,U1)}function U1(e,t,n,r){let i="";for(let a=parseInt(t);a<parseInt(n);a++)i+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function h0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function O1(e,t,n,r){const i=e.getContext(),a=n.defines;let s=n.vertexShader,o=n.fragmentShader;const u=(function(P){let S="SHADOWMAP_TYPE_BASIC";return P.shadowMapType===1?S="SHADOWMAP_TYPE_PCF":P.shadowMapType===2?S="SHADOWMAP_TYPE_PCF_SOFT":P.shadowMapType===3&&(S="SHADOWMAP_TYPE_VSM"),S})(n),c=(function(P){let S="ENVMAP_TYPE_CUBE";if(P.envMap)switch(P.envMapMode){case Ti:case Di:S="ENVMAP_TYPE_CUBE";break;case ks:S="ENVMAP_TYPE_CUBE_UV"}return S})(n),l=(function(P){let S="ENVMAP_MODE_REFLECTION";return P.envMap&&P.envMapMode===Di&&(S="ENVMAP_MODE_REFRACTION"),S})(n),h=(function(P){let S="ENVMAP_BLENDING_NONE";if(P.envMap)switch(P.combine){case 0:S="ENVMAP_BLENDING_MULTIPLY";break;case 1:S="ENVMAP_BLENDING_MIX";break;case 2:S="ENVMAP_BLENDING_ADD"}return S})(n),d=(function(P){const S=P.envMapCubeUVHeight;if(S===null)return null;const B=Math.log2(S)-2,R=1/S;return{texelWidth:1/(3*Math.max(Math.pow(2,B),112)),texelHeight:R,maxMip:B}})(n),p=(function(P){return[P.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",P.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)})(n),v=(function(P){const S=[];for(const B in P){const R=P[B];R!==!1&&S.push("#define "+B+" "+R)}return S.join(`
`)})(a),b=i.createProgram();let m,x,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Xa).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Xa).join(`
`),x.length>0&&(x+=`
`)):(m=[h0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+u:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),x=[h0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+l:"",n.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+u:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==0?"#define TONE_MAPPING":"",n.toneMapping!==0?Oe.tonemapping_pars_fragment:"",n.toneMapping!==0?B1("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,R1("linearToOutputTexel",n.outputColorSpace),P1(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Xa).join(`
`)),s=nc(s),s=u0(s,n),s=l0(s,n),o=nc(o),o=u0(o,n),o=l0(o,n),s=c0(s),o=c0(o),n.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",n.glslVersion===od?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const f=g+m+s,E=g+x+o,y=a0(i,i.VERTEX_SHADER,f),_=a0(i,i.FRAGMENT_SHADER,E);function F(P){if(e.debug.checkShaderErrors){const S=i.getProgramInfoLog(b).trim(),B=i.getShaderInfoLog(y).trim(),R=i.getShaderInfoLog(_).trim();let L=!0,O=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(L=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(i,b,y,_);else{const Y=o0(i,y,"vertex"),q=o0(i,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+S+`
`+Y+`
`+q)}else S!==""?console.warn("THREE.WebGLProgram: Program Info Log:",S):B!==""&&R!==""||(O=!1);O&&(P.diagnostics={runnable:L,programLog:S,vertexShader:{log:B,prefix:m},fragmentShader:{log:R,prefix:x}})}i.deleteShader(y),i.deleteShader(_),C=new go(i,b),M=(function(S,B){const R={},L=S.getProgramParameter(B,S.ACTIVE_ATTRIBUTES);for(let O=0;O<L;O++){const Y=S.getActiveAttrib(B,O),q=Y.name;let ie=1;Y.type===S.FLOAT_MAT2&&(ie=2),Y.type===S.FLOAT_MAT3&&(ie=3),Y.type===S.FLOAT_MAT4&&(ie=4),R[q]={type:Y.type,location:S.getAttribLocation(B,q),locationSize:ie}}return R})(i,b)}let C,M;i.attachShader(b,y),i.attachShader(b,_),n.index0AttributeName!==void 0?i.bindAttribLocation(b,0,n.index0AttributeName):n.morphTargets===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b),this.getUniforms=function(){return C===void 0&&F(this),C},this.getAttributes=function(){return M===void 0&&F(this),M};let k=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=i.getProgramParameter(b,37297)),k},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=D1++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=y,this.fragmentShader=_,this}var z1=0,H1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new G1(e),t.set(e,n)),n}},G1=class{constructor(e){this.id=z1++,this.code=e,this.usedTimes=0}};function V1(e,t,n,r,i,a,s){const o=new Pl,u=new H1,c=new Set,l=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures;let p=i.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,x,g,f,E){const y=f.fog,_=E.geometry,F=m.isMeshStandardMaterial?f.environment:null,C=(m.isMeshStandardMaterial?n:t).get(m.envMap||F),M=C&&C.mapping===ks?C.image.height:null,k=v[m.type];m.precision!==null&&(p=i.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));const P=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,S=P!==void 0?P.length:0;let B,R,L,O,Y=0;if(_.morphAttributes.position!==void 0&&(Y=1),_.morphAttributes.normal!==void 0&&(Y=2),_.morphAttributes.color!==void 0&&(Y=3),k){const Ls=sr[k];B=Ls.vertexShader,R=Ls.fragmentShader}else B=m.vertexShader,R=m.fragmentShader,u.update(m),L=u.getVertexShaderID(m),O=u.getFragmentShaderID(m);const q=e.getRenderTarget(),ie=e.state.buffers.depth.getReversed(),j=E.isInstancedMesh===!0,ee=E.isBatchedMesh===!0,se=!!m.map,le=!!m.matcap,Ee=!!C,oe=!!m.aoMap,N=!!m.lightMap,D=!!m.bumpMap,H=!!m.normalMap,V=!!m.displacementMap,U=!!m.emissiveMap,z=!!m.metalnessMap,w=!!m.roughnessMap,I=m.anisotropy>0,K=m.clearcoat>0,ne=m.dispersion>0,Q=m.iridescence>0,te=m.sheen>0,ce=m.transmission>0,fe=I&&!!m.anisotropyMap,_e=K&&!!m.clearcoatMap,be=K&&!!m.clearcoatNormalMap,Te=K&&!!m.clearcoatRoughnessMap,Pe=Q&&!!m.iridescenceMap,We=Q&&!!m.iridescenceThicknessMap,rt=te&&!!m.sheenColorMap,Ce=te&&!!m.sheenRoughnessMap,ot=!!m.specularMap,$e=!!m.specularColorMap,Ct=!!m.specularIntensityMap,Fe=ce&&!!m.transmissionMap,vt=ce&&!!m.thicknessMap,dt=!!m.gradientMap,Sa=!!m.alphaMap,$n=m.alphaTest>0,Pr=!!m.alphaHash,yi=!!m.extensions;let J=0;m.toneMapped&&(q!==null&&q.isXRRenderTarget!==!0||(J=e.toneMapping));const Fi={shaderID:k,shaderType:m.type,shaderName:m.name,vertexShader:B,fragmentShader:R,defines:m.defines,customVertexShaderID:L,customFragmentShaderID:O,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:ee,batchingColor:ee&&E._colorsTexture!==null,instancing:j,instancingColor:j&&E.instanceColor!==null,instancingMorph:j&&E.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?e.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:nn,alphaToCoverage:!!m.alphaToCoverage,map:se,matcap:le,envMap:Ee,envMapMode:Ee&&C.mapping,envMapCubeUVHeight:M,aoMap:oe,lightMap:N,bumpMap:D,normalMap:H,displacementMap:d&&V,emissiveMap:U,normalMapObjectSpace:H&&m.normalMapType===1,normalMapTangentSpace:H&&m.normalMapType===0,metalnessMap:z,roughnessMap:w,anisotropy:I,anisotropyMap:fe,clearcoat:K,clearcoatMap:_e,clearcoatNormalMap:be,clearcoatRoughnessMap:Te,dispersion:ne,iridescence:Q,iridescenceMap:Pe,iridescenceThicknessMap:We,sheen:te,sheenColorMap:rt,sheenRoughnessMap:Ce,specularMap:ot,specularColorMap:$e,specularIntensityMap:Ct,transmission:ce,transmissionMap:Fe,thicknessMap:vt,gradientMap:dt,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:Sa,alphaTest:$n,alphaHash:Pr,combine:m.combine,mapUv:se&&b(m.map.channel),aoMapUv:oe&&b(m.aoMap.channel),lightMapUv:N&&b(m.lightMap.channel),bumpMapUv:D&&b(m.bumpMap.channel),normalMapUv:H&&b(m.normalMap.channel),displacementMapUv:V&&b(m.displacementMap.channel),emissiveMapUv:U&&b(m.emissiveMap.channel),metalnessMapUv:z&&b(m.metalnessMap.channel),roughnessMapUv:w&&b(m.roughnessMap.channel),anisotropyMapUv:fe&&b(m.anisotropyMap.channel),clearcoatMapUv:_e&&b(m.clearcoatMap.channel),clearcoatNormalMapUv:be&&b(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&b(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&b(m.iridescenceMap.channel),iridescenceThicknessMapUv:We&&b(m.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&b(m.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&b(m.sheenRoughnessMap.channel),specularMapUv:ot&&b(m.specularMap.channel),specularColorMapUv:$e&&b(m.specularColorMap.channel),specularIntensityMapUv:Ct&&b(m.specularIntensityMap.channel),transmissionMapUv:Fe&&b(m.transmissionMap.channel),thicknessMapUv:vt&&b(m.thicknessMap.channel),alphaMapUv:Sa&&b(m.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(H||I),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!_.attributes.uv&&(se||Sa),fog:!!y,useFog:m.fog===!0,fogExp2:!!y&&y.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ie,skinning:E.isSkinnedMesh===!0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:S,morphTextureStride:Y,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&g.length>0,shadowMapType:e.shadowMap.type,toneMapping:J,decodeVideoTexture:se&&m.map.isVideoTexture===!0&&Xe.getTransfer(m.map.colorSpace)===ut,decodeVideoTextureEmissive:U&&m.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(m.emissiveMap.colorSpace)===ut,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:yi&&m.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yi&&m.extensions.multiDraw===!0||ee)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Fi.vertexUv1s=c.has(1),Fi.vertexUv2s=c.has(2),Fi.vertexUv3s=c.has(3),c.clear(),Fi},getProgramCacheKey:function(m){const x=[];if(m.shaderID?x.push(m.shaderID):(x.push(m.customVertexShaderID),x.push(m.customFragmentShaderID)),m.defines!==void 0)for(const g in m.defines)x.push(g),x.push(m.defines[g]);return m.isRawShaderMaterial===!1&&((function(g,f){g.push(f.precision),g.push(f.outputColorSpace),g.push(f.envMapMode),g.push(f.envMapCubeUVHeight),g.push(f.mapUv),g.push(f.alphaMapUv),g.push(f.lightMapUv),g.push(f.aoMapUv),g.push(f.bumpMapUv),g.push(f.normalMapUv),g.push(f.displacementMapUv),g.push(f.emissiveMapUv),g.push(f.metalnessMapUv),g.push(f.roughnessMapUv),g.push(f.anisotropyMapUv),g.push(f.clearcoatMapUv),g.push(f.clearcoatNormalMapUv),g.push(f.clearcoatRoughnessMapUv),g.push(f.iridescenceMapUv),g.push(f.iridescenceThicknessMapUv),g.push(f.sheenColorMapUv),g.push(f.sheenRoughnessMapUv),g.push(f.specularMapUv),g.push(f.specularColorMapUv),g.push(f.specularIntensityMapUv),g.push(f.transmissionMapUv),g.push(f.thicknessMapUv),g.push(f.combine),g.push(f.fogExp2),g.push(f.sizeAttenuation),g.push(f.morphTargetsCount),g.push(f.morphAttributeCount),g.push(f.numDirLights),g.push(f.numPointLights),g.push(f.numSpotLights),g.push(f.numSpotLightMaps),g.push(f.numHemiLights),g.push(f.numRectAreaLights),g.push(f.numDirLightShadows),g.push(f.numPointLightShadows),g.push(f.numSpotLightShadows),g.push(f.numSpotLightShadowsWithMaps),g.push(f.numLightProbes),g.push(f.shadowMapType),g.push(f.toneMapping),g.push(f.numClippingPlanes),g.push(f.numClipIntersection),g.push(f.depthPacking)})(x,m),(function(g,f){o.disableAll(),f.supportsVertexTextures&&o.enable(0),f.instancing&&o.enable(1),f.instancingColor&&o.enable(2),f.instancingMorph&&o.enable(3),f.matcap&&o.enable(4),f.envMap&&o.enable(5),f.normalMapObjectSpace&&o.enable(6),f.normalMapTangentSpace&&o.enable(7),f.clearcoat&&o.enable(8),f.iridescence&&o.enable(9),f.alphaTest&&o.enable(10),f.vertexColors&&o.enable(11),f.vertexAlphas&&o.enable(12),f.vertexUv1s&&o.enable(13),f.vertexUv2s&&o.enable(14),f.vertexUv3s&&o.enable(15),f.vertexTangents&&o.enable(16),f.anisotropy&&o.enable(17),f.alphaHash&&o.enable(18),f.batching&&o.enable(19),f.dispersion&&o.enable(20),f.batchingColor&&o.enable(21),g.push(o.mask),o.disableAll(),f.fog&&o.enable(0),f.useFog&&o.enable(1),f.flatShading&&o.enable(2),f.logarithmicDepthBuffer&&o.enable(3),f.reverseDepthBuffer&&o.enable(4),f.skinning&&o.enable(5),f.morphTargets&&o.enable(6),f.morphNormals&&o.enable(7),f.morphColors&&o.enable(8),f.premultipliedAlpha&&o.enable(9),f.shadowMapEnabled&&o.enable(10),f.doubleSided&&o.enable(11),f.flipSided&&o.enable(12),f.useDepthPacking&&o.enable(13),f.dithering&&o.enable(14),f.transmission&&o.enable(15),f.sheen&&o.enable(16),f.opaque&&o.enable(17),f.pointsUvs&&o.enable(18),f.decodeVideoTexture&&o.enable(19),f.decodeVideoTextureEmissive&&o.enable(20),f.alphaToCoverage&&o.enable(21),g.push(o.mask)})(x,m),x.push(e.outputColorSpace)),x.push(m.customProgramCacheKey),x.join()},getUniforms:function(m){const x=v[m.type];let g;if(x){const f=sr[x];g=Ag.clone(f.uniforms)}else g=m.uniforms;return g},acquireProgram:function(m,x){let g;for(let f=0,E=l.length;f<E;f++){const y=l[f];if(y.cacheKey===x){g=y,++g.usedTimes;break}}return g===void 0&&(g=new O1(e,x,m,a),l.push(g)),g},releaseProgram:function(m){if(--m.usedTimes==0){const x=l.indexOf(m);l[x]=l[l.length-1],l.pop(),m.destroy()}},releaseShaderCache:function(m){u.remove(m)},programs:l,dispose:function(){u.dispose()}}}function W1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function j1(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function d0(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function p0(){const e=[];let t=0;const n=[],r=[],i=[];function a(s,o,u,c,l,h){let d=e[t];return d===void 0?(d={id:s.id,object:s,geometry:o,material:u,groupOrder:c,renderOrder:s.renderOrder,z:l,group:h},e[t]=d):(d.id=s.id,d.object=s,d.geometry=o,d.material=u,d.groupOrder=c,d.renderOrder=s.renderOrder,d.z=l,d.group=h),t++,d}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(s,o,u,c,l,h){const d=a(s,o,u,c,l,h);u.transmission>0?r.push(d):u.transparent===!0?i.push(d):n.push(d)},unshift:function(s,o,u,c,l,h){const d=a(s,o,u,c,l,h);u.transmission>0?r.unshift(d):u.transparent===!0?i.unshift(d):n.unshift(d)},finish:function(){for(let s=t,o=e.length;s<o;s++){const u=e[s];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}},sort:function(s,o){n.length>1&&n.sort(s||j1),r.length>1&&r.sort(o||d0),i.length>1&&i.sort(o||d0)}}}function q1(){let e=new WeakMap;return{get:function(t,n){const r=e.get(t);let i;return r===void 0?(i=new p0,e.set(t,[i])):n>=r.length?(i=new p0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function X1(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new A,color:new xe};break;case"SpotLight":n={position:new A,direction:new A,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new A,color:new xe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new A,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":n={color:new xe,position:new A,halfWidth:new A,halfHeight:new A}}return e[t.id]=n,n}}}var K1=0;function Y1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function J1(e){const t=new X1,n=(function(){const o={};return{get:function(u){if(o[u.id]!==void 0)return o[u.id];let c;switch(u.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3}}return o[u.id]=c,c}}})(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)r.probe.push(new A);const i=new A,a=new Me,s=new Me;return{setup:function(o){let u=0,c=0,l=0;for(let F=0;F<9;F++)r.probe[F].set(0,0,0);let h=0,d=0,p=0,v=0,b=0,m=0,x=0,g=0,f=0,E=0,y=0;o.sort(Y1);for(let F=0,C=o.length;F<C;F++){const M=o[F],k=M.color,P=M.intensity,S=M.distance,B=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=k.r*P,c+=k.g*P,l+=k.b*P;else if(M.isLightProbe){for(let R=0;R<9;R++)r.probe[R].addScaledVector(M.sh.coefficients[R],P);y++}else if(M.isDirectionalLight){const R=t.get(M);if(R.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){const L=M.shadow,O=n.get(M);O.shadowIntensity=L.intensity,O.shadowBias=L.bias,O.shadowNormalBias=L.normalBias,O.shadowRadius=L.radius,O.shadowMapSize=L.mapSize,r.directionalShadow[h]=O,r.directionalShadowMap[h]=B,r.directionalShadowMatrix[h]=M.shadow.matrix,m++}r.directional[h]=R,h++}else if(M.isSpotLight){const R=t.get(M);R.position.setFromMatrixPosition(M.matrixWorld),R.color.copy(k).multiplyScalar(P),R.distance=S,R.coneCos=Math.cos(M.angle),R.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),R.decay=M.decay,r.spot[p]=R;const L=M.shadow;if(M.map&&(r.spotLightMap[f]=M.map,f++,L.updateMatrices(M),M.castShadow&&E++),r.spotLightMatrix[p]=L.matrix,M.castShadow){const O=n.get(M);O.shadowIntensity=L.intensity,O.shadowBias=L.bias,O.shadowNormalBias=L.normalBias,O.shadowRadius=L.radius,O.shadowMapSize=L.mapSize,r.spotShadow[p]=O,r.spotShadowMap[p]=B,g++}p++}else if(M.isRectAreaLight){const R=t.get(M);R.color.copy(k).multiplyScalar(P),R.halfWidth.set(.5*M.width,0,0),R.halfHeight.set(0,.5*M.height,0),r.rectArea[v]=R,v++}else if(M.isPointLight){const R=t.get(M);if(R.color.copy(M.color).multiplyScalar(M.intensity),R.distance=M.distance,R.decay=M.decay,M.castShadow){const L=M.shadow,O=n.get(M);O.shadowIntensity=L.intensity,O.shadowBias=L.bias,O.shadowNormalBias=L.normalBias,O.shadowRadius=L.radius,O.shadowMapSize=L.mapSize,O.shadowCameraNear=L.camera.near,O.shadowCameraFar=L.camera.far,r.pointShadow[d]=O,r.pointShadowMap[d]=B,r.pointShadowMatrix[d]=M.shadow.matrix,x++}r.point[d]=R,d++}else if(M.isHemisphereLight){const R=t.get(M);R.skyColor.copy(M.color).multiplyScalar(P),R.groundColor.copy(M.groundColor).multiplyScalar(P),r.hemi[b]=R,b++}}v>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ge.LTC_FLOAT_1,r.rectAreaLTC2=ge.LTC_FLOAT_2):(r.rectAreaLTC1=ge.LTC_HALF_1,r.rectAreaLTC2=ge.LTC_HALF_2)),r.ambient[0]=u,r.ambient[1]=c,r.ambient[2]=l;const _=r.hash;_.directionalLength===h&&_.pointLength===d&&_.spotLength===p&&_.rectAreaLength===v&&_.hemiLength===b&&_.numDirectionalShadows===m&&_.numPointShadows===x&&_.numSpotShadows===g&&_.numSpotMaps===f&&_.numLightProbes===y||(r.directional.length=h,r.spot.length=p,r.rectArea.length=v,r.point.length=d,r.hemi.length=b,r.directionalShadow.length=m,r.directionalShadowMap.length=m,r.pointShadow.length=x,r.pointShadowMap.length=x,r.spotShadow.length=g,r.spotShadowMap.length=g,r.directionalShadowMatrix.length=m,r.pointShadowMatrix.length=x,r.spotLightMatrix.length=g+f-E,r.spotLightMap.length=f,r.numSpotLightShadowsWithMaps=E,r.numLightProbes=y,_.directionalLength=h,_.pointLength=d,_.spotLength=p,_.rectAreaLength=v,_.hemiLength=b,_.numDirectionalShadows=m,_.numPointShadows=x,_.numSpotShadows=g,_.numSpotMaps=f,_.numLightProbes=y,r.version=K1++)},setupView:function(o,u){let c=0,l=0,h=0,d=0,p=0;const v=u.matrixWorldInverse;for(let b=0,m=o.length;b<m;b++){const x=o[b];if(x.isDirectionalLight){const g=r.directional[c];g.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(v),c++}else if(x.isSpotLight){const g=r.spot[h];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(v),g.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(v),h++}else if(x.isRectAreaLight){const g=r.rectArea[d];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(v),s.identity(),a.copy(x.matrixWorld),a.premultiply(v),s.extractRotation(a),g.halfWidth.set(.5*x.width,0,0),g.halfHeight.set(0,.5*x.height,0),g.halfWidth.applyMatrix4(s),g.halfHeight.applyMatrix4(s),d++}else if(x.isPointLight){const g=r.point[l];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(v),l++}else if(x.isHemisphereLight){const g=r.hemi[p];g.direction.setFromMatrixPosition(x.matrixWorld),g.direction.transformDirection(v),p++}}},state:r}}function f0(e){const t=new J1(e),n=[],r=[],i={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:function(a){i.camera=a,n.length=0,r.length=0},state:i,setupLights:function(){t.setup(n)},setupLightsView:function(a){t.setupView(n,a)},pushLight:function(a){n.push(a)},pushShadow:function(a){r.push(a)}}}function Z1(e){let t=new WeakMap;return{get:function(n,r=0){const i=t.get(n);let a;return i===void 0?(a=new f0(e),t.set(n,[a])):r>=i.length?(a=new f0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Q1=class extends qn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$1=class extends qn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ev(e,t,n){let r=new ho;const i=new he,a=new he,s=new st,o=new Q1({depthPacking:3201}),u=new $1,c={},l=n.maxTextureSize,h={[Iu]:1,[ku]:0,[St]:2},d=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const v=new Je;v.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new me(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;function g(_,F){const C=t.update(b);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new ai(i.x,i.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,e.setRenderTarget(_.mapPass),e.clear(),e.renderBufferDirect(F,null,C,d,b,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,e.setRenderTarget(_.map),e.clear(),e.renderBufferDirect(F,null,C,p,b,null)}function f(_,F,C,M){let k=null;const P=C.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(P!==void 0)k=P;else if(k=C.isPointLight===!0?u:o,e.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){const S=k.uuid,B=F.uuid;let R=c[S];R===void 0&&(R={},c[S]=R);let L=R[B];L===void 0&&(L=k.clone(),R[B]=L,F.addEventListener("dispose",y)),k=L}return k.visible=F.visible,k.wireframe=F.wireframe,k.side=M===3?F.shadowSide!==null?F.shadowSide:F.side:F.shadowSide!==null?F.shadowSide:h[F.side],k.alphaMap=F.alphaMap,k.alphaTest=F.alphaTest,k.map=F.map,k.clipShadows=F.clipShadows,k.clippingPlanes=F.clippingPlanes,k.clipIntersection=F.clipIntersection,k.displacementMap=F.displacementMap,k.displacementScale=F.displacementScale,k.displacementBias=F.displacementBias,k.wireframeLinewidth=F.wireframeLinewidth,k.linewidth=F.linewidth,C.isPointLight===!0&&k.isMeshDistanceMaterial===!0&&(e.properties.get(k).light=C),k}function E(_,F,C,M,k){if(_.visible===!1)return;if(_.layers.test(F.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&k===3)&&(!_.frustumCulled||r.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,_.matrixWorld);const S=t.update(_),B=_.material;if(Array.isArray(B)){const R=S.groups;for(let L=0,O=R.length;L<O;L++){const Y=R[L],q=B[Y.materialIndex];if(q&&q.visible){const ie=f(_,q,M,k);_.onBeforeShadow(e,_,F,C,S,ie,Y),e.renderBufferDirect(C,null,S,ie,_,Y),_.onAfterShadow(e,_,F,C,S,ie,Y)}}}else if(B.visible){const R=f(_,B,M,k);_.onBeforeShadow(e,_,F,C,S,R,null),e.renderBufferDirect(C,null,S,R,_,null),_.onAfterShadow(e,_,F,C,S,R,null)}}const P=_.children;for(let S=0,B=P.length;S<B;S++)E(P[S],F,C,M,k)}function y(_){_.target.removeEventListener("dispose",y);for(const F in c){const C=c[F],M=_.target.uuid;M in C&&(C[M].dispose(),delete C[M])}}this.render=function(_,F,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;const M=e.getRenderTarget(),k=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),S=e.state;S.setBlending(0),S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);const B=x!==3&&this.type===3,R=x===3&&this.type!==3;for(let L=0,O=_.length;L<O;L++){const Y=_[L],q=Y.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);const ie=q.getFrameExtents();if(i.multiply(ie),a.copy(q.mapSize),(i.x>l||i.y>l)&&(i.x>l&&(a.x=Math.floor(l/ie.x),i.x=a.x*ie.x,q.mapSize.x=a.x),i.y>l&&(a.y=Math.floor(l/ie.y),i.y=a.y*ie.y,q.mapSize.y=a.y)),q.map===null||B===!0||R===!0){const ee=this.type!==3?{minFilter:bn,magFilter:bn}:{};q.map!==null&&q.map.dispose(),q.map=new ai(i.x,i.y,ee),q.map.texture.name=Y.name+".shadowMap",q.camera.updateProjectionMatrix()}e.setRenderTarget(q.map),e.clear();const j=q.getViewportCount();for(let ee=0;ee<j;ee++){const se=q.getViewport(ee);s.set(a.x*se.x,a.y*se.y,a.x*se.z,a.y*se.w),S.viewport(s),q.updateMatrices(Y,ee),r=q.getFrustum(),E(F,C,q.camera,Y,this.type)}q.isPointLightShadow!==!0&&this.type===3&&g(q,C),q.needsUpdate=!1}x=this.type,m.needsUpdate=!1,e.setRenderTarget(M,k,P)}}var tv={[Vm]:1,[jm]:6,[Xm]:7,[qm]:5,[Wm]:0,[Ym]:2,[Jm]:4,[Km]:3};function nv(e,t){const n=new function(){let w=!1;const I=new st;let K=null;const ne=new st(0,0,0,0);return{setMask:function(Q){K===Q||w||(e.colorMask(Q,Q,Q,Q),K=Q)},setLocked:function(Q){w=Q},setClear:function(Q,te,ce,fe,_e){_e===!0&&(Q*=fe,te*=fe,ce*=fe),I.set(Q,te,ce,fe),ne.equals(I)===!1&&(e.clearColor(Q,te,ce,fe),ne.copy(I))},reset:function(){w=!1,K=null,ne.set(-1,0,0,0)}}},r=new function(){let w=!1,I=!1,K=null,ne=null,Q=null;return{setReversed:function(te){if(I!==te){const ce=t.get("EXT_clip_control");I?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT);const fe=Q;Q=null,this.setClear(fe)}I=te},getReversed:function(){return I},setTest:function(te){te?Ee(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(te){K===te||w||(e.depthMask(te),K=te)},setFunc:function(te){if(I&&(te=tv[te]),ne!==te){switch(te){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:default:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL)}ne=te}},setLocked:function(te){w=te},setClear:function(te){Q!==te&&(I&&(te=1-te),e.clearDepth(te),Q=te)},reset:function(){w=!1,K=null,ne=null,Q=null,I=!1}}},i=new function(){let w=!1,I=null,K=null,ne=null,Q=null,te=null,ce=null,fe=null,_e=null;return{setTest:function(be){w||(be?Ee(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(be){I===be||w||(e.stencilMask(be),I=be)},setFunc:function(be,Te,Pe){K===be&&ne===Te&&Q===Pe||(e.stencilFunc(be,Te,Pe),K=be,ne=Te,Q=Pe)},setOp:function(be,Te,Pe){te===be&&ce===Te&&fe===Pe||(e.stencilOp(be,Te,Pe),te=be,ce=Te,fe=Pe)},setLocked:function(be){w=be},setClear:function(be){_e!==be&&(e.clearStencil(be),_e=be)},reset:function(){w=!1,I=null,K=null,ne=null,Q=null,te=null,ce=null,fe=null,_e=null}}},a=new WeakMap,s=new WeakMap;let o={},u={},c=new WeakMap,l=[],h=null,d=!1,p=null,v=null,b=null,m=null,x=null,g=null,f=null,E=new xe(0,0,0),y=0,_=!1,F=null,C=null,M=null,k=null,P=null;const S=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,R=0;const L=e.getParameter(e.VERSION);L.indexOf("WebGL")!==-1?(R=parseFloat(/^WebGL (\d)/.exec(L)[1]),B=R>=1):L.indexOf("OpenGL ES")!==-1&&(R=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),B=R>=2);let O=null,Y={};const q=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),j=new st().fromArray(q),ee=new st().fromArray(ie);function se(w,I,K,ne){const Q=new Uint8Array(4),te=e.createTexture();e.bindTexture(w,te),e.texParameteri(w,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(w,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ce=0;ce<K;ce++)w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY?e.texImage3D(I,0,e.RGBA,1,1,ne,0,e.RGBA,e.UNSIGNED_BYTE,Q):e.texImage2D(I+ce,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Q);return te}const le={};function Ee(w){o[w]!==!0&&(e.enable(w),o[w]=!0)}function oe(w){o[w]!==!1&&(e.disable(w),o[w]=!1)}le[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),Ee(e.DEPTH_TEST),r.setFunc(3),V(!1),U(1),Ee(e.CULL_FACE),H(0);const N={[ri]:e.FUNC_ADD,[Sm]:e.FUNC_SUBTRACT,[Tm]:e.FUNC_REVERSE_SUBTRACT};N[103]=e.MIN,N[104]=e.MAX;const D={[Dm]:e.ZERO,[Rm]:e.ONE,[Bm]:e.SRC_COLOR,[Uu]:e.SRC_ALPHA,[Um]:e.SRC_ALPHA_SATURATE,[Im]:e.DST_COLOR,[Lm]:e.DST_ALPHA,[Pm]:e.ONE_MINUS_SRC_COLOR,[Ou]:e.ONE_MINUS_SRC_ALPHA,[km]:e.ONE_MINUS_DST_COLOR,[Nm]:e.ONE_MINUS_DST_ALPHA,[Om]:e.CONSTANT_COLOR,[zm]:e.ONE_MINUS_CONSTANT_COLOR,[Hm]:e.CONSTANT_ALPHA,[Gm]:e.ONE_MINUS_CONSTANT_ALPHA};function H(w,I,K,ne,Q,te,ce,fe,_e,be){if(w!==0){if(d===!1&&(Ee(e.BLEND),d=!0),w===5)Q=Q||I,te=te||K,ce=ce||ne,I===v&&Q===x||(e.blendEquationSeparate(N[I],N[Q]),v=I,x=Q),K===b&&ne===m&&te===g&&ce===f||(e.blendFuncSeparate(D[K],D[ne],D[te],D[ce]),b=K,m=ne,g=te,f=ce),fe.equals(E)!==!1&&_e===y||(e.blendColor(fe.r,fe.g,fe.b,_e),E.copy(fe),y=_e),p=w,_=!1;else if(w!==p||be!==_){if(v===ri&&x===ri||(e.blendEquation(e.FUNC_ADD),v=ri,x=ri),be)switch(w){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}else switch(w){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}b=null,m=null,g=null,f=null,E.set(0,0,0),y=0,p=w,_=be}}else d===!0&&(oe(e.BLEND),d=!1)}function V(w){F!==w&&(w?e.frontFace(e.CW):e.frontFace(e.CCW),F=w)}function U(w){w!==0?(Ee(e.CULL_FACE),w!==C&&(w===1?e.cullFace(e.BACK):w===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):oe(e.CULL_FACE),C=w}function z(w,I,K){w?(Ee(e.POLYGON_OFFSET_FILL),k===I&&P===K||(e.polygonOffset(I,K),k=I,P=K)):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:Ee,disable:oe,bindFramebuffer:function(w,I){return u[w]!==I&&(e.bindFramebuffer(w,I),u[w]=I,w===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=I),w===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=I),!0)},drawBuffers:function(w,I){let K=l,ne=!1;if(w){K=c.get(I),K===void 0&&(K=[],c.set(I,K));const Q=w.textures;if(K.length!==Q.length||K[0]!==e.COLOR_ATTACHMENT0){for(let te=0,ce=Q.length;te<ce;te++)K[te]=e.COLOR_ATTACHMENT0+te;K.length=Q.length,ne=!0}}else K[0]!==e.BACK&&(K[0]=e.BACK,ne=!0);ne&&e.drawBuffers(K)},useProgram:function(w){return h!==w&&(e.useProgram(w),h=w,!0)},setBlending:H,setMaterial:function(w,I){w.side===2?oe(e.CULL_FACE):Ee(e.CULL_FACE);let K=w.side===1;I&&(K=!K),V(K),w.blending===1&&w.transparent===!1?H(0):H(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),r.setFunc(w.depthFunc),r.setTest(w.depthTest),r.setMask(w.depthWrite),n.setMask(w.colorWrite);const ne=w.stencilWrite;i.setTest(ne),ne&&(i.setMask(w.stencilWriteMask),i.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),i.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),z(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?Ee(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:V,setCullFace:U,setLineWidth:function(w){w!==M&&(B&&e.lineWidth(w),M=w)},setPolygonOffset:z,setScissorTest:function(w){w?Ee(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(w){w===void 0&&(w=e.TEXTURE0+S-1),O!==w&&(e.activeTexture(w),O=w)},bindTexture:function(w,I,K){K===void 0&&(K=O===null?e.TEXTURE0+S-1:O);let ne=Y[K];ne===void 0&&(ne={type:void 0,texture:void 0},Y[K]=ne),ne.type===w&&ne.texture===I||(O!==K&&(e.activeTexture(K),O=K),e.bindTexture(w,I||le[w]),ne.type=w,ne.texture=I)},unbindTexture:function(){const w=Y[O];w!==void 0&&w.type!==void 0&&(e.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D.apply(e,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexImage3D:function(){try{e.compressedTexImage3D.apply(e,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage2D:function(){try{e.texImage2D.apply(e,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage3D:function(){try{e.texImage3D.apply(e,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},updateUBOMapping:function(w,I){let K=s.get(I);K===void 0&&(K=new WeakMap,s.set(I,K));let ne=K.get(w);ne===void 0&&(ne=e.getUniformBlockIndex(I,w.name),K.set(w,ne))},uniformBlockBinding:function(w,I){const K=s.get(I).get(w);a.get(I)!==K&&(e.uniformBlockBinding(I,K,w.__bindingPointIndex),a.set(I,K))},texStorage2D:function(){try{e.texStorage2D.apply(e,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texStorage3D:function(){try{e.texStorage3D.apply(e,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage2D:function(){try{e.texSubImage2D.apply(e,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage3D:function(){try{e.texSubImage3D.apply(e,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},scissor:function(w){j.equals(w)===!1&&(e.scissor(w.x,w.y,w.z,w.w),j.copy(w))},viewport:function(w){ee.equals(w)===!1&&(e.viewport(w.x,w.y,w.z,w.w),ee.copy(w))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),o={},O=null,Y={},u={},c=new WeakMap,l=[],h=null,d=!1,p=null,v=null,b=null,m=null,x=null,g=null,f=null,E=new xe(0,0,0),y=0,_=!1,F=null,C=null,M=null,k=null,P=null,j.set(0,0,e.canvas.width,e.canvas.height),ee.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function m0(e,t,n,r){const i=(function(a){switch(a){case Nr:case Yh:return{byteLength:1,components:1};case La:case Jh:case Bi:return{byteLength:2,components:1};case Vu:case Wu:return{byteLength:2,components:4};case ii:case Gu:case zn:return{byteLength:4,components:1};case Zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)})(r);switch(n){case Qh:case ed:return e*t;case td:return e*t*2;case ju:case qu:return e*t/i.components*i.byteLength;case Xu:case Ku:return e*t*2/i.components*i.byteLength;case $h:return e*t*3/i.components*i.byteLength;case An:case Yu:return e*t*4/i.components*i.byteLength;case zs:case Hs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Gs:case Vs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Zu:case $u:return Math.max(e,16)*Math.max(t,8)/4;case Ju:case Qu:return Math.max(e,8)*Math.max(t,8)/2;case el:case tl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case nl:case rl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case al:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case sl:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ol:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ul:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ll:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case cl:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case hl:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case dl:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case pl:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case fl:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ml:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case gl:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ws:case vl:case bl:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nd:case xl:return Math.ceil(e/4)*Math.ceil(t/4)*8;case El:case _l:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function rv(e,t,n,r,i,a,s){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new he,l=new WeakMap;let h;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,D){return p?new OffscreenCanvas(N,D):Oa("canvas")}function b(N,D,H){let V=1;const U=oe(N);if((U.width>H||U.height>H)&&(V=H/Math.max(U.width,U.height)),V<1){if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const z=Math.floor(V*U.width),w=Math.floor(V*U.height);h===void 0&&(h=v(z,w));const I=D?v(z,w):h;return I.width=z,I.height=w,I.getContext("2d").drawImage(N,0,0,z,w),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+z+"x"+w+")."),I}return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),N}return N}function m(N){return N.generateMipmaps}function x(N){e.generateMipmap(N)}function g(N){return N.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?e.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function f(N,D,H,V,U=!1){if(N!==null){if(e[N]!==void 0)return e[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let z=D;if(D===e.RED&&(H===e.FLOAT&&(z=e.R32F),H===e.HALF_FLOAT&&(z=e.R16F),H===e.UNSIGNED_BYTE&&(z=e.R8)),D===e.RED_INTEGER&&(H===e.UNSIGNED_BYTE&&(z=e.R8UI),H===e.UNSIGNED_SHORT&&(z=e.R16UI),H===e.UNSIGNED_INT&&(z=e.R32UI),H===e.BYTE&&(z=e.R8I),H===e.SHORT&&(z=e.R16I),H===e.INT&&(z=e.R32I)),D===e.RG&&(H===e.FLOAT&&(z=e.RG32F),H===e.HALF_FLOAT&&(z=e.RG16F),H===e.UNSIGNED_BYTE&&(z=e.RG8)),D===e.RG_INTEGER&&(H===e.UNSIGNED_BYTE&&(z=e.RG8UI),H===e.UNSIGNED_SHORT&&(z=e.RG16UI),H===e.UNSIGNED_INT&&(z=e.RG32UI),H===e.BYTE&&(z=e.RG8I),H===e.SHORT&&(z=e.RG16I),H===e.INT&&(z=e.RG32I)),D===e.RGB_INTEGER&&(H===e.UNSIGNED_BYTE&&(z=e.RGB8UI),H===e.UNSIGNED_SHORT&&(z=e.RGB16UI),H===e.UNSIGNED_INT&&(z=e.RGB32UI),H===e.BYTE&&(z=e.RGB8I),H===e.SHORT&&(z=e.RGB16I),H===e.INT&&(z=e.RGB32I)),D===e.RGBA_INTEGER&&(H===e.UNSIGNED_BYTE&&(z=e.RGBA8UI),H===e.UNSIGNED_SHORT&&(z=e.RGBA16UI),H===e.UNSIGNED_INT&&(z=e.RGBA32UI),H===e.BYTE&&(z=e.RGBA8I),H===e.SHORT&&(z=e.RGBA16I),H===e.INT&&(z=e.RGBA32I)),D===e.RGB&&H===e.UNSIGNED_INT_5_9_9_9_REV&&(z=e.RGB9_E5),D===e.RGBA){const w=U?js:Xe.getTransfer(V);H===e.FLOAT&&(z=e.RGBA32F),H===e.HALF_FLOAT&&(z=e.RGBA16F),H===e.UNSIGNED_BYTE&&(z=w===ut?e.SRGB8_ALPHA8:e.RGBA8),H===e.UNSIGNED_SHORT_4_4_4_4&&(z=e.RGBA4),H===e.UNSIGNED_SHORT_5_5_5_1&&(z=e.RGB5_A1)}return z!==e.R16F&&z!==e.R32F&&z!==e.RG16F&&z!==e.RG32F&&z!==e.RGBA16F&&z!==e.RGBA32F||t.get("EXT_color_buffer_float"),z}function E(N,D){let H;return N?D===null||D===ii||D===Pi?H=e.DEPTH24_STENCIL8:D===zn?H=e.DEPTH32F_STENCIL8:D===La&&(H=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===ii||D===Pi?H=e.DEPTH_COMPONENT24:D===zn?H=e.DEPTH_COMPONENT32F:D===La&&(H=e.DEPTH_COMPONENT16),H}function y(N,D){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==bn&&N.minFilter!==fn?Math.log2(Math.max(D.width,D.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?D.mipmaps.length:1}function _(N){const D=N.target;D.removeEventListener("dispose",_),(function(H){const V=r.get(H);if(V.__webglInit===void 0)return;const U=H.source,z=d.get(U);if(z){const w=z[V.__cacheKey];w.usedTimes--,w.usedTimes===0&&C(H),Object.keys(z).length===0&&d.delete(U)}r.remove(H)})(D),D.isVideoTexture&&l.delete(D)}function F(N){const D=N.target;D.removeEventListener("dispose",F),(function(H){const V=r.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),r.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(V.__webglFramebuffer[z]))for(let w=0;w<V.__webglFramebuffer[z].length;w++)e.deleteFramebuffer(V.__webglFramebuffer[z][w]);else e.deleteFramebuffer(V.__webglFramebuffer[z]);V.__webglDepthbuffer&&e.deleteRenderbuffer(V.__webglDepthbuffer[z])}else{if(Array.isArray(V.__webglFramebuffer))for(let z=0;z<V.__webglFramebuffer.length;z++)e.deleteFramebuffer(V.__webglFramebuffer[z]);else e.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer&&e.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&e.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer)for(let z=0;z<V.__webglColorRenderbuffer.length;z++)V.__webglColorRenderbuffer[z]&&e.deleteRenderbuffer(V.__webglColorRenderbuffer[z]);V.__webglDepthRenderbuffer&&e.deleteRenderbuffer(V.__webglDepthRenderbuffer)}const U=H.textures;for(let z=0,w=U.length;z<w;z++){const I=r.get(U[z]);I.__webglTexture&&(e.deleteTexture(I.__webglTexture),s.memory.textures--),r.remove(U[z])}r.remove(H)})(D)}function C(N){const D=r.get(N);e.deleteTexture(D.__webglTexture);const H=N.source;delete d.get(H)[D.__cacheKey],s.memory.textures--}let M=0;function k(N,D){const H=r.get(N);if(N.isVideoTexture&&(function(V){const U=s.render.frame;l.get(V)!==U&&(l.set(V,U),V.update())})(N),N.isRenderTargetTexture===!1&&N.version>0&&H.__version!==N.version){const V=N.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(V.complete!==!1)return void O(H,N,D);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}n.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+D)}const P={[fr]:e.REPEAT,[Ri]:e.CLAMP_TO_EDGE,[Us]:e.MIRRORED_REPEAT},S={[bn]:e.NEAREST,[Kh]:e.NEAREST_MIPMAP_NEAREST,[Pa]:e.NEAREST_MIPMAP_LINEAR,[fn]:e.LINEAR,[Os]:e.LINEAR_MIPMAP_NEAREST,[ir]:e.LINEAR_MIPMAP_LINEAR},B={[eg]:e.NEVER,[og]:e.ALWAYS,[tg]:e.LESS,[rg]:e.LEQUAL,[ng]:e.EQUAL,[sg]:e.GEQUAL,[ig]:e.GREATER,[ag]:e.NOTEQUAL};function R(N,D){if(D.type!==zn||t.has("OES_texture_float_linear")!==!1||D.magFilter!==fn&&D.magFilter!==Os&&D.magFilter!==Pa&&D.magFilter!==ir&&D.minFilter!==fn&&D.minFilter!==Os&&D.minFilter!==Pa&&D.minFilter!==ir||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(N,e.TEXTURE_WRAP_S,P[D.wrapS]),e.texParameteri(N,e.TEXTURE_WRAP_T,P[D.wrapT]),N!==e.TEXTURE_3D&&N!==e.TEXTURE_2D_ARRAY||e.texParameteri(N,e.TEXTURE_WRAP_R,P[D.wrapR]),e.texParameteri(N,e.TEXTURE_MAG_FILTER,S[D.magFilter]),e.texParameteri(N,e.TEXTURE_MIN_FILTER,S[D.minFilter]),D.compareFunction&&(e.texParameteri(N,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(N,e.TEXTURE_COMPARE_FUNC,B[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===bn||D.minFilter!==Pa&&D.minFilter!==ir||D.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||r.get(D).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");e.texParameterf(N,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,i.getMaxAnisotropy())),r.get(D).__currentAnisotropy=D.anisotropy}}}function L(N,D){let H=!1;N.__webglInit===void 0&&(N.__webglInit=!0,D.addEventListener("dispose",_));const V=D.source;let U=d.get(V);U===void 0&&(U={},d.set(V,U));const z=(function(w){const I=[];return I.push(w.wrapS),I.push(w.wrapT),I.push(w.wrapR||0),I.push(w.magFilter),I.push(w.minFilter),I.push(w.anisotropy),I.push(w.internalFormat),I.push(w.format),I.push(w.type),I.push(w.generateMipmaps),I.push(w.premultiplyAlpha),I.push(w.flipY),I.push(w.unpackAlignment),I.push(w.colorSpace),I.join()})(D);if(z!==N.__cacheKey){U[z]===void 0&&(U[z]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,H=!0),U[z].usedTimes++;const w=U[N.__cacheKey];w!==void 0&&(U[N.__cacheKey].usedTimes--,w.usedTimes===0&&C(D)),N.__cacheKey=z,N.__webglTexture=U[z].texture}return H}function O(N,D,H){let V=e.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(V=e.TEXTURE_2D_ARRAY),D.isData3DTexture&&(V=e.TEXTURE_3D);const U=L(N,D),z=D.source;n.bindTexture(V,N.__webglTexture,e.TEXTURE0+H);const w=r.get(z);if(z.version!==w.__version||U===!0){n.activeTexture(e.TEXTURE0+H);const I=Xe.getPrimaries(Xe.workingColorSpace),K=D.colorSpace===Ni?null:Xe.getPrimaries(D.colorSpace),ne=D.colorSpace===Ni||I===K?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,D.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let Q=b(D.image,!1,i.maxTextureSize);Q=Ee(D,Q);const te=a.convert(D.format,D.colorSpace),ce=a.convert(D.type);let fe,_e=f(D.internalFormat,te,ce,D.colorSpace,D.isVideoTexture);R(V,D);const be=D.mipmaps,Te=D.isVideoTexture!==!0,Pe=w.__version===void 0||U===!0,We=z.dataReady,rt=y(D,Q);if(D.isDepthTexture)_e=E(D.format===Li,D.type),Pe&&(Te?n.texStorage2D(e.TEXTURE_2D,1,_e,Q.width,Q.height):n.texImage2D(e.TEXTURE_2D,0,_e,Q.width,Q.height,0,te,ce,null));else if(D.isDataTexture)if(be.length>0){Te&&Pe&&n.texStorage2D(e.TEXTURE_2D,rt,_e,be[0].width,be[0].height);for(let Ce=0,ot=be.length;Ce<ot;Ce++)fe=be[Ce],Te?We&&n.texSubImage2D(e.TEXTURE_2D,Ce,0,0,fe.width,fe.height,te,ce,fe.data):n.texImage2D(e.TEXTURE_2D,Ce,_e,fe.width,fe.height,0,te,ce,fe.data);D.generateMipmaps=!1}else Te?(Pe&&n.texStorage2D(e.TEXTURE_2D,rt,_e,Q.width,Q.height),We&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Q.width,Q.height,te,ce,Q.data)):n.texImage2D(e.TEXTURE_2D,0,_e,Q.width,Q.height,0,te,ce,Q.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Te&&Pe&&n.texStorage3D(e.TEXTURE_2D_ARRAY,rt,_e,be[0].width,be[0].height,Q.depth);for(let Ce=0,ot=be.length;Ce<ot;Ce++)if(fe=be[Ce],D.format!==An)if(te!==null)if(Te){if(We)if(D.layerUpdates.size>0){const $e=m0(fe.width,fe.height,D.format,D.type);for(const Ct of D.layerUpdates){const Fe=fe.data.subarray(Ct*$e/fe.data.BYTES_PER_ELEMENT,(Ct+1)*$e/fe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Ce,0,0,Ct,fe.width,fe.height,1,te,Fe)}D.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Ce,0,0,0,fe.width,fe.height,Q.depth,te,fe.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Ce,_e,fe.width,fe.height,Q.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?We&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,Ce,0,0,0,fe.width,fe.height,Q.depth,te,ce,fe.data):n.texImage3D(e.TEXTURE_2D_ARRAY,Ce,_e,fe.width,fe.height,Q.depth,0,te,ce,fe.data)}else{Te&&Pe&&n.texStorage2D(e.TEXTURE_2D,rt,_e,be[0].width,be[0].height);for(let Ce=0,ot=be.length;Ce<ot;Ce++)fe=be[Ce],D.format!==An?te!==null?Te?We&&n.compressedTexSubImage2D(e.TEXTURE_2D,Ce,0,0,fe.width,fe.height,te,fe.data):n.compressedTexImage2D(e.TEXTURE_2D,Ce,_e,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?We&&n.texSubImage2D(e.TEXTURE_2D,Ce,0,0,fe.width,fe.height,te,ce,fe.data):n.texImage2D(e.TEXTURE_2D,Ce,_e,fe.width,fe.height,0,te,ce,fe.data)}else if(D.isDataArrayTexture)if(Te){if(Pe&&n.texStorage3D(e.TEXTURE_2D_ARRAY,rt,_e,Q.width,Q.height,Q.depth),We)if(D.layerUpdates.size>0){const Ce=m0(Q.width,Q.height,D.format,D.type);for(const ot of D.layerUpdates){const $e=Q.data.subarray(ot*Ce/Q.data.BYTES_PER_ELEMENT,(ot+1)*Ce/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ot,Q.width,Q.height,1,te,ce,$e)}D.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,te,ce,Q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,_e,Q.width,Q.height,Q.depth,0,te,ce,Q.data);else if(D.isData3DTexture)Te?(Pe&&n.texStorage3D(e.TEXTURE_3D,rt,_e,Q.width,Q.height,Q.depth),We&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,te,ce,Q.data)):n.texImage3D(e.TEXTURE_3D,0,_e,Q.width,Q.height,Q.depth,0,te,ce,Q.data);else if(D.isFramebufferTexture){if(Pe)if(Te)n.texStorage2D(e.TEXTURE_2D,rt,_e,Q.width,Q.height);else{let Ce=Q.width,ot=Q.height;for(let $e=0;$e<rt;$e++)n.texImage2D(e.TEXTURE_2D,$e,_e,Ce,ot,0,te,ce,null),Ce>>=1,ot>>=1}}else if(be.length>0){if(Te&&Pe){const Ce=oe(be[0]);n.texStorage2D(e.TEXTURE_2D,rt,_e,Ce.width,Ce.height)}for(let Ce=0,ot=be.length;Ce<ot;Ce++)fe=be[Ce],Te?We&&n.texSubImage2D(e.TEXTURE_2D,Ce,0,0,te,ce,fe):n.texImage2D(e.TEXTURE_2D,Ce,_e,te,ce,fe);D.generateMipmaps=!1}else if(Te){if(Pe){const Ce=oe(Q);n.texStorage2D(e.TEXTURE_2D,rt,_e,Ce.width,Ce.height)}We&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,te,ce,Q)}else n.texImage2D(e.TEXTURE_2D,0,_e,te,ce,Q);m(D)&&x(V),w.__version=z.version,D.onUpdate&&D.onUpdate(D)}N.__version=D.version}function Y(N,D,H,V,U,z){const w=a.convert(H.format,H.colorSpace),I=a.convert(H.type),K=f(H.internalFormat,w,I,H.colorSpace),ne=r.get(D),Q=r.get(H);if(Q.__renderTarget=D,!ne.__hasExternalTextures){const te=Math.max(1,D.width>>z),ce=Math.max(1,D.height>>z);U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?n.texImage3D(U,z,K,te,ce,D.depth,0,w,I,null):n.texImage2D(U,z,K,te,ce,0,w,I,null)}n.bindFramebuffer(e.FRAMEBUFFER,N),le(D)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,V,U,Q.__webglTexture,0,se(D)):(U===e.TEXTURE_2D||U>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,V,U,Q.__webglTexture,z),n.bindFramebuffer(e.FRAMEBUFFER,null)}function q(N,D,H){if(e.bindRenderbuffer(e.RENDERBUFFER,N),D.depthBuffer){const V=D.depthTexture,U=V&&V.isDepthTexture?V.type:null,z=E(D.stencilBuffer,U),w=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,I=se(D);le(D)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,I,z,D.width,D.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,I,z,D.width,D.height):e.renderbufferStorage(e.RENDERBUFFER,z,D.width,D.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,w,e.RENDERBUFFER,N)}else{const V=D.textures;for(let U=0;U<V.length;U++){const z=V[U],w=a.convert(z.format,z.colorSpace),I=a.convert(z.type),K=f(z.internalFormat,w,I,z.colorSpace),ne=se(D);H&&le(D)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,ne,K,D.width,D.height):le(D)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ne,K,D.width,D.height):e.renderbufferStorage(e.RENDERBUFFER,K,D.width,D.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ie(N){const D=r.get(N),H=N.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==N.depthTexture){const V=N.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),V){const U=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,V.removeEventListener("dispose",U)};V.addEventListener("dispose",U),D.__depthDisposeCallback=U}D.__boundDepthTexture=V}if(N.depthTexture&&!D.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");(function(V,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,V),!U.depthTexture||!U.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const z=r.get(U.depthTexture);z.__renderTarget=U,z.__webglTexture&&U.depthTexture.image.width===U.width&&U.depthTexture.image.height===U.height||(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),k(U.depthTexture,0);const w=z.__webglTexture,I=se(U);if(U.depthTexture.format===Na)le(U)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,w,0,I):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,w,0);else{if(U.depthTexture.format!==Li)throw new Error("Unknown depthTexture format");le(U)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,w,0,I):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,w,0)}})(D.__webglFramebuffer,N)}else if(H){D.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(n.bindFramebuffer(e.FRAMEBUFFER,D.__webglFramebuffer[V]),D.__webglDepthbuffer[V]===void 0)D.__webglDepthbuffer[V]=e.createRenderbuffer(),q(D.__webglDepthbuffer[V],N,!1);else{const U=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,z=D.__webglDepthbuffer[V];e.bindRenderbuffer(e.RENDERBUFFER,z),e.framebufferRenderbuffer(e.FRAMEBUFFER,U,e.RENDERBUFFER,z)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=e.createRenderbuffer(),q(D.__webglDepthbuffer,N,!1);else{const V=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,U=D.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,U),e.framebufferRenderbuffer(e.FRAMEBUFFER,V,e.RENDERBUFFER,U)}n.bindFramebuffer(e.FRAMEBUFFER,null)}const j=[],ee=[];function se(N){return Math.min(i.maxSamples,N.samples)}function le(N){const D=r.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Ee(N,D){const H=N.colorSpace,V=N.format,U=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||H!==nn&&H!==Ni&&(Xe.getTransfer(H)===ut?V===An&&U===Nr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),D}function oe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=function(){const N=M;return N>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+i.maxTextures),M+=1,N},this.resetTextureUnits=function(){M=0},this.setTexture2D=k,this.setTexture2DArray=function(N,D){const H=r.get(N);N.version>0&&H.__version!==N.version?O(H,N,D):n.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+D)},this.setTexture3D=function(N,D){const H=r.get(N);N.version>0&&H.__version!==N.version?O(H,N,D):n.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+D)},this.setTextureCube=function(N,D){const H=r.get(N);N.version>0&&H.__version!==N.version?(function(V,U,z){if(U.image.length!==6)return;const w=L(V,U),I=U.source;n.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture,e.TEXTURE0+z);const K=r.get(I);if(I.version!==K.__version||w===!0){n.activeTexture(e.TEXTURE0+z);const ne=Xe.getPrimaries(Xe.workingColorSpace),Q=U.colorSpace===Ni?null:Xe.getPrimaries(U.colorSpace),te=U.colorSpace===Ni||ne===Q?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,U.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,U.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const ce=U.isCompressedTexture||U.image[0].isCompressedTexture,fe=U.image[0]&&U.image[0].isDataTexture,_e=[];for(let Fe=0;Fe<6;Fe++)_e[Fe]=ce||fe?fe?U.image[Fe].image:U.image[Fe]:b(U.image[Fe],!0,i.maxCubemapSize),_e[Fe]=Ee(U,_e[Fe]);const be=_e[0],Te=a.convert(U.format,U.colorSpace),Pe=a.convert(U.type),We=f(U.internalFormat,Te,Pe,U.colorSpace),rt=U.isVideoTexture!==!0,Ce=K.__version===void 0||w===!0,ot=I.dataReady;let $e,Ct=y(U,be);if(R(e.TEXTURE_CUBE_MAP,U),ce){rt&&Ce&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Ct,We,be.width,be.height);for(let Fe=0;Fe<6;Fe++){$e=_e[Fe].mipmaps;for(let vt=0;vt<$e.length;vt++){const dt=$e[vt];U.format!==An?Te!==null?rt?ot&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,vt,0,0,dt.width,dt.height,Te,dt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,vt,We,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?ot&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,vt,0,0,dt.width,dt.height,Te,Pe,dt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,vt,We,dt.width,dt.height,0,Te,Pe,dt.data)}}}else{if($e=U.mipmaps,rt&&Ce){$e.length>0&&Ct++;const Fe=oe(_e[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ct,We,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(fe){rt?ot&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,_e[Fe].width,_e[Fe].height,Te,Pe,_e[Fe].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,We,_e[Fe].width,_e[Fe].height,0,Te,Pe,_e[Fe].data);for(let vt=0;vt<$e.length;vt++){const dt=$e[vt].image[Fe].image;rt?ot&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,vt+1,0,0,dt.width,dt.height,Te,Pe,dt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,vt+1,We,dt.width,dt.height,0,Te,Pe,dt.data)}}else{rt?ot&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,Te,Pe,_e[Fe]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,We,Te,Pe,_e[Fe]);for(let vt=0;vt<$e.length;vt++){const dt=$e[vt];rt?ot&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,vt+1,0,0,Te,Pe,dt.image[Fe]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,vt+1,We,Te,Pe,dt.image[Fe])}}}m(U)&&x(e.TEXTURE_CUBE_MAP),K.__version=I.version,U.onUpdate&&U.onUpdate(U)}V.__version=U.version})(H,N,D):n.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+D)},this.rebindTextures=function(N,D,H){const V=r.get(N);D!==void 0&&Y(V.__webglFramebuffer,N,N.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),H!==void 0&&ie(N)},this.setupRenderTarget=function(N){const D=N.texture,H=r.get(N),V=r.get(D);N.addEventListener("dispose",F);const U=N.textures,z=N.isWebGLCubeRenderTarget===!0,w=U.length>1;if(w||(V.__webglTexture===void 0&&(V.__webglTexture=e.createTexture()),V.__version=D.version,s.memory.textures++),z){H.__webglFramebuffer=[];for(let I=0;I<6;I++)if(D.mipmaps&&D.mipmaps.length>0){H.__webglFramebuffer[I]=[];for(let K=0;K<D.mipmaps.length;K++)H.__webglFramebuffer[I][K]=e.createFramebuffer()}else H.__webglFramebuffer[I]=e.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){H.__webglFramebuffer=[];for(let I=0;I<D.mipmaps.length;I++)H.__webglFramebuffer[I]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(w)for(let I=0,K=U.length;I<K;I++){const ne=r.get(U[I]);ne.__webglTexture===void 0&&(ne.__webglTexture=e.createTexture(),s.memory.textures++)}if(N.samples>0&&le(N)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let I=0;I<U.length;I++){const K=U[I];H.__webglColorRenderbuffer[I]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[I]);const ne=a.convert(K.format,K.colorSpace),Q=a.convert(K.type),te=f(K.internalFormat,ne,Q,K.colorSpace,N.isXRRenderTarget===!0),ce=se(N);e.renderbufferStorageMultisample(e.RENDERBUFFER,ce,te,N.width,N.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+I,e.RENDERBUFFER,H.__webglColorRenderbuffer[I])}e.bindRenderbuffer(e.RENDERBUFFER,null),N.depthBuffer&&(H.__webglDepthRenderbuffer=e.createRenderbuffer(),q(H.__webglDepthRenderbuffer,N,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(z){n.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture),R(e.TEXTURE_CUBE_MAP,D);for(let I=0;I<6;I++)if(D.mipmaps&&D.mipmaps.length>0)for(let K=0;K<D.mipmaps.length;K++)Y(H.__webglFramebuffer[I][K],N,D,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+I,K);else Y(H.__webglFramebuffer[I],N,D,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);m(D)&&x(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(w){for(let I=0,K=U.length;I<K;I++){const ne=U[I],Q=r.get(ne);n.bindTexture(e.TEXTURE_2D,Q.__webglTexture),R(e.TEXTURE_2D,ne),Y(H.__webglFramebuffer,N,ne,e.COLOR_ATTACHMENT0+I,e.TEXTURE_2D,0),m(ne)&&x(e.TEXTURE_2D)}n.unbindTexture()}else{let I=e.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(I=N.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(I,V.__webglTexture),R(I,D),D.mipmaps&&D.mipmaps.length>0)for(let K=0;K<D.mipmaps.length;K++)Y(H.__webglFramebuffer[K],N,D,e.COLOR_ATTACHMENT0,I,K);else Y(H.__webglFramebuffer,N,D,e.COLOR_ATTACHMENT0,I,0);m(D)&&x(I),n.unbindTexture()}N.depthBuffer&&ie(N)},this.updateRenderTargetMipmap=function(N){const D=N.textures;for(let H=0,V=D.length;H<V;H++){const U=D[H];if(m(U)){const z=g(N),w=r.get(U).__webglTexture;n.bindTexture(z,w),x(z),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(N){if(N.samples>0){if(le(N)===!1){const D=N.textures,H=N.width,V=N.height;let U=e.COLOR_BUFFER_BIT;const z=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,w=r.get(N),I=D.length>1;if(I)for(let K=0;K<D.length;K++)n.bindFramebuffer(e.FRAMEBUFFER,w.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+K,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+K,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,w.__webglFramebuffer);for(let K=0;K<D.length;K++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(U|=e.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(U|=e.STENCIL_BUFFER_BIT)),I){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,w.__webglColorRenderbuffer[K]);const ne=r.get(D[K]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ne,0)}e.blitFramebuffer(0,0,H,V,0,0,H,V,U,e.NEAREST),u===!0&&(j.length=0,ee.length=0,j.push(e.COLOR_ATTACHMENT0+K),N.depthBuffer&&N.resolveDepthBuffer===!1&&(j.push(z),ee.push(z),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ee)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,j))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),I)for(let K=0;K<D.length;K++){n.bindFramebuffer(e.FRAMEBUFFER,w.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+K,e.RENDERBUFFER,w.__webglColorRenderbuffer[K]);const ne=r.get(D[K]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,w.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+K,e.TEXTURE_2D,ne,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,w.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&u){const D=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[D])}}},this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=le}function iv(e,t){return{convert:function(n,r=""){let i;const a=Xe.getTransfer(r);if(n===Nr)return e.UNSIGNED_BYTE;if(n===Vu)return e.UNSIGNED_SHORT_4_4_4_4;if(n===Wu)return e.UNSIGNED_SHORT_5_5_5_1;if(n===Zh)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===Yh)return e.BYTE;if(n===Jh)return e.SHORT;if(n===La)return e.UNSIGNED_SHORT;if(n===Gu)return e.INT;if(n===ii)return e.UNSIGNED_INT;if(n===zn)return e.FLOAT;if(n===Bi)return e.HALF_FLOAT;if(n===Qh)return e.ALPHA;if(n===$h)return e.RGB;if(n===An)return e.RGBA;if(n===ed)return e.LUMINANCE;if(n===td)return e.LUMINANCE_ALPHA;if(n===Na)return e.DEPTH_COMPONENT;if(n===Li)return e.DEPTH_STENCIL;if(n===ju)return e.RED;if(n===qu)return e.RED_INTEGER;if(n===Xu)return e.RG;if(n===Ku)return e.RG_INTEGER;if(n===Yu)return e.RGBA_INTEGER;if(n===zs||n===Hs||n===Gs||n===Vs)if(a===ut){if(i=t.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(n===zs)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hs)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gs)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vs)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=t.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(n===zs)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hs)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gs)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vs)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===Ju||n===Zu||n===Qu||n===$u){if(i=t.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(n===Ju)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zu)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qu)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$u)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===el||n===tl||n===nl){if(i=t.get("WEBGL_compressed_texture_etc"),i===null)return null;if(n===el||n===tl)return a===ut?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===nl)return a===ut?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}if(n===rl||n===il||n===al||n===sl||n===ol||n===ul||n===ll||n===cl||n===hl||n===dl||n===pl||n===fl||n===ml||n===gl){if(i=t.get("WEBGL_compressed_texture_astc"),i===null)return null;if(n===rl)return a===ut?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===il)return a===ut?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===al)return a===ut?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return a===ut?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return a===ut?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return a===ut?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ll)return a===ut?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cl)return a===ut?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return a===ut?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dl)return a===ut?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pl)return a===ut?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fl)return a===ut?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return a===ut?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return a===ut?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===Ws||n===vl||n===bl){if(i=t.get("EXT_texture_compression_bptc"),i===null)return null;if(n===Ws)return a===ut?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bl)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===nd||n===xl||n===El||n===_l){if(i=t.get("EXT_texture_compression_rgtc"),i===null)return null;if(n===Ws)return i.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===El)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_l)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===Pi?e.UNSIGNED_INT_24_8:e[n]!==void 0?e[n]:null}}}var av=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ve=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},sv={type:"move"},rc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null;const s=this._targetRay,o=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const v of e.hand.values()){const b=t.getJointPose(v,n),m=this._getHandJoint(u,v);b!==null&&(m.matrix.fromArray(b.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=b.radius),m.visible=b!==null}const c=u.joints["index-finger-tip"],l=u.joints["thumb-tip"],h=c.position.distanceTo(l.position),d=.02,p=.005;u.inputState.pinching&&h>d+p?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=d-p&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(sv)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=i!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ov=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new rn;e.properties.get(r).__webglTexture=t.texture,t.depthNear==n.depthNear&&t.depthFar==n.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new mn({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new me(new Vr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uv=class extends Ui{constructor(e,t){super();const n=this;let r=null,i=1,a=null,s="local-floor",o=1,u=null,c=null,l=null,h=null,d=null,p=null;const v=new ov,b=t.getContextAttributes();let m=null,x=null;const g=[],f=[],E=new he;let y=null;const _=new sn;_.viewport=new st;const F=new sn;F.viewport=new st;const C=[_,F],M=new av;let k=null,P=null;function S(j){const ee=f.indexOf(j.inputSource);if(ee===-1)return;const se=g[ee];se!==void 0&&(se.update(j.inputSource,j.frame,u||a),se.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){r.removeEventListener("select",S),r.removeEventListener("selectstart",S),r.removeEventListener("selectend",S),r.removeEventListener("squeeze",S),r.removeEventListener("squeezestart",S),r.removeEventListener("squeezeend",S),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",R);for(let j=0;j<g.length;j++){const ee=f[j];ee!==null&&(f[j]=null,g[j].disconnect(ee))}k=null,P=null,v.reset(),e.setRenderTarget(m),d=null,h=null,l=null,r=null,x=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}function R(j){for(let ee=0;ee<j.removed.length;ee++){const se=j.removed[ee],le=f.indexOf(se);le>=0&&(f[le]=null,g[le].disconnect(se))}for(let ee=0;ee<j.added.length;ee++){const se=j.added[ee];let le=f.indexOf(se);if(le===-1){for(let oe=0;oe<g.length;oe++){if(oe>=f.length){f.push(se),le=oe;break}if(f[oe]===null){f[oe]=se,le=oe;break}}if(le===-1)break}const Ee=g[le];Ee&&Ee.connect(se)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ee=g[j];return ee===void 0&&(ee=new rc,g[j]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(j){let ee=g[j];return ee===void 0&&(ee=new rc,g[j]=ee),ee.getGripSpace()},this.getHand=function(j){let ee=g[j];return ee===void 0&&(ee=new rc,g[j]=ee),ee.getHandSpace()},this.setFramebufferScaleFactor=function(j){i=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(j){u=j},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return l},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",S),r.addEventListener("selectstart",S),r.addEventListener("selectend",S),r.addEventListener("squeeze",S),r.addEventListener("squeezestart",S),r.addEventListener("squeezeend",S),r.addEventListener("end",B),r.addEventListener("inputsourceschange",R),b.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(E),r.renderState.layers===void 0){const ee={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};d=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new ai(d.framebufferWidth,d.framebufferHeight,{format:An,type:Nr,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil})}else{let ee=null,se=null,le=null;b.depth&&(le=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=b.stencil?Li:Na,se=b.stencil?Pi:ii);const Ee={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:i};l=new XRWebGLBinding(r,t),h=l.createProjectionLayer(Ee),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new ai(h.textureWidth,h.textureHeight,{format:An,type:Nr,depthTexture:new Xd(h.textureWidth,h.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),u=null,a=await r.requestReferenceSpace(s),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};const L=new A,O=new A;function Y(j,ee){ee===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ee.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let ee=j.near,se=j.far;v.texture!==null&&(v.depthNear>0&&(ee=v.depthNear),v.depthFar>0&&(se=v.depthFar)),M.near=F.near=_.near=ee,M.far=F.far=_.far=se,k===M.near&&P===M.far||(r.updateRenderState({depthNear:M.near,depthFar:M.far}),k=M.near,P=M.far),_.layers.mask=2|j.layers.mask,F.layers.mask=4|j.layers.mask,M.layers.mask=_.layers.mask|F.layers.mask;const le=j.parent,Ee=M.cameras;Y(M,le);for(let oe=0;oe<Ee.length;oe++)Y(Ee[oe],le);Ee.length===2?(function(oe,N,D){L.setFromMatrixPosition(N.matrixWorld),O.setFromMatrixPosition(D.matrixWorld);const H=L.distanceTo(O),V=N.projectionMatrix.elements,U=D.projectionMatrix.elements,z=V[14]/(V[10]-1),w=V[14]/(V[10]+1),I=(V[9]+1)/V[5],K=(V[9]-1)/V[5],ne=(V[8]-1)/V[0],Q=(U[8]+1)/U[0],te=z*ne,ce=z*Q,fe=H/(-ne+Q),_e=fe*-ne;if(N.matrixWorld.decompose(oe.position,oe.quaternion,oe.scale),oe.translateX(_e),oe.translateZ(fe),oe.matrixWorld.compose(oe.position,oe.quaternion,oe.scale),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),V[10]===-1)oe.projectionMatrix.copy(N.projectionMatrix),oe.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{const be=z+fe,Te=w+fe,Pe=te-_e,We=ce+(H-_e),rt=I*w/Te*be,Ce=K*w/Te*be;oe.projectionMatrix.makePerspective(Pe,We,rt,Ce,be,Te),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert()}})(M,_,F):M.projectionMatrix.copy(_.projectionMatrix),(function(oe,N,D){D===null?oe.matrix.copy(N.matrixWorld):(oe.matrix.copy(D.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(N.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(N.projectionMatrix),oe.projectionMatrixInverse.copy(N.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=2*zi*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)})(j,M,le)},this.getCamera=function(){return M},this.getFoveation=function(){if(h!==null||d!==null)return o},this.setFoveation=function(j){o=j,h!==null&&(h.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let q=null;const ie=new zd;ie.setAnimationLoop((function(j,ee){if(c=ee.getViewerPose(u||a),p=ee,c!==null){const se=c.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let le=!1;se.length!==M.cameras.length&&(M.cameras.length=0,le=!0);for(let oe=0;oe<se.length;oe++){const N=se[oe];let D=null;if(d!==null)D=d.getViewport(N);else{const V=l.getViewSubImage(h,N);D=V.viewport,oe===0&&(e.setRenderTargetTextures(x,V.colorTexture,h.ignoreDepthValues?void 0:V.depthStencilTexture),e.setRenderTarget(x))}let H=C[oe];H===void 0&&(H=new sn,H.layers.enable(oe),H.viewport=new st,C[oe]=H),H.matrix.fromArray(N.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(N.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(D.x,D.y,D.width,D.height),oe===0&&(M.matrix.copy(H.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),le===!0&&M.cameras.push(H)}const Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")){const oe=l.getDepthInformation(se[0]);oe&&oe.isValid&&oe.texture&&v.init(e,oe,r.renderState)}}for(let se=0;se<g.length;se++){const le=f[se],Ee=g[se];le!==null&&Ee!==void 0&&Ee.update(le,ee,u||a)}q&&q(j,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),p=null})),this.setAnimationLoop=function(j){q=j},this.dispose=function(){}}},pi=new br,lv=new Me;function cv(e,t){function n(i,a){i.matrixAutoUpdate===!0&&i.updateMatrix(),a.value.copy(i.matrix)}function r(i,a){i.opacity.value=a.opacity,a.color&&i.diffuse.value.copy(a.color),a.emissive&&i.emissive.value.copy(a.emissive).multiplyScalar(a.emissiveIntensity),a.map&&(i.map.value=a.map,n(a.map,i.mapTransform)),a.alphaMap&&(i.alphaMap.value=a.alphaMap,n(a.alphaMap,i.alphaMapTransform)),a.bumpMap&&(i.bumpMap.value=a.bumpMap,n(a.bumpMap,i.bumpMapTransform),i.bumpScale.value=a.bumpScale,a.side===1&&(i.bumpScale.value*=-1)),a.normalMap&&(i.normalMap.value=a.normalMap,n(a.normalMap,i.normalMapTransform),i.normalScale.value.copy(a.normalScale),a.side===1&&i.normalScale.value.negate()),a.displacementMap&&(i.displacementMap.value=a.displacementMap,n(a.displacementMap,i.displacementMapTransform),i.displacementScale.value=a.displacementScale,i.displacementBias.value=a.displacementBias),a.emissiveMap&&(i.emissiveMap.value=a.emissiveMap,n(a.emissiveMap,i.emissiveMapTransform)),a.specularMap&&(i.specularMap.value=a.specularMap,n(a.specularMap,i.specularMapTransform)),a.alphaTest>0&&(i.alphaTest.value=a.alphaTest);const s=t.get(a),o=s.envMap,u=s.envMapRotation;o&&(i.envMap.value=o,pi.copy(u),pi.x*=-1,pi.y*=-1,pi.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),i.envMapRotation.value.setFromMatrix4(lv.makeRotationFromEuler(pi)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=a.reflectivity,i.ior.value=a.ior,i.refractionRatio.value=a.refractionRatio),a.lightMap&&(i.lightMap.value=a.lightMap,i.lightMapIntensity.value=a.lightMapIntensity,n(a.lightMap,i.lightMapTransform)),a.aoMap&&(i.aoMap.value=a.aoMap,i.aoMapIntensity.value=a.aoMapIntensity,n(a.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,a){a.color.getRGB(i.fogColor.value,Ld(e)),a.isFog?(i.fogNear.value=a.near,i.fogFar.value=a.far):a.isFogExp2&&(i.fogDensity.value=a.density)},refreshMaterialUniforms:function(i,a,s,o,u){a.isMeshBasicMaterial||a.isMeshLambertMaterial?r(i,a):a.isMeshToonMaterial?(r(i,a),(function(c,l){l.gradientMap&&(c.gradientMap.value=l.gradientMap)})(i,a)):a.isMeshPhongMaterial?(r(i,a),(function(c,l){c.specular.value.copy(l.specular),c.shininess.value=Math.max(l.shininess,1e-4)})(i,a)):a.isMeshStandardMaterial?(r(i,a),(function(c,l){c.metalness.value=l.metalness,l.metalnessMap&&(c.metalnessMap.value=l.metalnessMap,n(l.metalnessMap,c.metalnessMapTransform)),c.roughness.value=l.roughness,l.roughnessMap&&(c.roughnessMap.value=l.roughnessMap,n(l.roughnessMap,c.roughnessMapTransform)),l.envMap&&(c.envMapIntensity.value=l.envMapIntensity)})(i,a),a.isMeshPhysicalMaterial&&(function(c,l,h){c.ior.value=l.ior,l.sheen>0&&(c.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),c.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(c.sheenColorMap.value=l.sheenColorMap,n(l.sheenColorMap,c.sheenColorMapTransform)),l.sheenRoughnessMap&&(c.sheenRoughnessMap.value=l.sheenRoughnessMap,n(l.sheenRoughnessMap,c.sheenRoughnessMapTransform))),l.clearcoat>0&&(c.clearcoat.value=l.clearcoat,c.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(c.clearcoatMap.value=l.clearcoatMap,n(l.clearcoatMap,c.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,n(l.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(c.clearcoatNormalMap.value=l.clearcoatNormalMap,n(l.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===1&&c.clearcoatNormalScale.value.negate())),l.dispersion>0&&(c.dispersion.value=l.dispersion),l.iridescence>0&&(c.iridescence.value=l.iridescence,c.iridescenceIOR.value=l.iridescenceIOR,c.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(c.iridescenceMap.value=l.iridescenceMap,n(l.iridescenceMap,c.iridescenceMapTransform)),l.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=l.iridescenceThicknessMap,n(l.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),l.transmission>0&&(c.transmission.value=l.transmission,c.transmissionSamplerMap.value=h.texture,c.transmissionSamplerSize.value.set(h.width,h.height),l.transmissionMap&&(c.transmissionMap.value=l.transmissionMap,n(l.transmissionMap,c.transmissionMapTransform)),c.thickness.value=l.thickness,l.thicknessMap&&(c.thicknessMap.value=l.thicknessMap,n(l.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=l.attenuationDistance,c.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(c.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(c.anisotropyMap.value=l.anisotropyMap,n(l.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=l.specularIntensity,c.specularColor.value.copy(l.specularColor),l.specularColorMap&&(c.specularColorMap.value=l.specularColorMap,n(l.specularColorMap,c.specularColorMapTransform)),l.specularIntensityMap&&(c.specularIntensityMap.value=l.specularIntensityMap,n(l.specularIntensityMap,c.specularIntensityMapTransform))})(i,a,u)):a.isMeshMatcapMaterial?(r(i,a),(function(c,l){l.matcap&&(c.matcap.value=l.matcap)})(i,a)):a.isMeshDepthMaterial?r(i,a):a.isMeshDistanceMaterial?(r(i,a),(function(c,l){const h=t.get(l).light;c.referencePosition.value.setFromMatrixPosition(h.matrixWorld),c.nearDistance.value=h.shadow.camera.near,c.farDistance.value=h.shadow.camera.far})(i,a)):a.isMeshNormalMaterial?r(i,a):a.isLineBasicMaterial?((function(c,l){c.diffuse.value.copy(l.color),c.opacity.value=l.opacity,l.map&&(c.map.value=l.map,n(l.map,c.mapTransform))})(i,a),a.isLineDashedMaterial&&(function(c,l){c.dashSize.value=l.dashSize,c.totalSize.value=l.dashSize+l.gapSize,c.scale.value=l.scale})(i,a)):a.isPointsMaterial?(function(c,l,h,d){c.diffuse.value.copy(l.color),c.opacity.value=l.opacity,c.size.value=l.size*h,c.scale.value=.5*d,l.map&&(c.map.value=l.map,n(l.map,c.uvTransform)),l.alphaMap&&(c.alphaMap.value=l.alphaMap,n(l.alphaMap,c.alphaMapTransform)),l.alphaTest>0&&(c.alphaTest.value=l.alphaTest)})(i,a,s,o):a.isSpriteMaterial?(function(c,l){c.diffuse.value.copy(l.color),c.opacity.value=l.opacity,c.rotation.value=l.rotation,l.map&&(c.map.value=l.map,n(l.map,c.mapTransform)),l.alphaMap&&(c.alphaMap.value=l.alphaMap,n(l.alphaMap,c.alphaMapTransform)),l.alphaTest>0&&(c.alphaTest.value=l.alphaTest)})(i,a):a.isShadowMaterial?(i.color.value.copy(a.color),i.opacity.value=a.opacity):a.isShaderMaterial&&(a.uniformsNeedUpdate=!1)}}}function hv(e,t,n,r){let i={},a={},s=[];const o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function u(h,d,p,v){const b=h.value,m=d+"_"+p;if(v[m]===void 0)return v[m]=typeof b=="number"||typeof b=="boolean"?b:b.clone(),!0;{const x=v[m];if(typeof b=="number"||typeof b=="boolean"){if(x!==b)return v[m]=b,!0}else if(x.equals(b)===!1)return x.copy(b),!0}return!1}function c(h){const d={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(d.boundary=4,d.storage=4):h.isVector2?(d.boundary=8,d.storage=8):h.isVector3||h.isColor?(d.boundary=16,d.storage=12):h.isVector4?(d.boundary=16,d.storage=16):h.isMatrix3?(d.boundary=48,d.storage=48):h.isMatrix4?(d.boundary=64,d.storage=64):h.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",h),d}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=s.indexOf(d.__bindingPointIndex);s.splice(p,1),e.deleteBuffer(i[d.id]),delete i[d.id],delete a[d.id]}return{bind:function(h,d){const p=d.program;r.uniformBlockBinding(h,p)},update:function(h,d){let p=i[h.id];p===void 0&&((function(m){const x=m.uniforms;let g=0;const f=16;for(let y=0,_=x.length;y<_;y++){const F=Array.isArray(x[y])?x[y]:[x[y]];for(let C=0,M=F.length;C<M;C++){const k=F[C],P=Array.isArray(k.value)?k.value:[k.value];for(let S=0,B=P.length;S<B;S++){const R=c(P[S]),L=g%f,O=L%R.boundary,Y=L+O;g+=O,Y!==0&&f-Y<R.storage&&(g+=f-Y),k.__data=new Float32Array(R.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=g,g+=R.storage}}}const E=g%f;E>0&&(g+=f-E),m.__size=g,m.__cache={}})(h),p=(function(m){const x=(function(){for(let y=0;y<o;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=x;const g=e.createBuffer(),f=m.__size,E=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,g),e.bufferData(e.UNIFORM_BUFFER,f,E),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,g),g})(h),i[h.id]=p,h.addEventListener("dispose",l));const v=d.program;r.updateUBOMapping(h,v);const b=t.render.frame;a[h.id]!==b&&((function(m){const x=i[m.id],g=m.uniforms,f=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let E=0,y=g.length;E<y;E++){const _=Array.isArray(g[E])?g[E]:[g[E]];for(let F=0,C=_.length;F<C;F++){const M=_[F];if(u(M,E,F,f)===!0){const k=M.__offset,P=Array.isArray(M.value)?M.value:[M.value];let S=0;for(let B=0;B<P.length;B++){const R=P[B],L=c(R);typeof R=="number"||typeof R=="boolean"?(M.__data[0]=R,e.bufferSubData(e.UNIFORM_BUFFER,k+S,M.__data)):R.isMatrix3?(M.__data[0]=R.elements[0],M.__data[1]=R.elements[1],M.__data[2]=R.elements[2],M.__data[3]=0,M.__data[4]=R.elements[3],M.__data[5]=R.elements[4],M.__data[6]=R.elements[5],M.__data[7]=0,M.__data[8]=R.elements[6],M.__data[9]=R.elements[7],M.__data[10]=R.elements[8],M.__data[11]=0):(R.toArray(M.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,k,M.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)})(h),a[h.id]=b)},dispose:function(){for(const h in i)e.deleteBuffer(i[h]);s=[],i={},a={}}}}var dv=class{constructor(e={}){const{canvas:t=lg(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:l=!1,reverseDepthBuffer:h=!1}=e;let d;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const p=new Uint32Array(4),v=new Int32Array(4);let b=null,m=null;const x=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mt,this.toneMapping=0,this.toneMappingExposure=1;const f=this;let E=!1,y=0,_=0,F=null,C=-1,M=null;const k=new st,P=new st;let S=null;const B=new xe(0);let R=0,L=t.width,O=t.height,Y=1,q=null,ie=null;const j=new st(0,0,L,O),ee=new st(0,0,L,O);let se=!1;const le=new ho;let Ee=!1,oe=!1;const N=new Me,D=new Me,H=new A,V=new st,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let z=!1;function w(){return F===null?Y:1}let I,K,ne,Q,te,ce,fe,_e,be,Te,Pe,We,rt,Ce,ot,$e,Ct,Fe,vt,dt,Sa,$n,Pr,yi,J=n;function Fi(T,Z){return t.getContext(T,Z)}try{const T={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Nu}`),t.addEventListener("webglcontextlost",wf,!1),t.addEventListener("webglcontextrestored",Sf,!1),t.addEventListener("webglcontextcreationerror",Tf,!1),J===null){const Z="webgl2";if(J=Fi(Z,T),J===null)throw Fi(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}function Ls(){I=new Ig(J),I.init(),$n=new iv(J,I),K=new Bg(J,I,e,$n),ne=new nv(J,I),K.reverseDepthBuffer&&h&&ne.buffers.depth.setReversed(!0),Q=new Og(J),te=new W1,ce=new rv(J,I,ne,te,K,$n,Q),fe=new Lg(f),_e=new Ng(f),be=new wg(J),Pr=new Dg(J,be),Te=new kg(J,be,Q,Pr),Pe=new Hg(J,Te,be,Q),vt=new zg(J,K,ce),$e=new Pg(te),We=new V1(f,fe,_e,I,K,Pr,$e),rt=new cv(f,te),Ce=new q1,ot=new Z1(I),Fe=new Tg(f,fe,_e,ne,Pe,d,o),Ct=new ev(f,Pe,K),yi=new hv(J,Q,K,ne),dt=new Rg(J,I,Q),Sa=new Ug(J,I,Q),Q.programs=We.programs,f.capabilities=K,f.extensions=I,f.properties=te,f.renderLists=Ce,f.shadowMap=Ct,f.state=ne,f.info=Q}Ls();const qt=new uv(f,J);function wf(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Sf(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const T=Q.autoReset,Z=Ct.enabled,re=Ct.autoUpdate,ue=Ct.needsUpdate,$=Ct.type;Ls(),Q.autoReset=T,Ct.enabled=Z,Ct.autoUpdate=re,Ct.needsUpdate=ue,Ct.type=$}function Tf(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Df(T){const Z=T.target;Z.removeEventListener("dispose",Df),(function(re){(function(ue){const $=te.get(ue).programs;$!==void 0&&($.forEach((function(de){We.releaseProgram(de)})),ue.isShaderMaterial&&We.releaseShaderCache(ue))})(re),te.remove(re)})(Z)}function Rf(T,Z,re){T.transparent===!0&&T.side===2&&T.forceSinglePass===!1?(T.side=1,T.needsUpdate=!0,Su(T,Z,re),T.side=0,T.needsUpdate=!0,Su(T,Z,re),T.side=2):Su(T,Z,re)}this.xr=qt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){const T=I.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=I.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(T){T!==void 0&&(Y=T,this.setSize(L,O,!1))},this.getSize=function(T){return T.set(L,O)},this.setSize=function(T,Z,re=!0){qt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(L=T,O=Z,t.width=Math.floor(T*Y),t.height=Math.floor(Z*Y),re===!0&&(t.style.width=T+"px",t.style.height=Z+"px"),this.setViewport(0,0,T,Z))},this.getDrawingBufferSize=function(T){return T.set(L*Y,O*Y).floor()},this.setDrawingBufferSize=function(T,Z,re){L=T,O=Z,Y=re,t.width=Math.floor(T*re),t.height=Math.floor(Z*re),this.setViewport(0,0,T,Z)},this.getCurrentViewport=function(T){return T.copy(k)},this.getViewport=function(T){return T.copy(j)},this.setViewport=function(T,Z,re,ue){T.isVector4?j.set(T.x,T.y,T.z,T.w):j.set(T,Z,re,ue),ne.viewport(k.copy(j).multiplyScalar(Y).round())},this.getScissor=function(T){return T.copy(ee)},this.setScissor=function(T,Z,re,ue){T.isVector4?ee.set(T.x,T.y,T.z,T.w):ee.set(T,Z,re,ue),ne.scissor(P.copy(ee).multiplyScalar(Y).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(T){ne.setScissorTest(se=T)},this.setOpaqueSort=function(T){q=T},this.setTransparentSort=function(T){ie=T},this.getClearColor=function(T){return T.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(T=!0,Z=!0,re=!0){let ue=0;if(T){let $=!1;if(F!==null){const de=F.texture.format;$=de===Yu||de===Ku||de===qu}if($){const de=F.texture.type,ye=de===Nr||de===ii||de===La||de===Pi||de===Vu||de===Wu,we=Fe.getClearColor(),De=Fe.getClearAlpha(),Ue=we.r,ze=we.g,Re=we.b;ye?(p[0]=Ue,p[1]=ze,p[2]=Re,p[3]=De,J.clearBufferuiv(J.COLOR,0,p)):(v[0]=Ue,v[1]=ze,v[2]=Re,v[3]=De,J.clearBufferiv(J.COLOR,0,v))}else ue|=J.COLOR_BUFFER_BIT}Z&&(ue|=J.DEPTH_BUFFER_BIT),re&&(ue|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",wf,!1),t.removeEventListener("webglcontextrestored",Sf,!1),t.removeEventListener("webglcontextcreationerror",Tf,!1),Ce.dispose(),ot.dispose(),te.dispose(),fe.dispose(),_e.dispose(),Pe.dispose(),Pr.dispose(),yi.dispose(),We.dispose(),qt.dispose(),qt.removeEventListener("sessionstart",Bf),qt.removeEventListener("sessionend",Pf),Ai.stop()},this.renderBufferDirect=function(T,Z,re,ue,$,de){Z===null&&(Z=U);const ye=$.isMesh&&$.matrixWorld.determinant()<0,we=(function(Ye,dn,Yt,He,Le){dn.isScene!==!0&&(dn=U),ce.resetTextureUnits();const er=dn.fog,Bh=He.isMeshStandardMaterial?dn.environment:null,Ns=F===null?f.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:nn,Ta=(He.isMeshStandardMaterial?_e:fe).get(He.envMap||Bh),Ph=He.vertexColors===!0&&!!Yt.attributes.color&&Yt.attributes.color.itemSize===4,Lh=!!Yt.attributes.tangent&&(!!He.normalMap||He.anisotropy>0),Nh=!!Yt.morphAttributes.position,ti=!!Yt.morphAttributes.normal,kE=!!Yt.morphAttributes.color;let Of=0;He.toneMapped&&(F!==null&&F.isXRRenderTarget!==!0||(Of=f.toneMapping));const zf=Yt.morphAttributes.position||Yt.morphAttributes.normal||Yt.morphAttributes.color,UE=zf!==void 0?zf.length:0,qe=te.get(He),OE=m.state.lights;if(Ee===!0&&(oe===!0||Ye!==M)){const On=Ye===M&&He.id===C;$e.setState(He,Ye,On)}let tr=!1;He.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==OE.state.version||qe.outputColorSpace!==Ns||Le.isBatchedMesh&&qe.batching===!1?tr=!0:Le.isBatchedMesh||qe.batching!==!0?Le.isBatchedMesh&&qe.batchingColor===!0&&Le.colorTexture===null||Le.isBatchedMesh&&qe.batchingColor===!1&&Le.colorTexture!==null||Le.isInstancedMesh&&qe.instancing===!1?tr=!0:Le.isInstancedMesh||qe.instancing!==!0?Le.isSkinnedMesh&&qe.skinning===!1?tr=!0:Le.isSkinnedMesh||qe.skinning!==!0?Le.isInstancedMesh&&qe.instancingColor===!0&&Le.instanceColor===null||Le.isInstancedMesh&&qe.instancingColor===!1&&Le.instanceColor!==null||Le.isInstancedMesh&&qe.instancingMorph===!0&&Le.morphTexture===null||Le.isInstancedMesh&&qe.instancingMorph===!1&&Le.morphTexture!==null||qe.envMap!==Ta||He.fog===!0&&qe.fog!==er?tr=!0:qe.numClippingPlanes===void 0||qe.numClippingPlanes===$e.numPlanes&&qe.numIntersection===$e.numIntersection?(qe.vertexAlphas!==Ph||qe.vertexTangents!==Lh||qe.morphTargets!==Nh||qe.morphNormals!==ti||qe.morphColors!==kE||qe.toneMapping!==Of||qe.morphTargetsCount!==UE)&&(tr=!0):tr=!0:tr=!0:tr=!0:tr=!0:(tr=!0,qe.__version=He.version);let Mi=qe.currentProgram;tr===!0&&(Mi=Su(He,dn,Le));let Hf=!1,Is=!1,Ih=!1;const Bt=Mi.getUniforms(),ni=qe.uniforms;if(ne.useProgram(Mi.program)&&(Hf=!0,Is=!0,Ih=!0),He.id!==C&&(C=He.id,Is=!0),Hf||M!==Ye){ne.buffers.depth.getReversed()?(N.copy(Ye.projectionMatrix),(function(Ci){const Et=Ci.elements;Et[2]=.5*Et[2]+.5*Et[3],Et[6]=.5*Et[6]+.5*Et[7],Et[10]=.5*Et[10]+.5*Et[11],Et[14]=.5*Et[14]+.5*Et[15]})(N),(function(Ci){const Et=Ci.elements;Et[11]===-1?(Et[10]=-Et[10]-1,Et[14]=-Et[14]):(Et[10]=-Et[10],Et[14]=1-Et[14])})(N),Bt.setValue(J,"projectionMatrix",N)):Bt.setValue(J,"projectionMatrix",Ye.projectionMatrix),Bt.setValue(J,"viewMatrix",Ye.matrixWorldInverse);const On=Bt.map.cameraPosition;On!==void 0&&On.setValue(J,H.setFromMatrixPosition(Ye.matrixWorld)),K.logarithmicDepthBuffer&&Bt.setValue(J,"logDepthBufFC",2/(Math.log(Ye.far+1)/Math.LN2)),(He.isMeshPhongMaterial||He.isMeshToonMaterial||He.isMeshLambertMaterial||He.isMeshBasicMaterial||He.isMeshStandardMaterial||He.isShaderMaterial)&&Bt.setValue(J,"isOrthographic",Ye.isOrthographicCamera===!0),M!==Ye&&(M=Ye,Is=!0,Ih=!0)}if(Le.isSkinnedMesh){Bt.setOptional(J,Le,"bindMatrix"),Bt.setOptional(J,Le,"bindMatrixInverse");const On=Le.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),Bt.setValue(J,"boneTexture",On.boneTexture,ce))}Le.isBatchedMesh&&(Bt.setOptional(J,Le,"batchingTexture"),Bt.setValue(J,"batchingTexture",Le._matricesTexture,ce),Bt.setOptional(J,Le,"batchingIdTexture"),Bt.setValue(J,"batchingIdTexture",Le._indirectTexture,ce),Bt.setOptional(J,Le,"batchingColorTexture"),Le._colorsTexture!==null&&Bt.setValue(J,"batchingColorTexture",Le._colorsTexture,ce));const kh=Yt.morphAttributes;kh.position===void 0&&kh.normal===void 0&&kh.color===void 0||vt.update(Le,Yt,Mi),(Is||qe.receiveShadow!==Le.receiveShadow)&&(qe.receiveShadow=Le.receiveShadow,Bt.setValue(J,"receiveShadow",Le.receiveShadow)),He.isMeshGouraudMaterial&&He.envMap!==null&&(ni.envMap.value=Ta,ni.flipEnvMap.value=Ta.isCubeTexture&&Ta.isRenderTargetTexture===!1?-1:1),He.isMeshStandardMaterial&&He.envMap===null&&dn.environment!==null&&(ni.envMapIntensity.value=dn.environmentIntensity),Is&&(Bt.setValue(J,"toneMappingExposure",f.toneMappingExposure),qe.needsLights&&(nr=Ih,(pr=ni).ambientLightColor.needsUpdate=nr,pr.lightProbe.needsUpdate=nr,pr.directionalLights.needsUpdate=nr,pr.directionalLightShadows.needsUpdate=nr,pr.pointLights.needsUpdate=nr,pr.pointLightShadows.needsUpdate=nr,pr.spotLights.needsUpdate=nr,pr.spotLightShadows.needsUpdate=nr,pr.rectAreaLights.needsUpdate=nr,pr.hemisphereLights.needsUpdate=nr),er&&He.fog===!0&&rt.refreshFogUniforms(ni,er),rt.refreshMaterialUniforms(ni,He,Y,O,m.state.transmissionRenderTarget[Ye.id]),go.upload(J,kf(qe),ni,ce));var pr,nr;if(He.isShaderMaterial&&He.uniformsNeedUpdate===!0&&(go.upload(J,kf(qe),ni,ce),He.uniformsNeedUpdate=!1),He.isSpriteMaterial&&Bt.setValue(J,"center",Le.center),Bt.setValue(J,"modelViewMatrix",Le.modelViewMatrix),Bt.setValue(J,"normalMatrix",Le.normalMatrix),Bt.setValue(J,"modelMatrix",Le.matrixWorld),He.isShaderMaterial||He.isRawShaderMaterial){const On=He.uniformsGroups;for(let Ci=0,Et=On.length;Ci<Et;Ci++){const Gf=On[Ci];yi.update(Gf,Mi),yi.bind(Gf,Mi)}}return Mi})(T,Z,re,ue,$);ne.setMaterial(ue,ye);let De=re.index,Ue=1;if(ue.wireframe===!0){if(De=Te.getWireframeAttribute(re),De===void 0)return;Ue=2}const ze=re.drawRange,Re=re.attributes.position;let je=ze.start*Ue,wt=(ze.start+ze.count)*Ue;de!==null&&(je=Math.max(je,de.start*Ue),wt=Math.min(wt,(de.start+de.count)*Ue)),De!==null?(je=Math.max(je,0),wt=Math.min(wt,De.count)):Re!=null&&(je=Math.max(je,0),wt=Math.min(wt,Re.count));const ft=wt-je;if(ft<0||ft===1/0)return;let Gt;Pr.setup($,ue,we,re,De);let bt=dt;if(De!==null&&(Gt=be.get(De),bt=Sa,bt.setIndex(Gt)),$.isMesh)ue.wireframe===!0?(ne.setLineWidth(ue.wireframeLinewidth*w()),bt.setMode(J.LINES)):bt.setMode(J.TRIANGLES);else if($.isLine){let Ye=ue.linewidth;Ye===void 0&&(Ye=1),ne.setLineWidth(Ye*w()),$.isLineSegments?bt.setMode(J.LINES):$.isLineLoop?bt.setMode(J.LINE_LOOP):bt.setMode(J.LINE_STRIP)}else $.isPoints?bt.setMode(J.POINTS):$.isSprite&&bt.setMode(J.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)bt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(I.get("WEBGL_multi_draw"))bt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Ye=$._multiDrawStarts,dn=$._multiDrawCounts,Yt=$._multiDrawCount,He=De?be.get(De).bytesPerElement:1,Le=te.get(ue).currentProgram.getUniforms();for(let er=0;er<Yt;er++)Le.setValue(J,"_gl_DrawID",er),bt.render(Ye[er]/He,dn[er])}else if($.isInstancedMesh)bt.renderInstances(je,ft,$.count);else if(re.isInstancedBufferGeometry){const Ye=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,dn=Math.min(re.instanceCount,Ye);bt.renderInstances(je,ft,dn)}else bt.render(je,ft)},this.compile=function(T,Z,re=null){re===null&&(re=T),m=ot.get(re),m.init(Z),g.push(m),re.traverseVisible((function($){$.isLight&&$.layers.test(Z.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))})),T!==re&&T.traverseVisible((function($){$.isLight&&$.layers.test(Z.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))})),m.setupLights();const ue=new Set;return T.traverse((function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const de=$.material;if(de)if(Array.isArray(de))for(let ye=0;ye<de.length;ye++){const we=de[ye];Rf(we,re,$),ue.add(we)}else Rf(de,re,$),ue.add(de)})),g.pop(),m=null,ue},this.compileAsync=function(T,Z,re=null){const ue=this.compile(T,Z,re);return new Promise(($=>{function de(){ue.forEach((function(ye){te.get(ye).currentProgram.isReady()&&ue.delete(ye)})),ue.size!==0?setTimeout(de,10):$(T)}I.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)}))};let Dh=null;function Bf(){Ai.stop()}function Pf(){Ai.start()}const Ai=new zd;function Rh(T,Z,re,ue){if(T.visible===!1)return;if(T.layers.test(Z.layers)){if(T.isGroup)re=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(Z);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||le.intersectsSprite(T)){ue&&V.setFromMatrixPosition(T.matrixWorld).applyMatrix4(D);const de=Pe.update(T),ye=T.material;ye.visible&&b.push(T,de,ye,re,V.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||le.intersectsObject(T))){const de=Pe.update(T),ye=T.material;if(ue&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),V.copy(T.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),V.copy(de.boundingSphere.center)),V.applyMatrix4(T.matrixWorld).applyMatrix4(D)),Array.isArray(ye)){const we=de.groups;for(let De=0,Ue=we.length;De<Ue;De++){const ze=we[De],Re=ye[ze.materialIndex];Re&&Re.visible&&b.push(T,de,Re,re,V.z,ze)}}else ye.visible&&b.push(T,de,ye,re,V.z,null)}}const $=T.children;for(let de=0,ye=$.length;de<ye;de++)Rh($[de],Z,re,ue)}function Lf(T,Z,re,ue){const $=T.opaque,de=T.transmissive,ye=T.transparent;m.setupLightsView(re),Ee===!0&&$e.setGlobalState(f.clippingPlanes,re),ue&&ne.viewport(k.copy(ue)),$.length>0&&wu($,Z,re),de.length>0&&wu(de,Z,re),ye.length>0&&wu(ye,Z,re),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Nf(T,Z,re,ue){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ue.id]===void 0&&(m.state.transmissionRenderTarget[ue.id]=new ai(1,1,{generateMipmaps:!0,type:I.has("EXT_color_buffer_half_float")||I.has("EXT_color_buffer_float")?Bi:Nr,minFilter:ir,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));const $=m.state.transmissionRenderTarget[ue.id],de=ue.viewport||k;$.setSize(de.z,de.w);const ye=f.getRenderTarget();f.setRenderTarget($),f.getClearColor(B),R=f.getClearAlpha(),R<1&&f.setClearColor(16777215,.5),f.clear(),z&&Fe.render(re);const we=f.toneMapping;f.toneMapping=0;const De=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),m.setupLightsView(ue),Ee===!0&&$e.setGlobalState(f.clippingPlanes,ue),wu(T,re,ue),ce.updateMultisampleRenderTarget($),ce.updateRenderTargetMipmap($),I.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let ze=0,Re=Z.length;ze<Re;ze++){const je=Z[ze],wt=je.object,ft=je.geometry,Gt=je.material,bt=je.group;if(Gt.side===2&&wt.layers.test(ue.layers)){const Ye=Gt.side;Gt.side=1,Gt.needsUpdate=!0,If(wt,re,ue,ft,Gt,bt),Gt.side=Ye,Gt.needsUpdate=!0,Ue=!0}}Ue===!0&&(ce.updateMultisampleRenderTarget($),ce.updateRenderTargetMipmap($))}f.setRenderTarget(ye),f.setClearColor(B,R),De!==void 0&&(ue.viewport=De),f.toneMapping=we}function wu(T,Z,re){const ue=Z.isScene===!0?Z.overrideMaterial:null;for(let $=0,de=T.length;$<de;$++){const ye=T[$],we=ye.object,De=ye.geometry,Ue=ue===null?ye.material:ue,ze=ye.group;we.layers.test(re.layers)&&If(we,Z,re,De,Ue,ze)}}function If(T,Z,re,ue,$,de){T.onBeforeRender(f,Z,re,ue,$,de),T.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(f,Z,re,ue,T,de),$.transparent===!0&&$.side===2&&$.forceSinglePass===!1?($.side=1,$.needsUpdate=!0,f.renderBufferDirect(re,Z,ue,$,T,de),$.side=0,$.needsUpdate=!0,f.renderBufferDirect(re,Z,ue,$,T,de),$.side=2):f.renderBufferDirect(re,Z,ue,$,T,de),T.onAfterRender(f,Z,re,ue,$,de)}function Su(T,Z,re){Z.isScene!==!0&&(Z=U);const ue=te.get(T),$=m.state.lights,de=m.state.shadowsArray,ye=$.state.version,we=We.getParameters(T,$.state,de,Z,re),De=We.getProgramCacheKey(we);let Ue=ue.programs;ue.environment=T.isMeshStandardMaterial?Z.environment:null,ue.fog=Z.fog,ue.envMap=(T.isMeshStandardMaterial?_e:fe).get(T.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&T.envMap===null?Z.environmentRotation:T.envMapRotation,Ue===void 0&&(T.addEventListener("dispose",Df),Ue=new Map,ue.programs=Ue);let ze=Ue.get(De);if(ze!==void 0){if(ue.currentProgram===ze&&ue.lightsStateVersion===ye)return Uf(T,we),ze}else we.uniforms=We.getUniforms(T),T.onBeforeCompile(we,f),ze=We.acquireProgram(we,De),Ue.set(De,ze),ue.uniforms=we.uniforms;const Re=ue.uniforms;return(T.isShaderMaterial||T.isRawShaderMaterial)&&T.clipping!==!0||(Re.clippingPlanes=$e.uniform),Uf(T,we),ue.needsLights=(function(je){return je.isMeshLambertMaterial||je.isMeshToonMaterial||je.isMeshPhongMaterial||je.isMeshStandardMaterial||je.isShadowMaterial||je.isShaderMaterial&&je.lights===!0})(T),ue.lightsStateVersion=ye,ue.needsLights&&(Re.ambientLightColor.value=$.state.ambient,Re.lightProbe.value=$.state.probe,Re.directionalLights.value=$.state.directional,Re.directionalLightShadows.value=$.state.directionalShadow,Re.spotLights.value=$.state.spot,Re.spotLightShadows.value=$.state.spotShadow,Re.rectAreaLights.value=$.state.rectArea,Re.ltc_1.value=$.state.rectAreaLTC1,Re.ltc_2.value=$.state.rectAreaLTC2,Re.pointLights.value=$.state.point,Re.pointLightShadows.value=$.state.pointShadow,Re.hemisphereLights.value=$.state.hemi,Re.directionalShadowMap.value=$.state.directionalShadowMap,Re.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Re.spotShadowMap.value=$.state.spotShadowMap,Re.spotLightMatrix.value=$.state.spotLightMatrix,Re.spotLightMap.value=$.state.spotLightMap,Re.pointShadowMap.value=$.state.pointShadowMap,Re.pointShadowMatrix.value=$.state.pointShadowMatrix),ue.currentProgram=ze,ue.uniformsList=null,ze}function kf(T){if(T.uniformsList===null){const Z=T.currentProgram.getUniforms();T.uniformsList=go.seqWithValue(Z.seq,T.uniforms)}return T.uniformsList}function Uf(T,Z){const re=te.get(T);re.outputColorSpace=Z.outputColorSpace,re.batching=Z.batching,re.batchingColor=Z.batchingColor,re.instancing=Z.instancing,re.instancingColor=Z.instancingColor,re.instancingMorph=Z.instancingMorph,re.skinning=Z.skinning,re.morphTargets=Z.morphTargets,re.morphNormals=Z.morphNormals,re.morphColors=Z.morphColors,re.morphTargetsCount=Z.morphTargetsCount,re.numClippingPlanes=Z.numClippingPlanes,re.numIntersection=Z.numClipIntersection,re.vertexAlphas=Z.vertexAlphas,re.vertexTangents=Z.vertexTangents,re.toneMapping=Z.toneMapping}Ai.setAnimationLoop((function(T){Dh&&Dh(T)})),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(T){Dh=T,qt.setAnimationLoop(T),T===null?Ai.stop():Ai.start()},qt.addEventListener("sessionstart",Bf),qt.addEventListener("sessionend",Pf),this.render=function(T,Z){if(Z!==void 0&&Z.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),qt.enabled===!0&&qt.isPresenting===!0&&(qt.cameraAutoUpdate===!0&&qt.updateCamera(Z),Z=qt.getCamera()),T.isScene===!0&&T.onBeforeRender(f,T,Z,F),m=ot.get(T,g.length),m.init(Z),g.push(m),D.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),le.setFromProjectionMatrix(D),oe=this.localClippingEnabled,Ee=$e.init(this.clippingPlanes,oe),b=Ce.get(T,x.length),b.init(),x.push(b),qt.enabled===!0&&qt.isPresenting===!0){const de=f.xr.getDepthSensingMesh();de!==null&&Rh(de,Z,-1/0,f.sortObjects)}Rh(T,Z,0,f.sortObjects),b.finish(),f.sortObjects===!0&&b.sort(q,ie),z=qt.enabled===!1||qt.isPresenting===!1||qt.hasDepthSensing()===!1,z&&Fe.addToRenderList(b,T),this.info.render.frame++,Ee===!0&&$e.beginShadows();const re=m.state.shadowsArray;Ct.render(re,T,Z),Ee===!0&&$e.endShadows(),this.info.autoReset===!0&&this.info.reset();const ue=b.opaque,$=b.transmissive;if(m.setupLights(),Z.isArrayCamera){const de=Z.cameras;if($.length>0)for(let ye=0,we=de.length;ye<we;ye++)Nf(ue,$,T,de[ye]);z&&Fe.render(T);for(let ye=0,we=de.length;ye<we;ye++){const De=de[ye];Lf(b,T,De,De.viewport)}}else $.length>0&&Nf(ue,$,T,Z),z&&Fe.render(T),Lf(b,T,Z);F!==null&&(ce.updateMultisampleRenderTarget(F),ce.updateRenderTargetMipmap(F)),T.isScene===!0&&T.onAfterRender(f,T,Z),Pr.resetDefaultState(),C=-1,M=null,g.pop(),g.length>0?(m=g[g.length-1],Ee===!0&&$e.setGlobalState(f.clippingPlanes,m.state.camera)):m=null,x.pop(),b=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return _},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(T,Z,re){te.get(T.texture).__webglTexture=Z,te.get(T.depthTexture).__webglTexture=re;const ue=te.get(T);ue.__hasExternalTextures=!0,ue.__autoAllocateDepthBuffer=re===void 0,ue.__autoAllocateDepthBuffer||I.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,Z){const re=te.get(T);re.__webglFramebuffer=Z,re.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(T,Z=0,re=0){F=T,y=Z,_=re;let ue=!0,$=null,de=!1,ye=!1;if(T){const we=te.get(T);if(we.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(J.FRAMEBUFFER,null),ue=!1;else if(we.__webglFramebuffer===void 0)ce.setupRenderTarget(T);else if(we.__hasExternalTextures)ce.rebindTextures(T,te.get(T.texture).__webglTexture,te.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const ze=T.depthTexture;if(we.__boundDepthTexture!==ze){if(ze!==null&&te.has(ze)&&(T.width!==ze.image.width||T.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(T)}}const De=T.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(ye=!0);const Ue=te.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?($=Array.isArray(Ue[Z])?Ue[Z][re]:Ue[Z],de=!0):$=T.samples>0&&ce.useMultisampledRTT(T)===!1?te.get(T).__webglMultisampledFramebuffer:Array.isArray(Ue)?Ue[re]:Ue,k.copy(T.viewport),P.copy(T.scissor),S=T.scissorTest}else k.copy(j).multiplyScalar(Y).floor(),P.copy(ee).multiplyScalar(Y).floor(),S=se;if(ne.bindFramebuffer(J.FRAMEBUFFER,$)&&ue&&ne.drawBuffers(T,$),ne.viewport(k),ne.scissor(P),ne.setScissorTest(S),de){const we=te.get(T.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+Z,we.__webglTexture,re)}else if(ye){const we=te.get(T.texture),De=Z||0;J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,we.__webglTexture,re||0,De)}C=-1},this.readRenderTargetPixels=function(T,Z,re,ue,$,de,ye){if(!T||!T.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=te.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye]),we){ne.bindFramebuffer(J.FRAMEBUFFER,we);try{const De=T.texture,Ue=De.format,ze=De.type;if(!K.textureFormatReadable(Ue))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(ze))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");Z>=0&&Z<=T.width-ue&&re>=0&&re<=T.height-$&&J.readPixels(Z,re,ue,$,$n.convert(Ue),$n.convert(ze),de)}finally{const De=F!==null?te.get(F).__webglFramebuffer:null;ne.bindFramebuffer(J.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(T,Z,re,ue,$,de,ye){if(!T||!T.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=te.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye]),we){const De=T.texture,Ue=De.format,ze=De.type;if(!K.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=T.width-ue&&re>=0&&re<=T.height-$){ne.bindFramebuffer(J.FRAMEBUFFER,we);const Re=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Re),J.bufferData(J.PIXEL_PACK_BUFFER,de.byteLength,J.STREAM_READ),J.readPixels(Z,re,ue,$,$n.convert(Ue),$n.convert(ze),0);const je=F!==null?te.get(F).__webglFramebuffer:null;ne.bindFramebuffer(J.FRAMEBUFFER,je);const wt=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await(function(ft,Gt,bt){return new Promise((function(Ye,dn){setTimeout((function Yt(){switch(ft.clientWaitSync(Gt,ft.SYNC_FLUSH_COMMANDS_BIT,0)){case ft.WAIT_FAILED:dn();break;case ft.TIMEOUT_EXPIRED:setTimeout(Yt,bt);break;default:Ye()}}),bt)}))})(J,wt,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Re),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,de),J.deleteBuffer(Re),J.deleteSync(wt),de}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,Z=null,re=0){T.isTexture!==!0&&(za("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,T=arguments[1]);const ue=Math.pow(2,-re),$=Math.floor(T.image.width*ue),de=Math.floor(T.image.height*ue),ye=Z!==null?Z.x:0,we=Z!==null?Z.y:0;ce.setTexture2D(T,0),J.copyTexSubImage2D(J.TEXTURE_2D,re,0,0,ye,we,$,de),ne.unbindTexture()},this.copyTextureToTexture=function(T,Z,re=null,ue=null,$=0){let de,ye,we,De,Ue,ze,Re,je,wt;T.isTexture!==!0&&(za("WebGLRenderer: copyTextureToTexture function signature has changed."),ue=arguments[0]||null,T=arguments[1],Z=arguments[2],$=arguments[3]||0,re=null);const ft=T.isCompressedTexture?T.mipmaps[$]:T.image;re!==null?(de=re.max.x-re.min.x,ye=re.max.y-re.min.y,we=re.isBox3?re.max.z-re.min.z:1,De=re.min.x,Ue=re.min.y,ze=re.isBox3?re.min.z:0):(de=ft.width,ye=ft.height,we=ft.depth||1,De=0,Ue=0,ze=0),ue!==null?(Re=ue.x,je=ue.y,wt=ue.z):(Re=0,je=0,wt=0);const Gt=$n.convert(Z.format),bt=$n.convert(Z.type);let Ye;Z.isData3DTexture?(ce.setTexture3D(Z,0),Ye=J.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(ce.setTexture2DArray(Z,0),Ye=J.TEXTURE_2D_ARRAY):(ce.setTexture2D(Z,0),Ye=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,Z.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,Z.unpackAlignment);const dn=J.getParameter(J.UNPACK_ROW_LENGTH),Yt=J.getParameter(J.UNPACK_IMAGE_HEIGHT),He=J.getParameter(J.UNPACK_SKIP_PIXELS),Le=J.getParameter(J.UNPACK_SKIP_ROWS),er=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,ft.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,ft.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,De),J.pixelStorei(J.UNPACK_SKIP_ROWS,Ue),J.pixelStorei(J.UNPACK_SKIP_IMAGES,ze);const Bh=T.isDataArrayTexture||T.isData3DTexture,Ns=Z.isDataArrayTexture||Z.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const Ta=te.get(T),Ph=te.get(Z),Lh=te.get(Ta.__renderTarget),Nh=te.get(Ph.__renderTarget);ne.bindFramebuffer(J.READ_FRAMEBUFFER,Lh.__webglFramebuffer),ne.bindFramebuffer(J.DRAW_FRAMEBUFFER,Nh.__webglFramebuffer);for(let ti=0;ti<we;ti++)Bh&&J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,te.get(T).__webglTexture,$,ze+ti),T.isDepthTexture?(Ns&&J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,te.get(Z).__webglTexture,$,wt+ti),J.blitFramebuffer(De,Ue,de,ye,Re,je,de,ye,J.DEPTH_BUFFER_BIT,J.NEAREST)):Ns?J.copyTexSubImage3D(Ye,$,Re,je,wt+ti,De,Ue,de,ye):J.copyTexSubImage2D(Ye,$,Re,je,wt+ti,De,Ue,de,ye);ne.bindFramebuffer(J.READ_FRAMEBUFFER,null),ne.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Ns?T.isDataTexture||T.isData3DTexture?J.texSubImage3D(Ye,$,Re,je,wt,de,ye,we,Gt,bt,ft.data):Z.isCompressedArrayTexture?J.compressedTexSubImage3D(Ye,$,Re,je,wt,de,ye,we,Gt,ft.data):J.texSubImage3D(Ye,$,Re,je,wt,de,ye,we,Gt,bt,ft):T.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,$,Re,je,de,ye,Gt,bt,ft.data):T.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,$,Re,je,ft.width,ft.height,Gt,ft.data):J.texSubImage2D(J.TEXTURE_2D,$,Re,je,de,ye,Gt,bt,ft);J.pixelStorei(J.UNPACK_ROW_LENGTH,dn),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Yt),J.pixelStorei(J.UNPACK_SKIP_PIXELS,He),J.pixelStorei(J.UNPACK_SKIP_ROWS,Le),J.pixelStorei(J.UNPACK_SKIP_IMAGES,er),$===0&&Z.generateMipmaps&&J.generateMipmap(Ye),ne.unbindTexture()},this.copyTextureToTexture3D=function(T,Z,re=null,ue=null,$=0){return T.isTexture!==!0&&(za("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,ue=arguments[1]||null,T=arguments[2],Z=arguments[3],$=arguments[4]||0),za('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,Z,re,ue,$)},this.initRenderTarget=function(T){te.get(T).__webglFramebuffer===void 0&&ce.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ce.setTextureCube(T,0):T.isData3DTexture?ce.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ce.setTexture2DArray(T,0):ce.setTexture2D(T,0),ne.unbindTexture()},this.resetState=function(){y=0,_=0,F=null,ne.reset(),Pr.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}},ic=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new br,this.environmentIntensity=1,this.environmentRotation=new br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},g0=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qs,this.updateRanges=[],this.version=0,this.uuid=Mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},on=new A,ac=class Zf{constructor(t,n,r,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=r,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,r=this.data.count;n<r;n++)on.fromBufferAttribute(this,n),on.applyMatrix4(t),this.setXYZ(n,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let n=0,r=this.count;n<r;n++)on.fromBufferAttribute(this,n),on.applyNormalMatrix(t),this.setXYZ(n,on.x,on.y,on.z);return this}transformDirection(t){for(let n=0,r=this.count;n<r;n++)on.fromBufferAttribute(this,n),on.transformDirection(t),this.setXYZ(n,on.x,on.y,on.z);return this}getComponent(t,n){let r=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(r=Hn(r,this.array)),r}setComponent(t,n,r){return this.normalized&&(r=at(r,this.array)),this.data.array[t*this.data.stride+this.offset+n]=r,this}setX(t,n){return this.normalized&&(n=at(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=at(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=at(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=at(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=Hn(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=Hn(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=Hn(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=Hn(n,this.array)),n}setXY(t,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(n=at(n,this.array),r=at(r,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=r,this}setXYZ(t,n,r,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=at(n,this.array),r=at(r,this.array),i=at(i,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=r,this.data.array[t+2]=i,this}setXYZW(t,n,r,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(n=at(n,this.array),r=at(r,this.array),i=at(i,this.array),a=at(a,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=r,this.data.array[t+2]=i,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let r=0;r<this.count;r++){const i=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[i+a])}return new et(new this.array.constructor(n),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Zf(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let r=0;r<this.count;r++){const i=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},bo=class extends qn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},na,Ka=new A,ra=new A,ia=new A,aa=new he,Ya=new he,v0=new Me,xo=new A,Ja=new A,Eo=new A,b0=new he,sc=new he,x0=new he,oc=class extends Tt{constructor(e=new bo){if(super(),this.isSprite=!0,this.type="Sprite",na===void 0){na=new Je;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new g0(t,5);na.setIndex([0,1,2,0,2,3]),na.setAttribute("position",new ac(n,3,0,!1)),na.setAttribute("uv",new ac(n,2,3,!1))}this.geometry=na,this.material=e,this.center=new he(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ra.setFromMatrixScale(this.matrixWorld),v0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ia.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ra.multiplyScalar(-ia.z);const n=this.material.rotation;let r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));const a=this.center;_o(xo.set(-.5,-.5,0),ia,a,ra,r,i),_o(Ja.set(.5,-.5,0),ia,a,ra,r,i),_o(Eo.set(.5,.5,0),ia,a,ra,r,i),b0.set(0,0),sc.set(1,0),x0.set(1,1);let s=e.ray.intersectTriangle(xo,Ja,Eo,!1,Ka);if(s===null&&(_o(Ja.set(-.5,.5,0),ia,a,ra,r,i),sc.set(0,1),s=e.ray.intersectTriangle(xo,Eo,Ja,!1,Ka),s===null))return;const o=e.ray.origin.distanceTo(Ka);o<e.near||o>e.far||t.push({distance:o,point:Ka.clone(),uv:zr.getInterpolation(Ka,xo,Ja,Eo,b0,sc,x0,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function _o(e,t,n,r,i,a){aa.subVectors(e,n).addScalar(.5).multiply(r),i!==void 0?(Ya.x=a*aa.x-i*aa.y,Ya.y=i*aa.x+a*aa.y):Ya.copy(aa),e.copy(t),e.x+=Ya.x,e.y+=Ya.y,e.applyMatrix4(v0)}var HE=new A,GE=new A,E0=new A,_0=new st,y0=new st,pv=new A,F0=new Me,yo=new A,uc=new Vn,A0=new Me,lc=new Va,fv=class extends me{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qh,this.bindMatrix=new Me,this.bindMatrixInverse=new Me,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yo),this.boundingBox.expandByPoint(yo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,yo),this.boundingSphere.expandByPoint(yo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uc.copy(this.boundingSphere),uc.applyMatrix4(r),e.ray.intersectsSphere(uc)!==!1&&(A0.copy(r).invert(),lc.copy(e.ray).applyMatrix4(A0),this.boundingBox!==null&&lc.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,lc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new st,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);const i=1/e.manhattanLength();i!==1/0?e.multiplyScalar(i):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,r=this.geometry;_0.fromBufferAttribute(r.attributes.skinIndex,e),y0.fromBufferAttribute(r.attributes.skinWeight,e),E0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let i=0;i<4;i++){const a=y0.getComponent(i);if(a!==0){const s=_0.getComponent(i);F0.multiplyMatrices(n.bones[s].matrixWorld,n.boneInverses[s]),t.addScaledVector(pv.copy(E0).applyMatrix4(F0),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},M0=class extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},cc=class extends rn{constructor(e=null,t=1,n=1,r,i,a,s,o,u=1003,c=1003,l,h){super(null,a,s,o,u,c,r,i,l,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},C0=new Me,mv=new Me,gv=class Qf{constructor(t=[],n=[]){this.uuid=Mn(),this.bones=t.slice(0),this.boneInverses=n,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,n=this.boneInverses;if(this.boneMatrices=new Float32Array(16*t.length),n.length===0)this.calculateInverses();else if(t.length!==n.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let r=0,i=this.bones.length;r<i;r++)this.boneInverses.push(new Me)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,n=this.bones.length;t<n;t++){const r=new Me;this.bones[t]&&r.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(r)}}pose(){for(let t=0,n=this.bones.length;t<n;t++){const r=this.bones[t];r&&r.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,n=this.bones.length;t<n;t++){const r=this.bones[t];r&&(r.parent&&r.parent.isBone?(r.matrix.copy(r.parent.matrixWorld).invert(),r.matrix.multiply(r.matrixWorld)):r.matrix.copy(r.matrixWorld),r.matrix.decompose(r.position,r.quaternion,r.scale))}}update(){const t=this.bones,n=this.boneInverses,r=this.boneMatrices,i=this.boneTexture;for(let a=0,s=t.length;a<s;a++){const o=t[a]?t[a].matrixWorld:mv;C0.multiplyMatrices(o,n[a]),C0.toArray(r,16*a)}i!==null&&(i.needsUpdate=!0)}clone(){return new Qf(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(4*this.bones.length);t=4*Math.ceil(t/4),t=Math.max(t,4);const n=new Float32Array(t*t*4);n.set(this.boneMatrices);const r=new cc(n,t,t,An,zn);return r.needsUpdate=!0,this.boneMatrices=n,this.boneTexture=r,this}getBoneByName(t){for(let n=0,r=this.bones.length;n<r;n++){const i=this.bones[n];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,n){this.uuid=t.uuid;for(let r=0,i=t.bones.length;r<i;r++){const a=t.bones[r];let s=n[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new M0),this.bones.push(s),this.boneInverses.push(new Me().fromArray(t.boneInverses[r]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const n=this.bones,r=this.boneInverses;for(let i=0,a=n.length;i<a;i++){const s=n[i];t.bones.push(s.uuid);const o=r[i];t.boneInverses.push(o.toArray())}return t}},Fo=class extends et{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sa=new Me,w0=new Me,Ao=[],S0=new Cn,vv=new Me,Za=new me,Qa=new Vn,$a=class extends me{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fo(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,vv)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sa),S0.copy(e.boundingBox).applyMatrix4(sa),this.boundingBox.union(S0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sa),Qa.copy(e.boundingSphere).applyMatrix4(sa),this.boundingSphere.union(Qa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=r[i+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Za.geometry=this.geometry,Za.material=this.material,Za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qa.copy(this.boundingSphere),Qa.applyMatrix4(n),e.ray.intersectsSphere(Qa)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,sa),w0.multiplyMatrices(n,sa),Za.matrixWorld=w0,Za.raycast(e,Ao);for(let a=0,s=Ao.length;a<s;a++){const o=Ao[a];o.instanceId=i,o.object=this,t.push(o)}Ao.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Fo(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new cc(new Float32Array(r*this.count),r,this.count,ju,zn));const i=this.morphTexture.source.data.data;let a=0;for(let u=0;u<n.length;u++)a+=n[u];const s=this.geometry.morphTargetsRelative?1:1-a,o=r*e;i[o]=s,i.set(n,o+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},bv=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,r){const i=this.pool,a=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});const s=i[this.index];a.push(s),this.index++,s.start=e,s.count=t,s.z=n,s.index=r}reset(){this.list.length=0,this.index=0}},VE=new Me,WE=new xe(1,1,1),jE=new ho,qE=new Cn,XE=new Vn,KE=new A,YE=new A,JE=new A,ZE=new bv,QE=new me,T0=class extends qn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mo=new A,Co=new A,D0=new Me,es=new Va,wo=new Vn,hc=new A,R0=new A,dc=class extends Tt{constructor(e=new Je,t=new T0){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,i=t.count;r<i;r++)Mo.fromBufferAttribute(t,r-1),Co.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Mo.distanceTo(Co);e.setAttribute("lineDistance",new Ae(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(r),wo.radius+=i,e.ray.intersectsSphere(wo)===!1)return;D0.copy(r).invert(),es.copy(e.ray).applyMatrix4(D0);const s=i/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,u=this.isLineSegments?2:1,c=n.index,l=n.attributes.position;if(c!==null){const h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=h,v=d-1;p<v;p+=u){const b=c.getX(p),m=c.getX(p+1),x=So(this,e,es,o,b,m);x&&t.push(x)}if(this.isLineLoop){const p=c.getX(d-1),v=c.getX(h),b=So(this,e,es,o,p,v);b&&t.push(b)}}else{const h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=h,v=d-1;p<v;p+=u){const b=So(this,e,es,o,p,p+1);b&&t.push(b)}if(this.isLineLoop){const p=So(this,e,es,o,d-1,h);p&&t.push(p)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,i=n.length;r<i;r++){const a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function So(e,t,n,r,i,a){const s=e.geometry.attributes.position;if(Mo.fromBufferAttribute(s,i),Co.fromBufferAttribute(s,a),n.distanceSqToSegment(Mo,Co,hc,R0)>r)return;hc.applyMatrix4(e.matrixWorld);const o=t.ray.origin.distanceTo(hc);return o<t.near||o>t.far?void 0:{distance:o,point:R0.clone().applyMatrix4(e.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:e}}var B0=new A,P0=new A,xv=class extends dc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,i=t.count;r<i;r+=2)B0.fromBufferAttribute(t,r),P0.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+B0.distanceTo(P0);e.setAttribute("lineDistance",new Ae(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ev=class extends dc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},pc=class extends qn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},L0=new Me,fc=new Va,To=new Vn,Do=new A,mc=class extends Tt{constructor(e=new Je,t=new pc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(r),To.radius+=i,e.ray.intersectsSphere(To)===!1)return;L0.copy(r).invert(),fc.copy(e.ray).applyMatrix4(L0);const s=i/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,u=n.index,c=n.attributes.position;if(u!==null)for(let l=Math.max(0,a.start),h=Math.min(u.count,a.start+a.count);l<h;l++){const d=u.getX(l);Do.fromBufferAttribute(c,d),N0(Do,d,o,r,e,t,this)}else for(let l=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);l<h;l++)Do.fromBufferAttribute(c,l),N0(Do,l,o,r,e,t,this)}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,i=n.length;r<i;r++){const a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function N0(e,t,n,r,i,a,s){const o=fc.distanceSqToPoint(e);if(o<n){const u=new A;fc.closestPointToPoint(e,u),u.applyMatrix4(r);const c=i.ray.origin.distanceTo(u);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:u,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var fi=class extends rn{constructor(e,t,n,r,i,a,s,o,u){super(e,t,n,r,i,a,s,o,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},or=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let r=0;const i=n.length;let a;a=t||e*n[i-1];let s,o=0,u=i-1;for(;o<=u;)if(r=Math.floor(o+(u-o)/2),s=n[r]-a,s<0)o=r+1;else{if(!(s>0)){u=r;break}u=r-1}if(r=u,n[r]===a)return r/(i-1);const c=n[r];return(r+(a-c)/(n[r+1]-c))/(i-1)}getTangent(e,t){let r=e-1e-4,i=e+1e-4;r<0&&(r=0),i>1&&(i=1);const a=this.getPoint(r),s=this.getPoint(i),o=t||(a.isVector2?new he:new A);return o.copy(s).sub(a).normalize(),o}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new A,r=[],i=[],a=[],s=new A,o=new Me;for(let d=0;d<=e;d++){const p=d/e;r[d]=this.getTangentAt(p,new A)}i[0]=new A,a[0]=new A;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),l=Math.abs(r[0].y),h=Math.abs(r[0].z);c<=u&&(u=c,n.set(1,0,0)),l<=u&&(u=l,n.set(0,1,0)),h<=u&&n.set(0,0,1),s.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],s),a[0].crossVectors(r[0],i[0]);for(let d=1;d<=e;d++){if(i[d]=i[d-1].clone(),a[d]=a[d-1].clone(),s.crossVectors(r[d-1],r[d]),s.length()>Number.EPSILON){s.normalize();const p=Math.acos(It(r[d-1].dot(r[d]),-1,1));i[d].applyMatrix4(o.makeRotationAxis(s,p))}a[d].crossVectors(r[d],i[d])}if(t===!0){let d=Math.acos(It(i[0].dot(i[e]),-1,1));d/=e,r[0].dot(s.crossVectors(i[0],i[e]))>0&&(d=-d);for(let p=1;p<=e;p++)i[p].applyMatrix4(o.makeRotationAxis(r[p],d*p)),a[p].crossVectors(r[p],i[p])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},gc=class extends or{constructor(e=0,t=0,n=1,r=1,i=0,a=2*Math.PI,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new he){const n=t,r=2*Math.PI;let i=this.aEndAngle-this.aStartAngle;const a=Math.abs(i)<Number.EPSILON;for(;i<0;)i+=r;for(;i>r;)i-=r;i<Number.EPSILON&&(i=a?0:r),this.aClockwise!==!0||a||(i===r?i=-r:i-=r);const s=this.aStartAngle+e*i;let o=this.aX+this.xRadius*Math.cos(s),u=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){const c=Math.cos(this.aRotation),l=Math.sin(this.aRotation),h=o-this.aX,d=u-this.aY;o=h*c-d*l+this.aX,u=h*l+d*c+this.aY}return n.set(o,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_v=class extends gc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vc(){let e=0,t=0,n=0,r=0;function i(a,s,o,u){e=a,t=o,n=-3*a+3*s-2*o-u,r=2*a-2*s+o+u}return{initCatmullRom:function(a,s,o,u,c){i(s,o,c*(o-a),c*(u-s))},initNonuniformCatmullRom:function(a,s,o,u,c,l,h){let d=(s-a)/c-(o-a)/(c+l)+(o-s)/l,p=(o-s)/l-(u-s)/(l+h)+(u-o)/h;d*=l,p*=l,i(s,o,d,p)},calc:function(a){const s=a*a;return e+t*a+n*s+r*(s*a)}}}var Ro=new A,bc=new vc,xc=new vc,Ec=new vc,I0=class extends or{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new A){const n=t,r=this.points,i=r.length,a=(i-(this.closed?0:1))*e;let s,o,u=Math.floor(a),c=a-u;this.closed?u+=u>0?0:(Math.floor(Math.abs(u)/i)+1)*i:c===0&&u===i-1&&(u=i-2,c=1),this.closed||u>0?s=r[(u-1)%i]:(Ro.subVectors(r[0],r[1]).add(r[0]),s=Ro);const l=r[u%i],h=r[(u+1)%i];if(this.closed||u+2<i?o=r[(u+2)%i]:(Ro.subVectors(r[i-1],r[i-2]).add(r[i-1]),o=Ro),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(s.distanceToSquared(l),d),v=Math.pow(l.distanceToSquared(h),d),b=Math.pow(h.distanceToSquared(o),d);v<1e-4&&(v=1),p<1e-4&&(p=v),b<1e-4&&(b=v),bc.initNonuniformCatmullRom(s.x,l.x,h.x,o.x,p,v,b),xc.initNonuniformCatmullRom(s.y,l.y,h.y,o.y,p,v,b),Ec.initNonuniformCatmullRom(s.z,l.z,h.z,o.z,p,v,b)}else this.curveType==="catmullrom"&&(bc.initCatmullRom(s.x,l.x,h.x,o.x,this.tension),xc.initCatmullRom(s.y,l.y,h.y,o.y,this.tension),Ec.initCatmullRom(s.z,l.z,h.z,o.z,this.tension));return n.set(bc.calc(c),xc.calc(c),Ec.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new A().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function k0(e,t,n,r,i){const a=.5*(r-t),s=.5*(i-n),o=e*e;return(2*n-2*r+a+s)*(e*o)+(-3*n+3*r-2*a-s)*o+a*e+n}function ts(e,t,n,r){return(function(i,a){const s=1-i;return s*s*a})(e,t)+(function(i,a){return 2*(1-i)*i*a})(e,n)+(function(i,a){return i*i*a})(e,r)}function ns(e,t,n,r,i){return(function(a,s){const o=1-a;return o*o*o*s})(e,t)+(function(a,s){const o=1-a;return 3*o*o*a*s})(e,n)+(function(a,s){return 3*(1-a)*a*a*s})(e,r)+(function(a,s){return a*a*a*s})(e,i)}var U0=class extends or{constructor(e=new he,t=new he,n=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new he){const n=t,r=this.v0,i=this.v1,a=this.v2,s=this.v3;return n.set(ns(e,r.x,i.x,a.x,s.x),ns(e,r.y,i.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yv=class extends or{constructor(e=new A,t=new A,n=new A,r=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new A){const n=t,r=this.v0,i=this.v1,a=this.v2,s=this.v3;return n.set(ns(e,r.x,i.x,a.x,s.x),ns(e,r.y,i.y,a.y,s.y),ns(e,r.z,i.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},O0=class extends or{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fv=class extends or{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},z0=class extends or{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){const n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ts(e,r.x,i.x,a.x),ts(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},H0=class extends or{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){const n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ts(e,r.x,i.x,a.x),ts(e,r.y,i.y,a.y),ts(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},G0=class extends or{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),s=i-a,o=r[a===0?a:a-1],u=r[a],c=r[a>r.length-2?r.length-1:a+1],l=r[a>r.length-3?r.length-1:a+2];return n.set(k0(s,o.x,u.x,c.x,l.x),k0(s,o.y,u.y,c.y,l.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new he().fromArray(r))}return this}},Bo=Object.freeze({__proto__:null,ArcCurve:_v,CatmullRomCurve3:I0,CubicBezierCurve:U0,CubicBezierCurve3:yv,EllipseCurve:gc,LineCurve:O0,LineCurve3:Fv,QuadraticBezierCurve:z0,QuadraticBezierCurve3:H0,SplineCurve:G0}),Av=class extends or{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bo[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let i=0;for(;i<r.length;){if(r[i]>=n){const a=r[i]-n,s=this.curves[i],o=s.getLength(),u=o===0?0:1-a/o;return s.getPointAt(u,t)}i++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,i=this.curves;r<i.length;r++){const a=i[r],s=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,o=a.getPoints(s);for(let u=0;u<o.length;u++){const c=o[u];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new Bo[r.type]().fromJSON(r))}return this}},_c=class extends Av{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new O0(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const i=new z0(this.currentPoint.clone(),new he(e,t),new he(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){const s=new U0(this.currentPoint.clone(),new he(e,t),new he(n,r),new he(i,a));return this.curves.push(s),this.currentPoint.set(i,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new G0(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){const s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,s,o){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,n,r,i,a,s,o),this}absellipse(e,t,n,r,i,a,s,o){const u=new gc(e,t,n,r,i,a,s,o);if(this.curves.length>0){const l=u.getPoint(0);l.equals(this.currentPoint)||this.lineTo(l.x,l.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yc=class $f extends Je{constructor(t=[new he(0,-.5),new he(.5,0),new he(0,.5)],n=12,r=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:r,phiLength:i},n=Math.floor(n),i=It(i,0,2*Math.PI);const a=[],s=[],o=[],u=[],c=[],l=1/n,h=new A,d=new he,p=new A,v=new A,b=new A;let m=0,x=0;for(let g=0;g<=t.length-1;g++)switch(g){case 0:m=t[g+1].x-t[g].x,x=t[g+1].y-t[g].y,p.x=1*x,p.y=-m,p.z=0*x,b.copy(p),p.normalize(),u.push(p.x,p.y,p.z);break;case t.length-1:u.push(b.x,b.y,b.z);break;default:m=t[g+1].x-t[g].x,x=t[g+1].y-t[g].y,p.x=1*x,p.y=-m,p.z=0*x,v.copy(p),p.x+=b.x,p.y+=b.y,p.z+=b.z,p.normalize(),u.push(p.x,p.y,p.z),b.copy(v)}for(let g=0;g<=n;g++){const f=r+g*l*i,E=Math.sin(f),y=Math.cos(f);for(let _=0;_<=t.length-1;_++){h.x=t[_].x*E,h.y=t[_].y,h.z=t[_].x*y,s.push(h.x,h.y,h.z),d.x=g/n,d.y=_/(t.length-1),o.push(d.x,d.y);const F=u[3*_+0]*E,C=u[3*_+1],M=u[3*_+0]*y;c.push(F,C,M)}}for(let g=0;g<n;g++)for(let f=0;f<t.length-1;f++){const E=f+g*t.length,y=E,_=E+t.length,F=E+t.length+1,C=E+1;a.push(y,_,C),a.push(F,C,_)}this.setIndex(a),this.setAttribute("position",new Ae(s,3)),this.setAttribute("uv",new Ae(o,2)),this.setAttribute("normal",new Ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $f(t.points,t.segments,t.phiStart,t.phiLength)}},Wr=class em extends yc{constructor(t=1,n=1,r=4,i=8){const a=new _c;a.absarc(0,-n/2,t,1.5*Math.PI,0),a.absarc(0,n/2,t,0,.5*Math.PI),super(a.getPoints(r),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:n,capSegments:r,radialSegments:i}}static fromJSON(t){return new em(t.radius,t.length,t.capSegments,t.radialSegments)}},mi=class tm extends Je{constructor(t=1,n=32,r=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:r,thetaLength:i},n=Math.max(3,n);const a=[],s=[],o=[],u=[],c=new A,l=new he;s.push(0,0,0),o.push(0,0,1),u.push(.5,.5);for(let h=0,d=3;h<=n;h++,d+=3){const p=r+h/n*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(s[d]/t+1)/2,l.y=(s[d+1]/t+1)/2,u.push(l.x,l.y)}for(let h=1;h<=n;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new Ae(s,3)),this.setAttribute("normal",new Ae(o,3)),this.setAttribute("uv",new Ae(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tm(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qt=class nm extends Je{constructor(t=1,n=1,r=1,i=32,a=1,s=!1,o=0,u=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:r,radialSegments:i,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:u};const c=this;i=Math.floor(i),a=Math.floor(a);const l=[],h=[],d=[],p=[];let v=0;const b=[],m=r/2;let x=0;function g(f){const E=v,y=new he,_=new A;let F=0;const C=f===!0?t:n,M=f===!0?1:-1;for(let P=1;P<=i;P++)h.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),v++;const k=v;for(let P=0;P<=i;P++){const S=P/i*u+o,B=Math.cos(S),R=Math.sin(S);_.x=C*R,_.y=m*M,_.z=C*B,h.push(_.x,_.y,_.z),d.push(0,M,0),y.x=.5*B+.5,y.y=.5*R*M+.5,p.push(y.x,y.y),v++}for(let P=0;P<i;P++){const S=E+P,B=k+P;f===!0?l.push(B,B+1,S):l.push(B+1,B,S),F+=3}c.addGroup(x,F,f===!0?1:2),x+=F}(function(){const f=new A,E=new A;let y=0;const _=(n-t)/r;for(let F=0;F<=a;F++){const C=[],M=F/a,k=M*(n-t)+t;for(let P=0;P<=i;P++){const S=P/i,B=S*u+o,R=Math.sin(B),L=Math.cos(B);E.x=k*R,E.y=-M*r+m,E.z=k*L,h.push(E.x,E.y,E.z),f.set(R,_,L).normalize(),d.push(f.x,f.y,f.z),p.push(S,1-M),C.push(v++)}b.push(C)}for(let F=0;F<i;F++)for(let C=0;C<a;C++){const M=b[C][F],k=b[C+1][F],P=b[C+1][F+1],S=b[C][F+1];(t>0||C!==0)&&(l.push(M,k,S),y+=3),(n>0||C!==a-1)&&(l.push(k,P,S),y+=3)}c.addGroup(x,y,0),x+=y})(),s===!1&&(t>0&&g(!0),n>0&&g(!1)),this.setIndex(l),this.setAttribute("position",new Ae(h,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nm(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fc=class rm extends Qt{constructor(t=1,n=1,r=32,i=1,a=!1,s=0,o=2*Math.PI){super(0,t,n,r,i,a,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(t){return new rm(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rs=class im extends Je{constructor(t=[],n=[],r=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:r,detail:i};const a=[],s=[];function o(d,p,v,b){const m=b+1,x=[];for(let g=0;g<=m;g++){x[g]=[];const f=d.clone().lerp(v,g/m),E=p.clone().lerp(v,g/m),y=m-g;for(let _=0;_<=y;_++)x[g][_]=_===0&&g===m?f:f.clone().lerp(E,_/y)}for(let g=0;g<m;g++)for(let f=0;f<2*(m-g)-1;f++){const E=Math.floor(f/2);f%2==0?(u(x[g][E+1]),u(x[g+1][E]),u(x[g][E])):(u(x[g][E+1]),u(x[g+1][E+1]),u(x[g+1][E]))}}function u(d){a.push(d.x,d.y,d.z)}function c(d,p){const v=3*d;p.x=t[v+0],p.y=t[v+1],p.z=t[v+2]}function l(d,p,v,b){b<0&&d.x===1&&(s[p]=d.x-1),v.x===0&&v.z===0&&(s[p]=b/2/Math.PI+.5)}function h(d){return Math.atan2(d.z,-d.x)}(function(d){const p=new A,v=new A,b=new A;for(let m=0;m<n.length;m+=3)c(n[m+0],p),c(n[m+1],v),c(n[m+2],b),o(p,v,b,d)})(i),(function(d){const p=new A;for(let v=0;v<a.length;v+=3)p.x=a[v+0],p.y=a[v+1],p.z=a[v+2],p.normalize().multiplyScalar(d),a[v+0]=p.x,a[v+1]=p.y,a[v+2]=p.z})(r),(function(){const d=new A;for(let v=0;v<a.length;v+=3){d.x=a[v+0],d.y=a[v+1],d.z=a[v+2];const b=h(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);s.push(b,1-m)}var p;(function(){const v=new A,b=new A,m=new A,x=new A,g=new he,f=new he,E=new he;for(let y=0,_=0;y<a.length;y+=9,_+=6){v.set(a[y+0],a[y+1],a[y+2]),b.set(a[y+3],a[y+4],a[y+5]),m.set(a[y+6],a[y+7],a[y+8]),g.set(s[_+0],s[_+1]),f.set(s[_+2],s[_+3]),E.set(s[_+4],s[_+5]),x.copy(v).add(b).add(m).divideScalar(3);const F=h(x);l(g,_+0,v,F),l(f,_+2,b,F),l(E,_+4,m,F)}})(),(function(){for(let v=0;v<s.length;v+=6){const b=s[v+0],m=s[v+2],x=s[v+4],g=Math.max(b,m,x),f=Math.min(b,m,x);g>.9&&f<.1&&(b<.2&&(s[v+0]+=1),m<.2&&(s[v+2]+=1),x<.2&&(s[v+4]+=1))}})()})(),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(a.slice(),3)),this.setAttribute("uv",new Ae(s,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new im(t.vertices,t.indices,t.radius,t.details)}},Po=class am extends rs{constructor(t=1,n=0){const r=(1+Math.sqrt(5))/2,i=1/r;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-r,0,-i,r,0,i,-r,0,i,r,-i,-r,0,-i,r,0,i,-r,0,i,r,0,-r,0,-i,r,0,-i,-r,0,i,r,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],t,n),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new am(t.radius,t.detail)}},Lo=new A,No=new A,Ac=new A,Io=new zr,Mv=class extends Je{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),i=Math.cos(Oi*t),a=e.getIndex(),s=e.getAttribute("position"),o=a?a.count:s.count,u=[0,0,0],c=["a","b","c"],l=new Array(3),h={},d=[];for(let p=0;p<o;p+=3){a?(u[0]=a.getX(p),u[1]=a.getX(p+1),u[2]=a.getX(p+2)):(u[0]=p,u[1]=p+1,u[2]=p+2);const{a:v,b,c:m}=Io;if(v.fromBufferAttribute(s,u[0]),b.fromBufferAttribute(s,u[1]),m.fromBufferAttribute(s,u[2]),Io.getNormal(Ac),l[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,l[1]=`${Math.round(b.x*r)},${Math.round(b.y*r)},${Math.round(b.z*r)}`,l[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let x=0;x<3;x++){const g=(x+1)%3,f=l[x],E=l[g],y=Io[c[x]],_=Io[c[g]],F=`${f}_${E}`,C=`${E}_${f}`;C in h&&h[C]?(Ac.dot(h[C].normal)<=i&&(d.push(y.x,y.y,y.z),d.push(_.x,_.y,_.z)),h[C]=null):F in h||(h[F]={index0:u[x],index1:u[g],normal:Ac.clone()})}}for(const p in h)if(h[p]){const{index0:v,index1:b}=h[p];Lo.fromBufferAttribute(s,v),No.fromBufferAttribute(s,b),d.push(Lo.x,Lo.y,Lo.z),d.push(No.x,No.y,No.z)}this.setAttribute("position",new Ae(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ko=class extends _c{constructor(e){super(e),this.uuid=Mn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new _c().fromJSON(r))}return this}},Cv=function(e,t,n=2){const r=t&&t.length,i=r?t[0]*n:e.length;let a=V0(e,0,i,n,!0);const s=[];if(!a||a.next===a.prev)return s;let o,u,c,l,h,d,p;if(r&&(a=(function(v,b,m,x){const g=[];let f,E,y,_,F;for(f=0,E=b.length;f<E;f++)y=b[f]*x,_=f<E-1?b[f+1]*x:v.length,F=V0(v,y,_,x,!1),F===F.next&&(F.steiner=!0),g.push(Lv(F));for(g.sort(Rv),f=0;f<g.length;f++)m=Bv(g[f],m);return m})(e,t,a,n)),e.length>80*n){o=c=e[0],u=l=e[1];for(let v=n;v<i;v+=n)h=e[v],d=e[v+1],h<o&&(o=h),d<u&&(u=d),h>c&&(c=h),d>l&&(l=d);p=Math.max(c-o,l-u),p=p!==0?32767/p:0}return is(a,s,n,o,u,p,0),s};function V0(e,t,n,r,i){let a,s;if(i===(function(o,u,c,l){let h=0;for(let d=u,p=c-l;d<c;d+=l)h+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return h})(e,t,n,r)>0)for(a=t;a<n;a+=r)s=q0(a,e[a],e[a+1],s);else for(a=n-r;a>=t;a-=r)s=q0(a,e[a],e[a+1],s);return s&&Uo(s,s.next)&&(ss(s),s=s.next),s}function gi(e,t){if(!e)return e;t||(t=e);let n,r=e;do if(n=!1,r.steiner||!Uo(r,r.next)&&_t(r.prev,r,r.next)!==0)r=r.next;else{if(ss(r),r=t=r.prev,r===r.next)break;n=!0}while(n||r!==t);return t}function is(e,t,n,r,i,a,s){if(!e)return;!s&&a&&(function(l,h,d,p){let v=l;do v.z===0&&(v.z=Mc(v.x,v.y,h,d,p)),v.prevZ=v.prev,v.nextZ=v.next,v=v.next;while(v!==l);v.prevZ.nextZ=null,v.prevZ=null,(function(b){let m,x,g,f,E,y,_,F,C=1;do{for(x=b,b=null,E=null,y=0;x;){for(y++,g=x,_=0,m=0;m<C&&(_++,g=g.nextZ,g);m++);for(F=C;_>0||F>0&&g;)_!==0&&(F===0||!g||x.z<=g.z)?(f=x,x=x.nextZ,_--):(f=g,g=g.nextZ,F--),E?E.nextZ=f:b=f,f.prevZ=E,E=f;x=g}E.nextZ=null,C*=2}while(y>1)})(v)})(e,r,i,a);let o,u,c=e;for(;e.prev!==e.next;)if(o=e.prev,u=e.next,a?Sv(e,r,i,a):wv(e))t.push(o.i/n|0),t.push(e.i/n|0),t.push(u.i/n|0),ss(e),e=u.next,c=u.next;else if((e=u)===c){s?s===1?is(e=Tv(gi(e),t,n),t,n,r,i,a,2):s===2&&Dv(e,t,n,r,i,a):is(gi(e),t,n,r,i,a,1);break}}function wv(e){const t=e.prev,n=e,r=e.next;if(_t(t,n,r)>=0)return!1;const i=t.x,a=n.x,s=r.x,o=t.y,u=n.y,c=r.y,l=i<a?i<s?i:s:a<s?a:s,h=o<u?o<c?o:c:u<c?u:c,d=i>a?i>s?i:s:a>s?a:s,p=o>u?o>c?o:c:u>c?u:c;let v=r.next;for(;v!==t;){if(v.x>=l&&v.x<=d&&v.y>=h&&v.y<=p&&oa(i,o,a,u,s,c,v.x,v.y)&&_t(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Sv(e,t,n,r){const i=e.prev,a=e,s=e.next;if(_t(i,a,s)>=0)return!1;const o=i.x,u=a.x,c=s.x,l=i.y,h=a.y,d=s.y,p=o<u?o<c?o:c:u<c?u:c,v=l<h?l<d?l:d:h<d?h:d,b=o>u?o>c?o:c:u>c?u:c,m=l>h?l>d?l:d:h>d?h:d,x=Mc(p,v,t,n,r),g=Mc(b,m,t,n,r);let f=e.prevZ,E=e.nextZ;for(;f&&f.z>=x&&E&&E.z<=g;){if(f.x>=p&&f.x<=b&&f.y>=v&&f.y<=m&&f!==i&&f!==s&&oa(o,l,u,h,c,d,f.x,f.y)&&_t(f.prev,f,f.next)>=0||(f=f.prevZ,E.x>=p&&E.x<=b&&E.y>=v&&E.y<=m&&E!==i&&E!==s&&oa(o,l,u,h,c,d,E.x,E.y)&&_t(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;f&&f.z>=x;){if(f.x>=p&&f.x<=b&&f.y>=v&&f.y<=m&&f!==i&&f!==s&&oa(o,l,u,h,c,d,f.x,f.y)&&_t(f.prev,f,f.next)>=0)return!1;f=f.prevZ}for(;E&&E.z<=g;){if(E.x>=p&&E.x<=b&&E.y>=v&&E.y<=m&&E!==i&&E!==s&&oa(o,l,u,h,c,d,E.x,E.y)&&_t(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Tv(e,t,n){let r=e;do{const i=r.prev,a=r.next.next;!Uo(i,a)&&W0(i,r,r.next,a)&&as(i,a)&&as(a,i)&&(t.push(i.i/n|0),t.push(r.i/n|0),t.push(a.i/n|0),ss(r),ss(r.next),r=e=a),r=r.next}while(r!==e);return gi(r)}function Dv(e,t,n,r,i,a){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Nv(s,o)){let u=j0(s,o);return s=gi(s,s.next),u=gi(u,u.next),is(s,t,n,r,i,a,0),void is(u,t,n,r,i,a,0)}o=o.next}s=s.next}while(s!==e)}function Rv(e,t){return e.x-t.x}function Bv(e,t){const n=(function(i,a){let s,o=a,u=-1/0;const c=i.x,l=i.y;do{if(l<=o.y&&l>=o.next.y&&o.next.y!==o.y){const m=o.x+(l-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>u&&(u=m,s=o.x<o.next.x?o:o.next,m===c))return s}o=o.next}while(o!==a);if(!s)return null;const h=s,d=s.x,p=s.y;let v,b=1/0;o=s;do c>=o.x&&o.x>=d&&c!==o.x&&oa(l<p?c:u,l,d,p,l<p?u:c,l,o.x,o.y)&&(v=Math.abs(l-o.y)/(c-o.x),as(o,i)&&(v<b||v===b&&(o.x>s.x||o.x===s.x&&Pv(s,o)))&&(s=o,b=v)),o=o.next;while(o!==h);return s})(e,t);if(!n)return t;const r=j0(n,e);return gi(r,r.next),gi(n,n.next)}function Pv(e,t){return _t(e.prev,e,t.prev)<0&&_t(t.next,e,e.next)<0}function Mc(e,t,n,r,i){return(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))|(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-r)*i|0)|t<<8))|t<<4))|t<<2))|t<<1))<<1}function Lv(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function oa(e,t,n,r,i,a,s,o){return(i-s)*(t-o)>=(e-s)*(a-o)&&(e-s)*(r-o)>=(n-s)*(t-o)&&(n-s)*(a-o)>=(i-s)*(r-o)}function Nv(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!(function(n,r){let i=n;do{if(i.i!==n.i&&i.next.i!==n.i&&i.i!==r.i&&i.next.i!==r.i&&W0(i,i.next,n,r))return!0;i=i.next}while(i!==n);return!1})(e,t)&&(as(e,t)&&as(t,e)&&(function(n,r){let i=n,a=!1;const s=(n.x+r.x)/2,o=(n.y+r.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&s<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(a=!a),i=i.next;while(i!==n);return a})(e,t)&&(_t(e.prev,e,t.prev)||_t(e,t.prev,t))||Uo(e,t)&&_t(e.prev,e,e.next)>0&&_t(t.prev,t,t.next)>0)}function _t(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Uo(e,t){return e.x===t.x&&e.y===t.y}function W0(e,t,n,r){const i=zo(_t(e,t,n)),a=zo(_t(e,t,r)),s=zo(_t(n,r,e)),o=zo(_t(n,r,t));return i!==a&&s!==o||!(i!==0||!Oo(e,n,t))||!(a!==0||!Oo(e,r,t))||!(s!==0||!Oo(n,e,r))||!(o!==0||!Oo(n,t,r))}function Oo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function zo(e){return e>0?1:e<0?-1:0}function as(e,t){return _t(e.prev,e,e.next)<0?_t(e,t,e.next)>=0&&_t(e,e.prev,t)>=0:_t(e,t,e.prev)<0||_t(e,e.next,t)<0}function j0(e,t){const n=new Cc(e.i,e.x,e.y),r=new Cc(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function q0(e,t,n,r){const i=new Cc(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ss(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Cc(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var ua=class sm{static area(t){const n=t.length;let r=0;for(let i=n-1,a=0;a<n;i=a++)r+=t[i].x*t[a].y-t[a].x*t[i].y;return .5*r}static isClockWise(t){return sm.area(t)<0}static triangulateShape(t,n){const r=[],i=[],a=[];X0(t),K0(r,t);let s=t.length;n.forEach(X0);for(let u=0;u<n.length;u++)i.push(s),s+=n[u].length,K0(r,n[u]);const o=Cv(r,i);for(let u=0;u<o.length;u+=3)a.push(o.slice(u,u+3));return a}};function X0(e){const t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function K0(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Ho=class om extends Je{constructor(t=new ko([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];const r=this,i=[],a=[];for(let o=0,u=t.length;o<u;o++)s(t[o]);function s(o){const u=[],c=n.curveSegments!==void 0?n.curveSegments:12,l=n.steps!==void 0?n.steps:1,h=n.depth!==void 0?n.depth:1;let d=n.bevelEnabled===void 0||n.bevelEnabled,p=n.bevelThickness!==void 0?n.bevelThickness:.2,v=n.bevelSize!==void 0?n.bevelSize:p-.1,b=n.bevelOffset!==void 0?n.bevelOffset:0,m=n.bevelSegments!==void 0?n.bevelSegments:3;const x=n.extrudePath,g=n.UVGenerator!==void 0?n.UVGenerator:Iv;let f,E,y,_,F,C=!1;x&&(f=x.getSpacedPoints(l),C=!0,d=!1,E=x.computeFrenetFrames(l,!1),y=new A,_=new A,F=new A),d||(m=0,p=0,v=0,b=0);const M=o.extractPoints(c);let k=M.shape;const P=M.holes;if(!ua.isClockWise(k)){k=k.reverse();for(let V=0,U=P.length;V<U;V++){const z=P[V];ua.isClockWise(z)&&(P[V]=z.reverse())}}const S=ua.triangulateShape(k,P),B=k;for(let V=0,U=P.length;V<U;V++){const z=P[V];k=k.concat(z)}function R(V,U,z){return U||console.error("THREE.ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(U,z)}const L=k.length,O=S.length;function Y(V,U,z){let w,I,K;const ne=V.x-U.x,Q=V.y-U.y,te=z.x-V.x,ce=z.y-V.y,fe=ne*ne+Q*Q,_e=ne*ce-Q*te;if(Math.abs(_e)>Number.EPSILON){const be=Math.sqrt(fe),Te=Math.sqrt(te*te+ce*ce),Pe=U.x-Q/be,We=U.y+ne/be,rt=((z.x-ce/Te-Pe)*ce-(z.y+te/Te-We)*te)/(ne*ce-Q*te);w=Pe+ne*rt-V.x,I=We+Q*rt-V.y;const Ce=w*w+I*I;if(Ce<=2)return new he(w,I);K=Math.sqrt(Ce/2)}else{let be=!1;ne>Number.EPSILON?te>Number.EPSILON&&(be=!0):ne<-Number.EPSILON?te<-Number.EPSILON&&(be=!0):Math.sign(Q)===Math.sign(ce)&&(be=!0),be?(w=-Q,I=ne,K=Math.sqrt(fe)):(w=ne,I=Q,K=Math.sqrt(fe/2))}return new he(w/K,I/K)}const q=[];for(let V=0,U=B.length,z=U-1,w=V+1;V<U;V++,z++,w++)z===U&&(z=0),w===U&&(w=0),q[V]=Y(B[V],B[z],B[w]);const ie=[];let j,ee=q.concat();for(let V=0,U=P.length;V<U;V++){const z=P[V];j=[];for(let w=0,I=z.length,K=I-1,ne=w+1;w<I;w++,K++,ne++)K===I&&(K=0),ne===I&&(ne=0),j[w]=Y(z[w],z[K],z[ne]);ie.push(j),ee=ee.concat(j)}for(let V=0;V<m;V++){const U=V/m,z=p*Math.cos(U*Math.PI/2),w=v*Math.sin(U*Math.PI/2)+b;for(let I=0,K=B.length;I<K;I++){const ne=R(B[I],q[I],w);Ee(ne.x,ne.y,-z)}for(let I=0,K=P.length;I<K;I++){const ne=P[I];j=ie[I];for(let Q=0,te=ne.length;Q<te;Q++){const ce=R(ne[Q],j[Q],w);Ee(ce.x,ce.y,-z)}}}const se=v+b;for(let V=0;V<L;V++){const U=d?R(k[V],ee[V],se):k[V];C?(_.copy(E.normals[0]).multiplyScalar(U.x),y.copy(E.binormals[0]).multiplyScalar(U.y),F.copy(f[0]).add(_).add(y),Ee(F.x,F.y,F.z)):Ee(U.x,U.y,0)}for(let V=1;V<=l;V++)for(let U=0;U<L;U++){const z=d?R(k[U],ee[U],se):k[U];C?(_.copy(E.normals[V]).multiplyScalar(z.x),y.copy(E.binormals[V]).multiplyScalar(z.y),F.copy(f[V]).add(_).add(y),Ee(F.x,F.y,F.z)):Ee(z.x,z.y,h/l*V)}for(let V=m-1;V>=0;V--){const U=V/m,z=p*Math.cos(U*Math.PI/2),w=v*Math.sin(U*Math.PI/2)+b;for(let I=0,K=B.length;I<K;I++){const ne=R(B[I],q[I],w);Ee(ne.x,ne.y,h+z)}for(let I=0,K=P.length;I<K;I++){const ne=P[I];j=ie[I];for(let Q=0,te=ne.length;Q<te;Q++){const ce=R(ne[Q],j[Q],w);C?Ee(ce.x,ce.y+f[l-1].y,f[l-1].x+z):Ee(ce.x,ce.y,h+z)}}}function le(V,U){let z=V.length;for(;--z>=0;){const w=z;let I=z-1;I<0&&(I=V.length-1);for(let K=0,ne=l+2*m;K<ne;K++){const Q=L*K,te=L*(K+1);N(U+w+Q,U+I+Q,U+I+te,U+w+te)}}}function Ee(V,U,z){u.push(V),u.push(U),u.push(z)}function oe(V,U,z){D(V),D(U),D(z);const w=i.length/3,I=g.generateTopUV(r,i,w-3,w-2,w-1);H(I[0]),H(I[1]),H(I[2])}function N(V,U,z,w){D(V),D(U),D(w),D(U),D(z),D(w);const I=i.length/3,K=g.generateSideWallUV(r,i,I-6,I-3,I-2,I-1);H(K[0]),H(K[1]),H(K[3]),H(K[1]),H(K[2]),H(K[3])}function D(V){i.push(u[3*V+0]),i.push(u[3*V+1]),i.push(u[3*V+2])}function H(V){a.push(V.x),a.push(V.y)}(function(){const V=i.length/3;if(d){let U=0,z=L*U;for(let w=0;w<O;w++){const I=S[w];oe(I[2]+z,I[1]+z,I[0]+z)}U=l+2*m,z=L*U;for(let w=0;w<O;w++){const I=S[w];oe(I[0]+z,I[1]+z,I[2]+z)}}else{for(let U=0;U<O;U++){const z=S[U];oe(z[2],z[1],z[0])}for(let U=0;U<O;U++){const z=S[U];oe(z[0]+L*l,z[1]+L*l,z[2]+L*l)}}r.addGroup(V,i.length/3-V,0)})(),(function(){const V=i.length/3;let U=0;le(B,U),U+=B.length;for(let z=0,w=P.length;z<w;z++){const I=P[z];le(I,U),U+=I.length}r.addGroup(V,i.length/3-V,1)})()}this.setAttribute("position",new Ae(i,3)),this.setAttribute("uv",new Ae(a,2)),this.computeVertexNormals()}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return(function(n,r,i){if(i.shapes=[],Array.isArray(n))for(let a=0,s=n.length;a<s;a++){const o=n[a];i.shapes.push(o.uuid)}else i.shapes.push(n.uuid);return i.options=Object.assign({},r),r.extrudePath!==void 0&&(i.options.extrudePath=r.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,n){const r=[];for(let a=0,s=t.shapes.length;a<s;a++){const o=n[t.shapes[a]];r.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Bo[i.type]().fromJSON(i)),new om(r,t.options)}},Iv={generateTopUV:function(e,t,n,r,i){const a=t[3*n],s=t[3*n+1],o=t[3*r],u=t[3*r+1],c=t[3*i],l=t[3*i+1];return[new he(a,s),new he(o,u),new he(c,l)]},generateSideWallUV:function(e,t,n,r,i,a){const s=t[3*n],o=t[3*n+1],u=t[3*n+2],c=t[3*r],l=t[3*r+1],h=t[3*r+2],d=t[3*i],p=t[3*i+1],v=t[3*i+2],b=t[3*a],m=t[3*a+1],x=t[3*a+2];return Math.abs(o-l)<Math.abs(s-c)?[new he(s,1-u),new he(c,1-h),new he(d,1-v),new he(b,1-x)]:[new he(o,1-u),new he(l,1-h),new he(p,1-v),new he(m,1-x)]}},wc=class um extends rs{constructor(t=1,n=0){const r=(1+Math.sqrt(5))/2;super([-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new um(t.radius,t.detail)}},os=class lm extends rs{constructor(t=1,n=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],t,n),this.type="OctahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new lm(t.radius,t.detail)}},la=class cm extends Je{constructor(t=.5,n=1,r=32,i=1,a=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:r,phiSegments:i,thetaStart:a,thetaLength:s},r=Math.max(3,r);const o=[],u=[],c=[],l=[];let h=t;const d=(n-t)/(i=Math.max(1,i)),p=new A,v=new he;for(let b=0;b<=i;b++){for(let m=0;m<=r;m++){const x=a+m/r*s;p.x=h*Math.cos(x),p.y=h*Math.sin(x),u.push(p.x,p.y,p.z),c.push(0,0,1),v.x=(p.x/n+1)/2,v.y=(p.y/n+1)/2,l.push(v.x,v.y)}h+=d}for(let b=0;b<i;b++){const m=b*(r+1);for(let x=0;x<r;x++){const g=x+m,f=g,E=g+r+1,y=g+r+2,_=g+1;o.push(f,E,_),o.push(E,y,_)}}this.setIndex(o),this.setAttribute("position",new Ae(u,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cm(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},kv=class hm extends Je{constructor(t=new ko([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:n};const r=[],i=[],a=[],s=[];let o=0,u=0;if(Array.isArray(t)===!1)c(t);else for(let l=0;l<t.length;l++)c(t[l]),this.addGroup(o,u,l),o+=u,u=0;function c(l){const h=i.length/3,d=l.extractPoints(n);let p=d.shape;const v=d.holes;ua.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,x=v.length;m<x;m++){const g=v[m];ua.isClockWise(g)===!0&&(v[m]=g.reverse())}const b=ua.triangulateShape(p,v);for(let m=0,x=v.length;m<x;m++){const g=v[m];p=p.concat(g)}for(let m=0,x=p.length;m<x;m++){const g=p[m];i.push(g.x,g.y,0),a.push(0,0,1),s.push(g.x,g.y)}for(let m=0,x=b.length;m<x;m++){const g=b[m],f=g[0]+h,E=g[1]+h,y=g[2]+h;r.push(f,E,y),u+=3}}this.setIndex(r),this.setAttribute("position",new Ae(i,3)),this.setAttribute("normal",new Ae(a,3)),this.setAttribute("uv",new Ae(s,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return(function(n,r){if(r.shapes=[],Array.isArray(n))for(let i=0,a=n.length;i<a;i++){const s=n[i];r.shapes.push(s.uuid)}else r.shapes.push(n.uuid);return r})(this.parameters.shapes,t)}static fromJSON(t,n){const r=[];for(let i=0,a=t.shapes.length;i<a;i++){const s=n[t.shapes[i]];r.push(s)}return new hm(r,t.curveSegments)}},gn=class dm extends Je{constructor(t=1,n=32,r=16,i=0,a=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:r,phiStart:i,phiLength:a,thetaStart:s,thetaLength:o},n=Math.max(3,Math.floor(n)),r=Math.max(2,Math.floor(r));const u=Math.min(s+o,Math.PI);let c=0;const l=[],h=new A,d=new A,p=[],v=[],b=[],m=[];for(let x=0;x<=r;x++){const g=[],f=x/r;let E=0;x===0&&s===0?E=.5/n:x===r&&u===Math.PI&&(E=-.5/n);for(let y=0;y<=n;y++){const _=y/n;h.x=-t*Math.cos(i+_*a)*Math.sin(s+f*o),h.y=t*Math.cos(s+f*o),h.z=t*Math.sin(i+_*a)*Math.sin(s+f*o),v.push(h.x,h.y,h.z),d.copy(h).normalize(),b.push(d.x,d.y,d.z),m.push(_+E,1-f),g.push(c++)}l.push(g)}for(let x=0;x<r;x++)for(let g=0;g<n;g++){const f=l[x][g+1],E=l[x][g],y=l[x+1][g],_=l[x+1][g+1];(x!==0||s>0)&&p.push(f,E,_),(x!==r-1||u<Math.PI)&&p.push(E,y,_)}this.setIndex(p),this.setAttribute("position",new Ae(v,3)),this.setAttribute("normal",new Ae(b,3)),this.setAttribute("uv",new Ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dm(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Uv=class pm extends rs{constructor(t=1,n=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],t,n),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new pm(t.radius,t.detail)}},Go=class fm extends Je{constructor(t=1,n=.4,r=12,i=48,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:r,tubularSegments:i,arc:a},r=Math.floor(r),i=Math.floor(i);const s=[],o=[],u=[],c=[],l=new A,h=new A,d=new A;for(let p=0;p<=r;p++)for(let v=0;v<=i;v++){const b=v/i*a,m=p/r*Math.PI*2;h.x=(t+n*Math.cos(m))*Math.cos(b),h.y=(t+n*Math.cos(m))*Math.sin(b),h.z=n*Math.sin(m),o.push(h.x,h.y,h.z),l.x=t*Math.cos(b),l.y=t*Math.sin(b),d.subVectors(h,l).normalize(),u.push(d.x,d.y,d.z),c.push(v/i),c.push(p/r)}for(let p=1;p<=r;p++)for(let v=1;v<=i;v++){const b=(i+1)*p+v-1,m=(i+1)*(p-1)+v-1,x=(i+1)*(p-1)+v,g=(i+1)*p+v;s.push(b,m,g),s.push(m,x,g)}this.setIndex(s),this.setAttribute("position",new Ae(o,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fm(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Ov=class mm extends Je{constructor(t=1,n=.4,r=64,i=8,a=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:n,tubularSegments:r,radialSegments:i,p:a,q:s},r=Math.floor(r),i=Math.floor(i);const o=[],u=[],c=[],l=[],h=new A,d=new A,p=new A,v=new A,b=new A,m=new A,x=new A;for(let f=0;f<=r;++f){const E=f/r*a*Math.PI*2;g(E,a,s,t,p),g(E+.01,a,s,t,v),m.subVectors(v,p),x.addVectors(v,p),b.crossVectors(m,x),x.crossVectors(b,m),b.normalize(),x.normalize();for(let y=0;y<=i;++y){const _=y/i*Math.PI*2,F=-n*Math.cos(_),C=n*Math.sin(_);h.x=p.x+(F*x.x+C*b.x),h.y=p.y+(F*x.y+C*b.y),h.z=p.z+(F*x.z+C*b.z),u.push(h.x,h.y,h.z),d.subVectors(h,p).normalize(),c.push(d.x,d.y,d.z),l.push(f/r),l.push(y/i)}}for(let f=1;f<=r;f++)for(let E=1;E<=i;E++){const y=(i+1)*(f-1)+(E-1),_=(i+1)*f+(E-1),F=(i+1)*f+E,C=(i+1)*(f-1)+E;o.push(y,_,C),o.push(_,F,C)}function g(f,E,y,_,F){const C=Math.cos(f),M=Math.sin(f),k=y/E*f,P=Math.cos(k);F.x=_*(2+P)*.5*C,F.y=_*(2+P)*M*.5,F.z=_*Math.sin(k)*.5}this.setIndex(o),this.setAttribute("position",new Ae(u,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mm(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Y0=class gm extends Je{constructor(t=new H0(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),n=64,r=1,i=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:r,radialSegments:i,closed:a};const s=t.computeFrenetFrames(n,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;const o=new A,u=new A,c=new he;let l=new A;const h=[],d=[],p=[],v=[];function b(m){l=t.getPointAt(m/n,l);const x=s.normals[m],g=s.binormals[m];for(let f=0;f<=i;f++){const E=f/i*Math.PI*2,y=Math.sin(E),_=-Math.cos(E);u.x=_*x.x+y*g.x,u.y=_*x.y+y*g.y,u.z=_*x.z+y*g.z,u.normalize(),d.push(u.x,u.y,u.z),o.x=l.x+r*u.x,o.y=l.y+r*u.y,o.z=l.z+r*u.z,h.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<n;m++)b(m);b(a===!1?n:0),(function(){for(let m=0;m<=n;m++)for(let x=0;x<=i;x++)c.x=m/n,c.y=x/i,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=n;m++)for(let x=1;x<=i;x++){const g=(i+1)*(m-1)+(x-1),f=(i+1)*m+(x-1),E=(i+1)*m+x,y=(i+1)*(m-1)+x;v.push(g,f,y),v.push(f,E,y)}})()})(),this.setIndex(v),this.setAttribute("position",new Ae(h,3)),this.setAttribute("normal",new Ae(d,3)),this.setAttribute("uv",new Ae(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new gm(new Bo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},zv=class extends Je{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],n=new Set,r=new A,i=new A;if(e.index!==null){const a=e.attributes.position,s=e.index;let o=e.groups;o.length===0&&(o=[{start:0,count:s.count,materialIndex:0}]);for(let u=0,c=o.length;u<c;++u){const l=o[u],h=l.start;for(let d=h,p=h+l.count;d<p;d+=3)for(let v=0;v<3;v++){const b=s.getX(d+v),m=s.getX(d+(v+1)%3);r.fromBufferAttribute(a,b),i.fromBufferAttribute(a,m),J0(r,i,n)===!0&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}}else{const a=e.attributes.position;for(let s=0,o=a.count/3;s<o;s++)for(let u=0;u<3;u++){const c=3*s+u,l=3*s+(u+1)%3;r.fromBufferAttribute(a,c),i.fromBufferAttribute(a,l),J0(r,i,n)===!0&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}this.setAttribute("position",new Ae(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function J0(e,t,n){const r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return n.has(r)!==!0&&n.has(i)!==!0&&(n.add(r),n.add(i),!0)}var $E=Object.freeze({__proto__:null,BoxGeometry:ar,CapsuleGeometry:Wr,CircleGeometry:mi,ConeGeometry:Fc,CylinderGeometry:Qt,DodecahedronGeometry:Po,EdgesGeometry:Mv,ExtrudeGeometry:Ho,IcosahedronGeometry:wc,LatheGeometry:yc,OctahedronGeometry:os,PlaneGeometry:Vr,PolyhedronGeometry:rs,RingGeometry:la,ShapeGeometry:kv,SphereGeometry:gn,TetrahedronGeometry:Uv,TorusGeometry:Go,TorusKnotGeometry:Ov,TubeGeometry:Y0,WireframeGeometry:zv}),Sn=class extends qn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new br,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ur=class extends Sn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Vo(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Hv(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Gv(e){const t=e.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort((function(r,i){return e[r]-e[i]})),n}function Z0(e,t,n){const r=e.length,i=new e.constructor(r);for(let a=0,s=0;s!==r;++a){const o=n[a]*t;for(let u=0;u!==t;++u)i[s++]=e[o+u]}return i}function Q0(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let s=a[r];if(s!==void 0)if(Array.isArray(s))do s=a[r],s!==void 0&&(t.push(a.time),n.push.apply(n,s)),a=e[i++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[r],s!==void 0&&(t.push(a.time),s.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do s=a[r],s!==void 0&&(t.push(a.time),n.push(s)),a=e[i++];while(a!==void 0)}var us=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,r=t[n],i=t[n-1];t:{e:{let a;n:{r:if(!(e<r)){for(let s=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===s)break;if(i=r,r=t[++n],e<r)break e}a=t.length;break n}if(e>=i)break t;{const s=t[1];e<s&&(n=2,i=s);for(let o=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(r=i,i=t[--n-1],e>=i)break e}a=n,n=0}}for(;n<a;){const s=n+a>>>1;e<t[s]?a=s:n=s+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let a=0;a!==r;++a)t[a]=n[i+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vv=class extends us{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rd,endingEnd:rd}}intervalChanged_(e,t,n){const r=this.parameterPositions;let i=e-2,a=e+1,s=r[i],o=r[a];if(s===void 0)switch(this.getSettings_().endingStart){case id:i=e,s=2*t-n;break;case ad:i=r.length-2,s=t+r[i]-r[i+1];break;default:i=e,s=n}if(o===void 0)switch(this.getSettings_().endingEnd){case id:a=e,o=2*n-t;break;case ad:a=1,o=n+r[1]-r[0];break;default:a=e-1,o=t}const u=.5*(n-t),c=this.valueSize;this._weightPrev=u/(t-s),this._weightNext=u/(o-n),this._offsetPrev=i*c,this._offsetNext=a*c}interpolate_(e,t,n,r){const i=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,u=o-s,c=this._offsetPrev,l=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(r-t),v=p*p,b=v*p,m=-h*b+2*h*v-h*p,x=(1+h)*b+(-1.5-2*h)*v+(-.5+h)*p+1,g=(-1-d)*b+(1.5+d)*v+.5*p,f=d*b-d*v;for(let E=0;E!==s;++E)i[E]=m*a[c+E]+x*a[u+E]+g*a[o+E]+f*a[l+E];return i}},Wv=class extends us{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const i=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,u=o-s,c=(n-t)/(r-t),l=1-c;for(let h=0;h!==s;++h)i[h]=a[u+h]*l+a[o+h]*c;return i}},jv=class extends us{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},lr=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vo(t,this.TimeBufferType),this.values=Vo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vo(e.times,Array),values:Vo(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vv(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ia:t=this.InterpolantFactoryMethodDiscrete;break;case ka:t=this.InterpolantFactoryMethodLinear;break;case yl:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){const n=this.times,r=n.length;let i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);const s=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*s,a*s)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,r=this.values,i=n.length;i===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let s=0;s!==i;s++){const o=n[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(a!==null&&a>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,a),e=!1;break}a=o}if(r!==void 0&&Hv(r))for(let s=0,o=r.length;s!==o;++s){const u=r[s];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,u),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===yl,i=e.length-1;let a=1;for(let s=1;s<i;++s){let o=!1;const u=e[s];if(u!==e[s+1]&&(s!==1||u!==e[0]))if(r)o=!0;else{const c=s*n,l=c-n,h=c+n;for(let d=0;d!==n;++d){const p=t[c+d];if(p!==t[l+d]||p!==t[h+d]){o=!0;break}}}if(o){if(s!==a){e[a]=e[s];const c=s*n,l=a*n;for(let h=0;h!==n;++h)t[l+h]=t[c+h]}++a}}if(i>0){e[a]=e[i];for(let s=i*n,o=a*n,u=0;u!==n;++u)t[o+u]=t[s+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};lr.prototype.TimeBufferType=Float32Array,lr.prototype.ValueBufferType=Float32Array,lr.prototype.DefaultInterpolation=ka;var ca=class extends lr{constructor(e,t,n){super(e,t,n)}};ca.prototype.ValueTypeName="bool",ca.prototype.ValueBufferType=Array,ca.prototype.DefaultInterpolation=Ia,ca.prototype.InterpolantFactoryMethodLinear=void 0,ca.prototype.InterpolantFactoryMethodSmooth=void 0;var $0=class extends lr{};$0.prototype.ValueTypeName="color";var ha=class extends lr{};ha.prototype.ValueTypeName="number";var qv=class extends us{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){const i=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=(n-t)/(r-t);let u=e*s;for(let c=u+s;u!==c;u+=4)lt.slerpFlat(i,0,a,u-s,a,u,o);return i}},da=class extends lr{InterpolantFactoryMethodLinear(e){return new qv(this.times,this.values,this.getValueSize(),e)}};da.prototype.ValueTypeName="quaternion",da.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends lr{constructor(e,t,n){super(e,t,n)}};pa.prototype.ValueTypeName="string",pa.prototype.ValueBufferType=Array,pa.prototype.DefaultInterpolation=Ia,pa.prototype.InterpolantFactoryMethodLinear=void 0,pa.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends lr{};fa.prototype.ValueTypeName="vector";var Xv=class{constructor(e="",t=-1,n=[],r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Mn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,r=1/(e.fps||1);for(let a=0,s=n.length;a!==s;++a)t.push(Kv(n[a]).scale(r));const i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i}static toJSON(e){const t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let i=0,a=n.length;i!==a;++i)t.push(lr.toJSON(n[i]));return r}static CreateFromMorphTargetSequence(e,t,n,r){const i=t.length,a=[];for(let s=0;s<i;s++){let o=[],u=[];o.push((s+i-1)%i,s,(s+1)%i),u.push(0,1,0);const c=Gv(o);o=Z0(o,1,c),u=Z0(u,1,c),r||o[0]!==0||(o.push(i),u.push(u[0])),a.push(new ha(".morphTargetInfluences["+t[s].name+"]",o,u).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const r={},i=/^([\w-]*?)([\d]+)$/;for(let s=0,o=e.length;s<o;s++){const u=e[s],c=u.name.match(i);if(c&&c.length>1){const l=c[1];let h=r[l];h||(r[l]=h=[]),h.push(u)}}const a=[];for(const s in r)a.push(this.CreateFromMorphTargetSequence(s,r[s],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(c,l,h,d,p){if(h.length!==0){const v=[],b=[];Q0(h,v,b,d),v.length!==0&&p.push(new c(l,v,b))}},r=[],i=e.name||"default",a=e.fps||30,s=e.blendMode;let o=e.length||-1;const u=e.hierarchy||[];for(let c=0;c<u.length;c++){const l=u[c].keys;if(l&&l.length!==0)if(l[0].morphTargets){const h={};let d;for(d=0;d<l.length;d++)if(l[d].morphTargets)for(let p=0;p<l[d].morphTargets.length;p++)h[l[d].morphTargets[p]]=-1;for(const p in h){const v=[],b=[];for(let m=0;m!==l[d].morphTargets.length;++m){const x=l[d];v.push(x.time),b.push(x.morphTarget===p?1:0)}r.push(new ha(".morphTargetInfluence["+p+"]",v,b))}o=h.length*a}else{const h=".bones["+t[c].name+"]";n(fa,h+".position",l,"pos",r),n(da,h+".quaternion",l,"rot",r),n(fa,h+".scale",l,"scl",r)}}return r.length===0?null:new this(i,o,r,s)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){const r=this.tracks[t];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Kv(e){if(e.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=(function(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ha;case"vector":case"vector2":case"vector3":case"vector4":return fa;case"color":return $0;case"quaternion":return da;case"bool":case"boolean":return ca;case"string":return pa}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)})(e.type);if(e.times===void 0){const n=[],r=[];Q0(e.keys,n,r,"value"),e.times=n,e.values=r}return t.parse!==void 0?t.parse(e):new t(e.name,e.times,e.values,e.interpolation)}var jr={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},Yv=class{constructor(e,t,n){const r=this;let i,a=!1,s=0,o=0;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(c){o++,a===!1&&r.onStart!==void 0&&r.onStart(c,s,o),a=!0},this.itemEnd=function(c){s++,r.onProgress!==void 0&&r.onProgress(c,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return i?i(c):c},this.setURLModifier=function(c){return i=c,this},this.addHandler=function(c,l){return u.push(c,l),this},this.removeHandler=function(c){const l=u.indexOf(c);return l!==-1&&u.splice(l,2),this},this.getHandler=function(c){for(let l=0,h=u.length;l<h;l+=2){const d=u[l],p=u[l+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null}}},Jv=new Yv,ma=class{constructor(e){this.manager=e!==void 0?e:Jv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise((function(r,i){n.load(e,r,t,i)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ma.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr={},Zv=class extends Error{constructor(e,t){super(e),this.response=t}},ep=class extends ma{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const i=jr.get(e);if(i!==void 0)return this.manager.itemStart(e),setTimeout((()=>{t&&t(i),this.manager.itemEnd(e)}),0),i;if(yr[e]!==void 0)return void yr[e].push({onLoad:t,onProgress:n,onError:r});yr[e]=[],yr[e].push({onLoad:t,onProgress:n,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),s=this.mimeType,o=this.responseType;fetch(a).then((u=>{if(u.status===200||u.status===0){if(u.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;const c=yr[e],l=u.body.getReader(),h=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0;let v=0;const b=new ReadableStream({start(m){(function x(){l.read().then((({done:g,value:f})=>{if(g)m.close();else{v+=f.byteLength;const E=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let y=0,_=c.length;y<_;y++){const F=c[y];F.onProgress&&F.onProgress(E)}m.enqueue(f),x()}}),(g=>{m.error(g)}))})()}});return new Response(b)}throw new Zv(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)})).then((u=>{switch(o){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then((c=>new DOMParser().parseFromString(c,s)));case"json":return u.json();default:if(s===void 0)return u.text();{const c=/charset="?([^;"\s]*)"?/i.exec(s),l=c&&c[1]?c[1].toLowerCase():void 0,h=new TextDecoder(l);return u.arrayBuffer().then((d=>h.decode(d)))}}})).then((u=>{jr.add(e,u);const c=yr[e];delete yr[e];for(let l=0,h=c.length;l<h;l++){const d=c[l];d.onLoad&&d.onLoad(u)}})).catch((u=>{const c=yr[e];if(c===void 0)throw this.manager.itemError(e),u;delete yr[e];for(let l=0,h=c.length;l<h;l++){const d=c[l];d.onError&&d.onError(u)}this.manager.itemError(e)})).finally((()=>{this.manager.itemEnd(e)})),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},Qv=class extends ma{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const i=this,a=jr.get(e);if(a!==void 0)return i.manager.itemStart(e),setTimeout((function(){t&&t(a),i.manager.itemEnd(e)}),0),a;const s=Oa("img");function o(){c(),jr.add(e,this),t&&t(this),i.manager.itemEnd(e)}function u(l){c(),r&&r(l),i.manager.itemError(e),i.manager.itemEnd(e)}function c(){s.removeEventListener("load",o,!1),s.removeEventListener("error",u,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),i.manager.itemStart(e),s.src=e,s}},$v=class extends ma{constructor(e){super(e)}load(e,t,n,r){const i=new rn,a=new Qv(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(s){i.image=s,i.needsUpdate=!0,t!==void 0&&t(i)}),n,r),i}},Wo=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},eb=class extends Wo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Sc=new Me,tp=new A,np=new A,Tc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ho,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;tp.setFromMatrixPosition(e.matrixWorld),t.position.copy(tp),np.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(np),t.updateMatrixWorld(),Sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},tb=class extends Tc{constructor(){super(new sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=2*zi*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,i=e.distance||t.far;n===t.fov&&r===t.aspect&&i===t.far||(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},nb=class extends Wo{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new tb}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},rp=new Me,ls=new A,Dc=new A,rb=class extends Tc{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new st(2,1,1,1),new st(0,1,1,1),new st(3,1,1,1),new st(1,1,1,1),new st(3,0,1,1),new st(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),ls.setFromMatrixPosition(e.matrixWorld),n.position.copy(ls),Dc.copy(n.position),Dc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Dc),n.updateMatrixWorld(),r.makeTranslation(-ls.x,-ls.y,-ls.z),rp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rp)}},ip=class extends Wo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new rb}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ib=class extends Tc{constructor(){super(new Xl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rc=class extends Wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new ib}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},cs=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ab=class extends ma{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const i=this,a=jr.get(e);if(a!==void 0)return i.manager.itemStart(e),a.then?void a.then((u=>{t&&t(u),i.manager.itemEnd(e)})).catch((u=>{r&&r(u)})):(setTimeout((function(){t&&t(a),i.manager.itemEnd(e)}),0),a);const s={};s.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",s.headers=this.requestHeader;const o=fetch(e,s).then((function(u){return u.blob()})).then((function(u){return createImageBitmap(u,Object.assign(i.options,{colorSpaceConversion:"none"}))})).then((function(u){return jr.add(e,u),t&&t(u),i.manager.itemEnd(e),u})).catch((function(u){r&&r(u),jr.remove(e),i.manager.itemError(e),i.manager.itemEnd(e)}));jr.add(e,o),i.manager.itemStart(e)}},e6=new Me,t6=new Me,n6=new Me,r6=new A,i6=new lt,a6=new A,s6=new A,o6=new A,u6=new lt,l6=new A,c6=new A,Bc="\\[\\]\\.:\\/",sb=new RegExp("["+Bc+"]","g"),Pc="[^"+Bc+"]",ob="[^"+Bc.replace("\\.","")+"]",ub=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Pc)+/(WCOD+)?/.source.replace("WCOD",ob)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc)+"$"),lb=["material","materials","bones","map"],yt=class Ra{constructor(t,n,r){this.path=n,this.parsedPath=r||Ra.parseTrackName(n),this.node=Ra.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new Ra.Composite(t,n,r):new Ra(t,n,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sb,"")}static parseTrackName(t){const n=ub.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const r={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},i=r.nodeName&&r.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const a=r.nodeName.substring(i+1);lb.indexOf(a)!==-1&&(r.nodeName=r.nodeName.substring(0,i),r.objectName=a)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){const r=t.skeleton.getBoneByName(n);if(r!==void 0)return r}if(t.children){const r=function(a){for(let s=0;s<a.length;s++){const o=a[s];if(o.name===n||o.uuid===n)return o;const u=r(o.children);if(u)return u}return null},i=r(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){const r=this.resolvedProperty;for(let i=0,a=r.length;i!==a;++i)t[n++]=r[i]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){const r=this.resolvedProperty;for(let i=0,a=r.length;i!==a;++i)r[i]=t[n++]}_setValue_array_setNeedsUpdate(t,n){const r=this.resolvedProperty;for(let i=0,a=r.length;i!==a;++i)r[i]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){const r=this.resolvedProperty;for(let i=0,a=r.length;i!==a;++i)r[i]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node;const n=this.parsedPath,r=n.objectName,i=n.propertyName;let a=n.propertyIndex;if(t||(t=Ra.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(r){let c=n.objectIndex;switch(r){case"materials":if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);t=t.material.materials;break;case"bones":if(!t.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===c){c=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!t.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);t=t.material.map;break;default:if(t[r]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);t=t[r]}if(c!==void 0){if(t[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);t=t[c]}}const s=t[i];if(s===void 0){const c=n.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t)}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!t.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}u=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(u=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=class{constructor(e,t,n){const r=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray],yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h6=new Float32Array(1),ap=new Me,cb=class{constructor(e,t,n=0,r=1/0){this.ray=new Va(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Pl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ap.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ap),this}intersectObject(e,t=!0,n=[]){return Lc(e,this,n,t),n.sort(sp),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Lc(e[r],this,n,t);return n.sort(sp),n}};function sp(e,t){return e.distance-t.distance}function Lc(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){const a=e.children;for(let s=0,o=a.length;s<o;s++)Lc(a[s],t,n,!0)}}var d6=new he,p6=new A,f6=new A,m6=new A,g6=new A,v6=new Me,b6=new Me,x6=new A,E6=new xe,_6=new xe,y6=new A,F6=new A,A6=new A,M6=new A,C6=new jl,w6=new Cn,S6=new A;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nu}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nu);function Nc(e,t=!1){const n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},s={},o=e[0].morphTargetsRelative,u=new Je;let c=0;for(let l=0;l<e.length;++l){const h=e[l];let d=0;if(n!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in h.attributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.attributes[p]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in h.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.morphAttributes[p])}if(t){let p;if(n)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;u.addGroup(c,p,l),c+=p}}if(n){let l=0;const h=[];for(let d=0;d<e.length;++d){const p=e[d].index;for(let v=0;v<p.count;++v)h.push(p.getX(v)+l);l+=e[d].attributes.position.count}u.setIndex(h)}for(const l in a){const h=op(a[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;u.setAttribute(l,h)}for(const l in s){const h=s[l][0].length;if(h===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[l]=[];for(let d=0;d<h;++d){const p=[];for(let b=0;b<s[l].length;++b)p.push(s[l][b][d]);const v=op(p);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;u.morphAttributes[l].push(v)}}return u}function op(e){let t,n,r,i=-1,a=0;for(let c=0;c<e.length;++c){const l=e[c];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=l.itemSize),n!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(r===void 0&&(r=l.normalized),r!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=l.gpuType),i!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=l.count*n}const s=new t(a),o=new et(s,n,r);let u=0;for(let c=0;c<e.length;++c){const l=e[c];if(l.isInterleavedBufferAttribute){const h=u/n;for(let d=0,p=l.count;d<p;d++)for(let v=0;v<n;v++){const b=l.getComponent(d,v);o.setComponent(d+h,v,b)}}else s.set(l.array,u);u+=l.count*n}return i!==void 0&&(o.gpuType=i),o}function hb(e,t=1e-4){t=Math.max(t,Number.EPSILON);const n={},r=e.getIndex(),i=e.getAttribute("position"),a=r?r.count:i.count;let s=0;const o=Object.keys(e.attributes),u={},c={},l=[],h=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let g=0,f=o.length;g<f;g++){const E=o[g],y=e.attributes[E];u[E]=new y.constructor(new y.array.constructor(y.count*y.itemSize),y.itemSize,y.normalized);const _=e.morphAttributes[E];_&&(c[E]||(c[E]=[]),_.forEach((F,C)=>{const M=new F.array.constructor(F.count*F.itemSize);c[E][C]=new F.constructor(M,F.itemSize,F.normalized)}))}const p=t*.5,v=Math.log10(1/t),b=Math.pow(10,v),m=p*b;for(let g=0;g<a;g++){const f=r?r.getX(g):g;let E="";for(let y=0,_=o.length;y<_;y++){const F=o[y],C=e.getAttribute(F),M=C.itemSize;for(let k=0;k<M;k++)E+=`${~~(C[h[k]](f)*b+m)},`}if(E in n)l.push(n[E]);else{for(let y=0,_=o.length;y<_;y++){const F=o[y],C=e.getAttribute(F),M=e.morphAttributes[F],k=C.itemSize,P=u[F],S=c[F];for(let B=0;B<k;B++){const R=h[B],L=d[B];if(P[L](s,C[R](f)),M)for(let O=0,Y=M.length;O<Y;O++)S[O][L](s,M[O][R](f))}}n[E]=s,l.push(s),s++}}const x=e.clone();for(const g in e.attributes){const f=u[g];if(x.setAttribute(g,new f.constructor(f.array.slice(0,s*f.itemSize),f.itemSize,f.normalized)),g in c)for(let E=0;E<c[g].length;E++){const y=c[g][E];x.morphAttributes[g][E]=new y.constructor(y.array.slice(0,s*y.itemSize),y.itemSize,y.normalized)}}return x.setIndex(l),x}function up(e,t){if(t===$m)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===Fl||t===sd){let n=e.getIndex();if(n===null){const s=[],o=e.getAttribute("position");if(o!==void 0){for(let u=0;u<o.count;u++)s.push(u);e.setIndex(s),n=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const r=n.count-2,i=[];if(t===Fl)for(let s=1;s<=r;s++)i.push(n.getX(0)),i.push(n.getX(s)),i.push(n.getX(s+1));else for(let s=0;s<r;s++)s%2===0?(i.push(n.getX(s)),i.push(n.getX(s+1)),i.push(n.getX(s+2))):(i.push(n.getX(s+2)),i.push(n.getX(s+1)),i.push(n.getX(s)));i.length/3!==r&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=e.clone();return a.setIndex(i),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}var db=class extends ma{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new vb(t)}),this.register(function(t){return new bb(t)}),this.register(function(t){return new wb(t)}),this.register(function(t){return new Sb(t)}),this.register(function(t){return new Tb(t)}),this.register(function(t){return new Eb(t)}),this.register(function(t){return new _b(t)}),this.register(function(t){return new yb(t)}),this.register(function(t){return new Fb(t)}),this.register(function(t){return new gb(t)}),this.register(function(t){return new Ab(t)}),this.register(function(t){return new xb(t)}),this.register(function(t){return new Cb(t)}),this.register(function(t){return new Mb(t)}),this.register(function(t){return new fb(t)}),this.register(function(t){return new Db(t)}),this.register(function(t){return new Rb(t)})}load(e,t,n,r){const i=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const u=cs.extractUrlBase(e);a=cs.resolveURL(u,this.path)}else a=cs.extractUrlBase(e);this.manager.itemStart(e);const s=function(u){r?r(u):console.error(u),i.manager.itemError(e),i.manager.itemEnd(e)},o=new ep(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(u){try{i.parse(u,a,function(c){t(c),i.manager.itemEnd(e)},s)}catch(c){s(c)}},n,s)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i;const a={},s={},o=new TextDecoder;if(typeof e=="string")i=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===lp){try{a[Ge.KHR_BINARY_GLTF]=new Bb(e)}catch(l){r&&r(l);return}i=JSON.parse(a[Ge.KHR_BINARY_GLTF].content)}else i=JSON.parse(o.decode(e));else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const u=new jb(i,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){const l=this.pluginCallbacks[c](u);l.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[l.name]=l,a[l.name]=!0}if(i.extensionsUsed)for(let c=0;c<i.extensionsUsed.length;++c){const l=i.extensionsUsed[c],h=i.extensionsRequired||[];switch(l){case Ge.KHR_MATERIALS_UNLIT:a[l]=new mb;break;case Ge.KHR_DRACO_MESH_COMPRESSION:a[l]=new Pb(i,this.dracoLoader);break;case Ge.KHR_TEXTURE_TRANSFORM:a[l]=new Lb;break;case Ge.KHR_MESH_QUANTIZATION:a[l]=new Nb;break;default:h.indexOf(l)>=0&&s[l]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+l+'".')}}u.setExtensions(a),u.setPlugins(s),u.parse(n,r)}parseAsync(e,t){const n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function pb(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}var Ge={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},fb=class{constructor(e){this.parser=e,this.name=Ge.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){const i=t[n];i.extensions&&i.extensions[this.name]&&i.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,i.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let r=t.cache.get(n);if(r)return r;const i=t.json,o=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e];let u;const c=new xe(16777215);o.color!==void 0&&c.setRGB(o.color[0],o.color[1],o.color[2],nn);const l=o.range!==void 0?o.range:0;switch(o.type){case"directional":u=new Rc(c),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new ip(c),u.distance=l;break;case"spot":u=new nb(c),u.distance=l,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,u.angle=o.spot.outerConeAngle,u.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return u.position.set(0,0,0),u.decay=2,Fr(u,o),o.intensity!==void 0&&(u.intensity=o.intensity),u.name=t.createUniqueName(o.name||"light_"+e),r=Promise.resolve(u),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,i=n.json.nodes[e],s=(i.extensions&&i.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(o){return n._getNodeRef(t.cache,s,o)})}},mb=class{constructor(){this.name=Ge.KHR_MATERIALS_UNLIT}getMaterialType(){return kt}extendParams(e,t,n){const r=[];e.color=new xe(1,1,1),e.opacity=1;const i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){const a=i.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],nn),e.opacity=a[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",i.baseColorTexture,mt))}return Promise.all(r)}},gb=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const i=r.extensions[this.name].emissiveStrength;return i!==void 0&&(t.emissiveIntensity=i),Promise.resolve()}},vb=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ur}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const i=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&i.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&i.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(i.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const s=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(s,s)}return Promise.all(i)}},bb=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ur}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const i=r.extensions[this.name];return t.dispersion=i.dispersion!==void 0?i.dispersion:0,Promise.resolve()}},xb=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ur}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const i=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&i.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&i.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(i)}},Eb=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ur}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const i=[];t.sheenColor=new xe(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){const s=a.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],nn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&i.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,mt)),a.sheenRoughnessTexture!==void 0&&i.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(i)}},_b=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ur}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const i=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&i.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(i)}},yb=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ur}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const i=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&i.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const s=a.attenuationColor||[1,1,1];return t.attenuationColor=new xe().setRGB(s[0],s[1],s[2],nn),Promise.all(i)}},Fb=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ur}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const i=r.extensions[this.name];return t.ior=i.ior!==void 0?i.ior:1.5,Promise.resolve()}},Ab=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ur}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const i=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&i.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const s=a.specularColorFactor||[1,1,1];return t.specularColor=new xe().setRGB(s[0],s[1],s[2],nn),a.specularColorTexture!==void 0&&i.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,mt)),Promise.all(i)}},Mb=class{constructor(e){this.parser=e,this.name=Ge.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ur}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const i=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&i.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(i)}},Cb=class{constructor(e){this.parser=e,this.name=Ge.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ur}extendMaterialParams(e,t){const n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const i=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&i.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(i)}},wb=class{constructor(e){this.parser=e,this.name=Ge.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,i.source,a)}},Sb=class{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;const a=i.extensions[t],s=r.images[a.source];let o=n.textureLoader;if(s.uri){const u=n.options.manager.getHandler(s.uri);u!==null&&(o=u)}return this.detectSupport().then(function(u){if(u)return n.loadTextureImage(e,a.source,o);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Tb=class{constructor(e){this.parser=e,this.name=Ge.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;const a=i.extensions[t],s=r.images[a.source];let o=n.textureLoader;if(s.uri){const u=n.options.manager.getHandler(s.uri);u!==null&&(o=u)}return this.detectSupport().then(function(u){if(u)return n.loadTextureImage(e,a.source,o);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Db=class{constructor(e){this.name=Ge.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const r=n.extensions[this.name],i=this.parser.getDependency("buffer",r.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return i.then(function(s){const o=r.byteOffset||0,u=r.byteLength||0,c=r.count,l=r.byteStride,h=new Uint8Array(s,o,u);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(c,l,h,r.mode,r.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(c*l);return a.decodeGltfBuffer(new Uint8Array(d),c,l,h,r.mode,r.filter),d})})}else return null}},Rb=class{constructor(e){this.name=Ge.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const r=t.meshes[n.mesh];for(const u of r.primitives)if(u.mode!==Tn.TRIANGLES&&u.mode!==Tn.TRIANGLE_STRIP&&u.mode!==Tn.TRIANGLE_FAN&&u.mode!==void 0)return null;const a=n.extensions[this.name].attributes,s=[],o={};for(const u in a)s.push(this.parser.getDependency("accessor",a[u]).then(c=>(o[u]=c,o[u])));return s.length<1?null:(s.push(this.parser.createNodeMesh(e)),Promise.all(s).then(u=>{const c=u.pop(),l=c.isGroup?c.children:[c],h=u[0].count,d=[];for(const p of l){const v=new Me,b=new A,m=new lt,x=new A(1,1,1),g=new $a(p.geometry,p.material,h);for(let f=0;f<h;f++)o.TRANSLATION&&b.fromBufferAttribute(o.TRANSLATION,f),o.ROTATION&&m.fromBufferAttribute(o.ROTATION,f),o.SCALE&&x.fromBufferAttribute(o.SCALE,f),g.setMatrixAt(f,v.compose(b,m,x));for(const f in o)if(f==="_COLOR_0"){const E=o[f];g.instanceColor=new Fo(E.array,E.itemSize,E.normalized)}else f!=="TRANSLATION"&&f!=="ROTATION"&&f!=="SCALE"&&p.geometry.setAttribute(f,o[f]);Tt.prototype.copy.call(g,p),this.parser.assignFinalMaterial(g),d.push(g)}return c.isGroup?(c.clear(),c.add(...d),c):d[0]}))}},lp="glTF",hs=12,cp={JSON:1313821514,BIN:5130562},Bb=class{constructor(e){this.name=Ge.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,hs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==lp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-hs,i=new DataView(e,hs);let a=0;for(;a<r;){const s=i.getUint32(a,!0);a+=4;const o=i.getUint32(a,!0);if(a+=4,o===cp.JSON){const u=new Uint8Array(e,hs+a,s);this.content=n.decode(u)}else if(o===cp.BIN){const u=hs+a;this.body=e.slice(u,u+s)}a+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Pb=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ge.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,s={},o={},u={};for(const c in a){const l=kc[c]||c.toLowerCase();s[l]=a[c]}for(const c in e.attributes){const l=kc[c]||c.toLowerCase();if(a[c]!==void 0){const h=n.accessors[e.attributes[c]],d=ga[h.componentType];u[l]=d.name,o[l]=h.normalized===!0}}return t.getDependency("bufferView",i).then(function(c){return new Promise(function(l,h){r.decodeDracoFile(c,function(d){for(const p in d.attributes){const v=d.attributes[p],b=o[p];b!==void 0&&(v.normalized=b)}l(d)},s,u,nn,h)})})}},Lb=class{constructor(){this.name=Ge.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Nb=class{constructor(){this.name=Ge.KHR_MESH_QUANTIZATION}},hp=class extends us{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let a=0;a!==r;a++)t[a]=n[i+a];return t}interpolate_(e,t,n,r){const i=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=s*2,u=s*3,c=r-t,l=(n-t)/c,h=l*l,d=h*l,p=e*u,v=p-u,b=-2*d+3*h,m=d-h,x=1-b,g=m-h+l;for(let f=0;f!==s;f++){const E=a[v+f+s],y=a[v+f+o]*c,_=a[p+f+s],F=a[p+f]*c;i[f]=x*E+g*y+b*_+m*F}return i}},Ib=new lt,kb=class extends hp{interpolate_(e,t,n,r){const i=super.interpolate_(e,t,n,r);return Ib.fromArray(i).normalize().toArray(i),i}},Tn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ga={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},dp={9728:bn,9729:fn,9984:Kh,9985:Os,9986:Pa,9987:ir},pp={33071:Ri,33648:Us,10497:fr},Ic={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},kc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ub={CUBICSPLINE:void 0,LINEAR:ka,STEP:Ia},Uc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ob(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Sn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Iu})),e.DefaultMaterial}function vi(e,t,n){for(const r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Fr(e,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(e.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function zb(e,t,n){let r=!1,i=!1,a=!1;for(let c=0,l=t.length;c<l;c++){const h=t[c];if(h.POSITION!==void 0&&(r=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);const s=[],o=[],u=[];for(let c=0,l=t.length;c<l;c++){const h=t[c];if(r){const d=h.POSITION!==void 0?n.getDependency("accessor",h.POSITION):e.attributes.position;s.push(d)}if(i){const d=h.NORMAL!==void 0?n.getDependency("accessor",h.NORMAL):e.attributes.normal;o.push(d)}if(a){const d=h.COLOR_0!==void 0?n.getDependency("accessor",h.COLOR_0):e.attributes.color;u.push(d)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(u)]).then(function(c){const l=c[0],h=c[1],d=c[2];return r&&(e.morphAttributes.position=l),i&&(e.morphAttributes.normal=h),a&&(e.morphAttributes.color=d),e.morphTargetsRelative=!0,e})}function Hb(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){const n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let r=0,i=n.length;r<i;r++)e.morphTargetDictionary[n[r]]=r}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Gb(e){let t;const n=e.extensions&&e.extensions[Ge.KHR_DRACO_MESH_COMPRESSION];if(n?t="draco:"+n.bufferView+":"+n.indices+":"+Oc(n.attributes):t=e.indices+":"+Oc(e.attributes)+":"+e.mode,e.targets!==void 0)for(let r=0,i=e.targets.length;r<i;r++)t+=":"+Oc(e.targets[r]);return t}function Oc(e){let t="";const n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+":"+e[n[r]]+";";return t}function zc(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Vb(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Wb=new Me,jb=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new pb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<"u"){const s=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(s)===!0;const o=s.match(/Version\/(\d+)/);r=n&&o?parseInt(o[1],10):-1,i=s.indexOf("Firefox")>-1,a=i?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||i&&a<98?this.textureLoader=new $v(this.options.manager):this.textureLoader=new ab(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ep(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const s={scene:a[0][r.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:r.asset,parser:n,userData:{}};return vi(i,s,r),Fr(s,r),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(s)})).then(function(){for(const o of s.scenes)o.updateMatrixWorld();e(s)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,i=t.length;r<i;r++){const a=t[r].joints;for(let s=0,o=a.length;s<o;s++)e[a[s]].isBone=!0}for(let r=0,i=e.length;r<i;r++){const a=e[r];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const r=n.clone(),i=(a,s)=>{const o=this.associations.get(a);o!=null&&this.associations.set(s,o);for(const[u,c]of a.children.entries())i(c,s.children[u])};return i(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const r=e(t[n]);if(r)return r}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let r=0;r<t.length;r++){const i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){const n=e+":"+t;let r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(i){return i.loadNode&&i.loadNode(t)});break;case"mesh":r=this._invokeOne(function(i){return i.loadMesh&&i.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(i){return i.loadBufferView&&i.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(i){return i.loadMaterial&&i.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(i){return i.loadTexture&&i.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(i){return i.loadAnimation&&i.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(i){return i!=this&&i.getDependency&&i.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(i,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ge.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(i,a){n.load(cs.resolveURL(t.uri,r.path),i,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const r=t.byteLength||0,i=t.byteOffset||0;return n.slice(i,i+r)})}loadAccessor(e){const t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const a=Ic[r.type],s=ga[r.componentType],o=r.normalized===!0,u=new s(r.count*a);return Promise.resolve(new et(u,a,o))}const i=[];return r.bufferView!==void 0?i.push(this.getDependency("bufferView",r.bufferView)):i.push(null),r.sparse!==void 0&&(i.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),i.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(i).then(function(a){const s=a[0],o=Ic[r.type],u=ga[r.componentType],c=u.BYTES_PER_ELEMENT,l=c*o,h=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,p=r.normalized===!0;let v,b;if(d&&d!==l){const m=Math.floor(h/d),x="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+m+":"+r.count;let g=t.cache.get(x);g||(v=new u(s,m*d,r.count*d/c),g=new g0(v,d/c),t.cache.add(x,g)),b=new ac(g,o,h%d/c,p)}else s===null?v=new u(r.count*o):v=new u(s,h,r.count*o),b=new et(v,o,p);if(r.sparse!==void 0){const m=Ic.SCALAR,x=ga[r.sparse.indices.componentType],g=r.sparse.indices.byteOffset||0,f=r.sparse.values.byteOffset||0,E=new x(a[1],g,r.sparse.count*m),y=new u(a[2],f,r.sparse.count*o);s!==null&&(b=new et(b.array.slice(),b.itemSize,b.normalized)),b.normalized=!1;for(let _=0,F=E.length;_<F;_++){const C=E[_];if(b.setX(C,y[_*o]),o>=2&&b.setY(C,y[_*o+1]),o>=3&&b.setZ(C,y[_*o+2]),o>=4&&b.setW(C,y[_*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}b.normalized=p}return b})}loadTexture(e){const t=this.json,n=this.options,i=t.textures[e].source,a=t.images[i];let s=this.textureLoader;if(a.uri){const o=n.manager.getHandler(a.uri);o!==null&&(s=o)}return this.loadTextureImage(e,i,s)}loadTextureImage(e,t,n){const r=this,i=this.json,a=i.textures[e],s=i.images[t],o=(s.uri||s.bufferView)+":"+a.sampler;if(this.textureCache[o])return this.textureCache[o];const u=this.loadImageSource(t,n).then(function(c){c.flipY=!1,c.name=a.name||s.name||"",c.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(c.name=s.uri);const h=(i.samplers||{})[a.sampler]||{};return c.magFilter=dp[h.magFilter]||fn,c.minFilter=dp[h.minFilter]||ir,c.wrapS=pp[h.wrapS]||fr,c.wrapT=pp[h.wrapT]||fr,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==bn&&c.minFilter!==fn,r.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[o]=u,u}loadImageSource(e,t){const n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(l=>l.clone());const a=r.images[e],s=self.URL||self.webkitURL;let o=a.uri||"",u=!1;if(a.bufferView!==void 0)o=n.getDependency("bufferView",a.bufferView).then(function(l){u=!0;const h=new Blob([l],{type:a.mimeType});return o=s.createObjectURL(h),o});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const c=Promise.resolve(o).then(function(l){return new Promise(function(h,d){let p=h;t.isImageBitmapLoader===!0&&(p=function(v){const b=new rn(v);b.needsUpdate=!0,h(b)}),t.load(cs.resolveURL(l,i.path),p,void 0,d)})}).then(function(l){return u===!0&&s.revokeObjectURL(o),Fr(l,a),l.userData.mimeType=a.mimeType||Vb(a.uri),l}).catch(function(l){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),l});return this.sourceCache[e]=c,c}assignTexture(e,t,n,r){const i=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Ge.KHR_TEXTURE_TRANSFORM]){const s=n.extensions!==void 0?n.extensions[Ge.KHR_TEXTURE_TRANSFORM]:void 0;if(s){const o=i.associations.get(a);a=i.extensions[Ge.KHR_TEXTURE_TRANSFORM].extendTexture(a,s),i.associations.set(a,o)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const s="PointsMaterial:"+n.uuid;let o=this.cache.get(s);o||(o=new pc,qn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(s,o)),n=o}else if(e.isLine){const s="LineBasicMaterial:"+n.uuid;let o=this.cache.get(s);o||(o=new T0,qn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(s,o)),n=o}if(r||i||a){let s="ClonedMaterial:"+n.uuid+":";r&&(s+="derivative-tangents:"),i&&(s+="vertex-colors:"),a&&(s+="flat-shading:");let o=this.cache.get(s);o||(o=n.clone(),i&&(o.vertexColors=!0),a&&(o.flatShading=!0),r&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(s,o),this.associations.set(o,this.associations.get(n))),n=o}e.material=n}getMaterialType(){return Sn}loadMaterial(e){const t=this,n=this.json,r=this.extensions,i=n.materials[e];let a;const s={},o=i.extensions||{},u=[];if(o[Ge.KHR_MATERIALS_UNLIT]){const l=r[Ge.KHR_MATERIALS_UNLIT];a=l.getMaterialType(),u.push(l.extendParams(s,i,t))}else{const l=i.pbrMetallicRoughness||{};if(s.color=new xe(1,1,1),s.opacity=1,Array.isArray(l.baseColorFactor)){const h=l.baseColorFactor;s.color.setRGB(h[0],h[1],h[2],nn),s.opacity=h[3]}l.baseColorTexture!==void 0&&u.push(t.assignTexture(s,"map",l.baseColorTexture,mt)),s.metalness=l.metallicFactor!==void 0?l.metallicFactor:1,s.roughness=l.roughnessFactor!==void 0?l.roughnessFactor:1,l.metallicRoughnessTexture!==void 0&&(u.push(t.assignTexture(s,"metalnessMap",l.metallicRoughnessTexture)),u.push(t.assignTexture(s,"roughnessMap",l.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),u.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,s)})))}i.doubleSided===!0&&(s.side=St);const c=i.alphaMode||Uc.OPAQUE;if(c===Uc.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,c===Uc.MASK&&(s.alphaTest=i.alphaCutoff!==void 0?i.alphaCutoff:.5)),i.normalTexture!==void 0&&a!==kt&&(u.push(t.assignTexture(s,"normalMap",i.normalTexture)),s.normalScale=new he(1,1),i.normalTexture.scale!==void 0)){const l=i.normalTexture.scale;s.normalScale.set(l,l)}if(i.occlusionTexture!==void 0&&a!==kt&&(u.push(t.assignTexture(s,"aoMap",i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==kt){const l=i.emissiveFactor;s.emissive=new xe().setRGB(l[0],l[1],l[2],nn)}return i.emissiveTexture!==void 0&&a!==kt&&u.push(t.assignTexture(s,"emissiveMap",i.emissiveTexture,mt)),Promise.all(u).then(function(){const l=new a(s);return i.name&&(l.name=i.name),Fr(l,i),t.associations.set(l,{materials:e}),i.extensions&&vi(r,l,i),l})}createUniqueName(e){const t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,r=this.primitiveCache;function i(s){return n[Ge.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,t).then(function(o){return fp(o,s,t)})}const a=[];for(let s=0,o=e.length;s<o;s++){const u=e[s],c=Gb(u),l=r[c];if(l)a.push(l.promise);else{let h;u.extensions&&u.extensions[Ge.KHR_DRACO_MESH_COMPRESSION]?h=i(u):h=fp(new Je,u,t),r[c]={primitive:u,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,s=[];for(let o=0,u=a.length;o<u;o++){const c=a[o].material===void 0?Ob(this.cache):this.getDependency("material",a[o].material);s.push(c)}return s.push(t.loadGeometries(a)),Promise.all(s).then(function(o){const u=o.slice(0,o.length-1),c=o[o.length-1],l=[];for(let d=0,p=c.length;d<p;d++){const v=c[d],b=a[d];let m;const x=u[d];if(b.mode===Tn.TRIANGLES||b.mode===Tn.TRIANGLE_STRIP||b.mode===Tn.TRIANGLE_FAN||b.mode===void 0)m=i.isSkinnedMesh===!0?new fv(v,x):new me(v,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),b.mode===Tn.TRIANGLE_STRIP?m.geometry=up(m.geometry,sd):b.mode===Tn.TRIANGLE_FAN&&(m.geometry=up(m.geometry,Fl));else if(b.mode===Tn.LINES)m=new xv(v,x);else if(b.mode===Tn.LINE_STRIP)m=new dc(v,x);else if(b.mode===Tn.LINE_LOOP)m=new Ev(v,x);else if(b.mode===Tn.POINTS)m=new mc(v,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+b.mode);Object.keys(m.geometry.morphAttributes).length>0&&Hb(m,i),m.name=t.createUniqueName(i.name||"mesh_"+e),Fr(m,i),b.extensions&&vi(r,m,b),t.assignFinalMaterial(m),l.push(m)}for(let d=0,p=l.length;d<p;d++)t.associations.set(l[d],{meshes:e,primitives:d});if(l.length===1)return i.extensions&&vi(r,l[0],i),l[0];const h=new ve;i.extensions&&vi(r,h,i),t.associations.set(h,{meshes:e});for(let d=0,p=l.length;d<p;d++)h.add(l[d]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new sn(Xt.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Xl(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fr(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let r=0,i=t.joints.length;r<i;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){const i=r.pop(),a=r,s=[],o=[];for(let u=0,c=a.length;u<c;u++){const l=a[u];if(l){s.push(l);const h=new Me;i!==null&&h.fromArray(i.array,u*16),o.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[u])}return new gv(s,o)})}loadAnimation(e){const t=this.json,n=this,r=t.animations[e],i=r.name?r.name:"animation_"+e,a=[],s=[],o=[],u=[],c=[];for(let l=0,h=r.channels.length;l<h;l++){const d=r.channels[l],p=r.samplers[d.sampler],v=d.target,b=v.node,m=r.parameters!==void 0?r.parameters[p.input]:p.input,x=r.parameters!==void 0?r.parameters[p.output]:p.output;v.node!==void 0&&(a.push(this.getDependency("node",b)),s.push(this.getDependency("accessor",m)),o.push(this.getDependency("accessor",x)),u.push(p),c.push(v))}return Promise.all([Promise.all(a),Promise.all(s),Promise.all(o),Promise.all(u),Promise.all(c)]).then(function(l){const h=l[0],d=l[1],p=l[2],v=l[3],b=l[4],m=[];for(let x=0,g=h.length;x<g;x++){const f=h[x],E=d[x],y=p[x],_=v[x],F=b[x];if(f===void 0)continue;f.updateMatrix&&f.updateMatrix();const C=n._createAnimationTracks(f,E,y,_,F);if(C)for(let M=0;M<C.length;M++)m.push(C[M])}return new Xv(i,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(i){const a=n._getNodeRef(n.meshCache,r.mesh,i);return r.weights!==void 0&&a.traverse(function(s){if(s.isMesh)for(let o=0,u=r.weights.length;o<u;o++)s.morphTargetInfluences[o]=r.weights[o]}),a})}loadNode(e){const t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],s=r.children||[];for(let u=0,c=s.length;u<c;u++)a.push(n.getDependency("node",s[u]));const o=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([i,Promise.all(a),o]).then(function(u){const c=u[0],l=u[1],h=u[2];h!==null&&c.traverse(function(d){d.isSkinnedMesh&&d.bind(h,Wb)});for(let d=0,p=l.length;d<p;d++)c.add(l[d]);return c})}_loadNodeShallow(e){const t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const i=t.nodes[e],a=i.name?r.createUniqueName(i.name):"",s=[],o=r._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(e)});return o&&s.push(o),i.camera!==void 0&&s.push(r.getDependency("camera",i.camera).then(function(u){return r._getNodeRef(r.cameraCache,i.camera,u)})),r._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(e)}).forEach(function(u){s.push(u)}),this.nodeCache[e]=Promise.all(s).then(function(u){let c;if(i.isBone===!0?c=new M0:u.length>1?c=new ve:u.length===1?c=u[0]:c=new Tt,c!==u[0])for(let l=0,h=u.length;l<h;l++)c.add(u[l]);if(i.name&&(c.userData.name=i.name,c.name=a),Fr(c,i),i.extensions&&vi(n,c,i),i.matrix!==void 0){const l=new Me;l.fromArray(i.matrix),c.applyMatrix4(l)}else i.translation!==void 0&&c.position.fromArray(i.translation),i.rotation!==void 0&&c.quaternion.fromArray(i.rotation),i.scale!==void 0&&c.scale.fromArray(i.scale);return r.associations.has(c)||r.associations.set(c,{}),r.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],r=this,i=new ve;n.name&&(i.name=r.createUniqueName(n.name)),Fr(i,n),n.extensions&&vi(t,i,n);const a=n.nodes||[],s=[];for(let o=0,u=a.length;o<u;o++)s.push(r.getDependency("node",a[o]));return Promise.all(s).then(function(o){for(let c=0,l=o.length;c<l;c++)i.add(o[c]);const u=c=>{const l=new Map;for(const[h,d]of r.associations)(h instanceof qn||h instanceof rn)&&l.set(h,d);return c.traverse(h=>{const d=r.associations.get(h);d!=null&&l.set(h,d)}),l};return r.associations=u(i),i})}_createAnimationTracks(e,t,n,r,i){const a=[],s=e.name?e.name:e.uuid,o=[];qr[i.path]===qr.weights?e.traverse(function(h){h.morphTargetInfluences&&o.push(h.name?h.name:h.uuid)}):o.push(s);let u;switch(qr[i.path]){case qr.weights:u=ha;break;case qr.rotation:u=da;break;case qr.position:case qr.scale:u=fa;break;default:n.itemSize===1?u=ha:u=fa;break}const c=r.interpolation!==void 0?Ub[r.interpolation]:ka,l=this._getArrayFromAccessor(n);for(let h=0,d=o.length;h<d;h++){const p=new u(o[h]+"."+qr[i.path],t.array,l,c);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),a.push(p)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=zc(t.constructor),r=new Float32Array(t.length);for(let i=0,a=t.length;i<a;i++)r[i]=t[i]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const r=this instanceof da?kb:hp;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function qb(e,t,n){const r=t.attributes,i=new Cn;if(r.POSITION!==void 0){const o=n.json.accessors[r.POSITION],u=o.min,c=o.max;if(u!==void 0&&c!==void 0){if(i.set(new A(u[0],u[1],u[2]),new A(c[0],c[1],c[2])),o.normalized){const l=zc(ga[o.componentType]);i.min.multiplyScalar(l),i.max.multiplyScalar(l)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=t.targets;if(a!==void 0){const o=new A,u=new A;for(let c=0,l=a.length;c<l;c++){const h=a[c];if(h.POSITION!==void 0){const d=n.json.accessors[h.POSITION],p=d.min,v=d.max;if(p!==void 0&&v!==void 0){if(u.setX(Math.max(Math.abs(p[0]),Math.abs(v[0]))),u.setY(Math.max(Math.abs(p[1]),Math.abs(v[1]))),u.setZ(Math.max(Math.abs(p[2]),Math.abs(v[2]))),d.normalized){const b=zc(ga[d.componentType]);u.multiplyScalar(b)}o.max(u)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}e.boundingBox=i;const s=new Vn;i.getCenter(s.center),s.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=s}function fp(e,t,n){const r=t.attributes,i=[];function a(s,o){return n.getDependency("accessor",s).then(function(u){e.setAttribute(o,u)})}for(const s in r){const o=kc[s]||s.toLowerCase();o in e.attributes||i.push(a(r[s],o))}if(t.indices!==void 0&&!e.index){const s=n.getDependency("accessor",t.indices).then(function(o){e.setIndex(o)});i.push(s)}return Xe.workingColorSpace!==nn&&"COLOR_0"in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xe.workingColorSpace}" not supported.`),Fr(e,t),qb(e,t,n),Promise.all(i).then(function(){return t.targets!==void 0?zb(e,t.targets,n):e})}var Xb=class extends ic{constructor(){super();const e=new ar;e.deleteAttribute("uv");const t=new Sn({side:ku}),n=new Sn,r=new ip(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const i=new me(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);const a=new me(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const s=new me(e,n);s.position.set(-5.607,-.754,-.758),s.rotation.set(0,.994,0),s.scale.set(1.97,1.534,3.955),this.add(s);const o=new me(e,n);o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),this.add(o);const u=new me(e,n);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);const c=new me(e,n);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);const l=new me(e,n);l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),this.add(l);const h=new me(e,va(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const d=new me(e,va(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const p=new me(e,va(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);const v=new me(e,va(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const b=new me(e,va(20));b.position.set(3.235,11.486,-12.541),b.scale.set(2.5,2,.1),this.add(b);const m=new me(e,va(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}};function va(e){const t=new kt;return t.color.setScalar(e),t}var Kb=(function(){"use strict";var e="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",n=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),r=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(n)?t:e,a,s=WebAssembly.instantiate(o(i),{}).then(function(x){a=x.instance,a.exports.__wasm_call_ctors()});function o(x){for(var g=new Uint8Array(x.length),f=0;f<x.length;++f){var E=x.charCodeAt(f);g[f]=E>96?E-97:E>64?E-39:E+4}for(var y=0,f=0;f<x.length;++f)g[y++]=g[f]<60?r[g[f]]:(g[f]-60)*64+g[++f];return g.buffer.slice(0,y)}function u(x,g,f,E,y,_){var F=a.exports.sbrk,C=f+3&-4,M=F(C*E),k=F(y.length),P=new Uint8Array(a.exports.memory.buffer);P.set(y,k);var S=x(M,f,E,k,y.length);if(S==0&&_&&_(M,C,E),g.set(P.subarray(M,M+f*E)),F(M-F(0)),S!=0)throw new Error("Malformed buffer data: "+S)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},l={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function p(x){var g={object:new Worker(x),pending:0,requests:{}};return g.object.onmessage=function(f){var E=f.data;g.pending-=E.count,g.requests[E.id][E.action](E.value),delete g.requests[E.id]},g}function v(x){for(var g="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(i))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+u.toString()+m.toString(),f=new Blob([g],{type:"text/javascript"}),E=URL.createObjectURL(f),y=0;y<x;++y)h[y]=p(E);URL.revokeObjectURL(E)}function b(x,g,f,E,y){for(var _=h[0],F=1;F<h.length;++F)h[F].pending<_.pending&&(_=h[F]);return new Promise(function(C,M){var k=new Uint8Array(f),P=d++;_.pending+=x,_.requests[P]={resolve:C,reject:M},_.object.postMessage({id:P,count:x,size:g,source:k,mode:E,filter:y},[k.buffer])})}function m(x){s.then(function(){var g=x.data;try{var f=new Uint8Array(g.count*g.size);u(a.exports[g.mode],f,g.count,g.size,g.source,a.exports[g.filter]),self.postMessage({id:g.id,count:g.count,action:"resolve",value:f},[f.buffer])}catch(E){self.postMessage({id:g.id,count:g.count,action:"reject",value:E})}})}return{ready:s,supported:!0,useWorkers:function(x){v(x)},decodeVertexBuffer:function(x,g,f,E,y){u(a.exports.meshopt_decodeVertexBuffer,x,g,f,E,a.exports[c[y]])},decodeIndexBuffer:function(x,g,f,E){u(a.exports.meshopt_decodeIndexBuffer,x,g,f,E)},decodeIndexSequence:function(x,g,f,E){u(a.exports.meshopt_decodeIndexSequence,x,g,f,E)},decodeGltfBuffer:function(x,g,f,E,y,_){u(a.exports[l[y]],x,g,f,E,a.exports[c[_]])},decodeGltfBufferAsync:function(x,g,f,E,y){return h.length>0?b(x,g,f,l[E],c[y]):s.then(function(){var _=new Uint8Array(x*g);return u(a.exports[l[E]],_,x,g,f,a.exports[c[y]]),_})}}})();function ba(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var Dn=[1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1];function Rn(e=1){const t=ba(e),n=new Uint8Array(256);for(let o=0;o<256;o++)n[o]=o;for(let o=255;o>0;o--){const u=Math.floor(t()*(o+1)),c=n[o];n[o]=n[u],n[u]=c}const r=new Uint8Array(512),i=new Uint8Array(512);for(let o=0;o<512;o++)r[o]=n[o&255],i[o]=r[o]%12;const a=1/3,s=1/6;return function(u,c,l){const h=(u+c+l)*a,d=Math.floor(u+h),p=Math.floor(c+h),v=Math.floor(l+h),b=(d+p+v)*s,m=u-d+b,x=c-p+b,g=l-v+b;let f,E,y,_,F,C;m>=x?x>=g?(f=1,E=0,y=0,_=1,F=1,C=0):m>=g?(f=1,E=0,y=0,_=1,F=0,C=1):(f=0,E=0,y=1,_=1,F=0,C=1):x<g?(f=0,E=0,y=1,_=0,F=1,C=1):m<g?(f=0,E=1,y=0,_=0,F=1,C=1):(f=0,E=1,y=0,_=1,F=1,C=0);const M=m-f+s,k=x-E+s,P=g-y+s,S=m-_+2*s,B=x-F+2*s,R=g-C+2*s,L=m-1+3*s,O=x-1+3*s,Y=g-1+3*s,q=d&255,ie=p&255,j=v&255;let ee=0,se,le;return se=.6-m*m-x*x-g*g,se>0&&(le=i[q+r[ie+r[j]]]*3,se*=se,ee+=se*se*(Dn[le]*m+Dn[le+1]*x+Dn[le+2]*g)),se=.6-M*M-k*k-P*P,se>0&&(le=i[q+f+r[ie+E+r[j+y]]]*3,se*=se,ee+=se*se*(Dn[le]*M+Dn[le+1]*k+Dn[le+2]*P)),se=.6-S*S-B*B-R*R,se>0&&(le=i[q+_+r[ie+F+r[j+C]]]*3,se*=se,ee+=se*se*(Dn[le]*S+Dn[le+1]*B+Dn[le+2]*R)),se=.6-L*L-O*O-Y*Y,se>0&&(le=i[q+1+r[ie+1+r[j+1]]]*3,se*=se,ee+=se*se*(Dn[le]*L+Dn[le+1]*O+Dn[le+2]*Y)),32*ee}}function ds(e,t,n,r,i=4,a=2.03,s=.5){let o=1,u=1,c=0,l=0;for(let h=0;h<i;h++)c+=o*e(t*u,n*u,r*u),l+=o,o*=s,u*=a;return c/l}var it=(e,t,n)=>{const r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Xr=(e,t,n)=>Math.min(n,Math.max(t,e)),jo=(e,t,n)=>e+(t-e)*n,mp=[{id:"emperor",heading:0,view:[0,38],model:"emperor",hd:"emperor-detail",kind:"building",scale:3.2,bounds:[.36,1,.36],level:1,name:"法兰克福",nameDe:"Frankfurt am Main",role:"歌德",poetDe:"Johann Wolfgang von Goethe",poetYears:"1749–1832",poem:"textgrid.poem.54997",mode:"read",stamp:"序",note:"1749 年，歌德生于此城的鹿沟街。",lat:50.11,lon:8.68,geo:"美因河畔的自由市，帝国加冕地",category:"第 1 关 · 读",title:"读到末行",description:"法兰克福是这条诗路的起点。读完末行，第一枚印章落下。"},{id:"scholar",heading:69,view:[0,32],model:"scholar",hd:"scholar-detail",kind:"building",scale:3.2,bounds:[.36,1,.36],level:2,name:"海德堡",nameDe:"Heidelberg",role:"艾兴多夫",poetDe:"Joseph von Eichendorff",poetYears:"1788–1857",poem:"textgrid.poem.59318",mode:"reflect",stamp:"城",note:"1807 至 1808 年，艾兴多夫在此城求学。",lat:49.41,lon:8.71,geo:"内卡河畔的大学城",category:"第 2 关 · 阅读回响",title:"冬日的回忆",description:"读完这首诗，选择最触动你的阅读感受。"},{id:"survivor",heading:-35,view:[0,28],model:"survivor",hd:"survivor-detail",kind:"building",scale:3.2,bounds:[.36,1,.36],level:3,name:"马尔巴赫",nameDe:"Marbach am Neckar",role:"席勒",poetDe:"Friedrich Schiller",poetYears:"1759–1805",poem:"textgrid.poem.26774",mode:"reflect",stamp:"塔",note:"1759 年，席勒生于此城。",lat:48.94,lon:9.26,geo:"内卡河畔的小城，今有席勒档案馆",category:"第 3 关 · 阅读回响",title:"理想与自由",description:"从不同角度阅读席勒描绘的理想。"},{id:"director",heading:-21,view:[15,32],model:"director",hd:"director-detail",kind:"building",scale:3.2,bounds:[.36,1,.36],level:4,name:"杜塞尔多夫",nameDe:"Düsseldorf",role:"海涅",poetDe:"Heinrich Heine",poetYears:"1797–1856",poem:"textgrid.poem.35004",mode:"read",stamp:"剑",note:"1797 年，海涅生于此城。",lat:51.23,lon:6.78,geo:"莱茵河畔的商埠",category:"第 4 关 · 读",title:"读到末行",description:"莱茵河畔的抒情短诗，一行一行读下去。"},{id:"drama_lead",heading:21,view:[8,40],model:"drama_lead",hd:"drama_lead-detail",kind:"building",scale:3.2,bounds:[.36,1,.36],level:5,name:"图宾根",nameDe:"Tübingen",role:"荷尔德林",poetDe:"Friedrich Hölderlin",poetYears:"1770–1843",poem:"textgrid.poem.67031",mode:"reflect",stamp:"琴",note:"1788 至 1793 年，荷尔德林在此城的神学院求学。",lat:48.52,lon:9.05,geo:"内卡河上游的大学城",category:"第 5 关 · 阅读回响",title:"夜行者的声音",description:"感受夜色中交织的情绪。"},{id:"designer",heading:-69,view:[0,30],model:"designer",hd:"designer-detail",kind:"building",scale:3.2,bounds:[.36,1,.36],level:6,name:"胡苏姆",nameDe:"Husum",role:"施托姆",poetDe:"Theodor Storm",poetYears:"1817–1888",poem:"dta.poem.8175",mode:"reflect",stamp:"芦",note:"1817 年，施托姆生于此城。",lat:54.48,lon:9.05,geo:"北海边的堤岸小城",category:"第 6 关 · 阅读回响",title:"闲暇的美好",description:"选择你最想停留的诗中画面。"},{id:"phone_steward",heading:-173,view:[0,25],model:"phone_steward",hd:"phone_steward-detail",kind:"building",scale:3.2,bounds:[.36,1,.36],level:7,name:"施韦因富特",nameDe:"Schweinfurt",role:"吕克特",poetDe:"Friedrich Rückert",poetYears:"1788–1866",poem:"textgrid.poem.47004",mode:"read",stamp:"春",note:"1788 年，吕克特生于此城。",lat:50.05,lon:10.23,geo:"美因河畔的旧帝国城市",category:"第 7 关 · 读",title:"读到末行",description:"一首写给爱人的诗，读到最后一行。"},{id:"programmer",heading:35,view:[15,35],model:"programmer",hd:"programmer-detail",kind:"building",scale:3.2,bounds:[.36,1,.36],level:8,name:"法勒斯莱本",nameDe:"Fallersleben",role:"霍夫曼·冯·法勒斯莱本",poetDe:"August Heinrich Hoffmann von Fallersleben",poetYears:"1798–1874",poem:"textgrid.poem.43496",mode:"reflect",stamp:"歌",note:"1798 年，霍夫曼·冯·法勒斯莱本生于此城。",lat:52.42,lon:10.72,geo:"下萨克森的小镇",category:"第 8 关 · 阅读回响",title:"春天的消息",description:"感受布谷鸟歌声中的盼望。"},{id:"curator",heading:173,view:[12,48],model:"curator",hd:"curator-detail",kind:"building",scale:3.2,bounds:[.36,1,.36],level:9,name:"柏林",nameDe:"Berlin",role:"冯塔纳",poetDe:"Theodor Fontane",poetYears:"1819–1898",poem:"textgrid.poem.48183",mode:"reflect",stamp:"园",note:"1844 年起，冯塔纳长居此城。",lat:52.52,lon:13.4,geo:"施普雷河畔的都城",category:"第 9 关 · 阅读回响",title:"花园里的相遇",description:"留住令你印象最深的一个画面。"},{id:"wizard",heading:-77,view:[0,25],model:"wizard",hd:"wizard-detail",kind:"building",scale:3.2,bounds:[.36,1,.36],level:10,name:"苏黎世",nameDe:"Zürich",role:"凯勒",poetDe:"Gottfried Keller",poetYears:"1819–1890",poem:"textgrid.poem.50727",mode:"read",stamp:"湖",note:"1819 年，凯勒生于此城。",lat:47.37,lon:8.54,geo:"苏黎世湖畔的城邦",category:"第 10 关 · 读",title:"读到末行",description:"湖上的春天，读到末行。"},{id:"racer",heading:60,view:[24,32],model:"racer",hd:"racer-detail",kind:"building",scale:3.2,bounds:[.36,1,.36],level:11,name:"维也纳",nameDe:"Wien",role:"格里尔帕策",poetDe:"Franz Grillparzer",poetYears:"1791–1872",poem:"textgrid.poem.44286",mode:"reflect",stamp:"夜",note:"1791 年，格里尔帕策生于此城。",lat:48.21,lon:16.37,geo:"多瑙河畔的帝国都城",category:"第 11 关 · 阅读回响",title:"寓言里的友谊",description:"从故事和结尾警句中选择你的阅读角度。"},{id:"planner",heading:77,view:[0,30],model:"planner",hd:"planner-detail",kind:"building",scale:3.2,bounds:[.36,1,.36],level:12,name:"布雷斯劳",nameDe:"Breslau",role:"西勒修斯",poetDe:"Angelus Silesius",poetYears:"1624–1677",poem:"textgrid.poem.32014",mode:"pair",stamp:"珠",note:"1624 年，西勒修斯生于此城；此地今属波兰，名弗罗茨瓦夫。",lat:51.11,lon:17.03,geo:"奥得河畔的城，今属波兰",category:"第 12 关 · 对照",title:"两首四行警句对读",description:"两首四行警句并置，读完落最后一枚印章。"}],Yb={"textgrid.poem.54997":["textgrid.poem.54998","textgrid.poem.55000"],"textgrid.poem.59318":["textgrid.poem.59373","textgrid.poem.59386"],"textgrid.poem.26774":["textgrid.poem.26655","textgrid.poem.26659"],"textgrid.poem.35004":["textgrid.poem.35003","textgrid.poem.35002"],"textgrid.poem.67031":["textgrid.poem.67029","textgrid.poem.67030"],"dta.poem.8175":["dta.poem.8146","dta.poem.8147"],"textgrid.poem.47004":["textgrid.poem.46505","textgrid.poem.46506"],"textgrid.poem.43496":["textgrid.poem.43494","textgrid.poem.43495"],"textgrid.poem.48183":["textgrid.poem.48181","textgrid.poem.48182"],"textgrid.poem.50727":["textgrid.poem.50814","textgrid.poem.50816"],"textgrid.poem.44286":["textgrid.poem.44283","textgrid.poem.44284"],"textgrid.poem.32014":["textgrid.poem.31774","textgrid.poem.31775"]},gp={"textgrid.poem.32014":"textgrid.poem.32156"},ke=10,Jb=.3,qo=.14,cr=.26,Zb=.72,Qb=Rn(11),$b=Rn(67),e5=Rn(83),t5=Rn(23),n5=Rn(37),r5=Rn(51),i5=new A(0,1,0),vp=new A(1,0,0);function xa(e,t=i5){let n=t.clone().addScaledVector(e,-t.dot(e));n.lengthSq()<1e-4&&(n=vp.clone().addScaledVector(e,-vp.dot(e))),n.normalize();const r=new A().crossVectors(e,n).normalize();return{n:e.clone(),f:n,r}}function Kr(e,t,n){return e.clone().multiplyScalar(Math.cos(n)).addScaledVector(t,Math.sin(n)).normalize()}var Kt=(e,t)=>Math.acos(Xr(e.dot(t),-1,1));function a5(e,t,n){const r=new A().crossVectors(t,n),i=r.length();if(i<1e-9)return Kt(e,t);r.divideScalar(i);const a=e.dot(r),s=e.clone().addScaledVector(r,-a);if(s.lengthSq()>1e-12){s.normalize();const o=Kt(t,n);if(Kt(t,s)<=o+1e-9&&Kt(s,n)<=o+1e-9)return Math.asin(Xr(Math.abs(a),0,1))}return Math.min(Kt(e,t),Kt(e,n))}var Bn=(1+Math.sqrt(5))/2,s5=[[-1,Bn,0],[1,Bn,0],[-1,-Bn,0],[1,-Bn,0],[0,-1,Bn],[0,1,Bn],[0,-1,-Bn],[0,1,-Bn],[Bn,0,-1],[Bn,0,1],[-Bn,0,-1],[-Bn,0,1]],o5=new lt().setFromEuler(new br(.42,.31,.17)),un=s5.map(e=>new A(...e).normalize().applyQuaternion(o5)),Hc=(e,t)=>Kt(un[e],un[t])<1.2,Gc=[];for(let e=0;e<12;e++)for(let t=e+1;t<12;t++)Hc(e,t)&&Gc.push([e,t]);var Vc=[];for(const[e,t]of Gc)for(let n=t+1;n<12;n++)Hc(e,n)&&Hc(t,n)&&Vc.push({ids:[e,t,n],c:un[e].clone().add(un[t]).add(un[n]).normalize()});var Wc=0,u5=un.findIndex(e=>e.dot(un[Wc])<-.99),bp=xa(un[Wc]),l5=Vc.filter(e=>!e.ids.includes(Wc)&&!e.ids.includes(u5)).map(e=>({...e,az:Math.atan2(e.c.dot(bp.f),e.c.dot(bp.r))})).sort((e,t)=>e.az-t.az),c5=l5.slice(2,7),ps=c5.map(e=>e.c.clone()),xp=.27,Xo=ps.slice(1).map((e,t)=>Kt(ps[t],e)),h5=Xo.reduce((e,t)=>e+t,0);function Ep(e){let t=1/0,n=0;for(let r=0;r<ps.length-1;r++){const i=ps[r],a=ps[r+1],s=a5(e,i,a),o=Xr(Kt(i,e)*Math.cos(s)/Math.max(1e-6,Xo[r]),0,1),u=(n+o*Xo[r])/h5,c=xp*(.45*Math.sin(Math.PI*u));t=Math.min(t,s-c),n+=Xo[r]}return t}var fs=[5,11,2,10,6,7,0,1,8,3,4,9],jc={};mp.forEach((e,t)=>{jc[e.id]=fs[t%fs.length]});var d5=[fs[0],fs[1],fs[2]],p5=1.3,Se=mp.map(e=>{const t=e.scale*p5,n=un[jc[e.id]].clone(),r=xa(n);r.f.applyAxisAngle(n,Xt.degToRad(e.heading)),r.r.crossVectors(n,r.f).normalize();const[i,,a]=e.bounds,s=Math.hypot(i,a)*t/ke,o=a*t/ke,u=e.kind==="building"?s*.97:s+.03,c=(e.kind==="building"?Math.max(u,o+.04):o+.06)+.035,l=r.f.clone().applyAxisAngle(n,e.kind==="building"?.62:.85),h=Kr(n,l,c),d=e.kind==="building"?Math.max(i,a)*t/ke+.02:u;return{...e,scale:t,vertex:jc[e.id],n,frame:r,core:u,clearR:d,standAng:c,standDir:l,stand:h,footprint:2*i*t*(2*a*t)}}),T6=Object.fromEntries(Se.map(e=>[e.id,e])),_p=Object.fromEntries(Se.map((e,t)=>[e.vertex,t])),qc=Vc.filter(e=>e.ids.every(t=>!d5.includes(t))).map(e=>({...e,sd:Ep(e.c)})).filter(e=>e.sd>.5).sort((e,t)=>t.sd-e.sd),yp=[qc[0]],Fp=qc.find(e=>Kt(e.c,qc[0].c)>1&&e.sd>.55);Fp&&yp.push(Fp);var ms=yp.map((e,t)=>({c:e.c.clone(),frame:xa(e.c),base:t===0?.125:.1,seed:t*1.7})),D6=ms[0];function f5(e,t){const n=e.seed;return e.base*(1+.2*Math.sin(3*t+.7+n)+.11*Math.sin(5*t+2.1+n*2)+.06*Math.sin(8*t+.3+n))}var m5=Math.cos(.45);function ln(e){let t={u:99,phi:0,a:9,lake:null};for(const n of ms){if(e.dot(n.c)<m5)continue;const r=Kt(e,n.c),i=Math.atan2(e.dot(n.frame.f),e.dot(n.frame.r)),a=1+.04*r5(e.x*9,e.y*9,e.z*9),s=r/(f5(n,i)*a);s<t.u&&(t={u:s,phi:i,a:r,lake:n})}return t}function g5(e){const t=[],n=Math.PI*(3-Math.sqrt(5));for(let r=0;r<e;r++){const i=1-(r+.5)*2/e,a=Math.sqrt(1-i*i),s=r*n;t.push(new A(Math.cos(s)*a,i,Math.sin(s)*a))}return t}var v5=Math.cos(.5),Xc=.046,Kc=null,b5=(()=>{const e=[];for(let t=0;t<Se.length;t++){const n=Se[t].n,r=Se[(t+1)%Se.length].n,i=new A().crossVectors(n,r);if(i.lengthSq()<1e-8)continue;i.normalize();const a=n.clone().add(r).normalize(),s=new A().crossVectors(i,a).normalize();e.push({k:i,c:a,r:s,len:Kt(n,r)*.5})}return e})();function x5(e){let t=0;for(const n of b5){const r=Math.abs(Math.asin(Xr(e.dot(n.k),-1,1)));if(r>Xc)continue;const i=Math.atan2(e.dot(n.r),e.dot(n.c));Math.abs(i)>n.len+.16||(t=Math.max(t,1-it(Xc*.35,Xc,r)))}return t}function gs(e){const t=.075*ds(Qb,e.x*2.2+3.1,e.y*2.2-1.7,e.z*2.2+.4,3)+.018*ds(n5,e.x*6,e.y*6,e.z*6,2);let n=Ep(e)-xp+t;for(const r of Se){const i=e.dot(r.n);i>v5&&(n+=.25*it(.5,.2,Math.acos(Math.min(1,i))))}return n}var Ko=(()=>{const e=g5(24e3).map(gs).sort((t,n)=>t-n);return e[Math.floor(e.length*Jb)]})(),E5=[0,1,2,3,4].map(e=>{const t=e/5*Math.PI*2+.4,n=new A(Math.cos(t)*.62,e%2?.72:-.66,Math.sin(t)*.62).normalize();return{centre:n,frame:xa(n),width:[.57,.64,.6,.69,.55][e],stretch:[1.2,.85,1.35,1,1.1][e],height:[1,.9,1.12,.92,1.04][e]}});function Ap(e){let t=0;for(const{centre:r,frame:i,width:a,stretch:s,height:o}of E5){const u=e.dot(r);if(u<=0)continue;const c=Math.atan2(e.dot(i.r),u)/(a*s);if(Math.abs(c)>=1)continue;const l=Math.atan2(e.dot(i.f),u)/a;if(Math.abs(l)>=1)continue;const h=Math.max(0,1-Math.hypot(c,l));t=Math.max(t,o*h*h*(3-2*h))}if(t===0)return 0;const n=ds($b,e.x*1.4,e.y*1.4,e.z*1.4,1);return Xr(t*(.35+1.25*it(-.25,.35,n)),0,1.35)}function _5(e,t){const n=t-Ko;if(n<0)return-1.2*(1-Math.exp(n/.07));const r=.085*it(0,.045,n),i=.03*ds(e5,e.x*1.1+2,e.y*1.1,e.z*1.1-1,2)*it(.02,.2,n),a=Ap(e)*it(.02,.2,n),s=ds(t5,e.x*1.65+7,e.y*1.65,e.z*1.65-4,2),o=Zb*a*(.6+.65*Xr(s+.45,0,1));return r+i+o}function zt(e){const t=gs(e);let n=_5(e,t);const r=ln(e);if(r.u<2.2){const a=Math.max(n,cr+.05+.04*it(1,2,r.u)),s=cr-.2*Math.pow(Xr(1-r.u*r.u,0,1),.8)+.025*it(.75,1,r.u),o=r.u<1?s:jo(cr+.025,a,it(1,1.55,r.u));n=jo(o,n,it(1.6,2.2,r.u))}const i=x5(e);if(i>0&&(n=Math.max(n,.105*i)),Kc&&n<.105&&r.u>1.6){const{dist:a}=Kc.nearest(e,.048);n=Math.max(n,jo(n,.105,1-it(.023,.048,a)))}for(const a of Se){const s=a.kind==="building"?.19:.15;if(e.dot(a.n)<Math.cos(a.core+s))continue;const o=Kt(e,a.n),u=(ke+qo)/Math.cos(Math.min(o,a.core))-ke;n=jo(u,n,it(a.core,a.core+s,o))}return n}function Mp(e){return Ap(e)}function Cp(e){return gs(e)-Ko}function y5(e,t){for(let n=.12;n<.9;n+=.04){const r=un[e].clone().lerp(un[t],n).normalize();if(gs(r)-Ko<.05||ln(r).u<1.9)return!1}return!0}var F5=Gc.filter(([e,t])=>y5(e,t));function A5(){const e=([s,o])=>{let u=1/0;for(let c=.15;c<.9;c+=.1)u=Math.min(u,gs(un[s].clone().lerp(un[o],c).normalize())-Ko);return u},t=F5.map(s=>({e:s,m:e(s)})).sort((s,o)=>o.m-s.m),n=un.map((s,o)=>o),r=s=>n[s]===s?s:n[s]=r(n[s]),i=un.map(()=>0),a=[];for(const s of[2,3,5])for(const{e:[o,u]}of t){if(a.length===11)break;i[o]>=s||i[u]>=s||r(o)===r(u)||(n[r(o)]=r(u),i[o]++,i[u]++,a.push([o,u]))}return a}var Yc=A5(),R6={edges:Yc.length,connected:Yc.length===11},M5=Yc.map(([e,t])=>[_p[e],_p[t]]);function Jc(e){for(const t of Se){const n=t.core+.025;if(Kt(e,t.n)<n){let i=e.clone().addScaledVector(t.n,-e.dot(t.n));i.lengthSq()<1e-8&&(i=t.frame.r.clone()),i.normalize(),e.copy(Kr(t.n,i,n))}}return e}function wp(e,t,n=.02){const r=Kt(e,t),i=Math.max(2,Math.ceil(r/n)),a=[];for(let s=0;s<=i;s++){const o=s/i,u=Math.sin(r)||1e-6;a.push(e.clone().multiplyScalar(Math.sin((1-o)*r)/u).add(t.clone().multiplyScalar(Math.sin(o*r)/u)).normalize())}return a}function C5(e){for(let t=0;t<6;t++)for(let n=1;n<e.length-1;n++){const r=e[n-1].clone().add(e[n+1]).multiplyScalar(.5).normalize();e[n].lerp(r,.5).normalize(),Jc(e[n])}return e}function w5(e,t){const n=e.length;return e.map((r,i)=>{if(i===0||i===n-1)return r;const a=i/(n-1),s=e[Math.min(n-1,i+1)],o=e[Math.max(0,i-1)],u=s.clone().sub(o),c=new A().crossVectors(r,u).normalize(),l=.03*Math.sin(a*Math.PI)*Math.sin(a*Math.PI*2+t);return Jc(r.clone().addScaledVector(c,l).normalize())})}var Sp=M5.map(([e,t],n)=>{const r=wp(Se[e].stand,Se[t].stand).map((i,a,s)=>a===0||a===s.length-1?i:Jc(i));return{i:e,j:t,pts:w5(C5(r),n*1.3)}}),vs=class{constructor(e=.06){this.cell=e,this.map=new Map}key(e,t,n){return(Math.floor(e/this.cell)+64<<14)+(Math.floor(t/this.cell)+64<<7)+(Math.floor(n/this.cell)+64)}add(e,t){const n=this.key(e.x,e.y,e.z);this.map.has(n)||this.map.set(n,[]),this.map.get(n).push({p:e,data:t})}nearest(e,t){const n=this.cell,r=Math.ceil(t/n),i=Math.floor(e.x/n),a=Math.floor(e.y/n),s=Math.floor(e.z/n);let o=t,u=null;for(let c=i-r;c<=i+r;c++)for(let l=a-r;l<=a+r;l++)for(let h=s-r;h<=s+r;h++){const d=this.map.get((c+64<<14)+(l+64<<7)+(h+64));if(d)for(const p of d){const v=p.p.distanceTo(e);v<o&&(o=v,u=p)}}return{dist:o,item:u}}},Zc=new vs(.05);for(const e of Sp)for(const t of e.pts)Zc.add(t,e);var Tp=new vs(.05);for(const{pts:e}of Sp)for(let t=1;t<e.length;t++)for(const n of wp(e[t-1],e[t],.008))ln(n).u>1.6&&zt(n)<.09&&Tp.add(n,!0);Kc=Tp;function S5(e,t=!1){let n=1/0,r=null;for(const i of Se){const a=Kt(e,i.n)-(t?i.clearR:i.core);a<n&&(n=a,r=i)}return{gap:n,site:r}}var Ea=`
float pHash13(vec3 p){ p = fract(p*0.1031); p += dot(p, p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float pHash21(vec2 p){ vec3 q = fract(vec3(p.xyx)*0.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float pNoise3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(pHash13(i),pHash13(i+vec3(1,0,0)),f.x),mix(pHash13(i+vec3(0,1,0)),pHash13(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(pHash13(i+vec3(0,0,1)),pHash13(i+vec3(1,0,1)),f.x),mix(pHash13(i+vec3(0,1,1)),pHash13(i+vec3(1,1,1)),f.x),f.y),f.z); }
float pNoise2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(pHash21(i),pHash21(i+vec2(1,0)),f.x),mix(pHash21(i+vec2(0,1)),pHash21(i+vec2(1,1)),f.x),f.y); }
`,Dp=`
vec3 pBump(vec3 surfPos, vec3 surfNorm, vec2 dHdxy, float faceDir){
  vec3 sx = normalize(dFdx(surfPos)); vec3 sy = normalize(dFdy(surfPos));
  vec3 r1 = cross(sy, surfNorm); vec3 r2 = cross(surfNorm, sx);
  float det = dot(sx, r1) * faceDir;
  vec3 grad = sign(det) * (dHdxy.x * r1 + dHdxy.y * r2);
  return normalize(abs(det) * surfNorm - grad);
}
`,Qc=Rn(71),cn=e=>new xe(e),$t={deep:cn(3701396),shelf:cn(6335938),shallow:cn(10668490),wetSand:cn(12224881),sand:cn(13736811),grassA:cn(10596714),grassB:cn(8689225),grassC:cn(6584644),hill:cn(5597250),rock:cn(12169378),path:cn(13016683),plaza:cn(15058071),paving:cn(12494486),lakeBed:cn(9486274),dryGrass:cn(11838057)},Pn=(1+Math.sqrt(5))/2,Ar=[-1,Pn,0,1,Pn,0,-1,-Pn,0,1,-Pn,0,0,-1,Pn,0,1,Pn,0,-1,-Pn,0,1,-Pn,Pn,0,-1,Pn,0,1,-Pn,0,-1,-Pn,0,1],Yo=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];function T5(e=1){const t=e+1,n=[],r=[],i=new Map,a=(o,u,c)=>{const l=~~(o*1e5+.5)+","+~~(u*1e5+.5)+","+~~(c*1e5+.5);let h=i.get(l);return h===void 0&&(h=n.length/3,i.set(l,h),n.push(o,u,c)),h};for(let o=0;o<Yo.length;o+=3){const u=Yo[o]*3,c=Yo[o+1]*3,l=Yo[o+2]*3,h=Ar[u],d=Ar[u+1],p=Ar[u+2],v=Ar[c],b=Ar[c+1],m=Ar[c+2],x=Ar[l],g=Ar[l+1],f=Ar[l+2],E=[];for(let y=0;y<=t;y++){const _=y/t,F=t-y,C=h+(x-h)*_,M=d+(g-d)*_,k=p+(f-p)*_,P=v+(x-v)*_,S=b+(g-b)*_,B=m+(f-m)*_,R=[];for(let L=0;L<=F;L++){const O=F?L/F:0;let Y=C+(P-C)*O,q=M+(S-M)*O,ie=k+(B-k)*O;const j=1/(Math.sqrt(Y*Y+q*q+ie*ie)||1);R.push(a(Math.fround(Y*j),Math.fround(q*j),Math.fround(ie*j)))}E.push(R)}for(let y=0;y<t;y++)for(let _=0;_<2*(t-y)-1;_++){const F=_>>1;_%2===0?r.push(E[y][F+1],E[y+1][F],E[y][F]):r.push(E[y][F+1],E[y+1][F+1],E[y+1][F])}}const s=new Je;return s.setAttribute("position",new et(new Float32Array(n),3)),s.setIndex(r),s}function D5(e=92){const t=T5(e),n=t.attributes.position,r=n.count,i=new Float32Array(r),a=new A;for(let m=0;m<r;m++){a.fromBufferAttribute(n,m).normalize();const x=zt(a);i[m]=x,n.setXYZ(m,a.x*(ke+x),a.y*(ke+x),a.z*(ke+x))}t.computeVertexNormals();const s=t.attributes.normal,o=new Float32Array(r*3),u=new Float32Array(r*4),c=new Float32Array(r),l=new xe,h=new A,d=Se.map(m=>({site:m,cosLimit:Math.cos(m.core+.02)}));for(let m=0;m<r;m++){a.fromBufferAttribute(n,m).normalize(),h.fromBufferAttribute(s,m);const x=i[m],g=1-Xr(h.dot(a),0,1),f=Qc(a.x*1.05,a.y*1.05,a.z*1.05),E=Qc(a.x*4+5,a.y*4,a.z*4),y=Cp(a),_=ln(a);let F=0,C=0,M=0,k=0,P=0;if(x<0)l.copy($t.shallow).lerp($t.shelf,it(.02,.35,-x)).lerp($t.deep,it(.3,1.2,-x)),P=1-it(-.02,0,x);else{if(l.copy($t.grassB).lerp($t.grassA,it(-.02,.4,f)*.75).lerp($t.grassC,(1-it(-.42,-.12,f))*.5),l.lerp($t.hill,it(.65,1.35,x)*.2),x>.1){const S=it(.35,.65,Qc(a.x*1.1+11,a.y*1.1,a.z*1.1-6))*(1-it(.35,.7,Mp(a)));l.lerp($t.dryGrass,S*.12)}C=1-it(.012,.05,y+.008*E),P=1-it(0,.014,y),k=it(.2,.42,g)*.85}if(_.u<1.6&&(_.u<1?l.copy($t.lakeBed).lerp($t.shelf,it(.6,0,_.u)*.45):(C=Math.max(C,1-it(1.08,1.42,_.u)),P=Math.max(P,1-it(1,1.1,_.u)),k=0)),x>.02){const S=Zc.nearest(a,.05);S.item&&(F=1-it(.008,.032+.004*E,S.dist))}for(const{site:S,cosLimit:B}of d){if(a.dot(S.n)<B)continue;const R=Kt(a,S.n);if(R<S.core+.02){const L=1-it(S.core-.03,S.core+.015,R);S.kind==="building"?M=Math.max(M,L):l.lerp($t.plaza,L*.9)}}o.set([l.r,l.g,l.b],m*3),u.set([F,C,M,k],m*4),c[m]=P}t.setAttribute("color",new et(o,3)),t.setAttribute("aField",new et(u,4)),t.setAttribute("aWet",new et(c,1)),t.computeBoundingSphere();const p=new Sn({vertexColors:!0,roughness:.92,metalness:0,envMapIntensity:.35}),v={uTime:{value:0},uPath:{value:$t.path},uSand:{value:$t.sand},uWetSand:{value:$t.wetSand},uRock:{value:$t.rock},uPaving:{value:$t.paving}};p.onBeforeCompile=m=>{Object.assign(m.uniforms,v),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aField; attribute float aWet; varying vec3 vObjPos; varying vec4 vField; varying float vWet; varying float vN1;
${Ea}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vObjPos = position; vField = aField; vWet = aWet; vN1 = pNoise3(position*2.7);`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vObjPos; varying vec4 vField; varying float vWet; varying float vN1;
uniform float uTime; uniform vec3 uPath; uniform vec3 uSand; uniform vec3 uWetSand; uniform vec3 uRock; uniform vec3 uPaving;
${Ea}
${Dp}
`).replace("#include <color_fragment>",`#include <color_fragment>
float tHgt = length(vObjPos) - ${ke.toFixed(1)};
float tPx = max(length(fwidth(vObjPos)), 1e-5);
float tN1 = vN1;
float tN2 = pNoise3(vObjPos*9.0 + 11.0);
float tN3 = pNoise3(vObjPos*31.0);
float tN4 = pNoise3(vObjPos*83.0);
// each octave fades out before it can alias at a distance
float tF2 = 1.0 - smoothstep(0.25, 0.70, tPx*9.0);
float tF3 = 1.0 - smoothstep(0.25, 0.70, tPx*31.0);
float tF4 = 1.0 - smoothstep(0.25, 0.70, tPx*83.0);
float tEdge = (tN3 - 0.5)*0.30*tF3 + (tN4 - 0.5)*0.16*tF4 + (tN2 - 0.5)*0.08*tF2;
float tPath = smoothstep(0.24, 0.69, vField.x + tEdge*1.2 + (tN1-0.5)*0.19);
float tSand = smoothstep(0.38, 0.62, vField.y + tEdge);
float tRock = smoothstep(0.30, 0.80, vField.w + tEdge);
float tPlaza = smoothstep(0.38, 0.60, vField.z + tEdge*0.6);
vec3 tBase = diffuseColor.rgb;
// meadows: broad light and shade, then fine grain
tBase *= 0.88 + 0.24*tN1;
tBase *= mix(1.0, 0.94 + 0.12*tN2, tF2);
tBase = mix(tBase, tBase*vec3(1.12, 1.06, 0.84), smoothstep(0.52, 0.86, tN2)*0.5*tF2);
tBase = mix(tBase, tBase*vec3(0.84, 0.96, 1.08), smoothstep(0.48, 0.16, tN2)*0.4*tF2);
vec3 tCol = mix(tBase, uRock*(0.86 + 0.28*tN3), tRock);
tCol = mix(tCol, uSand*(0.94 + 0.12*tN3), tSand);
tCol = mix(tCol, uWetSand, clamp(vWet, 0.0, 1.0));
// cobbled plaza: staggered setts with dark joints, faded out before they can alias
vec3 tAn = abs(normalize(vObjPos));
vec2 tPc = (tAn.y > tAn.x && tAn.y > tAn.z) ? vObjPos.xz : (tAn.x > tAn.z ? vObjPos.zy : vObjPos.xy);
vec2 tCq = tPc / 0.085; tCq.x += 0.5 * mod(floor(tCq.y), 2.0);
vec2 tCf = fract(tCq);
float tCfade = 1.0 - smoothstep(0.010, 0.030, tPx);
float tCj = (1.0 - smoothstep(0.03, 0.11, min(min(tCf.x, 1.0 - tCf.x), min(tCf.y, 1.0 - tCf.y)))) * tCfade;
float tCt = pHash21(floor(tCq) + 7.0);
vec3 tPav = uPaving * (0.90 + 0.16 * tCt * tCfade) * (0.93 + 0.14 * tN3);
tPav *= 1.0 - 0.30 * tCj;
tPav = mix(tPav, tPav * vec3(0.80, 0.90, 0.84), smoothstep(0.55, 0.85, tN2) * 0.6);     // mossy patches
tCol = mix(tCol, tPav, tPlaza);
float tRim = smoothstep(0.06, 0.40, vField.x + tEdge*0.7) * (1.0 - tPath);
tCol *= 1.0 - 0.13*tRim;
// A worn dirt track with intermittent, irregular flush-set flagstones.
float pavingRelief = 0.0;
if (tPath > 0.0) {
  float grain = (tN3-0.5)*0.23*tF3 + (tN4-0.5)*0.18*tF4;
  vec3 dirt = uPath * (0.86 + 0.26*tN1 + grain);
  dirt *= mix(0.80,1.04,smoothstep(0.34,0.94,vField.x));
  float closeUp = 1.0 - smoothstep(0.022,0.072,tPx);
  if (closeUp>0.0) {
    vec2 uv = tPc*vec2(5.2,6.4) + (tN3-0.5)*0.055;
    vec2 cell = floor(uv);
    float first = 10.0, second = 10.0, seed = 0.0;
    for (int iy=-1; iy<=1; ++iy) for (int ix=-1; ix<=1; ++ix) {
      vec2 id = cell + vec2(float(ix),float(iy));
      vec2 center = id+0.18+0.64*vec2(pHash21(id),pHash21(id+18.24));
      float dist = length(uv-center);
      if (dist<first) {
        second=first; first=dist; seed=pHash21(id+7.38);
      } else second=min(dist,second);
    }
    float edge = second-first;
    float stones = smoothstep(0.38,0.64,pNoise3(vObjPos*1.34+6.8)+0.32*(seed-0.5));
    stones *= closeUp * smoothstep(0.47,0.84,vField.x+0.16*(seed-0.5));
    float face = smoothstep(0.022,0.082+tPx*3.0,edge);
    vec3 rock = mix(vec3(0.35,0.28,0.195),vec3(0.64,0.50,0.335),seed);
    rock *= 0.95 + grain + 0.12*smoothstep(0.11,0.23,edge);
    dirt = mix(dirt, mix(dirt*0.54,rock,face),stones);
    pavingRelief = stones*(face-0.22);
  }
  tCol = mix(tCol,dirt,tPath);
}
tCol *= 1.0 + (tN4 - 0.5)*0.10*tF4*(1.0 - tPath);
diffuseColor.rgb = tCol;
if (tHgt < 0.0) {
  // soft dappled caustics on the shallow sea floor
  vec3 q = vObjPos*2.6 + vec3(uTime*0.25, -uTime*0.18, uTime*0.12);
  float c = abs(pNoise3(q) - pNoise3(q*1.7 + 3.1));
  float caust = pow(1.0 - clamp(c*3.0, 0.0, 1.0), 4.0);
  diffuseColor.rgb += caust * 0.22 * (1.0 - smoothstep(0.0, 0.45, -tHgt));
}
`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{
  float tH = (tN3 - 0.5)*0.9*tF3 + (tN4 - 0.5)*0.55*tF4;
  tH += tPath * (tN4 - 0.5)*0.9*tF4;
  tH += pavingRelief*0.7 - tRim * 0.35;
  vec2 tDH = vec2(dFdx(tH), dFdy(tH)) * (2.2 * 0.006 / tPx);
  normal = pBump(-vViewPosition, normal, tDH, faceDirection);
}
`).replace("#include <opaque_fragment>",`{
  vec3 tView = normalize(vViewPosition);
  float tRimS = pow(1.0 - clamp(dot(normal, tView), 0.0, 1.0), 2.2);
  outgoingLight += diffuseColor.rgb * vec3(1.04, 1.0, 0.86) * (0.030 + 0.085 * tRimS);
}
#include <opaque_fragment>`)};const b=new me(t,p);return b.receiveShadow=!0,b.name="terrain",{mesh:b,uniforms:v,heights:i}}function R5(e=512){const t=new Float32Array(e*e),n=new Float64Array(t.length);for(let s=8,o=1;s<=128;s*=2,o*=.5){const u=new Float64Array(s*s);for(let h=0;h<s;h++)for(let d=0;d<s;d++){const p=Math.sin(d*127.1+h*311.7+s*17.3)*43758.5453;u[h*s+d]=p-Math.floor(p)}const c=new Uint16Array(e),l=new Float64Array(e);for(let h=0;h<e;h++){const d=h/e*s;c[h]=Math.floor(d);const p=d-c[h];l[h]=p*p*(3-2*p)}for(let h=0;h<e;h++){const d=c[h]*s,p=(c[h]+1)%s*s,v=l[h];for(let b=0;b<e;b++){const m=c[b],x=(m+1)%s,g=l[b],f=u[d+m],E=u[d+x],y=u[p+m],_=u[p+x];n[h*e+b]+=o*(f+(E-f)*g+(y-f)*v+(f-E-y+_)*g*v)}}}t.set(n);const r=new Uint8Array(e*e*4),i=2.2;for(let s=0;s<e;s++)for(let o=0;o<e;o++){const u=t[s*e+(o-1+e)%e],c=t[s*e+(o+1)%e],l=t[(s-1+e)%e*e+o],h=t[(s+1)%e*e+o];let d=(u-c)*i,p=(l-h)*i,v=1;const b=Math.hypot(d,p,v);d/=b,p/=b,v/=b;const m=(s*e+o)*4;r[m]=(d*.5+.5)*255,r[m+1]=(p*.5+.5)*255,r[m+2]=(v*.5+.5)*255,r[m+3]=255}const a=new cc(r,e,e,An);return a.wrapS=a.wrapT=fr,a.generateMipmaps=!0,a.minFilter=ir,a.magFilter=fn,a.anisotropy=8,a.needsUpdate=!0,a}var B5=`
attribute float depth;
uniform float uTime; uniform float uAmp;
varying vec3 vObjPos; varying vec3 vWorldPos; varying vec3 vNormalW; varying float vDepth;
#include <common>
void main(){
  vec3 n = normalize(position);
  float shoreDamp = smoothstep(-0.02, 0.25, depth);
  float a = uAmp * (0.55 + 0.45*smoothstep(0.0, 1.0, depth)) * shoreDamp;
  vec3 p = position;
  float w = sin(dot(p, vec3(0.61, 0.13, 0.78))*1.7 + uTime*0.9)*0.5
          + sin(dot(p, vec3(-0.35, 0.86, 0.36))*2.6 - uTime*1.25)*0.3
          + sin(dot(p, vec3(0.2, -0.5, 0.84))*4.3 + uTime*1.7)*0.2;
  vec3 displaced = p + n * w * a;
  vObjPos = position; vDepth = depth;
  vec4 wp = modelMatrix * vec4(displaced, 1.0);
  vWorldPos = wp.xyz;
  vNormalW = normalize(mat3(modelMatrix) * n);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,P5=`
uniform float uTime; uniform sampler2D uNormals; uniform vec3 uSunDir; uniform vec3 uSunColor;
uniform vec3 uShallow; uniform vec3 uDeep; uniform vec3 uSkyLow; uniform vec3 uSkyHigh;
uniform float uDepthScale; uniform float uFlow; uniform mat3 uObjToWorld;
varying vec3 vObjPos; varying vec3 vWorldPos; varying vec3 vNormalW; varying float vDepth;
#include <common>
${Ea}

vec3 tri(vec3 p, vec3 w, vec2 off, float scale){
  vec3 a = texture2D(uNormals, p.yz*scale + off).xyz*2.0-1.0;
  vec3 b = texture2D(uNormals, p.zx*scale + off.yx).xyz*2.0-1.0;
  vec3 c = texture2D(uNormals, p.xy*scale - off).xyz*2.0-1.0;
  // swizzle each tangent-space normal onto its projection plane
  return vec3(0.0, a.x, a.y)*w.x + vec3(b.y, 0.0, b.x)*w.y + vec3(c.x, c.y, 0.0)*w.z;
}
void main(){
  if (vDepth < -0.04) discard;
  vec3 nObj = normalize(vObjPos);
  vec3 w = pow(abs(nObj), vec3(4.0)); w /= (w.x+w.y+w.z);
  float t = uTime * uFlow;
  // Three scrolled samples in the spirit of Water.js getNoise()
  vec3 flowWarp = tri(vObjPos, w, vec2(t*0.009, -t*0.016), 0.075);
  vec3 ripplePos = vObjPos + flowWarp*2.7;
  vec3 bump = tri(ripplePos, w, vec2(t*0.021, t*0.013), 0.11)
            + tri(ripplePos, w, vec2(-t*0.017, t*0.024), 0.24) * 0.74
            + tri(ripplePos, w, vec2(t*0.031, -t*0.027), 0.65) * 0.39;
  vec3 bumpW = uObjToWorld * bump;
  vec3 N0 = normalize(vNormalW);
  float detailFade = 1.0 - smoothstep(18.0, 60.0, length(cameraPosition - vWorldPos));
  vec3 N = normalize(N0 + (bumpW - dot(bumpW, N0)*N0) * (1.07 * (0.27 + 0.73*detailFade)));
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uSunDir);

  float depth = max(vDepth, 0.0) * uDepthScale;
  vec3 body = mix(uShallow, uDeep, smoothstep(0.02, 1.20, depth));
  float ndl = max(dot(N0, L), 0.0);
  // slow, large-scale tonal drift so the open sea is never one flat blue
  float swell = pNoise3(vObjPos*0.33 + vec3(uTime*0.012, 0.0, -uTime*0.009));
  body *= (0.71 + 0.39*ndl) * (0.88 + 0.24*swell);
  // Moving ripples tilt toward or away from the sun and give the blue water depth.
  float rippleLight = clamp(3.4 * dot(N - N0, L), -0.28, 0.38);
  body *= 1.0 + rippleLight * (0.32 + 0.68*detailFade);

  // Warped ridges overlap beneath the surface and fade into the deeper blue.
  vec3 flowPos = ripplePos*3.8 + vec3(t*0.13, -t*0.17, t*0.11);
  float rayA = pNoise3(flowPos + flowWarp*3.0);
  float rayB = pNoise3(flowPos*1.24 + vec3(5.1, 2.3, 8.8) - flowWarp*2.4);
  float gap = abs(rayA - rayB);
  float ridge = 1.0 - smoothstep(0.02, 0.09 + fwidth(gap), gap);
  float patches = smoothstep(0.32, 0.74, swell + flowWarp.y*1.5);
  float transmission = (1.0 - smoothstep(0.10, 2.25, depth)) * smoothstep(0.02, 0.15, depth);
  body *= mix(0.73, 1.16, patches * detailFade + 0.5*(1.0 - detailFade));
  body += uShallow * ridge * transmission * detailFade * 0.26;

  float fres = 0.02 + 0.98*pow(1.0 - max(dot(N, V), 0.0), 5.0);
  vec3 Rv = reflect(-V, N);
  vec3 sky = mix(uSkyLow, uSkyHigh, smoothstep(-0.1, 0.8, dot(Rv, N0)));
  vec3 col = mix(body, sky, fres*0.72);

  vec3 H = normalize(L + V);
  float nh = max(dot(N, H), 0.0);
  float directLight = smoothstep(0.0, 0.2, ndl);
  col += uSunColor * (pow(nh, 360.0)*1.5 + pow(nh, 38.0)*0.14) * directLight;
  float reflectedLight = max(dot(N, L) - dot(N0, L), 0.0);
  float waveGlints = smoothstep(0.023, 0.089, reflectedLight);
  col += uSkyLow * waveGlints * detailFade * directLight * (0.05 + 0.19*pow(nh, 15.0));
  // Reflect a broad bright patch of sky and sharper sun glints off the wave crests.
  vec3 skyLight = normalize(vec3(-0.30, 0.60, 0.74));
  float broadReflection = dot(reflect(-V, N), skyLight);
  float reflectionPatch = smoothstep(0.47, 0.93, broadReflection);
  col = mix(col, uSkyLow, reflectionPatch * (0.08 + 0.32*detailFade) * (0.48 + 0.52*patches));
  float brightCrest = smoothstep(0.035, 0.105, reflectedLight);
  float crestPatch = smoothstep(0.61, 0.80, rayB + flowWarp.x);
  col += uSunColor * brightCrest * crestPatch * detailFade * directLight * (0.31 + 0.68*reflectionPatch);

  // shoreline foam: a soft rim plus slow bands rolling toward the beach
  float fn = clamp(bump.x*0.35 + bump.z*0.35 + 0.5, 0.0, 1.0);
  float rim = 1.0 - smoothstep(0.0, 0.05 + 0.03*fn, depth);
  float bands = smoothstep(0.6, 0.92, sin(depth*48.0 - uTime*1.4 + fn*5.0)*0.5+0.5) * (1.0 - smoothstep(0.03, 0.2, depth));
  float foam = clamp(rim*0.8 + bands*0.45, 0.0, 1.0) * smoothstep(0.25, 0.6, fn + 0.3);
  col = mix(col, vec3(0.90, 0.97, 1.0), foam*0.59);

  float alpha = mix(0.33, 0.87, smoothstep(0.025, 1.02, depth));
  alpha = max(alpha, fres*0.79);
  alpha *= smoothstep(-0.04, 0.02, vDepth);
  alpha = max(alpha, foam*0.68*smoothstep(-0.04, 0.0, vDepth));
  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Rp(e,t){return new mn({vertexShader:B5,fragmentShader:P5,transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uNormals:{value:e},uSunDir:{value:new A(0,1,0)},uSunColor:{value:new xe(16773594)},uShallow:{value:new xe(t.shallow)},uDeep:{value:new xe(t.deep)},uSkyLow:{value:new xe(12904691)},uSkyHigh:{value:new xe(6594491)},uAmp:{value:t.amp},uDepthScale:{value:t.depthScale},uFlow:{value:t.flow},uObjToWorld:{value:new Ie}}})}function Bp(e,t){const n=e.index.array,r=[];for(let i=0;i<n.length;i+=3)t(n[i],n[i+1],n[i+2])&&r.push(n[i],n[i+1],n[i+2]);return e.setIndex(r),e}function L5(e){const t=R5(),n=new Je,r=e.mesh.geometry.attributes.position;n.setAttribute("position",new et(new Float32Array(r.array),3)),n.setIndex(new et(e.mesh.geometry.index.array.slice(),1));const i=n.attributes.position,a=new Float32Array(i.count),s=new A;for(let d=0;d<i.count;d++){s.fromBufferAttribute(i,d).normalize();const p=e.heights[d],v=ln(s);a[d]=v.u<2.2?Math.min(-p,-.2):-p,i.setXYZ(d,s.x*ke,s.y*ke,s.z*ke)}n.setAttribute("depth",new et(a,1)),Bp(n,(d,p,v)=>Math.max(a[d],a[p],a[v])>-.06);const o=Rp(t,{shallow:9493737,deep:3772074,amp:.05,depthScale:1,flow:1}),u=new me(n,o);u.name="ocean",u.renderOrder=2;const c=Rp(t,{shallow:10084325,deep:5480121,amp:.012,depthScale:3.2,flow:.6}),l=ms.map((d,p)=>{const m=d.base*1.9,x=[],g=[],f=[],{c:E,frame:y}=d;for(let C=0;C<=28;C++)for(let M=0;M<112;M++){const k=m*Math.pow(C/28,.9),P=M/112*Math.PI*2,S=y.r.clone().multiplyScalar(Math.cos(P)).addScaledVector(y.f,Math.sin(P)),B=C===0?E.clone():Kr(E,S,k);x.push(B.x*(ke+cr),B.y*(ke+cr),B.z*(ke+cr)),g.push(cr-zt(B))}for(let C=0;C<28;C++)for(let M=0;M<112;M++){const k=C*112+M,P=C*112+(M+1)%112,S=(C+1)*112+M,B=(C+1)*112+(M+1)%112;f.push(k,S,P,P,S,B)}const _=new Je;_.setAttribute("position",new Ae(x,3)),_.setAttribute("depth",new Ae(g,1)),_.setIndex(f),Bp(_,(C,M,k)=>Math.max(g[C],g[M],g[k])>-.05);const F=new me(_,c);return F.name="lake-"+p,F.renderOrder=2,F}),h=[o,c];return{ocean:u,lakes:l,update(d,p,v){const b=new Ie().setFromMatrix4(v.matrixWorld);for(const m of h)m.uniforms.uTime.value=d,m.uniforms.uSunDir.value.copy(p),m.uniforms.uObjToWorld.value.copy(b)}}}var $c=Math.PI*2,Pp=new A(0,1,0);function N5(e){const t=[],n=[],r=[];for(let a=0;a<17;++a){const s=e()*$c,o=Math.cos(s),u=Math.sin(s),c=Math.sqrt(e())*.078,l=.004+e()*.006,h=.052+e()*.092,d=.024+e()*.08,p=t.length/3,v=new xe().setHex([10531666,10136146,12172392,8690501][a%4]);for(const[b,m]of[[0,-1],[0,1],[.53,-.66],[.53,.66],[1,0]]){const x=c+d*b*b;t.push(o*x-u*l*m,b*h-.014,u*x+o*l*m);const g=.39+.8*b;n.push(v.r*g,v.g*g,v.b*g)}for(const b of[0,1,2,2,1,3,2,3,4])r.push(p+b)}const i=new Je;return i.setAttribute("position",new Ae(t,3)),i.setAttribute("color",new Ae(n,3)),i.setIndex(r),i.computeVertexNormals(),i}function I5(e,t,n){const r=[];function i(a,s,o,u,c){a.deleteAttribute("uv");const l=new xe(s),h=new Float32Array(a.attributes.position.count*3);for(let d=0;d<h.length;d+=3)l.toArray(h,d);a.setAttribute("color",new et(h,3)),a.translate(o,u,c),r.push(a.index?a.toNonIndexed():a)}for(let a=0;a<(t?3:6);++a){const s=a*2.4,o=.025+a*.024,u=Math.cos(s)*o,c=Math.sin(s)*o,l=(t?.27:.11)*(.78+e()*.55);i(new Qt(.003,.005,l+.026,4,1,!0),5666101,u,l/2-.013,c);for(let h=0;h<(t?5:2);++h){const d=s+h*2.5,p=new os(1).scale(.019,.009,.055).rotateX(-.46).rotateY(d);i(p,h%2?5471823:7508039,u+Math.sin(d)*.042,.025+h*.018,c+Math.cos(d)*.042)}if(t)for(let h=0;h<12;++h){const d=.028-h*.0012,p=new os(d).scale(1,1.15,.9).rotateY(h);i(p,h>8?13214943:n,u+Math.sin(h*2.4)*d*.63,l*.51+h*l*.049,c+Math.cos(h*2.4)*d*.63)}else{for(let h=0;h<5;++h){const d=s+$c*h/5,p=new os(1).scale(.013,.006,.019).rotateX(-.26).rotateY(d);i(p,n,u+Math.sin(d)*.016,l,c+Math.cos(d)*.016)}i(new os(.009),16764517,u,l+.004,c)}}return Nc(r)}function k5(e,t){const n=ba(52891),r=Rn(781),i=new ve;i.name="meadow";const a=N5(n),s=[14459821,10602216,16768913,16182242,9662925,11626923].map((B,R)=>I5(n,R>=4,B)),o=new Po(1).scale(.072,.034,.049),u={value:0};function c(B,R){const L=new Sn({roughness:1,vertexColors:R,side:B?St:Iu});return L.customProgramCacheKey=()=>B?"grass":"flowers",L.onBeforeCompile=O=>{O.uniforms.meadowTime=u,O.vertexShader=`uniform float meadowTime;
`+O.vertexShader,O.vertexShader=O.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec3 root = instanceMatrix[3].xyz;
        float dist = length((modelViewMatrix * vec4(root,1.0)).xyz);
        transformed *= 1.0 - smoothstep(${B?"10.0, 16.0":"14.0, 23.0"}, dist);
        ${B?"transformed.x += 0.15 * max(transformed.y,0.0) * sin(meadowTime*1.45 + dot(root,vec3(2.0,1.1,1.6)));":""}
      `),B&&(O.vertexShader=O.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal = vec3(0.0,1.0,0.0);"),O.fragmentShader=O.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal *= faceDirection;`))},L}const l=c(!0,!0),h=c(!1,!0),d=c(!1,!1),p=new Map,v=[],{position:b,aField:m}=e.mesh.geometry.attributes,x=e.mesh.geometry.index.array,g=new A,f=g.clone(),E=g.clone(),y=g.clone(),_=g.clone(),F=new lt,C=new lt,M=g.clone(),k=g.clone();function P(B,R,L){const O=[y.x,y.y,y.z].map(ie=>Math.floor(ie/4)).join(",");p.has(O)||p.set(O,new Map);const Y=p.get(O);Y.has(B)||Y.set(B,[]),F.setFromUnitVectors(Pp,_).multiply(C.setFromAxisAngle(Pp,n()*$c)),M.setScalar(R);const q=new Me().compose(y,F,M);Y.get(B).push({matrix:q,tint:L})}for(let B=0;B<x.length;B+=3){const R=x[B],L=x[B+1],O=x[B+2];g.fromBufferAttribute(b,R),f.fromBufferAttribute(b,L).sub(g),E.fromBufferAttribute(b,O).sub(g);const Y=k.crossVectors(f,E).length()*.5,q=Math.floor(Y*(t?34:83)+n());for(let ie=0;ie<q;++ie){let j=n(),ee=n();if(j+ee>1&&(j=1-j,ee=1-ee),y.copy(g).addScaledVector(f,j).addScaledVector(E,ee),y.lengthSq()<(ke+.065)**2)continue;const se=H=>m.array[R*4+H]*(1-j-ee)+m.array[L*4+H]*j+m.array[O*4+H]*ee;if(se(1)>.22||se(2)>.15||se(3)>.35||(_.copy(y).normalize(),ln(_).u<1.3||Se.some(H=>_.dot(H.n)>Math.cos(H.core+.004)||_.distanceToSquared(H.stand)<58e-5)))continue;const le=se(0),{x:Ee,y:oe,z:N}=y,D=r(Ee*1.45,oe*1.45,N*1.45);if(n()<(le>.06?.075:.018)&&le<.87)P(o,.32+n()*.88,[12888716,12034186,14268828,10787203][Math.floor(n()*4)]);else if(le<.51){if(n()<.032&&D>-.15&&le<.24){const H=Math.floor((r(Ee*.65+10,oe*.65,N*.65)*.5+.5)*9);P(s[H%s.length],.69+n()*.64)}n()<.77+D*.45&&P(a,(.72+n()*.65+D*.3)*(1-le*.85))}}}for(const B of p.values())for(const[R,L]of B){const O=R===a?l:R===o?d:h,Y=new $a(R,O,L.length);L.forEach(({matrix:q,tint:ie},j)=>{Y.setMatrixAt(j,q),ie&&Y.setColorAt(j,new xe(ie))}),Y.receiveShadow=!0,Y.computeBoundingSphere(),i.add(Y),v.push(Y)}const S=new A;return{group:i,update(B,R,L){u.value=B,L.worldToLocal(S.copy(R.position));for(const O of v){const Y=O.boundingSphere;O.visible=Y.center.distanceTo(S)<Y.radius+(O.geometry===a?16:23)}}}}var Jo=new A(0,1,0),Zo=2*Math.PI,_n=(e,t,n)=>new A(Math.cos(e)*t,n,Math.sin(e)*t);function U5(e,t){const n=ba(t[0]),r=[],i=[],a=[],s=[],o=[],u=new xe({birch:15920612,conifer:8015669,palm:11107663}[e]??9067325),c=t.map(g=>new xe(g));function l(g,f,E,y,_=0){return o.push(_),r.push(g.x,g.y,g.z),i.push(f.x,f.y,f.z),a.push(E.r*y,E.g*y,E.b*y),r.length/3-1}function h(g,f,E,y=u){const _=g.at(-1).clone().sub(g[0]).normalize(),F=Math.abs(_.y)>.9?new A(1,0,0):Jo,C=new A().crossVectors(_,F).normalize(),M=new A().crossVectors(_,C),k=Array.from({length:E},()=>n()),P=r.length/3;g.forEach((S,B)=>{for(let R=0;R<E;++R){const L=Zo*R/E+B*.042,O=C.clone().multiplyScalar(Math.cos(L)).addScaledVector(M,Math.sin(L)),Y=k[R],q=f[B]*(.92+.17*Y),ie=S.clone().addScaledVector(O,q),j=(.64+.46*Y)*(.65+.35*Math.min(1,S.y*4));if(l(ie,O,y,j,e==="birch"?-2:-1),B===0)continue;const ee=P+(B-1)*E+R,se=P+(B-1)*E+(R+1)%E;s.push(ee,se,ee+E,se,se+E,ee+E)}})}function d(g,f,E,y,_,F){const C=g.clone().addScaledVector(f,.48),M=C.clone().addScaledVector(y,E.length()*.32),k=E.clone().normalize().multiplyScalar(.34),P=l(g,y,_,F*.68,.01),S=l(C.clone().sub(E),y.clone().sub(k).normalize(),_,F*.9,1),B=l(M,y,_,F*1.09),R=l(C.clone().add(E),y.clone().add(k).normalize(),_,F,1),L=l(g.clone().add(f),y,_,F*1.16);if(e==="conifer"||e==="palm")s.push(P,S,B,P,B,R,S,L,B,B,L,R);else{const O=g.clone().addScaledVector(f,.76).addScaledVector(y,E.length()*.1),Y=l(O.clone().addScaledVector(E,-.71),y,_,F,.76),q=l(O.clone().addScaledVector(E,.71),y,_,F*1.05,.76);s.push(P,S,B,P,B,R,S,Y,B,B,Y,L,B,L,q,B,q,R)}}function p(g,f,E,y){const _=new wc(1,1),F=_.attributes.position;for(let C=0;C<F.count;++C){const M=new A().fromBufferAttribute(F,C),k=.76+.065*Math.sin(M.x*9+M.z*5+M.y*3),P=M.clone().multiply(f).multiplyScalar(k).add(g);s.push(l(P,M,E,.57+.19*M.y))}_.dispose();for(let C=0;C<y;++C){const M=(C+.5)*2/y-1,k=_n(C*2.39996+n()*.27,Math.sqrt(1-M*M),M),P=k.clone().multiply(f).multiplyScalar(.65+.23*n()).add(g),S=new A().crossVectors(k,Jo).normalize(),B=new A().crossVectors(k,S),R=n()*Zo,L=(.89+.22*M)*(.82+n()*.34);for(let O=0;O<3;++O){const Y=R+O*2.094,q=S.clone().multiplyScalar(Math.cos(Y)).addScaledVector(B,Math.sin(Y)),ie=(.088+n()*.055)*(e==="birch"?.81:1),j=k.clone().multiplyScalar(.64).addScaledVector(q,.81);j.y-=.18,j.multiplyScalar(ie);const ee=new A().crossVectors(k,q).multiplyScalar(ie*.285),se=k.clone().addScaledVector(q,-.34).addScaledVector(Jo,.43).normalize();d(P,j,ee,se,E,L*(.85+n()*.31))}}}const b=e==="birch"||e==="palm"?.052:.077,m=(g,f,E=0)=>new A(g,f,E);for(let g=0;g<5;++g){const f=g*Zo/5+n()*.42;h([_n(f,b*.38,.2),_n(f,b*1.28,.069),_n(f,b*(2.3+n()),.006)],[b*.59,b*.43,.006],6)}if(e==="palm"){const g=m(.25,1.14);for(let f=0;f<10;++f){const E=y=>m(g.x*y*y,g.y*y);h([E(f/10),E((f+1)/10)],[.073-f*.002,.059-f*.002],10,f%2?new xe(12094812):u)}for(let f=0;f<10;++f){const E=f*2.39996,y=f%2?.44:.34,_=F=>_n(E,y*F,F*(f%2?.31:.62)-.41*F*F).add(g);h([g,_(.5),_(1)],[.016,.011,.003],5,c[f%2]);for(let F=1;F<=10;++F)for(const C of[-1,1]){const M=F/11,k=_n(E+C*.91,.14-.063*M,-.055*M);d(_(M),k,_n(E,.025,0),Jo,c[f%2],.82+.27*M)}}}else{const g=e==="birch"||e==="conifer"||e==="cypress";if(h([m(0,-.035),m(0,.072),m(-.018,.21),m(.01,.42,.018),m(-.024,.63),m(.019,g?1.25:.97)],[b*1.72,b*1.3,b,b*.89,b*.63,.011],18),e==="conifer"){for(let f=0;f<7;++f){const E=.53+f*.127,y=.46-f*.057,_=c[f%2];for(let F=0;F<10;++F){const C=F*Zo/10+f*1.77,M=_n(C,y*(.87+.18*n()),-.18+f*.014),k=m(0,E+n()*.044),P=_n(C,.58,.81);d(k,M,_n(C+Math.PI/2,y*.36,0),P,_,.74);for(let S=1;S<=5;++S)for(const B of[-1,1]){const R=S/6,L=k.clone().addScaledVector(M,R*.88),O=.07+y*(.38-.23*R);d(L,_n(C+B*.68,O,.075-.13*R),_n(C+Math.PI/2,O*.41,0),_n(C+B*.6,.65,.76),_,.73+n()*.35)}}}p(m(0,1.325),m(.067,.14,.067),c[1],14)}else{const f=e==="birch"?[[0,1.02,0,.29,.31,.28,0,56],[.21,.88,.06,.21,.2,.2,1,32],[-.16,1.23,0,.18,.22,.19,2,36]]:e==="cypress"?[[0,.65,0,.24,.38,.23,0,60],[0,1,0,.18,.35,.18,0,52],[0,1.29,0,.1,.17,.1,0,23]]:[[0,.94,0,.36,.34,.36,0,80],[.26,.77,.1,.27,.23,.25,1,43],[-.24,.8,-.12,.26,.23,.24,1,42],[.03,1.15,.08,.23,.2,.22,0,37],[-.11,.76,.24,.22,.2,.2,0,31],[.12,.86,-.24,.23,.21,.21,1,31]];for(const[E,y,_,F,C,M,k,P]of f){const S=m(E,y,_),B=m(E*.68,y*.7,_*.69);h([m(0,y*.5),B,S],[b*.55,b*.34,.009],7),h([B,m(E*1.38,y*.92,_*1.35)],[b*.26,.007],5),p(S,m(F,C,M),c[k],P)}}}const x=new Je;return x.setAttribute("position",new Ae(r,3)),x.setAttribute("normal",new Ae(i,3)),x.setAttribute("color",new Ae(a,3)),x.setAttribute("grain",new Ae(o,1)),x.setIndex(s),x}var pt=ba(2024),Ln=(e,t)=>e+(t-e)*pt(),O5=Rn(91),z5=Rn(193),H5=Rn(241);function Xn(e,t,{pos:n=[0,0,0],rot:r=[0,0,0],scale:i=[1,1,1],jitter:a=0,shade:s=.08}={}){let o=e.index?e.toNonIndexed():e;if(o.deleteAttribute("uv"),a){const d=o.attributes.position,p=new Map;for(let v=0;v<d.count;v++){const b=d.getX(v).toFixed(3)+d.getY(v).toFixed(3)+d.getZ(v).toFixed(3);p.has(b)||p.set(b,1+(pt()-.5)*a);const m=p.get(b);d.setXYZ(v,d.getX(v)*m,d.getY(v)*m,d.getZ(v)*m)}}o.scale(...i),o.rotateX(r[0]),o.rotateY(r[1]),o.rotateZ(r[2]),o.translate(...n);const u=new xe(t),c=new Float32Array(o.attributes.position.count*3),l=o.attributes.position,h=new Cn().setFromBufferAttribute(l);for(let d=0;d<l.count;d++){const p=(l.getY(d)-h.min.y)/Math.max(.001,h.max.y-h.min.y),v=1-s+s*2*p;c.set([u.r*v,u.g*v,u.b*v],d*3)}return o.setAttribute("color",new et(c,3)),o}var Qo=(e,t=1)=>new wc(e,t);function _a(e){const t=Nc(e);return t.computeBoundingSphere(),t}function eh(e,t,n,r=[1,1,1],i=1){const a=Xn(Qo(e,i),t,{pos:n,scale:r,jitter:.12,shade:.16}),s=a.attributes.position,o=new Float32Array(s.count*3);for(let u=0;u<s.count;u++){const c=new A(s.getX(u)-n[0],(s.getY(u)-n[1])/r[1],s.getZ(u)-n[2]).normalize();o.set([c.x,c.y,c.z],u*3)}return a.setAttribute("normal",new et(o,3)),a}function $o(e,t){const n=[eh(.24,e,[0,.17,0],[1.2,.85,1.1],1),eh(.18,e,[.2,.12,.05],[1,.9,1],1),eh(.17,e,[-.18,.12,-.04],[1,.9,1],1)];if(t)for(let r=0;r<6;r++){const i=r*1.1;n.push(Xn(Qo(.04,0),t,{pos:[Math.cos(i)*.2,.25+.05*Math.sin(r*2),Math.sin(i)*.18]}))}return _a(n)}function G5(){const e=[];for(let t=0;t<9;t++){const n=new Vr(.11,.5,1,5),r=n.attributes.position;for(let a=0;a<r.count;a++){const s=r.getY(a)+.25;r.setX(a,r.getX(a)*Math.sin(Math.min(1,s*2.2)*Math.PI)),r.setZ(a,-s*s*.9)}n.translate(0,.25,0),n.rotateX(-.75-.25*(t%3));const i=Xn(n,t%2?6515007:9406015,{rot:[0,t/9*Math.PI*2+.2*(t%2),0],shade:.3});i.computeVertexNormals(),e.push(i)}return _a(e)}function V5(){const e=[];for(let t=0;t<7;t++){const n=.55+.35*(t*37%10)/10,r=t*.9,i=.05+.04*(t%3),a=[.08*Math.sin(t*2),0,.08*Math.cos(t*3)];e.push(Xn(new Qt(.008,.016,n,4),t%2?14125367:12345136,{pos:[Math.cos(r)*i,n/2,Math.sin(r)*i],rot:a,shade:.25})),t%2===0&&e.push(Xn(new Qt(.022,.022,.12,6),9132598,{pos:[Math.cos(r)*i+a[2]*-n*.5,n*.95,Math.sin(r)*i+a[0]*n*.5]}))}return _a(e)}function Lp(e){const t=Xn(new Po(.22,0),e%2?13222580:11774876,{pos:[0,.08,0],scale:[1.2,.7,1],jitter:.35,shade:.2});return t.computeVertexNormals(),_a([t,...e%3===0?[Xn(new Po(.1,0),12432806,{pos:[.2,.04,.08],jitter:.3})]:[]])}function th(e){const t=[];for(let n=0;n<6;n++){const r=n*2.4,i=.05+.1*(n*7%5)/5,a=.1+.06*(n%3);t.push(Xn(new Qt(.006,.008,a,3,1,!0),6515007,{pos:[Math.cos(r)*i,a/2,Math.sin(r)*i]})),t.push(Xn(Qo(.034,0),e[n%e.length],{pos:[Math.cos(r)*i,a,Math.sin(r)*i],scale:[1,.42,1],shade:.25}))}return _a(t)}function W5(){const e=new mi(.16,14,.25,Math.PI*2-.5);return e.rotateX(-Math.PI/2),_a([Xn(e,5940058,{pos:[0,.012,0]}),Xn(Qo(.04,1),16757708,{pos:[.05,.04,.03],scale:[1,.7,1]})])}var Yr=(e,...t)=>({tree:!0,geo:()=>U5(e,t)}),eu={round:Yr("round",10307643,13264705),roundDeep:Yr("roundDeep",6515007,9406015),orange:Yr("orange",14128178,15580516),blossom:Yr("blossom",10895161,13851968),conifer:Yr("conifer",3558224,4742742),cypress:Yr("cypress",7367494),birch:Yr("birch",14125367,12345136,16102483),palm:Yr("palm",6515007,12345136),bush:{geo:()=>$o(10307643,16091816)},bushY:{geo:()=>$o(12345136,16246154)},bushPlain:{geo:()=>$o(9406015)},bushSilver:{geo:()=>$o(13264705)},fern:{geo:G5},reeds:{geo:V5},rockA:{geo:()=>Lp(1)},rockB:{geo:()=>Lp(3)},flowersA:{geo:()=>th([16748465,16777215,16761046])},flowersB:{geo:()=>th([16765286,16752488,16777215])},flowersC:{geo:()=>th([11967743,9356799,16777215])},lily:{geo:W5}},nh=.78;function rh(e,t,n,r,i=.03,a=[1,1,1]){const s=e.clone(),o=new lt().setFromUnitVectors(new A(0,1,0),s);return o.multiply(new lt().setFromAxisAngle(new A(0,1,0),n)),new Me().compose(s.multiplyScalar(ke+t-i),o,new A(r*a[0],r*a[1],r*a[2]))}function bs(){const e=pt()*2-1,t=pt()*Math.PI*2,n=Math.sqrt(1-e*e);return new A(n*Math.cos(t),e,n*Math.sin(t))}function j5(e,t){const n=xa(e),r=.01,i=zt(Kr(e,n.r,r)),a=zt(Kr(e,n.f,r));return Math.hypot(i-t,a-t)/(r*ke)}function q5(){pt=ba(2024);const e={};for(const g of Object.keys(eu))e[g]=[];const t=new vs(.06),n=(g,f,E)=>e[g].push({m:f,d:E}),r=g=>Se.every(f=>f.stand.distanceTo(g)>.045),i=(g,f,E,y=!0)=>S5(g,y).gap>f&&Zc.nearest(g,E+.01).dist>E&&r(g);function a(g,f,E,y=bs,_=new vs(.06)){const F=[];for(let C=0;F.length<g&&C<g*100;C++){const M=y(),k=zt(M);!f(M,k)||_.nearest(M,E).item||(_.add(M,!0),F.push({d:M,h:k}))}return F}const s=g=>.32+.46*it(-.65,.65,z5(g.x*1.65+3,g.y*1.65,g.z*1.65-2)),o=a(145,(g,f)=>f>.08&&ln(g).u>1.5&&i(g,.065,.045,!1)&&j5(g,f)<.6&&pt()<s(g),.075).map(g=>g.d);for(const g of o){const f=zt(g),E=O5(g.x*2.1,g.y*2.1,g.z*2.1);let y;Cp(g)<.05&&pt()<.7?y="palm":Mp(g)>.35?y=pt()<.65?"conifer":"cypress":E<-.25?y=["conifer","roundDeep","cypress"][Math.floor(pt()*3)]:E<.1?y=["round","birch","roundDeep","orange"][Math.floor(pt()*4)]:E<.4?y=["blossom","round","orange","birch"][Math.floor(pt()*4)]:y=["birch","cypress","blossom"][Math.floor(pt()*3)],pt()<.45&&(y=["round","roundDeep","birch","cypress","conifer","orange","blossom"][Math.floor(pt()*7)]);const F=Ln(.75,1.2)*(y==="palm"?1.05:1)*nh;n(y,rh(g,f,pt()*Math.PI*2,F,.04,[Ln(.85,1.15),Ln(.82,1.22),Ln(.85,1.15)]),g),t.add(g,y)}const u=(g,f,E)=>(y,_)=>_>g&&ln(y).u>1.3&&i(y,f,E)&&!t.nearest(y,.045).item,c=new vs(.06),l=(g,f,E,y=.02)=>{for(const{d:_,h:F}of f){const C=Ln(...E)*nh;n(g[Math.floor(pt()*g.length)],rh(_,F,pt()*Math.PI*2,C,y,[Ln(.78,1.2),Ln(.7,1.25),Ln(.8,1.15)]),_)}};l(["bush","bushY","bushPlain","bushSilver"],a(180,(g,f)=>u(.08,.03,.03)(g,f)&&pt()<s(g),.06,bs,c),[.65,1.25]),l(["fern"],a(165,(g,f)=>u(.1,.025,.025)(g,f)&&pt()<s(g),.047,bs,c),[.6,1.15]),l(["flowersA","flowersB","flowersC"],a(330,(g,f)=>u(.08,.015,.02)(g,f)&&pt()<s(g),.03,bs,c),[.65,1.35],.01),l(["rockA","rockB"],a(75,(g,f)=>f>-.06&&ln(g).u>1.15&&i(g,.02,.025)&&!c.nearest(g,.045).item&&pt()<.3+.45*it(-.45,.5,H5(g.x*2.2,g.y*2.2+4,g.z*2.2)),.055),[.55,1.45],.04);const h=()=>{const g=ms[Math.floor(pt()*ms.length)];return Kr(g.c,g.frame.r.clone().applyAxisAngle(g.c,pt()*Math.PI*2),Math.sqrt(pt())*.3)},d=(g,f,E,y,_=.02,F=bs)=>{let C=0,M=0;for(;C<f&&M++<f*60;){const k=F(),P=zt(k),S=E(k,P);S&&(n(g[Math.floor(pt()*g.length)],rh(k,typeof S=="number"?S:P,pt()*6.28,Ln(...y)*nh,_),k),C++)}};d(["reeds"],30,g=>{const f=ln(g);return f.u>.88&&f.u<1.2&&Math.sin(f.phi*3+1.2)>.25&&i(g,.02,.025)},[.6,.95],.03,h),d(["reeds"],40,(g,f)=>f>-.02&&f<.06&&i(g,.03,.03),[.6,1],.03),d(["lily"],26,g=>ln(g).u<.78?cr+.005:!1,[.8,1.3],0,h),d(["fern","bushPlain","flowersA","flowersC"],36,g=>{const f=ln(g).u;return f>1.2&&f<1.9&&i(g,.02,.025)&&!t.nearest(g,.045).item&&!c.nearest(g,.047).item&&(c.add(g,!0),!0)},[.65,1.1],.02,h);const p=new Sn({vertexColors:!0,roughness:.82,metalness:0,side:St,envMapIntensity:.4}),v={value:0};p.onBeforeCompile=g=>{g.uniforms.uTime=v,g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
  float ph = instanceMatrix[3].x*0.7 + instanceMatrix[3].z*0.53 + instanceMatrix[3].y*0.31;
  float k = max(position.y - 0.25, 0.0);
  transformed.x += sin(uTime*1.4 + ph) * 0.035 * k;
  transformed.z += cos(uTime*1.1 + ph*1.3) * 0.025 * k;
#endif`),g.fragmentShader=g.fragmentShader.replace("#include <opaque_fragment>",`
{
  float vRim = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 2.6);
  outgoingLight += diffuseColor.rgb * vec3(1.0, 0.96, 0.82) * vRim * 0.42;
}
#include <opaque_fragment>`)};const b=p.clone();b.customProgramCacheKey=()=>"tree-canopy",b.onBeforeCompile=g=>{p.onBeforeCompile(g),g.vertexShader=`attribute float grain; varying float vGrain; varying vec3 vTreePos;
`+g.vertexShader,g.vertexShader=g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vGrain = grain; vTreePos = position;`),g.fragmentShader=`varying float vGrain; varying vec3 vTreePos;
      ${Ea}
    `+g.fragmentShader,g.fragmentShader=g.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float pixelWidth = length(fwidth(vTreePos));
      float closeDetail = 1.0 - smoothstep(0.003,0.021,pixelWidth);
      if (vGrain < -0.5 && closeDetail > 0.0) {
        // Long, wavering grooves on bark, short horizontal lenticels on birch.
        vec3 woodPos = vTreePos * vec3(97.0, 5.4, 97.0);
        woodPos.xz += 1.6 * pNoise3(vTreePos*9.5);
        float grooves = pNoise3(woodPos);
        float grainLight = 0.86 + grooves*0.39 - 0.28*(1.0-smoothstep(0.19,0.36,grooves));
        if (vGrain < -1.5) {
          float marks = pNoise3(vTreePos*vec3(26.0,141.0,26.0));
          grainLight *= 1.0 - 0.76*smoothstep(0.73,0.86,marks);
        }
        diffuseColor.rgb *= mix(1.0,grainLight,closeDetail);
      } else if (vGrain > 0.0) {
        diffuseColor.rgb *= 1.0 + closeDetail*0.17*(1.0-smoothstep(0.0,0.085,vGrain));
      }
    `),g.fragmentShader=g.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal *= faceDirection;`)};const m=new ve;m.name="vegetation";let x=0;for(const[g,f]of Object.entries(e)){if(!f.length)continue;const E=eu[g].geo(),y=E.index?E:hb(E,1e-5);y!==E&&E.dispose();const _=new $a(y,eu[g].tree?b:p,f.length);_.instanceMatrix.setUsage(qs),f.forEach((F,C)=>{_.setMatrixAt(C,F.m),_.setColorAt(C,new xe().setHSL(Ln(.06,.16),Ln(.02,.12),Ln(.88,.98)))}),_.castShadow=eu[g].tree||g.startsWith("rock")||g.startsWith("bush"),_.receiveShadow=!0,_.frustumCulled=!1,_.name="veg-"+g,_.updateMatrix(),_.matrixAutoUpdate=!1,x+=y.index.count/3*f.length,m.add(_)}return{group:m,uTime:v,counts:Object.fromEntries(Object.entries(e).map(([g,f])=>[g,f.length])),tris:x}}var bi=ba(777);function X5(e){const t=new ve;t.name="sky";const n=new me(new gn(400,48,24),new mn({side:ku,depthWrite:!1,uniforms:{uSun:{value:new A(-.5,.6,.6).normalize()}},vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); gl_Position.z = gl_Position.w; }",fragmentShader:`varying vec3 vDir; uniform vec3 uSun;
      float h(vec3 p){ p=fract(p*0.3183099+.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
      float n(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f);
        return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
                   mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
      float fbm(vec3 p){ float s=0.0, a=0.5; for(int i=0;i<5;i++){ s+=a*n(p); p*=2.03; a*=0.5; } return s; }
      void main(){
        vec3 d = normalize(vDir);
        // 灰紫天顶过渡到灰粉与蜜桃色，暖色在左下方稍亮。
        float cloud = fbm(d*3.5 + vec3(2.0));
        float fineCloud = fbm(d*8.2 - vec3(4.0));
        float height = 0.46 - d.y*1.38 - d.x*0.11;
        height += (cloud-0.5)*0.15 + (fineCloud-0.5)*0.05;
        vec3 col = mix(vec3(0.61569,0.55686,0.70196), vec3(0.72157,0.63922,0.74510), smoothstep(0.03, 0.59, height));
        col = mix(col, vec3(0.85098,0.61961,0.67451), smoothstep(0.46, 0.97, height));
        col = mix(col, vec3(0.95686,0.73333,0.67059), smoothstep(0.75, 1.22, height));
        float warmGlow = max(dot(d, normalize(vec3(-0.54,-0.47,-0.70))), 0.0);
        col = mix(col, vec3(0.95294,0.78824,0.70980), pow(warmGlow, 7.0)*0.16);
        // 将 sRGB 色值转到线性空间，并补偿 NeutralToneMapping 对暗部的压低。
        col=pow((col+0.055)/1.055,vec3(2.4));
        float x=min(col.r,min(col.g,col.b));
        col+=x<0.04?sqrt(x/6.25)-x:0.04;
        float sun = max(dot(d, normalize(uSun)), 0.0);
        col += vec3(0.4, 0.52, 0.7) * (pow(sun, 30.0)*0.025 + pow(sun, 6.0)*0.004);
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`}));n.renderOrder=-10,n.frustumCulled=!1;const r=new ic;r.add(n);const i=new Od(1024,{type:Bi,generateMipmaps:!0,minFilter:ir}),a=new kd(1,1e3,i);let s=!1;const o=()=>{a.update(e,r),s=!0},u=4200,c=new Float32Array(u*3),l=new Float32Array(u*3),h=new Float32Array(u),d=new Float32Array(u),p=[[.92,.96,1],[.82,.9,1],[.96,.97,1],[1,.94,.86],[.89,.9,1]];for(let F=0;F<u;F++){const C=bi()*2-1,M=bi()*Math.PI*2,k=Math.sqrt(1-C*C);c.set([k*Math.cos(M)*300,C*300,k*Math.sin(M)*300],F*3);const P=p[Math.floor(bi()*p.length)];l.set(P,F*3),h[F]=bi()<.04?5+bi()*4:1.6+Math.pow(bi(),2.5)*3.2,d[F]=bi()*100}const v=new Je;v.setAttribute("position",new et(c,3)),v.setAttribute("color",new et(l,3)),v.setAttribute("size",new et(h,1)),v.setAttribute("phase",new et(d,1));const b=new mn({transparent:!0,depthWrite:!1,blending:Ba,uniforms:{uTime:{value:0},uPR:{value:1}},vertexShader:`attribute float size; attribute float phase; attribute vec3 color; uniform float uTime; uniform float uPR;
      varying vec3 vC; varying float vA;
      void main(){ vC = color; vA = 0.55 + 0.45*sin(uTime*(0.6 + fract(phase)*1.8) + phase);
        vec4 mv = modelViewMatrix*vec4(position,1.0); gl_Position = projectionMatrix*mv; gl_Position.z = gl_Position.w*0.9999; gl_PointSize = size*uPR*(0.85+0.3*vA); }`,fragmentShader:`varying vec3 vC; varying float vA;
      void main(){ vec2 p = gl_PointCoord-0.5; float d = length(p);
        float core = smoothstep(0.5, 0.0, d); float cross = max(smoothstep(0.06,0.0,abs(p.x))*smoothstep(0.5,0.1,abs(p.y)), smoothstep(0.06,0.0,abs(p.y))*smoothstep(0.5,0.1,abs(p.x)));
        gl_FragColor = vec4(vC*(core*core + cross*0.35), (core + cross*0.3)*vA*0.55); }`}),m=new mc(v,b);m.frustumCulled=!1,m.renderOrder=-9,t.add(m);const x=document.createElement("canvas");x.width=x.height=256;const g=x.getContext("2d"),f=g.createRadialGradient(128,128,0,128,128,128);f.addColorStop(0,"rgba(220,230,245,0.8)"),f.addColorStop(.12,"rgba(180,202,235,0.5)"),f.addColorStop(.35,"rgba(120,150,195,0.1)"),f.addColorStop(1,"rgba(90,120,170,0)"),g.fillStyle=f,g.fillRect(0,0,256,256);const E=new fi(x);E.colorSpace=mt;const y=new oc(new bo({map:E,blending:Ba,depthWrite:!1,transparent:!0}));y.scale.setScalar(35),y.material.opacity=.18,y.renderOrder=-8,t.add(y);const _=K5();return t.add(_),{group:t,background:i.texture,update(F,C,M){s||(n.material.uniforms.uSun.value.copy(C),o()),b.uniforms.uTime.value=F,b.uniforms.uPR.value=M,y.position.copy(C).multiplyScalar(280)}}}function K5(){const e=new ve;e.name="distant-planets";const t=[{position:[-43,26,-100],radius:1.83,tilt:.81,inclination:1.33,seed:51,colors:[3483972,9652583,16750429,16764598]},{position:[48,12,-125],radius:2.27,tilt:.49,inclination:1.4,seed:83,colors:[2698578,4220060,6937576,12316415]},{position:[-58,-16,-145],radius:2.29,tilt:-.55,inclination:1.37,seed:97,colors:[3155006,8143193,16219477,16760213]}],n=new gn(1,48,32),r=new la(1.03,1.79,128);for(const i of t){const[a,s,o,u]=i.colors.map(d=>new xe(d)),c=new mn({uniforms:{night:{value:a},mid:{value:s},seam:{value:o},rim:{value:u},seed:{value:i.seed}},vertexShader:`
        varying vec3 vLocal, vView;
        void main() {
          vLocal = position;
          vec4 p = modelViewMatrix * vec4(position, 1.);
          vView = -p.xyz;
          gl_Position = projectionMatrix * p;
        }`,fragmentShader:`
        uniform vec3 night, mid, seam, rim;
        uniform float seed;
        varying vec3 vLocal, vView;
        ${Ea}
        void main() {
          vec3 n = normalize(vLocal);
          vec3 p = n*3.1 + seed*0.61;
          float cloud = pNoise3(p);
          p += 1.8 * cloud;
          float fine = pNoise3(p*5.8);
          float rock = 0.52*pNoise3(p*1.31) + 0.28*pNoise3(p*2.87) + 0.20*fine;
          float light = smoothstep(-0.7,0.95,dot(n, normalize(vec3(-0.5,0.55,0.55))));
          float facing = max(0.,dot(n,normalize(vView)));
          float edge = pow(1.-facing,2.2);
          float veins = 1.-smoothstep(0.006,0.042,abs(rock-0.54));
          float islands = smoothstep(0.56,0.72,rock);
          float glitter = smoothstep(0.78,0.925,pNoise3(p*10.3));
          vec3 col = mix(night,mid,0.12+0.65*light*cloud+0.23*islands);
          col = mix(col,seam,clamp(0.69*islands + veins*(0.2+0.61*fine) + 0.48*glitter,0.,1.));
          col *= 0.52+0.42*light;
          col += rim * (0.67*edge + 0.27*glitter);
          col = mix(col,vec3(0.44,0.31,0.47),0.13);
          gl_FragColor = vec4(col,1.);
          #include <colorspace_fragment>
        }`}),l=new me(n,c);l.name="distant-planet-"+i.seed,l.position.fromArray(i.position),l.scale.setScalar(i.radius),l.lookAt(0,5,43),e.add(l);const h=new me(r,new mn({uniforms:{tint:{value:u},base:{value:a}},transparent:!0,side:St,depthWrite:!1,vertexShader:`varying vec2 xy;
        void main(){ xy=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`
        varying vec2 xy;
        uniform vec3 tint, base;
        float line(float r,float center,float width,float aa) {
          return (1.-smoothstep(0.,max(width,aa),abs(r-center)))*min(1.,width/aa);
        }
        void main(){
          float r=length(xy);
          float aa=max(0.0001,0.65*fwidth(r));
          float filaments=line(r,1.65,0.049,aa)+line(r,1.50,0.022,aa)+line(r,1.35,0.017,aa);
          float dust=smoothstep(1.08,1.39,r)*(1.-smoothstep(1.47,1.68,r));
          gl_FragColor=vec4(mix(base,tint,smoothstep(0.01,0.35,filaments)),0.19*dust+0.84*filaments);
          #include <colorspace_fragment>
        }`}));h.rotation.set(i.inclination,0,i.tilt,"ZXY"),h.renderOrder=-7,l.add(h)}return e}function Y5(){const r=Rn(801),i=[[-1.29,.35,0,.35],[-.94,.41,0,.52],[-.52,.65,0,.62],[-.24,1.04,-.05,.47],[.27,.8,-.08,.56],[.77,.59,0,.46],[1.14,.4,0,.41],[1.49,.33,0,.24],[.03,.41,.05,.64],[-.62,.41,.43,.39],[.21,.51,.39,.43],[.66,.37,.32,.36],[.41,.43,-.39,.38],[-.41,.4,-.38,.38]],a=new Uint8Array(6272*56*2),s=(u,c,l)=>2*(u+112*(c+56*l));for(let u=0;u<56;u++)for(let c=0;c<56;c++)for(let l=0;l<112;l++){const h=(l+.5)/112*4-2,d=(c+.5)/56*2-.28,p=(u+.5)/56*2-1;let v=-10;for(const[x,g,f,E]of i){const y=E-Math.sqrt((h-x)**2+(d-g)**2+(p-f)**2),_=Math.max(0,.09-Math.abs(v-y));v=Math.max(v,y)+_*_/.36}if(v<-.24)continue;const b=r(h*3.4,d*3.4,p*3.4)*.104+r(h*8,d*8,p*8)*.056+r(h*18,d*18,p*18)*.03,m=Math.min(v+b,d-.075+b*.47);a[s(l,c,u)]=255*Xt.smoothstep(m,-.043,.093)}for(let u=0;u<56;u++)for(let c=0;c<56;c++)for(let l=0;l<112;l++){const h=s(l,c,u);if(!a[h])continue;let d=0;for(let p=1;p<=16&&l+p<112&&c+p<56;p++)d+=a[s(l+p,c+p,u)]/255;a[h+1]=255*Math.exp(-d*.15)}const o=new bd(a,112,56,56);return o.format=Xu,o.minFilter=o.magFilter=fn,o.needsUpdate=!0,o}function J5(e){return new mn({uniforms:{volume:{value:e},fade:{value:1}},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 vPos, vEye;
      void main(){
        vPos=position;
        vEye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      precision highp sampler3D;
      uniform sampler3D volume;
      uniform float fade;
      varying vec3 vPos, vEye;
      void main(){
        vec3 dir=normalize(vPos-vEye);
        vec3 stepDir=dir/vec3(4.,2.,2.)*0.052;
        vec3 uvw=vPos/vec3(4.,2.,2.)+0.5+stepDir*0.5;
        vec3 sum=vec3(0.);
        float alpha=0.;
        for(int i=0;i<87;i++) {
          if(any(lessThan(uvw,vec3(0.))) || any(greaterThan(uvw,vec3(1.))) || alpha>0.992) break;
          vec2 sampleData=texture(volume,uvw).rg;
          float weight=sampleData.r*0.34*(1.-alpha);
          float light=clamp(0.52*uvw.y+0.75*sampleData.g,0.,1.);
          vec3 shade=mix(vec3(0.158,0.093,0.251),vec3(0.57,0.47,0.75),smoothstep(0.09,0.64,light));
          float dusk=smoothstep(0.25,0.87,uvw.x+sampleData.g*0.15);
          shade=mix(shade,vec3(1.,0.33,0.27),dusk*0.78);
          shade=mix(shade,vec3(1.,0.84,0.82),smoothstep(0.58,1.,light));
          sum+=weight*shade;
          alpha+=weight;
          uvw+=stepDir;
        }
        if(alpha<0.004) discard;
        gl_FragColor=vec4(sum/alpha,alpha*fade);
        #include <colorspace_fragment>
      }`})}function Z5(){const e=new ve;e.name="clouds";const t=Y5(),n=new ar(4,2,2),r=[],i=[{axis:new A(.3,1,.2).normalize(),start:2.48,speed:.022,height:4.4,scale:1.09,yaw:.22},{axis:new A(-.6,.4,.7).normalize(),start:4.66,speed:-.016,height:5.1,scale:.89,yaw:-.42}];for(const h of i){const d=new me(n,J5(t));d.scale.setScalar(h.scale),d.renderOrder=1;const p=new me(new gn(1,16,8),new kt({colorWrite:!1,depthWrite:!1}));p.scale.set(1.24,.45,.6),p.position.y=-.17,p.castShadow=!0,d.add(p);const v=new ve;v.add(d);const b=Math.abs(h.axis.y)<.9?new A(0,1,0):new A(1,0,0),m=b.sub(h.axis.clone().multiplyScalar(b.dot(h.axis))).normalize();r.push({mesh:d,pivot:v,def:h,dir0:m}),e.add(v)}const a=new lt,s=new A,o=new A,u=new A,c=new A,l=new Me;return{group:e,clouds:r,update(h,d){for(const p of r){a.setFromAxisAngle(p.def.axis,p.def.start+h*p.def.speed),s.copy(p.dir0).applyQuaternion(a);const v=ke+p.def.height+Math.sin(h*.5+p.def.start)*.12;p.mesh.position.copy(s).multiplyScalar(v),o.crossVectors(p.def.axis,s).normalize(),u.crossVectors(o,s),p.mesh.quaternion.setFromRotationMatrix(l.makeBasis(o,s,u)),p.mesh.rotateY(p.def.yaw),p.mesh.getWorldPosition(c);const b=c.distanceTo(d.position);p.mesh.material.uniforms.fade.value=Xt.smoothstep(b,3,6),p.mesh.visible=p.mesh.material.uniforms.fade.value>.02}}}}function Q5(e){const t=e.frame.r.clone(),n=e.frame.n.clone(),r=new A().crossVectors(t,n).normalize(),i=new Me().makeBasis(t,n,r);return new lt().setFromRotationMatrix(i)}function $5(e){const t=Se.map(n=>{const r=new ve;r.name="site-"+n.id,r.position.copy(n.n).multiplyScalar(ke+qo-.012),r.quaternion.copy(Q5(n));const i=new ve;i.scale.setScalar(n.scale),r.add(i);const[a,s,o]=n.bounds,u=new me(new ar(a*2,s,o*2),new kt);u.position.y=s/2,u.visible=!1,u.userData.siteId=n.id,i.add(u);const c=n.core*ke*(n.kind==="building"?1.02:.95),l=new me(new la(c-.08,c,72),new kt({color:16773560,transparent:!0,opacity:0,depthWrite:!1,side:St}));return l.rotation.x=-Math.PI/2,l.position.y=.05,l.renderOrder=3,r.add(l),e.add(r),{site:n,group:r,content:i,proxy:u,ring:l,model:null,anim:null,hover:0,active:0}});return{entries:t,byId:Object.fromEntries(t.map(n=>[n.site.id,n])),proxies:t.map(n=>n.proxy),setModel(n,r,i){n.model&&(n.content.remove(n.model),ex(n.model)),n.model=r,n.anim=i||null,n.content.add(r),n.group.updateWorldMatrix(!0,!0);const a=[];r.traverse(s=>{s.isLight&&a.push(s)});for(const s of a)e.attach(s)},update(n,r){for(const i of t){const a=Math.max(i.hover*.55,i.active*.9),s=i.ring.material.opacity+(a*(.75+.25*Math.sin(n*3))-i.ring.material.opacity)*Math.min(1,r*6);i.ring.material.opacity=s,i.ring.visible=s>.01&&i.group.visible,i.anim&&i.group.visible&&i.anim(n,r)}}}}function ex(e){e.traverse(t=>{t.geometry&&t.geometry.dispose();const n=t.material?Array.isArray(t.material)?t.material:[t.material]:[];for(const r of n){for(const i in r)r[i]&&r[i].isTexture&&r[i].dispose();r.dispose()}})}var Lt=(e,t,n,r,i,a=[0,0,0],s={})=>{const o=new me(new ar(e,t,n),r.isMaterial?r:nt(r,s));return o.position.set(...i),o.rotation.set(...a),o},Ft=(e,t,n,r=[1,1,1],i={})=>{const a=new me(new gn(e,16,12),t.isMaterial?t:nt(t,i));return a.position.set(...n),a.scale.set(...r),a},Nt=(e,t,n,r,i,a=[0,0,0],s={},o=16)=>{const u=new me(new Qt(t,e,n,o),r.isMaterial?r:nt(r,s));return u.position.set(...i),u.rotation.set(...a),u},xs=(e,t,n,r,i=[0,0,0],a={})=>{const s=new me(new Go(e,t,8,22),n.isMaterial?n:nt(n,a));return s.position.set(...r),s.rotation.set(...i),s},hr=(e,t,n,r,i,a={})=>xs(t,r,i,[0,e,n],[Math.PI/2,0,0],a);function tx(e,{band:t=2039592,board:n=2039592,trim:r=15317321}={}){const i=new ve;e.add(i),i.add(Nt(.142,.146,.05,t,[0,.095,-.004],[-.06,0,0],{roughness:.6},22)),i.add(Nt(.15,.15,.011,r,[0,.068,-.004],[-.06,0,0],{metalness:.7,roughness:.3},22)),i.add(Lt(.24,.012,.15,n,[0,.128,-.008],[-.05,0,0])),i.add(Lt(.245,.005,.155,r,[0,.134,-.008],[-.05,0,0],{metalness:.7,roughness:.3}));const a=[nt(16774345,{roughness:.3}),nt(14242607,{roughness:.3})];for(let s=0;s<7;s++)for(let o=0;o<2;o++)i.add(Ft(.0075,a[(s+o)%2],[-.09+s*.03,.118-o*.017,.085]));return i}function ih(e,t,n=.235,r=.16,i=.108){const a=new ve;return e.add(a),a.add(Lt(.026,.13,.01,t,[-.032,(n+r)/2,i],[.1,0,-.5])),a.add(Lt(.026,.11,.01,t,[.036,(n+r)/2+.006,i-.004],[.1,0,.5])),a}function nx(e,t,n,r){const i=new ve;return e.add(i),i.add(Ft(.02,t,[-.02,n,r],[1.2,.75,.5])),i.add(Ft(.02,t,[.02,n,r],[1.2,.75,.5])),i.add(Ft(.009,t,[0,n,r])),i}function rx(e,t,{y:n=.2,r=.105,tube:i=.022}={}){const a=new ve;return e.add(a),a.add(xs(r,i,t,[0,n,.012],[Math.PI/2,0,0],{roughness:.92})),a}var ix={emperor(e){e.longRobe=!0,e.torso.add(hn(15975758,{map:At("cloud","#f3c54e","#d9532f","#c23b2c"),mapRepeat:2,roughness:.7})),e.torso.add(hr(.3,.116,.014,.017,5222010,{roughness:.5})),e.torso.add(hr(.575,.072,.006,.012,12729132)),e.torso.add(ih(e.torso,12729132)),e.skirt.add(Jr(15975758,{hem:.012,flare:.05,map:At("cloud","#f3c54e","#d9532f","#c23b2c"),mapRepeat:2,roughness:.7}));for(const t of[e.armL,e.armR])t.add(yn(15975758,{len:.26,r0:.056,r1:.05,cuff:12729132,map:At("cloud","#f3c54e","#d9532f","#c23b2c")}));e.head.add(tx(e.head)),e.handR.add(Nt(.012,.016,.22,9067068,[0,.03,.02],[.4,0,0]))},scholar(e){e.longRobe=!0,e.torso.add(hn(12575708,{map:At("bamboo","#c3e6de","#7fb7a3","#2f4f6a"),mapRepeat:2})),e.torso.add(hr(.305,.116,.014,.014,3100522)),e.torso.add(ih(e.torso,3100522)),e.skirt.add(Jr(12575708,{hem:.012,flare:.04,map:At("bamboo","#c3e6de","#7fb7a3","#2f4f6a"),mapRepeat:2}));for(const i of[e.armL,e.armR])i.add(yn(12575708,{len:.26,r0:.058,r1:.055,cuff:3100522}));const t=new ve;e.head.add(t),t.add(Ft(.148,2897232,[0,.115,-.018],[1.05,.52,1.05],{roughness:.9})),t.add(Ft(.068,2897232,[0,.175,-.026],[1,.85,1],{roughness:.9}));for(const i of[-.04,.04])t.add(Lt(.024,.19,.005,2897232,[i,.03,-.155],[.28,0,i*2]));const n=new mi(.1,16,Math.PI*.18,Math.PI*.64),r=new me(n,nt(16775920,{side:St,map:At("bamboo","#fffaf0","#7fb7a3","#fffaf0")}));r.rotation.set(0,Math.PI/2,0),r.position.set(0,0,.02),e.handR.add(r)},survivor(e){e.torso.add(hn(8227915,{map:At("weave","#7d8c4b","#3b4420")})),e.torso.add(hr(.302,.117,.014,.014,5981744));for(const n of[-.06,.06])e.torso.add(Lt(.05,.045,.016,7043645,[n,.14,.088]));for(const n of[e.armL,e.armR])n.add(yn(8227915,{len:.225,r0:.052,r1:.044,cuff:7043645}));for(const n of[e.legL,e.legR]);e.legL.add(Wt(5067584,{cuff:3817526})),e.legR.add(Wt(5067584,{cuff:3817526}));const t=new ve;e.head.add(t),t.add(xs(.168,.024,14239791,[0,.095,0],[Math.PI/2-.12,0,0],{roughness:.9})),t.add(Ft(.028,14239791,[0,.09,-.175],[1.4,1,.8]));for(const n of[-.055,.055])t.add(Nt(.033,.033,.028,4472890,[n,.135,.145],[Math.PI/2-.4,0,0],{metalness:.4,roughness:.4},14)),t.add(Nt(.024,.024,.03,10475775,[n,.137,.152],[Math.PI/2-.4,0,0],{roughness:.1,metalness:.2},14));e.back.add(Lt(.17,.19,.085,10119999,[0,.16,-.115])),e.back.add(Lt(.14,.05,.03,8345651,[0,.09,-.16])),e.back.add(Nt(.05,.05,.17,14206874,[0,.25,-.125],[0,0,Math.PI/2])),e.handR.add(Nt(.016,.021,.1,4013373,[0,.02,.03],[Math.PI/2,0,0],{metalness:.5,roughness:.4},12))},director(e){e.torso.add(hn(13280620,{map:At("weave","#caa56c","#8a6b3c")}));for(const r of[-.06,.06])for(const i of[.11,.2])e.torso.add(Lt(.042,.034,.014,11767640,[r,i,.09]));e.torso.add(rx(e.torso,14702413,{y:.245,r:.085,tube:.026})),e.torso.add(Lt(.036,.14,.016,14702413,[.045,.18,.085],[.08,0,.12]));for(const r of[e.armL,e.armR])r.add(yn(13280620,{len:.225,r0:.052,r1:.044,cuff:11767640}));e.legL.add(Wt(9402965,{cuff:7167038})),e.legR.add(Wt(9402965,{cuff:7167038}));const t=new ve;e.head.add(t),t.add(Ft(.165,13781055,[.015,.145,-.01],[1.05,.36,1.05],{roughness:.95})),t.add(Ft(.011,13781055,[.02,.2,-.01]));const n=new ve;e.handR.add(n),n.add(Nt(.02,.06,.12,16777215,[0,.02,.075],[Math.PI/2,0,0],{roughness:.4},16)),n.add(Nt(.011,.011,.055,3355443,[0,-.02,0],[0,0,0],{},10))},drama_lead(e){e.longRobe=!0,e.torso.add(hn(16183782,{map:At("cloud","#f6f1e6","#e5d3b0","#b2302b"),mapRepeat:2})),e.torso.add(hr(.305,.116,.014,.014,2039592)),e.torso.add(ih(e.torso,11677739)),e.skirt.add(Jr(16183782,{hem:.012,flare:.04,map:At("cloud","#f6f1e6","#e5d3b0","#b2302b"),mapRepeat:2})),e.back.add(Jr(11677739,{hem:.075,flare:.075,back:!0}));for(const r of[e.armL,e.armR])r.add(yn(16183782,{len:.26,r0:.058,r1:.055,cuff:11677739}));const t=new ve;e.head.add(t),t.add(Ft(.052,1315866,[0,.19,-.035],[1,.8,1])),t.add(Nt(.038,.046,.036,15317321,[0,.2,-.035],[0,0,0],{metalness:.7,roughness:.3},14)),t.add(Nt(.0045,.0045,.14,15317321,[0,.205,-.035],[0,0,Math.PI/2],{metalness:.7,roughness:.3},8));const n=new ve;e.handR.add(n),n.add(Nt(.02,.02,.13,15983552,[0,0,.03],[0,0,Math.PI/2],{},14));for(const r of[-.072,.072])n.add(Nt(.011,.011,.026,9067068,[r,0,.03],[0,0,Math.PI/2],{},10))},designer(e){e.torso.add(hn(5815733)),e.torso.add(Jr(16774886,{hem:.16,flare:.028,front:!0,open:Math.PI*1.15,map:At("splash","#fff6e6","#000")}));for(const i of[e.armL,e.armR])i.add(yn(5815733,{len:.225,r0:.05,r1:.042,cuff:16774886}));e.legL.add(Wt(4938347)),e.legR.add(Wt(4938347));const t=new ve;e.head.add(t),t.add(Ft(.165,15905076,[-.02,.14,-.012],[1.08,.34,1.08],{roughness:.95})),t.add(Ft(.011,15905076,[-.02,.198,-.012])),t.add(Nt(.005,.005,.12,16765286,[.15,.06,.02],[.3,0,.9],{},8));const n=new ve;e.handL.add(n);const r=new me(new Qt(.068,.068,.009,20),nt(15320207));r.rotation.x=Math.PI/2-.3,n.add(r),["#ff6b6b","#ffd166","#4dabf7","#8ce99a","#b197fc"].forEach((i,a)=>{const s=a*1.1;n.add(Ft(.011,new xe(i),[Math.cos(s)*.04,Math.sin(s)*.04,.011]))}),n.position.set(0,.02,.055),e.handR.add(Nt(.0045,.006,.14,9067068,[0,.03,.04],[.5,0,0],{},8))},phone_steward(e){e.torso.add(hn(2303535,{open:.7})),e.torso.add(hn(16447730,{scale:.97,yTop:.6})),e.torso.add(nx(e.torso,12729159,.255,.075));for(const n of[.11,.16,.21])e.torso.add(Ft(.008,15317321,[0,n,.088],[1,1,.5],{metalness:.7,roughness:.3}));e.skirt.add(Jr(2303535,{hem:.075,flare:.04,back:!0})),e.legL.add(Wt(2303535)),e.legR.add(Wt(2303535));for(const n of[e.armL,e.armR])n.add(yn(2303535,{len:.225,r0:.052,r1:.044,cuff:16777215}));e.head.add(Ft(.016,2829099,[-.165,-.02,.02]));const t=new ve;e.handR.add(t),t.add(Lt(.055,.1,.009,4877559,[0,.03,.05],[.3,0,0],{roughness:.3})),t.add(Lt(.045,.085,.002,10481872,[0,.03,.056],[.3,0,0],{emissive:7069872,emissiveIntensity:.6}))},programmer(e){e.torso.add(hn(7127692,{map:At("circuit","#6cc28c","#4ea06e")})),e.torso.add(Lt(.11,.05,.014,6271614,[0,.12,.088]));for(const r of[-.022,.022])e.torso.add(Nt(.0035,.0035,.08,16777215,[r,.215,.075],[0,0,0],{},6));for(const r of[e.armL,e.armR])r.add(yn(7127692,{len:.23,r0:.052,r1:.044,cuff:6271614}));e.legL.add(Wt(4147797)),e.legR.add(Wt(4147797));const t=new ve;e.head.add(t),t.add(xs(.185,.013,3093826,[0,.05,-.004],[.1,0,0],{roughness:.4}));for(const r of[-.178,.178])t.add(Nt(.044,.044,.036,16747109,[r,.04,0],[0,0,Math.PI/2],{roughness:.4},14));e.back.add(xs(.09,.03,6271614,[0,.24,-.05],[-1.3,0,Math.PI],{roughness:.85}));const n=new ve;e.handL.add(n),n.add(Lt(.14,.007,.095,13225686,[0,0,.05],[0,0,0],{metalness:.5,roughness:.35})),n.add(Lt(.14,.09,.005,13225686,[0,.045,.004],[-.25,0,0],{metalness:.5,roughness:.35})),n.add(Lt(.125,.072,.002,1846074,[0,.045,.008],[-.25,0,0],{emissive:3134363,emissiveIntensity:.4,map:At("circuit","#1c2b3a","#2fd39b")})),n.position.set(.035,0,.02),n.rotation.y=-.6},curator(e){e.torso.add(hn(15917764)),e.torso.add(Jr(16777215,{hem:.16,flare:.03,front:!0,open:Math.PI*1.1,map:At("stripes","#ffffff","#f4a259","#ffffff")})),e.torso.add(hr(.255,.082,.006,.02,16032345));for(const r of[e.armL,e.armR])r.add(yn(15917764,{len:.225,r0:.05,r1:.042,cuff:16032345}));e.legL.add(Wt(7040888)),e.legR.add(Wt(7040888));const t=new ve;e.head.add(t),t.add(Nt(.115,.12,.085,16777215,[0,.15,-.01],[-.06,0,0],{roughness:.95},18)),[[0,.235,-.018,.098],[.066,.215,0,.066],[-.066,.215,-.026,.066],[0,.215,.062,.066],[0,.215,-.085,.066]].forEach(([r,i,a,s])=>t.add(Ft(s,16777215,[r,i,a],[1,.85,1],{roughness:.95})));const n=new ve;e.handL.add(n),n.add(new me(new gn(.055,18,8,0,Math.PI*2,Math.PI/2,Math.PI/2),nt(5939416,{side:St,roughness:.4}))),n.add(Ft(.05,15774554,[0,-.007,0],[1,.3,1],{roughness:.6})),n.add(Ft(.013,7127914,[.018,.006,.008],[1,.5,1])),n.add(Ft(.011,14702413,[-.018,.006,-.008],[1,.5,1]));for(const r of[-.008,.008])n.add(Nt(.0028,.0036,.14,14200954,[r,.04,0],[.6,0,.1],{},6));n.position.set(0,.045,.06)},wizard(e){e.longRobe=!0,e.torso.add(hn(9138134,{map:At("stars","#8b6fd6","#ffe28a","#ffffff"),mapRepeat:2})),e.torso.add(hr(.25,.09,.006,.02,16769674)),e.skirt.add(Jr(9138134,{hem:.01,flare:.06,map:At("stars","#8b6fd6","#ffe28a","#ffffff"),mapRepeat:2})),e.skirt.add(hr(.06,.16,.014,.013,16769674));for(const c of[e.armL,e.armR])c.add(yn(9138134,{len:.26,r0:.06,r1:.052,cuff:16769674,map:At("stars","#8b6fd6","#ffe28a","#ffffff")}));const t=new ve;e.head.add(t);const n=new me(new Qt(.255,.255,.013,30),nt(7099832,{roughness:.85}));n.position.set(0,.115,0),n.rotation.x=-.08,t.add(n);const r=new Fc(.145,.34,26,6),i=r.attributes.position;for(let c=0;c<i.count;c++){const l=(i.getY(c)+.17)/.34;i.setZ(c,i.getZ(c)-l*l*.11)}r.computeVertexNormals();const a=new me(r,nt(8086217,{roughness:.85,map:At("stars","#7b62c9","#ffe28a","#ffffff")}));a.position.set(0,.28,-.02),a.rotation.x=-.08,t.add(a),t.add(hr(.14,.142,0,.014,16769674));const s=new ve;e.handR.add(s),s.add(Nt(.006,.009,.2,8015669,[0,.05,.03],[.35,0,0],{},10));const o=new ko;for(let c=0;c<10;c++){const l=c*Math.PI/5+Math.PI/2,h=c%2?.014:.034;o[c?"lineTo":"moveTo"](Math.cos(l)*h,Math.sin(l)*h)}const u=new me(new Ho(o,{depth:.011,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:2}),nt(16767068,{emissive:16761402,emissiveIntensity:.9}));u.position.set(0,.16,.065),s.add(u)},racer(e){const t=At("stripes","#ff8a3d","#ffffff","#1f2430");e.torso.add(hn(16747069,{map:t,roughness:.6})),e.torso.add(hr(.25,.09,.006,.016,2040880)),e.torso.add(Lt(.06,.03,.008,16777215,[.055,.17,.088],[0,.3,0]));for(const s of[e.armL,e.armR])s.add(yn(16747069,{len:.23,r0:.052,r1:.044,cuff:2040880,map:t}));e.legL.add(Wt(16747069,{map:t,cuff:2040880})),e.legR.add(Wt(16747069,{map:t,cuff:2040880}));const n=new ve;e.head.add(n),n.add(Ft(.175,16747069,[0,.12,-.005],[1,.6,1.03],{roughness:.7}));const r=new me(new Qt(.128,.128,.011,20,1,!1,-Math.PI/2,Math.PI),nt(16777215));r.position.set(0,.115,.115),r.rotation.x=.18,r.scale.z=.85,n.add(r);const i=new ve;e.handL.add(i),i.add(Ft(.085,16777215,[0,0,0],[1,1,1],{roughness:.25})),i.add(Ft(.086,16747069,[0,0,0],[1.01,.4,1.01],{roughness:.3}));const a=new me(new gn(.087,16,8,-.9,1.8,1.1,.7),nt(2240583,{roughness:.1,metalness:.4}));a.rotation.y=Math.PI/2,i.add(a),i.position.set(.05,.03,.02)},planner(e){e.torso.add(hn(15721416,{open:.55})),e.torso.add(hn(6061306,{scale:.97,yTop:.6}));for(const i of[-1,1])e.torso.add(Lt(.026,.17,.01,3129254,[i*.04,.18,.09],[.1,0,i*-.25]));for(const i of[e.armL,e.armR])i.add(yn(15721416,{len:.23,r0:.052,r1:.044,cuff:6061306}));e.legL.add(Wt(4082278)),e.legR.add(Wt(4082278)),e.head.add(Ft(.014,3129254,[.163,-.02,.03],[1,1,1],{emissive:3129254,emissiveIntensity:.8}));const t=new ve;t.name="holo",e.torso.add(t);const n=new kt({color:11204351,transparent:!0,opacity:.85,side:St,depthWrite:!1,blending:Ba,map:At("circuit","#0b2a44","#bdfcff")});for(let i=0;i<3;i++){const a=new me(new Vr(.1,.07),n),s=i/3*Math.PI*2;a.position.set(Math.cos(s)*.25,.3+i*.065,Math.sin(s)*.25),a.lookAt(0,.3+i*.065,0),t.add(a)}const r=new ve;e.handR.add(r),r.add(Lt(.09,.12,.007,16054011,[0,.03,.05],[.3,0,0],{roughness:.4})),r.add(Lt(.078,.1,.002,8384767,[0,.03,.056],[.3,0,0],{emissive:4178128,emissiveIntensity:.7}))},daily(e){e.torso.add(hn(15789282,{map:At("knit","#f0ece2","#cfc7b6")})),e.legL.add(Wt(3095114,{cuff:2568253})),e.legR.add(Wt(3095114,{cuff:2568253}));for(const t of[e.armL,e.armR])t.add(yn(15789282,{len:.23,r0:.052,r1:.05,cuff:14670026,map:At("knit","#f0ece2","#cfc7b6")}))}},Np=Object.fromEntries(Object.entries(ix).map(([e,t])=>[e,n=>{t(n);for(const r of["torso","back"])for(const i of n[r].children)i.geometry?.isBufferGeometry&&i.geometry.type==="BufferGeometry"||i.name!=="holo"&&i.position.y<.29&&(i.position.y+=Ze.hipY);["emperor","scholar","director","designer","curator","wizard","racer"].includes(e)&&(n.head.position.y=["emperor","scholar"].includes(e)?.065:.035)}])),Ip=1.02,Ze={hipY:.3,chestY:.3,shoulderY:.555,neckY:.6,headY:.8,shoulderX:.12,armUpper:.135,armFore:.115,hipX:.062,thigh:.152,shin:.126,footY:.022},ax=15977910,nt=(e,t={})=>new Sn({color:e,roughness:.78,metalness:0,...t});function At(e,t,n,r="#ffffff"){const i=document.createElement("canvas");i.width=512,i.height=256;const a=i.getContext("2d");a.fillStyle=t,a.fillRect(0,0,512,256);let s=7;const o=()=>(s=s*16807%2147483647)/2147483647,u=(l,h,d)=>{a.beginPath();for(let p=0;p<10;p++){const v=p*Math.PI/5-Math.PI/2,b=p%2?d*.45:d;a.lineTo(l+Math.cos(v)*b,h+Math.sin(v)*b)}a.closePath(),a.fill()};if(e==="cloud"){a.strokeStyle=n,a.lineWidth=5,a.lineCap="round";for(let l=0;l<14;l++){const h=l%7*76+(l>6?38:0),d=l>6?170:70;a.beginPath(),a.arc(h,d,16,Math.PI,Math.PI*2.6),a.stroke(),a.beginPath(),a.arc(h+26,d+4,11,Math.PI*1.1,Math.PI*2.7),a.stroke()}a.fillStyle=r;for(let l=0;l<512;l+=16)a.fillRect(l,236,9,20)}else if(e==="stars")for(let l=0;l<70;l++)a.fillStyle=o()<.7?n:r,u(o()*512,o()*256,3+o()*7);else if(e==="stripes")a.fillStyle=n,a.fillRect(0,0,512,22),a.fillRect(236,0,18,256),a.fillRect(0,120,512,10),a.fillStyle=r,a.fillRect(256,0,8,256);else if(e==="splash")for(let l=0;l<40;l++)a.fillStyle=["#ff6b6b","#ffd166","#4dabf7","#8ce99a","#b197fc"][l%5],a.beginPath(),a.ellipse(o()*512,o()*256,4+o()*9,3+o()*6,o()*3,0,7),a.fill();else if(e==="circuit"){a.strokeStyle=n,a.lineWidth=3;for(let l=0;l<26;l++){let h=o()*512,d=o()*256;a.beginPath(),a.moveTo(h,d),h+=30+o()*40,a.lineTo(h,d),d+=(o()-.5)*60,a.lineTo(h+20,d),a.stroke(),a.fillStyle=n,a.beginPath(),a.arc(h+20,d,4,0,7),a.fill()}}else if(e==="weave"){a.globalAlpha=.18,a.fillStyle=n;for(let l=0;l<256;l+=6)a.fillRect(0,l,512,2);for(let l=0;l<512;l+=6)a.fillRect(l,0,2,256);a.globalAlpha=1}else if(e==="bamboo"){a.strokeStyle=n,a.lineWidth=3;for(let l=0;l<8;l++){const h=30+l*64;a.beginPath(),a.moveTo(h,256),a.quadraticCurveTo(h+10,150,h-6,60),a.stroke(),a.fillStyle=n;for(let d=0;d<3;d++)a.beginPath(),a.ellipse(h+8,200-d*50,14,4,-.6,0,7),a.fill()}a.fillStyle=r,a.fillRect(0,236,512,20)}else if(e==="knit"){a.strokeStyle=n,a.lineWidth=3,a.globalAlpha=.5;for(let l=4;l<256;l+=12)for(let h=0;h<512;h+=12)a.beginPath(),a.moveTo(h,l),a.lineTo(h+6,l+6),a.lineTo(h+12,l),a.stroke();a.globalAlpha=1}const c=new fi(i);return c.colorSpace=mt,c.wrapS=c.wrapT=fr,c.anisotropy=8,c}var Es=(e,t,n,r,i,a=[0,0,0],s={},o=16)=>{const u=new me(new Qt(t,e,n,o),r.isMaterial?r:nt(r,s));return u.position.set(...i),u.rotation.set(...a),u},ah=(e,t,n,r=[1,1,1],i={})=>{const a=new me(new gn(e,18,12),t.isMaterial?t:nt(t,i));return a.position.set(...n),a.scale.set(...r),a},sx=[[.3,.108,.076,.012],[.34,.112,.079,.014],[.38,.114,.081,.016],[.42,.113,.08,.017],[.46,.11,.077,.016],[.5,.104,.072,.014],[.545,.094,.065,.01],[.585,.07,.052,.006],[.605,.044,.038,.004]];function hn(e,{map:t=null,mapRepeat:n=1,scale:r=1,roughness:i=.82,open:a=0,yTop:s=.605}={}){const o=sx.filter(v=>v[0]<=s+1e-6),u=34,c=[],l=[],h=[];o.forEach(([v,b,m,x],g)=>{for(let f=0;f<=u;f++){const E=a/2+(Math.PI*2-a)*f/u;c.push(Math.sin(E)*b*r,v,x+Math.cos(E)*m*r),l.push(f/u*n,(v-.3)/.31)}});for(let v=0;v<o.length-1;v++)for(let b=0;b<u;b++){const m=v*(u+1)+b,x=m+1,g=m+u+1,f=g+1;h.push(m,g,x,x,g,f)}const d=new Je;d.setAttribute("position",new Ae(c,3)),d.setAttribute("uv",new Ae(l,2)),d.setIndex(h),d.computeVertexNormals();const p=new me(d,nt(e,{map:t,roughness:i,side:St}));return p.userData.garment=!0,p}function Jr(e,{hem:t=.055,flare:n=.045,map:r=null,mapRepeat:i=1,back:a=!1,front:s=!1,open:o=0,roughness:u=.85}={}){const c=[[.315,.112,.079],[.3,.115,.081]],l=Math.max(2,Math.round((.3-t)/.03));for(let f=1;f<=l;f++){const E=f/l;c.push([.3-(.3-t)*E,.115+n*E,.081+(n+.012)*E])}const h=34,d=[],p=[],v=[],b=Math.PI*2-o,m=a?Math.PI*.6:s?-b/2:o/2,x=a?Math.PI*1.4:s?b/2:b+o/2;c.forEach(([f,E,y],_)=>{for(let F=0;F<=h;F++){const C=m+(x-m)*F/h;d.push(Math.sin(C)*E,f,.014+Math.cos(C)*y),p.push(F/h*i,(.3-f)/(.3-t+1e-4))}});for(let f=0;f<c.length-1;f++)for(let E=0;E<h;E++){const y=f*(h+1)+E,_=y+1,F=y+h+1,C=F+1;v.push(y,F,_,_,F,C)}const g=new Je;return g.setAttribute("position",new Ae(d,3)),g.setAttribute("uv",new Ae(p,2)),g.setIndex(v),g.computeVertexNormals(),new me(g,nt(e,{map:r,roughness:u,side:St}))}function yn(e,{len:t=Ze.armUpper+Ze.armFore+.02,r0:n=.05,r1:r=.038,cuff:i=null,map:a=null}={}){const s=new ve,o=Math.min(t,Ze.armUpper),u=new Qt(n,n*.94,o,18,1);u.translate(0,-o/2,0);const c=new me(u,nt(e,{map:a,side:St,roughness:.84}));s.add(c),s.add(ah(n*.98,e,[0,-.005,0],[1,.7,1]));const l=new ve,h=Math.max(.035,t-o);return l.add(Es(r,n*.94,h,nt(e,{map:a}),[0,-h/2,0])),l.add(ah(n*.94,nt(e,{map:a}),[0,0,0],[1,.85,1])),i&&l.add(Es(r*1.08,r*1.08,.026,i,[0,-h+.012,0])),s.userData.lower=l,s}function Wt(e,{map:t=null,len:n=Ze.thigh+Ze.shin,r0:r=.058,r1:i=.052,cuff:a=null}={}){const s=new ve,o=new Qt(r,i,Ze.thigh,18,1);o.translate(0,-Ze.thigh/2,0),s.add(new me(o,nt(e,{map:t,side:St,roughness:.86})));const u=new ve,c=n-Ze.thigh;return u.add(Es(i*.94,i,c,nt(e,{map:t}),[0,-c/2,0])),u.add(ah(i,nt(e,{map:t}),[0,0,0],[1,.95,1])),a&&u.add(Es(i,i,.024,a,[0,-c+.012,0])),s.userData.lower=u,s}function ox(e){const t=new ve;t.name="avatarBody";const n=new ve;n.position.y=Ze.hipY,t.add(n);const r=new ve;n.add(r);const i=new ve;i.position.y=Ze.headY-Ze.hipY,r.add(i);const a=nt(ax,{roughness:.62}),s=new me(new gn(.1,18,12),nt(15262420,{roughness:.85}));s.visible=!1,s.scale.set(1,.7,.78),s.position.y=.02,n.add(s);const o=new me(new Wr(.088,.16,6,16),nt(15920868,{roughness:.85}));o.visible=!1,o.position.y=.155,o.scale.set(1,1,.82),r.add(o);const u=new me(new Qt(.047,.055,.1,18),a);u.position.y=.31,r.add(u);const c=E=>{const y=new ve;y.position.set(E*Ze.shoulderX,Ze.shoulderY-Ze.hipY,.004),r.add(y);const _=new me(new Wr(.037,Ze.armUpper-.02,4,12),a);_.position.y=-Ze.armUpper/2,y.add(_);const F=new ve;F.position.y=-Ze.armUpper,y.add(F);const C=new me(new Wr(.033,Ze.armFore-.02,4,12),a);C.position.y=-Ze.armFore/2,F.add(C);const M=new ve;M.position.y=-Ze.armFore,F.add(M);const k=new me(new gn(.036,14,10),a);k.scale.set(.95,1.1,.9),M.add(k);const P=new me(new Wr(.012,.02,3,8),a);return P.position.set(E*-.026,.005,.014),P.rotation.z=E*.5,M.add(P),{shoulder:y,elbow:F,wrist:M,upper:_,fore:C,hand:k}},l=c(1),h=c(-1),d=E=>{const y=new ve;y.position.set(E*Ze.hipX,.005,.008),n.add(y);const _=new me(new Wr(.05,Ze.thigh-.03,4,12),a);_.position.y=-Ze.thigh/2,y.add(_);const F=new ve;F.position.y=-Ze.thigh,y.add(F);const C=new me(new Wr(.044,Ze.shin-.03,4,12),a);C.position.y=-Ze.shin/2,F.add(C);const M=new ve;M.position.y=-Ze.shin,F.add(M);const k=new me(new gn(.048,14,10),nt(16184558,{roughness:.7}));k.scale.set(.85,.62,1.25),k.position.set(0,Ze.footY-.01,.018),M.add(k);const P=new me(new Qt(.04,.04,.012,14),nt(14275526,{roughness:.9}));return P.position.set(0,Ze.footY-.032,.018),M.add(P),{hip:y,knee:F,ankle:M,thigh:_,shin:C,foot:k,sole:P}},p=d(1),v=d(-1),b=[s,o,u,l.upper,l.fore,l.hand,h.upper,h.fore,h.hand,p.thigh,p.shin,p.foot,p.sole,v.thigh,v.shin,v.foot,v.sole],m={thigh:[p.thigh,v.thigh],shin:[p.shin,v.shin],foot:[p.foot,v.foot,p.sole,v.sole]},x=[u,l.upper,l.fore,l.hand,h.upper,h.fore,h.hand,p.thigh,p.shin,v.thigh,v.shin];function g(E){for(const y of[...m.thigh,...m.shin])y.visible=E}const f={torso:new ve,skirt:new ve,armL:new ve,armR:new ve,legL:new ve,legR:new ve,head:new ve,handL:new ve,handR:new ve,back:new ve};for(const E of["foreL","foreR","shinL","shinR"])f[E]=new ve;return f.head.position.y=0,f.torso.position.y=-Ze.hipY,f.back.position.y=-Ze.hipY,f.skirt.position.y=-Ze.hipY,r.add(f.torso,f.back),n.add(f.skirt),l.shoulder.add(f.armL),h.shoulder.add(f.armR),p.hip.add(f.legL),v.hip.add(f.legR),p.knee.add(f.shinL),v.knee.add(f.shinR),l.elbow.add(f.foreL),h.elbow.add(f.foreR),i.add(f.head),l.wrist.add(f.handL),h.wrist.add(f.handR),t.traverse(E=>{E.isMesh&&(E.castShadow=!0,E.receiveShadow=!0)}),{root:t,hips:n,torso:r,headMount:i,armL:l,armR:h,legL:p,legR:v,outfit:f,bodyMeshes:b,skinParts:x,setLegVisible:g,setHead(E){for(;i.children.length;)i.remove(i.children[0]);i.add(E),i.add(f.head)}}}function ux(e,t){const n={longRobe:!1};for(const r of Object.keys(e.outfit))n[r]=new ve;t(n);for(const r of["L","R"])for(const[i,a]of[["arm","fore"],["leg","shin"]])for(const s of n[i+r].children)s.userData.lower&&n[a+r].add(s.userData.lower);for(const r of Object.keys(e.outfit))n[r].traverse(i=>{i.isMesh&&(i.castShadow=!0,i.receiveShadow=!0)});return n}function lx(e,{walking:t,t:n,speed:r=1,boat:i=0,lean:a=0}){const s=n*8.2*r,o=t?1:0,u=Math.sin(n*1.9)*(1-o);e.legL.hip.rotation.x=Math.sin(s)*.62*o,e.legR.hip.rotation.x=Math.sin(s+Math.PI)*.62*o,e.legL.knee.rotation.x=Math.max(0,-Math.sin(s))*.95*o,e.legR.knee.rotation.x=Math.max(0,-Math.sin(s+Math.PI))*.95*o,e.legL.ankle.rotation.x=-e.legL.hip.rotation.x*.35,e.legR.ankle.rotation.x=-e.legR.hip.rotation.x*.35,e.armL.shoulder.rotation.x=Math.sin(s+Math.PI)*.5*o+(1-o)*(.03+u*.02),e.armR.shoulder.rotation.x=Math.sin(s)*.5*o+(1-o)*(.03+u*.02),e.armL.shoulder.rotation.z=.14+o*.05,e.armR.shoulder.rotation.z=-.14-o*.05,e.armL.elbow.rotation.x=-(.25+Math.max(0,Math.sin(s+Math.PI))*.35)*o-(1-o)*.16,e.armR.elbow.rotation.x=-(.25+Math.max(0,Math.sin(s))*.35)*o-(1-o)*.16,e.hips.position.y=Ze.hipY+(o?Math.abs(Math.sin(s))*.022-.006:u*.004),e.hips.rotation.z=o*Math.sin(s)*.05,e.hips.rotation.y=o*Math.sin(s)*.09,e.torso.rotation.x=o*.1+a*.12,e.torso.rotation.y=-o*Math.sin(s)*.12,e.headMount.rotation.y=o*Math.sin(s)*.06,e.headMount.rotation.x=-e.torso.rotation.x*.8,i>.5&&(e.legL.hip.rotation.x=.55,e.legR.hip.rotation.x=.55,e.legL.knee.rotation.x=.6,e.legR.knee.rotation.x=.6)}function cx(e,t,n){const r=matchMedia("(prefers-reduced-motion: reduce)").matches,i=ox(n),a=new ve;a.name="avatar";const s=new ve;a.add(s);const o=new ve;o.scale.setScalar(Ip),s.add(o),o.add(i.root),i.setHead(t);const u=new ve,c=new gn(.5,22,10,0,Math.PI*2,Math.PI/2,Math.PI/2);c.scale(.72,.4,1.2),u.add(new me(c,nt(15902298,{side:St})));const l=new me(new Go(.5,.038,8,28),nt(16777215));l.rotation.x=Math.PI/2,l.scale.set(.72,1.2,1),u.add(l),u.add(Es(.018,.018,.9,9067068,[0,.4,-.22]));const h=new Je;h.setAttribute("position",new Ae([0,.86,-.22,0,.18,-.22,0,.22,.28],3)),h.computeVertexNormals(),u.add(new me(h,nt(16775144,{side:St}))),u.traverse(R=>{R.isMesh&&(R.castShadow=!0)}),u.scale.setScalar(1e-4),u.visible=!1,a.add(u);const d=80,p=new Float32Array(d*3),v=[],b=new Je;b.setAttribute("position",new et(p,3));const m=new pc({color:16773544,size:.075,transparent:!0,opacity:0,depthWrite:!1,blending:Ba}),x=new mc(b,m);x.frustumCulled=!1,a.add(x);let g=1;e.add(a);const f={dir:Se[0].stand.clone(),heading:Se[0].frame.f.clone(),siteIndex:0,path:null,pathPos:0,speed:2.2,walking:!1,onArrive:null,target:0,outfit:"daily",pop:0,boatK:0,time:0},E=new Map;function y(R){for(const O of Object.keys(i.outfit))i.outfit[O].clear();f.outfit=R;let L=E.get(R);if(!L&&Np[R]){const O=ux(i,Np[R]);E.set(R,O),L=O}if(L)for(const O of Object.keys(i.outfit))i.outfit[O].add(L[O]);i.setLegVisible(!(L&&L.longRobe)),v.length=0;for(let O=0;O<d;O++){const Y=Math.random()*Math.PI*2,q=Math.random()*1.2;p.set([Math.cos(Y)*.28,q*.8,Math.sin(Y)*.28],O*3),v.push([Math.cos(Y)*(.5+Math.random()),.4+Math.random()*.9,Math.sin(Y)*(.5+Math.random())])}b.attributes.position.needsUpdate=!0,g=r?1:0,f.pop=r?0:1}y("daily");function _(){f.walking=!1,f.siteIndex=f.target;const R=Se[f.target];if(R){const O=R.n.clone().addScaledVector(f.dir,-R.n.dot(f.dir)).normalize(),Y=R.frame.f.clone().addScaledVector(f.dir,-R.frame.f.dot(f.dir)).normalize();f.heading.copy(Y).lerp(O,.3).normalize()}const L=f.onArrive;f.onArrive=null,L&&L()}function F(R,L,O,Y=!1){f.path=R,f.pathPos=0,f.walking=!Y&&R&&R.length>1,f.target=L,f.onArrive=O,f.walking||(R&&f.dir.copy(R[R.length-1]).normalize(),_())}function C(R){const L=zt(R);return ln(R).u<1&&L<cr?{h:cr,water:!0}:L<-.015?{h:0,water:!0}:{h:L,water:!1}}const M=new A,k=new A,P=new Me,S=new A;function B(R,L){if(f.time=L,f.walking){let j=f.speed*R/ke;for(;j>0&&f.walking;){const ee=Math.floor(f.pathPos),se=f.path[ee+1];if(!se){_();break}const le=f.dir.angleTo(se);le<=j?(f.dir.copy(se),f.pathPos=ee+1,j-=le,f.pathPos>=f.path.length-1&&_()):(k.copy(se).addScaledVector(f.dir,-se.dot(f.dir)).normalize(),f.heading.lerp(k,Math.min(1,R*10)).normalize(),f.dir.applyAxisAngle(k.clone().cross(f.dir).negate().normalize(),j).normalize(),j=0)}}const O=C(f.dir);f.boatK+=((O.water?1:0)-f.boatK)*Math.min(1,R*5),M.copy(f.dir),f.heading.addScaledVector(M,-f.heading.dot(M)).normalize(),S.crossVectors(M,f.heading).normalize(),P.makeBasis(S,M,f.heading),a.quaternion.setFromRotationMatrix(P);const Y=O.water?Math.sin(L*2.2)*.025:0;a.position.copy(M).multiplyScalar(ke+O.h+f.boatK*.13+Y),u.visible=f.boatK>.02,u.scale.setScalar(Math.max(1e-4,f.boatK*.7)),u.position.y=-.1,u.rotation.z=Math.sin(L*1.7)*.05,lx(i,{walking:f.walking&&f.boatK<.5,t:L,speed:1,boat:f.boatK}),f.pop=Math.max(0,f.pop-R*2.2);const q=1+Math.sin(f.pop*Math.PI)*.1;o.scale.setScalar(Ip*q),o.rotation.y=f.pop>0?(1-f.pop)*Math.PI*2:0;const ie=i.outfit.torso.getObjectByName("holo");if(ie&&(ie.rotation.y=L*.6),g<1){g+=R/1.3;for(let j=0;j<d;j++)p[j*3]+=v[j][0]*R,p[j*3+1]+=v[j][1]*R,p[j*3+2]+=v[j][2]*R,v[j][1]-=R*.9;b.attributes.position.needsUpdate=!0,m.opacity=Math.max(0,1-g)}else m.opacity=0}return{root:a,state:f,rig:i,setOutfit:y,walkTo:F,update:B,placeAt:R=>f.dir.copy(R).normalize(),localPosition:()=>a.position.clone(),headDir:()=>f.dir.clone()}}var kp=.638,hx=.8,dx=`#include <map_fragment>
{
  vec3 c = diffuseColor.rgb;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  float warm = smoothstep(0.004, 0.03, c.r - c.b);
  float dark = 1.0 - smoothstep(0.07, 0.2, l);
  diffuseColor.rgb = mix(c, vec3(0.018, 0.019, 0.025) + vec3(l) * 0.32, warm * dark);
}`;function px(e,t){const n=new ve;n.name="head";const r=t?t.capabilities.getMaxAnisotropy():8;if(e.updateMatrixWorld(!0),e.traverse(i=>{if(!i.isMesh)return;const a=i.geometry.clone();a.applyMatrix4(i.matrixWorld);const s=a.index?a.toNonIndexed():a,o=s.attributes.position,u=s.attributes.uv,c=s.attributes.normal,l={p:[],n:[],u:[]},h=[],d=kp,p=1e-6,v=new zr,b=new A,m=new A,x=new A,g=_=>_.y>=d;for(let _=0;_<o.count;_+=3){b.fromBufferAttribute(o,_),m.fromBufferAttribute(o,_+1),x.fromBufferAttribute(o,_+2);const F=g(b),C=g(m),M=g(x);if(F&&C&&M)for(const[k,P]of[[b,_],[m,_+1],[x,_+2]])l.p.push(k.x,k.y,k.z),c&&l.n.push(c.getX(P),c.getY(P),c.getZ(P)),u?l.u.push(u.getX(P),u.getY(P)):l.u.push(0,0);else if(F||C||M){const k=[[b,_],[m,_+1],[x,_+2],[b,_]],P=[];for(let S=0;S<3;S++){const[B,R]=k[S],[L,O]=k[S+1],Y=B.y>=d,q=L.y>=d;if(Y&&P.push({p:B.clone(),n:new A().fromBufferAttribute(c,R),uv:new he().fromBufferAttribute(u,R)}),Y!==q){const ie=(d-B.y)/(L.y-B.y),j=B.clone().lerp(L,ie);j.y=d,P.push({p:j,n:new A().fromBufferAttribute(c,R).lerp(new A().fromBufferAttribute(c,O),ie).normalize(),uv:new he().fromBufferAttribute(u,R).lerp(new he().fromBufferAttribute(u,O),ie)}),h.push(j.clone())}}for(let S=1;S<P.length-1;S++)for(const B of[P[0],P[S],P[S+1]])l.p.push(B.p.x,B.p.y,B.p.z),l.n.push(B.n.x,B.n.y,B.n.z),l.u.push(B.uv.x,B.uv.y)}}const f=new Je;f.setAttribute("position",new Ae(l.p,3)),f.setAttribute("normal",new Ae(l.n,3)),f.setAttribute("uv",new Ae(l.u,2)),f.computeBoundingSphere();const E=i.material.clone();E.map&&(E.map=E.map.clone(),E.map.anisotropy=r,E.map.needsUpdate=!0),E.metalness=Math.min(E.metalness??0,.2),E.envMapIntensity=.7,E.roughness=Math.min(E.roughness??1,.85),E.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <map_fragment>",dx)},E.customProgramCacheKey=()=>"avatar-black-hair";const y=new me(f,E);y.castShadow=!0,y.receiveShadow=!0,n.add(y)}),n.children.length){const i=new mi(.062,32);i.rotateX(Math.PI/2);const a=new me(i,new Sn({color:15977910,roughness:.72}));a.position.y=kp-.002,n.add(a)}return n.position.y=-hx,n}var _s=new A;function Nn(e,t,n,r,i,a){const s=2*Math.PI*i/4,o=Math.max(a-2*i,0),u=Math.PI/4;_s.copy(t),_s[r]=0,_s.normalize();const c=.5*s/(s+o),l=1-_s.angleTo(e)/u;return Math.sign(_s[n])===1?l*c:o/(s+o)+c+c*(1-l)}var fx=class extends ar{constructor(e=1,t=1,n=1,r=2,i=.1){if(r=r*2+1,i=Math.min(e/2,t/2,n/2,i),super(1,1,1,r,r,r),r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const s=new A,o=new A,u=new A(e,t,n).divideScalar(2).subScalar(i),c=this.attributes.position.array,l=this.attributes.normal.array,h=this.attributes.uv.array,d=c.length/6,p=new A,v=.5/r;for(let b=0,m=0;b<c.length;b+=3,m+=2)switch(s.fromArray(c,b),o.copy(s),o.x-=Math.sign(o.x)*v,o.y-=Math.sign(o.y)*v,o.z-=Math.sign(o.z)*v,o.normalize(),c[b+0]=u.x*Math.sign(s.x)+o.x*i,c[b+1]=u.y*Math.sign(s.y)+o.y*i,c[b+2]=u.z*Math.sign(s.z)+o.z*i,l[b+0]=o.x,l[b+1]=o.y,l[b+2]=o.z,Math.floor(b/d)){case 0:p.set(1,0,0),h[m+0]=Nn(p,o,"z","y",i,n),h[m+1]=1-Nn(p,o,"y","z",i,t);break;case 1:p.set(-1,0,0),h[m+0]=1-Nn(p,o,"z","y",i,n),h[m+1]=1-Nn(p,o,"y","z",i,t);break;case 2:p.set(0,1,0),h[m+0]=1-Nn(p,o,"x","z",i,e),h[m+1]=Nn(p,o,"z","x",i,n);break;case 3:p.set(0,-1,0),h[m+0]=1-Nn(p,o,"x","z",i,e),h[m+1]=1-Nn(p,o,"z","x",i,n);break;case 4:p.set(0,0,1),h[m+0]=1-Nn(p,o,"x","y",i,e),h[m+1]=1-Nn(p,o,"y","x",i,t);break;case 5:p.set(0,0,-1),h[m+0]=Nn(p,o,"x","y",i,e),h[m+1]=1-Nn(p,o,"y","x",i,t);break}}},sh=new Map,mx={stone:1,brick:2,plaster:3,tile:4,slate:5,timber:6,copper:7,paper:8},gx=`
varying vec3 vDPos; varying vec3 vDNrm; uniform vec3 uCyl;
${Ea}
${Dp}
vec2 dMap(vec3 p, vec3 n) {
  vec3 an = abs(n);
#if DMAP == 1
  vec2 q = p.xz - uCyl.xy;
  float r = (DRVAR == 1) ? length(q) : uCyl.z;
  float sl = sqrt(max(1.0 - an.y * an.y, 0.0));
  #if DETAIL == 4 || DETAIL == 5
    return vec2(atan(q.y, q.x) * r, p.y / max(sl, 0.25));
  #else
    return vec2(atan(q.y, q.x) * r, p.y);
  #endif
#elif DMAP == 2
  vec2 nh = normalize(n.xz + vec2(1e-5, 0.0));
  float sl = sqrt(max(1.0 - an.y * an.y, 0.0));
  return vec2(dot(p.xz, vec2(-nh.y, nh.x)), p.y / max(sl, 0.25));
#else
  if (an.y > 0.6) return (an.x > an.z) ? p.zy : p.xz;
  return (an.x > an.z) ? p.zy : p.xy;
#endif
}
vec2 dCells(vec2 uv, vec2 sz, vec3 p, out vec2 id) {
  vec2 q = uv / sz;
#if DMAP == 1
  float per = 6.2831853 * ((DRVAR == 1) ? length(p.xz - uCyl.xy) : uCyl.z);
  float nb = max(3.0, floor(per / sz.x + 0.5));
  q.x = uv.x / per * nb;
#else
  q.x = uv.x / sz.x;
#endif
  q.x += 0.5 * mod(floor(q.y), 2.0);
  id = floor(q);
#if DMAP == 1
  id.x = mod(id.x, nb);
#endif
  return fract(q);
}
`,vx=`
vec3 dP = vDPos; vec3 dN = normalize(vDNrm);
vec2 dUv = dMap(dP, dN);
float dPx = max(length(fwidth(dP)), 1e-6);
float dH = 0.0, dRough = 1.0, dJoint = 0.0; vec3 dTint = vec3(1.0), dMortar = vec3(0.0);
#if DETAIL == 1
{
  vec2 sz = vec2(0.060, 0.027); vec2 id;
  vec2 f = dCells(dUv, sz, dP, id);
  float m = min(min(f.x, 1.0 - f.x) * sz.x, min(f.y, 1.0 - f.y) * sz.y);
  float fade = 1.0 - smoothstep(0.22, 0.60, dPx / sz.y);
  dJoint = (1.0 - smoothstep(0.0010, 0.0030, m)) * fade;
  dTint *= mix(1.0, 0.88 + 0.22 * pHash21(id + 17.0), fade);
  dTint *= 0.95 + 0.10 * pNoise3(dP * 47.0);
  dMortar = diffuseColor.rgb * 0.62;
  dH = (smoothstep(0.0, 0.006, m) - 1.0) * 0.004 * fade;
  dRough *= 1.0 + 0.08 * dJoint;
}
#elif DETAIL == 2
{
  vec2 sz = vec2(0.030, 0.0125); vec2 id;
  vec2 f = dCells(dUv, sz, dP, id);
  float m = min(min(f.x, 1.0 - f.x) * sz.x, min(f.y, 1.0 - f.y) * sz.y);
  float fade = 1.0 - smoothstep(0.22, 0.60, dPx / sz.y);
  dJoint = (1.0 - smoothstep(0.0008, 0.0024, m)) * fade;
  float tv = pHash21(id + 5.0);
  dTint *= mix(1.0, 0.76 + 0.42 * tv, fade);
  dTint = mix(dTint, dTint * vec3(1.08, 0.84, 0.78), smoothstep(0.60, 1.0, pHash21(id + 41.0)) * 0.7 * fade);
  dMortar = vec3(0.56, 0.52, 0.46);
  dH = (smoothstep(0.0, 0.004, m) - 1.0) * 0.0028 * fade;
}
#elif DETAIL == 3
{
  float n1 = pNoise3(dP * 7.0), n2 = pNoise3(dP * 23.0 + 5.0);
  float fine = 1.0 - smoothstep(0.30, 0.90, dPx * 60.0);
  dTint *= 0.94 + 0.10 * n1 + 0.06 * (n2 - 0.5) * fine;
  dTint = mix(dTint, dTint * vec3(0.92, 0.89, 0.82), smoothstep(0.55, 0.90, n1) * 0.6);
  dH = (n2 - 0.5) * 0.0014 * fine + (n1 - 0.5) * 0.002;
}
#elif DETAIL == 4 || DETAIL == 5
{
  #if DETAIL == 4
    vec2 sz = vec2(0.020, 0.017);
  #else
    vec2 sz = vec2(0.024, 0.019);
  #endif
  vec2 id;
  vec2 f = dCells(dUv, sz, dP, id);
  float fade = 1.0 - smoothstep(0.22, 0.60, dPx / sz.y);
  float gap = (1.0 - smoothstep(0.03, 0.11, min(f.x, 1.0 - f.x))) * fade;
  float under = smoothstep(0.64, 1.0, f.y) * fade;
  float lip = (1.0 - smoothstep(0.0, 0.16, f.y)) * fade;
  float tv = pHash21(id + 3.0);
  dTint *= mix(1.0, 0.80 + 0.36 * tv, fade);
  dTint *= 1.0 - 0.36 * under - 0.22 * gap;
  dTint *= 1.0 + 0.10 * lip;
  dTint *= 0.95 + 0.10 * pNoise3(dP * 40.0);
  dH = ((1.0 - f.y) * 0.0030 - gap * 0.0015) * fade;
  dRough *= 1.0 - 0.20 * (tv - 0.5) * fade;
}
#elif DETAIL == 6
{
  float g = pNoise3(vec3(dP.x * 140.0, dP.y * 12.0, dP.z * 140.0));
  float fine = 1.0 - smoothstep(0.30, 0.90, dPx * 60.0);
  dTint *= 1.0 + (g - 0.5) * 0.32 * fine;
  dH = (g - 0.5) * 0.0012 * fine;
}
#elif DETAIL == 7
{
  float n1 = pNoise3(dP * 9.0), n2 = pNoise3(dP * 31.0 + 2.0);
  float streak = pNoise3(vec3(dP.x * 80.0, dP.y * 7.0, dP.z * 80.0));
  float pat = smoothstep(0.35, 0.75, n1 * 0.65 + n2 * 0.35);
  dTint = mix(vec3(0.78, 0.95, 0.90), vec3(1.22, 1.16, 1.05), pat);
  dTint *= 0.90 + 0.20 * streak;
  dRough *= 1.0 + 0.25 * (pat - 0.5);
  dH = (n2 - 0.5) * 0.0012;
}
#elif DETAIL == 8
{
  float fine = 1.0 - smoothstep(0.30, 0.90, dPx * 70.0);
  dTint *= 1.0 + (pNoise3(dP * 90.0) - 0.5) * 0.10 * fine;
  float rule = 1.0 - smoothstep(0.04, 0.14, abs(fract(dP.y / 0.012) - 0.5));
  dTint *= 1.0 - 0.10 * rule * fine * step(0.6, 1.0 - abs(dN.y));
}
#endif
// grounding: darker where the wall meets the ground, a touch sun-bleached toward the top
dTint *= mix(0.72, 1.0, smoothstep(0.0, 0.05, dP.y));
dTint *= 1.0 + 0.05 * smoothstep(0.3, 1.0, dP.y);
diffuseColor.rgb *= dTint;
diffuseColor.rgb = mix(diffuseColor.rgb, dMortar, dJoint);
`,bx=`
{
  float dS = length(fwidth(vViewPosition)) / dPx;
  normal = pBump(-vViewPosition, normal, vec2(dFdx(dH), dFdy(dH)) * dS * 1.4, faceDirection);
}
`;function xx(e,{detail:t,cyl:n,rvar:r}){const i=mx[t]||0;if(!i)return e;const a=n?1:i===4||i===5?2:0,s={value:new A(n?.[0]||0,n?.[1]||0,n?.[2]||.15)};return e.defines={...e.defines||{},DETAIL:i,DMAP:a,DRVAR:r?1:0},e.userData.shaderKey=`detail|${i}|${a}|${r?1:0}`,e.onBeforeCompile=o=>{o.uniforms.uCyl=s,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDPos; varying vec3 vDNrm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vDPos = position; vDNrm = normal;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
`+gx).replace("#include <color_fragment>",`#include <color_fragment>
`+vx).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor * dRough, 0.05, 1.0);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+bx)},e}function Be(e,t={}){const n=String(e)+JSON.stringify(t,(r,i)=>i&&i.isTexture?i.uuid:i);if(!sh.has(n)){const{detail:r,cyl:i,rvar:a,...s}=t,o=new Sn({color:e,roughness:.6,metalness:0,...s});r&&xx(o,{detail:r,cyl:i,rvar:a}),sh.set(n,o)}return sh.get(n)}function oh(e,t=1.6,n={}){return Be(e,{emissive:e,emissiveIntensity:t,roughness:.4,...n})}function Ex(e,t=.32){return Be(e,{metalness:.85,roughness:t})}var X={box:(e,t,n,r=.01,i=3)=>new fx(e,t,n,i,Math.min(r,Math.min(e,t,n)/2-1e-4)),cyl:(e,t,n,r=24,i=!1)=>new Qt(e,t,n,r,1,i),sphere:(e,t=24,n=16)=>new gn(e,t,n),capsule:(e,t,n=6,r=16)=>new Wr(e,t,n,r),torus:(e,t,n=10,r=32,i=Math.PI*2)=>new Go(e,t,n,r,i),cone:(e,t,n=24)=>new Fc(e,t,n),lathe:(e,t=32)=>new yc(e.map(([n,r])=>new he(n,r)),t),extrude:(e,t,n=.006,r=3)=>new Ho(e,{depth:t,bevelEnabled:n>0,bevelSize:n,bevelThickness:n,bevelSegments:r,curveSegments:16}),tube:(e,t,n=48,r=8,i=!1)=>new Y0(new I0(e.map(a=>Array.isArray(a)?new A(...a):a),i),n,t,r,i)};function G(e,t,{pos:n,rot:r,scale:i,parent:a,name:s,dynamic:o}={}){const u=new me(e,t);return n&&u.position.set(...n),r&&u.rotation.set(...r),i&&(Array.isArray(i)?u.scale.set(...i):u.scale.setScalar(i)),s&&(u.name=s),o&&(u.userData.dynamic=!0),a&&a.add(u),u}function Ht(e,{pos:t,rot:n,scale:r,name:i,dynamic:a}={}){const s=new ve;return t&&s.position.set(...t),n&&s.rotation.set(...n),r&&(Array.isArray(r)?s.scale.set(...r):s.scale.setScalar(r)),i&&(s.name=i),a&&(s.userData.dynamic=!0),e&&e.add(s),s}function Up(e,t,n,{repeat:r=[1,1],srgb:i=!0}={}){const a=document.createElement("canvas");a.width=e,a.height=t;const s=a.getContext("2d");n(s,e,t);const o=new fi(a);return i&&(o.colorSpace=mt),o.wrapS=o.wrapT=fr,o.repeat.set(...r),o.anisotropy=8,o}var uh=null;function Kn(e=16760944,t=.08,n=.9){uh||(uh=Up(64,64,i=>{const a=i.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.25,"rgba(255,255,255,0.55)"),a.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=a,i.fillRect(0,0,64,64)}));const r=new oc(new bo({map:uh,color:e,blending:Ba,depthWrite:!1,transparent:!0,opacity:n}));return r.scale.setScalar(t),r.userData.dynamic=!0,r}function _x(e){e=e.clone();for(const t of Object.keys(e.attributes))["position","normal","uv"].includes(t)||e.deleteAttribute(t);if(e.attributes.normal||e.computeVertexNormals(),e.attributes.uv||e.setAttribute("uv",new et(new Float32Array(e.attributes.position.count*2),2)),!e.index){const t=e.attributes.position.count,n=new(t>65535?Uint32Array:Uint16Array)(t);for(let r=0;r<t;r++)n[r]=r;e.setIndex(new et(n,1))}return e.morphAttributes={},e}var Op=e=>{for(let t=e;t;t=t.parent)if(t.userData&&t.userData.dynamic)return!0;return!1};function In(e,{castShadow:t=!0}={}){e.updateMatrixWorld(!0);const n=new Me().copy(e.matrixWorld).invert(),r=new Map,i=[];e.traverse(s=>{if(!s.isMesh||s.isInstancedMesh||Op(s)||Array.isArray(s.material))return;const o=s.material;r.has(o)||r.set(o,[]);const u=_x(s.geometry);u.applyMatrix4(new Me().multiplyMatrices(n,s.matrixWorld)),r.get(o).push(u),i.push(s)});for(const s of i)s.parent.remove(s);const a=[];e.traverse(s=>{s!==e&&!s.isMesh&&!s.isLight&&!s.isSprite&&!s.isPoints&&s.children.length===0&&!Op(s)&&a.push(s)});for(const s of a)s.parent.remove(s);for(const[s,o]of r){const u=Nc(o,!1),c=new me(u,s);c.name="merged",e.add(c)}return e.traverse(s=>{s.isMesh&&(s.castShadow=t&&!(s.material&&s.material.transparent),s.receiveShadow=!0)}),e}var Ne=Math.PI,W={sand:Be(14272168,{roughness:.9,detail:"stone"}),sandDark:Be(12560777,{roughness:.92,detail:"stone"}),redSand:Be(12089950,{roughness:.88,detail:"stone"}),brick:Be(10838858,{roughness:.92,detail:"brick"}),plaster:Be(15722196,{roughness:.94,detail:"plaster"}),timber:Be(7031348,{roughness:.9,detail:"timber"}),slate:Be(5593692,{roughness:.8,detail:"slate"}),tile:Be(11097663,{roughness:.86,detail:"tile"}),copper:Be(7314566,{roughness:.62,metalness:.25,detail:"copper"}),gold:Ex(11569730,.35),dark:Be(3090209,{roughness:.95}),white:Be(15854816,{roughness:.9,detail:"plaster"}),glass:oh(16768168,2),lamp:oh(16769965,2.6),paper:Be(15260866,{roughness:.95,detail:"paper"}),trim:Be(12166019,{roughness:.9}),trimRed:Be(13082498,{roughness:.88}),trimDark:Be(9403492,{roughness:.92}),column:Be(14471094,{roughness:.88}),shutter:Be(5208666,{roughness:.85})},tu=[9329480,6253394,8018814,11040319,5204856,9271877].map(e=>Be(e,{roughness:.88})),en=(e,t,n)=>new ar(e,t,n);function Yn(e,t,n){const r=new ko;r.moveTo(-e/2,0),r.lineTo(e/2,0),r.lineTo(0,t),r.closePath();const i=new Ho(r,{depth:n,bevelEnabled:!1,curveSegments:1});return i.translate(0,0,-n/2),i}function yx(){return Up(128,128,(e,t,n)=>{e.fillStyle="#efe4cc",e.beginPath(),e.arc(64,64,62,0,7),e.fill(),e.strokeStyle="#8a7452",e.lineWidth=5,e.beginPath(),e.arc(64,64,57,0,7),e.stroke(),e.strokeStyle="#3a322a",e.lineWidth=3,e.beginPath(),e.arc(64,64,4,0,7),e.stroke(),e.lineWidth=4,e.beginPath(),e.moveTo(64,64),e.lineTo(64,26),e.stroke(),e.lineWidth=3,e.beginPath(),e.moveTo(64,64),e.lineTo(92,74),e.stroke();for(let r=0;r<12;r++){const i=r/12*Math.PI*2;e.strokeStyle="#5a5045",e.lineWidth=2,e.beginPath(),e.moveTo(64+Math.cos(i)*50,64+Math.sin(i)*50),e.lineTo(64+Math.cos(i)*44,64+Math.sin(i)*44),e.stroke()}})}var lh=null;function ya(e,t,n,r){lh=lh||yx();const i=new me(new mi(t,24),Be(16777215,{map:lh,roughness:.8}));return i.position.set(...n),r&&i.rotation.set(...r),e.add(i),i}function Zr(e,t,n,r,i=1){G(X.box(t,n,.02,.004,1),W.dark,{parent:e,pos:[r[0],n/2,r[2]]}),G(X.cyl(t/2,t/2,.02,14),W.dark,{parent:e,pos:[r[0],n,r[2]],rot:[Ne/2,0,0]}),i&&G(X.box(t+.03,.012,.025,.004,1),W.trim,{parent:e,pos:[r[0],n+t/2+.006,r[2]]})}function tt(e,t,n,r,{arch:i=!1,lit:a=!0,frame:s=W.trim,sill:o=!0,bars:u=!1,rotY:c=0}={}){const l=Ht(e,{pos:r,rot:[0,c,0]}),h=a?W.glass:W.dark,d=.007,p=.018;G(en(t,n,.012),h,{parent:l,pos:[0,0,.002]});for(const v of[-1,1])G(en(d,n+d,p),s,{parent:l,pos:[v*(t/2+d/2),0,.004]});return G(en(t+2*d,d,p),s,{parent:l,pos:[0,n/2+d/2,.004]}),o&&G(en(t+.026,.008,.026),s,{parent:l,pos:[0,-n/2-.004,.006]}),i&&(G(X.cyl(t/2,t/2,.012,12),h,{parent:l,pos:[0,n/2,.002],rot:[Ne/2,0,0]}),G(X.torus(t/2+d/2,d/2,5,12,Ne),s,{parent:l,pos:[0,n/2,.004]})),u&&(G(en(.004,n,.006),s,{parent:l,pos:[0,0,.01]}),G(en(t,.004,.006),s,{parent:l,pos:[0,n*.12,.01]})),l}function Jn(e,t,n,r,i,a,s,o,u={},c=0){for(let l=0;l<a;l++){const h=c+l/a*Ne*2;tt(e,s,o,[t+Math.sin(h)*i,r,n+Math.cos(h)*i],{...u,rotY:h})}}function nu(e,t,n,r,i,a=W.trim,s=.012,o=.005,u=18){G(X.cyl(i+o,i+o,s,u),a,{parent:e,pos:[t,r,n]})}function ch(e,t,n,r,i,a,s=W.trim,o=.012,u=0){for(let c=0;c<a;c++){const l=u+c/a*Ne*2;G(en(o,o,o),s,{parent:e,pos:[t+Math.sin(l)*i,r,n+Math.cos(l)*i],rot:[0,l,0]})}}function Fx(e,t,n,r,i,a,s,o=0){const u=Ht(e,{pos:[t,0,n],rot:[0,o,0]});return G(X.box(i,r*.55,a,.003,1),s,{parent:u,pos:[0,r*.275,a/2]}),G(X.box(i*.82,r*.45,a*.62,.003,1),s,{parent:u,pos:[0,r*.775,a*.31]}),G(X.box(i*.5,r*.1,a*.34,.002,1),s,{parent:u,pos:[0,r*1.04,a*.17]}),u}function Ax(e,t,n,r,i,a,s){G(en(i*1.5,a*.42,i*1.5),s,{parent:e,pos:[t,n+a*.21,r]}),G(X.cone(i*1.25,a*.58,4),s,{parent:e,pos:[t,n+a*.71,r],rot:[0,Ne/4,0]})}function hh(e,t,n,r,i=.07){G(X.cyl(.0035,.0045,i,6),W.dark,{parent:e,pos:[t,n+i/2,r]}),G(X.sphere(.0085,8,6),W.lamp,{parent:e,pos:[t,n+i+.006,r]}),G(X.cyl(.0095,.0095,.003,8),W.dark,{parent:e,pos:[t,n+i+.016,r]})}function zp(e,t,n,r,i,{posts:a=[],rails:s=[],braces:o=[],t:u=.011,m:c=W.timber}={}){const h=n+.004-.002;for(const d of[.012,i-u/2,...s.map(p=>p*i)])G(en(r,u,.008),c,{parent:e,pos:[t,d,h]});for(const d of[-r/2+u/2,r/2-u/2,...a])G(en(u,i,.008),c,{parent:e,pos:[t+d,i/2,h]});for(const[d,p,v,b]of o)G(en(u,v,.008),c,{parent:e,pos:[t+d,p,h],rot:[0,0,b]})}function Hp(e,t,n,r,i,a,s=0){const o=Ht(e,{pos:a,rot:[0,s,0]});G(X.box(t,n,r,.004,1),i,{parent:o}),G(en(t*.9,n*.1,r*.9),W.paper,{parent:o,pos:[0,n*.53,0]}),G(en(t*.965,n*.66,r*.86),W.paper,{parent:o,pos:[0,0,r*.045]}),G(en(t*.34,n*.36,.004),W.gold,{parent:o,pos:[0,0,-r/2-.001]});for(const u of[-1,1])G(en(.006,n*.9,.004),W.gold,{parent:o,pos:[u*t*.33,0,-r/2-.001]});return o}function Mx(){const e=Ht(),t=Be(12089950,{roughness:.88,detail:"stone",cyl:[0,.06,.12]}),n=Be(5593692,{roughness:.8,detail:"slate",cyl:[0,.06],rvar:!0});G(X.box(.52,.022,.23,.004,1),W.trimDark,{parent:e,pos:[0,.011,-.11]}),G(X.box(.5,.21,.21,.008),W.redSand,{parent:e,pos:[0,.105,-.11]}),G(X.box(.52,.012,.23,.003,1),W.trim,{parent:e,pos:[0,.205,-.11]}),G(Yn(.53,.1,.23),W.slate,{parent:e,pos:[0,.21,-.11]}),G(X.box(.012,.012,.236,.003,1),W.trimDark,{parent:e,pos:[0,.311,-.11]});for(const a of[-1,1]){tt(e,.042,.075,[a*.172,.115,-.005],{arch:!0,frame:W.trimRed});for(const s of[-.045,-.11,-.175])tt(e,.034,.07,[a*.25,.115,s],{arch:!0,frame:W.trimRed,rotY:a*Ne/2});for(const s of[-.012,-.078,-.143,-.208])Fx(e,a*.256,s,.17,.018,.022,W.redSand,a*Ne/2)}G(X.box(.245,.03,.245,.005,1),W.trimDark,{parent:e,pos:[0,.015,.06]}),G(X.box(.21,.52,.21,.006),W.redSand,{parent:e,pos:[0,.26,.06]});for(const a of[.19,.365,.515])G(X.box(.232,.011,.232,.003,1),W.trim,{parent:e,pos:[0,a,.06]});for(const a of[-1,1])for(const s of[-1,1])G(X.box(.038,.52,.038,.004,1),W.trim,{parent:e,pos:[a*.105,.26,.06+s*.105]}),G(X.cone(.026,.13,6),W.trim,{parent:e,pos:[a*.105,.585,.06+s*.105]});for(const[a,s,o]of[[.105,.06,Ne/2],[-.105,.06,-Ne/2],[0,-.045,Ne]])tt(e,.034,.07,[a,.105,s],{arch:!0,rotY:o,frame:W.trimRed}),tt(e,.036,.08,[a,.275,s],{arch:!0,rotY:o,frame:W.trimRed}),tt(e,.044,.085,[a,.44,s],{arch:!0,lit:!1,rotY:o,frame:W.trimRed,bars:!0});G(X.cyl(.112,.125,.11,8),t,{parent:e,pos:[0,.575,.06]}),Jn(e,0,.06,.577,.11,4,.024,.046,{lit:!1,sill:!1,frame:W.trimRed},Ne/8),G(X.cone(.1,.29,8),n,{parent:e,pos:[0,.775,.06]}),G(X.sphere(.015,10,8),W.gold,{parent:e,pos:[0,.925,.06]}),G(X.box(.01,.07,.01),W.gold,{parent:e,pos:[0,.962,.06]}),G(X.box(.042,.01,.01),W.gold,{parent:e,pos:[0,.952,.06]}),ya(e,.05,[0,.44,.166]),Zr(e,.07,.12,[0,0,.166]);for(const a of[-1,1])G(X.box(.012,.125,.022,.003,1),W.trim,{parent:e,pos:[a*.046,.0625,.168]});G(Yn(.115,.07,.022),W.trim,{parent:e,pos:[0,.172,.168]});const r=new me(new mi(.042,18),new kt({color:16767394,transparent:!0,opacity:.55}));r.position.set(0,.3,.1675),e.add(r);const i=Kn(16764814,.26,.32);return i.position.set(0,.44,.21),e.add(i),In(e),{group:e,update(a){i.material.opacity=.24+Math.sin(a*1.3)*.1,r.material.opacity=.45+Math.sin(a*1.3)*.14}}}function Cx(){const e=Ht();G(X.box(.6,.04,.17,.006),W.sand,{parent:e,pos:[0,.145,0]});for(const n of[-1,1]){G(X.box(.6,.026,.012,.003,1),W.sandDark,{parent:e,pos:[0,.18,n*.084]});for(let r=-2;r<=3;r++)G(X.box(.014,.036,.016,.003,1),W.trimDark,{parent:e,pos:[r*.1-.1,.183,n*.084]});hh(e,-.08,.165,n*.07,.06)}for(let n=-1;n<=1;n++)G(X.box(.05,.13,.17,.005),W.sandDark,{parent:e,pos:[n*.185,.065,0]}),G(X.box(.062,.018,.182,.004,1),W.trimDark,{parent:e,pos:[n*.185,.122,0]}),n<1&&G(X.torus(.075,.014,6,16,Ne),W.sandDark,{parent:e,pos:[n*.185+.0925,.13,0]});for(const n of[-1,1]){const r=n*.068,i=Be(14272168,{roughness:.9,detail:"stone",cyl:[.27,r,.053]}),a=Be(5593692,{roughness:.8,detail:"slate",cyl:[.27,r],rvar:!0});G(X.cyl(.05,.056,.58,12),i,{parent:e,pos:[.27,.29,r]});for(const s of[.19,.375])nu(e,.27,r,s,.055,W.trim,.01,.005,12);ch(e,.27,r,.558,.055,8,W.trimDark,.011,Ne/8),G(X.cyl(.058,.058,.03,12),W.trim,{parent:e,pos:[.27,.58,r]}),G(X.cone(.064,.22,8),a,{parent:e,pos:[.27,.705,r]}),G(X.sphere(.012,8,6),W.gold,{parent:e,pos:[.27,.82,r]}),Jn(e,.27,r,.3,.053,4,.02,.045,{arch:!0},0),Jn(e,.27,r,.455,.052,4,.02,.05,{lit:!1,bars:!0,sill:!1},Ne/4)}G(X.box(.125,.16,.125,.004),W.sandDark,{parent:e,pos:[.27,.28,0]}),G(X.box(.09,.13,.135,.004),W.dark,{parent:e,pos:[.27,.2,0]}),G(X.box(.18,.05,.19,.006),W.sand,{parent:e,pos:[.27,.38,0]}),G(X.box(.19,.01,.2,.003,1),W.trimDark,{parent:e,pos:[.27,.408,0]}),G(X.box(.03,.036,.006,.002,1),W.gold,{parent:e,pos:[.27,.315,.066]}),G(X.box(.05,.012,.05,.003,1),W.trimDark,{parent:e,pos:[-.17,.171,0]}),G(X.cyl(.017,.021,.07,8),W.sandDark,{parent:e,pos:[-.17,.19,0]}),G(X.capsule(.012,.045,4,10),W.gold,{parent:e,pos:[-.17,.255,0]}),G(X.sphere(.011,10,8),W.gold,{parent:e,pos:[-.17,.295,0]});const t=Kn(16769192,.24,.3);return t.position.set(.27,.7,.09),e.add(t),In(e),{group:e,update(n){t.material.opacity=.2+Math.sin(n*1.6+1)*.09}}}function wx(){const e=Ht(),t=-.06;G(X.box(.32,.024,.26,.004,1),W.trimDark,{parent:e,pos:[t,.012,0]}),G(X.box(.3,.21,.24,.008),W.plaster,{parent:e,pos:[t,.105,0]}),G(Yn(.34,.12,.28),W.tile,{parent:e,pos:[t,.21,0]});for(const r of[-1,1])G(Yn(.315,.102,.008),W.plaster,{parent:e,pos:[t,.213,r*.1385]});zp(e,t,.12,.3,.21,{posts:[-.045,.045],rails:[.52],braces:[[-.118,.052,.09,-.72],[.118,.052,.09,.72]]}),G(X.box(.01,.095,.008,.002,1),W.timber,{parent:e,pos:[t,.262,.1425]}),G(X.box(.15,.01,.008,.002,1),W.timber,{parent:e,pos:[t,.262,.1425]}),Zr(e,.06,.1,[t,0,.1205],0);for(const r of[-1,1])tt(e,.045,.05,[t+r*.098,.145,.12],{frame:W.timber}),G(X.box(.016,.058,.006,.002,1),W.shutter,{parent:e,pos:[t+r*.134,.145,.123]});tt(e,.034,.034,[t,.236,.1425],{frame:W.timber,sill:!1}),G(X.box(.036,.09,.036,.003,1),W.brick,{parent:e,pos:[t-.08,.3,-.05]}),G(X.box(.044,.01,.044,.003,1),W.trimDark,{parent:e,pos:[t-.08,.348,-.05]});for(let r=0;r<9;r++){const i=.2-r*.006;Hp(e,i,.038,i*.72,tu[r%tu.length],[.2,.026+r*.042,0],r*.24)}for(const r of[-1,1])G(X.box(.1,.006,.09,.002,1),W.paper,{parent:e,pos:[.2+r*.05,.405,0],rot:[0,0,r*.22]});const n=Kn(16767392,.22,.32);return n.position.set(.2,.44,0),e.add(n),In(e),{group:e,update(r){n.material.opacity=.22+Math.sin(r*1.4+.6)*.1}}}function Sx(){const e=Ht(),t=Be(10838858,{roughness:.92,detail:"brick",cyl:[0,0,.165]}),n=Be(12560777,{roughness:.92,detail:"stone",cyl:[0,0,.155]}),r=Be(5593692,{roughness:.8,detail:"slate",cyl:[0,0],rvar:!0});G(X.cyl(.18,.19,.04,20),W.trimDark,{parent:e,pos:[0,.02,0]}),G(X.cyl(.155,.175,.55,18),t,{parent:e,pos:[0,.275,0]}),nu(e,0,0,.19,.17,W.trim,.012,.004,18),nu(e,0,0,.355,.164,W.trim,.012,.004,18),G(X.torus(.163,.016,6,24),W.trim,{parent:e,pos:[0,.55,0],rot:[Ne/2,0,0]}),ch(e,0,0,.528,.16,18,W.trimDark,.013),G(X.cyl(.15,.158,.07,18),n,{parent:e,pos:[0,.585,0]});for(let a=0;a<4;a++){const s=Ne/4+a*Ne/2,o=Math.sin(s)*.145,u=Math.cos(s)*.145,c=Be(10838858,{roughness:.92,detail:"brick",cyl:[o,u,.038]}),l=Be(5593692,{roughness:.8,detail:"slate",cyl:[o,u],rvar:!0});G(X.cyl(.036,.04,.13,10),c,{parent:e,pos:[o,.665,u]}),G(X.cyl(.043,.043,.012,10),W.trim,{parent:e,pos:[o,.726,u]}),G(X.cone(.045,.075,8),l,{parent:e,pos:[o,.765,u]}),tt(e,.014,.03,[o+Math.sin(s)*.038,.665,u+Math.cos(s)*.038],{rotY:s,sill:!1})}G(X.cone(.155,.24,12),r,{parent:e,pos:[0,.74,0]}),G(X.sphere(.014,8,6),W.gold,{parent:e,pos:[0,.875,0]}),ya(e,.055,[0,.44,.168]),Zr(e,.075,.12,[0,0,.166]),Jn(e,0,0,.115,.171,6,.026,.05,{arch:!0},Ne/6),Jn(e,0,0,.275,.165,6,.026,.05,{arch:!0},0),Jn(e,0,0,.445,.159,6,.028,.05,{lit:!1,bars:!0,sill:!1},Ne/6);const i=Kn(16767138,.26,.3);return i.position.set(0,.3,.2),e.add(i),In(e),{group:e,update(a){i.material.opacity=.22+Math.sin(a*1.1+2)*.09}}}function Tx(){const e=Ht(),t=-.05,n=Be(15722196,{roughness:.94,detail:"plaster",cyl:[t,0,.115]}),r=Be(11097663,{roughness:.86,detail:"tile",cyl:[t,0],rvar:!0});G(X.cyl(.128,.134,.035,16),W.trimDark,{parent:e,pos:[t,.0175,0]}),G(X.cyl(.105,.125,.44,14),n,{parent:e,pos:[t,.22,0]}),G(X.cyl(.112,.112,.014,14),W.trim,{parent:e,pos:[t,.3,0]}),ch(e,t,0,.428,.107,12,W.trim,.011),G(X.cyl(.11,.11,.022,14),W.trim,{parent:e,pos:[t,.441,0]}),G(X.cone(.135,.26,10),r,{parent:e,pos:[t,.57,0]}),G(X.sphere(.012,8,6),W.gold,{parent:e,pos:[t,.712,0]}),tt(e,.045,.06,[t,.345,.116],{frame:W.timber}),G(X.box(.054,.012,.018,.002,1),W.shutter,{parent:e,pos:[t,.307,.122]}),Jn(e,t,0,.115,.12,6,.026,.045,{arch:!0,frame:W.timber},Ne/6),Jn(e,t,0,.225,.115,6,.026,.045,{arch:!0,frame:W.timber},0),Jn(e,t,0,.38,.108,6,.02,.036,{frame:W.timber,sill:!1},Ne/6);const i=.16;G(X.box(.24,.022,.2,.004,1),W.trimDark,{parent:e,pos:[i,.011,0]}),G(X.box(.22,.17,.18,.006),W.plaster,{parent:e,pos:[i,.085,0]}),G(Yn(.25,.09,.21),W.tile,{parent:e,pos:[i,.17,0]});for(const s of[-1,1])G(Yn(.228,.076,.008),W.plaster,{parent:e,pos:[i,.173,s*.1035]});zp(e,i,.09,.22,.17,{posts:[-.03,.03],rails:[.48],braces:[[-.082,.045,.075,-.7],[.082,.045,.075,.7]]}),tt(e,.03,.03,[i,.2,.1075],{frame:W.timber,sill:!1}),G(X.box(.034,.062,.008,.002,1),W.dark,{parent:e,pos:[i,.031,.092]});for(const s of[-1,1])tt(e,.034,.036,[i+s*.066,.118,.09],{frame:W.timber});G(X.box(.03,.07,.03,.003,1),W.brick,{parent:e,pos:[i+.06,.235,-.04]});const a=Kn(16768170,.24,.34);return a.position.set(t,.345,.16),e.add(a),In(e),{group:e,update(s){a.material.opacity=.24+Math.sin(s*1.5+.4)*.1}}}function Dx(){const e=Ht(),t=.02,n=Be(15854816,{roughness:.9,detail:"plaster",cyl:[t,0,.09]}),r=Be(12079167,{roughness:.85,detail:"brick",cyl:[t,0,.09]}),i=Be(5593692,{roughness:.8,detail:"slate",cyl:[t,0],rvar:!0}),a=Be(10123858,{roughness:.9,detail:"timber"}),s=Be(9069116,{roughness:.9,detail:"timber"});G(X.cyl(.16,.175,.05,16),W.sandDark,{parent:e,pos:[t,.025,0]}),G(X.cyl(.072,.105,.44,14),n,{parent:e,pos:[t,.27,0]}),G(X.cyl(.099,.102,.055,14),r,{parent:e,pos:[t,.14,0]}),G(X.cyl(.088,.092,.055,14),r,{parent:e,pos:[t,.3,0]}),G(X.cyl(.086,.078,.045,14),W.slate,{parent:e,pos:[t,.512,0]}),G(X.torus(.084,.003,5,20),W.dark,{parent:e,pos:[t,.556,0],rot:[Ne/2,0,0]});for(let l=0;l<10;l++){const h=l/10*Ne*2;G(X.cyl(.0022,.0022,.03,5),W.dark,{parent:e,pos:[t+Math.sin(h)*.084,.542,Math.cos(h)*.084]})}const o=G(X.cyl(.055,.055,.075,12),oh(16769965,2.4),{parent:e,pos:[t,.575,0]});for(let l=0;l<6;l++){const h=l/6*Ne*2;G(en(.004,.075,.004),W.dark,{parent:e,pos:[t+Math.sin(h)*.056,.575,Math.cos(h)*.056]})}G(X.cone(.07,.075,12),i,{parent:e,pos:[t,.65,0]}),G(X.sphere(.01,8,6),W.gold,{parent:e,pos:[t,.695,0]}),Zr(e,.05,.08,[t,0,.104],0);for(const[l,h,d]of[[.6,.21,.093],[2.7,.37,.081],[4.5,.43,.0765]])tt(e,.02,.034,[t+Math.sin(l)*d,h,Math.cos(l)*d],{rotY:l,sill:!1,frame:W.trimDark});const u=Kn(16766876,.34,.55);u.position.set(t,.575,0),e.add(u),G(X.box(.16,.018,.05,.003,1),W.timber,{parent:e,pos:[-.16,.045,.02]});for(const l of[-.235,-.16,-.09])for(const h of[-.002,.042])G(X.cyl(.006,.006,.05,6),W.timber,{parent:e,pos:[l,.02,h]});G(X.box(.03,.028,.03,.003,1),a,{parent:e,pos:[-.2,.068,.02]}),G(X.cyl(.012,.012,.03,10),s,{parent:e,pos:[-.165,.069,.028]}),hh(e,-.235,.054,.042,.06);const c=Ht(e,{pos:[-.2,0,-.06],dynamic:!0});return G(X.box(.14,.035,.05,.014,2),W.timber,{parent:c,pos:[0,.03,0]}),G(X.cyl(.005,.005,.24,6),W.timber,{parent:c,pos:[.01,.16,0]}),G(X.box(.001,.13,.075,.001,1),W.paper,{parent:c,pos:[.012,.19,0],rot:[0,0,0]}),In(e),{group:e,update(l){u.material.opacity=.4+Math.sin(l*1.15)*.16,o.material.emissiveIntensity=2.2+Math.sin(l*1.15)*.4,c.position.y=Math.sin(l*.9+1.2)*.008,c.rotation.z=Math.sin(l*.75)*.02}}}function Rx(){const e=Ht();G(X.cyl(.15,.16,.03,16),W.sandDark,{parent:e,pos:[0,.015,0]}),G(X.cyl(.125,.135,.022,16),W.trim,{parent:e,pos:[0,.041,0]});const t=14;for(let r=0;r<t;r++){const i=.21-r*.004;Hp(e,i,.036,i*.7,tu[r%tu.length],[0,.07+r*.052,0],r*.34)}G(X.box(.16,.008,.11,.002,1),W.paper,{parent:e,pos:[0,.775,0],rot:[0,.5,0]});for(const r of[-1,1])G(X.box(.075,.006,.1,.002,1),W.paper,{parent:e,pos:[r*.038,.789,0],rot:[0,.5,r*.26]});const n=Kn(16768422,.28,.4);return n.position.set(0,.8,0),e.add(n),In(e),{group:e,update(r){n.material.opacity=.3+Math.sin(r*1.25+2.4)*.12}}}function Bx(){const e=Ht();G(X.box(.29,.035,.25,.005,1),W.trimDark,{parent:e,pos:[0,.0175,0]}),G(X.box(.26,.56,.22,.006),W.sand,{parent:e,pos:[0,.28,0]});for(const n of[.215,.5])G(X.box(.272,.011,.232,.003,1),W.trim,{parent:e,pos:[0,n,0]});G(X.box(.3,.03,.26,.004),W.sandDark,{parent:e,pos:[0,.575,0]});for(let n=-3;n<=3;n++)G(X.box(.016,.022,.016,.002,1),W.trim,{parent:e,pos:[n*.04,.549,.114]}),G(X.box(.016,.022,.016,.002,1),W.trim,{parent:e,pos:[n*.04,.549,-.114]}),G(X.box(.016,.022,.016,.002,1),W.trim,{parent:e,pos:[.134,.549,n*.034]}),G(X.box(.016,.022,.016,.002,1),W.trim,{parent:e,pos:[-.134,.549,n*.034]});for(let n=-2;n<=2;n++)G(X.box(.038,.055,.05,.003,1),W.sand,{parent:e,pos:[n*.058,.618,.1]}),G(X.box(.038,.055,.05,.003,1),W.sand,{parent:e,pos:[n*.058,.618,-.1]}),G(X.box(.05,.055,.038,.003,1),W.sand,{parent:e,pos:[.125,.618,n*.05]}),G(X.box(.05,.055,.038,.003,1),W.sand,{parent:e,pos:[-.125,.618,n*.05]});for(const n of[-1,1])for(const r of[-1,1])for(let i=0;i<8;i++){const a=i%2===0;G(X.box(a?.034:.024,.03,a?.024:.034,.002,1),W.trim,{parent:e,pos:[n*(a?.116:.121),.065+i*.058,r*(a?.101:.096)]})}Zr(e,.09,.14,[0,0,.111]);for(const n of[-1,1])tt(e,.03,.05,[n*.08,.325,.11],{arch:!0}),G(X.box(.008,.05,.006,.002,1),W.dark,{parent:e,pos:[n*.09,.13,.111]});ya(e,.045,[0,.43,.1125]);for(const[n,r,i]of[[.13,0,Ne/2],[-.13,0,-Ne/2],[0,-.11,Ne]])for(const a of[-.05,.05]){const s=n+Math.cos(i)*a,o=r-Math.sin(i)*a;tt(e,.026,.045,[s,.32,o],{arch:!0,rotY:i}),tt(e,.022,.04,[s,.435,o],{lit:!1,rotY:i,sill:!1,bars:!0})}G(X.cyl(.004,.004,.26,6),W.timber,{parent:e,pos:[.1,.75,0]});const t=Ht(e,{pos:[.1,.845,0],dynamic:!0});return G(X.box(.11,.055,.003,.001,1),Be(9255730,{roughness:.9}),{parent:t,pos:[.055,0,0]}),In(e),{group:e,update(n){t.rotation.y=Math.sin(n*1.9)*.22,t.rotation.z=Math.sin(n*2.4+.5)*.06}}}function Px(){const e=Ht();G(X.box(.74,.014,.24,.004,1),W.trimDark,{parent:e,pos:[0,.007,0]}),G(X.box(.7,.028,.2,.004),W.sandDark,{parent:e,pos:[0,.022,0]});for(let n=-3;n<=3;n++)for(const r of[-.062,.062])G(X.cyl(.021,.024,.3,12),W.column,{parent:e,pos:[n*.095,.186,r]}),G(X.box(.052,.012,.048,.003,1),W.trim,{parent:e,pos:[n*.095,.336,r]}),G(X.box(.052,.012,.048,.003,1),W.trim,{parent:e,pos:[n*.095,.042,r]}),G(X.cyl(.027,.027,.006,12),W.trim,{parent:e,pos:[n*.095,.051,r]});G(X.box(.7,.055,.21,.006),W.sand,{parent:e,pos:[0,.37,0]});for(let n=-7;n<=7;n++)for(const r of[-1,1])G(X.box(.022,.026,.006,.002,1),W.trim,{parent:e,pos:[n*.0465,.368,r*.106]});G(X.box(.74,.016,.23,.004),W.sandDark,{parent:e,pos:[0,.403,0]}),G(X.box(.4,.075,.16,.006),W.sand,{parent:e,pos:[0,.446,0]}),G(X.box(.42,.012,.18,.003,1),W.trim,{parent:e,pos:[0,.487,0]}),G(X.box(.17,.036,.006,.002,1),W.gold,{parent:e,pos:[0,.446,.081]});for(const n of[-1,1])G(X.box(.05,.05,.006,.002,1),W.trimDark,{parent:e,pos:[n*.15,.446,.081]});G(X.box(.17,.016,.07,.003,1),W.sandDark,{parent:e,pos:[0,.5,0]});for(let n=0;n<4;n++){const r=-.075+n*.05;G(X.box(.036,.05,.058,.006,1),W.gold,{parent:e,pos:[r,.533,.006]}),G(X.box(.016,.036,.016,.004,1),W.gold,{parent:e,pos:[r+.015,.563,.028]})}G(X.capsule(.013,.058,3,8),W.gold,{parent:e,pos:[.058,.55,-.012]}),G(X.sphere(.012,8,6),W.gold,{parent:e,pos:[.058,.59,-.012]});for(const n of[-1,1])hh(e,n*.33,.014,.095,.085);const t=Kn(16769968,.28,.24);return t.position.set(0,.52,0),e.add(t),In(e),{group:e,update(n){t.material.opacity=.18+Math.sin(n*1.05+.9)*.08}}}function Lx(){const e=Ht();G(X.box(.32,.024,.21,.004,1),W.trimDark,{parent:e,pos:[0,.012,0]}),G(X.box(.3,.24,.19,.006),W.sand,{parent:e,pos:[0,.12,0]}),G(Yn(.32,.1,.21),W.slate,{parent:e,pos:[0,.24,0]}),G(X.cyl(.013,.015,.07,8),W.sand,{parent:e,pos:[0,.365,-.02]}),G(X.cone(.018,.07,8),W.copper,{parent:e,pos:[0,.435,-.02]});for(const n of[-1,1]){const r=n*.165,i=Be(7314566,{roughness:.62,metalness:.25,detail:"copper",cyl:[r,.02],rvar:!0});G(X.box(.118,.03,.118,.004,1),W.trimDark,{parent:e,pos:[r,.015,.02]}),G(X.box(.105,.44,.105,.005),W.sand,{parent:e,pos:[r,.22,.02]});for(const a of[.18,.3])G(X.box(.116,.01,.116,.003,1),W.trim,{parent:e,pos:[r,a,.02]});G(X.box(.118,.026,.118,.004),W.sandDark,{parent:e,pos:[r,.448,.02]}),G(X.cone(.082,.17,4),i,{parent:e,pos:[r,.545,.02],rot:[0,Ne/4,0]}),G(X.sphere(.01,8,6),W.gold,{parent:e,pos:[r,.635,.02]}),tt(e,.026,.05,[r,.1,.0725],{arch:!0}),tt(e,.026,.05,[r,.24,.0725],{arch:!0}),ya(e,.03,[r,.362,.0745]),tt(e,.026,.05,[r+n*.0525,.24,.02],{arch:!0,rotY:n*Ne/2}),tt(e,.026,.05,[r,.24,-.0325],{arch:!0,rotY:Ne}),tt(e,.026,.05,[r+n*.0525,.362,.02],{lit:!1,bars:!0,sill:!1,rotY:n*Ne/2}),tt(e,.026,.05,[r,.362,-.0325],{lit:!1,bars:!0,sill:!1,rotY:Ne})}Zr(e,.05,.065,[0,0,.096],0),tt(e,.06,.055,[0,.165,.095],{arch:!0,bars:!0});const t=Kn(16768942,.22,.28);return t.position.set(0,.14,.13),e.add(t),In(e),{group:e,update(n){t.material.opacity=.2+Math.sin(n*1.35+1.7)*.09}}}function Nx(){const e=Ht(),t=Be(14272168,{roughness:.9,detail:"stone",cyl:[0,0,.075]}),n=Be(10126437,{roughness:.8,detail:"tile",cyl:[0,0],rvar:!0});G(X.box(.19,.03,.19,.004,1),W.trimDark,{parent:e,pos:[0,.015,0]}),G(X.box(.17,.16,.17,.006),W.sand,{parent:e,pos:[0,.08,0]}),G(X.box(.18,.01,.18,.003,1),W.trim,{parent:e,pos:[0,.158,0]});for(let s=0;s<4;s++){const o=Ht(e,{rot:[0,s*Ne/2,0]});G(Yn(.17,.085,.02),W.sand,{parent:o,pos:[0,.16,.076]}),G(Yn(.15,.07,.024),W.slate,{parent:o,pos:[0,.163,.076]}),s!==0&&tt(o,.036,.06,[0,.095,.085],{arch:!0}),Ax(o,.078,.16,.078,.012,.11,W.trim)}G(X.cyl(.062,.082,.4,8),t,{parent:e,pos:[0,.36,0]}),Jn(e,0,0,.335,.07,4,.018,.05,{arch:!0,lit:!1,sill:!1},Ne/8),Jn(e,0,0,.425,.066,4,.016,.045,{arch:!0,lit:!1,sill:!1},Ne/8),G(X.cone(.064,.46,8),n,{parent:e,pos:[0,.79,0]});for(let s=0;s<4;s++){const o=.2+s*.09;G(X.torus(.086-s*.0045,.005,4,8),W.trim,{parent:e,pos:[0,o,0],rot:[Ne/2,0,s*.4]})}G(X.sphere(.014,8,6),W.gold,{parent:e,pos:[0,1.02,0]}),G(X.box(.009,.055,.009),W.gold,{parent:e,pos:[0,1.06,0]}),G(X.box(.036,.009,.009),W.gold,{parent:e,pos:[0,1.05,0]});const r=Ht(e,{pos:[.15,0,-.02]}),i=Be(7314566,{roughness:.62,metalness:.25,detail:"copper",cyl:[.15,-.02],rvar:!0});G(X.box(.12,.022,.12,.004,1),W.trimDark,{parent:r,pos:[0,.011,0]}),G(X.box(.11,.26,.11,.005),W.sand,{parent:r,pos:[0,.13,0]}),G(X.box(.12,.01,.12,.003,1),W.trim,{parent:r,pos:[0,.155,0]}),G(X.cone(.085,.13,4),i,{parent:r,pos:[0,.325,0],rot:[0,Ne/4,0]}),ya(r,.034,[0,.205,.057]),tt(r,.026,.045,[0,.085,.055],{arch:!0}),tt(r,.026,.045,[.055,.085,0],{arch:!0,rotY:Ne/2}),Zr(e,.055,.09,[0,0,.091],0);const a=Kn(16768166,.24,.3);return a.position.set(0,.2,.13),e.add(a),In(e),{group:e,update(s){a.material.opacity=.2+Math.sin(s*1.45+3)*.09}}}function Ix(){const e=Ht();G(X.box(.36,.026,.22,.004,1),W.trimDark,{parent:e,pos:[0,.013,0]}),G(X.box(.34,.22,.2,.006),W.sand,{parent:e,pos:[0,.11,0]}),G(X.box(.35,.01,.21,.003,1),W.trim,{parent:e,pos:[0,.218,0]}),G(Yn(.34,.11,.2),W.sand,{parent:e,pos:[0,.22,0]}),G(Yn(.3,.09,.22),W.slate,{parent:e,pos:[0,.225,0]});for(const a of[-1,1])for(let s=0;s<3;s++){const o=a*(.135-s*.045);G(X.box(.036,.036,.2,.003,1),W.sand,{parent:e,pos:[o,.255+s*.029,0]}),G(X.box(.04,.006,.2,.002,1),W.trim,{parent:e,pos:[o,.275+s*.029,0]})}for(const a of[-1,1]){tt(e,.045,.085,[a*.092,.12,.1],{arch:!0,bars:!0});for(const s of[-.05,.03])tt(e,.036,.07,[a*.17,.12,s],{arch:!0,rotY:a*Ne/2})}const t=.02,n=.055,r=Be(7314566,{roughness:.62,metalness:.25,detail:"copper",cyl:[t,n],rvar:!0});G(X.box(.092,.34,.092,.005),W.sand,{parent:e,pos:[t,.17,n]}),G(X.box(.102,.01,.102,.003,1),W.trim,{parent:e,pos:[t,.235,n]}),G(X.box(.102,.012,.102,.003,1),W.trim,{parent:e,pos:[t,.338,n]}),ya(e,.03,[t,.288,.1025]),tt(e,.026,.045,[t,.155,.101],{arch:!0});for(const a of[-1,1])tt(e,.024,.04,[t+a*.046,.185,n],{arch:!0,rotY:a*Ne/2}),tt(e,.024,.04,[t+a*.046,.288,n],{arch:!0,rotY:a*Ne/2});G(X.cone(.07,.2,8),r,{parent:e,pos:[t,.44,n]}),G(X.sphere(.01,8,6),W.gold,{parent:e,pos:[t,.548,n]});for(const a of[-1,1]){const s=a*.16,o=.085,u=Be(14272168,{roughness:.9,detail:"stone",cyl:[s,o,.034]}),c=Be(7314566,{roughness:.62,metalness:.25,detail:"copper",cyl:[s,o],rvar:!0});G(X.cyl(.032,.036,.3,10),u,{parent:e,pos:[s,.15,o]});for(const l of[.1,.2])nu(e,s,o,l,.035,W.trim,.009,.003,10);G(X.cyl(.039,.039,.012,10),W.trim,{parent:e,pos:[s,.298,o]}),G(X.cone(.042,.1,8),c,{parent:e,pos:[s,.35,o]}),tt(e,.014,.032,[s,.15,o+.035],{sill:!1}),tt(e,.014,.032,[s,.25,o+.034],{sill:!1})}Zr(e,.06,.09,[0,0,.1005],0);const i=Kn(16768168,.26,.3);return i.position.set(0,.12,.14),e.add(i),In(e),{group:e,update(a){i.material.opacity=.2+Math.sin(a*1.2+.3)*.09}}}var kx={emperor:.7,scholar:.8,survivor:.62,director:1.12,drama_lead:1,designer:1.02,phone_steward:1.05,programmer:1.04,curator:1,wizard:.92,racer:1.1,planner:.92},Ux={emperor:Mx,scholar:Cx,survivor:wx,director:Sx,drama_lead:Tx,designer:Dx,phone_steward:Rx,programmer:Bx,curator:Px,wizard:Lx,racer:Nx,planner:Ix};function Ox(e){const t=Ux[e]();return t.group.scale.setScalar(kx[e]),t}var zx=["emperor","scholar","survivor","director","drama_lead","designer","phone_steward","programmer","curator","wizard","racer","planner"],Hx=Object.fromEntries(zx.map(e=>[e,()=>Promise.resolve({build:()=>Ox(e)})])),Gx={"textgrid.poem.59318":{question:"这首冬日诗让你更想留住什么？",options:[["那些正在消逝的美好","落叶、雾与告别的歌声，令往日的欢愉在失去时变得格外鲜明。"],["独自守护的回忆","诗中的“我”独自目送夏日远去，想以回忆把春天的花留在心中。"],["来年五月的希望","末尾想象在五月醒来，漫长的冬日仿佛成为等待新生的一场梦。"]]},"textgrid.poem.26774":{question:"席勒笔下的“理想”让你留意到什么？",options:[["沉静而坚定的力量","诗人以“胜利的宁静明澈”描绘 Amanda，将平静与力量并置。"],["自由与内在的统一","诗中把自由与必然相联系，又把给予他人与完整的自我相联系。"],["理想化形象的局限","这首诗也呈现了特定时代的性别观念；读者可以思考，理想形象是否反而限制了真实的人。"]]},"textgrid.poem.67031":{question:"夜行者的声音带给你怎样的感受？",options:[["夜色中的不安","猫头鹰的叫声与反复的惊叹，让四周仿佛充满看不见的危险。"],["恐惧与愤怒交织","从呼喊到对“扼杀者”的指责，情绪并不只是害怕，还有激烈的抗拒。"],["梦境般的恍惚","结尾的“Ich irre”与反复的“schlafe”，让清醒与梦境的界线变得模糊。"]]},"dta.poem.8175":{question:"如果此刻置身诗中，你最想停留在哪里？",options:[["阳光照耀的山顶","坐在山顶，视线在小城与远方之间游移，片刻的无所事事本身就是享受。"],["春风吹过的原野","春天的气息与风将人引向明亮的土地，闲暇带来亲近自然的自由。"],["爱人的眼眸","末尾从远方的奇景返回熟悉的眼睛，自然之美与亲密感在此相遇。"]]},"textgrid.poem.43496":{question:"布谷鸟的歌声让你联想到什么？",options:[["春天到来的讯号","布谷鸟反复鸣叫，像在向原野、草地与森林传递春天将至的消息。"],["想唱歌跳舞的冲动","“singen, Tanzen und springen”的节奏，让季节变换成为身体也能感到的快乐。"],["走出漫长冬天的期待","最后冬天让出了原野，布谷鸟被称为英雄，带着童话般的轻快。"]]},"textgrid.poem.48183":{question:"花园里的哪一幕最在你心中停留？",options:[["枝叶间悄悄相触的双手","树篱隔开两个人，双手却自行找到彼此，阻隔反而衬出亲近。"],["浆果与一个吻的交换","递出浆果、得到亲吻，简单的日常动作盛着相互回应的情意。"],["希望再等上几个小时","结尾从亲密的回忆转为愿望，花园也成了等待与思念的所在。"]]},"textgrid.poem.44286":{question:"这则狼与强盗的寓言最令你想到什么？",options:[["暴力者之间的相互背叛","狼自称与强盗同样邪恶，却仍被杀害；共同的恶不等于真正的同盟。"],["所谓友谊背后的利益","强盗先以“好朋友”相称，继而夺走羔羊，讽刺了以利益包装的亲近。"],["结尾警句带来的警醒","寓言将故事凝成一句关于恶人与敌友的判断，也让人追问何为可信的关系。"]]}},Ve=e=>e.trim().split(`
`),Vx={"dta.poem.8146":Ve(`
斟满这美酒吧！
让我们为灰暗的日子
镀上金色，是的，镀上金色。
外面的世界纵然闹得天翻地覆，
无论合不合基督的教义，
这世界，这美丽的世界，
终究如此不可摧毁！
即使心偶尔也低声啜泣——
碰杯吧，让酒杯叮当作响！
我们深知，一颗真正的心
绝不会被轻易击垮。
雾气升起，落叶纷飞；
斟满这美酒吧！
让我们为灰暗的日子
镀上金色，是的，镀上金色。
诚然已是秋天；且等一等，
且再等上一小会儿！
春天就要来临，天空展露笑颜，
紫罗兰将开遍世间。
蔚蓝的日子即将开始；
在它们悄然逝去之前，
我的好朋友，让我们
尽情享受，是的，尽情享受！
`),"dta.poem.8147":Ve(`
在温暖的正午阳光里，
一抹玫瑰红的光晕掠过
那些古老的墓碑；
花草盛放，荒原的芬芳
升入湛蓝的夏日空气。
步甲匆匆穿行于灌丛，
披着金色的小小甲胄；
蜜蜂逐枝停驻
在欧石楠的铃铛般的花上；
飞鸟从草丛中振翅而起——
空气中满是云雀的歌声。
一座半已倾颓的木瓦屋
孤零零地立在阳光之下；
小屋的主人倚门向外，
惬意地眯眼望着蜜蜂；
他的孩子坐在门前石上，
用野芹的茎削制小笛。
正午的宁静中几乎听不见
远处村钟的一声轻响；
老人的眼睑渐渐合上，
他梦见自己的蜂蜜丰收。
——这纷扰时代的一丝声响
尚未传入这片僻静之地。
`),"dta.poem.8175":Ve(`
在阳光照耀的山顶休憩；
时而俯望小城错落的房舍，
时而放眼辽阔的远方！
啊，甜美的无所事事，如此怡然沉醉，
呼吸那重新散发的芬芳；
任春日的微风引诱，
走下山去，进入光辉遍洒的原野；
然后从一切奇妙的远方归来，
回到你双眸中故乡般亲切的星光。
`),"textgrid.poem.26655":Ve(`
这里倒着一棵被伐倒的橡树，
它的树梢曾亲吻白云，
如今却倒在地上——为什么？
听人说，那些农夫
需要它漂亮的木材来建房，
因此便将它伐倒。
`),"textgrid.poem.26659":Ve(`
当然！只要我渡过河到了对岸，
我一定愿将那人……
为人类，那人曾……
像我们这样的人也可以爱他——
来吧，左边的那位！我吻你。
`),"textgrid.poem.26774":Ve(`
女子处处让步于男子，唯独在最高境界，
最具男子气概的男子也总要让步于最具女性特质的女子。
何为我心中的最高境界？是胜利的宁静明澈，
我从你额头上看见它闪耀，亲爱的阿曼达。
即使忧愁的云飘过那明亮欢悦的圆日，
那景象也只会在镀金的雾霭中显得更美。
任男子自以为自由吧！真正自由的是你，因为永恒的必然
已使你不再感到选择，也不再感到必然的约束。
无论给予什么，你总是给予完整的自己，你永远浑然一体；
就连你最温柔的声音，也是你和谐的自我。
这里有永恒的青春，也有永不枯竭的丰盈，
你采摘花朵的同时，也摘下金色的果实。
`),"textgrid.poem.31774":Ve(`
别人尽可以为自己的葬礼忧愁，
为这终将生蛆的躯壳筹建堂皇的墓室；
我却不为此操心：我的坟墓、磐石与圣龛，
我永远安息之所，应当是耶稣的心。
`),"textgrid.poem.31775":Ve(`
走开，走开，炽天使们，你们不能使我欢悦；
走开，走开，诸圣以及一切仰望你们的人。
如今我不再需要你们，我只愿纵身投入
那未经创造、纯粹神性的海洋。
`),"textgrid.poem.32014":Ve(`
珍珠由露水在蚌壳深处
孕育而生，这很容易得到证明；
若你不愿相信：露水乃上帝的灵，
珍珠乃耶稣基督，蚌壳乃我的灵魂。
`),"textgrid.poem.32156":Ve(`
一座新的耶路撒冷，一座建成的宫殿，
一个强大辽阔、足以抵御一切敌人的国度，
一位被纳入女神之列的少女——
圣洁的贞女啊，这就是你已成为上帝配偶的灵魂。
`),"textgrid.poem.35002":Ve(`
你要满怀爱意地环抱我，
我心爱而美丽的女子！
用你的双臂和双腿缠抱我，
还有你那柔软的身躯。
它早已紧紧环抱、
盘绕、缠绕——
群蛇中最美丽的那一条，
缠住了最幸福的拉奥孔。
`),"textgrid.poem.35003":Ve(`
别让我难堪，我美丽的姑娘，
也别在菩提树下向我问候；
等我们稍后回到家中，
一切自然会妥帖。
`),"textgrid.poem.35004":Ve(`
亲吻里藏着多少谎言！
假象中蕴含多少欢愉！
啊，欺骗是多么甜蜜，
被欺骗竟更为甜蜜！
亲爱的，任你如何抗拒，
我却知道你容许什么；
你发誓的，我愿相信，
你相信的，我愿发誓。
`),"textgrid.poem.43494":Ve(`
我们带来一枝青绿的树枝，
如今歌唱，向你致敬。
啊，亲爱的春天，请告诉我们，
请告诉我们，你何时、何时到来？
当我们这些孩子这样问他，
他立刻便回答我们：
哎，孩子们，只要你们乖巧，
我就会早早地来到。
那时我将驱尽所有积雪，
给你们的庭院和家中带来欢乐，
带来鸟鸣与阳光，
还有五彩缤纷的小花。
啊，春天，来吧！我们在等你，
我们也一定会乖乖的；
为迎接你，我们还会准备
更美的绿枝、更动听的歌。
`),"textgrid.poem.43495":Ve(`
当云雀高高飞起，
在湛蓝的天空中歌唱；
当凤头麦鸡绕着巢穴
盘旋着发出啼声，
当活泼的鹡鸰
在草地泉边蹦蹦跳跳——
那时，那时春天便来了，
远近处处充满欢乐与生机。
当紫罗兰友好地向我们张望，
点头道出晨间的问候；
当报春花萌发，
展开金色的花萼，
当雪花莲叮叮当当
敲响钟声：春天，来来来！
那时，那时春天便来了，
远近处处充满欢乐与生机。
当双眼看见这一切，
当双耳听见每一支歌；
当心被喜悦拨动，
感到自由，跳动得更加充盈，
又忽然忘却了
整个冬天的忧伤与苦痛——
那时，那时春天便来了，
远近处处充满欢乐与生机！
`),"textgrid.poem.43496":Ve(`
布谷，布谷，森林里传来呼唤：
让我们歌唱吧，
跳舞吧，雀跃吧！
春天，春天很快就要来了。
布谷，布谷，啼声不停：
到田野去吧，
到草地和森林去吧！
春天，春天，快快来临！
布谷，布谷，了不起的英雄！
你歌唱的愿望，
已经成为现实：
冬天，冬天，终于让出了原野。
`),"textgrid.poem.44283":Ve(`
啊，原来命运还要让这颗流血的心
承受这一击，那残酷的命运存心折磨我！
我的胸中早有无数痛苦翻涌，
它那凶狠的手竟又夺走了忠诚的伙伴！
啊，如今他已离去！——我的救命恩人、兄弟、我的一切！
他曾追随我穿越风暴中的大海，穿越荒漠，
在那里，死亡从巨浪张开的深渊向我们
凝视，也从凶虎龇出的牙齿间威胁着我们。——
当呼啸的风暴把船从一道浪峰
抛向另一道浪峰，巨浪轰鸣着撞碎在礁石之间，
当素来勇敢的众人，此时胆怯、颤抖、祈祷，
向崇高的海神涅普顿许诺献上神圣祭品，
……
`),"textgrid.poem.44284":Ve(`
纵然他只曾让其中一个白白流逝，
没有像从其他人那里那样从它手中夺取馈赠，
啊，太迟了，太迟了！
一切美好、高尚而善良的事物，
皆唯有敏锐而刚毅的勇气才能孕育，
还有时间，还有时间！
朋友们，因此请挽留那些匆匆逝去的时光，
唯有勤勉与德行能约束它们的脚步，
挽留它们，挽留它们！
`),"textgrid.poem.44286":Ve(`
一头狼，大自然可怖的怪物，
是原野上一切牧羊人的惊恐；
它伸展身体，伏在绿茵之上，
将自己撕裂的一只羔羊，
不顾母羊凄苦的哀鸣，
强行从她身边夺来的羔羊，
握在爪中吞食。一个强盗看见了
这血淋淋的一对，贪婪地大叫：哈！
好朋友，好吃吗？——他举起利剑，
将狼刺倒在地。
狼奄奄一息地呻吟：你与我同样邪恶，
可你这弑兄之人，竟还杀了我！
强盗夺走了羔羊，说：我的兄弟，请听
这条教训吧，对你而言已经太迟。
一个恶徒绝不会成为另一个恶徒的朋友，
甚至，朋友，你要牢记，他是其最大的敌人。
`),"textgrid.poem.46505":Ve(`
醒来吧，歌声之光，
啊，回忆之光！
天空四周已经布满
足够多的悲伤阴云。
我的心中
不愿再有黑暗。
正因如此，夜里才有蜡烛，
当阳光已经熄灭。
取代太阳的光辉，
啊，蜡烛，你做不到；
然而双眼已经无从
从别的光芒中得到慰藉。
我忧心这颗心，已经多久
没有欢喜的跃动；
醒来吧，歌声之光，
啊，带来幸福的光！
苏醒吧，带着温柔的满溢，
啊，回忆之光，
直到内心的躁动平息，
让我在暮色中睡去！
`),"textgrid.poem.46506":Ve(`
在我的家庭诗篇里，
在这本欢愉的日记中，
我曾怀着自觉的喜悦，
只记下欢乐的收获；
从来不曾写下一次失去，
写在我的家庭诗篇里。
而今，在我的家庭诗篇里，
我写下失去你们的痛苦。
这笔账竟不得不这样结清！
恐怕很久很久，
我也不会再写下一份欢愉，
写在我的家庭诗篇里。
`),"textgrid.poem.47004":Ve(`
当我凝视你啊，我的宠儿，
阿玛丽莉丝，我艺术创造的形象，
我常觉得，自己能归属于诗人的行列，
仿佛确实是一件值得珍视的事。
因为当我带着你步入社交场合，
那里的人无不把自己的身份高高亮出，
而你，诞生于乡野田园，
又有谁曾想到轻视你呢？
人们似乎从不怀疑你的高贵，
似乎不曾察觉，也不曾想到，
你竟来自畜栏与谷仓。
那么，是谁为你代替了这些门第与先祖？
正是那位诗人，因此他无须自责，
也大可将自己想象成一位宫廷伯爵。
`),"textgrid.poem.48181":Ve(`
星期日的安宁，村庄的寂静，
孩子、长工、女佣都已外出，
唯有炉灶下的蟋蟀
让乐声响遍屋宇。
门窗都敞开着，
因为空气与风都已沉默；
我们心里的愿望和期待也已沉默，
因为我们全然沉浸在幸福之中。
四周田野——上帝的福泽，
在起伏的山丘间延伸；
沿着寂静的恩典之路，
这福泽也走进了我们的心。
`),"textgrid.poem.48182":Ve(`
亲爱的，倘若你想活得加倍丰盈，
便欣然铭记死亡吧，
将诸神赐予你的事物，
每天都当作一份礼物接受。
让自己熟悉这样的念头：
终点终究必定来临；
你便不会在忧郁中日渐消耗，
生命反而成为一种享受。
你不再愿意白白耗费
这一段光阴于徒劳的怨恨；
你将更纯粹地享受快乐，
也不再为琐事忧愁。
你会将时间的崇高与神圣
放在它应得的位置；
每一个小时都将成为源泉，
涌出更深、更新的感恩。
`),"textgrid.poem.48183":Ve(`
高高的覆盆子篱墙
将你与我隔开，
然而茂密的枝叶间，我们的双手
却自然而然地找到了彼此。
树篱终究无法阻拦我们，
无论它长得多高：
我递给你浆果，
你将双唇递给我。
啊，倘若你能再一次穿过花园，
迈着那轻快的步伐，
我将多么甘愿等待，
一连等待几个小时。
`),"textgrid.poem.50727":Ve(`
春天来了，雪崩从山间落下，
它咆哮着、轰鸣着冲进山谷！
我把自己的小屋搭建在一旁，
搭在阳光照耀的青青草地上！
如果雪崩撞到我的小屋，
以雷霆般的声势把它摧毁，
只要阿尔卑斯山的牧场再次干燥，
我便唱着歌盖起一座新屋！
可是，若有一天我的国境之内
落下奴役的雪崩，使万物僵冻，
我就点燃这座木屋，
走向广阔的世界！
因为我宁愿在西伯利亚遭鞭笞，
也不愿在祖国当权贵的奴仆！
我宁愿委身于异国的暴君，
也不愿承受自己故乡的耻辱！
`),"textgrid.poem.50814":Ve(`
如今他们可以安息了——棕袍与黑袍的僧侣，
蝙蝠、猫头鹰、脖子发青的家伙，
小市侩、庸人以及留着旧式发辫的人，
所有这些焦黑而黏韧的沥青与树脂！
他曾狠狠鞭挞、无情地讽刺他们，
那些懒惰的肚腹和弯曲的脊背；
他用千百只鼓胀着毒液的蚊虫，
为自己雕出一座何其奇异的纪念碑！
看看吧，你们那些在外面的人，
背负着披甲暴君致命的重压；
看看这片不知疲倦的蠕动群像，
这共和国底部的沉渣！
要兴致勃勃地描出如此败类，
确实需要一颗良善而坚强的心！
祖国的悲痛也将成为对他的回报，
祖国将满怀感激地把他的名字珍藏！
`),"textgrid.poem.50816":Ve(`
黑眼睛的自由啊，
你已在台伯河畔醒来了吗？
蓝眼睛的自由啊，
你还在德意志的大地上沉睡吗？
可爱的三色旗姑娘，
再次束起裙裾起舞吧！
啊，瑞士冰川上的积雪，
在晨光中重新闪耀吧！
还有你，修长的海之女神，
从碧绿的海浪中浮现吧！
那奴役之下的和平，
可怜的希腊，难道不曾深深欺骗你吗？
哪怕你曾心灰意冷，
哪怕你曾折断羽翼，
红色鲜血中的白鹰啊，
再次振翅、振翅、振翅吧！
你们，各民族的守护神，
如今举起盾牌迎战吧！
编织一顶桃金娘花冠，
让它伸展开来，荫庇所有人！
摒弃那古老的罪愆，
因为你们须经过净化与洗礼，
才能相聚于这场盛会，
唯有最值得尊敬的人在此会合！
`),"textgrid.poem.54997":Ve(`
如今我离开这座小屋，
那是我心上人的居所；
我悄然迈步，
穿过荒寂幽暗的森林。
月神穿过灌木与橡树显现，
西风预告着她的行程；
白桦低垂枝条，
向她散播最芬芳的乳香。
我多么陶醉于这清凉，
这美丽夏夜的凉意！
啊，在这寂静中能如此真切地感受，
什么能使灵魂幸福！
这欢愉几乎无法尽纳于心；
然而，苍天啊，我仍愿把
千个这样的夜晚还给你，
只要我的姑娘愿意给我……
`),"textgrid.poem.54998":Ve(`
你曾多次梦见我们
一起走向圣坛，
你成为妻子，我成为丈夫。
而我也曾在清醒时，从你的唇上，
趁着不设防的一刻，
尽情摘取所有能得到的亲吻。
我们曾感受到的最纯粹的幸福，
多少丰盈时光里的欢悦，
都随着享受，如时间一般飞逝。
享受这一切对我又有何用？
最炽热的亲吻也像梦一样消散，
所有的快乐，也都如一个亲吻般逝去。
`),"textgrid.poem.55000":Ve(`
畅饮吧，年轻人！那神圣的幸福，
整日从心上人的目光中汲取；
夜晚让她的幻影引你入梦。
没有哪个恋人比你更幸福；
然而还有一种更大的幸福，
便是远离所爱的人。
永恒的力量啊，时间与距离，
如星辰之力一般神秘，
使这沸腾的血液归于平静。
我的情思愈发温柔，
我的心却日益轻盈，
我的幸福也不断增长。
无论何处我都无法忘记她；
然而我可以安然进餐，
我的精神明朗而自由；
一种不知不觉的沉醉
把爱情变成了敬慕，
把欲望变成了遐想。
被太阳升腾而起，
漂浮在以太般欢愉的气息中，
连最轻盈的薄云也不曾这样漂浮，
如同我的心在宁静与欢乐中那般。
无所畏惧，胸襟广阔而无嫉妒，
我爱她，永远地爱她！
`),"textgrid.poem.59318":Ve(`
如今雾气涌来，枯黄的树叶纷纷落下，
曾经使我们陶醉的地方，如今尽是荒凉！
又一次，深深的感动使我们幸福，
当告别的歌声从流逝中响起。
对有些人而言，这般凋亡也能生出喜悦：
此刻他们紧紧依偎着盛放的心，
从红唇采撷更迷人的花束，
胜过春天的森林及草地所能给予的一切。
她蓝色的眼睛却从未向我说过：
“也休息一会儿吧！难道你要永远沉思？”
于是我孤独地目送夏日远去。
我愿将春天的花朵深藏心底，
用回忆织成一层神奇的茧，将自己包裹，
直到在漫长的梦后，于五月醒来。
`),"textgrid.poem.59373":Ve(`
玛利亚向着清晨走去，
大地焕发出明亮的爱之光，
越过欢欣的青翠山峦，
她看见淡蓝的天空。
“啊，若我有一袭天光织成的嫁衣，
再有一双金色的小翅膀——我该怎样飞入其中！”——
玛利亚行走在静谧的夜里，
大地熟睡，天空仍醒着；
她且行且想，沉思之中，
群星带着金色光辉穿过她的心。
“啊，若我有一袭天光织成的嫁衣，
再把金色的星星织入其中！”
玛利亚独自在花园里行走，
斑斓的小鸟唱得多么动人，
她看见玫瑰生长在绿叶间，
许多红的、白的，何等美丽。
“啊，若我有一个红润白皙的小男孩，
我将多么珍爱他，直到生命的尽头！”
如今那袭嫁衣大概已经织成，
金色的星星点缀在黝黑的发间；
童贞女将小男孩抱在怀中，
高高凌驾于幽暗而喧嚣的世界之上；
那婴孩身上散发着光辉，
永远向我们呼唤：归家，归家！
`),"textgrid.poem.59386":Ve(`
当阴郁的面纱为万物织上灰色，
整个生命化作苍白的远方，
故乡常想以慰藉的姿态显现；
金色的山峰从朝霞中升起，
从寂静而奇妙的芬芳里，
那个熟悉的声音遥遥呼唤。
你也曾在这尘世之下，
曾感受过永恒忠贞的痛苦；
玛利亚早已远去，
四周幽暗的浪涛声何其孤寂！
于是她在高处展开双臂：
“来吧，忠诚的朝圣者，终于也回家吧！”
自那以后，一切想必多已改变，
忠贞的爱在尘世已经绝迹。
除你之外，我还能向谁诉说，
在多少忧愁的日子里，
我整颗心在这里既怀希望又怀惶恐，
始终不住地思念着故乡！
`),"textgrid.poem.67029":Ve(`
啊，为纯真的欢乐欢欣微笑吧；
是的，活泼的男孩，尽情快乐吧，
无忧无虑，如春日荒原上的羔羊，
你生命的幼芽正在舒展。
忧虑与成群的激情
尚未涌过你的灵魂；
你还不曾看见愚妄的人如何嫉妒地瞪眼，
当他们看见美德盛放时。
放肆的诽谤者的舌头还未找上你：
它起初称赞，然而它那蛇一般的毒液
很快会将刚才唱得那般华丽的赞美
变成致命伤人的责难。
你不会相信，这美丽的大地上
竟承载着如此多不满的人，
激起叹息的并非造物主将你托付于其中的世界的重负，
而只是他们自己的忧愁。
因此，跟随美德吧，你高贵而善良的灵魂，
无论美德将你引向哪里，
你要说：世界啊！我所选择的并非空虚的影子，
而只是将永远与我同在的智慧。
`),"textgrid.poem.67030":Ve(`
“命运啊！你命令不幸的苦难
将凡人的欢乐、
那艰险人生旅程里的欢乐，
残酷地夺去。忧惧的泪水，
伴着对死亡的渴盼，
逼出它们，正是你的意图。”
`),"textgrid.poem.67031":Ve(`
呜！那猫头鹰！它叫得何等凄厉，
那惊恐的叫声何等嘶哑。
扼杀——哈！你正饥渴地寻觅被扼杀的尸骸，
你这近在咫尺的扼杀者，来吧，来吧！
看！他正侧耳倾听，喷吐着死亡的气息——
四周，那群人鼾声如雷，
杀戮的人群，他听见了，他听见了，在梦里听见了，
是我弄错了，扼杀者，睡吧，睡吧。
`)},Wx={"dta.poem.8146":{id:"dta.poem.8146",author:"Storm, Theodor",birth:"N.A.",death:"N.A.",title:"Octoberlied.",year:1852,year_raw:"1852",period:"N.A.",booktitle:"Storm, Theodor: Gedichte. Kiel, 1852.",urn:"urn:nbn:de:kobv:b4-200905196098",stanzas:[["Schenk' ein den Wein, den holden!","Wir wollen uns den grauen Tag","Vergolden, ja vergolden."],["Und geht es draußen noch so toll,","Unchristlich oder christlich,","Ist doch die Welt, die schöne Welt,","So gänzlich unverwüstlich!"],["Und wimmert auch einmal das Herz, —","Stoß' an, und laß es klingen!","Wir wissen's doch, ein rechtes Herz","Ist gar nicht umzubringen."],["Der Nebel steigt, es fällt das Laub;","Schenk' ein den Wein, den holden!","Wir wollen uns den grauen Tag","Vergolden, ja vergolden."],["Wohl ist es Herbst; doch warte nur,","Doch warte nur ein Weilchen!","Der Frühling kommt, der Himmel lacht,","Es steht die Welt in Veilchen."],["Die blauen Tage brechen an;","Und ehe sie verfließen,","Wir wollen sie, mein wackrer Freund,","Genießen, ja genießen!"]],measure:"iambic.tri",n_lines:23},"dta.poem.8147":{id:"dta.poem.8147",author:"Storm, Theodor",birth:"N.A.",death:"N.A.",title:"Abseits.",year:1852,year_raw:"1852",period:"N.A.",booktitle:"Storm, Theodor: Gedichte. Kiel, 1852.",urn:"urn:nbn:de:kobv:b4-200905196098",stanzas:[["Im warmen Mittagssonnenstrahle,","Ein rosenrother Schimmer fliegt","Um ihre alten Gräbermale;","Die Kräuter blühn; der Haideduft","Steigt in die blaue Sommerluft."],["Laufkäfer hasten durch's Gesträuch","In ihren gold'nen Panzerröckchen,","Die Bienen hängen Zweig um Zweig","Sich an der Edelhaide Glöckchen;","Die Vögel schwirren aus dem Kraut —","Die Luft ist voller Lerchenlaut."],["Ein halbverfallen Schindelhaus","Steht einsam hier und sonnbeschienen;","Der Käthner lehnt zur Thür hinaus,","Behaglich blinzelnd nach den Bienen;","Sein Junge auf dem Stein davor","Schnitzt Pfeifen sich aus Kälberrohr."],["Kaum zittert durch die Mittagsruh","Ein Schlag der Dorfuhr, der entfernten;","Dem Alten fällt die Wimper zu,","Er träumt von seinen Honigerndten.","— Kein Klang der aufgeregten Zeit","Drang noch in diese Einsamkeit."]],measure:"iambic.tetra",n_lines:23},"dta.poem.8175":{id:"dta.poem.8175",author:"Storm, Theodor",birth:"N.A.",death:"N.A.",title:"O süßes Nichtsthun.",year:1852,year_raw:"1852",period:"N.A.",booktitle:"Storm, Theodor: Gedichte. Kiel, 1852.",urn:"urn:nbn:de:kobv:b4-200905196098",stanzas:[["Zu ruhen auf des Bergs besonnter Kuppe;","Bald abwärts zu des Städtchens Häusergruppe","Den Blick zu senden, bald in ferne Weite!","O süßes Nichtsthun, lieblich so gebannt","Zu athmen in den neubefreiten Düften;","Sich locken lassen von den Frühlingslüften,","Hinab zu ziehn in das beglänzte Land;","Rückkehren dann aus aller Wunderferne","In deiner Augen heimathliche Sterne."]],measure:"iambic.penta",n_lines:9},"textgrid.poem.26655":{id:"textgrid.poem.26655",author:"Schiller, Friedrich",birth:"N.A.",death:"N.A.",title:"Spinoza",year:1782,year_raw:"1782",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Hier liegt ein Eichbaum umgerissen,","Sein Wipfel tät die Wolken küssen,","Er liegt am Grund – warum?","Die Bauren hatten, hör ich reden,","Sein schönes Holz zum Baun vonnöten","Und rissen ihn deswegen um."]],measure:"iambic.tetra",n_lines:6},"textgrid.poem.26659":{id:"textgrid.poem.26659",author:"Schiller, Friedrich",birth:"N.A.",death:"N.A.",title:"Klopstock und Wieland",year:1782,year_raw:"1782",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Gewiß! bin ich nur überm Strome drüben,","Gewiß will ich den Mann zur","Für Menschen hat der","Ihn darf auch unsereiner lieben –","Komm, linker Mann! Ich küsse dich."]],measure:"iambic.penta",n_lines:5},"textgrid.poem.26774":{id:"textgrid.poem.26774",author:"Schiller, Friedrich",birth:"N.A.",death:"N.A.",title:"Das weibliche Ideal",year:1782,year_raw:"1782",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Überall weichet das Weib dem Manne, nur in dem Höchsten","Weichet dem weiblichsten Weib immer der männlichste Mann.","Was das Höchste mir sei? Des Sieges ruhige Klarheit,","Wie sie von deiner Stirn, holde Amanda, mir strahlt.","Schwimmt auch die Wolke des Grams um die heiter glänzende Scheibe,","Schöner nur malt sich das Bild auf dem vergoldeten Duft.","Dünke der Mann sich frei! Du bist es, denn ewig notwendig","Weißt du von keiner Wahl, keiner Notwendigkeit mehr.","Was du auch gibst, stets gibst du dich ganz, du bist ewig nur Eines,","Auch dein zärtester Laut ist dein harmonisches Selbst.","Hier ist ewige Jugend bei niemals versiegender Fülle,","Und mit der Blume zugleich brichst du die goldene Frucht."]],measure:"hexameter",n_lines:12},"textgrid.poem.31774":{id:"textgrid.poem.31774",author:"Angelus Silesius",birth:"N.A.",death:"N.A.",title:"2. Die ewige Ruhestätt",year:1650,year_raw:"1650",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Es mag ein andrer sich um sein Begräbnis kränken","Und seinen Madensack mit stolzem Bau bedenken,","Ich sorge nicht dafür: mein Grab, mein Fels und Schrein,","In dem ich ewig ruh, solls Herze Jesu sein."]],measure:"alexandrine.iambic.hexa",n_lines:4},"textgrid.poem.31775":{id:"textgrid.poem.31775",author:"Angelus Silesius",birth:"N.A.",death:"N.A.",title:"3. Gott kann allein vergnügen",year:1650,year_raw:"1650",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Weg, weg, ihr Seraphim, ihr könnt mich nicht erquicken,","Weg, weg, ihr Heiligen und was an euch tut blicken.","Ich will nun eurer nicht, ich werfe mich allein","Ins ungeschaffne Meer der bloßen Gottheit ein."]],measure:"alexandrine.iambic.hexa",n_lines:4},"textgrid.poem.32014":{id:"textgrid.poem.32014",author:"Angelus Silesius",birth:"N.A.",death:"N.A.",title:"1L: Die Perle wird vom Tau in einer Muschelhöhle",year:1650,year_raw:"1650",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Die Perle wird vom Tau in einer Muschelhöhle","Gezeuget und geborn und dies ist bald beweist,","Wo dus nicht glauben willst: der Tau ist Gottes Geist,","Die Perle Jesus Christ, die Muschel meine Seele."]],measure:"alexandrine.iambic.hexa",n_lines:4},"textgrid.poem.32156":{id:"textgrid.poem.32156",author:"Angelus Silesius",birth:"N.A.",death:"N.A.",title:"14. Die heilige Seele",year:1650,year_raw:"1650",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Ein neus Jerusalem, ein ausgebautes Schloß,","Ein Reich, das jedem Feind zu stark ist und zu groß,","Ein Mägdlein, die versetzt in der Göttinnen Orden,","Ist, Jungfrau, deine Seel, die Gotts Gemahlin worden."]],measure:"trochaic.hexa.relaxed",n_lines:4},"textgrid.poem.35002":{id:"textgrid.poem.35002",author:"Heine, Heinrich",birth:"N.A.",death:"N.A.",title:"Du sollst mich liebend umschließen",year:1817,year_raw:"1817",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Du sollst mich liebend umschließen,","Geliebtes, schönes Weib!","Umschling mich mit Armen und Füßen,","Und mit dem geschmeidigen Leib."],["Gewaltig hat umfangen,","Umwunden, umschlungen schon","Die allerschönste der Schlangen","Den glücklichsten Laokoon."]],measure:"iambic.tri.relaxed",n_lines:8},"textgrid.poem.35003":{id:"textgrid.poem.35003",author:"Heine, Heinrich",birth:"N.A.",death:"N.A.",title:"Blamier mich nicht, mein schönes Kind",year:1818,year_raw:"1818",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Blamier mich nicht, mein schönes Kind,","Und grüß mich nicht unter den Linden;","Wenn wir nachher zu Hause sind,","Wird sich schon alles finden."]],measure:"iambic.tetra",n_lines:4},"textgrid.poem.35004":{id:"textgrid.poem.35004",author:"Heine, Heinrich",birth:"N.A.",death:"N.A.",title:"In den Küssen welche Lüge",year:1818,year_raw:"1818",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["In den Küssen welche Lüge!","Welche Wonne in dem Schein!","Ach, wie süß ist das Betrügen,","Süßer das Betrogensein!"],["Liebchen, wie du dich auch wehrest,","Weiß ich doch, was du erlaubst;","Glauben will ich, was du schwörest,","Schwören will ich, was du glaubst."]],measure:"trochaic.tetra",n_lines:8},"textgrid.poem.43494":{id:"textgrid.poem.43494",author:"Hoffmann von Fallersleben, August Heinrich",birth:"N.A.",death:"N.A.",title:"Lätare",year:1836,year_raw:"1836",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Wir bringen einen Maien hier","Und singen jetzt zu Ehren dir.","O lieber Frühling, sag uns an,","O sag uns doch, wann kommst du, wann?"],["Und als wir Kinder ihn gefragt,","Da hat er's uns auch gleich gesagt:","Ei Kindlein, wollt ihr artig sein,","So stell' ich mich recht zeitig ein."],["Dann jag' ich allen Schnee hinaus","Und bring' euch Freud' in Hof und Haus","Und Vogelsang und Sonnenschein","Und auch die bunten Blümelein."],["O Frühling komm! wir harren dein,","Wir wollen auch recht artig sein,","Du sollst auch haben zum Empfang","Noch schön're Mai'n und schön'ren Sang."]],measure:"iambic.tetra",n_lines:16},"textgrid.poem.43495":{id:"textgrid.poem.43495",author:"Hoffmann von Fallersleben, August Heinrich",birth:"N.A.",death:"N.A.",title:"Dann ist der Frühling da!",year:1836,year_raw:"1836",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Wenn die Lerch' empor sich schwingt,","Durch die blauen Lüfte singt,","Und der Kibitz um sein Nest","Kreisend sich vernehmen läßt,","Und das Ackermännchen schnell","Hüpft umher am Wiesenquell –","Dann, dann ist der Frühling da,","Freud' und Leben fern und nah."],["Wenn das Veilchen freundlich blickt,","Seinen Morgengruß uns nickt,","Wenn der Himmelschlüssel sprießt,","Seinen goldnen Kelch' erschließt,","Und Schneeglöckchen bim bam bom","Läuten: Frühling, komm komm komm!","Dann, dann ist der Frühling da,","Freud' und Leben fern und nah."],["Wenn das Auge Alles sieht","Und das Ohr hört jedes Lied;","Wenn das Herz von Lust bewegt","Frei sich fühlt und voller schlägt,","Und vergißt mit Einem Mal","All des Winters Leid und Qual –","Dann, dann ist der Frühling da,","Freud' und Leben fern und nah!"]],measure:"iambic.tetra",n_lines:24},"textgrid.poem.43496":{id:"textgrid.poem.43496",author:"Hoffmann von Fallersleben, August Heinrich",birth:"N.A.",death:"N.A.",title:"Frühlingsbotschaft",year:1836,year_raw:"1836",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Kuckuck, Kuckuck ruft aus dem Wald:","Lasset uns singen,","Tanzen und springen!","Frühling, Frühling wird es nun bald."],["Kuckuck, Kuckuck läßt nicht sein Schrei'n:","Kommt in die Felder,","Wiesen und Wälder!","Frühling, Frühling, stelle dich ein!"],["Kuckuck, Kuckuck, trefflicher Held!","Was du gesungen,","Ist dir gelungen:","Winter, Winter räumet das Feld."]],measure:"iambic.tetra.chol",n_lines:12},"textgrid.poem.44283":{id:"textgrid.poem.44283",author:"Grillparzer, Franz",birth:"N.A.",death:"N.A.",title:"Elegie eines Schiffbrüchigen auf den Tod seines Hundes auf einer wüsten Insel",year:1804,year_raw:"1804",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Ach, so war noch dieser Schlag dem blutenden Herzen","Von dem grausen Geschick zu meiner Folter bestimmt!","Mir, dem schon ein Heer von Schmerzen den Busen durchwühlet,","Reißt seine mordende Hand auch noch den Treuen hinweg!","Ach, nun ist er dahin! – Mein Retter, mein Bruder, mein alles!","Der mir durchs stürmische Meer, der mir durch Wüsten gefolgt,","Wo aus dem gähnenden Schlund der Wogen der Tod uns entgegen-","Blickt, vom gefletschten Zahn schrecklicher Tiger uns droht. –","Als der heulende Sturm das Schiff von Welle zu Welle","Warf, und von Felsen zu Fels, donnernd die Woge sich brach,","Als das sonst mutige Volk, nun zagend, bebend, betend,","Dem erhabnen Neptun heilige Opfer versprach,","..."]],measure:"hexameter",n_lines:13},"textgrid.poem.44284":{id:"textgrid.poem.44284",author:"Grillparzer, Franz",birth:"N.A.",death:"N.A.",title:"[wenn er auch eine nur ungenutzt ließ]",year:1804,year_raw:"1804",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Wenn er auch eine nur ungenutzt ließ,","Und ihr nicht Spenden wie andern entriß,","Ach zu spät, ach zu spät!"],["Alles was schön ist und edel und gut,","Zeuget nur rascher und männlicher Mut,","Und die Zeit, und die Zeit!"],["Freunde, drum haltet die Fliehenden auf,","Fleiß nur und Tugend bezähmt ihren Lauf,","Haltet sie, haltet sie!"]],measure:"iambic.tri.relaxed",n_lines:9},"textgrid.poem.44286":{id:"textgrid.poem.44286",author:"Grillparzer, Franz",birth:"N.A.",death:"N.A.",title:"Der Räuber und der Wolf",year:1805,year_raw:"1805",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Ein Wolf, ein grauses Scheusal der Natur,","Das Schrecken aller Schäfer auf der Flur,","Hielt, hingestreckt auf grüne Matte,","Ein Lamm, das er zerissen hatte,","Und, ungerührt von herben Klagen","Der Mutter, er davongetragen,","In seiner Klau und fraß. Ein Räuber sah","Das blutge Paar. Raubgierig schrie er, ha!","Schmeckts, guter Freund? – Mit seinem Schwerte","Bohrt er den Wolfen hin zur Erde.","Da stöhnt der matt: Du bist so bös wie ich,","Und doch, du Brudermörder, tötest mich!","Der nimmt das Lamm. Mein Bruder, höre,","Spricht er, zu spät nun diese Lehre.","Kein arger Böswicht ist des andern Freund,","Und selbst, Freund, merke dirs, sein ärgster Feind."]],measure:"iambic.penta",n_lines:16},"textgrid.poem.46505":{id:"textgrid.poem.46505",author:"Rückert, Friedrich",birth:"N.A.",death:"N.A.",title:"[erwach' o Licht des Gesanges]",year:1827,year_raw:"1827",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Erwach' o Licht des Gesanges,","O Licht der Erinnerung!","Rings am Himmel ist banges","Gewölk der Trauer genung."],["Es soll in meinem Herzen","Nicht auch noch finster sein.","Dazu in der Nacht hat man Kerzen,","Wenn aus ist Sonnenschein."],["Den Schein der Sonn' ersetzen,","O Kerze, kannst du nicht;","Doch kann das Auge sich letzen","An keinem anderen Licht."],["Ich zag' ums Herz, wie lang es","Ist ohne Freudenschwung;","Erwach' o Licht des Gesanges,","O Licht der Beseligung!"],["Wach', holden Ueberschwanges,","O Licht der Erinnerung,","Bis ich beschwichtigten Dranges","Schlaf' ein in Dämmerung!"]],measure:"iambic.tri.relaxed",n_lines:20},"textgrid.poem.46506":{id:"textgrid.poem.46506",author:"Rückert, Friedrich",birth:"N.A.",death:"N.A.",title:"[in meine häuslichen Lieder]",year:1827,year_raw:"1827",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["In meine häuslichen Lieder,","Das Tagebuch meiner Lust,","Schrieb ich mit Freuden bewußt","Nur Freudengewinnste nieder,","Nie schrieb ich einen Verlust","In meine häuslichen Lieder."],["In meine häuslichen Lieder","Schreib' ich nun euern Verlust","So hat sich schließen gemußt","Die Rechnung! und wohl nicht wieder","Schreib ich sobald eine Lust","In meine häuslichen Lieder."]],measure:"iambic.tri.relaxed",n_lines:12},"textgrid.poem.47004":{id:"textgrid.poem.47004",author:"Rückert, Friedrich",birth:"N.A.",death:"N.A.",title:"1.",year:1812,year_raw:"1812",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Wenn ich, o du mein Liebling, dich betrachte,","O Amaryllis, meiner Kunst Gebilde,","Ist's oft, als ob ich fast der Dichtergilde","Anzugehören für was rechtes achte."],["Denn, wenn ich dich mit in Gesellschaft brachte,","Wo seinen Rang sonst jeder führt im Schilde,","Dich, die Erzeugte ländlicher Gefilde;","Wer war's, der da dich zu verachten dachte?"],["Zu zweifeln schien man nicht an deinem Adel,","Schien nicht zu ahnden oder nicht zu ahnen,","Daß du gekommen seist von Hürd' und Stadel."],["Wer ist's nun, der dir so ersetzt die Ahnen?","Das ist der Dichter, der drum ohne Tadel","Sich selbst wohl als ein Pfalzgraf mag gemahnen."]],measure:"iambic.penta",n_lines:14},"textgrid.poem.48181":{id:"textgrid.poem.48181",author:"Fontane, Theodor",birth:"N.A.",death:"N.A.",title:"Glück",year:1845,year_raw:"1845",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Sonntagsruhe, Dorfesstille,","Kind und Knecht und Magd sind aus,","Unterm Herde nur die Grille","Musizieret durch das Haus."],["Tür und Fenster blieben offen,","Denn es schweigen Luft und Wind,","In uns schweigen Wunsch und Hoffen,","Weil wir ganz im Glücke sind."],["Felder rings – ein Gottessegen","Hügel auf- und niederwärts,","Und auf stillen Gnadenwegen","Stieg auch uns er in das Herz."]],measure:"trochaic.tetra",n_lines:12},"textgrid.poem.48182":{id:"textgrid.poem.48182",author:"Fontane, Theodor",birth:"N.A.",death:"N.A.",title:"Memento",year:1845,year_raw:"1845",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Geliebte, willst du doppelt leben,","So sei des Todes gern gedenk","Und nimm, was dir die Götter geben,","Tagtäglich hin wie ein Geschenk."],["Mach dich vertraut mit dem Gedanken,","Daß doch das Letzte kommen muß,","Und statt in Trübsinn hinzukranken,","Wird dir das Dasein zum Genuß."],["Du magst nicht länger mehr vergeuden","Die Spanne Zeit in eitlem Haß,","Du freust dich reiner deiner Freuden","Und sorgst nicht mehr um dies und das."],["Du setzest an die rechte Stelle","Das Hohe, Göttliche der Zeit,","Und jede Stunde wird dir Quelle","Gesteigert neuer Dankbarkeit."]],measure:"iambic.tetra",n_lines:16},"textgrid.poem.48183":{id:"textgrid.poem.48183",author:"Fontane, Theodor",birth:"N.A.",death:"N.A.",title:"Im Garten",year:1845,year_raw:"1845",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Die hohen Himbeerwände","Trennten dich und mich,","Doch im Laubwerk unsre Hände","Fanden von selber sich."],["Die Hecke konnt' es nicht wehren,","Wie hoch sie immer stund:","Ich reichte dir die Beeren,","Und du reichtest mir deinen Mund."],["Ach, schrittest du durch den Garten","Noch einmal im raschen Gang,","Wie gerne wollt' ich warten,","Warten stundenlang."]],measure:"iambic.tri",n_lines:12},"textgrid.poem.50727":{id:"textgrid.poem.50727",author:"Keller, Gottfried",birth:"N.A.",death:"N.A.",title:"3",year:1844,year_raw:"1844",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Der Lenz ist da, die Lauine fällt,","Sie fällt mit Tosen und Brausen ins Tal!","Ich habe mein Hüttlein daneben gestellt","Auf grünende Matte am sonnigen Strahl!"],["Und wenn die Lauine mein Hüttlein trifft","Und niederreißet mit donnerndem Lauf,","Sobald wieder trocken die Alpentrift,","Bau ich ein neues mir singend auf!"],["Doch wenn einst in meines Landes Bann","Erstarrend die Laue der Knechtschaft fällt,","So zünd ich die hölzerne Hütte an","Und ziehe hinaus in die weite Welt!"],["Denn lieber gepeitscht in Sibirien sein","Als Herrendiener im Vaterland!","Und lieber mich fremden Tyrannen weihn","Als meiner eigenen Heimat Schand!"]],measure:"iambic.tetra.chol",n_lines:16},"textgrid.poem.50814":{id:"textgrid.poem.50814",author:"Keller, Gottfried",birth:"N.A.",death:"N.A.",title:"6. Auf Martin Distelis Tod",year:1844,year_raw:"1844",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Sie haben Ruh, die Kutten braun und schwarz,","Die Flattermäuse, Eulen, blauen Kröpfe,","Die Spieße, die Philister und die Zöpfe,","All das verbrannte, zähe Pech und Harz!"],["Er hat sie scharf gepeitscht und arg gegeißelt","Die faulen Bäuche und die krummen Rücken,","Er hat aus tausend giftgeschwollnen Mücken","Sich gar ein seltsam Monument gemeißelt!"],["Schaut her, ihr draußen, denen im Genick","Geharnischte Tyrannen tödlich lasten,","Schaut dies Gewimmel ohne Ruh und Rasten,","Den Bodensatz in einer Republik!"],["Solch einen Abschaum wohlgemut zu zeichnen,","Braucht es fürwahr ein gutes, starkes Herz!","Ihm lohnt es auch des Vaterlandes Schmerz,","Und seinen Namen wird es dankbar eignen!"]],measure:"iambic.penta",n_lines:16},"textgrid.poem.50816":{id:"textgrid.poem.50816",author:"Keller, Gottfried",birth:"N.A.",death:"N.A.",title:"Überall!",year:1844,year_raw:"1844",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Freiheit mit den schwarzen Augen,","Wachst du auf am Tiberstrande?","Freiheit mit den blauen Augen,","Schläfst du noch im deutschen Lande?","Holde trikolore Dirne,","Schürze wieder dich zum Tanze!","O du Schweizer Gletscherfirne,","Strahle neu im Morgenglanze!"],["Und du, schlanke Nereide,","Tauch aus deinen grünen Wogen!","Hat dich nicht dein Sklavenfriede,","Arme Hellas, arg betrogen?","War es dir auch schlecht zu Mute","Und gebrochen das Gefieder?","Weißer Aar im roten Blute,","Rausche, rausche, rausche wieder!"],["Hebt den Schild, ihr Schutzpatrone","Aller Völker, nun zum Streite!","Flechtet eine Myrtenkrone","Die sich über alle breite!","Streifet ab die alten Sünden,","Denn geläutert und gereinigt","Sollt ihr euch zum Feste finden,","Das nur Würdigste vereinigt!"]],measure:"trochaic.tetra",n_lines:24},"textgrid.poem.54997":{id:"textgrid.poem.54997",author:"Goethe, Johann Wolfgang",birth:"N.A.",death:"N.A.",title:"Die schöne Nacht",year:1767,year_raw:"1767",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Nun verlaß ich diese Hütte,","Meiner Liebsten Aufenthalt,","Wandle mit verhülltem Schritte","Durch den öden, finstern Wald:","Luna bricht durch Busch und Eichen,","Zephyr meldet ihren Lauf,","Und die Birken streun mit Neigen","Ihr den süßten Weihrauch auf."],["Wie ergetz ich mich im Kühlen","Dieser schönen Sommernacht!","O wie still ist hier zu fühlen,","Was die Seele glücklich macht!","Läßt sich kaum die Wonne fassen;","Und doch wollt ich, Himmel, dir","Tausend solcher Nächte lassen,","Gäb mein Mädchen"]],measure:"trochaic.tetra",n_lines:16},"textgrid.poem.54998":{id:"textgrid.poem.54998",author:"Goethe, Johann Wolfgang",birth:"N.A.",death:"N.A.",title:"Glück und Traum",year:1767,year_raw:"1767",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Du hast uns oft im Traum gesehen","Zusammen zum Altare gehen,","Und dich als Frau und mich als Mann.","Oft nahm ich wachend deinem Munde,","In einer unbewachten Stunde,","Soviel man Küsse nehmen kann."],["Das reinste Glück, das wir empfunden,","Die Wollust mancher reichen Stunden","Floh wie die Zeit mit dem Genuß.","Was hilft es mir, daß ich genieße?","Wie Träume fliehn die wärmsten Küsse,","Und alle Freude wie ein Kuß."]],measure:"iambic.tetra",n_lines:12},"textgrid.poem.55000":{id:"textgrid.poem.55000",author:"Goethe, Johann Wolfgang",birth:"N.A.",death:"N.A.",title:"Glück der Entfernung",year:1767,year_raw:"1767",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Trink, o Jüngling! heil'ges Glücke","Taglang aus der Liebsten Blicke;","Abends gaukl' ihr Bild dich ein.","Kein Verliebter hab es besser;","Doch das Glück bleibt immer größer,","Fern von der Geliebten sein."],["Ew'ge Kräfte, Zeit und Ferne,","Heimlich wie die Kraft der Sterne,","Wiegen dieses Blut zur Ruh.","Mein Gefühl wird stets erweichter;","Doch mein Herz wird täglich leichter,","Und mein Glück nimmt immer zu."],["Nirgends kann ich sie vergessen;","Und doch kann ich ruhig essen,","Heiter ist mein Geist und frei;","Und unmerkliche Betörung","Macht die Liebe zur Verehrung,","Die Begier zur Schwärmerei."],["Aufgezogen durch die Sonne,","Schwimmt im Hauch äther'scher Wonne","So das leichtste Wölkchen nie","Wie mein Herz in Ruh und Freude.","Frei von Furcht, zu groß zum Neide,","Lieb ich, ewig lieb ich sie!"]],measure:"trochaic.tetra",n_lines:24},"textgrid.poem.59318":{id:"textgrid.poem.59318",author:"Eichendorff, Joseph von",birth:"N.A.",death:"N.A.",title:"Trauriger Winter",year:1808,year_raw:"1808",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Nun ziehen Nebel, falbe Blätter fallen,","Öd alle Stellen, die uns oft entzücket!","Und noch einmal tief' Rührung uns beglücket,","Wie aus der Flucht die Abschiedslieder schallen."],["Wohl manchem blüht aus solchem Tod Gefallen:","Daß er nun eng ans blühnde Herz gedrücket,","Von roten Lippen holdre Sträuße pflücket","Als Lenz je beut mit Wäldern, Wiesen allen."],["Mir sagte niemals ihrer Augen Bläue:","»ruh auch aus! Willst du ewig sinnen?«","Und einsam sah ich so den Sommer fahren."],["So will ich tief des Lenzes Blüte wahren,","Und mit Erinnern zaubrisch mich umspinnen,","Bis ich nach langem Traum erwach im Maie."]],measure:"iambic.penta",n_lines:14},"textgrid.poem.59373":{id:"textgrid.poem.59373",author:"Eichendorff, Joseph von",birth:"N.A.",death:"N.A.",title:"Mariä Sehnsucht",year:1808,year_raw:"1808",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Es ging Maria in den Morgen hinein,","Tat die Erd einen lichten Liebesschein,","Und über die fröhlichen, grünen Höhn,","Sah sie den bläulichen Himmel stehn.","»ach, hätt ich ein Brautkleid von Himmelsschein,","Zwei goldene Flüglein – wie flög ich hinein!« –"],["Es ging Maria in stiller Nacht,","Die Erde schlief, der Himmel wacht',","Und durchs Herze, wie sie ging und sann und dacht,","Zogen die Sterne mit goldener Pracht.","»ach, hätt ich das Brautkleid von Himmelsschein,","Und goldene Sterne gewoben drein!«"],["Es ging Maria im Garten allein,","Da sangen so lockend bunt' Vögelein,","Und Rosen sah sie im Grünen stehn,","Viel rote und weiße so wunderschön.","»ach, hätt ich ein Knäblein, so weiß und rot,","Wie wollt ich's liebhaben bis in den Tod!«"],["Nun ist wohl das Brautkleid gewoben gar,","Und goldene Sterne im dunkelen Haar,","Und im Arme die Jungfrau das Knäblein hält,","Hoch über der dunkelerbrausenden Welt,","Und vom Kindlein gehet ein Glänzen aus,","Das ruft uns nur ewig: nach Haus, nach Haus!"]],measure:"iambic.tetra.relaxed",n_lines:24},"textgrid.poem.59386":{id:"textgrid.poem.59386",author:"Eichendorff, Joseph von",birth:"N.A.",death:"N.A.",title:"An den heiligen Joseph",year:1808,year_raw:"1808",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Wenn trübe Schleier alles grau umweben,","Zur bleichen Ferne wird das ganze Leben,","Will Heimat oft sich tröstend zeigen;","Aus Morgenrot die goldnen Höhen steigen,","Und aus dem stillen, wundervollen Duft","Eine wohlbekannte Stimm hinüberruft."],["Du warst ja auch einmal hier unten,","Hast ew'ger Treue Schmerz empfunden;","Längst war Maria fortgezogen,","Wie einsam rauschten rings die dunklen Wogen!","Da breitet oben sie die Arme aus:","Komm, treuer Pilger, endlich auch nach Haus!"],["Seitdem ist wohl viel anders worden,","Treulieb auf Erden ist ausgestorben.","Wem könnt ich's, außer dir, wohl klagen,","Wie oft in kummervollen Tagen","Mein ganzes Herz hier hofft und bangt,","Und nach der Heimat immer fort verlangt!"]],measure:"iambic.penta",n_lines:18},"textgrid.poem.67029":{id:"textgrid.poem.67029",author:"Hölderlin, Friedrich",birth:"N.A.",death:"N.A.",title:"An M.B.",year:1785,year_raw:"1785",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["O lächle fröhlich unschuldsvolle Freuden,","Ja, muntrer Knabe, freue dich,","Und unbekümmert, gleich dem Lamm auf Frühlingsheiden,","Entwickeln deine Keime sich."],["Nicht Sorgen und kein Heer von Leidenschaften","Strömt über deine Seele hin;","Du sahst noch nicht, wie tolle Toren neidisch gafften,","Wann sie die Tugend sehen blühn."],["Dich sucht noch nicht des kühnen Lästrers Zunge:","Erst lobt sie, doch ihr Schlangengift","Verwandelt bald das Lob, das sie so glänzend sunge,","In Tadel, welcher tödlich trifft."],["Du glaubst mir nicht, daß diese schöne Erde","So viele Unzufriedne trägt,","Daß nicht der Welt, der dich der Schöpfer gab, Beschwerde,","Nur eigner Kummer Seufzen regt."],["So folge ihr, du edle gute Seele,","Wohin dich nur die Tugend treibt,","Sprich: Welt! kein leerer Schatten ists, das ich mir wähle,","Nur Weisheit, die mir ewig bleibt."]],measure:"iambic.penta",n_lines:20},"textgrid.poem.67030":{id:"textgrid.poem.67030",author:"Hölderlin, Friedrich",birth:"N.A.",death:"N.A.",title:"Der Unzufriedne",year:1785,year_raw:"1785",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["»schicksal! unglücksvolle Leiden","Heißt du Sterblichen die Freuden,","Die die steile Laufbahn hat,","Grausam rauben. Bange Tränen,","Die sich nach der Bahre sehnen,","Zu erzwingen ist dein Rat.«"]],measure:"trochaic.tetra",n_lines:6},"textgrid.poem.67031":{id:"textgrid.poem.67031",author:"Hölderlin, Friedrich",birth:"N.A.",death:"N.A.",title:"Der nächtliche Wanderer",year:1785,year_raw:"1785",period:"N.A.",booktitle:"N.A.",urn:"N.A.",stanzas:[["Hu! der Kauz! wie er heult,","Wie sein Furchtgeschrei krächt.","Erwürgen – ha! du hungerst nach erwürgtem Aas,","Du naher Würger, komme, komme."],["Sieh! er lauscht, schnaubend Tod –","Ringsum schnarchet der Hauf,","Des Mordes Hauf, er hörts, er hörts, im Traume hört' ers,","Ich irre, Würger, schlafe, schlafe."]],measure:"iambic.tri.chol",n_lines:8}};function jx(e){return(e||"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}var Gp={iambic:"抑扬格",trochaic:"扬抑格",dactylic:"扬抑抑格",anapaest:"抑抑扬格",amphibrach:"抑扬抑格",spondeus:"扬扬格",pyrrhic:"抑抑格",single:"单音步",unknown:"待定格律",alexandrine:"亚历山大体"},Vp={di:"二音步",tri:"三音步",tetra:"四音步",penta:"五音步",hexa:"六音步",septa:"七音步",octa:"八音步",single:"单音步",zero:"无音步"},dh={relaxed:"宽式",invert:"换格",chol:"断行韵",strict:"严式",plus:"余韵",init:"首行起格",spondeus:"扬扬格",hexameter:"六音步格",glykoneus:"格吕科勒诗行",pherekrateus:"斐瑞克拉特诗行",prosodiakos:"普罗索狄亚科斯诗行",sapphicusminor:"小萨福体",zehnsilber:"十音节体",asklepiade:"阿斯克勒庇亚德体",elegiambus:"挽歌抑扬格",diphilius:"狄菲罗斯体",adoneus:"阿德翁体",measure:""},Wp={hexameter:"六音步格（英雄六步格）",glykoneus:"格吕科勒诗行",pherekrateus:"斐瑞克拉特诗行",prosodiakos:"普罗索狄亚科斯诗行",sapphicusminor:"小萨福体",zehnsilber:"十音节体",asklepiade:"阿斯克勒庇亚德体",elegiambus:"挽歌抑扬格",diphilius:"狄菲罗斯体",adoneus:"阿德翁体","single.up":"上行单音步","single.down":"下行单音步","measure.parsing.error":"格律解析失败"};function ru(e){if(!e||e==="N.A.")return"";if(Wp[e])return Wp[e];const t=e.toLowerCase().split(".");let n="",r="",i=[];t.forEach(s=>{Gp[s]?n=Gp[s]:Vp[s]?r=Vp[s]:dh[s]?dh[s]&&i.push(dh[s]):i.push(s)});const a=[n,r,...i].filter(Boolean);return a.length?a.join("·"):e}function jp(e){let t=qp(e.title,"");return t=t.replace(/^\s*\d+\s*L\s*:\s*/i,"").trim(),t=t.replace(/[\[\]]/g,"").trim(),/^\d+[.\s]*$/.test(t)&&(t=""),t||(t=qp(e.first_line,"无题")),t}function qp(e,t=""){return e&&e!=="N.A."?e:t}async function ph(e){const t=Wx[e];if(!t)throw new Error("no poem "+e);return t}var Ke=(e,t,n)=>{const r=document.createElement(e);return t&&(r.className=t),n!=null&&(r.innerHTML=n),r};function iu(e){return((typeof jp=="function"?jp(e):e.title)||e.title||"").replace(/^\d+L:\s*/,"").replace(/^\[|\]$/g,"").trim()||"（无题）"}function au(e,t){const n=Ke("div","pc-poem de"),r=Vx[t]||[];let i=0;return e.stanzas.forEach((a,s)=>{const o=Ke("div","pc-stanza");a.forEach(u=>{const c=Ke("div","pc-line-pair"),l=Ke("div","pc-line");l.lang="de",l.textContent=u,c.appendChild(l);const h=Ke("div","pc-translation");h.lang="zh-CN",h.textContent=r[i++]||"（译文暂缺）",c.appendChild(h),o.appendChild(c)}),s<e.stanzas.length-1&&o.appendChild(Ke("div","pc-gap")),n.appendChild(o)}),n}function xi(){const e=document.getElementById("poemCard");e&&(e.classList.remove("open"),e.setAttribute("aria-hidden","true"),setTimeout(()=>{e.classList.contains("open")||(e.innerHTML="")},460))}async function Xp(e,t){const n=document.getElementById("poemCard");if(!n)return;n.innerHTML="",n.classList.add("open"),n.setAttribute("aria-hidden","false");const r=await ph(e.poem).catch(()=>null);if(!r){n.appendChild(Ke("div","pc-head",`<div class="pc-city">${e.name}</div><p class="pc-note">这首诗的全文没有取到，请检查 data/poems_full/ 下的文件。</p>`));return}const i=(typeof ru=="function"?ru(r.measure):"")||"",a=e.role,s=r.year||"",o=Ke("div","pc-head");o.appendChild(Ke("div","pc-city",`${e.name}<span>${e.nameDe||""}</span>`)),o.appendChild(Ke("h2","pc-title de",iu(r))),o.appendChild(Ke("div","pc-meta",`${s} · ${i} · ${a}`)),o.appendChild(Ke("p","pc-note",e.note)),n.appendChild(o);const u=Ke("div","pc-body");n.appendChild(u);const c=Ke("button","pc-close","×");c.setAttribute("aria-label","合上"),c.addEventListener("click",()=>xi()),n.appendChild(c);let l=!1,h=null;const d=(v=!0)=>{if(l)return;l=!0;const b=Ke("div","pc-foot"),m=Ke("button","pc-btn","落印");m.addEventListener("click",()=>{xi(),t&&t(h)}),b.appendChild(Ke("span","pc-foot-note","把这首诗收入旅程。")),b.appendChild(m),u.insertBefore(b,u.querySelector(".pc-reread")),v&&b.scrollIntoView({behavior:"smooth",block:"nearest"})};if(e.mode==="pair"){const v=await ph(gp[e.poem]).catch(()=>null),b=Ke("div","pc-pair"),m=Ke("div","pc-pair-col");if(m.appendChild(Ke("div","pc-pair-label de",iu(r))),m.appendChild(au(r,e.poem)),b.appendChild(m),v){const x=Ke("div","pc-pair-col");x.appendChild(Ke("div","pc-pair-label de",iu(v))),x.appendChild(au(v,gp[e.poem])),b.appendChild(x)}u.appendChild(b),d(!1)}else{u.appendChild(au(r,e.poem));const v=e.mode!=="read"&&Gx[e.poem];if(!v)d(!1);else{const b=Ke("section","pc-task pc-reflection");b.appendChild(Ke("div","pc-reflection-kicker","阅读回响"));const m=Ke("div","pc-ask",jx(v.question));m.id="reflectionQuestion",b.appendChild(m);const x=Ke("div","pc-reflection-choices");x.setAttribute("role","group"),x.setAttribute("aria-labelledby","reflectionQuestion");const g=Ke("p","pc-reflection-reply");g.setAttribute("aria-live","polite"),g.hidden=!0;const f=[];v.options.forEach(([E,y],_)=>{const F=Ke("button","pc-opt pc-reflection-choice");F.type="button",F.textContent=E,F.setAttribute("aria-pressed","false"),F.addEventListener("click",()=>{h=_,f.forEach(C=>{C.classList.toggle("selected",C===F),C.setAttribute("aria-pressed",String(C===F))}),g.textContent=y,g.hidden=!1,d(!1)}),x.appendChild(F),f.push(F)}),b.append(x,g),u.appendChild(b)}}const p=Yb[e.poem]||[];if(p.length){const v=Ke("details","pc-reread");v.appendChild(Ke("summary",null,"再读两首"));const b=Ke("div","pc-reread-body");v.appendChild(b);let m=!1;v.addEventListener("toggle",async()=>{if(!(!v.open||m)){m=!0,b.appendChild(Ke("div","pc-hint","取诗中…"));for(const x of p){const g=await ph(x).catch(()=>null);if(!g)continue;const f=Ke("article","pc-reread-item");f.appendChild(Ke("h4","de",iu(g))),f.appendChild(Ke("div","pc-meta",`${g.year||""} · ${(typeof ru=="function"?ru(g.measure):"")||""} · ${g.author||""}`)),f.appendChild(au(g,x)),b.appendChild(f)}b.querySelectorAll(".pc-hint").forEach(x=>x.remove())}}),u.appendChild(v)}u.scrollTop=0}var Kp=["法兰克福","海德堡","马尔巴赫","杜塞尔多夫","图宾根","胡苏姆","施韦因富特","法勒斯莱本","柏林","苏黎世","维也纳","布雷斯劳"],qx=[{w:165,h:164,src:"assets/seals/1.png"},{w:157,h:156,src:"assets/seals/2.png"},{w:156,h:155,src:"assets/seals/3.png"},{w:155,h:154,src:"assets/seals/4.png"},{w:158,h:154,src:"assets/seals/5.png"},{w:156,h:156,src:"assets/seals/6.png"},{w:161,h:159,src:"assets/seals/7.png"},{w:157,h:154,src:"assets/seals/8.png"},{w:159,h:156,src:"assets/seals/9.png"},{w:158,h:155,src:"assets/seals/10.png"},{w:164,h:164,src:"assets/seals/11.png"},{w:163,h:157,src:"assets/seals/12.png"}];function Yp(e,t){return`<filter id="ws${e}" x="-30%" y="-30%" width="165%" height="175%" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="${(t*.08).toFixed(2)}" result="blur"/>
    <feOffset in="blur" dx="${(t*.068).toFixed(2)}" dy="${(t*.105).toFixed(2)}" result="offset"/>
    <feFlood flood-color="#4A2419" flood-opacity="0.45" result="tint"/>
    <feComposite in="tint" in2="offset" operator="in" result="shadow"/>
    <feMerge><feMergeNode in="shadow"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>`}function Jp(e,t,n,r,i,a=1){const s=qx[Number(r)-1];if(!s)return"";const o=n*2/Math.max(s.w,s.h),u=s.w*o,c=s.h*o;return`<g filter="url(#ws${i})">
    <image x="${(e-u/2).toFixed(3)}" y="${(t-c/2).toFixed(3)}" width="${u.toFixed(3)}" height="${c.toFixed(3)}" xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="${s.src}" preserveAspectRatio="xMidYMid meet" />
  </g>`}function Xx(e=[],t=[],n=1254,r=null){const l=new Set(t),h=new Set(r||[0,...t.flatMap(S=>[(S+11)%12,S,(S+1)%12])]),d=l.size,p="'Journey Literary','Noto Serif CJK SC',serif",v="'Journey Display','Journey Literary','Noto Serif CJK SC',serif",b="'Journey Reading',Georgia,serif",m=(S,B,R,L,O="#4f3528",Y=400,q="middle",ie=p,j=0)=>`<text x="${S}" y="${B}" font-family="${ie}" font-size="${L}" font-weight="${Y}"
          fill="${O}" text-anchor="${q}" letter-spacing="${j}">${R}</text>`,x="#a67a37",g="#7e2923",f="#a49a8c",E=(S,B,R=1)=>`<g transform="translate(${S} ${B}) scale(${R})" stroke="#6e6559" fill="none" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
    <rect x="-7" y="-1" width="14" height="12" rx="2.5" fill="#6e6559"/><path d="M-4-1v-4a4 4 0 0 1 8 0v4"/>
    <path d="M0 3v3" stroke="#f8f1e6" stroke-width="2"/></g>`,y=(S,B,R)=>`<path d="M${S} ${B-R} Q${S+1} ${B-1} ${S+R} ${B} Q${S+1} ${B+1} ${S} ${B+R} Q${S-1} ${B+1} ${S-R} ${B} Q${S-1} ${B-1} ${S} ${B-R}Z" fill="#fff7dc"/>`,_=(S,B,R=1,L=1)=>`<g transform="translate(${S} ${B}) scale(${R*L} ${L})" fill="#b78c4b" stroke="#b78c4b" stroke-width="1.4">
    <path d="M0 0Q-24-11-30-47" fill="none"/>
    <path d="M-8-6q-17 1-23-7q17-2 23 7zm-8-9q-19-1-23-12q17 2 23 12zm-6-11q-14-2-17-13q15 4 17 13zm-6-12q-7-9-3-20q8 12 3 20zM-13-10q-1-13 9-19q1 13-9 19zm-9-13q1-14 11-18q-1 13-11 18zm-6-15q3-12 12-16q-3 13-12 16z" stroke="none"/>
    </g>`,F=`<g transform="translate(627 520)" fill="none" stroke="#a7793c" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
    <rect x="-30" y="-29" width="60" height="60" rx="5"/>
    <path d="M-30-29c-17 0-17 14 0 14M30 31c17 0 17-14 0-14M-14-10h28M-14 0h28M-14 10h18"/>
    </g>${_(585,552,1,.95)}${_(669,552,-1,.95)}`,C=[],M=[],k=[[627,219,"middle"],[851,255,"middle"],[1e3,405,"start"],[1037,597,"start"],[1007,788,"start"],[848,942,"middle"],[627,985,"middle"],[405,942,"middle"],[247,788,"end"],[213,597,"end"],[253,405,"end"],[403,255,"middle"]];for(let S=0;S<12;S++){const B=(-90+S*30)*Math.PI/180,R=+(627+326*Math.cos(B)).toFixed(2),L=+(595+303*Math.sin(B)).toFixed(2),O=l.has(S),Y=!O&&h.has(S);let q="";O?(C.push(Yp("book"+S,57)),q=Jp(R,L,57,String(S+1),"book"+S)):Y?q=`<g class="book-node-available">
       <circle cx="${R}" cy="${L}" r="65" fill="url(#bookGlow)" />
       <circle cx="${R}" cy="${L+2}" r="49" fill="url(#bookGoldFace)" stroke="#fff8da" stroke-width="4" filter="url(#bookNodeShadow)"/>
       <circle cx="${R}" cy="${L}" r="46.2" fill="none" stroke="url(#bookGold)" stroke-width="3.5"/>
       <circle cx="${R}" cy="${L}" r="40" fill="none" stroke="#c69946" stroke-width="1.5"/>
       ${m(R,L+14,S+1,44,"#5b3c1b",700,"middle",b)}
       <circle cx="${R+35}" cy="${L-35}" r="16.3" fill="#bc861e" stroke="#fff5d4" stroke-width="2.8"/>
       ${y(R+35,L-35,10)}
      </g>`:q=`<g class="book-node-locked">
        <circle cx="${R}" cy="${L+2}" r="46" fill="url(#bookGrayFace)" stroke="#b6a99a" stroke-width="2.4" filter="url(#bookNodeShadow)"/>
        <circle cx="${R}" cy="${L}" r="43" fill="none" stroke="#fff8ef" stroke-width="2"/>
        ${m(R,L+13,S+1,39,"#807568",700,"middle",b)}
        <circle cx="${R+34}" cy="${L-34}" r="15" fill="#e8e1d6" stroke="#fbf7ed" stroke-width="3"/>
        <circle cx="${R+34}" cy="${L-34}" r="12.3" fill="none" stroke="#b1a697" stroke-width="1.2"/>
        ${E(R+34,L-35,.76)}
      </g>`;const[ie,j,ee]=k[S],se=m(ie,j,Kp[S],O?28:26,O?g:Y?"#714414":"#624a38",O||Y?700:400,ee);M.push(`<g data-city="${S}" data-status="${O?"visited":Y?"available":"locked"}"><title>${Kp[S]} · ${O?"已收藏":Y?"可前往":"未解锁"}</title>${q}${se}</g>`)}const P=1124;return C.push(Yp("booklegend",24)),`<svg class="bookplate" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1254 1254" width="${n}" height="${n}" role="img" aria-label="诗路集章册，已收藏 ${d} 枚印章">
  <defs>
    <linearGradient id="bookGold" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="#f2d891"/><stop offset=".33" stop-color="#b78a3a"/><stop offset=".62" stop-color="#e8c574"/><stop offset="1" stop-color="#9c6c2f"/></linearGradient>
    <radialGradient id="bookGoldFace" cx=".37" cy=".25" r=".85"><stop stop-color="#fff4d7"/><stop offset="1" stop-color="#edd19a"/></radialGradient>
    <linearGradient id="bookGrayFace" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#eee7dc"/><stop offset="1" stop-color="#dcd2c4"/></linearGradient>
    <radialGradient id="bookGlow"><stop offset=".65" stop-color="#ffe9a4" stop-opacity=".9"/><stop offset="1" stop-color="#f0ba43" stop-opacity="0"/></radialGradient>
    <filter id="bookNodeShadow" x="-25%" y="-25%" width="150%" height="155%">
     <feGaussianBlur in="SourceAlpha" stdDeviation="2.8" result="blur"/><feOffset in="blur" dy="4" result="offset"/>
     <feFlood flood-color="#6b5036" flood-opacity=".26" result="color"/><feComposite in="color" in2="offset" operator="in" result="shadow"/>
     <feMerge><feMergeNode in="shadow"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    ${C.join("")}
  </defs>
  ${m(627,98,"诗 路 集 章 册",54,"#4d261b",700)}
  ${m(627,138,"POETISCHE REISE",22,"#6e3b27",700,"middle",v,8)}
  <g fill="none" stroke="#aa7e48" stroke-width="1.8" stroke-linecap="round">
    <path d="M309 160H572Q600 160 613 168L627 162L641 168Q654 160 682 160H945"/>
    <path d="M590 161q22-12 37 7q15-19 37-7M619 162l8-6 8 6-8 6Z"/>
  </g>
  <ellipse cx="627" cy="595" rx="326" ry="303" fill="none" stroke="#e4c58b" stroke-width="5"/>
  <ellipse cx="627" cy="595" rx="326" ry="303" fill="none" stroke="#ad7b3d" stroke-width="2.7"/>
  <ellipse cx="627" cy="595" rx="256" ry="247" fill="none" stroke="#c5b299" stroke-width="1.35" stroke-dasharray="5 6"/>
  <ellipse cx="627" cy="595" rx="235" ry="225" fill="none" stroke="#d9c8ae" stroke-width="1.1"/>
  <g transform="translate(0 30)">
    ${F}
    ${m(627,631,d+" / 12",70,g,700,"middle",b)}
  </g>
  ${M.join("")}
  <g transform="translate(0 0)">
    <path d="M223 1085H1031Q1050 1085 1056 1104L1075 1124L1056 1144Q1050 1163 1031 1163H223Q204 1163 198 1144L179 1124L198 1104Q204 1085 223 1085Z" fill="#f8edde" fill-opacity=".94" stroke="#bd955a" stroke-width="2.3" filter="url(#bookNodeShadow)"/>
    <path d="M225 1090H1029Q1046 1090 1051 1106L1067 1124L1051 1142Q1046 1158 1029 1158H225Q208 1158 203 1142L187 1124L203 1106Q208 1090 225 1090Z" fill="none" stroke="#ddbd85" stroke-width="1.4"/>
    <path d="M482 1105V1143M762 1105V1143" stroke="#d1b592" stroke-width="1.6"/>
    ${Jp(305,P,24,"1","booklegend")}
    ${m(345,1133,"已收藏",26,g,700,"start")}
    <circle cx="575" cy="${P}" r="26" fill="url(#bookGoldFace)" stroke="#c39036" stroke-width="3"/><circle cx="575" cy="${P}" r="22" fill="none" stroke="#fff5d5" stroke-width="2"/>
    <path d="M575 1113L586 1124L575 1135L564 1124Z" fill="#a47722"/>
    ${m(616,1133,"可前往",26,"#714414",700,"start")}
    <circle cx="858" cy="${P}" r="24" fill="url(#bookGrayFace)" stroke="#ab9c8c" stroke-width="2.5"/><circle cx="858" cy="${P}" r="20.5" fill="none" stroke="#fff8ef" stroke-width="1.5"/>
    ${E(858,P-1,1.07)}
    ${m(898,1133,"未解锁",26,"#6e5542",400,"start")}
  </g>
  </svg>`}var Kx="#c2392b",Zp='"Journey Display", "Journey Literary", "Noto Serif CJK SC", "Songti SC", "STSong", "SimSun", serif',Qr=Math.PI*2;function Yx(e){let t=Math.imul(e+11,2654435761)>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function Qp(e,t,n,r,i,a,s,o){const u=[...t];e.font=`${s>0?700:600} ${Math.round(a)}px ${Zp}`;const c=u.map(h=>e.measureText(h).width);let l=-(c.reduce((h,d)=>h+d,0)+o*a*(u.length-1))/2/i;for(let h=0;h<u.length;h++){const d=c[h]/2/i;l+=d,e.save(),s>0?(e.translate(n+Math.sin(l)*i,r-Math.cos(l)*i),e.rotate(l)):(e.translate(n+Math.sin(l)*i,r+Math.cos(l)*i),e.rotate(-l)),e.fillText(u[h],0,0),e.restore(),l+=d+o*a/i}}function Jx(e,t,n){const r=e.width,i=e.getContext("2d"),a=r/2,s=r/2,o=r*.468,u=Yx(n);i.clearRect(0,0,r,r);const c=u()*Qr,l=u()*Qr;i.fillStyle=Kx,i.beginPath();for(let p=0;p<=220;p++){const v=p/220*Qr,b=o*(.988+.01*Math.sin(3*v+c)+.006*Math.sin(8*v+l)+.005*(u()-.5)),m=a+Math.cos(v)*b,x=s+Math.sin(v)*b;p?i.lineTo(m,x):i.moveTo(m,x)}i.closePath(),i.fill(),i.globalCompositeOperation="destination-out",i.strokeStyle="#000",i.fillStyle="#000",i.lineWidth=o*.028,i.beginPath(),i.arc(a,s,o*.725,0,Qr),i.stroke(),i.textAlign="center",i.textBaseline="middle";const h=[...String(t.name||"")][0]||t.stamp||"";i.font=`700 ${Math.round(o*.8)}px ${Zp}`,i.fillText(h,a,s+o*.035),Qp(i,t.name,a,s,o*.862,o*.15,1,.22),Qp(i,t.nameDe,a,s,o*.862,o*.128,-1,.012);for(const p of[-1,1])i.save(),i.translate(a+p*o*.862,s),i.rotate(Math.PI/4),i.fillRect(-o*.034,-o*.034,o*.068,o*.068),i.restore();i.globalCompositeOperation="source-atop";for(let p=0;p<22;p++){const v=u()*Qr,b=Math.sqrt(u())*o,m=o*(.08+u()*.2),x=a+Math.cos(v)*b,g=s+Math.sin(v)*b,f=i.createRadialGradient(x,g,0,x,g,m);f.addColorStop(0,`rgba(255,255,255,${(.1+u()*.16).toFixed(3)})`),f.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=f,i.beginPath(),i.arc(x,g,m,0,Qr),i.fill()}i.globalCompositeOperation="destination-out",i.fillStyle="#000";const d=Math.round(520*(r/264));for(let p=0;p<d;p++){const v=u()*Qr,b=(.5+.5*Math.pow(u(),.4))*o,m=r*(9e-4+u()*.003)*(u()<.1?2.6:1);i.globalAlpha=.3+u()*.6,i.beginPath(),i.arc(a+Math.cos(v)*b,s+Math.sin(v)*b,m,0,Qr),i.fill()}i.globalAlpha=1,i.globalCompositeOperation="source-over"}function Zx(e,t,n){return`<div class="sp-card" role="status" aria-live="polite">
    <div class="sp-text">
      <div class="sp-kicker">诗路 · 第<b>${t}</b>城</div>
      <div class="sp-name">${e.name}</div>
      <div class="sp-de">${e.nameDe}</div>
      <div class="sp-poet">${e.role}<i>${e.poetDe}</i></div>
    </div>
    <div class="sp-seal"><canvas width="${n}" height="${n}"></canvas><span class="sp-ring"></span></div>
  </div>`}function Qx(e){const t=document.getElementById("hudStamps");if(!t||!e.isConnected)return;const n=e.getBoundingClientRect(),r=t.getBoundingClientRect(),i=n.left+n.width/2,a=n.top+n.height/2,s=r.left+r.width/2,o=r.top+r.height/2,u=document.createElement("span");u.className="sp-dot",document.body.appendChild(u);const c=(i+s)/2,l=Math.min(a,o)-70;u.animate([{transform:`translate(${i}px,${a}px) scale(.5)`,opacity:0},{transform:`translate(${c}px,${l}px) scale(1.3)`,opacity:1,offset:.5},{transform:`translate(${s}px,${o}px) scale(.6)`,opacity:.95}],{duration:640,easing:"cubic-bezier(.45,.05,.55,.95)",fill:"forwards"}).onfinish=()=>{u.remove(),t.style.display="inline-block",t.animate([{transform:"scale(1)",color:"#a98a4a"},{transform:"scale(1.45)",color:"#a98a4a",offset:.35},{transform:"scale(1)"}],{duration:460,easing:"ease-out"}).onfinish=()=>{t.style.display=""}}}var fh=null;function $x(e,t,n,{reduceMotion:r=!1}={}){const i=document.getElementById("stampPop");if(!i)return;fh&&fh();const a=Math.max(264,Math.min(480,Math.round(132*(window.devicePixelRatio||1))));i.innerHTML=Zx(t,n,a);const s=i.querySelector(".sp-card"),o=i.querySelector(".sp-seal"),u=i.querySelector(".sp-ring");Jx(i.querySelector("canvas"),t,e);const c=[],l=(p,v)=>c.push(setTimeout(v,p)),h=()=>{c.forEach(clearTimeout),i.querySelector(".sp-card")&&(i.innerHTML="")};fh=h;const d=-(5+e*37%9);if(r){o.style.opacity="1",o.style.transform=`rotate(${d}deg)`,s.animate([{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.85},{opacity:0}],{duration:2200,fill:"forwards"}),l(2200,h);return}s.animate([{opacity:0,transform:"translateY(18px) rotate(-1.6deg)"},{opacity:1,transform:"translateY(0) rotate(0deg)"}],{duration:380,easing:"cubic-bezier(.2,.8,.2,1)",fill:"forwards"}),l(300,()=>{o.animate([{opacity:0,transform:`scale(1.9) rotate(${d-16}deg)`},{opacity:1,transform:`scale(1.12) rotate(${d-4}deg)`,offset:.62},{opacity:1,transform:`scale(1) rotate(${d}deg)`}],{duration:400,easing:"cubic-bezier(.55,.1,.85,.55)",fill:"forwards"})}),l(700,()=>{s.animate([{transform:"translate(0,0) rotate(0deg)"},{transform:"translate(1px,4px) rotate(.5deg)",offset:.22},{transform:"translate(-1px,-2px) rotate(-.25deg)",offset:.55},{transform:"translate(0,0) rotate(0deg)"}],{duration:300,easing:"ease-out"}),o.animate([{transform:`scale(1) rotate(${d}deg)`},{transform:`scale(.955) rotate(${d}deg)`,offset:.35},{transform:`scale(1.02) rotate(${d}deg)`,offset:.7},{transform:`scale(1) rotate(${d}deg)`}],{duration:240,easing:"ease-out",fill:"forwards"}),u.animate([{opacity:.85,transform:"scale(.72)"},{opacity:0,transform:"scale(1.75)"}],{duration:760,easing:"cubic-bezier(.15,.7,.3,1)"})}),l(1450,()=>Qx(o)),l(2200,()=>{s.animate([{opacity:1,transform:"translateY(0)"},{opacity:0,transform:"translateY(-12px)"}],{duration:420,easing:"ease-in",fill:"forwards"})}),l(2620,h)}var eE=new A(0,0,1),tE=15320442,su=e=>e*e*(3-2*e),ys=e=>Math.max(0,Math.min(1,e));function nE(){const e=document.createElement("canvas");e.width=e.height=96;const t=e.getContext("2d");t.fillStyle="#fff5d7",t.beginPath(),t.ellipse(48,34,20,24,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(48,72,14,12,0,0,Math.PI*2),t.fill();const n=new fi(e);return n.colorSpace=mt,n}function rE(e,{R:t,heightAt:n,canPrint:r,reduceMotion:i}){const a=new ve;a.visible=!1,e.add(a);const s=[];function o(q,ie,j){const ee=new me(new la(q-ie/2,q+ie/2,64),new kt({color:tE,transparent:!0,opacity:j,depthWrite:!1,side:St,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return ee.renderOrder=4,a.add(ee),s.push(ee),ee}const u=o(.3,.025,.95),c=o(.43,.018,.72),l=[o(.46,.019,0),o(.46,.019,0)],h=new me(new mi(.08,4),new kt({color:16769957,transparent:!0,opacity:.9,side:St,depthWrite:!1,toneMapped:!1}));h.position.z=.015,h.renderOrder=4,a.add(h);const d=new $a(new Vr(1,1),new kt({map:nE(),color:14793063,opacity:.83,transparent:!0,depthWrite:!1,side:St,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),200);d.count=0,d.renderOrder=3,d.frustumCulled=!1,e.add(d);let p=[],v=[],b="idle",m=0,x=-1;const g=new A,f=new A,E=new A,y=new A,_=new A,F=new A,C=new Me;function M(q){a.position.copy(q).multiplyScalar(t+n(q)+.115),a.quaternion.setFromUnitVectors(eE,q),a.visible=!0}function k(q){if(p=[],v=q,x=-1,q.length<2)return;const ie=[0];for(let ee=1;ee<q.length;ee++)ie.push(ie[ee-1]+q[ee-1].angleTo(q[ee])*t);const j=ie.at(-1);for(let ee=.38,se=0;ee<j-.28;ee+=.44,se++){let le=1;for(;le<ie.length-1&&ie[le]<ee;)le++;const Ee=(ee-ie[le-1])/Math.max(1e-7,ie[le]-ie[le-1]),oe=q[le-1].clone().lerp(q[le],ys(Ee)).normalize();if(!r(oe)||(f.copy(oe),E.copy(q[le]).sub(q[le-1]).addScaledVector(f,-q[le].clone().sub(q[le-1]).dot(f)).normalize(),E.lengthSq()<1e-8))continue;y.crossVectors(E,f).normalize();const N=se%2?1:-1,D=oe.clone().addScaledVector(y,N*.085/t).normalize();r(D)&&(_.copy(E).addScaledVector(y,N*.13).normalize(),F.crossVectors(_,f).normalize(),g.copy(D).multiplyScalar(t+n(D)+.075),C.makeBasis(F.clone().multiplyScalar(.34),_.clone().multiplyScalar(.34),f),C.setPosition(g),p.push({matrix:C.clone(),segment:le-1}))}}function P(q){if(x===q)return;x=q;let ie=0;for(const j of p)if(!(j.segment<q)&&(d.setMatrixAt(ie++,j.matrix),ie>=d.instanceMatrix.count))break;d.count=ie,d.instanceMatrix.needsUpdate=!0}function S(){p=[],v=[],d.count=0}function B(q,ie=[]){M(q),b="travel",m=0,a.scale.setScalar(1),u.material.opacity=.95,c.material.opacity=.78,h.material.opacity=.9,k(ie),P(0)}function R(){S(),a.visible&&(b="arrive",m=0)}function L(q){B(q,[]),b="locate"}function O(){a.visible=!1,S(),b="idle",m=0}function Y(q,ie=0,j=1){if(b==="idle")return;m+=q;const ee=Math.min(1.65,Math.max(1,j)),se=b==="arrive"?1-.33*su(ys(m/.55)):1;a.scale.setScalar(ee*se);const le=b==="arrive"?1-su(ys(m/.65)):b==="locate"?1-su(ys((m-.75)/.65)):1;u.material.opacity=.9*le,c.material.opacity=.63*le,h.material.opacity=.86*le,l.forEach((Ee,oe)=>{const N=(m-oe*.17)/.72,D=!i&&b!=="arrive"&&N>=0&&N<=1;Ee.visible=D,Ee.scale.setScalar(1+1.05*ys(N)),Ee.material.opacity=D?.52*(1-su(N))*le:0}),b==="travel"&&P(ie),le<=.001&&O()}return{start:B,arrive:R,locate:L,clear:O,update:Y,marker:a,guide:d}}var $p=5e3,ef=2500,Fa=260,mh=.3,iE=.075,tf=.215;function aE(){const t=document.createElement("canvas");t.width=t.height=128;const n=t.getContext("2d");n.clearRect(0,0,128,128),n.fillStyle="#8d8778";try{n.filter="blur(1.0px)"}catch{}n.beginPath(),n.ellipse(128*.5,128*.36,128*.215,128*.255,0,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(128*.5,128*.75,128*.155,128*.125,0,0,Math.PI*2),n.fill();try{n.filter="none"}catch{}const r=new fi(t);return r.colorSpace=mt,r.anisotropy=4,r}function sE(e,{R:t,heightAt:n,buildPath:r,sites:i,canPrint:a=()=>!0}){const s=new kt({map:aE(),transparent:!0,opacity:.92,depthWrite:!1,side:St,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),o=new $a(new Vr(1,1),s,Fa),u=new Fo(new Float32Array(Fa),1);u.setUsage(ug),o.geometry.setAttribute("footAlpha",u),s.onBeforeCompile=S=>{S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute float footAlpha;
varying float vFootAlpha;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFootAlpha = footAlpha;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying float vFootAlpha;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.a *= vFootAlpha;`)},s.customProgramCacheKey=()=>"footprints-independent-fade-v1",o.frustumCulled=!1,o.renderOrder=2,o.count=0,e.add(o);const c=new A,l=new A,h=new A,d=new A,p=new A,v=new A,b=new Me;let m=[],x=[],g=0;function f(){m=[],x=[],g=0,o.count=0}function E(S){const B=S.map(q=>q.clone().normalize()),R=[];if(B.length<2)return R;const L=[0];for(let q=1;q<B.length;q++)L.push(L[q-1]+B[q].angleTo(B[q-1])*t);const O=L[L.length-1];if(!(O>1e-4))return R;let Y=0;for(let q=mh*.5;q<O-mh*.25;q+=mh,Y++){let ie=1;for(;ie<L.length-1&&L[ie]<q;)ie++;const j=Math.max(1e-6,L[ie]-L[ie-1]),ee=Math.min(1,Math.max(0,(q-L[ie-1])/j)),se=B[ie-1].clone().lerp(B[ie],ee).normalize();if(!a(se))continue;const le=B[ie].clone().sub(B[ie-1]).normalize();le.lengthSq()<1e-8||R.push({p:se,t:le,side:Y%2?1:-1,segment:ie-1})}return R}function y(S){x=E(S),g=0}function _(S){let B=!1;for(;g<x.length&&x[g].segment<S;)m.push({...x[g++],born:performance.now()}),B=!0;B&&(m.length>Fa&&(m=m.slice(-Fa)),M(m))}function F(){_(1/0),x=[],g=0}function C(S){f();for(let B=1;B<S.length;B++)m.push(...E(r(i[S[B-1]].stand,i[S[B]].stand,.12,26)));m=m.slice(-Fa).map(B=>({...B,born:performance.now()})),M(m)}function M(S){const B=Math.min(S.length,Fa),R=S.length-B;for(let L=0;L<B;L++){const{p:O,t:Y,side:q,born:ie}=S[R+L];u.setX(L,k(ie,performance.now())),h.copy(O).normalize(),l.copy(Y).addScaledVector(h,-Y.dot(h)),l.lengthSq()<1e-8&&l.set(0,0,1),l.normalize(),d.crossVectors(l,h).normalize();const j=q*.15;p.copy(l).multiplyScalar(Math.cos(j)).addScaledVector(d,Math.sin(j)).normalize(),v.crossVectors(p,h).normalize();const ee=O.clone().addScaledVector(d,q*iE/t).normalize();c.copy(ee).multiplyScalar(t+n(ee)+.048),b.makeBasis(v.multiplyScalar(tf),p.multiplyScalar(tf),h),b.setPosition(c),o.setMatrixAt(L,b)}o.count=B,o.instanceMatrix.needsUpdate=!0,u.needsUpdate=!0}function k(S,B){const R=Math.max(0,Math.min(1,(B-S-$p)/ef));return 1-R*R*(3-2*R)}function P(S=performance.now()){if(!m.length)return;const B=m.filter(L=>S-L.born<$p+ef);B.length!==m.length&&(m=B,M(m));let R=!1;for(let L=0;L<m.length;L++){const O=k(m[L].born,S);Math.abs(u.getX(L)-O)>.001&&(u.setX(L,O),R=!0)}R&&(u.needsUpdate=!0)}return{mesh:o,update:C,clear:f,begin:y,advance:_,end:F,tick:P}}function gh(e,t,n=.12,r=36){const i=e.clone().normalize(),a=t.clone().normalize(),s=i.angleTo(a);if(s<.001)return[i.clone(),a.clone()];const o=new A().crossVectors(i,a).normalize(),u=new A().crossVectors(o,i).normalize(),c=a.clone().addScaledVector(i,-a.dot(i)).normalize(),l=c.clone().addScaledVector(u,n).normalize(),h=[];for(let d=0;d<=r;d++){const p=d/r,v=Kr(i,c,s*p),b=Kr(i,l,s*p),m=Math.sin(p*Math.PI)*.6;h.push(v.clone().lerp(b,m).normalize())}return h[h.length-1].copy(a),h}function nf(e,t,n,r=12){const i=o=>{for(let u=1;u<r;u++){const c=(e+o*u+r)%r;if(!n.has(c))break;if(!t.has(c))return{index:c,distance:u}}return null};let a=i(-1),s=i(1);if(n.has(e)&&!t.has(e)){const o={index:e,distance:0};s?a||(a=o):s=o}return[a?.index??null,s?.index??null]}var ou=new Map,vh,uu=null,Qe=e=>document.querySelector(e),$r=matchMedia("(prefers-reduced-motion: reduce)").matches,lu=location.search.includes("fast"),Fs=(e,t,n)=>Math.min(n,Math.max(t,e)),oE={bg:660774,ink:3354151,gold:11110986,goldSoft:12756584,paper:15525336,line:4866102,textSoft:5722181},dr=12,uE=e=>[(e+dr-1)%dr,(e+1)%dr],bh=Qe("#scene"),kn=Qe("#stage"),ei=()=>kn.clientWidth||window.innerWidth,Ei=()=>kn.clientHeight||window.innerHeight,Mt;try{Mt=new dv({canvas:bh,antialias:!0,powerPreference:"high-performance"})}catch{showRoute();return}var As=[1.5,1.25,1,.8].filter(e=>e<=Math.min(window.devicePixelRatio||1,1.5)+1e-6),Aa=lu?1:As[0],cu=ei(),hu=Ei();Mt.setDrawingBufferSize(cu,hu,Aa),Mt.outputColorSpace=mt,Mt.toneMapping=Zm,Mt.toneMappingExposure=1,Mt.shadowMap.enabled=!0,Mt.shadowMap.type=wm,Mt.shadowMap.autoUpdate=!1;var vn=new ic;vn.background=new xe(oE.bg);var gt=new sn(36,ei()/Ei(),.06,2e3),lE=new $l(Mt);vn.environment=lE.fromScene(new Xb,.04).texture,"environmentIntensity"in vn&&(vn.environmentIntensity=.55);var cE=new eb(11388159,9273785,.74);vn.add(cE);var Mr=new A(-.55,.62,.55).normalize(),Dt=new Rc(16764052,2.85);Dt.castShadow=!0,Dt.shadow.mapSize.set(2048,2048),Dt.shadow.camera.near=1,Dt.shadow.camera.far=90,Dt.shadow.camera.left=-7,Dt.shadow.camera.right=7,Dt.shadow.camera.top=7,Dt.shadow.camera.bottom=-7,Dt.shadow.bias=-4e-4,Dt.shadow.normalBias=.035,Dt.shadow.radius=3,vn.add(Dt),vn.add(Dt.target);var rf=new Rc(16224401,.55);rf.position.set(30,-6,-20),vn.add(rf);var ct=new ve;vn.add(ct);var xt={level:0,samples:[],skip:120,strikes:0,locked:lu,lastMedian:0};function af(){const e=xt.level<As.length;e&&!Dt.castShadow&&(Mt.shadowMap.needsUpdate=!0),Dt.castShadow=e,e&&Aa!==As[xt.level]&&(Aa=As[xt.level],Mt.setDrawingBufferSize(cu,hu,Aa))}function hE(e){if(xt.locked||document.hidden||e>.5)return;if(xt.skip>0){xt.skip--;return}if(xt.samples.push(e),xt.samples.length<60)return;const t=xt.samples.sort((n,r)=>n-r)[30];if(xt.samples.length=0,t<=.026){xt.strikes=0,xt.level>0&&(xt.locked=!0);return}if(!(++xt.strikes<2)){if(xt.strikes=0,xt.lastMedian&&t>xt.lastMedian*.9){xt.level--,xt.locked=!0,af();return}if(xt.level>=As.length){xt.locked=!0;return}xt.lastMedian=t,xt.level++,xt.skip=60,af()}}function du(){Mt.render(vn,gt)}var Cr,Ms,wr,Sr,Cs,pu,Tr,Rt,Zn,sf=!1,of=new A(1e9,0,0),uf=new lt(0,0,0,0),xh=new A().crossVectors(new A(0,1,0),Mr).normalize(),lf=new A().crossVectors(Mr,xh).normalize(),Eh=new A,tn=null,_i=0,pe={visited:new Set,order:[],unlocked:new Set([0]),current:0,walking:!1,cardOpen:!1,focus:0,focusCity:0,time:0,shadowDirty:!0,paper:null},_h=Math.PI/4,ws=.12;function cf(){const e=Math.atan(Math.tan(Xt.degToRad(gt.fov/2))*Math.min(1,gt.aspect));return Math.max(43,(ke+2)/Math.sin(e)*1.1)}var dE=Xt.degToRad(-40),Dr=cf(),ae={mode:"overview",planetQ:new lt,targetQ:new lt,look:new A,lookTarget:new A,dist:Dr,distTarget:Dr,elev:ws,elevTarget:ws,yaw:0,yawTarget:0,focusElev:_h,offset:0,offsetTarget:0,autoRotate:!1,idle:0,vel:new he},jt={entry:null,follow:!1};function yh(e,t){const n=xa(e,t),r=new Me().makeBasis(n.r,n.n,n.f);return new lt().setFromRotationMatrix(r).invert()}function fu(e,t){const n=Math.acos(Fs((ke+zt(e.stand))/(t*Math.SQRT2),-1,1))-_h,r=Math.PI/2-ws-n;return new lt().setFromAxisAngle(new A(0,1,0),dE).multiply(new lt().setFromAxisAngle(new A(1,0,0),r)).multiply(new lt().setFromAxisAngle(new A(0,1,0),_h)).multiply(yh(e.stand,e.frame.f))}function hf(e,t,n,r,i){let a=-.2,s=1.4;const o=Math.sin(i);for(let u=0;u<16;u++){const c=(a+s)/2,l=e.x-t.x,h=e.y+r*Math.sin(c)-t.y,d=e.z+r*Math.cos(c)-t.z;(l*n.x+h*n.y+d*n.z)/Math.hypot(l,h,d)<o?a=c:s=c}return(a+s)/2}var Ss=!1,Ts=0,Ma=0,Ds=new he,Un=new Map;function df(e,t){if(ae.mode==="overview"){const n=new lt().setFromAxisAngle(new A(0,1,0),e*.0055),r=new lt().setFromAxisAngle(new A(1,0,0),t*.0055);ae.targetQ.premultiply(n).premultiply(r),ae.planetQ.premultiply(n).premultiply(r)}else ae.yawTarget-=e*.006,ae.focusElev=Math.min(1.25,Math.max(.22,ae.focusElev+t*.004))}function pf(e){const t=1-Math.exp(-e*($r?12:3.2));if(ae.idle+=e,ae.mode==="overview"){ae.autoRotate&&ae.idle>3&&!Ss&&ae.targetQ.premultiply(new lt().setFromAxisAngle(new A(0,1,0),e*.05)),!Ss&&ae.vel.lengthSq()>1e-6&&(df(ae.vel.x*e*60,ae.vel.y*e*60),ae.vel.multiplyScalar(Math.pow(.04,e)));const n=1-Xt.smoothstep(ae.distTarget,16,38);ae.lookTarget.set(0,ke*.68*n,0),ae.elevTarget=Xt.lerp(ws,.025,n)}else{let n,r;if(jt.follow?(n=Rt.state.dir.clone(),r=Rt.state.heading.clone()):(n=jt.entry.site.n.clone(),r=jt.entry.site.frame.f.clone()),r.applyAxisAngle(n,ae.yaw),ae.targetQ.copy(yh(n,r)),jt.follow)ae.lookTarget.set(0,ke+zt(Rt.state.dir)+.46,0);else{const o=jt.entry.site,u=o.n.clone().multiplyScalar(ke+qo+(o.kind==="building"?.95:.55)).lerp(o.stand.clone().multiplyScalar(ke+qo+.5),.3);ae.lookTarget.copy(u.applyQuaternion(ae.targetQ))}const i=jt.follow?Rt.state.dir:jt.entry.site.n,a=i.clone().applyQuaternion(ae.targetQ),s=a.clone().multiplyScalar(ke+zt(i));ae.elevTarget=hf(ae.lookTarget,s,a,ae.distTarget,ae.focusElev)}ae.yaw+=(ae.yawTarget-ae.yaw)*t,ae.planetQ.slerp(ae.targetQ,ae.mode==="overview"?Math.min(1,t*2.5):t),ct.quaternion.copy(ae.planetQ),ae.look.lerp(ae.lookTarget,t),ae.dist+=(ae.distTarget-ae.dist)*t,ae.elev+=(ae.elevTarget-ae.elev)*t,ae.offset+=(ae.offsetTarget-ae.offset)*t,mu()}function mu(){const e=new A(0,Math.sin(ae.elev),Math.cos(ae.elev));gt.position.copy(ae.look).addScaledVector(e,ae.dist),gt.up.set(0,1,0),gt.lookAt(ae.look);const t=ei(),n=Ei();gt.setViewOffset(t,n,t<=700?0:ae.offset*t,0,t,n);const r=ae.mode==="overview"?12.5:5,i=Dt.shadow.camera;i.right!==r&&(i.left=-r,i.right=r,i.top=r,i.bottom=-r,i.near=1,i.far=80,i.updateProjectionMatrix());const a=r*2/Dt.shadow.mapSize.x,s=Math.round(ae.look.dot(xh)/a)*a,o=Math.round(ae.look.dot(lf)/a)*a;Eh.copy(xh).multiplyScalar(s).addScaledVector(lf,o).addScaledVector(Mr,ae.look.dot(Mr)),Dt.target.position.copy(Eh),Dt.position.copy(Eh).addScaledVector(Mr,36)}function gu(e=-1){const t=e>=0?e:Cf(Rt?Rt.state.dir:Se[0].stand).i;ae.distTarget=Math.max(ae.distTarget,Dr),ae.targetQ.copy(fu(Se[t],ae.distTarget)),ae.mode="overview",jt.entry=null,jt.follow=!1,ae.offsetTarget=0,Tr&&Tr.entries.forEach(n=>n.active=0)}function pE(e,t=!1){ae.mode="focus",jt.entry=e,jt.follow=!1;const[n,r]=e.site.view||[0,34];ae.yawTarget=Xt.degToRad(n),ae.focusElev=Xt.degToRad(r);const i=t?e.site.kind==="building"?8.5:5.2:e.site.kind==="building"?13:9.5,a=Xt.degToRad(n),[s,,o]=e.site.bounds,u=2*(s*Math.abs(Math.cos(a))+o*Math.abs(Math.sin(a)))*e.site.scale,c=2*Math.atan(Math.tan(Xt.degToRad(gt.fov/2))*gt.aspect);ae.distTarget=Math.max(i,u/(2*Math.tan(c/2))*1.3),Tr&&Tr.entries.forEach(l=>l.active=0)}function fE(){const e=Rt.state.dir.clone(),t=Rt.state.heading.clone(),n=yh(e,t),r=new A(0,ke+zt(e)+.46,0),i=Xt.degToRad(38),a=.98*1.02*Math.cos(i)/(2*Math.tan(Xt.degToRad(gt.fov/2))*.135),s=new A(0,ke+zt(e),0),o=hf(r,s,new A(0,1,0),a,i);tn={start:performance.now()+800,endQ:n,endLook:r,endDist:a,endElev:o},kn.classList.add("opening"),Qe("#dock").inert=!0,Qe("#labels").inert=!0,$r&&ff()}function ff(){if(!tn)return;const{endQ:e,endLook:t,endDist:n,endElev:r}=tn;ae.mode="focus",jt.entry={site:Se[0]},jt.follow=!0,ae.focusElev=Xt.degToRad(38),ae.yaw=ae.yawTarget=0,ae.offset=ae.offsetTarget=0,ae.planetQ.copy(e),ae.targetQ.copy(e),ct.quaternion.copy(e),ae.look.copy(t),ae.lookTarget.copy(t),ae.dist=ae.distTarget=n,ae.elev=ae.elevTarget=r,ae.vel.set(0,0),tn=null,pe.focusCity=0,pe.shadowDirty=!0,kn.classList.remove("opening"),Qe("#dock").inert=!1,Qe("#labels").inert=!1,Zn&&Zn.locate(Rt.state.dir),mu()}function mE(e){const t=tn,n=(e-t.start)/1e3,r=Fs((n-1)/2.5,0,1),i=r*r*r*(r*(r*6-15)+10),a=fu(Se[0],Dr);ae.planetQ.copy(a).slerp(t.endQ,i),ct.quaternion.copy(ae.planetQ),ae.look.copy(t.endLook).multiplyScalar(i),ae.dist=Xt.lerp(Dr,t.endDist,i),ae.elev=Xt.lerp(ws,t.endElev,i),pe.shadowDirty=!0,mu(),n>=4&&ff()}var Rs=[],vu=15320440,gE=10920098;function mf(e){const t=document.createElement("canvas");t.width=t.height=96;const n=t.getContext("2d");n.lineCap="round",n.lineJoin="round",n.strokeStyle=e==="lock"?"#c6c2c4":"#f8e1a0",n.fillStyle=n.strokeStyle,n.lineWidth=6,e==="lock"?(n.beginPath(),n.moveTo(35,41),n.lineTo(61,41),n.quadraticCurveTo(69,41,69,49),n.lineTo(69,69),n.quadraticCurveTo(69,77,61,77),n.lineTo(35,77),n.quadraticCurveTo(27,77,27,69),n.lineTo(27,49),n.quadraticCurveTo(27,41,35,41),n.fill(),n.beginPath(),n.arc(48,39,13,Math.PI,0),n.lineTo(61,44),n.stroke(),n.strokeStyle="#69666e",n.lineWidth=5,n.beginPath(),n.moveTo(48,55),n.lineTo(48,63),n.stroke()):(n.beginPath(),n.moveTo(48,9),n.lineTo(83,48),n.lineTo(48,87),n.lineTo(13,48),n.closePath(),n.fill(),n.strokeStyle="#9f7b38",n.lineWidth=3,n.stroke());const r=new fi(t);return r.colorSpace=mt,r}function vE(){const e=new ve;e.name="city-marks";const t=new gn(.55,8,6),n=new kt({visible:!1}),r=new la(.32,.36,48),i=new la(.235,.257,48),a=mf("lock"),s=mf("diamond"),o=u=>new kt({color:u,transparent:!0,opacity:.9,depthWrite:!1,side:St,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2});Se.forEach((u,c)=>{const l=new ve;l.position.copy(u.stand).multiplyScalar(ke+zt(u.stand)+.095),l.quaternion.setFromUnitVectors(new A(0,1,0),u.stand);const h=new ve;l.add(h);const d=new me(r,o(vu));d.rotation.x=-Math.PI/2,d.position.y=.01;const p=new me(i,o(vu));p.rotation.x=-Math.PI/2,p.position.y=.015;const v=new me(r,o(vu));v.rotation.x=-Math.PI/2,v.position.y=.02,v.visible=!1;const b=new oc(new bo({map:a,transparent:!0,opacity:.86,depthWrite:!1,toneMapped:!1}));b.position.y=.29,b.scale.setScalar(.36);const m=new me(t,n);m.position.y=.12,m.userData.city=c,h.add(d,p,v,b),l.add(m),e.add(l),Rs.push({holder:l,visuals:h,outer:d,inner:p,pulse:v,icon:b,pick:m,status:null,unlockTime:-1/0,lockTex:a,diamondTex:s})}),ct.add(e)}function Bs(e=[]){Rs.forEach((t,n)=>{const r=pe.visited.has(n),i=!r&&pe.unlocked.has(n),a=r?"visited":i?"available":"locked";t.status!==a&&(t.status=a,t.outer.visible=!r,t.inner.visible=i,t.outer.material.color.setHex(i?vu:gE),t.outer.material.opacity=i?.94:.58,t.icon.visible=!r,t.icon.material.opacity=i?1:.73,t.icon.scale.setScalar(i?.42:.32),t.icon.position.y=.27,t.icon.material.map=i?t.diamondTex:t.lockTex,t.icon.material.needsUpdate=!0,i||(t.unlockTime=-1/0,t.pulse.visible=!1)),e.includes(n)&&(t.unlockTime=pe.time+.8,Qn[n]&&!$r&&(Qn[n].classList.remove("newly-unlocked"),Qn[n].offsetWidth,Qn[n].classList.add("newly-unlocked")))}),gf()}function bE(e){const t=Fs(ae.dist/26,1,1.65);Rs.forEach(n=>{n.visuals.scale.setScalar(t);const r=(e-n.unlockTime)/1.8;if(n.status==="available"&&r>=0&&r<1&&!$r){const i=(Math.sin(r*Math.PI*4-Math.PI/2)+1)/2;n.pulse.visible=!0,n.pulse.scale.setScalar(1.05+.4*i),n.pulse.material.opacity=.46*i,n.outer.material.opacity=.75+.25*i}else n.pulse.visible=!1,n.status==="available"&&(n.outer.material.opacity=.94)})}var Rr=null;function xE(){const e=Qe("#labels");return e.innerHTML="",Se.map((t,n)=>{const r=document.createElement("button");return r.className="city-label",r.dataset.city=n,r.innerHTML=`<span class="cl-name">
      <svg class="cl-icon cl-open" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5 13.5 8 8 13.5 2.5 8Z" fill="currentColor"/></svg>
      <svg class="cl-icon cl-done" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="#8a3935"/><path d="m4.6 8 2.3 2.3 4.6-5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <svg class="cl-icon cl-lock" viewBox="0 0 16 16" aria-hidden="true"><rect x="3.6" y="6.5" width="8.8" height="7" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M5.4 6.5V4.4a2.6 2.6 0 0 1 5.2 0v2.1M8 9.2v1.3" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>
      <span>${t.name}</span></span><span class="cl-poet">${t.role}</span>`,r.addEventListener("click",i=>{i.stopPropagation(),xu(n)}),e.appendChild(r),r})}var Qn=[],bu=new A,Fh=new A,Ah=[];function gf(){if(!Qn.length)return;const e=gt.position.clone().normalize(),t=ct.quaternion,n=ei(),r=Ei();Ah.length=0;const i=Qn.map((a,s)=>s).sort((a,s)=>{const o=h=>pe.unlocked.has(h)&&!pe.visited.has(h)?2:pe.visited.has(h)?1:0,u=o(s)-o(a);if(u)return u;const c=Fh.copy(Se[a].n).applyQuaternion(t).dot(e);return Fh.copy(Se[s].n).applyQuaternion(t).dot(e)-c});Qn.forEach(a=>{a._shown!==!1&&(a.style.display="none",a._shown=!1)});for(const a of i){const s=Qn[a],o=Se[a],u=Fh.copy(o.n).applyQuaternion(t).dot(e),c=pe.focus>.5&&pe.focusCity===a?2.65:.55;bu.copy(o.n).multiplyScalar(ke+c).applyQuaternion(t).project(gt);const l=pe.visited.has(a),h=!l&&pe.unlocked.has(a),d=l?"visited":h?"available":"locked";if(s.dataset.status!==d){s.dataset.status=d;for(const m of["visited","available","locked"])s.classList.toggle(m,m===d);s.setAttribute("aria-label",`${o.name}，${o.role}，${l?"已收藏":h?"可前往":"未解锁"}`)}if(pe.focus>.5&&pe.focusCity===a||u<.3||bu.z>1)continue;const p=(bu.x*.5+.5)*n,v=(-bu.y*.5+.5)*r;if(p<75||p>n-75||v<85||v>r-12||Ah.some(m=>Math.abs(m.x-p)<155&&Math.abs(m.y-v)<66))continue;Ah.push({x:p,y:v});const b=`translate(-50%,-100%) translate(${p.toFixed(1)}px,${(v-18).toFixed(1)}px)`;s._shown!==!0&&(s.style.display="",s._shown=!0),s._tf!==b&&(s.style.transform=b,s._tf=b)}}var B6=new A,vf=[Qe("#btnPrevCity"),Qe("#btnNextCity")],bf="";function xf(){return!!tn||pe.walking||Qe("#poemCard").classList.contains("open")||NE()||jh()}function Mh(){const e=nf(pe.current,pe.visited,pe.unlocked,dr),t=xf(),n=e.join(",")+"|"+t;n!==bf&&(bf=n,vf.forEach((r,i)=>{const a=e[i],s=i===0?"前站":"后站";r.disabled=t||a===null,r.title=a===null?s+" · 暂无可前往的城市":s+" · "+Se[a].name,r.setAttribute("aria-label",a===null?s+"，暂无可前往的城市":s+"，前往"+Se[a].name)}))}function EE(e){if(xf())return;const t=nf(pe.current,pe.visited,pe.unlocked,dr)[e];t!==null&&(wh("前往 · "+Se[t].name),xu(t,!0),Mh())}function xu(e,t=!1){if(!(tn||pe.walking)){if(!pe.unlocked.has(e)){wh(`${Se[e].name}还没解锁`);return}if(e===pe.current&&pe.focus>.5&&Rt.state.dir.angleTo(Se[e].stand)<.04){if(jt.follow){Zn.locate(Se[e].stand),Ef(e);return}Xp(Se[e],n=>_f(e,n)),pe.cardOpen=!0,ae.offsetTarget=.13;return}_E(e,t)}}function _E(e,t=!1){if(pe.walking)return;_i++,xi(),pe.cardOpen=!1,ht&&(ht.visible=!1),t?(ae.vel.set(0,0),ae.autoRotate=!1,gu(e)):ae.mode!=="overview"&&gu(),pe.focus=0,pe.focusCity=e,pe.shadowDirty=!0,pe.walking=!0;const n=Rt.state.dir.clone(),r=Se[e].stand.clone(),i=n.angleTo(r)<.04?[n.clone(),r.clone()]:gh(n,r,.08,26);Rr.begin(i),Zn.start(r,i),Rt.walkTo(i,e,()=>{Rr.end(),Zn.arrive(),Ef(e)})}function yE(e){if(pe.walking)return;_i++,xi(),pe.cardOpen=!1,ht&&(ht.visible=!1),ae.mode!=="overview"&&(jt.follow=!0,ae.offsetTarget=0),pe.focusCity=-1;const t=Rt.state.dir.clone();if(t.angleTo(e)<.035){Zn.locate(e);return}pe.walking=!0,pe.shadowDirty=!0;const n=gh(t,e,.1,30);Rr.begin(n),Zn.start(e,n),Rt.walkTo(n,-1,()=>{Rr.end(),Zn.arrive(),pe.walking=!1,Bs()})}var ht=null,Ps=0,Ch=new A;function FE(){const e=document.createElement("canvas");e.width=220,e.height=300;const t=e.getContext("2d");t.fillStyle="#e7dcc4",t.fillRect(0,0,220,300),t.strokeStyle="rgba(169,138,74,0.92)",t.lineWidth=3,t.strokeRect(12,12,196,276),t.strokeStyle="rgba(74,64,54,0.42)",t.lineWidth=1.4;for(let r=60;r<280;r+=22)t.beginPath(),t.moveTo(30,r),t.lineTo(190,r),t.stroke();const n=new fi(e);return n.colorSpace=mt,n}function AE(e){ht&&(ct.remove(ht),ht.geometry.dispose(),ht.material.dispose(),ht=null);const t=Se[e],n=new Vr(.88,1.16),r=new Sn({map:FE(),transparent:!0,roughness:.95,metalness:0,side:St});ht=new me(n,r);const i=t.frame.r.clone().normalize(),a=t.frame.n.clone().normalize(),s=new A().crossVectors(i,a).normalize(),o=new Me().makeBasis(i,a,s);ht.quaternion.setFromRotationMatrix(o),ht.rotateX(-.62),Ch.copy(t.n).multiplyScalar(ke+.02).addScaledVector(t.frame.r,1.62),ht.position.copy(Ch).addScaledVector(t.n,.7),ht.castShadow=!0,ct.add(ht),Ps=$r?1:0,ht.scale.set(1,.02,1),ht.visible=!0}function Ef(e){pe.walking=!1,pe.current=e,pe.focusCity=e,pe.focus=1,pe.shadowDirty=!0,AE(e),pE({site:Se[e]},!1),ae.offsetTarget=.13,Bs(),Eu();const t=++_i;setTimeout(()=>{t!==_i||pe.current!==e||pe.walking||(pe.cardOpen=!0,Xp(Se[e],n=>_f(e,n)))},$r?120:520)}function _f(e,t){if(Oh.includes(e)){if(![0,1,2].includes(t))return;ou.set(e,t)}const n=!pe.visited.has(e);pe.cardOpen=!1,ae.offsetTarget=0;const r=[];if(n){pe.visited.add(e),pe.order.push(e);for(const i of uE(e))pe.unlocked.has(i)||r.push(i),pe.unlocked.add(i)}Bs(r),Eu(),n&&ME(e),pe.visited.size===dr&&ou.size===7&&(clearTimeout(vh),uu=bm(pe.visited,ou),Am(uu),vh=setTimeout(()=>Wh(uu),n?2700:150))}function ME(e){$x(e,Se[e],pe.order.length,{reduceMotion:$r})}function Eu(){const e=pe.visited.size;Qe("#hudStamps").textContent=`${e} / 12`,Qe("#hudLevel").textContent=e>=dr?"诗路完成":`第 ${Se[pe.current].level} 关`,Qe("#hudCity").textContent=e>=dr?"十二城已走完":Se[pe.current].name,Qe("#btnBook").classList.toggle("full",e>=dr)}function CE(e){const t=Qe("#book");t.classList.add("open"),t.setAttribute("aria-hidden","false"),PE(),Qe("#bookInner").innerHTML=Xx(pe.order.slice(),[...pe.visited],1254,[...pe.unlocked])}function yf(){const e=Qe("#book");e.classList.contains("open")&&(e.classList.remove("open"),e.setAttribute("aria-hidden","true"),LE())}var Ff=0;function wh(e){const t=Qe("#toast");t.textContent=e,t.classList.add("on"),clearTimeout(Ff),Ff=setTimeout(()=>t.classList.remove("on"),1800)}function wE(e){return zt(e)<.012||ln(e).u<1.08?!1:!Se.some(t=>{const n=e.dot(t.n);if(n<.9)return!1;const r=Math.atan2(e.dot(t.frame.r),n)*ke,i=Math.atan2(e.dot(t.frame.f),n)*ke;return Math.abs(r)<t.bounds[0]*t.scale+.18&&Math.abs(i)<t.bounds[2]*t.scale+.18})}var _u=new cb,yu=new he;function SE(e,t){yu.set(e/ei()*2-1,-(t/Ei())*2+1),_u.setFromCamera(yu,gt);const n=_u.intersectObjects(Rs.map(s=>s.pick),!1);for(const s of n){const o=s.object.userData.city,u=Se[o].n.clone().applyQuaternion(ct.quaternion),c=new A;if(s.object.getWorldPosition(c),u.dot(gt.position.clone().sub(c).normalize())>.02)return o}let r=-1,i=34;const a=bh.getBoundingClientRect();return Qn.forEach((s,o)=>{if(s.style.display==="none")return;const u=s.getBoundingClientRect(),c=Math.hypot(u.left+u.width/2-a.left-e,u.top+u.height/2-a.top-t);c<i&&(i=c,r=o)}),r}function TE(e,t){if(tn)return;const n=SE(e,t);if(n>=0){xu(n);return}yu.set(e/ei()*2-1,-(t/Ei())*2+1),_u.setFromCamera(yu,gt);const r=_u.intersectObject(Cr.mesh,!1)[0];if(!r)return;const i=ct.worldToLocal(r.point.clone()).normalize();if(!wE(i)){wh("这处走不过去，换一块空地");return}const a=Cf(i);if(a.ang<.075&&pe.unlocked.has(a.i)){xu(a.i);return}yE(i)}function Fu(e){tn||(ae.idle=0,ae.vel.set(0,0),ae.autoRotate=!1,ae.mode==="overview"?ae.distTarget=Fs(ae.distTarget*e,14,Math.max(64,Dr*1.35)):(ae.distTarget=Fs(ae.distTarget*e,3.2,22),ae.distTarget>=22&&e>1&&!jt.follow&&Af()))}function Af(){tn||(_i++,xi(),pe.cardOpen=!1,pe.focus=0,ht&&(ht.visible=!1),gu())}function Mf(){tn||(_i++,xi(),pe.cardOpen=!1,pe.focus=0,ht&&(ht.visible=!1),ae.distTarget=Dr,gu(0))}function DE(){const e=bh;e.addEventListener("pointerdown",n=>{if(!(tn||Un.size>=2||n.pointerType==="mouse"&&n.button!==0)){Un.set(n.pointerId,new he(n.clientX,n.clientY));try{e.setPointerCapture(n.pointerId)}catch{}if(ae.idle=0,ae.vel.set(0,0),Ss=!0,e.classList.add("dragging"),Un.size===2){const[r,i]=[...Un.values()];Ma=r.distanceTo(i),Ts=1/0}else Ts=0,Ds.set(n.clientX,n.clientY)}}),e.addEventListener("pointermove",n=>{if(ae.idle=0,Un.has(n.pointerId))if(Un.get(n.pointerId).set(n.clientX,n.clientY),Un.size===2){const[r,i]=[...Un.values()],a=r.distanceTo(i);a>4&&Ma>4&&Fu(Ma/a),Ma=a}else{const r=n.clientX-Ds.x,i=n.clientY-Ds.y;Ts+=Math.abs(r)+Math.abs(i),df(r,i),ae.vel.set(r,i).multiplyScalar(.5),Ds.set(n.clientX,n.clientY)}}),e.addEventListener("pointerup",n=>{if(Un.delete(n.pointerId)){if(Un.size){Ds.copy([...Un.values()][0]),Ma=0,ae.vel.set(0,0);return}if(Ss=!1,e.classList.remove("dragging"),Ts<6){const r=e.getBoundingClientRect();TE(n.clientX-r.left,n.clientY-r.top)}else ae.mode!=="overview"&&ae.vel.set(0,0)}}),e.addEventListener("pointercancel",()=>{Un.clear(),Ss=!1,Ts=1/0,Ma=0,e.classList.remove("dragging"),ae.vel.set(0,0)});const t=n=>{n.preventDefault(),Fu(Math.exp(n.deltaY*.0012))};e.addEventListener("wheel",t,{passive:!1}),addEventListener("resize",Au),kn.addEventListener("scroll",()=>{kn.scrollLeft=0,kn.scrollTop=0},{passive:!0}),addEventListener("keydown",n=>{tn||jh()||(n.key==="Escape"&&(Qe("#book").classList.contains("open")?yf():Af()),n.key==="h"&&Mf())}),vf.forEach((n,r)=>n.addEventListener("click",()=>EE(r))),Qe("#btnZoomIn").addEventListener("click",()=>Fu(.8)),Qe("#btnZoomOut").addEventListener("click",()=>Fu(1.25)),Qe("#btnHome").addEventListener("click",Mf),Qe("#btnBook").addEventListener("click",()=>CE(pe.visited.size>=dr)),Qe("#btnEndingBook").addEventListener("click",Mm),Qe("#bookClose").addEventListener("click",yf),Qe("#btnReset").addEventListener("click",()=>{clearTimeout(vh),ou.clear(),uu=null,pe.visited.clear(),pe.order=[],pe.unlocked=new Set([0]),pe.cardOpen=!1,Rr&&Rr.clear(),xi(),pe.current=0,pe.focus=0,pe.focusCity=0,ht&&(ht.visible=!1),Zn.clear(),_i++,pe.walking=!1,Rs.forEach(n=>{n.unlockTime=-1/0,n.pulse.visible=!1}),Qn.forEach(n=>n.classList.remove("newly-unlocked")),ae.mode="overview",jt.entry=null,jt.follow=!1,ae.offsetTarget=0,ae.distTarget=Dr,ae.targetQ.copy(fu(Se[0],ae.distTarget)),Rt.walkTo([Se[0].stand.clone(),Se[0].stand.clone()],0,null,!0),pe.shadowDirty=!0,Bs(),Eu()})}function Cf(e){let t=0,n=9;const r=e.clone().normalize();return Se.forEach((i,a)=>{const s=i.n.angleTo(r);s<n&&(n=s,t=a)}),{i:t,ang:n}}function Au(){const e=ei(),t=Ei();(kn.scrollLeft||kn.scrollTop)&&(kn.scrollLeft=0,kn.scrollTop=0),!(e<=0||t<=0||e===cu&&t===hu)&&(cu=e,hu=t,Mt.setSize(e,t,!1),gt.aspect=e/t,gt.updateProjectionMatrix(),Dr=cf(),mu(),sf&&du())}var Sh=0;function Br(e){const t=Math.min(100,Math.max(Sh,Math.round(e)));t!==Sh&&(Sh=t,Qe("#loadingFill").style.width=t+"%",Qe("#loadingPercent").textContent=t+"%",Qe("#loadingTrack").setAttribute("aria-valuenow",String(t)))}var RE=()=>new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e)));async function Mu(e){Br(e),await RE()}async function BE(){const e=new db;e.setMeshoptDecoder(Kb);const t=e.loadAsync("models/planet/avatar_daily.glb").then(c=>({model:c}),c=>({error:c})),n=lu;n&&(Mt.shadowMap.enabled=!1),await Mu(5),Cr=D5(n?40:ei()<760?74:92),ct.add(Cr.mesh),Br(18),Ms=L5(Cr),ct.add(Ms.ocean),Ms.lakes.forEach(c=>ct.add(c)),await Mu(25),wr=q5(),ct.add(wr.group),Sr=k5(Cr,n),ct.add(Sr.group),Sr.group.visible=!1,await Mu(36),Cs=X5(Mt),Cs.update(0,Mr,Aa),vn.background=Cs.background,vn.add(Cs.group),pu=Z5(),ct.add(pu.group),await Mu(42),Tr=$5(ct),vE();let r=0;(await Promise.all(Se.map(async c=>{try{return await(await Hx[c.id]()).build()}catch{return null}finally{Br(42+22*(++r/Se.length))}}))).forEach((c,l)=>{if(!c)return;const h=c.group||c;Tr.setModel(Tr.entries[l],h,c.update||null)}),Br(65);const{model:a,error:s}=await t;if(s)throw s;Br(78);const o=px(a.scene,Mt);Rt=cx(ct,o,Mt),Rt.placeAt(Se[0].stand),Br(84);const u=c=>zt(c)>=.012&&ln(c).u>=1.08;Rr=sE(ct,{R:ke,heightAt:zt,buildPath:gh,sites:Se,canPrint:u}),Zn=rE(ct,{R:ke,heightAt:zt,reduceMotion:$r,canPrint:u}),Qn=xE(),Bs(),Eu(),Au(),ae.planetQ.copy(fu(Se[0],ae.distTarget)),ae.targetQ.copy(ae.planetQ);for(let c=0;c<4;c++)pf(.5);fE(),Rt.update(0,0),ct.updateWorldMatrix(!0,!1),Ms.update(0,Mr,ct),pu.update(0,gt),Sr.group.visible=gt.position.length()<ke+25,Sr.group.visible&&Sr.update(0,gt,ct),Br(89),Mt.compileAsync?await Mt.compileAsync(vn,gt):Mt.compile(vn,gt),Br(98),Au(),Mt.shadowMap.needsUpdate=!0,du(),sf=!0,DE(),typeof ResizeObserver<"u"&&new ResizeObserver(Au).observe(kn),Br(100),tn&&(tn.start=performance.now()+800),Mh(),Qe("#loading").classList.add("done"),Qe("#loading").setAttribute("aria-hidden","true"),Cu=performance.now(),Th()}var Cu=performance.now(),Ca=!1,wa=null;function Th(){!Ca&&wa===null&&(wa=requestAnimationFrame(IE))}function PE(){Ca||(Ca=!0,wa!==null&&(cancelAnimationFrame(wa),wa=null),du())}function LE(){Ca&&(Ca=!1,Cu=performance.now(),Th())}function NE(){return Qe("#book").classList.contains("open")}function IE(e){if(wa=null,Ca)return;Th();const t=(e-Cu)/1e3;Cu=e;const n=Math.min(t,lu?.6:.1);pe.time+=n;const r=pe.time;if(tn?mE(e):pf(n),pe.focus=ae.mode==="focus"?1:0,Rt.update(n,r),pe.walking&&Rr.advance(Rt.state.pathPos),Rr.tick(e),ht&&Ps<1){Ps=Math.min(1,Ps+n*1.9);const s=1-Math.pow(1-Ps,3);ht.scale.set(1,.02+s*.98,1),ht.position.copy(Ch).addScaledVector(Se[pe.current].n,.06+s*.64),ht.material.opacity=s}Tr&&Tr.update(r,n),bE(r),Zn.update(n,Rt.state.pathPos,ae.dist/24),hE(t),Ms.update(r,Mr,ct),Cs.update(r,Mr,Aa),pu.update(r,gt),Sr.group.visible=gt.position.length()<ke+25,Sr.group.visible&&Sr.update(r,gt,ct),wr&&(wr.uTime&&typeof wr.uTime=="object"&&"value"in wr.uTime?wr.uTime.value=r:typeof wr.uTime=="number"&&(wr.uTime=r)),Cr&&Cr.uniforms&&Cr.uniforms.uTime&&(Cr.uniforms.uTime.value=r);const i=Dt.target.position.distanceToSquared(of)>1e-12,a=Math.abs(Math.abs(ct.quaternion.dot(uf))-1)>2e-10;(pe.walking||pe.shadowDirty||i||a)&&(Mt.shadowMap.needsUpdate=!0,pe.shadowDirty=!1,of.copy(Dt.target.position),uf.copy(ct.quaternion)),gf(),Mh(),du(),pe.frames=(pe.frames||0)+1}BE().catch(e=>{console.error(e);const t=Qe("#loadingText");Qe("#loading").classList.add("failed"),t&&(t.textContent="加载失败，请通过本地 HTTP 服务打开网页并刷新。")})})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
