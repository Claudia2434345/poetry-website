import {result,cities} from './personality.js';
import {reveal,endingOpen,awardEnding,openEndingBook} from './ending.js';
const answers=new Map();
let endingTimer, lastResult=null;
// 德语诗歌地图 · 主程序
// 球面/地形/海/星/云/植被/地标/小人行走全部沿用原「作品漫游」项目的实现与参数；
// 这一层只负责：十二城成环的关卡状态机、沿球面直走（无 A*）、到站仪式、相机、UI。
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { R, SITES, SITE_LEVEL, moveAlong, LAKE_LEVEL, surfacePoint, heightAt, lakeCoords, tangentFrame } from './planet-surface.js';
import { createTerrain } from './terrain.js';
import { createWater } from './water.js';
import { createMeadow } from './meadow.js';
import { createVegetation } from './vegetation.js';
import { createSky, createClouds } from './atmosphere.js';
import { createLandmarks } from './landmarks.js';
import { createAvatar } from './avatar.js';
import { extractHead } from './avatar-head.js';
import { BUILDERS } from './landmark-builders.js';
import { openCard, closeCard } from './poem-card.js';
import { bookPlate } from './stamps.js';
import { showStampPop } from './stamp-pop.js';
import { createJourneyEffects } from './journey-effects.js';
import { createFootprints } from './footprints.js';
import { buildPath } from './path.js';
import { cityNavTargets } from './city-navigation.js';

const $ = s => document.querySelector(s);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FAST = location.search.includes('fast');
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const PAL = {
  bg: 0x0a1526, ink: 0x332e27, gold: 0xa98a4a, goldSoft: 0xc2a668,
  paper: 0xece5d8, line: 0x4a4036, textSoft: 0x575045,
};

const N = 12;
const RING = i => [(i + N - 1) % N, (i + 1) % N];

// ---------------------------------------------------------------- renderer
const canvas = $('#scene');
const stage = $('#stage');
const viewW = () => stage.clientWidth || window.innerWidth;
const viewH = () => stage.clientHeight || window.innerHeight;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
// 场景直接渲染上屏，不做任何后处理。画质只有两处可调：像素比和阴影。
// 默认像素比上限 1.5；帧率不足时由 governor 逐级下调，?fast 直接用最低档。
const PR_STEPS = [1.5, 1.25, 1, 0.8].filter(v => v <= Math.min(window.devicePixelRatio || 1, 1.5) + 1e-6);
let pixelRatio = FAST ? 1 : PR_STEPS[0];
let renderWidth = viewW(), renderHeight = viewH();
renderer.setDrawingBufferSize(renderWidth, renderHeight, pixelRatio);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;

const scene = new THREE.Scene();
scene.background = new THREE.Color(PAL.bg);
const camera = new THREE.PerspectiveCamera(36, viewW() / viewH(), 0.06, 2000);

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
if ('environmentIntensity' in scene) scene.environmentIntensity = 0.55;

// ---------------------------------------------------------------- lights
// 莱茵秋暮：冷天光、杏色日光与玫瑰色轮廓光。
const hemi = new THREE.HemisphereLight(0xADC4FF, 0x8D81B9, 0.74);
scene.add(hemi);
const SUN_DIR = new THREE.Vector3(-0.55, 0.62, 0.55).normalize();
const sun = new THREE.DirectionalLight(0xFFCC94, 2.85);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.near = 1; sun.shadow.camera.far = 90;
sun.shadow.camera.left = -7; sun.shadow.camera.right = 7;
sun.shadow.camera.top = 7; sun.shadow.camera.bottom = -7;
sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.035; sun.shadow.radius = 3;
scene.add(sun); scene.add(sun.target);
const rimLight = new THREE.DirectionalLight(0xF79091, 0.55); rimLight.position.set(30, -6, -20); scene.add(rimLight);

// ---------------------------------------------------------------- planet
const planet = new THREE.Group();
scene.add(planet);


// ---------------------------------------------------------------- 画质自适应
// 连续两个窗口（各 60 帧）的中位帧时间都超过 26ms（低于约 38fps）才降一档：先降像素比，最后关阴影。
// 降档后帧时间没有明显改善，说明瓶颈不在渲染（例如浏览器把帧率锁在 30），就恢复上一档并停止调整。
const quality = { level: 0, samples: [], skip: 120, strikes: 0, locked: FAST, lastMedian: 0 };
function applyQuality() {
  const castShadow = quality.level < PR_STEPS.length;
  if (castShadow && !sun.castShadow) renderer.shadowMap.needsUpdate = true;
  sun.castShadow = castShadow;
  if (castShadow && pixelRatio !== PR_STEPS[quality.level]) {
    pixelRatio = PR_STEPS[quality.level];
    renderer.setDrawingBufferSize(renderWidth, renderHeight, pixelRatio);
  }
  // 画质切换在帧循环内发生，下面的 renderScene 会在同一帧补画。
}
function governor(rawDt) {
  if (quality.locked || document.hidden || rawDt > 0.5) return;
  if (quality.skip > 0) { quality.skip--; return; }
  quality.samples.push(rawDt);
  if (quality.samples.length < 60) return;
  const median = quality.samples.sort((a, b) => a - b)[30];
  quality.samples.length = 0;
  if (median <= 0.026) { quality.strikes = 0; if (quality.level > 0) quality.locked = true; return; }
  if (++quality.strikes < 2) return;   // 偶发的一阵卡顿不算数
  quality.strikes = 0;
  if (quality.lastMedian && median > quality.lastMedian * 0.9) {
    quality.level--; quality.locked = true; applyQuality(); return;
  }
  if (quality.level >= PR_STEPS.length) { quality.locked = true; return; }
  quality.lastMedian = median;
  quality.level++; quality.skip = 60;
  applyQuality();
}
function renderScene() { renderer.render(scene, camera); }

let terrain, water, veg, meadow, sky, clouds, landmarks, avatar, journeyFx;
let sceneReady = false;
// 上一次重算阴影时的阴影框位置（对齐纹素后）与星球朝向；两者都没变时不必重算阴影。
const shadowLook = new THREE.Vector3(1e9, 0, 0);
const shadowQuat = new THREE.Quaternion(0, 0, 0, 0);
// 阴影贴图纹素网格在光照空间里的两条轴（与 Three.js 阴影相机 lookAt 的基一致，up = (0,1,0)）。
const SHADOW_AXIS_X = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), SUN_DIR).normalize();
const SHADOW_AXIS_Y = new THREE.Vector3().crossVectors(SUN_DIR, SHADOW_AXIS_X).normalize();
const shadowFocus = new THREE.Vector3();
let opening = null, arrivalToken = 0;

