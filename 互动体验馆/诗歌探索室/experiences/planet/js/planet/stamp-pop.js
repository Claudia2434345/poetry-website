// 读完一座城后的「落印」：一张纸质小卡 + 一枚朱砂圆印（白文刻字，印泥不匀）。
// 只负责出现的那一下；集章册 / 结局册（stamps.js、ending.js）不在这里。

const INK = '#c2392b';
const SERIF = '"Journey Display", "Journey Literary", "Noto Serif CJK SC", "Songti SC", "STSong", "SimSun", serif';
const TAU = Math.PI * 2;

function rng(seed) {
  let s = (Math.imul(seed + 11, 2654435761) >>> 0) || 1;
  return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
}

// 环刻：dir=1 走上弧（字头朝外），dir=-1 走下弧（字头朝圆心，从左到右读）
function arcText(g, text, cx, cy, rho, size, dir, track) {
  const chars = [...text];
  g.font = `${dir > 0 ? 700 : 600} ${Math.round(size)}px ${SERIF}`;
  const widths = chars.map(ch => g.measureText(ch).width);
  let a = -(widths.reduce((p, c) => p + c, 0) + track * size * (chars.length - 1)) / 2 / rho;
  for (let i = 0; i < chars.length; i++) {
    const half = widths[i] / 2 / rho;
    a += half;
    g.save();
    if (dir > 0) { g.translate(cx + Math.sin(a) * rho, cy - Math.cos(a) * rho); g.rotate(a); }
    else { g.translate(cx + Math.sin(a) * rho, cy + Math.cos(a) * rho); g.rotate(-a); }
    g.fillText(chars[i], 0, 0);
    g.restore();
    a += half + track * size / rho;
  }
}

/** 在 canvas 上画一枚朱砂圆印：边缘不规则、刻字留白、印色有淡斑与飞白。 */
function drawSeal(canvas, city, seed) {
  const px = canvas.width, g = canvas.getContext('2d');
  const cx = px / 2, cy = px / 2, R = px * 0.468;
  const rnd = rng(seed);
  g.clearRect(0, 0, px, px);

  // 印面
  const p1 = rnd() * TAU, p2 = rnd() * TAU;
  g.fillStyle = INK;
  g.beginPath();
  for (let i = 0; i <= 220; i++) {
    const a = i / 220 * TAU;
    const r = R * (0.988 + 0.010 * Math.sin(3 * a + p1) + 0.006 * Math.sin(8 * a + p2) + 0.005 * (rnd() - 0.5));
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
    if (i) g.lineTo(x, y); else g.moveTo(x, y);
  }
  g.closePath(); g.fill();

  // 刻掉的部分（白文）：内圈线、中心一字、环刻的城市名、左右两颗方星
  g.globalCompositeOperation = 'destination-out';
  g.strokeStyle = '#000'; g.fillStyle = '#000';
  g.lineWidth = R * 0.028;
  g.beginPath(); g.arc(cx, cy, R * 0.725, 0, TAU); g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle';
  // 中心一字取城市名的首字（马尔巴赫 → 马），一眼能对上是哪座城
  const center = [...String(city.name || '')][0] || city.stamp || '';
  g.font = `700 ${Math.round(R * 0.80)}px ${SERIF}`;
  g.fillText(center, cx, cy + R * 0.035);
  arcText(g, city.name, cx, cy, R * 0.862, R * 0.150, 1, 0.22);
  arcText(g, city.nameDe, cx, cy, R * 0.862, R * 0.128, -1, 0.012);
  for (const s of [-1, 1]) {
    g.save(); g.translate(cx + s * R * 0.862, cy); g.rotate(Math.PI / 4);
    g.fillRect(-R * 0.034, -R * 0.034, R * 0.068, R * 0.068); g.restore();
  }

  // 印色不匀：几处淡斑
  g.globalCompositeOperation = 'source-atop';
  for (let i = 0; i < 22; i++) {
    const a = rnd() * TAU, d = Math.sqrt(rnd()) * R, rr = R * (0.08 + rnd() * 0.2);
    const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d;
    const grd = g.createRadialGradient(x, y, 0, x, y, rr);
    grd.addColorStop(0, `rgba(255,255,255,${(0.10 + rnd() * 0.16).toFixed(3)})`);
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd; g.beginPath(); g.arc(x, y, rr, 0, TAU); g.fill();
  }
  // 飞白：细小缺口，靠边更密
  g.globalCompositeOperation = 'destination-out';
  g.fillStyle = '#000';
  const n = Math.round(520 * (px / 264));
  for (let i = 0; i < n; i++) {
    const a = rnd() * TAU, d = (0.5 + 0.5 * Math.pow(rnd(), 0.4)) * R;
    const rr = px * (0.0009 + rnd() * 0.0030) * (rnd() < 0.1 ? 2.6 : 1);
    g.globalAlpha = 0.3 + rnd() * 0.6;
    g.beginPath(); g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, rr, 0, TAU); g.fill();
  }
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
}

function cardHtml(city, n, px) {
  return `<div class="sp-card" role="status" aria-live="polite">
    <div class="sp-text">
      <div class="sp-kicker">诗路 · 第<b>${n}</b>城</div>
      <div class="sp-name">${city.name}</div>
      <div class="sp-de">${city.nameDe}</div>
      <div class="sp-poet">${city.role}<i>${city.poetDe}</i></div>
    </div>
    <div class="sp-seal"><canvas width="${px}" height="${px}"></canvas><span class="sp-ring"></span></div>
  </div>`;
}

