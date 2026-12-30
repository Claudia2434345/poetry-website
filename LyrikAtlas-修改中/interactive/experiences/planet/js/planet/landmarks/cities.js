// 十二座城的「应有的东西」：德意志城市的教堂尖顶、桥、塔、城门、书塔。
// 全部代码拼装，无外部模型。约定：底面 y=0，正面朝 +Z，单位高度 1.0、半宽 0.35，
// 再由 fit() 按 data.js 里每个槽位的 bounds 拉伸，落到原来的地基范围内。
import * as THREE from 'three';
import { G, mat, glow, metal, mesh, group, canvasTexture, glowSprite, finalize } from './kit.js';

const PI = Math.PI;

// ---------------------------------------------------------------- 共用料
const M = {
  sand: mat(0xd9c6a8, { roughness: 0.9, detail: 'stone' }),          // 砂岩
  sandDark: mat(0xbfa989, { roughness: 0.92, detail: 'stone' }),
  redSand: mat(0xb87a5e, { roughness: 0.88, detail: 'stone' }),      // 红砂岩（法兰克福）
  brick: mat(0xa5634a, { roughness: 0.92, detail: 'brick' }),        // 砖
  plaster: mat(0xefe6d4, { roughness: 0.94, detail: 'plaster' }),    // 灰泥墙
  timber: mat(0x6b4a34, { roughness: 0.9, detail: 'timber' }),       // 木架
  slate: mat(0x555a5c, { roughness: 0.8, detail: 'slate' }),         // 石板瓦
  tile: mat(0xa9563f, { roughness: 0.86, detail: 'tile' }),          // 红瓦
  copper: mat(0x6f9c86, { roughness: 0.62, metalness: 0.25, detail: 'copper' }), // 铜绿
  gold: metal(0xb08a42, 0.35),
  dark: mat(0x2f2721, { roughness: 0.95 }),                         // 门洞/窗洞
  white: mat(0xf1ece0, { roughness: 0.9, detail: 'plaster' }),       // 灯塔白
  glass: glow(0xffdca8, 2.0),                                        // 窗灯火
  lamp: glow(0xffe3ad, 2.6),
  paper: mat(0xe8dcc2, { roughness: 0.95, detail: 'paper' }),
  // 细部线脚太薄，不上程序纹理
  trim: mat(0xb9a383, { roughness: 0.9 }),
  trimRed: mat(0xc79f82, { roughness: 0.88 }),
  trimDark: mat(0x8f7c64, { roughness: 0.92 }),
  column: mat(0xdccfb6, { roughness: 0.88 }),
  shutter: mat(0x4f7a5a, { roughness: 0.85 }),
};
const BOOKS = [0x8e5b48, 0x5f6b52, 0x7a5b7e, 0xa8763f, 0x4f6b78, 0x8d7a45].map(c => mat(c, { roughness: 0.88 }));
const bx = (w, h, d) => new THREE.BoxGeometry(w, h, d);   // 细碎构件用直角盒，省三角形

// 三角截面屋顶：宽 w、高 h、进深 d，底面落在 y=0
function prism(w, h, d) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 1 });
  g.translate(0, 0, -d / 2);
  return g;
}
function clockTexture() {
  return canvasTexture(128, 128, (g, w, h) => {
    g.fillStyle = '#efe4cc'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill();
    g.strokeStyle = '#8a7452'; g.lineWidth = 5; g.beginPath(); g.arc(64, 64, 57, 0, 7); g.stroke();
    g.strokeStyle = '#3a322a'; g.lineWidth = 3; g.beginPath(); g.arc(64, 64, 4, 0, 7); g.stroke();
    g.lineWidth = 4; g.beginPath(); g.moveTo(64, 64); g.lineTo(64, 26); g.stroke();
    g.lineWidth = 3; g.beginPath(); g.moveTo(64, 64); g.lineTo(92, 74); g.stroke();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      g.strokeStyle = '#5a5045'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(64 + Math.cos(a) * 50, 64 + Math.sin(a) * 50);
      g.lineTo(64 + Math.cos(a) * 44, 64 + Math.sin(a) * 44); g.stroke();
    }
  });
}
let CLOCK = null;
function clockFace(parent, r, pos, rot) {
  CLOCK = CLOCK || clockTexture();
  const m = new THREE.Mesh(new THREE.CircleGeometry(r, 24), mat(0xffffff, { map: CLOCK, roughness: 0.8 }));
  m.position.set(...pos); if (rot) m.rotation.set(...rot);
  parent.add(m);
  return m;
}
// 门洞：矩形 + 半圆拱
function doorway(parent, w, h, pos, face = 1) {
  mesh(G.box(w, h, 0.02, 0.004, 1), M.dark, { parent, pos: [pos[0], h / 2, pos[2]] });
  mesh(G.cyl(w / 2, w / 2, 0.02, 14), M.dark, { parent, pos: [pos[0], h, pos[2]], rot: [PI / 2, 0, 0] });
  if (face) mesh(G.box(w + 0.03, 0.012, 0.025, 0.004, 1), M.trim, { parent, pos: [pos[0], h + w / 2 + 0.006, pos[2]] });
}
// ---------------------------------------------------------------- 细部构件
// 窗：玻璃 + 窗框 + 窗台。pos 是墙面上的点（窗朝 +Z），rotY 让它转到别的朝向。
function win(parent, w, h, pos, { arch = false, lit = true, frame = M.trim, sill = true, bars = false, rotY = 0 } = {}) {
  const g = group(parent, { pos, rot: [0, rotY, 0] });
  const gm = lit ? M.glass : M.dark;
  const t = 0.007, d = 0.018;
  mesh(bx(w, h, 0.012), gm, { parent: g, pos: [0, 0, 0.002] });
  for (const s of [-1, 1]) mesh(bx(t, h + t, d), frame, { parent: g, pos: [s * (w / 2 + t / 2), 0, 0.004] });
  mesh(bx(w + 2 * t, t, d), frame, { parent: g, pos: [0, h / 2 + t / 2, 0.004] });
  if (sill) mesh(bx(w + 0.026, 0.008, 0.026), frame, { parent: g, pos: [0, -h / 2 - 0.004, 0.006] });
  if (arch) {
    mesh(G.cyl(w / 2, w / 2, 0.012, 12), gm, { parent: g, pos: [0, h / 2, 0.002], rot: [PI / 2, 0, 0] });
    mesh(G.torus(w / 2 + t / 2, t / 2, 5, 12, PI), frame, { parent: g, pos: [0, h / 2, 0.004] });
  }
  if (bars) {
    mesh(bx(0.004, h, 0.006), frame, { parent: g, pos: [0, 0, 0.010] });
    mesh(bx(w, 0.004, 0.006), frame, { parent: g, pos: [0, h * 0.12, 0.010] });
  }
  return g;
}
// 圆塔上的一圈窗
function winRing(parent, cx, cz, y, r, n, w, h, o = {}, phase = 0) {
  for (let i = 0; i < n; i++) {
    const a = phase + i / n * PI * 2;
    win(parent, w, h, [cx + Math.sin(a) * r, y, cz + Math.cos(a) * r], { ...o, rotY: a });
  }
}
// 圆塔上的腰线
function band(parent, cx, cz, y, r, m = M.trim, t = 0.012, over = 0.005, seg = 18) {
  mesh(G.cyl(r + over, r + over, t, seg), m, { parent, pos: [cx, y, cz] });
}
// 挑檐牛腿
function corbels(parent, cx, cz, y, r, n, m = M.trim, size = 0.012, phase = 0) {
  for (let i = 0; i < n; i++) {
    const a = phase + i / n * PI * 2;
    mesh(bx(size, size, size), m, { parent, pos: [cx + Math.sin(a) * r, y, cz + Math.cos(a) * r], rot: [0, a, 0] });
  }
}
// 阶梯扶壁：背面贴着墙，向 +Z 挑出
function buttress(parent, x, z, h, w, d, m, rotY = 0) {
  const g = group(parent, { pos: [x, 0, z], rot: [0, rotY, 0] });
  mesh(G.box(w, h * 0.55, d, 0.003, 1), m, { parent: g, pos: [0, h * 0.275, d / 2] });
  mesh(G.box(w * 0.82, h * 0.45, d * 0.62, 0.003, 1), m, { parent: g, pos: [0, h * 0.775, d * 0.31] });
  mesh(G.box(w * 0.5, h * 0.10, d * 0.34, 0.002, 1), m, { parent: g, pos: [0, h * 1.04, d * 0.17] });
  return g;
}
// 小尖塔
function pinnacle(parent, x, y, z, r, h, m) {
  mesh(bx(r * 1.5, h * 0.42, r * 1.5), m, { parent, pos: [x, y + h * 0.21, z] });
  mesh(G.cone(r * 1.25, h * 0.58, 4), m, { parent, pos: [x, y + h * 0.71, z], rot: [0, PI / 4, 0] });
}
// 路灯
function lampPost(parent, x, y, z, h = 0.07) {
  mesh(G.cyl(0.0035, 0.0045, h, 6), M.dark, { parent, pos: [x, y + h / 2, z] });
  mesh(G.sphere(0.0085, 8, 6), M.lamp, { parent, pos: [x, y + h + 0.006, z] });
  mesh(G.cyl(0.0095, 0.0095, 0.003, 8), M.dark, { parent, pos: [x, y + h + 0.016, z] });
}
// 半木构：在一面朝 +Z 的墙上（中心 cx、宽 w、高 h、墙面 z）铺木架
function timberFrame(parent, cx, z, w, h, { posts = [], rails = [], braces = [], t = 0.011, m = M.timber } = {}) {
  const d = 0.008, zz = z + d / 2 - 0.002;
  for (const y of [0.012, h - t / 2, ...rails.map(r => r * h)]) mesh(bx(w, t, d), m, { parent, pos: [cx, y, zz] });
  for (const px of [-w / 2 + t / 2, w / 2 - t / 2, ...posts]) mesh(bx(t, h, d), m, { parent, pos: [cx + px, h / 2, zz] });
  for (const [x, y, len, a] of braces) mesh(bx(t, len, d), m, { parent, pos: [cx + x, y, zz], rot: [0, 0, a] });
}
// 一本书：封面 + 顶上的书页 + 切口书页 + 书脊烫金
function book(parent, w, h, d, cover, pos, rotY = 0) {
  const b = group(parent, { pos, rot: [0, rotY, 0] });
  mesh(G.box(w, h, d, 0.004, 1), cover, { parent: b });
  mesh(bx(w * 0.9, h * 0.10, d * 0.9), M.paper, { parent: b, pos: [0, h * 0.53, 0] });
  mesh(bx(w * 0.965, h * 0.66, d * 0.86), M.paper, { parent: b, pos: [0, 0, d * 0.045] });
  mesh(bx(w * 0.34, h * 0.36, 0.004), M.gold, { parent: b, pos: [0, 0, -d / 2 - 0.001] });
  for (const s of [-1, 1]) mesh(bx(0.006, h * 0.9, 0.004), M.gold, { parent: b, pos: [s * w * 0.33, 0, -d / 2 - 0.001] });
  return b;
}