const state = {
  visited: new Set(),
  order: [],
  unlocked: new Set([0]),
  current: 0,
  walking: false,
  cardOpen: false,
  focus: 0,     // 0 = 全景，1 = 城市特写（由 rig.mode 驱动）
  focusCity: 0,
  time: 0,
  shadowDirty: true,
  paper: null,
};

// ---------------------------------------------------------------- camera rig
// 这一段照搬原「作品漫游」项目：星球本身在转（planet.quaternion），相机只在
// 全景与城市特写之间滑行；拖拽是四元数预乘 + 惯性，缩放带阻尼。
const SIDE_ANGLE = Math.PI / 4;
const OVERVIEW_ELEVATION = 0.12;
function fullPlanetDistance() {
  const halfFov = Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * Math.min(1, camera.aspect));
  return Math.max(43, (R + 2.0) / Math.sin(halfFov) * 1.10);
}
// 全景机位固定偏 20°，让海面那一侧进画（原版是把首页城市摆成 45° 侧看）
const HOME_YAW = THREE.MathUtils.degToRad(-40);
let overviewDistance = fullPlanetDistance();
const rig = {
  mode: 'overview', planetQ: new THREE.Quaternion(), targetQ: new THREE.Quaternion(),
  look: new THREE.Vector3(), lookTarget: new THREE.Vector3(),
  dist: overviewDistance, distTarget: overviewDistance,
  elev: OVERVIEW_ELEVATION, elevTarget: OVERVIEW_ELEVATION,
  yaw: 0, yawTarget: 0, focusElev: SIDE_ANGLE,
  offset: 0, offsetTarget: 0, autoRotate: false, idle: 0, vel: new THREE.Vector2(),
};
const focus = { entry: null, follow: false };

function frameQuaternion(n, f) {
  const fr = tangentFrame(n, f);
  const local = new THREE.Matrix4().makeBasis(fr.r, fr.n, fr.f);
  return new THREE.Quaternion().setFromRotationMatrix(local).invert();
}
function overviewQuaternion(site, distance) {
  // 相机看球心而不是表面点，所以要按半径折算俯仰
  const surfaceAngle = Math.acos(clamp((R + heightAt(site.stand)) / (distance * Math.SQRT2), -1, 1)) - SIDE_ANGLE;
  const tilt = Math.PI / 2 - OVERVIEW_ELEVATION - surfaceAngle;
  return new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), HOME_YAW)
    .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), tilt))
    .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), SIDE_ANGLE))
    .multiply(frameQuaternion(site.stand, site.frame.f));
}
// 让机位俯仰贴合小人脚下的切面，否则球心视角会在近侧站点上压得过陡
function surfaceCameraElevation(look, ground, normal, distance, angle) {
  let low = -0.2, high = 1.4;
  const target = Math.sin(angle);
  for (let i = 0; i < 16; i++) {
    const mid = (low + high) / 2;
    const x = look.x - ground.x;
    const y = look.y + distance * Math.sin(mid) - ground.y;
    const z = look.z + distance * Math.cos(mid) - ground.z;
    const sine = (x * normal.x + y * normal.y + z * normal.z) / Math.hypot(x, y, z);
    if (sine < target) low = mid; else high = mid;
  }
  return (low + high) / 2;
}

let dragging = false, dragMoved = 0, pinchDistance = 0;
const lastPt = new THREE.Vector2();
const pointers = new Map();
function applyDrag(dx, dy) {
  if (rig.mode === 'overview') {
    const qy = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), dx * 0.0055);
    const qx = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), dy * 0.0055);
    rig.targetQ.premultiply(qy).premultiply(qx); rig.planetQ.premultiply(qy).premultiply(qx);
  } else {
    rig.yawTarget -= dx * 0.006;
    rig.focusElev = Math.min(1.25, Math.max(0.22, rig.focusElev + dy * 0.004));
  }
}

function updateRig(dt) {
  const k = 1 - Math.exp(-dt * (reduceMotion ? 12 : 3.2));
  rig.idle += dt;
  if (rig.mode === 'overview') {
    if (rig.autoRotate && rig.idle > 3 && !dragging) rig.targetQ.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), dt * 0.05));
    if (!dragging && rig.vel.lengthSq() > 1e-6) { applyDrag(rig.vel.x * dt * 60, rig.vel.y * dt * 60); rig.vel.multiplyScalar(Math.pow(0.04, dt)); }
    // 越推近，视点上移、机位放平：露出上半球而不是从头顶往下看
    const near = 1 - THREE.MathUtils.smoothstep(rig.distTarget, 16, 38);
    rig.lookTarget.set(0, R * 0.68 * near, 0);
    rig.elevTarget = THREE.MathUtils.lerp(OVERVIEW_ELEVATION, 0.025, near);
  } else {
    let n, f;
    if (focus.follow) { n = avatar.state.dir.clone(); f = avatar.state.heading.clone(); }
    else { n = focus.entry.site.n.clone(); f = focus.entry.site.frame.f.clone(); }
    f.applyAxisAngle(n, rig.yaw);
    rig.targetQ.copy(frameQuaternion(n, f));
    if (focus.follow) rig.lookTarget.set(0, R + heightAt(avatar.state.dir) + 0.46, 0);
    else {
      // 取景落在地标与小人候场点之间
      const s = focus.entry.site;
      const p = s.n.clone().multiplyScalar(R + SITE_LEVEL + (s.kind === 'building' ? 0.95 : 0.55))
        .lerp(s.stand.clone().multiplyScalar(R + SITE_LEVEL + 0.5), 0.3);
      rig.lookTarget.copy(p.applyQuaternion(rig.targetQ));
    }
    const surfaceDir = focus.follow ? avatar.state.dir : focus.entry.site.n;
    const surfaceNormal = surfaceDir.clone().applyQuaternion(rig.targetQ);
    const ground = surfaceNormal.clone().multiplyScalar(R + heightAt(surfaceDir));
    rig.elevTarget = surfaceCameraElevation(rig.lookTarget, ground, surfaceNormal, rig.distTarget, rig.focusElev);
  }
  rig.yaw += (rig.yawTarget - rig.yaw) * k;
  rig.planetQ.slerp(rig.targetQ, rig.mode === 'overview' ? Math.min(1, k * 2.5) : k);
  planet.quaternion.copy(rig.planetQ);
  rig.look.lerp(rig.lookTarget, k);
  rig.dist += (rig.distTarget - rig.dist) * k;
  rig.elev += (rig.elevTarget - rig.elev) * k;
  rig.offset += (rig.offsetTarget - rig.offset) * k;
  applyRigCamera();
}

