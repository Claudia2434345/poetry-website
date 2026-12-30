import * as THREE from 'three';
import { R, SITES, heightAt, lakeCoords, PATH_HASH, angleBetween, reliefAt, shoreMargin } from './planet-surface.js';
import { createNoise3D, smoothstep, clamp } from './noise.js';
import { NOISE_GLSL, BUMP_GLSL } from './planet-shading.js';

const nTint = createNoise3D(71);
const C = hex => new THREE.Color(hex);
// 草地以暖苔绿为主，浅草尖与阴坡分别偏黄绿和深橄榄绿。
const PAL = {
  deep: C(0x387A94), shelf: C(0x60ADC2), shallow: C(0xA2C9CA), wetSand: C(0xBA8971), sand: C(0xD19B6B),
  grassA: C(0xA1B16A), grassB: C(0x849649), grassC: C(0x647944), hill: C(0x556842),
  rock: C(0xb9b0a2), path: C(0xC69E6B), plaza: C(0xE5C497), paving: C(0xBEA696), lakeBed: C(0x90BFC2),
  dryGrass: C(0xB4A269),
};

// 二十面体球（带索引）。顶点位置与 THREE.IcosahedronGeometry(1, detail) 逐个相同（同一套插值），
// 但直接建索引表，省掉了「先摊成 50 万非索引顶点、再 mergeVertices 焊接」的慢路径。
const ICO_T = (1 + Math.sqrt(5)) / 2;
const ICO_V = [-1, ICO_T, 0, 1, ICO_T, 0, -1, -ICO_T, 0, 1, -ICO_T, 0, 0, -1, ICO_T, 0, 1, ICO_T,
  0, -1, -ICO_T, 0, 1, -ICO_T, ICO_T, 0, -1, ICO_T, 0, 1, -ICO_T, 0, -1, -ICO_T, 0, 1];
const ICO_I = [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8,
  3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1];
export function indexedIcosphere(detail = 1) {
  const r = detail + 1;
  const positions = [], indices = [], table = new Map();
  const vid = (x, y, z) => {
    // 与 BufferGeometryUtils.mergeVertices(…, 1e-5) 完全相同的取整键（~~(v*1e5+0.5)）
    const k = ~~(x * 1e5 + 0.5) + ',' + ~~(y * 1e5 + 0.5) + ',' + ~~(z * 1e5 + 0.5);
    let id = table.get(k);
    if (id === undefined) { id = positions.length / 3; table.set(k, id); positions.push(x, y, z); }
    return id;
  };
  for (let f = 0; f < ICO_I.length; f += 3) {
    const A = ICO_I[f] * 3, B = ICO_I[f + 1] * 3, C = ICO_I[f + 2] * 3;
    const ax = ICO_V[A], ay = ICO_V[A + 1], az = ICO_V[A + 2];
    const bx = ICO_V[B], by = ICO_V[B + 1], bz = ICO_V[B + 2];
    const cx = ICO_V[C], cy = ICO_V[C + 1], cz = ICO_V[C + 2];
    const grid = [];
    for (let i = 0; i <= r; i++) {
      const s = i / r, l = r - i;
      const aix = ax + (cx - ax) * s, aiy = ay + (cy - ay) * s, aiz = az + (cz - az) * s;
      const oix = bx + (cx - bx) * s, oiy = by + (cy - by) * s, oiz = bz + (cz - bz) * s;
      const row = [];
      for (let t = 0; t <= l; t++) {
        const k = l ? t / l : 0;   // i === r 时这一行只剩角点 c 本身
        let x = aix + (oix - aix) * k, y = aiy + (oiy - aiy) * k, z = aiz + (oiz - aiz) * k;
        const inv = 1 / (Math.sqrt(x * x + y * y + z * z) || 1);   // 与 Vector3.normalize() 相同的倒数乘法
        // 先落到 float32 再取键：顶点最终存进 Float32Array，和 mergeVertices 读到的值一致
        row.push(vid(Math.fround(x * inv), Math.fround(y * inv), Math.fround(z * inv)));
      }
      grid.push(row);
    }
    for (let i = 0; i < r; i++) for (let e = 0; e < 2 * (r - i) - 1; e++) {
      const n = e >> 1;
      if (e % 2 === 0) indices.push(grid[i][n + 1], grid[i + 1][n], grid[i][n]);
      else indices.push(grid[i][n + 1], grid[i + 1][n + 1], grid[i + 1][n]);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));
  geo.setIndex(indices);
  return geo;
}