function flyDot(seal) {
  const hud = document.getElementById('hudStamps');
  if (!hud || !seal.isConnected) return;
  const a = seal.getBoundingClientRect(), b = hud.getBoundingClientRect();
  const sx = a.left + a.width / 2, sy = a.top + a.height / 2, ex = b.left + b.width / 2, ey = b.top + b.height / 2;
  const dot = document.createElement('span'); dot.className = 'sp-dot';
  document.body.appendChild(dot);
  const mx = (sx + ex) / 2, my = Math.min(sy, ey) - 70;
  dot.animate([
    { transform: `translate(${sx}px,${sy}px) scale(.5)`, opacity: 0 },
    { transform: `translate(${mx}px,${my}px) scale(1.3)`, opacity: 1, offset: .5 },
    { transform: `translate(${ex}px,${ey}px) scale(.6)`, opacity: .95 },
  ], { duration: 640, easing: 'cubic-bezier(.45,.05,.55,.95)', fill: 'forwards' }).onfinish = () => {
    dot.remove();
    hud.style.display = 'inline-block';
    hud.animate([
      { transform: 'scale(1)', color: '#a98a4a' },
      { transform: 'scale(1.45)', color: '#a98a4a', offset: .35 },
      { transform: 'scale(1)' },
    ], { duration: 460, easing: 'ease-out' }).onfinish = () => { hud.style.display = ''; };
  };
}

let clearPrev = null;

/**
 * 落印：卡片淡入 → 印自上而下盖下（卡片一震、金线荡开）→ 停留 → 一粒金点飞向角上的印章计数 → 收起。
 * @param {number} index 城市序号（决定印的随机纹理与歪斜角度）
 * @param {object} city  SITES[i]（name / nameDe / stamp / role / poetDe）
 * @param {number} count 这是第几枚印
 */
export function showStampPop(index, city, count, { reduceMotion = false } = {}) {
  const host = document.getElementById('stampPop');
  if (!host) return;
  if (clearPrev) clearPrev();
  const px = Math.max(264, Math.min(480, Math.round(132 * (window.devicePixelRatio || 1))));
  host.innerHTML = cardHtml(city, count, px);
  const card = host.querySelector('.sp-card');
  const seal = host.querySelector('.sp-seal');
  const ring = host.querySelector('.sp-ring');
  drawSeal(host.querySelector('canvas'), city, index);

  const timers = [];
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));
  const done = () => { timers.forEach(clearTimeout); if (host.querySelector('.sp-card')) host.innerHTML = ''; };
  clearPrev = done;
  const rot = -(5 + (index * 37) % 9);   // 每座城的印歪的角度略有不同

  if (reduceMotion) {
    seal.style.opacity = '1';
    seal.style.transform = `rotate(${rot}deg)`;
    card.animate([{ opacity: 0 }, { opacity: 1, offset: .12 }, { opacity: 1, offset: .85 }, { opacity: 0 }], { duration: 2200, fill: 'forwards' });
    at(2200, done);
    return;
  }

  // 卡片淡入
  card.animate([
    { opacity: 0, transform: 'translateY(18px) rotate(-1.6deg)' },
    { opacity: 1, transform: 'translateY(0) rotate(0deg)' },
  ], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' });

  // 印自上而下盖下
  at(300, () => {
    seal.animate([
      { opacity: 0, transform: `scale(1.9) rotate(${rot - 16}deg)` },
      { opacity: 1, transform: `scale(1.12) rotate(${rot - 4}deg)`, offset: .62 },
      { opacity: 1, transform: `scale(1) rotate(${rot}deg)` },
    ], { duration: 400, easing: 'cubic-bezier(.55,.1,.85,.55)', fill: 'forwards' });
  });

  // 落下的一瞬：卡片一震、印泥微陷、一圈金线荡开
  at(700, () => {
    card.animate([
      { transform: 'translate(0,0) rotate(0deg)' },
      { transform: 'translate(1px,4px) rotate(.5deg)', offset: .22 },
      { transform: 'translate(-1px,-2px) rotate(-.25deg)', offset: .55 },
      { transform: 'translate(0,0) rotate(0deg)' },
    ], { duration: 300, easing: 'ease-out' });
    seal.animate([
      { transform: `scale(1) rotate(${rot}deg)` },
      { transform: `scale(.955) rotate(${rot}deg)`, offset: .35 },
      { transform: `scale(1.02) rotate(${rot}deg)`, offset: .7 },
      { transform: `scale(1) rotate(${rot}deg)` },
    ], { duration: 240, easing: 'ease-out', fill: 'forwards' });
    ring.animate([
      { opacity: .85, transform: 'scale(.72)' },
      { opacity: 0, transform: 'scale(1.75)' },
    ], { duration: 760, easing: 'cubic-bezier(.15,.7,.3,1)' });
  });

  // 一粒金点飞向角上的印章计数
  at(1450, () => flyDot(seal));

  // 停留后收起
  at(2200, () => {
    card.animate([
      { opacity: 1, transform: 'translateY(0)' },
      { opacity: 0, transform: 'translateY(-12px)' },
    ], { duration: 420, easing: 'ease-in', fill: 'forwards' });
  });
  at(2620, done);
}