function applyRigCamera() {
  const v = new THREE.Vector3(0, Math.sin(rig.elev), Math.cos(rig.elev));
  camera.position.copy(rig.look).addScaledVector(v, rig.dist);
  camera.up.set(0, 1, 0);
  camera.lookAt(rig.look);
  // 往一侧让位给诗卡
  const w = viewW(), h = viewH();
  camera.setViewOffset(w, h, w <= 700 ? 0 : rig.offset * w, 0, w, h);
  // 阴影框跟着焦点走，并按阴影贴图的纹素网格对齐：
  // 焦点平滑移动时，阴影框只在整格（一格 = 一个纹素）处跳一次，深度图和采样矩阵始终一致，
  // 树和建筑投下的影子边缘不会在纹素之间来回"爬行"抖动。
  const span = rig.mode === 'overview' ? 12.5 : 5;
  const sc = sun.shadow.camera;
  if (sc.right !== span) { sc.left = -span; sc.right = span; sc.top = span; sc.bottom = -span; sc.near = 1; sc.far = 80; sc.updateProjectionMatrix(); }
  const texel = (span * 2) / sun.shadow.mapSize.x;
  const cx = Math.round(rig.look.dot(SHADOW_AXIS_X) / texel) * texel;
  const cy = Math.round(rig.look.dot(SHADOW_AXIS_Y) / texel) * texel;
  shadowFocus.copy(SHADOW_AXIS_X).multiplyScalar(cx)
    .addScaledVector(SHADOW_AXIS_Y, cy)
    .addScaledVector(SUN_DIR, rig.look.dot(SUN_DIR));
  sun.target.position.copy(shadowFocus);
  sun.position.copy(shadowFocus).addScaledVector(SUN_DIR, 36);
}

function goOverview(siteIndex = -1) {
  const i = siteIndex >= 0 ? siteIndex : nearestSite(avatar ? avatar.state.dir : SITES[0].stand).i;
  rig.distTarget = Math.max(rig.distTarget, overviewDistance);
  rig.targetQ.copy(overviewQuaternion(SITES[i], rig.distTarget));
  rig.mode = 'overview'; focus.entry = null; focus.follow = false;
  rig.offsetTarget = 0;
  if (landmarks) landmarks.entries.forEach(e => e.active = 0);
}

function focusSite(entry, close = false) {
  rig.mode = 'focus'; focus.entry = entry; focus.follow = false;
  const [yaw, elevation] = entry.site.view || [0, 34];
  rig.yawTarget = THREE.MathUtils.degToRad(yaw);
  rig.focusElev = THREE.MathUtils.degToRad(elevation);
  const baseDistance = close ? (entry.site.kind === 'building' ? 8.5 : 5.2) : (entry.site.kind === 'building' ? 13 : 9.5);
  const a = THREE.MathUtils.degToRad(yaw), [bx, , bz] = entry.site.bounds;
  const width = 2 * (bx * Math.abs(Math.cos(a)) + bz * Math.abs(Math.sin(a))) * entry.site.scale;
  const horizontalFov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect);
  rig.distTarget = Math.max(baseDistance, width / (2 * Math.tan(horizontalFov / 2)) * 1.30);
  if (landmarks) landmarks.entries.forEach(e => e.active = 0);
}

// ---------------------------------------------------------------- opening camera
// 全景停留约 1 秒；2.5 秒平滑推进；最后 0.5 秒定格并交还控制。
function startOpening() {
  const dir = avatar.state.dir.clone(), heading = avatar.state.heading.clone();
  const endQ = frameQuaternion(dir, heading);
  const endLook = new THREE.Vector3(0, R + heightAt(dir) + .46, 0);
  const angle = THREE.MathUtils.degToRad(38);
  // 小人模型高约 1 个世界单位，俯视投影约 0.79；目标屏幕高约 13.5%。
  const endDist = .98 * 1.02 * Math.cos(angle) / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov/2)) * .135);
  const ground = new THREE.Vector3(0, R+heightAt(dir), 0);
  const endElev = surfaceCameraElevation(endLook, ground, new THREE.Vector3(0,1,0), endDist, angle);
  opening = { start: performance.now()+800, endQ, endLook, endDist, endElev };
  stage.classList.add('opening');
  $('#dock').inert = true; $('#labels').inert = true;
  if (reduceMotion) finishOpening();
}
function finishOpening() {
  if (!opening) return;
  const {endQ,endLook,endDist,endElev}=opening;
  rig.mode='focus'; focus.entry={site:SITES[0]}; focus.follow=true;
  rig.focusElev=THREE.MathUtils.degToRad(38);
  rig.yaw=rig.yawTarget=0; rig.offset=rig.offsetTarget=0;
  rig.planetQ.copy(endQ);rig.targetQ.copy(endQ);planet.quaternion.copy(endQ);
  rig.look.copy(endLook);rig.lookTarget.copy(endLook);
  rig.dist=rig.distTarget=endDist;rig.elev=rig.elevTarget=endElev;
  rig.vel.set(0,0);
  opening=null; state.focusCity=0; state.shadowDirty=true;
  stage.classList.remove('opening');
  $('#dock').inert=false; $('#labels').inert=false;
  if(journeyFx)journeyFx.locate(avatar.state.dir);
  applyRigCamera();
}
function updateOpening(now) {
  const o=opening;
  const seconds=(now-o.start)/1000;
  const u=clamp((seconds-1)/2.5,0,1);
  const k=u*u*u*(u*(u*6-15)+10); // smootherstep
  const startQ=overviewQuaternion(SITES[0],overviewDistance);
  rig.planetQ.copy(startQ).slerp(o.endQ,k);planet.quaternion.copy(rig.planetQ);
  rig.look.copy(o.endLook).multiplyScalar(k);
  rig.dist=THREE.MathUtils.lerp(overviewDistance,o.endDist,k);
  rig.elev=THREE.MathUtils.lerp(OVERVIEW_ELEVATION,o.endElev,k);
  state.shadowDirty=true;
  applyRigCamera();
  if(seconds>=4)finishOpening();
}

