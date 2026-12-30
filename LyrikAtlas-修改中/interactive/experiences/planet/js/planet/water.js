import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { R, LAKES, LAKE_LEVEL, heightAt, lakeCoords, moveAlong } from './planet-surface.js';
import { NOISE_GLSL } from './planet-shading.js';

// Shading follows the open-source three.js Water.js approach (MIT): several scrolled samples of a
// tiling normal map, Fresnel sky reflection and a tight sun glint. Here the samples are triplanar
// so they flow seamlessly around a sphere, swells are gentle Gerstner-style sums, and the shoreline
// fades through animated foam using per-vertex water depth.

function makeWaterNormals(size = 512) {
  // periodic value noise -> tiling height field -> normal map
  const heights = new Float32Array(size * size);
  const sum = new Float64Array(heights.length);
  for (let period = 8, amplitude = 1; period <= 128; period *= 2, amplitude *= 0.5) {
    // The lattice is periodic. Hash each lattice corner once per octave.
    const lattice = new Float64Array(period * period);
    for (let y = 0; y < period; y++) for (let x = 0; x < period; x++) {
      const hash = Math.sin(x * 127.1 + y * 311.7 + period * 17.3) * 43758.5453;
      lattice[y * period + x] = hash - Math.floor(hash);
    }
    const corners = new Uint16Array(size);
    const weights = new Float64Array(size);
    for (let i = 0; i < size; i++) {
      const sample = i / size * period;
      corners[i] = Math.floor(sample);
      const fraction = sample - corners[i];
      weights[i] = fraction * fraction * (3 - 2 * fraction);
    }
    for (let y = 0; y < size; y++) {
      const row = corners[y] * period;
      const nextRow = ((corners[y] + 1) % period) * period;
      const v = weights[y];
      for (let x = 0; x < size; x++) {
        const column = corners[x], nextColumn = (column + 1) % period;
        const u = weights[x];
        const a = lattice[row + column], b = lattice[row + nextColumn];
        const c = lattice[nextRow + column], d = lattice[nextRow + nextColumn];
        sum[y * size + x] += amplitude * (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v);
      }
    }
  }
  heights.set(sum);
  const data = new Uint8Array(size * size * 4);
  const k = 2.2;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const l = heights[y * size + ((x - 1 + size) % size)], r = heights[y * size + ((x + 1) % size)];
    const dn = heights[((y - 1 + size) % size) * size + x], up = heights[((y + 1) % size) * size + x];
    let nx = (l - r) * k, ny = (dn - up) * k, nz = 1; const len = Math.hypot(nx, ny, nz);
    nx /= len; ny /= len; nz /= len;
    const i = (y * size + x) * 4;
    data[i] = (nx * 0.5 + 0.5) * 255; data[i + 1] = (ny * 0.5 + 0.5) * 255; data[i + 2] = (nz * 0.5 + 0.5) * 255; data[i + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter; tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

const vertexShader = /* glsl */`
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
}`;

const fragmentShader = /* glsl */`
uniform float uTime; uniform sampler2D uNormals; uniform vec3 uSunDir; uniform vec3 uSunColor;
uniform vec3 uShallow; uniform vec3 uDeep; uniform vec3 uSkyLow; uniform vec3 uSkyHigh;
uniform float uDepthScale; uniform float uFlow; uniform mat3 uObjToWorld;
varying vec3 vObjPos; varying vec3 vWorldPos; varying vec3 vNormalW; varying float vDepth;
#include <common>
${NOISE_GLSL}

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
}`;

function waterMaterial(normals, opts) {
  return new THREE.ShaderMaterial({
    vertexShader, fragmentShader, transparent: true, depthWrite: false,
    uniforms: {
      uTime: { value: 0 }, uNormals: { value: normals }, uSunDir: { value: new THREE.Vector3(0, 1, 0) },
      uSunColor: { value: new THREE.Color(0xFFF1DA) },
      uShallow: { value: new THREE.Color(opts.shallow) }, uDeep: { value: new THREE.Color(opts.deep) },
      uSkyLow: { value: new THREE.Color(0xC4E8F3) }, uSkyHigh: { value: new THREE.Color(0x649FBB) },
      uAmp: { value: opts.amp }, uDepthScale: { value: opts.depthScale }, uFlow: { value: opts.flow },
      uObjToWorld: { value: new THREE.Matrix3() },
    },
  });
}

function filterTriangles(geo, keep) {
  const idx = geo.index.array; const out = [];
  for (let i = 0; i < idx.length; i += 3) if (keep(idx[i], idx[i + 1], idx[i + 2])) out.push(idx[i], idx[i + 1], idx[i + 2]);
  geo.setIndex(out);
  return geo;
}

export function createWater(terrain) {
  const normals = makeWaterNormals();
  // ocean shell built on the terrain's own vertices, so heights are reused and the shoreline matches exactly
  const geo = new THREE.BufferGeometry();
  const tpos = terrain.mesh.geometry.attributes.position;
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(tpos.array), 3));
  geo.setIndex(new THREE.BufferAttribute(terrain.mesh.geometry.index.array.slice(), 1));
  const pos = geo.attributes.position; const depth = new Float32Array(pos.count); const d = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    d.fromBufferAttribute(pos, i).normalize();
    const h = terrain.heights[i];
    const lk = lakeCoords(d);
    depth[i] = lk.u < 2.2 ? Math.min(-h, -0.2) : -h; // never let the sea leak into the lake basin
    pos.setXYZ(i, d.x * R, d.y * R, d.z * R);
  }
  geo.setAttribute('depth', new THREE.BufferAttribute(depth, 1));
  filterTriangles(geo, (a, b, c) => Math.max(depth[a], depth[b], depth[c]) > -0.06);
  const oceanMat = waterMaterial(normals, { shallow: 0x90DCE9, deep: 0x398EAA, amp: 0.05, depthScale: 1.0, flow: 1.0 });
  const ocean = new THREE.Mesh(geo, oceanMat);
  ocean.name = 'ocean'; ocean.renderOrder = 2;

  // lakes: a polar patch per lake on the lake level, gentler and greener
  const lakeMat = waterMaterial(normals, { shallow: 0x99DFE5, deep: 0x539EB9, amp: 0.012, depthScale: 3.2, flow: 0.6 });
  const lakes = LAKES.map((L, k) => {
    const rings = 28, segs = 112, maxA = L.base * 1.9;
    const lp = [], ld = [], li = [];
    const { c, frame } = L;
    for (let r = 0; r <= rings; r++) for (let s = 0; s < segs; s++) {
      const a = maxA * Math.pow(r / rings, 0.9), phi = s / segs * Math.PI * 2;
      const t = frame.r.clone().multiplyScalar(Math.cos(phi)).addScaledVector(frame.f, Math.sin(phi));
      const dir = r === 0 ? c.clone() : moveAlong(c, t, a);
      lp.push(dir.x * (R + LAKE_LEVEL), dir.y * (R + LAKE_LEVEL), dir.z * (R + LAKE_LEVEL));
      ld.push(LAKE_LEVEL - heightAt(dir));
    }
    for (let r = 0; r < rings; r++) for (let s = 0; s < segs; s++) {
      const a = r * segs + s, b = r * segs + (s + 1) % segs, c2 = (r + 1) * segs + s, d2 = (r + 1) * segs + (s + 1) % segs;
      li.push(a, c2, b, b, c2, d2);
    }
    const lgeo = new THREE.BufferGeometry();
    lgeo.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3));
    lgeo.setAttribute('depth', new THREE.Float32BufferAttribute(ld, 1));
    lgeo.setIndex(li);
    filterTriangles(lgeo, (a, b, c3) => Math.max(ld[a], ld[b], ld[c3]) > -0.05);
    const lake = new THREE.Mesh(lgeo, lakeMat);
    lake.name = 'lake-' + k; lake.renderOrder = 2;
    return lake;
  });

  const mats = [oceanMat, lakeMat];
  return {
    ocean, lakes,
    update(time, sunDirWorld, planet) {
      const m3 = new THREE.Matrix3().setFromMatrix4(planet.matrixWorld);
      for (const m of mats) { m.uniforms.uTime.value = time; m.uniforms.uSunDir.value.copy(sunDirWorld); m.uniforms.uObjToWorld.value.copy(m3); }
    },
  };
}