// ---------------------------------------------------------------- 1 法兰克福 · 大教堂（红砂岩哥特塔）
function frankfurt() {
  const root = group();
  const oct = mat(0xb87a5e, { roughness: 0.88, detail: 'stone', cyl: [0, 0.06, 0.12] });
  const spireM = mat(0x555a5c, { roughness: 0.8, detail: 'slate', cyl: [0, 0.06], rvar: true });
  // 中殿
  mesh(G.box(0.52, 0.022, 0.23, 0.004, 1), M.trimDark, { parent: root, pos: [0, 0.011, -0.11] });
  mesh(G.box(0.50, 0.21, 0.21, 0.008), M.redSand, { parent: root, pos: [0, 0.105, -0.11] });
  mesh(G.box(0.52, 0.012, 0.23, 0.003, 1), M.trim, { parent: root, pos: [0, 0.205, -0.11] });
  mesh(prism(0.53, 0.10, 0.23), M.slate, { parent: root, pos: [0, 0.21, -0.11] });
  mesh(G.box(0.012, 0.012, 0.236, 0.003, 1), M.trimDark, { parent: root, pos: [0, 0.311, -0.11] });
  for (const s of [-1, 1]) {
    win(root, 0.042, 0.075, [s * 0.172, 0.115, -0.005], { arch: true, frame: M.trimRed });
    for (const z of [-0.045, -0.11, -0.175]) win(root, 0.034, 0.07, [s * 0.25, 0.115, z], { arch: true, frame: M.trimRed, rotY: s * PI / 2 });
    for (const z of [-0.012, -0.078, -0.143, -0.208]) buttress(root, s * 0.256, z, 0.17, 0.018, 0.022, M.redSand, s * PI / 2);
  }
  // 塔身
  mesh(G.box(0.245, 0.03, 0.245, 0.005, 1), M.trimDark, { parent: root, pos: [0, 0.015, 0.06] });
  mesh(G.box(0.21, 0.52, 0.21, 0.006), M.redSand, { parent: root, pos: [0, 0.26, 0.06] });
  for (const y of [0.19, 0.365, 0.515]) mesh(G.box(0.232, 0.011, 0.232, 0.003, 1), M.trim, { parent: root, pos: [0, y, 0.06] });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    mesh(G.box(0.038, 0.52, 0.038, 0.004, 1), M.trim, { parent: root, pos: [sx * 0.105, 0.26, 0.06 + sz * 0.105] });
    mesh(G.cone(0.026, 0.13, 6), M.trim, { parent: root, pos: [sx * 0.105, 0.585, 0.06 + sz * 0.105] });
  }
  for (const [x, z, ry] of [[0.105, 0.06, PI / 2], [-0.105, 0.06, -PI / 2], [0, -0.045, PI]]) {
    win(root, 0.034, 0.07, [x, 0.105, z], { arch: true, rotY: ry, frame: M.trimRed });
    win(root, 0.036, 0.08, [x, 0.275, z], { arch: true, rotY: ry, frame: M.trimRed });
    win(root, 0.044, 0.085, [x, 0.44, z], { arch: true, lit: false, rotY: ry, frame: M.trimRed, bars: true });
  }
  // 八角尖顶
  mesh(G.cyl(0.112, 0.125, 0.11, 8), oct, { parent: root, pos: [0, 0.575, 0.06] });
  winRing(root, 0, 0.06, 0.577, 0.110, 4, 0.024, 0.046, { lit: false, sill: false, frame: M.trimRed }, PI / 8);
  mesh(G.cone(0.10, 0.29, 8), spireM, { parent: root, pos: [0, 0.775, 0.06] });
  mesh(G.sphere(0.015, 10, 8), M.gold, { parent: root, pos: [0, 0.925, 0.06] });
  mesh(G.box(0.010, 0.07, 0.010), M.gold, { parent: root, pos: [0, 0.962, 0.06] });
  mesh(G.box(0.042, 0.010, 0.010), M.gold, { parent: root, pos: [0, 0.952, 0.06] });
  clockFace(root, 0.05, [0, 0.44, 0.166]);
  doorway(root, 0.07, 0.12, [0, 0, 0.166]);
  for (const s of [-1, 1]) mesh(G.box(0.012, 0.125, 0.022, 0.003, 1), M.trim, { parent: root, pos: [s * 0.046, 0.0625, 0.168] });
  mesh(prism(0.115, 0.07, 0.022), M.trim, { parent: root, pos: [0, 0.172, 0.168] });
  // 玫瑰窗（呼吸）
  const rose = new THREE.Mesh(new THREE.CircleGeometry(0.042, 18), new THREE.MeshBasicMaterial({ color: 0xffd9a2, transparent: true, opacity: 0.55 }));
  rose.position.set(0, 0.30, 0.1675); root.add(rose);
  const halo = glowSprite(0xffcf8e, 0.26, 0.32); halo.position.set(0, 0.44, 0.21); root.add(halo);
  finalize(root);
  return { group: root, update(t) { halo.material.opacity = 0.24 + Math.sin(t * 1.3) * 0.10; rose.material.opacity = 0.45 + Math.sin(t * 1.3) * 0.14; } };
}