// ---------------------------------------------------------------- 12 city marks
const marks = [];
const GOLD_MARK = 0xe9c578, GRAY_MARK = 0xa6a0a2;
function symbolTexture(kind) {
  const c=document.createElement('canvas');c.width=c.height=96;
  const ctx=c.getContext('2d');ctx.lineCap='round';ctx.lineJoin='round';
  ctx.strokeStyle=kind==='lock'?'#c6c2c4':'#f8e1a0';
  ctx.fillStyle=ctx.strokeStyle;ctx.lineWidth=6;
  if(kind==='lock'){
    ctx.beginPath();ctx.moveTo(35,41);ctx.lineTo(61,41);ctx.quadraticCurveTo(69,41,69,49);ctx.lineTo(69,69);ctx.quadraticCurveTo(69,77,61,77);ctx.lineTo(35,77);ctx.quadraticCurveTo(27,77,27,69);ctx.lineTo(27,49);ctx.quadraticCurveTo(27,41,35,41);ctx.fill();
    ctx.beginPath();ctx.arc(48,39,13,Math.PI,0);ctx.lineTo(61,44);ctx.stroke();
    ctx.strokeStyle='#69666e';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(48,55);ctx.lineTo(48,63);ctx.stroke();
  }else{
    ctx.beginPath();ctx.moveTo(48,9);ctx.lineTo(83,48);ctx.lineTo(48,87);ctx.lineTo(13,48);ctx.closePath();ctx.fill();
    ctx.strokeStyle='#9f7b38';ctx.lineWidth=3;ctx.stroke();
  }
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;return tex;
}
function buildMarks() {
  const g=new THREE.Group();g.name='city-marks';
  const pickGeo=new THREE.SphereGeometry(.55,8,6);
  const pickMat=new THREE.MeshBasicMaterial({visible:false});
  const outerGeo=new THREE.RingGeometry(.32,.36,48);
  const innerGeo=new THREE.RingGeometry(.235,.257,48);
  const lockTex=symbolTexture('lock'), diamondTex=symbolTexture('diamond');
  const ringMaterial=color=>new THREE.MeshBasicMaterial({color,transparent:true,opacity:.9,depthWrite:false,
    side:THREE.DoubleSide,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2});
  SITES.forEach((s,i)=>{
    const holder=new THREE.Group();
    holder.position.copy(s.stand).multiplyScalar(R+heightAt(s.stand)+.095);
    holder.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),s.stand);
    const visuals=new THREE.Group();holder.add(visuals);
    const outer=new THREE.Mesh(outerGeo,ringMaterial(GOLD_MARK));outer.rotation.x=-Math.PI/2;outer.position.y=.01;
    const inner=new THREE.Mesh(innerGeo,ringMaterial(GOLD_MARK));inner.rotation.x=-Math.PI/2;inner.position.y=.015;
    const pulse=new THREE.Mesh(outerGeo,ringMaterial(GOLD_MARK));pulse.rotation.x=-Math.PI/2;pulse.position.y=.02;pulse.visible=false;
    const icon=new THREE.Sprite(new THREE.SpriteMaterial({map:lockTex,transparent:true,opacity:.86,depthWrite:false,toneMapped:false}));
    icon.position.y=.29;icon.scale.setScalar(.36);
    const pick=new THREE.Mesh(pickGeo,pickMat);pick.position.y=.12;pick.userData.city=i;
    visuals.add(outer,inner,pulse,icon);holder.add(pick);g.add(holder);
    marks.push({holder,visuals,outer,inner,pulse,icon,pick,status:null,unlockTime:-Infinity,lockTex,diamondTex});
  });
  planet.add(g);
}
function refreshMarks(newlyUnlocked=[]) {
  marks.forEach((m,i)=>{
    const done=state.visited.has(i), available=!done&&state.unlocked.has(i);
    const status=done?'visited':available?'available':'locked';
    if(m.status!==status){
      m.status=status;
      m.outer.visible=!done; m.inner.visible=available;
      m.outer.material.color.setHex(available?GOLD_MARK:GRAY_MARK);
      m.outer.material.opacity=available?.94:.58;
      // 收藏后地图上不显示实体印章；收藏状态仍由红色标签和集章册表达。
      m.icon.visible=!done;
      m.icon.material.opacity=available?1:.73;
      m.icon.scale.setScalar(available?.42:.32);
      m.icon.position.y=.27;
      m.icon.material.map=available?m.diamondTex:m.lockTex;
      m.icon.material.needsUpdate=true;
      if(!available){m.unlockTime=-Infinity;m.pulse.visible=false;}
    }
    if(newlyUnlocked.includes(i)){
      m.unlockTime=state.time+.8;
      if(labels[i]&&!reduceMotion){
        labels[i].classList.remove('newly-unlocked');void labels[i].offsetWidth;
        labels[i].classList.add('newly-unlocked');
      }
    }
  });
  updateLabels();
}
function updateMarks(time){
  // 缩小时适度放大地图标记，保持远近视图均能区分状态。
  const scale=clamp(rig.dist/26,1,1.65);
  marks.forEach(m=>{
    m.visuals.scale.setScalar(scale);
    const t=(time-m.unlockTime)/1.8;
    if(m.status==='available'&&t>=0&&t<1&&!reduceMotion){
      const p=(Math.sin(t*Math.PI*4-Math.PI/2)+1)/2; // 两次呼吸
      m.pulse.visible=true;m.pulse.scale.setScalar(1.05+.40*p);
      m.pulse.material.opacity=.46*p;
      m.outer.material.opacity=.75+.25*p;
    }else{m.pulse.visible=false;if(m.status==='available')m.outer.material.opacity=.94;}
  });
}

// ---------------------------------------------------------------- 诗路：脚印
let footprints = null;


