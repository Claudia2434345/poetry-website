// Shared modelling kit for code-built landmarks (no external GLB).
// Conventions: model units, base at y = 0, front faces +Z, the landmark's half extents are given in data.js "bounds".
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { NOISE_GLSL, BUMP_GLSL } from '../planet-shading.js';

// ---------- materials ----------
const matCache = new Map();

// ---------- procedural surface detail ----------
// mat(color, { detail }) adds a triplanar / cylindrical / roof-slope pattern in the landmark's own
// model space (merged geometry is in root-local units, so the scale is the same on every building):
//   stone  ashlar courses      brick  small bricks with lime mortar     plaster  blotchy render
//   tile   overlapping clay    slate  staggered slates                 timber   grain
//   copper verdigris patina    paper  fibres and ruled lines
// Options: cyl: [cx, cz, r] maps around a vertical axis (round towers); rvar: true uses the local radius
// (cone roofs). Patterns fade out with distance before they can alias.
const DETAIL = { stone: 1, brick: 2, plaster: 3, tile: 4, slate: 5, timber: 6, copper: 7, paper: 8 };
const DETAIL_PARS = /* glsl */`
varying vec3 vDPos; varying vec3 vDNrm; uniform vec3 uCyl;
${NOISE_GLSL}
${BUMP_GLSL}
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
`;
const DETAIL_COLOR = /* glsl */`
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
`;
const DETAIL_NORMAL = /* glsl */`
{
  float dS = length(fwidth(vViewPosition)) / dPx;
  normal = pBump(-vViewPosition, normal, vec2(dFdx(dH), dFdy(dH)) * dS * 1.4, faceDirection);
}
`;
function addDetail(m, { detail, cyl, rvar }) {
  const type = DETAIL[detail] || 0;
  if (!type) return m;
  const map = cyl ? 1 : (type === 4 || type === 5 ? 2 : 0);
  const uCyl = { value: new THREE.Vector3(cyl?.[0] || 0, cyl?.[1] || 0, cyl?.[2] || 0.15) };
  m.defines = { ...(m.defines || {}), DETAIL: type, DMAP: map, DRVAR: rvar ? 1 : 0 };
  m.userData.shaderKey = `detail|${type}|${map}|${rvar ? 1 : 0}`;
  m.onBeforeCompile = sh => {
    sh.uniforms.uCyl = uCyl;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vDPos; varying vec3 vDNrm;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvDPos = position; vDNrm = normal;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\n' + DETAIL_PARS)
      .replace('#include <color_fragment>', '#include <color_fragment>\n' + DETAIL_COLOR)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor * dRough, 0.05, 1.0);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + DETAIL_NORMAL);
  };
  return m;
}

/** Clay / soft-vinyl look by default. Same arguments return the same shared material. */
export function mat(color, o = {}) {
  const key = String(color) + JSON.stringify(o, (k, v) => (v && v.isTexture ? v.uuid : v));
  if (!matCache.has(key)) {
    const { detail, cyl, rvar, ...rest } = o;
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0, ...rest });
    if (detail) addDetail(m, { detail, cyl, rvar });
    matCache.set(key, m);
  }
  return matCache.get(key);
}
/** Glossy lacquer / glaze (uses clearcoat). */
export function gloss(color, o = {}) {
  const key = 'gloss' + String(color) + JSON.stringify(o, (k, v) => (v && v.isTexture ? v.uuid : v));
  if (!matCache.has(key)) matCache.set(key, new THREE.MeshPhysicalMaterial({ color, roughness: 0.32, metalness: 0, clearcoat: 0.8, clearcoatRoughness: 0.25, ...o }));
  return matCache.get(key);
}
/** Self-lit parts: bulbs, screens, lanterns, crystal cores. */
export function glow(color, intensity = 1.6, o = {}) { return mat(color, { emissive: color, emissiveIntensity: intensity, roughness: 0.4, ...o }); }
/** Metal trim (gold, brass, steel). */
export function metal(color, rough = 0.32) { return mat(color, { metalness: 0.85, roughness: rough }); }