// ---------------------------------------------------------------- 2 海德堡 · 老桥与桥门双塔
function heidelberg() {
  const root = group();
  // 桥面
  mesh(G.box(0.60, 0.040, 0.17, 0.006), M.sand, { parent: root, pos: [0, 0.145, 0] });
  for (const s of [-1, 1]) {
    mesh(G.box(0.60, 0.026, 0.012, 0.003, 1), M.sandDark, { parent: root, pos: [0, 0.18, s * 0.084] });
    for (let i = -2; i <= 3; i++) mesh(G.box(0.014, 0.036, 0.016, 0.003, 1), M.trimDark, { parent: root, pos: [i * 0.1 - 0.1, 0.183, s * 0.084] });
    lampPost(root, -0.08, 0.165, s * 0.07, 0.06);
  }
  // 桥墩与拱
  for (let i = -1; i <= 1; i++) {
    mesh(G.box(0.05, 0.13, 0.17, 0.005), M.sandDark, { parent: root, pos: [i * 0.185, 0.065, 0] });
    mesh(G.box(0.062, 0.018, 0.182, 0.004, 1), M.trimDark, { parent: root, pos: [i * 0.185, 0.122, 0] });
    if (i < 1) mesh(G.torus(0.075, 0.014, 6, 16, PI), M.sandDark, { parent: root, pos: [i * 0.185 + 0.0925, 0.13, 0] });
  }
  // 桥门双塔
  for (const s of [-1, 1]) {
    const z = s * 0.068;
    const tw = mat(0xd9c6a8, { roughness: 0.9, detail: 'stone', cyl: [0.27, z, 0.053] });
    const rf = mat(0x555a5c, { roughness: 0.8, detail: 'slate', cyl: [0.27, z], rvar: true });
    mesh(G.cyl(0.050, 0.056, 0.58, 12), tw, { parent: root, pos: [0.27, 0.29, z] });
    for (const y of [0.19, 0.375]) band(root, 0.27, z, y, 0.055, M.trim, 0.010, 0.005, 12);
    corbels(root, 0.27, z, 0.558, 0.055, 8, M.trimDark, 0.011, PI / 8);
    mesh(G.cyl(0.058, 0.058, 0.03, 12), M.trim, { parent: root, pos: [0.27, 0.58, z] });
    mesh(G.cone(0.064, 0.22, 8), rf, { parent: root, pos: [0.27, 0.705, z] });
    mesh(G.sphere(0.012, 8, 6), M.gold, { parent: root, pos: [0.27, 0.82, z] });
    winRing(root, 0.27, z, 0.30, 0.053, 4, 0.02, 0.045, { arch: true }, 0);
    winRing(root, 0.27, z, 0.455, 0.052, 4, 0.02, 0.05, { lit: false, bars: true, sill: false }, PI / 4);
  }
  // 门洞与拱顶
  mesh(G.box(0.125, 0.16, 0.125, 0.004), M.sandDark, { parent: root, pos: [0.27, 0.28, 0] });
  mesh(G.box(0.09, 0.13, 0.135, 0.004), M.dark, { parent: root, pos: [0.27, 0.20, 0] });
  mesh(G.box(0.18, 0.05, 0.19, 0.006), M.sand, { parent: root, pos: [0.27, 0.38, 0] });
  mesh(G.box(0.19, 0.010, 0.20, 0.003, 1), M.trimDark, { parent: root, pos: [0.27, 0.408, 0] });
  mesh(G.box(0.030, 0.036, 0.006, 0.002, 1), M.gold, { parent: root, pos: [0.27, 0.315, 0.066] });
  // 桥上的诗人像
  mesh(G.box(0.05, 0.012, 0.05, 0.003, 1), M.trimDark, { parent: root, pos: [-0.17, 0.171, 0] });
  mesh(G.cyl(0.017, 0.021, 0.07, 8), M.sandDark, { parent: root, pos: [-0.17, 0.19, 0] });
  mesh(G.capsule(0.012, 0.045, 4, 10), M.gold, { parent: root, pos: [-0.17, 0.255, 0] });
  mesh(G.sphere(0.011, 10, 8), M.gold, { parent: root, pos: [-0.17, 0.295, 0] });
  const halo = glowSprite(0xffe0a8, 0.24, 0.3); halo.position.set(0.27, 0.70, 0.09); root.add(halo);
  finalize(root);
  return { group: root, update(t) { halo.material.opacity = 0.20 + Math.sin(t * 1.6 + 1) * 0.09; } };
}

