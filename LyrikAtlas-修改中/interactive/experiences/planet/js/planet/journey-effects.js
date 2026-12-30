// 地面的目的地标记和当前路线引导。所有位置沿真实球面计算，
// 旧灰色足迹仍由 footprints.js 绘制，不使用本层替代历史记录。
import * as THREE from 'three';

const UP = new THREE.Vector3(0, 0, 1);
const GOLD = 0xe9c57a;
const smooth = t => t*t*(3-2*t);
const clamp = t => Math.max(0, Math.min(1,t));

function footTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 96;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff5d7';
  // 贴图顶部为路径的前方：大前掌在前，小后跟在后。
  ctx.beginPath();ctx.ellipse(48,34,20,24,0,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.ellipse(48,72,14,12,0,0,Math.PI*2);ctx.fill();
  const t = new THREE.CanvasTexture(c);t.colorSpace = THREE.SRGBColorSpace;return t;
}

export function createJourneyEffects(planet, { R, heightAt, canPrint, reduceMotion }) {
  const marker = new THREE.Group();
  marker.visible = false;
  planet.add(marker);
  const rings = [];
  function ring(r, width, alpha) {
    const m = new THREE.Mesh(new THREE.RingGeometry(r-width/2,r+width/2,64),
      new THREE.MeshBasicMaterial({color:GOLD, transparent:true,opacity:alpha,
        depthWrite:false,side:THREE.DoubleSide, toneMapped:false, polygonOffset:true,polygonOffsetFactor:-2}));
    m.renderOrder=4; marker.add(m); rings.push(m);return m;
  }
  const inner = ring(.30,.025,.95);
  const outer = ring(.43,.018,.72);
  const waves = [ring(.46,.019,0),ring(.46,.019,0)];
  const diamond = new THREE.Mesh(new THREE.CircleGeometry(.080,4),
    new THREE.MeshBasicMaterial({color:0xffe3a5,transparent:true,opacity:.9,side:THREE.DoubleSide,depthWrite:false,toneMapped:false}));
  diamond.position.z=.015;diamond.renderOrder=4;marker.add(diamond);

  const guide = new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),
    new THREE.MeshBasicMaterial({map:footTexture(),color:0xe1b967,opacity:.83,transparent:true,
      depthWrite:false,side:THREE.DoubleSide,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),200);
  guide.count=0;guide.renderOrder=3;guide.frustumCulled=false;planet.add(guide);
  let prints=[], pathRef=[], mode='idle', age=0, currentSegment=-1;
  const center=new THREE.Vector3(), normal=new THREE.Vector3(), tangent=new THREE.Vector3(),
    side=new THREE.Vector3(), forward=new THREE.Vector3(), right=new THREE.Vector3(), matrix=new THREE.Matrix4();

  function place(dir) {
    marker.position.copy(dir).multiplyScalar(R+heightAt(dir)+.115);
    marker.quaternion.setFromUnitVectors(UP,dir);
    marker.visible=true;
  }
  function buildGuide(path) {
    prints=[];pathRef=path;currentSegment=-1;
    if(path.length<2)return;
    const cumulative=[0];
    for(let i=1;i<path.length;i++) cumulative.push(cumulative[i-1]+path[i-1].angleTo(path[i])*R);
    const length=cumulative.at(-1);
    for(let d=.38,k=0;d<length-.28;d+=.44,k++){
      let n=1;while(n<cumulative.length-1 && cumulative[n]<d)n++;
      const f=(d-cumulative[n-1])/Math.max(1e-7,cumulative[n]-cumulative[n-1]);
      const p=path[n-1].clone().lerp(path[n],clamp(f)).normalize();
      if(!canPrint(p))continue;
      normal.copy(p);
      tangent.copy(path[n]).sub(path[n-1]).addScaledVector(normal,-path[n].clone().sub(path[n-1]).dot(normal)).normalize();
      if(tangent.lengthSq()<1e-8)continue;
      side.crossVectors(tangent,normal).normalize();
      const sign=k%2?1:-1;
      const at=p.clone().addScaledVector(side,sign*.085/R).normalize();
      if(!canPrint(at))continue;
      forward.copy(tangent).addScaledVector(side,sign*.13).normalize();
      right.crossVectors(forward,normal).normalize();
      center.copy(at).multiplyScalar(R+heightAt(at)+.075);
      matrix.makeBasis(right.clone().multiplyScalar(.34),forward.clone().multiplyScalar(.34),normal);
      matrix.setPosition(center);
      prints.push({matrix:matrix.clone(),segment:n-1});
    }
  }
  function updateGuide(index) {
    if(currentSegment===index)return;
    currentSegment=index;
    let visible=0;
    for(const p of prints){
      if(p.segment<index)continue;
      // 不让过长的路线铺满星球，显示前方的部分即可。
      guide.setMatrixAt(visible++,p.matrix);if(visible>=guide.instanceMatrix.count)break;
    }
    guide.count=visible;guide.instanceMatrix.needsUpdate=true;
  }
  function clearGuide(){prints=[];pathRef=[];guide.count=0;}
  function start(dir,path=[]){
    place(dir);mode='travel';age=0;marker.scale.setScalar(1);
    inner.material.opacity=.95;outer.material.opacity=.78;diamond.material.opacity=.9;
    buildGuide(path);updateGuide(0);
  }
  function arrive(){
    clearGuide();
    if(!marker.visible)return;
    mode='arrive';age=0;
  }
  function locate(dir){start(dir,[]);mode='locate';}
  function clear(){marker.visible=false;clearGuide();mode='idle';age=0;}
  function update(dt, pathIndex=0, worldScale=1){
    if(mode==='idle')return;
    age+=dt;
    const scale=Math.min(1.65,Math.max(1,worldScale));
    const factor=mode==='arrive'?1-.33*smooth(clamp(age/.55)):1;
    marker.scale.setScalar(scale*factor);
    const fade=mode==='arrive'?1-smooth(clamp(age/.65)):mode==='locate'?1-smooth(clamp((age-.75)/.65)):1;
    inner.material.opacity=.9*fade;outer.material.opacity=.63*fade;diamond.material.opacity=.86*fade;
    waves.forEach((m,i)=>{
      const t=(age-i*.17)/.72;
      const active=!reduceMotion && mode!=='arrive' && t>=0 && t<=1;
      m.visible=active;m.scale.setScalar(1+1.05*clamp(t));
      m.material.opacity=active?.52*(1-smooth(t))*fade:0;
    });
    if(mode==='travel')updateGuide(pathIndex);
    if(fade<=.001)clear();
  }
  return {start,arrive,locate,clear,update,marker,guide};
}
