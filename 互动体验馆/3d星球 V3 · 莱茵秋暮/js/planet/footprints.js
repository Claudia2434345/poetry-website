// 诗路脚印：走过的路线不画线，改成一串落在球面上的浅灰小脚印。
// 每只脚印 = 前掌大椭圆 + 后跟小椭圆（两块分开、不加脚趾），
// 按步幅左右交替出现、略外八、顺着路径转向；整条路线一次实例化绘制。
import * as THREE from 'three';

const HOLD_MS = 5000;       // 完整显示 5 秒
const FADE_MS = 2500;       // 接下来 2.5 秒柔和淡出
const FOOT_MAX = 260;        // 上限：正常走完十二城约 180 只，到这里才会丢最早的
const FOOT_GAP = 0.30;       // 相邻两只脚印沿路径的间距
const FOOT_SIDE = 0.075;     // 左右脚各离路径中线多远
const FOOT_SIZE = 0.215;     // 贴图方块边长：脚印实际约 0.058 宽 × 0.12 长

function footprintTexture() {
  const S = 128;
  const c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d');
  g.clearRect(0, 0, S, S);
  g.fillStyle = '#8d8778';
  try { g.filter = 'blur(1.0px)'; } catch (e) {}
  // Canvas 顶部（低 y）对应 Three.js 平面的局部 +Y，正是路径前进方向。
  // 前掌：竖长的圆掌，比后跟大一号
  g.beginPath(); g.ellipse(S * 0.5, S * 0.360, S * 0.215, S * 0.255, 0, 0, Math.PI * 2); g.fill();
  // 后跟：小而圆，紧贴前掌下方，只留一道细缝
  g.beginPath(); g.ellipse(S * 0.5, S * 0.750, S * 0.155, S * 0.125, 0, 0, Math.PI * 2); g.fill();
  try { g.filter = 'none'; } catch (e) {}
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function createFootprints(planet, { R, heightAt, buildPath, sites, canPrint = () => true }) {
  const mat = new THREE.MeshBasicMaterial({
    map: footprintTexture(), transparent: true, opacity: 0.92, depthWrite: false, side: THREE.DoubleSide,
    polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
  });
  const mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), mat, FOOT_MAX);
  // 每只脚印独立透明度，保留原来的材质与足迹轮廓。
  const alpha = new THREE.InstancedBufferAttribute(new Float32Array(FOOT_MAX), 1);
  alpha.setUsage(THREE.DynamicDrawUsage);
  mesh.geometry.setAttribute('footAlpha', alpha);
  mat.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nattribute float footAlpha;\nvarying float vFootAlpha;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFootAlpha = footAlpha;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vFootAlpha;')
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.a *= vFootAlpha;');
  };
  mat.customProgramCacheKey = () => 'footprints-independent-fade-v1';
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;
  mesh.count = 0;
  planet.add(mesh);

  const _p = new THREE.Vector3(), _t = new THREE.Vector3(), _n = new THREE.Vector3();
  const _s = new THREE.Vector3(), _u = new THREE.Vector3(), _x = new THREE.Vector3();
  const _m = new THREE.Matrix4();

  // 保留原灰色足迹的造型，改为按实际经过的球面路径逐步追加，
  // 而非等集章后重算两座城市之间的路线。
  let history = [], pending = [], cursor = 0;
  function clear() { history=[];pending=[];cursor=0;mesh.count=0; }

  function samplePath(path) {
    const arc = path.map(p => p.clone().normalize()), prints=[];
    if(arc.length<2)return prints;
    const cum=[0];
    for(let i=1;i<arc.length;i++)cum.push(cum[i-1]+arc[i].angleTo(arc[i-1])*R);
    const total=cum[cum.length-1];
    if(!(total>1e-4))return prints;
    let k=0;
    for(let d=FOOT_GAP*.5;d<total-FOOT_GAP*.25;d+=FOOT_GAP,k++){
      let i=1;while(i<cum.length-1&&cum[i]<d)i++;
      const span=Math.max(1e-6,cum[i]-cum[i-1]);
      const u=Math.min(1,Math.max(0,(d-cum[i-1])/span));
      const p=arc[i-1].clone().lerp(arc[i],u).normalize();
      if(!canPrint(p))continue;
      const t=arc[i].clone().sub(arc[i-1]).normalize();
      if(t.lengthSq()<1e-8)continue;
      prints.push({p,t,side:k%2?1:-1,segment:i-1});
    }
    return prints;
  }
  function begin(path){pending=samplePath(path);cursor=0;}
  function advance(segment){
    let changed=false;
    while(cursor<pending.length && pending[cursor].segment<segment){history.push({...pending[cursor++], born:performance.now()});changed=true;}
    if(changed){if(history.length>FOOT_MAX)history=history.slice(-FOOT_MAX);render(history);}
  }
  function end(){advance(Infinity);pending=[];cursor=0;}

  // 兼容之前的城市顺序接口；新行走逻辑使用 begin/advance/end。
  function update(order){
    clear();
    for(let i=1;i<order.length;i++)history.push(...samplePath(buildPath(sites[order[i-1]].stand,sites[order[i]].stand,.12,26)));
    history=history.slice(-FOOT_MAX).map(print=>({...print,born:performance.now()}));render(history);
  }

  function render(prints) {
    const n = Math.min(prints.length, FOOT_MAX);
    const start = prints.length - n;
    for (let i = 0; i < n; i++) {
      const { p, t, side, born } = prints[start + i];
      alpha.setX(i, opacityAt(born, performance.now()));
      _n.copy(p).normalize();
      _t.copy(t).addScaledVector(_n, -t.dot(_n));
      if (_t.lengthSq() < 1e-8) _t.set(0, 0, 1);
      _t.normalize();
      _s.crossVectors(_t, _n).normalize();                    // 路径的左手侧
      const splay = side * 0.15;                              // 略外八
      _u.copy(_t).multiplyScalar(Math.cos(splay)).addScaledVector(_s, Math.sin(splay)).normalize();
      _x.crossVectors(_u, _n).normalize();
      // 侧移是在单位球上给的，落到真实球面要除以半径，否则左右脚会拉开十几倍
      const dir = p.clone().addScaledVector(_s, side * FOOT_SIDE / R).normalize();
      _p.copy(dir).multiplyScalar(R + heightAt(dir) + 0.048);
      _m.makeBasis(_x.multiplyScalar(FOOT_SIZE), _u.multiplyScalar(FOOT_SIZE), _n);
      _m.setPosition(_p);
      mesh.setMatrixAt(i, _m);
    }
    mesh.count = n;
    mesh.instanceMatrix.needsUpdate = true;
    alpha.needsUpdate = true;
  }

  function opacityAt(born, now) {
    const t=Math.max(0,Math.min(1,(now-born-HOLD_MS)/FADE_MS));
    return 1-t*t*(3-2*t);
  }
  function tick(now=performance.now()){
    if(!history.length)return;
    const keep=history.filter(print=>now-print.born<HOLD_MS+FADE_MS);
    if(keep.length!==history.length){history=keep;render(history);}
    let changed=false;
    for(let i=0;i<history.length;i++){
      const value=opacityAt(history[i].born,now);
      if(Math.abs(alpha.getX(i)-value)>.001){alpha.setX(i,value);changed=true;}
    }
    if(changed)alpha.needsUpdate=true;
  }
  return { mesh, update, clear, begin, advance, end, tick };
}