// ---------------------------------------------------------------- 3 马尔巴赫 · 席勒出生小屋 + 书塔
function marbach() {
  const root = group();
  const cx = -0.06;
  // 小屋
  mesh(G.box(0.32, 0.024, 0.26, 0.004, 1), M.trimDark, { parent: root, pos: [cx, 0.012, 0] });
  mesh(G.box(0.30, 0.21, 0.24, 0.008), M.plaster, { parent: root, pos: [cx, 0.105, 0] });
  mesh(prism(0.34, 0.12, 0.28), M.tile, { parent: root, pos: [cx, 0.21, 0] });
  for (const s of [-1, 1]) mesh(prism(0.315, 0.102, 0.008), M.plaster, { parent: root, pos: [cx, 0.213, s * 0.1385] });
  timberFrame(root, cx, 0.12, 0.30, 0.21, { posts: [-0.045, 0.045], rails: [0.52], braces: [[-0.118, 0.052, 0.09, -0.72], [0.118, 0.052, 0.09, 0.72]] });
  mesh(G.box(0.010, 0.095, 0.008, 0.002, 1), M.timber, { parent: root, pos: [cx, 0.262, 0.1425] });
  mesh(G.box(0.15, 0.010, 0.008, 0.002, 1), M.timber, { parent: root, pos: [cx, 0.262, 0.1425] });
  doorway(root, 0.06, 0.10, [cx, 0, 0.1205], 0);
  for (const s of [-1, 1]) {
    win(root, 0.045, 0.05, [cx + s * 0.098, 0.145, 0.12], { frame: M.timber });
    mesh(G.box(0.016, 0.058, 0.006, 0.002, 1), M.shutter, { parent: root, pos: [cx + s * 0.134, 0.145, 0.123] });
  }
  win(root, 0.034, 0.034, [cx, 0.236, 0.1425], { frame: M.timber, sill: false });
  mesh(G.box(0.036, 0.09, 0.036, 0.003, 1), M.brick, { parent: root, pos: [cx - 0.08, 0.30, -0.05] });
  mesh(G.box(0.044, 0.010, 0.044, 0.003, 1), M.trimDark, { parent: root, pos: [cx - 0.08, 0.348, -0.05] });
  // 书塔：一摞摞书往上垒
  for (let i = 0; i < 9; i++) {
    const w = 0.20 - i * 0.006;
    book(root, w, 0.038, w * 0.72, BOOKS[i % BOOKS.length], [0.20, 0.026 + i * 0.042, 0], i * 0.24);
  }
  // 顶上摊开的书
  for (const s of [-1, 1]) mesh(G.box(0.10, 0.006, 0.09, 0.002, 1), M.paper, {
    parent: root, pos: [0.20 + s * 0.05, 0.405, 0], rot: [0, 0, s * 0.22],
  });
  const halo = glowSprite(0xffd9a0, 0.22, 0.32); halo.position.set(0.20, 0.44, 0); root.add(halo);
  finalize(root);
  return { group: root, update(t) { halo.material.opacity = 0.22 + Math.sin(t * 1.4 + 0.6) * 0.10; } };
}

// ---------------------------------------------------------------- 4 杜塞尔多夫 · 城堡塔（圆砖塔 + 锥顶 + 钟）
function duesseldorf() {
  const root = group();
  const brick = mat(0xa5634a, { roughness: 0.92, detail: 'brick', cyl: [0, 0, 0.165] });
  const drum = mat(0xbfa989, { roughness: 0.92, detail: 'stone', cyl: [0, 0, 0.155] });
  const roofM = mat(0x555a5c, { roughness: 0.8, detail: 'slate', cyl: [0, 0], rvar: true });
  mesh(G.cyl(0.180, 0.190, 0.04, 20), M.trimDark, { parent: root, pos: [0, 0.02, 0] });
  mesh(G.cyl(0.155, 0.175, 0.55, 18), brick, { parent: root, pos: [0, 0.275, 0] });
  band(root, 0, 0, 0.19, 0.170, M.trim, 0.012, 0.004, 18);
  band(root, 0, 0, 0.355, 0.164, M.trim, 0.012, 0.004, 18);
  mesh(G.torus(0.163, 0.016, 6, 24), M.trim, { parent: root, pos: [0, 0.55, 0], rot: [PI / 2, 0, 0] });
  corbels(root, 0, 0, 0.528, 0.160, 18, M.trimDark, 0.013);
  mesh(G.cyl(0.150, 0.158, 0.07, 18), drum, { parent: root, pos: [0, 0.585, 0] });
  // 四角小堡
  for (let i = 0; i < 4; i++) {
    const a = PI / 4 + i * PI / 2, x = Math.sin(a) * 0.145, z = Math.cos(a) * 0.145;
    const tb = mat(0xa5634a, { roughness: 0.92, detail: 'brick', cyl: [x, z, 0.038] });
    const tr = mat(0x555a5c, { roughness: 0.8, detail: 'slate', cyl: [x, z], rvar: true });
    mesh(G.cyl(0.036, 0.040, 0.13, 10), tb, { parent: root, pos: [x, 0.665, z] });
    mesh(G.cyl(0.043, 0.043, 0.012, 10), M.trim, { parent: root, pos: [x, 0.726, z] });
    mesh(G.cone(0.045, 0.075, 8), tr, { parent: root, pos: [x, 0.765, z] });
    win(root, 0.014, 0.03, [x + Math.sin(a) * 0.038, 0.665, z + Math.cos(a) * 0.038], { rotY: a, sill: false });
  }
  mesh(G.cone(0.155, 0.24, 12), roofM, { parent: root, pos: [0, 0.74, 0] });
  mesh(G.sphere(0.014, 8, 6), M.gold, { parent: root, pos: [0, 0.875, 0] });
  clockFace(root, 0.055, [0, 0.44, 0.168]);
  doorway(root, 0.075, 0.12, [0, 0, 0.166]);
  winRing(root, 0, 0, 0.115, 0.171, 6, 0.026, 0.05, { arch: true }, PI / 6);
  winRing(root, 0, 0, 0.275, 0.165, 6, 0.026, 0.05, { arch: true }, 0);
  winRing(root, 0, 0, 0.445, 0.159, 6, 0.028, 0.05, { lit: false, bars: true, sill: false }, PI / 6);
  const halo = glowSprite(0xffd8a2, 0.26, 0.3); halo.position.set(0, 0.30, 0.20); root.add(halo);
  finalize(root);
  return { group: root, update(t) { halo.material.opacity = 0.22 + Math.sin(t * 1.1 + 2.0) * 0.09; } };
}