// ---------------------------------------------------------------- labels
function buildLabels() {
  const host = $('#labels');
  host.innerHTML = '';
  return SITES.map((s, i) => {
    const d = document.createElement('button');
    d.className = 'city-label';
    d.dataset.city = i;
    d.innerHTML = `<span class="cl-name">
      <svg class="cl-icon cl-open" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5 13.5 8 8 13.5 2.5 8Z" fill="currentColor"/></svg>
      <svg class="cl-icon cl-done" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="#8a3935"/><path d="m4.6 8 2.3 2.3 4.6-5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <svg class="cl-icon cl-lock" viewBox="0 0 16 16" aria-hidden="true"><rect x="3.6" y="6.5" width="8.8" height="7" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M5.4 6.5V4.4a2.6 2.6 0 0 1 5.2 0v2.1M8 9.2v1.3" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>
      <span>${s.name}</span></span><span class="cl-poet">${s.role}</span>`;
    d.addEventListener('click', e => { e.stopPropagation(); pick(i); });
    host.appendChild(d);
    return d;
  });
}
let labels = [];
const _v = new THREE.Vector3(), _n = new THREE.Vector3();
const placed = [];
function updateLabels() {
  if (!labels.length) return;
  const camDir = camera.position.clone().normalize();
  const pq = planet.quaternion;
  const W = viewW(), H = viewH();
  placed.length = 0;
  // 近的先排，远的让位：城名互相压字比少显示几个更难看
  const order = labels.map((el, i) => i).sort((a, b) => {
    // 邻接解锁节点优先保留在画面上，避免被锁定城市标签遮住。
    const priority = i => state.unlocked.has(i) && !state.visited.has(i) ? 2 : state.visited.has(i) ? 1 : 0;
    const diff = priority(b) - priority(a);
    if (diff) return diff;
    const fa = _n.copy(SITES[a].n).applyQuaternion(pq).dot(camDir);
    const fb = _n.copy(SITES[b].n).applyQuaternion(pq).dot(camDir);
    return fb - fa;
  });
  // 只在值真的变了时才写样式：镜头不动时这一帧不触发任何样式重算
  labels.forEach(el => { if (el._shown !== false) { el.style.display = 'none'; el._shown = false; } });
  for (const i of order) {
    const el = labels[i], s = SITES[i];
    const facing = _n.copy(s.n).applyQuaternion(pq).dot(camDir);
    const lift = (state.focus > 0.5 && state.focusCity === i) ? 2.65 : 0.55;
    _v.copy(s.n).multiplyScalar(R + lift).applyQuaternion(pq).project(camera);
    const done = state.visited.has(i), available = !done && state.unlocked.has(i);
    const status = done ? 'visited' : available ? 'available' : 'locked';
    if (el.dataset.status !== status) {
      el.dataset.status = status;
      for (const cls of ['visited', 'available', 'locked']) el.classList.toggle(cls, cls === status);
      el.setAttribute('aria-label', `${s.name}，${s.role}，${done ? '已收藏' : available ? '可前往' : '未解锁'}`);
    }
    if (state.focus > 0.5 && state.focusCity === i) continue;
    if (facing < 0.3 || _v.z > 1) continue;
    const x = (_v.x * 0.5 + 0.5) * W, y = (-_v.y * 0.5 + 0.5) * H;
    if (x < 75 || x > W - 75 || y < 85 || y > H - 12) continue;
    if (placed.some(q => Math.abs(q.x - x) < 155 && Math.abs(q.y - y) < 66)) continue;
    placed.push({ x, y });
    const tf = `translate(-50%,-100%) translate(${x.toFixed(1)}px,${(y - 18).toFixed(1)}px)`;
    if (el._shown !== true) { el.style.display = ''; el._shown = true; }
    if (el._tf !== tf) { el.style.transform = tf; el._tf = tf; }
  }
}

// ---------------------------------------------------------------- walking
const UP = new THREE.Vector3();
// 快捷导航使用同一个解锁状态和实际行走入口，不改变阅读进度。
const routeButtons = [$('#btnPrevCity'),$('#btnNextCity')];
let routeNavKey='';
function cityNavBlocked(){
  return !!opening || state.walking || $('#poemCard').classList.contains('open')
    || bookVisible() || endingOpen();
}
function updateCityNav(){
  const targets=cityNavTargets(state.current,state.visited,state.unlocked,N);
  const blocked=cityNavBlocked();
  const key=targets.join(',')+'|'+blocked;
  if(key===routeNavKey)return;
  routeNavKey=key;
  routeButtons.forEach((button,direction)=>{
    const target=targets[direction], label=direction===0?'前站':'后站';
    button.disabled=blocked || target===null;
    button.title=target===null?label+' · 暂无可前往的城市':label+' · '+SITES[target].name;
    button.setAttribute('aria-label',target===null?label+'，暂无可前往的城市':label+'，前往'+SITES[target].name);
  });
}
function navigateCity(direction){
  if(cityNavBlocked())return;
  const target=cityNavTargets(state.current,state.visited,state.unlocked,N)[direction];
  if(target===null)return;
  toast('前往 · '+SITES[target].name);
  pick(target,true);
  updateCityNav();
}
function pick(i, guideDestination=false) {
  if (opening || state.walking) return;
  if (!state.unlocked.has(i)) { toast(`${SITES[i].name}还没解锁`); return; }
  if (i === state.current && state.focus > 0.5 && avatar.state.dir.angleTo(SITES[i].stand)<.04) {
    if(focus.follow){journeyFx.locate(SITES[i].stand);onArrive(i);return;}
    openCard(SITES[i], choice => pass(i,choice)); state.cardOpen = true; rig.offsetTarget=.13; return;
  }
  travelTo(i,guideDestination);
}

function travelTo(i,guideDestination=false) {
  if (state.walking) return;
  arrivalToken++;
  closeCard();
  state.cardOpen = false;
  if (paperMesh) paperMesh.visible = false;
  if (guideDestination) {
    // 主动把镜头转向目标城市，用户无需在球面上再寻找它。
    rig.vel.set(0,0); rig.autoRotate=false;
    goOverview(i);
  } else if (rig.mode !== 'overview') goOverview();
  state.focus = 0; state.focusCity = i;
  state.shadowDirty = true;
  state.walking = true;
  const from = avatar.state.dir.clone();
  const to = SITES[i].stand.clone();
  const path = from.angleTo(to) < 0.04 ? [from.clone(), to.clone()] : buildPath(from, to, 0.08, 26);
  footprints.begin(path);
  journeyFx.start(to,path);
  avatar.walkTo(path, i, () => { footprints.end();journeyFx.arrive(); onArrive(i); });
}

// 点球面任意位置就走过去（原版是打在真实地形上 + walkable 过滤水面/建筑）
function walkToPoint(dir) {
  if (state.walking) return;
  arrivalToken++;
  closeCard();
  state.cardOpen = false;
  if (paperMesh) paperMesh.visible = false;
  if (rig.mode !== 'overview') { focus.follow=true;rig.offsetTarget=0; }
  state.focusCity = -1;
  const from = avatar.state.dir.clone();
  if (from.angleTo(dir) < 0.035) {journeyFx.locate(dir);return;}
  state.walking = true;
  state.shadowDirty = true;
  const path=buildPath(from,dir,.10,30);
  footprints.begin(path);
  journeyFx.start(dir,path);
  avatar.walkTo(path, -1, () => {
    footprints.end();journeyFx.arrive();
    state.walking = false;
    refreshMarks();
  });
}

