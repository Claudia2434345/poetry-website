// 球面上的两点路径：把 A 到 B 的大圆弧轻微偏一点，两头严格落在两端。
// 主程序、脚印、连线都用同一份实现，避免三处各写一套参数。
import * as THREE from 'three';
import { moveAlong } from './planet-surface.js';

export function buildPath(from, to, bend = 0.12, steps = 36) {
  const a = from.clone().normalize(), b = to.clone().normalize();
  const ang = a.angleTo(b);
  if (ang < 1e-3) return [a.clone(), b.clone()];
  const axis = new THREE.Vector3().crossVectors(a, b).normalize();
  const side = new THREE.Vector3().crossVectors(axis, a).normalize();
  const t = b.clone().addScaledVector(a, -b.dot(a)).normalize();
  const tBend = t.clone().addScaledVector(side, bend).normalize();
  const out = [];
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const straight = moveAlong(a, t, ang * u);
    const bent = moveAlong(a, tBend, ang * u);
    const w = Math.sin(u * Math.PI) * 0.6;
    out.push(straight.clone().lerp(bent, w).normalize());
  }
  out[out.length - 1].copy(b);
  return out;
}