// ---------------------------------------------------------------- 5 图宾根 · 荷尔德林塔
function tuebingen() {
  const root = group();
  const tx = -0.05;
  const tw = mat(0xefe6d4, { roughness: 0.94, detail: 'plaster', cyl: [tx, 0, 0.115] });
  const rf = mat(0xa9563f, { roughness: 0.86, detail: 'tile', cyl: [tx, 0], rvar: true });
  // 圆塔
  mesh(G.cyl(0.128, 0.134, 0.035, 16), M.trimDark, { parent: root, pos: [tx, 0.0175, 0] });
  mesh(G.cyl(0.105, 0.125, 0.44, 14), tw, { parent: root, pos: [tx, 0.22, 0] });
  mesh(G.cyl(0.112, 0.112, 0.014, 14), M.trim, { parent: root, pos: [tx, 0.30, 0] });
  corbels(root, tx, 0, 0.428, 0.107, 12, M.trim, 0.011);
  mesh(G.cyl(0.110, 0.110, 0.022, 14), M.trim, { parent: root, pos: [tx, 0.441, 0] });
  mesh(G.cone(0.135, 0.26, 10), rf, { parent: root, pos: [tx, 0.57, 0] });
  mesh(G.sphere(0.012, 8, 6), M.gold, { parent: root, pos: [tx, 0.712, 0] });
  // 窗（荷尔德林写诗的那扇）
  win(root, 0.045, 0.06, [tx, 0.345, 0.116], { frame: M.timber });
  mesh(G.box(0.054, 0.012, 0.018, 0.002, 1), M.shutter, { parent: root, pos: [tx, 0.307, 0.122] });
  winRing(root, tx, 0, 0.115, 0.120, 6, 0.026, 0.045, { arch: true, frame: M.timber }, PI / 6);
  winRing(root, tx, 0, 0.225, 0.115, 6, 0.026, 0.045, { arch: true, frame: M.timber }, 0);
  winRing(root, tx, 0, 0.38, 0.108, 6, 0.02, 0.036, { frame: M.timber, sill: false }, PI / 6);
  // 半木构小配楼
  const ax = 0.16;
  mesh(G.box(0.24, 0.022, 0.20, 0.004, 1), M.trimDark, { parent: root, pos: [ax, 0.011, 0] });
  mesh(G.box(0.22, 0.17, 0.18, 0.006), M.plaster, { parent: root, pos: [ax, 0.085, 0] });
  mesh(prism(0.25, 0.09, 0.21), M.tile, { parent: root, pos: [ax, 0.17, 0] });
  for (const s of [-1, 1]) mesh(prism(0.228, 0.076, 0.008), M.plaster, { parent: root, pos: [ax, 0.173, s * 0.1035] });
  timberFrame(root, ax, 0.09, 0.22, 0.17, { posts: [-0.03, 0.03], rails: [0.48], braces: [[-0.082, 0.045, 0.075, -0.7], [0.082, 0.045, 0.075, 0.7]] });
  win(root, 0.03, 0.03, [ax, 0.20, 0.1075], { frame: M.timber, sill: false });
  mesh(G.box(0.034, 0.062, 0.008, 0.002, 1), M.dark, { parent: root, pos: [ax, 0.031, 0.092] });
  for (const s of [-1, 1]) win(root, 0.034, 0.036, [ax + s * 0.066, 0.118, 0.09], { frame: M.timber });
  mesh(G.box(0.03, 0.07, 0.03, 0.003, 1), M.brick, { parent: root, pos: [ax + 0.06, 0.235, -0.04] });
  const halo = glowSprite(0xffdcaa, 0.24, 0.34); halo.position.set(tx, 0.345, 0.16); root.add(halo);
  finalize(root);
  return { group: root, update(t) { halo.material.opacity = 0.24 + Math.sin(t * 1.5 + 0.4) * 0.10; } };
}

// ---------------------------------------------------------------- 6 胡苏姆 · 港口（灯塔 + 桅杆）
function husum() {
  const root = group();
  const lx = 0.02;
  const white = mat(0xf1ece0, { roughness: 0.9, detail: 'plaster', cyl: [lx, 0, 0.09] });
  const red = mat(0xb8503f, { roughness: 0.85, detail: 'brick', cyl: [lx, 0, 0.09] });
  const cap = mat(0x555a5c, { roughness: 0.8, detail: 'slate', cyl: [lx, 0], rvar: true });
  const crate = mat(0x9a7a52, { roughness: 0.9, detail: 'timber' });
  const barrel = mat(0x8a623c, { roughness: 0.9, detail: 'timber' });
  mesh(G.cyl(0.16, 0.175, 0.05, 16), M.sandDark, { parent: root, pos: [lx, 0.025, 0] });
  mesh(G.cyl(0.072, 0.105, 0.44, 14), white, { parent: root, pos: [lx, 0.27, 0] });
  mesh(G.cyl(0.099, 0.102, 0.055, 14), red, { parent: root, pos: [lx, 0.14, 0] });
  mesh(G.cyl(0.088, 0.092, 0.055, 14), red, { parent: root, pos: [lx, 0.30, 0] });
  // 瞭望台与栏杆
  mesh(G.cyl(0.086, 0.078, 0.045, 14), M.slate, { parent: root, pos: [lx, 0.512, 0] });
  mesh(G.torus(0.084, 0.003, 5, 20), M.dark, { parent: root, pos: [lx, 0.556, 0], rot: [PI / 2, 0, 0] });
  for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2; mesh(G.cyl(0.0022, 0.0022, 0.03, 5), M.dark, { parent: root, pos: [lx + Math.sin(a) * 0.084, 0.542, Math.cos(a) * 0.084] }); }
  const lantern = mesh(G.cyl(0.055, 0.055, 0.075, 12), glow(0xffe3ad, 2.4), { parent: root, pos: [lx, 0.575, 0] });
  for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; mesh(bx(0.004, 0.075, 0.004), M.dark, { parent: root, pos: [lx + Math.sin(a) * 0.056, 0.575, Math.cos(a) * 0.056] }); }
  mesh(G.cone(0.070, 0.075, 12), cap, { parent: root, pos: [lx, 0.65, 0] });
  mesh(G.sphere(0.010, 8, 6), M.gold, { parent: root, pos: [lx, 0.695, 0] });
  doorway(root, 0.05, 0.08, [lx, 0, 0.104], 0);
  for (const [a, y, r] of [[0.6, 0.21, 0.093], [2.7, 0.37, 0.081], [4.5, 0.43, 0.0765]])
    win(root, 0.02, 0.034, [lx + Math.sin(a) * r, y, Math.cos(a) * r], { rotY: a, sill: false, frame: M.trimDark });
  const lamp = glowSprite(0xffd79c, 0.34, 0.55); lamp.position.set(lx, 0.575, 0); root.add(lamp);
  // 栈桥与桅杆小船
  mesh(G.box(0.16, 0.018, 0.05, 0.003, 1), M.timber, { parent: root, pos: [-0.16, 0.045, 0.02] });
  for (const x of [-0.235, -0.16, -0.09]) for (const z of [-0.002, 0.042]) mesh(G.cyl(0.006, 0.006, 0.05, 6), M.timber, { parent: root, pos: [x, 0.02, z] });
  mesh(G.box(0.03, 0.028, 0.03, 0.003, 1), crate, { parent: root, pos: [-0.20, 0.068, 0.02] });
  mesh(G.cyl(0.012, 0.012, 0.03, 10), barrel, { parent: root, pos: [-0.165, 0.069, 0.028] });
  lampPost(root, -0.235, 0.054, 0.042, 0.06);
  const hull = group(root, { pos: [-0.20, 0.0, -0.06], dynamic: true });
  mesh(G.box(0.14, 0.035, 0.05, 0.014, 2), M.timber, { parent: hull, pos: [0, 0.03, 0] });
  mesh(G.cyl(0.005, 0.005, 0.24, 6), M.timber, { parent: hull, pos: [0.01, 0.16, 0] });
  mesh(G.box(0.001, 0.13, 0.075, 0.001, 1), M.paper, { parent: hull, pos: [0.012, 0.19, 0.0], rot: [0, 0, 0] });
  finalize(root);
  return {
    group: root,
    update(t) {
      lamp.material.opacity = 0.40 + Math.sin(t * 1.15) * 0.16;
      lantern.material.emissiveIntensity = 2.2 + Math.sin(t * 1.15) * 0.4;
      hull.position.y = Math.sin(t * 0.9 + 1.2) * 0.008;
      hull.rotation.z = Math.sin(t * 0.75) * 0.02;
    },
  };
}