// ---------------------------------------------------------------- arrival ritual
let paperMesh = null, paperAnim = 0;
const paperBase = new THREE.Vector3();
function paperTexture() {
  const c = document.createElement('canvas'); c.width = 220; c.height = 300;
  const g = c.getContext('2d');
  g.fillStyle = '#e7dcc4'; g.fillRect(0, 0, 220, 300);
  g.strokeStyle = 'rgba(169,138,74,0.92)'; g.lineWidth = 3; g.strokeRect(12, 12, 196, 276);
  g.strokeStyle = 'rgba(74,64,54,0.42)'; g.lineWidth = 1.4;
  for (let y = 60; y < 280; y += 22) { g.beginPath(); g.moveTo(30, y); g.lineTo(190, y); g.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function raisePaper(i) {
  if (paperMesh) { planet.remove(paperMesh); paperMesh.geometry.dispose(); paperMesh.material.dispose(); paperMesh = null; }
  const s = SITES[i];
  const geo = new THREE.PlaneGeometry(0.88, 1.16);
  const mat = new THREE.MeshStandardMaterial({ map: paperTexture(), transparent: true, roughness: 0.95, metalness: 0, side: THREE.DoubleSide });
  paperMesh = new THREE.Mesh(geo, mat);
  const pr = s.frame.r.clone().normalize(), pn = s.frame.n.clone().normalize();
  const pz = new THREE.Vector3().crossVectors(pr, pn).normalize(); // 正交右手基，避免反手矩阵
  const m = new THREE.Matrix4().makeBasis(pr, pn, pz);
  paperMesh.quaternion.setFromRotationMatrix(m);
  paperMesh.rotateX(-0.62); // 正对低机位的相机
  // 放在小人视线的另一侧，别和身体叠在一起
  paperBase.copy(s.n).multiplyScalar(R + 0.02).addScaledVector(s.frame.r, 1.62);
  paperMesh.position.copy(paperBase).addScaledVector(s.n, 0.70);
  paperMesh.castShadow = true;
  planet.add(paperMesh);
  paperAnim = reduceMotion ? 1 : 0;
  paperMesh.scale.set(1, 0.02, 1);
  paperMesh.visible = true;
}

function onArrive(i) {
  state.walking = false;
  state.current = i;
  state.focusCity = i;
  state.focus = 1;
  state.shadowDirty = true;
  raisePaper(i);
  focusSite({ site: SITES[i] }, false);
  rig.offsetTarget = 0.13;
  refreshMarks();
  updateHud();
  const token=++arrivalToken;
  setTimeout(() => {
    if (token!==arrivalToken || state.current !== i || state.walking) return;
    state.cardOpen = true;
    openCard(SITES[i], choice => pass(i,choice));
  }, reduceMotion ? 120 : 520);
}

function pass(i,choice) {
  if(cities.includes(i)){
    if(![0,1,2].includes(choice))return;
    answers.set(i,choice);
  }
  const first = !state.visited.has(i);
  state.cardOpen = false;
  rig.offsetTarget = 0;
  const newlyUnlocked=[];
  if (first) {
    state.visited.add(i);
    state.order.push(i);
    for (const j of RING(i)){if(!state.unlocked.has(j))newlyUnlocked.push(j);state.unlocked.add(j);}
  }
  refreshMarks(newlyUnlocked);
  updateHud();
  if (first) stampLand(i);
  if(state.visited.size===N && answers.size===7){
    clearTimeout(endingTimer);
    lastResult=result(state.visited,answers);
    awardEnding(lastResult);
    endingTimer=setTimeout(()=>reveal(lastResult),first?2700:150);   // 等落印演完再弹结局册
  }
}

// ---------------------------------------------------------------- stamp UI
function stampLand(i) {
  showStampPop(i, SITES[i], state.order.length, { reduceMotion });
}

function updateHud() {
  const n = state.visited.size;
  $('#hudStamps').textContent = `${n} / 12`;
  $('#hudLevel').textContent = n >= N ? '诗路完成' : `第 ${SITES[state.current].level} 关`;
  $('#hudCity').textContent = n >= N ? '十二城已走完' : SITES[state.current].name;
  $('#btnBook').classList.toggle('full', n >= N);
}

function showBook(all) {
  const box = $('#book');
  box.classList.add('open');
  box.setAttribute('aria-hidden','false');
  haltFrames();                        // 面板是静止内容：停渲染，背景不再闪黑
  $('#bookInner').innerHTML = bookPlate(state.order.slice(), [...state.visited], 1254, [...state.unlocked]);
}

function hideBook() {
  const box = $('#book');
  if (!box.classList.contains('open')) return;
  box.classList.remove('open');
  box.setAttribute('aria-hidden','true');
  resumeFrames();
}

let toastT = 0;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('on'), 1800);
}

// ---------------------------------------------------------------- input
// 手势、点击判定照搬原项目：多指 Map、四元数拖拽 + 惯性、双指捏合、滚轮 exp 缩放；
// 抬起时位移 < 6px 算点击：先打地标，再打地形网格 → 点哪走哪。
function walkable(d) {
  if (heightAt(d) < 0.012 || lakeCoords(d).u < 1.08) return false;
  return !SITES.some(s => {
    const front = d.dot(s.n);
    if (front < 0.9) return false;
    const x = Math.atan2(d.dot(s.frame.r), front) * R;
    const z = Math.atan2(d.dot(s.frame.f), front) * R;
    return Math.abs(x) < s.bounds[0] * s.scale + 0.18 && Math.abs(z) < s.bounds[2] * s.scale + 0.18;
  });
}

const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();