// ---------- geometry ----------
export const G = {
  box: (w, h, d, r = 0.01, seg = 3) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, Math.min(w, h, d) / 2 - 1e-4)),
  cyl: (rTop, rBot, h, seg = 24, open = false) => new THREE.CylinderGeometry(rTop, rBot, h, seg, 1, open),
  sphere: (r, ws = 24, hs = 16) => new THREE.SphereGeometry(r, ws, hs),
  capsule: (r, len, cap = 6, radial = 16) => new THREE.CapsuleGeometry(r, len, cap, radial),
  torus: (r, tube, rs = 10, ts = 32, arc = Math.PI * 2) => new THREE.TorusGeometry(r, tube, rs, ts, arc),
  cone: (r, h, seg = 24) => new THREE.ConeGeometry(r, h, seg),
  /** points: [[radius, y], ...] from bottom to top */
  lathe: (points, seg = 32) => new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), seg),
  /** rounded extrusion of a 2D shape (THREE.Shape) */
  extrude: (shape, depth, bevel = 0.006, seg = 3) => new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: seg, curveSegments: 16 }),
  tube: (points, r, seg = 48, radial = 8, closed = false) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p => Array.isArray(p) ? new THREE.Vector3(...p) : p), closed), seg, r, radial, closed),
};
/** Rounded rectangle 2D shape centred at the origin. */
export function roundRect(w, h, r) {
  const s = new THREE.Shape(); const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/** Create a mesh and optionally parent it. pos/rot/scale are arrays. */
export function mesh(geometry, material, { pos, rot, scale, parent, name, dynamic } = {}) {
  const m = new THREE.Mesh(geometry, material);
  if (pos) m.position.set(...pos);
  if (rot) m.rotation.set(...rot);
  if (scale) Array.isArray(scale) ? m.scale.set(...scale) : m.scale.setScalar(scale);
  if (name) m.name = name;
  if (dynamic) m.userData.dynamic = true;
  if (parent) parent.add(m);
  return m;
}
export function group(parent, { pos, rot, scale, name, dynamic } = {}) {
  const g = new THREE.Group();
  if (pos) g.position.set(...pos);
  if (rot) g.rotation.set(...rot);
  if (scale) Array.isArray(scale) ? g.scale.set(...scale) : g.scale.setScalar(scale);
  if (name) g.name = name;
  if (dynamic) g.userData.dynamic = true;
  if (parent) parent.add(g);
  return g;
}

// ---------- textures ----------
/** Canvas texture: draw(ctx, w, h). Colour textures are sRGB, wrapping repeat, anisotropic. */
export function canvasTexture(w, h, draw, { repeat = [1, 1], srgb = true } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); t.anisotropy = 8;
  return t;
}
let glowTex = null;
/** Soft additive halo sprite (for bulbs, lanterns, screens). */
export function glowSprite(color = 0xffc070, size = 0.08, opacity = 0.9) {
  if (!glowTex) glowTex = canvasTexture(64, 64, (g) => {
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.25, 'rgba(255,255,255,0.55)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
  });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity }));
  s.scale.setScalar(size); s.userData.dynamic = true;
  return s;
}

// ---------- finishing ----------
function prepGeometry(g) {
  g = g.clone();
  for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
  if (!g.attributes.normal) g.computeVertexNormals();
  if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
  if (!g.index) { const n = g.attributes.position.count; const idx = new (n > 65535 ? Uint32Array : Uint16Array)(n); for (let i = 0; i < n; i++) idx[i] = i; g.setIndex(new THREE.BufferAttribute(idx, 1)); }
  g.morphAttributes = {};
  return g;
}
const isDynamic = o => { for (let p = o; p; p = p.parent) if (p.userData && p.userData.dynamic) return true; return false; };
/**
 * Merge every static mesh that shares a material into one mesh (few draw calls), enable shadows.
 * Objects flagged userData.dynamic (or inside a dynamic group), sprites, lights and instanced meshes are kept as-is.
 */
export function finalize(root, { castShadow = true } = {}) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const buckets = new Map(); const remove = [];
  root.traverse(o => {
    if (!o.isMesh || o.isInstancedMesh || isDynamic(o) || Array.isArray(o.material)) return;
    const m = o.material;
    if (!buckets.has(m)) buckets.set(m, []);
    const g = prepGeometry(o.geometry);
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
    buckets.get(m).push(g); remove.push(o);
  });
  for (const o of remove) o.parent.remove(o);
  // 合并后留下的空分组（窗、门洞等的容器）没用了，清掉
  const prune = [];
  root.traverse(o => {
    if (o !== root && !o.isMesh && !o.isLight && !o.isSprite && !o.isPoints && o.children.length === 0 && !isDynamic(o)) prune.push(o);
  });
  for (const o of prune) o.parent.remove(o);
  for (const [m, list] of buckets) {
    const merged = mergeGeometries(list, false);
    const mm = new THREE.Mesh(merged, m); mm.name = 'merged';
    root.add(mm);
  }
  root.traverse(o => { if (o.isMesh) { o.castShadow = castShadow && !(o.material && o.material.transparent); o.receiveShadow = true; } });
  return root;
}
export function stats(root) {
  let tris = 0, meshes = 0; const mats = new Set();
  root.traverse(o => { if (o.isMesh) { meshes++; mats.add(o.material); const g = o.geometry; tris += (g.index ? g.index.count : g.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1); } });
  return { tris: Math.round(tris), meshes, materials: mats.size };
}