// ---------------------------------------------------------------- 7 施韦因富特 · 书塔（螺旋垒起的诗集）
function schweinfurt() {
  const root = group();
  mesh(G.cyl(0.15, 0.16, 0.03, 16), M.sandDark, { parent: root, pos: [0, 0.015, 0] });
  mesh(G.cyl(0.125, 0.135, 0.022, 16), M.trim, { parent: root, pos: [0, 0.041, 0] });
  const n = 14;
  for (let i = 0; i < n; i++) {
    const w = 0.21 - i * 0.004;
    book(root, w, 0.036, w * 0.7, BOOKS[i % BOOKS.length], [0, 0.070 + i * 0.052, 0], i * 0.34);
  }
  // 塔顶：翻开的诗页 + 一盏灯
  mesh(G.box(0.16, 0.008, 0.11, 0.002, 1), M.paper, { parent: root, pos: [0, 0.775, 0], rot: [0, 0.5, 0] });
  for (const s of [-1, 1]) mesh(G.box(0.075, 0.006, 0.10, 0.002, 1), M.paper, {
    parent: root, pos: [s * 0.038, 0.789, 0], rot: [0, 0.5, s * 0.26],
  });
  const lamp = glowSprite(0xffdda6, 0.28, 0.40); lamp.position.set(0, 0.80, 0); root.add(lamp);
  finalize(root);
  return { group: root, update(t) { lamp.material.opacity = 0.30 + Math.sin(t * 1.25 + 2.4) * 0.12; } };
}

// ---------------------------------------------------------------- 8 法勒斯莱本 · 城堡门塔（雉堞 + 旗）
function fallersleben() {
  const root = group();
  mesh(G.box(0.29, 0.035, 0.25, 0.005, 1), M.trimDark, { parent: root, pos: [0, 0.0175, 0] });
  mesh(G.box(0.26, 0.56, 0.22, 0.006), M.sand, { parent: root, pos: [0, 0.28, 0] });
  for (const y of [0.215, 0.50]) mesh(G.box(0.272, 0.011, 0.232, 0.003, 1), M.trim, { parent: root, pos: [0, y, 0] });
  mesh(G.box(0.30, 0.03, 0.26, 0.004), M.sandDark, { parent: root, pos: [0, 0.575, 0] });
  // 挑檐牛腿
  for (let i = -3; i <= 3; i++) {
    mesh(G.box(0.016, 0.022, 0.016, 0.002, 1), M.trim, { parent: root, pos: [i * 0.04, 0.549, 0.114] });
    mesh(G.box(0.016, 0.022, 0.016, 0.002, 1), M.trim, { parent: root, pos: [i * 0.04, 0.549, -0.114] });
    mesh(G.box(0.016, 0.022, 0.016, 0.002, 1), M.trim, { parent: root, pos: [0.134, 0.549, i * 0.034] });
    mesh(G.box(0.016, 0.022, 0.016, 0.002, 1), M.trim, { parent: root, pos: [-0.134, 0.549, i * 0.034] });
  }
  // 雉堞
  for (let i = -2; i <= 2; i++) {
    mesh(G.box(0.038, 0.055, 0.05, 0.003, 1), M.sand, { parent: root, pos: [i * 0.058, 0.618, 0.10] });
    mesh(G.box(0.038, 0.055, 0.05, 0.003, 1), M.sand, { parent: root, pos: [i * 0.058, 0.618, -0.10] });
    mesh(G.box(0.05, 0.055, 0.038, 0.003, 1), M.sand, { parent: root, pos: [0.125, 0.618, i * 0.05] });
    mesh(G.box(0.05, 0.055, 0.038, 0.003, 1), M.sand, { parent: root, pos: [-0.125, 0.618, i * 0.05] });
  }
  // 角石
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (let k = 0; k < 8; k++) {
    const long = k % 2 === 0;
    mesh(G.box(long ? 0.034 : 0.024, 0.03, long ? 0.024 : 0.034, 0.002, 1), M.trim, {
      parent: root, pos: [sx * (long ? 0.116 : 0.121), 0.065 + k * 0.058, sz * (long ? 0.101 : 0.096)],
    });
  }
  doorway(root, 0.09, 0.14, [0, 0, 0.111]);
  for (const s of [-1, 1]) {
    win(root, 0.03, 0.05, [s * 0.08, 0.325, 0.11], { arch: true });
    mesh(G.box(0.008, 0.05, 0.006, 0.002, 1), M.dark, { parent: root, pos: [s * 0.09, 0.13, 0.111] });
  }
  clockFace(root, 0.045, [0, 0.43, 0.1125]);
  for (const [x, z, ry] of [[0.13, 0, PI / 2], [-0.13, 0, -PI / 2], [0, -0.11, PI]]) {
    for (const o of [-0.05, 0.05]) {
      const px = x + Math.cos(ry) * o, pz = z - Math.sin(ry) * o;
      win(root, 0.026, 0.045, [px, 0.32, pz], { arch: true, rotY: ry });
      win(root, 0.022, 0.04, [px, 0.435, pz], { lit: false, rotY: ry, sill: false, bars: true });
    }
  }
  // 旗杆与旗（随风摆）
  mesh(G.cyl(0.004, 0.004, 0.26, 6), M.timber, { parent: root, pos: [0.10, 0.75, 0] });
  const flag = group(root, { pos: [0.10, 0.845, 0], dynamic: true });
  mesh(G.box(0.11, 0.055, 0.003, 0.001, 1), mat(0x8d3b32, { roughness: 0.9 }), { parent: flag, pos: [0.055, 0, 0] });
  finalize(root);
  return {
    group: root,
    update(t) {
      flag.rotation.y = Math.sin(t * 1.9) * 0.22;
      flag.rotation.z = Math.sin(t * 2.4 + 0.5) * 0.06;
    },
  };
}

// ---------------------------------------------------------------- 9 柏林 · 勃兰登堡门
function berlin() {
  const root = group();
  mesh(G.box(0.74, 0.014, 0.24, 0.004, 1), M.trimDark, { parent: root, pos: [0, 0.007, 0] });
  mesh(G.box(0.70, 0.028, 0.20, 0.004), M.sandDark, { parent: root, pos: [0, 0.022, 0] });
  for (let i = -3; i <= 3; i++) {
    for (const z of [-0.062, 0.062]) {
      mesh(G.cyl(0.021, 0.024, 0.30, 12), M.column, { parent: root, pos: [i * 0.095, 0.186, z] });
      mesh(G.box(0.052, 0.012, 0.048, 0.003, 1), M.trim, { parent: root, pos: [i * 0.095, 0.336, z] });
      mesh(G.box(0.052, 0.012, 0.048, 0.003, 1), M.trim, { parent: root, pos: [i * 0.095, 0.042, z] });
      mesh(G.cyl(0.027, 0.027, 0.006, 12), M.trim, { parent: root, pos: [i * 0.095, 0.051, z] });
    }
  }
  mesh(G.box(0.70, 0.055, 0.21, 0.006), M.sand, { parent: root, pos: [0, 0.370, 0] });
  for (let i = -7; i <= 7; i++) for (const s of [-1, 1]) mesh(G.box(0.022, 0.026, 0.006, 0.002, 1), M.trim, { parent: root, pos: [i * 0.0465, 0.368, s * 0.106] });
  mesh(G.box(0.74, 0.016, 0.23, 0.004), M.sandDark, { parent: root, pos: [0, 0.403, 0] });
  mesh(G.box(0.40, 0.075, 0.16, 0.006), M.sand, { parent: root, pos: [0, 0.446, 0] });
  mesh(G.box(0.42, 0.012, 0.18, 0.003, 1), M.trim, { parent: root, pos: [0, 0.487, 0] });
  mesh(G.box(0.17, 0.036, 0.006, 0.002, 1), M.gold, { parent: root, pos: [0, 0.446, 0.081] });
  for (const s of [-1, 1]) mesh(G.box(0.05, 0.05, 0.006, 0.002, 1), M.trimDark, { parent: root, pos: [s * 0.15, 0.446, 0.081] });
  // 四马战车（简化剪影）
  mesh(G.box(0.17, 0.016, 0.07, 0.003, 1), M.sandDark, { parent: root, pos: [0, 0.500, 0] });
  for (let i = 0; i < 4; i++) {
    const x = -0.075 + i * 0.05;
    mesh(G.box(0.036, 0.050, 0.058, 0.006, 1), M.gold, { parent: root, pos: [x, 0.533, 0.006] });
    mesh(G.box(0.016, 0.036, 0.016, 0.004, 1), M.gold, { parent: root, pos: [x + 0.015, 0.563, 0.028] });
  }
  mesh(G.capsule(0.013, 0.058, 3, 8), M.gold, { parent: root, pos: [0.058, 0.550, -0.012] });
  mesh(G.sphere(0.012, 8, 6), M.gold, { parent: root, pos: [0.058, 0.590, -0.012] });
  for (const s of [-1, 1]) lampPost(root, s * 0.33, 0.014, 0.095, 0.085);
  const halo = glowSprite(0xffe3b0, 0.28, 0.24); halo.position.set(0, 0.52, 0); root.add(halo);
  finalize(root);
  return { group: root, update(t) { halo.material.opacity = 0.18 + Math.sin(t * 1.05 + 0.9) * 0.08; } };
}