function pickCity(x, y) {
  ndc.set((x / viewW()) * 2 - 1, -(y / viewH()) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  const hits = raycaster.intersectObjects(marks.map(m => m.pick), false);
  for (const h of hits) {
    const i = h.object.userData.city;
    const n = SITES[i].n.clone().applyQuaternion(planet.quaternion);
    const p = new THREE.Vector3(); h.object.getWorldPosition(p);
    if (n.dot(camera.position.clone().sub(p).normalize()) > 0.02) return i;
  }
  // 兜底：贴着屏幕上的城名点也算
  let best = -1, bestD = 34;
  const rb = canvas.getBoundingClientRect();
  labels.forEach((el, i) => {
    if (el.style.display === 'none') return;
    const r = el.getBoundingClientRect();
    const d = Math.hypot(r.left + r.width / 2 - rb.left - x, r.top + r.height / 2 - rb.top - y);
    if (d < bestD) { bestD = d; best = i; }
  });
  return best;
}

function onTap(x, y) {
  if(opening)return;
  const city = pickCity(x, y);
  if (city >= 0) { pick(city); return; }
  ndc.set((x / viewW()) * 2 - 1, -(y / viewH()) * 2 + 1);
  raycaster.setFromCamera(ndc, camera);
  const ground = raycaster.intersectObject(terrain.mesh, false)[0];
  if (!ground) return;
  const dir = planet.worldToLocal(ground.point.clone()).normalize();
  if (!walkable(dir)) { toast('这处走不过去，换一块空地'); return; }
  const near = nearestSite(dir);
  if (near.ang < 0.075 && state.unlocked.has(near.i)) { pick(near.i); return; }
  walkToPoint(dir);
}

function zoomBy(factor) {
  if(opening)return;
  rig.idle = 0; rig.vel.set(0, 0);
  rig.autoRotate = false;
  if (rig.mode === 'overview') {
    rig.distTarget = clamp(rig.distTarget * factor, 14, Math.max(64, overviewDistance * 1.35));
  } else {
    rig.distTarget = clamp(rig.distTarget * factor, 3.2, 22);
    if (rig.distTarget >= 22 && factor > 1 && !focus.follow) leaveCity();
  }
}

function leaveCity() {
  if(opening)return;
  arrivalToken++;
  closeCard();
  state.cardOpen = false;
  state.focus = 0;
  if (paperMesh) paperMesh.visible = false;
  goOverview();
}

function goHome() {
  if(opening)return;
  arrivalToken++;
  closeCard();
  state.cardOpen = false;
  state.focus = 0;
  if (paperMesh) paperMesh.visible = false;
  rig.distTarget = overviewDistance;
  goOverview(0);
}

function bindInput() {
  const c = canvas;
  c.addEventListener('pointerdown', e => {
    if (opening || pointers.size >= 2 || (e.pointerType === 'mouse' && e.button !== 0)) return;
    pointers.set(e.pointerId, new THREE.Vector2(e.clientX, e.clientY));
    try { c.setPointerCapture(e.pointerId); } catch (err) {}
    rig.idle = 0; rig.vel.set(0, 0);
    dragging = true; c.classList.add('dragging');
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()]; pinchDistance = a.distanceTo(b); dragMoved = Infinity;
    } else { dragMoved = 0; lastPt.set(e.clientX, e.clientY); }
  });
  c.addEventListener('pointermove', e => {
    rig.idle = 0;
    if (pointers.has(e.pointerId)) {
      pointers.get(e.pointerId).set(e.clientX, e.clientY);
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()], distance = a.distanceTo(b);
        if (distance > 4 && pinchDistance > 4) zoomBy(pinchDistance / distance);
        pinchDistance = distance;
      } else {
        const dx = e.clientX - lastPt.x, dy = e.clientY - lastPt.y;
        dragMoved += Math.abs(dx) + Math.abs(dy);
        applyDrag(dx, dy); rig.vel.set(dx, dy).multiplyScalar(0.5); lastPt.set(e.clientX, e.clientY);
      }
    }
  });
  c.addEventListener('pointerup', e => {
    if (!pointers.delete(e.pointerId)) return;
    if (pointers.size) { lastPt.copy([...pointers.values()][0]); pinchDistance = 0; rig.vel.set(0, 0); return; }
    dragging = false; c.classList.remove('dragging');
    if (dragMoved < 6) {
      const r = c.getBoundingClientRect();
      onTap(e.clientX - r.left, e.clientY - r.top);
    } else if (rig.mode !== 'overview') rig.vel.set(0, 0);
  });
  c.addEventListener('pointercancel', () => {
    pointers.clear(); dragging = false; dragMoved = Infinity; pinchDistance = 0;
    c.classList.remove('dragging'); rig.vel.set(0, 0);
  });
  const onZoomWheel = e => { e.preventDefault(); zoomBy(Math.exp(e.deltaY * 0.0012)); };
  c.addEventListener('wheel', onZoomWheel, { passive: false });

  addEventListener('resize', onResize);
  stage.addEventListener('scroll', () => { stage.scrollLeft = 0; stage.scrollTop = 0; }, { passive: true });
  addEventListener('keydown', e => {
    if(opening||endingOpen())return;
    if (e.key === 'Escape') {
      if ($('#book').classList.contains('open')) hideBook();
      else leaveCity();
    }
    if (e.key === 'h') goHome();
  });
  routeButtons.forEach((button,direction)=>button.addEventListener('click',()=>navigateCity(direction)));
  $('#btnZoomIn').addEventListener('click', () => zoomBy(0.8));
  $('#btnZoomOut').addEventListener('click', () => zoomBy(1.25));
  $('#btnHome').addEventListener('click', goHome);
  $('#btnBook').addEventListener('click', () => showBook(state.visited.size >= N));
  $('#btnEndingBook').addEventListener('click', openEndingBook);
  $('#bookClose').addEventListener('click', hideBook);
  $('#btnReset').addEventListener('click', () => {
    clearTimeout(endingTimer);answers.clear();lastResult=null;
    state.visited.clear(); state.order = []; state.unlocked = new Set([0]); state.cardOpen = false;
    if (footprints) footprints.clear();
    closeCard(); state.current = 0; state.focus = 0; state.focusCity = 0;
    if (paperMesh) paperMesh.visible = false;
    journeyFx.clear();arrivalToken++;state.walking=false;
    marks.forEach(m=>{m.unlockTime=-Infinity;m.pulse.visible=false;});
    labels.forEach(el=>el.classList.remove('newly-unlocked'));
    rig.mode = 'overview'; focus.entry = null; focus.follow=false; rig.offsetTarget = 0;
    rig.distTarget = overviewDistance;
    rig.targetQ.copy(overviewQuaternion(SITES[0], rig.distTarget));
    avatar.walkTo([SITES[0].stand.clone(), SITES[0].stand.clone()], 0, null, true);
    state.shadowDirty = true;
    refreshMarks(); updateHud();
  });
}

function nearestSite(pt) {
  let best = 0, bestA = 9;
  const d = pt.clone().normalize();
  SITES.forEach((s, i) => {
    const a = s.n.angleTo(d);
    if (a < bestA) { bestA = a; best = i; }
  });
  return { i: best, ang: bestA };
}

function onResize() {
  const w = viewW(), h = viewH();
  // 点按钮时浏览器会把 overflow 容器滚一点，这里按回原位
  if (stage.scrollLeft || stage.scrollTop) { stage.scrollLeft = 0; stage.scrollTop = 0; }
  // resize 和 ResizeObserver 可能在尺寸没变时重复触发；不要清空画布。
  if (w <= 0 || h <= 0 || (w === renderWidth && h === renderHeight)) return;
  renderWidth = w; renderHeight = h;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
  overviewDistance = fullPlanetDistance();
  applyRigCamera();
  // 尺寸实际改变后，在同一回调内立即补画，不把空画布留给浏览器合成。
  if (sceneReady) renderScene();
}

// ---------------------------------------------------------------- boot
// 加载进度按实际完成的构建阶段推进；障碍、着色器预热结束前不会显示 100%。
// 较长的构建阶段之间保留一次绘制机会，短步骤合并在一起。
let loadingProgress=0;
function updateLoading(value) {
  const n=Math.min(100,Math.max(loadingProgress,Math.round(value)));
  if (n===loadingProgress) return;
  loadingProgress=n;
  $('#loadingFill').style.width=n+'%';
  $('#loadingPercent').textContent=n+'%';
  $('#loadingTrack').setAttribute('aria-valuenow',String(n));
}
const nextPaint=()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
async function reportLoading(value){updateLoading(value);await nextPaint();}