export function createTerrain(detail = 92) {
  const geo = indexedIcosphere(detail);
  const pos = geo.attributes.position;
  const count = pos.count;
  const heights = new Float32Array(count);
  const d = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    d.fromBufferAttribute(pos, i).normalize();
    const h = heightAt(d);
    heights[i] = h;
    pos.setXYZ(i, d.x * (R + h), d.y * (R + h), d.z * (R + h));
  }
  geo.computeVertexNormals();
  const nrm = geo.attributes.normal;
  const colors = new Float32Array(count * 3);
  // aField: x = footpath, y = sand, z = paved plaza, w = rock. Thresholds are applied per fragment,
  // so borders stay crisp instead of dissolving into the vertex-colour gradient.
  const field = new Float32Array(count * 4);
  const wet = new Float32Array(count);
  const col = new THREE.Color(), n = new THREE.Vector3();
  const plazas = SITES.map(site => ({ site, cosLimit: Math.cos(site.core + 0.02) }));
  for (let i = 0; i < count; i++) {
    d.fromBufferAttribute(pos, i).normalize();
    n.fromBufferAttribute(nrm, i);
    const h = heights[i];
    const slope = 1 - clamp(n.dot(d), 0, 1);
    const t1 = nTint(d.x * 1.05, d.y * 1.05, d.z * 1.05), t2 = nTint(d.x * 4 + 5, d.y * 4, d.z * 4);
    const margin = shoreMargin(d); // how far above the shoreline this point sits
    const lk = lakeCoords(d);
    let fPath = 0, fSand = 0, fPlaza = 0, fRock = 0, fWet = 0;
    if (h < 0) {
      col.copy(PAL.shallow).lerp(PAL.shelf, smoothstep(0.02, 0.35, -h)).lerp(PAL.deep, smoothstep(0.3, 1.2, -h));
      fWet = 1 - smoothstep(-0.02, 0.0, h);
    } else {
      // Three related greens form broad connected meadows with soft boundaries.
      col.copy(PAL.grassB)
        .lerp(PAL.grassA, smoothstep(-0.02, 0.40, t1) * 0.75)
        .lerp(PAL.grassC, (1 - smoothstep(-0.42, -0.12, t1)) * 0.5);
      col.lerp(PAL.hill, smoothstep(0.65, 1.35, h) * 0.20);
      if (h > 0.1) {
        const dry = smoothstep(0.35, 0.65, nTint(d.x * 1.1 + 11, d.y * 1.1, d.z * 1.1 - 6))
          * (1 - smoothstep(0.35, 0.7, reliefAt(d)));
        col.lerp(PAL.dryGrass, dry * 0.12);
      }
      // beach is a narrow band measured from the shoreline, so flat inland ground stays green
      fSand = 1 - smoothstep(0.012, 0.05, margin + 0.008 * t2);
      fWet = 1 - smoothstep(0.0, 0.014, margin);
      fRock = smoothstep(0.2, 0.42, slope) * 0.85;
    }
    // lake bed and muddy, reedy bank
    if (lk.u < 1.6) {
      if (lk.u < 1) col.copy(PAL.lakeBed).lerp(PAL.shelf, smoothstep(0.6, 0.0, lk.u) * 0.45);
      else { // sandy lake beach
        fSand = Math.max(fSand, 1 - smoothstep(1.08, 1.42, lk.u));
        fWet = Math.max(fWet, 1 - smoothstep(1.0, 1.1, lk.u));
        fRock = 0;
      }
    }
    // footpaths
    if (h > 0.02) {
      const near = PATH_HASH.nearest(d, 0.05);
      if (near.item) fPath = 1 - smoothstep(0.008, 0.032 + 0.004 * t2, near.dist);
    }
    // plazas under the props, paved foundations under buildings
    for (const { site: s, cosLimit } of plazas) {
      if (d.dot(s.n) < cosLimit) continue;
      const a = angleBetween(d, s.n);
      if (a < s.core + 0.02) {
        const w = 1 - smoothstep(s.core - 0.03, s.core + 0.015, a);
        if (s.kind === 'building') fPlaza = Math.max(fPlaza, w);
        else col.lerp(PAL.plaza, w * 0.9);
      }
    }
    colors.set([col.r, col.g, col.b], i * 3);
    field.set([fPath, fSand, fPlaza, fRock], i * 4);
    wet[i] = fWet;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('aField', new THREE.BufferAttribute(field, 4));
  geo.setAttribute('aWet', new THREE.BufferAttribute(wet, 1));
  geo.computeBoundingSphere();

  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0, envMapIntensity: 0.35 });
  const uniforms = {
    uTime: { value: 0 },
    uPath: { value: PAL.path }, uSand: { value: PAL.sand }, uWetSand: { value: PAL.wetSand },
    uRock: { value: PAL.rock }, uPaving: { value: PAL.paving },
  };
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
attribute vec4 aField; attribute float aWet; varying vec3 vObjPos; varying vec4 vField; varying float vWet; varying float vN1;
${NOISE_GLSL}`)
      // 最大尺度的那层噪声（草色的大片明暗）逐顶点算就够，省掉每像素一次三维噪声
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvObjPos = position; vField = aField; vWet = aWet; vN1 = pNoise3(position*2.7);');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec3 vObjPos; varying vec4 vField; varying float vWet; varying float vN1;
uniform float uTime; uniform vec3 uPath; uniform vec3 uSand; uniform vec3 uWetSand; uniform vec3 uRock; uniform vec3 uPaving;
${NOISE_GLSL}
${BUMP_GLSL}
`)
      .replace('#include <color_fragment>', `#include <color_fragment>
float tHgt = length(vObjPos) - ${R.toFixed(1)};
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
`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{
  float tH = (tN3 - 0.5)*0.9*tF3 + (tN4 - 0.5)*0.55*tF4;
  tH += tPath * (tN4 - 0.5)*0.9*tF4;
  tH += pavingRelief*0.7 - tRim * 0.35;
  vec2 tDH = vec2(dFdx(tH), dFdy(tH)) * (2.2 * 0.006 / tPx);
  normal = pBump(-vViewPosition, normal, tDH, faceDirection);
}
`)
      // 星球表面的一层柔光：整体微微提亮，掠射角（球缘）再软软地亮一点。
      // 用的是草色本身加一点暖白，所以是绿地上的柔光，而不是绕着星球的蓝色光圈。
      .replace('#include <opaque_fragment>', `{
  vec3 tView = normalize(vViewPosition);
  float tRimS = pow(1.0 - clamp(dot(normal, tView), 0.0, 1.0), 2.2);
  outgoingLight += diffuseColor.rgb * vec3(1.04, 1.0, 0.86) * (0.030 + 0.085 * tRimS);
}
#include <opaque_fragment>`);
  };
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.name = 'terrain';
  return { mesh, uniforms, heights };
}