// ---------------------------------------------------------------- 10 苏黎世 · 大教堂双塔
function zurich() {
  const root = group();
  mesh(G.box(0.32, 0.024, 0.21, 0.004, 1), M.trimDark, { parent: root, pos: [0, 0.012, 0] });
  mesh(G.box(0.30, 0.24, 0.19, 0.006), M.sand, { parent: root, pos: [0, 0.12, 0] });
  mesh(prism(0.32, 0.10, 0.21), M.slate, { parent: root, pos: [0, 0.24, 0] });
  // 屋脊小塔
  mesh(G.cyl(0.013, 0.015, 0.07, 8), M.sand, { parent: root, pos: [0, 0.365, -0.02] });
  mesh(G.cone(0.018, 0.07, 8), M.copper, { parent: root, pos: [0, 0.435, -0.02] });
  for (const s of [-1, 1]) {
    const x = s * 0.165;
    const cu = mat(0x6f9c86, { roughness: 0.62, metalness: 0.25, detail: 'copper', cyl: [x, 0.02], rvar: true });
    mesh(G.box(0.118, 0.03, 0.118, 0.004, 1), M.trimDark, { parent: root, pos: [x, 0.015, 0.02] });
    mesh(G.box(0.105, 0.44, 0.105, 0.005), M.sand, { parent: root, pos: [x, 0.22, 0.02] });
    for (const y of [0.18, 0.30]) mesh(G.box(0.116, 0.010, 0.116, 0.003, 1), M.trim, { parent: root, pos: [x, y, 0.02] });
    mesh(G.box(0.118, 0.026, 0.118, 0.004), M.sandDark, { parent: root, pos: [x, 0.448, 0.02] });
    mesh(G.cone(0.082, 0.17, 4), cu, { parent: root, pos: [x, 0.545, 0.02], rot: [0, PI / 4, 0] });
    mesh(G.sphere(0.010, 8, 6), M.gold, { parent: root, pos: [x, 0.635, 0.02] });
    win(root, 0.026, 0.05, [x, 0.10, 0.0725], { arch: true });
    win(root, 0.026, 0.05, [x, 0.24, 0.0725], { arch: true });
    clockFace(root, 0.030, [x, 0.362, 0.0745]);
    win(root, 0.026, 0.05, [x + s * 0.0525, 0.24, 0.02], { arch: true, rotY: s * PI / 2 });
    win(root, 0.026, 0.05, [x, 0.24, -0.0325], { arch: true, rotY: PI });
    win(root, 0.026, 0.05, [x + s * 0.0525, 0.362, 0.02], { lit: false, bars: true, sill: false, rotY: s * PI / 2 });
    win(root, 0.026, 0.05, [x, 0.362, -0.0325], { lit: false, bars: true, sill: false, rotY: PI });
  }
  doorway(root, 0.05, 0.065, [0, 0, 0.096], 0);
  win(root, 0.06, 0.055, [0, 0.165, 0.095], { arch: true, bars: true });
  const halo = glowSprite(0xffdfae, 0.22, 0.28); halo.position.set(0, 0.14, 0.13); root.add(halo);
  finalize(root);
  return { group: root, update(t) { halo.material.opacity = 0.20 + Math.sin(t * 1.35 + 1.7) * 0.09; } };
}

// ---------------------------------------------------------------- 11 维也纳 · 斯蒂芬大教堂南塔
function wien() {
  const root = group();
  const shaft = mat(0xd9c6a8, { roughness: 0.9, detail: 'stone', cyl: [0, 0, 0.075] });
  const spireMat = mat(0x9a8465, { roughness: 0.8, detail: 'tile', cyl: [0, 0], rvar: true });
  mesh(G.box(0.19, 0.03, 0.19, 0.004, 1), M.trimDark, { parent: root, pos: [0, 0.015, 0] });
  mesh(G.box(0.17, 0.16, 0.17, 0.006), M.sand, { parent: root, pos: [0, 0.08, 0] });
  mesh(G.box(0.18, 0.010, 0.18, 0.003, 1), M.trim, { parent: root, pos: [0, 0.158, 0] });
  // 四面山墙与角尖塔
  for (let i = 0; i < 4; i++) {
    const g = group(root, { rot: [0, i * PI / 2, 0] });
    mesh(prism(0.17, 0.085, 0.02), M.sand, { parent: g, pos: [0, 0.16, 0.076] });
    mesh(prism(0.15, 0.07, 0.024), M.slate, { parent: g, pos: [0, 0.163, 0.076] });
    if (i !== 0) win(g, 0.036, 0.06, [0, 0.095, 0.085], { arch: true });
    pinnacle(g, 0.078, 0.16, 0.078, 0.012, 0.11, M.trim);
  }
  // 细高尖塔
  mesh(G.cyl(0.062, 0.082, 0.40, 8), shaft, { parent: root, pos: [0, 0.36, 0] });
  winRing(root, 0, 0, 0.335, 0.070, 4, 0.018, 0.05, { arch: true, lit: false, sill: false }, PI / 8);
  winRing(root, 0, 0, 0.425, 0.066, 4, 0.016, 0.045, { arch: true, lit: false, sill: false }, PI / 8);
  mesh(G.cone(0.064, 0.46, 8), spireMat, { parent: root, pos: [0, 0.79, 0] });
  for (let i = 0; i < 4; i++) {
    const y = 0.20 + i * 0.09;
    mesh(G.torus(0.086 - i * 0.0045, 0.005, 4, 8), M.trim, { parent: root, pos: [0, y, 0], rot: [PI / 2, 0, i * 0.4] });
  }
  mesh(G.sphere(0.014, 8, 6), M.gold, { parent: root, pos: [0, 1.02, 0] });
  mesh(G.box(0.009, 0.055, 0.009), M.gold, { parent: root, pos: [0, 1.06, 0] });
  mesh(G.box(0.036, 0.009, 0.009), M.gold, { parent: root, pos: [0, 1.05, 0] });
  // 侧面的钟楼
  const side = group(root, { pos: [0.15, 0, -0.02] });
  const scu = mat(0x6f9c86, { roughness: 0.62, metalness: 0.25, detail: 'copper', cyl: [0.15, -0.02], rvar: true });
  mesh(G.box(0.12, 0.022, 0.12, 0.004, 1), M.trimDark, { parent: side, pos: [0, 0.011, 0] });
  mesh(G.box(0.11, 0.26, 0.11, 0.005), M.sand, { parent: side, pos: [0, 0.13, 0] });
  mesh(G.box(0.12, 0.010, 0.12, 0.003, 1), M.trim, { parent: side, pos: [0, 0.155, 0] });
  mesh(G.cone(0.085, 0.13, 4), scu, { parent: side, pos: [0, 0.325, 0], rot: [0, PI / 4, 0] });
  clockFace(side, 0.034, [0, 0.205, 0.057]);
  win(side, 0.026, 0.045, [0, 0.085, 0.055], { arch: true });
  win(side, 0.026, 0.045, [0.055, 0.085, 0], { arch: true, rotY: PI / 2 });
  doorway(root, 0.055, 0.09, [0, 0, 0.091], 0);
  const halo = glowSprite(0xffdca6, 0.24, 0.30); halo.position.set(0, 0.20, 0.13); root.add(halo);
  finalize(root);
  return { group: root, update(t) { halo.material.opacity = 0.20 + Math.sin(t * 1.45 + 3.0) * 0.09; } };
}