async function boot() {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  // 人物模型和场景构建并行。先收下错误，等到应用模型时统一报告。
  const avatarAsset = loader.loadAsync('models/planet/avatar_daily.glb').then(
    model => ({ model }),
    error => ({ error }),
  );
  const fast = FAST;
  if (fast) renderer.shadowMap.enabled = false;
  await reportLoading(5);
  terrain = createTerrain(fast ? 40 : (viewW() < 760 ? 74 : 92));
  planet.add(terrain.mesh);
  updateLoading(18);

  water = createWater(terrain);
  planet.add(water.ocean); water.lakes.forEach(l => planet.add(l));
  await reportLoading(25);

  veg = createVegetation();
  planet.add(veg.group);
  meadow = createMeadow(terrain, fast);
  planet.add(meadow.group);
  meadow.group.visible = false;
  await reportLoading(36);

  sky = createSky(renderer);
  sky.update(0, SUN_DIR, pixelRatio);
  scene.background = sky.background;
  scene.add(sky.group);

  clouds = createClouds();
  planet.add(clouds.group);

  await reportLoading(42);
  landmarks = createLandmarks(planet);
  buildMarks();
  let completedCities=0;
  const mods=await Promise.all(SITES.map(async s=>{
    try {const m=await BUILDERS[s.id]();return await m.build();}
    catch {return null;}
    finally {updateLoading(42+22*(++completedCities/SITES.length));}
  }));
  mods.forEach((built, i) => {
    if (!built) return;
    const root = built.group || built;
    landmarks.setModel(landmarks.entries[i], root, built.update || null);
  });

  updateLoading(65);
  const { model, error } = await avatarAsset;
  if (error) throw error;
  updateLoading(78);
  const head = extractHead(model.scene, renderer);
  avatar = createAvatar(planet, head, renderer);
  avatar.placeAt(SITES[0].stand);
  updateLoading(84);

  const canPrint=d=>heightAt(d)>=.012&&lakeCoords(d).u>=1.08;
  footprints = createFootprints(planet, { R, heightAt, buildPath, sites: SITES, canPrint });
  journeyFx = createJourneyEffects(planet,{R,heightAt,reduceMotion,canPrint});
  labels = buildLabels();
  refreshMarks();
  updateHud();

  // 在实际首帧机位预编译，人物已经穿上开场套装。
  onResize();
  rig.planetQ.copy(overviewQuaternion(SITES[0], rig.distTarget));
  rig.targetQ.copy(rig.planetQ);
  for (let k = 0; k < 4; k++) updateRig(0.5);
  startOpening();
  avatar.update(0, 0);
  planet.updateWorldMatrix(true, false);
  water.update(0, SUN_DIR, planet);
  clouds.update(0, camera);
  meadow.group.visible = camera.position.length() < R + 25;
  if (meadow.group.visible) meadow.update(0, camera, planet);
  updateLoading(89);
  if (renderer.compileAsync) await renderer.compileAsync(scene, camera);
  else renderer.compile(scene, camera);
  updateLoading(98);
  onResize();
  renderer.shadowMap.needsUpdate = true;
  renderScene();
  sceneReady = true;
  bindInput();
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(onResize).observe(stage);
  updateLoading(100);
  if (opening) opening.start = performance.now() + 800;
  updateCityNav();
  $('#loading').classList.add('done');
  $('#loading').setAttribute('aria-hidden','true');
  last=performance.now();
  scheduleFrame();
}

// ---------------------------------------------------------------- loop
let last = performance.now();
// 集章册打开时暂停后台动画，且始终只保留一个待执行的渲染帧。
let halted = false, frameId = null;
function scheduleFrame() {
  if (!halted && frameId === null) frameId = requestAnimationFrame(frame);
}
function haltFrames() {
  if (halted) return;
  halted = true;
  if (frameId !== null) {
    cancelAnimationFrame(frameId);
    frameId = null;
  }
  renderScene();
}
function resumeFrames() {
  if (!halted) return;
  halted = false;
  last = performance.now();
  scheduleFrame();
}
function bookVisible() { return $('#book').classList.contains('open'); }
function frame(now) {
  frameId = null;
  if (halted) return;
  scheduleFrame();
  const rawDt = (now - last) / 1000;
  last = now;
  const dt = Math.min(rawDt, FAST ? 0.6 : 0.1);
  state.time += dt;
  const time = state.time;

  // 相机：原版 rig，星球自己转、相机滑行
  if(opening)updateOpening(now);else updateRig(dt);
  state.focus = rig.mode === 'focus' ? 1 : 0;

  // 小人
  avatar.update(dt, time);
  if(state.walking)footprints.advance(avatar.state.pathPos);
  footprints.tick(now);

  // 诗笺升起
  if (paperMesh && paperAnim < 1) {
    paperAnim = Math.min(1, paperAnim + dt * 1.9);
    const e = 1 - Math.pow(1 - paperAnim, 3);
    paperMesh.scale.set(1, 0.02 + e * 0.98, 1);
    paperMesh.position.copy(paperBase).addScaledVector(SITES[state.current].n, 0.06 + e * 0.64);
    paperMesh.material.opacity = e;
  }

  // 地标状态、目的地落点与前方引导脚印
  if (landmarks) landmarks.update(time, dt);
  updateMarks(time);
  journeyFx.update(dt, avatar.state.pathPos, rig.dist/24);

  governor(rawDt);

  // 海、星空、云、植被
  water.update(time, SUN_DIR, planet);
  sky.update(time, SUN_DIR, pixelRatio);
  clouds.update(time, camera);
  meadow.group.visible = camera.position.length() < R + 25;
  if (meadow.group.visible) meadow.update(time,camera,planet);
  if (veg) {
    if (veg.uTime && typeof veg.uTime === 'object' && 'value' in veg.uTime) veg.uTime.value = time;
    else if (typeof veg.uTime === 'number') veg.uTime = time;
  }
  if (terrain && terrain.uniforms && terrain.uniforms.uTime) terrain.uniforms.uTime.value = time;

  // 阴影只在需要时重算：小人走动、状态变化（落印、重置、诗笺等）、星球转动，
  // 或阴影框挪过整整一格纹素。静止不动时一次都不重算，跑起来仍然省。
  const sunMoved = sun.target.position.distanceToSquared(shadowLook) > 1e-12;
  const planetTurned = Math.abs(Math.abs(planet.quaternion.dot(shadowQuat)) - 1) > 2e-10;
  if (state.walking || state.shadowDirty || sunMoved || planetTurned) {
    renderer.shadowMap.needsUpdate = true; state.shadowDirty = false;
    shadowLook.copy(sun.target.position); shadowQuat.copy(planet.quaternion);
  }

  updateLabels();
  updateCityNav();
  renderScene();
  state.frames = (state.frames || 0) + 1;
}


boot().catch(err => {
  console.error(err);
  const n = $('#loadingText');
  $('#loading').classList.add('failed');
  if(n)n.textContent='加载失败，请通过本地 HTTP 服务打开网页并刷新。';
});