// ---------------------------------------------------------------- 12 布雷斯劳 · 市政厅（阶梯山墙 + 角塔）
function breslau() {
  const root = group();
  mesh(G.box(0.36, 0.026, 0.22, 0.004, 1), M.trimDark, { parent: root, pos: [0, 0.013, 0] });
  mesh(G.box(0.34, 0.22, 0.20, 0.006), M.sand, { parent: root, pos: [0, 0.11, 0] });
  mesh(G.box(0.35, 0.010, 0.21, 0.003, 1), M.trim, { parent: root, pos: [0, 0.218, 0] });
  // 山墙
  mesh(prism(0.34, 0.11, 0.20), M.sand, { parent: root, pos: [0, 0.22, 0] });
  mesh(prism(0.30, 0.09, 0.22), M.slate, { parent: root, pos: [0, 0.225, 0] });
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) {
    const x = s * (0.135 - k * 0.045);
    mesh(G.box(0.036, 0.036, 0.200, 0.003, 1), M.sand, { parent: root, pos: [x, 0.255 + k * 0.029, 0] });
    mesh(G.box(0.040, 0.006, 0.200, 0.002, 1), M.trim, { parent: root, pos: [x, 0.275 + k * 0.029, 0] });
  }
  // 正面尖拱窗
  for (const s of [-1, 1]) {
    win(root, 0.045, 0.085, [s * 0.092, 0.12, 0.10], { arch: true, bars: true });
    for (const z of [-0.05, 0.03]) win(root, 0.036, 0.07, [s * 0.17, 0.12, z], { arch: true, rotY: s * PI / 2 });
  }
  // 中央钟塔
  const tx = 0.02, tz = 0.055;
  const cu = mat(0x6f9c86, { roughness: 0.62, metalness: 0.25, detail: 'copper', cyl: [tx, tz], rvar: true });
  mesh(G.box(0.092, 0.34, 0.092, 0.005), M.sand, { parent: root, pos: [tx, 0.17, tz] });
  mesh(G.box(0.102, 0.010, 0.102, 0.003, 1), M.trim, { parent: root, pos: [tx, 0.235, tz] });
  mesh(G.box(0.102, 0.012, 0.102, 0.003, 1), M.trim, { parent: root, pos: [tx, 0.338, tz] });
  clockFace(root, 0.030, [tx, 0.288, 0.1025]);
  win(root, 0.026, 0.045, [tx, 0.155, 0.101], { arch: true });
  for (const s of [-1, 1]) {
    win(root, 0.024, 0.04, [tx + s * 0.046, 0.185, tz], { arch: true, rotY: s * PI / 2 });
    win(root, 0.024, 0.04, [tx + s * 0.046, 0.288, tz], { arch: true, rotY: s * PI / 2 });
  }
  mesh(G.cone(0.070, 0.20, 8), cu, { parent: root, pos: [tx, 0.44, tz] });
  mesh(G.sphere(0.010, 8, 6), M.gold, { parent: root, pos: [tx, 0.548, tz] });
  // 两座角塔
  for (const s of [-1, 1]) {
    const x = s * 0.16, z = 0.085;
    const tw = mat(0xd9c6a8, { roughness: 0.9, detail: 'stone', cyl: [x, z, 0.034] });
    const tc = mat(0x6f9c86, { roughness: 0.62, metalness: 0.25, detail: 'copper', cyl: [x, z], rvar: true });
    mesh(G.cyl(0.032, 0.036, 0.30, 10), tw, { parent: root, pos: [x, 0.15, z] });
    for (const y of [0.10, 0.20]) band(root, x, z, y, 0.035, M.trim, 0.009, 0.003, 10);
    mesh(G.cyl(0.039, 0.039, 0.012, 10), M.trim, { parent: root, pos: [x, 0.298, z] });
    mesh(G.cone(0.042, 0.10, 8), tc, { parent: root, pos: [x, 0.35, z] });
    win(root, 0.014, 0.032, [x, 0.15, z + 0.035], { sill: false });
    win(root, 0.014, 0.032, [x, 0.25, z + 0.034], { sill: false });
  }
  doorway(root, 0.06, 0.09, [0, 0, 0.1005], 0);
  const halo = glowSprite(0xffdca8, 0.26, 0.30); halo.position.set(0, 0.12, 0.14); root.add(halo);
  finalize(root);
  return { group: root, update(t) { halo.material.opacity = 0.20 + Math.sin(t * 1.2 + 0.3) * 0.09; } };
}

// ---------------------------------------------------------------- 出口
// 每座城的目标高度（内容空间单位；建筑乘 3.55、道具乘 1.36 得到世界高度）
const H = {
  emperor: 0.70, scholar: 0.80, survivor: 0.62, director: 1.12,
  drama_lead: 1.00, designer: 1.02, phone_steward: 1.05, programmer: 1.04,
  curator: 1.00, wizard: 0.92, racer: 1.10, planner: 0.92,
};
const MAKE = {
  emperor: frankfurt, scholar: heidelberg, survivor: marbach, director: duesseldorf,
  drama_lead: tuebingen, designer: husum, phone_steward: schweinfurt, programmer: fallersleben,
  curator: berlin, wizard: zurich, racer: wien, planner: breslau,
};
export function buildCity(id) {
  const made = MAKE[id]();
  made.group.scale.setScalar(H[id]);   // 等比：不拉伸，塔不会扁
  return made;
}
