import * as T from './lib/three.module.js'
import { RoundedBoxGeometry } from './lib/RoundedBoxGeometry.js'
export { T }
export const pi = Math.PI,
  tau = 2 * pi,
  v = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z),
  { sin, cos, pow, abs, sqrt } = Math
let seed = 7050826
export function rand(a = 0, b = 1) {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
  return a + ((b - a) * seed) / 4294967296
}
export const pick = (a) => a[Math.floor(rand(0, a.length))],
  clamp = (x) => Math.min(1, Math.max(0, x)),
  mix = (a, b, x) => a + (b - a) * x
export function smooth(a, b, x) {
  x = clamp((x - a) / (b - a))
  return x * x * (3 - 2 * x)
}
export const pulse = (a, b, c, d, x) => smooth(a, b, x) * smooth(d, c, x)
export const deck = 1.3,
  iron = 0x254252,
  dark = 0x172e3e,
  brass = 0xd19a54,
  rust = 0xb65b38,
  red = 0xf34627,
  yellow = 0xffbf20,
  cream = 0xfff6db,
  white = 0xfffef2,
  blue = 0x1987b2,
  cement = 0xe1decf,
  wood = 0xbb7c4b,
  mint = 0x58ccb9
export const world = new T.Scene(),
  root = new T.Group()
world.add(root)
export const U = { time: { value: 0 }, cloud: { value: -50 }, sun: { value: 1 }, wind: { value: 0 } }
export const updates = [],
  late = []
export function put(p, m, x, y, z, ry = 0) {
  m.position.set(x, y, z)
  m.rotation.y = ry
  p.add(m)
  return m
}
export function group(p = root, x = 0, y = 0, z = 0, ry = 0) {
  return put(p, new T.Group(), x, y, z, ry)
}
export function live(m, fn) {
  m.userData.live = true
  if (fn) updates.push(fn)
  return m
}
export function canvas(w, h, paint) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  paint(c.getContext('2d'), w, h)
  let tx = new T.CanvasTexture(c)
  tx.colorSpace = T.SRGBColorSpace
  tx.anisotropy = 8
  return tx
}
export function print(c, s, x, y, size, col, limit = 600, weight = 800, font = 'sans-serif') {
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.font = weight + ' ' + size + 'px ' + font + ', "Noto Sans CJK JP",sans-serif'
  c.fillStyle = col
  c.fillText(s, x, y, limit)
}
const mats = new Map(),
  geos = new Map()
function shade(sh) {
  sh.uniforms.cloud = U.cloud
  sh.vertexShader =
    'varying vec3 wPos;\n' +
    sh.vertexShader.replace(
      '#include <project_vertex>',
      '#include <project_vertex>\nwPos=(modelMatrix*vec4(transformed,1.)).xyz;',
    )
  sh.fragmentShader =
    'varying vec3 wPos; uniform float cloud;\n' +
    sh.fragmentShader
      .replace(
        '#include <lights_lambert_pars_fragment>',
        T.ShaderChunk.lights_lambert_pars_fragment.replace(
          'dotNL * directLight.color',
          '(0.35*dotNL+0.38*smoothstep(0.0,0.09,dotNL)+0.18*smoothstep(.53,.59,dotNL)+0.09*smoothstep(.86,.9,dotNL)) * directLight.color',
        ),
      )
      .replace(
        '#include <opaque_fragment>',
        `
 float shade=1.-smoothstep(4.,12.,abs(wPos.x-.5*wPos.z-cloud));
 outgoingLight-=shade*(reflectedLight.directDiffuse*.78+reflectedLight.indirectDiffuse*.12);
 vec3 N=inverseTransformDirection(normal,viewMatrix);
 float sky=max(0.,N.y);
 float fres=pow(1.-abs(dot(normal,normalize(vViewPosition))),4.);
 outgoingLight+=vec3(.42,.8,.9)*fres*(.047+.06*sky)+vec3(.002,.008,.014);
 outgoingLight=mix(outgoingLight,outgoingLight*vec3(.38,.83,.875)+vec3(0.,.09,.12),.8*smoothstep(0.,1.9,-wPos.y));
 #include <opaque_fragment>`,
      )
}
export function mat(c, opts) {
  if (c.isMaterial) return c
  let cached = !opts
  if (cached && mats.has(c)) return mats.get(c)
  const m = new T.MeshLambertMaterial({ color: c, ...opts })
  m.onBeforeCompile = shade
  if (cached) {
    mats.set(c, m)
    m.userData.solid = true
  }
  return m
}
export const flat = (color, opts) => new T.MeshBasicMaterial({ color, ...opts })
export const glass = flat(0xb4f5ff, { transparent: true, opacity: 0.095, depthWrite: false, side: T.DoubleSide })
export const glow = (color, strength = 0.4) => mat(color, { emissive: color, emissiveIntensity: strength })
export function mesh(p, g, c, x = 0, y = 0, z = 0, ry = 0) {
  const m = put(p, new T.Mesh(g, mat(c)), x, y, z, ry)
  m.castShadow = !m.material.transparent && !m.material.isMeshBasicMaterial && !m.material.isShaderMaterial
  m.receiveShadow = true
  return m
}
function geo(key, f) {
  if (!geos.has(key)) geos.set(key, f())
  return geos.get(key)
}
const cube = new T.BoxGeometry(),
  plane = new T.PlaneGeometry()
export function box(p, c, x, y, z, a, b, d, ry = 0, r = 0) {
  const g = r ? geo([a, b, d, r].join(), () => new RoundedBoxGeometry(a, b, d, 1, r)) : cube
  let m = mesh(p, g, c, x, y, z, ry)
  if (!r) m.scale.set(a, b, d)
  return m
}
export function orb(p, c, x, y, z, a, b = a, d = a, n = 10) {
  let g = geo('o' + n, () => new T.SphereGeometry(1, n, Math.max(4, Math.floor(n * 0.7))))
  let m = mesh(p, g, c, x, y, z)
  m.scale.set(a, b, d)
  return m
}
export function rock(p, c, x, y, z, a, b, d, detail = 0) {
  let m = mesh(
    p,
    geo('i' + detail, () => new T.DodecahedronGeometry(1, detail)),
    c,
    x,
    y,
    z,
    rand(0, tau),
  )
  m.scale.set(a, b, d)
  m.rotation.x = rand(-0.25, 0.25)
  return m
}
export function cyl(p, c, x, y, z, r, h, rTop = r, n = 16) {
  let k = 'c' + n + '_' + rTop / r
  let m = mesh(
    p,
    geo(k, () => new T.CylinderGeometry(rTop / r, 1, 1, n)),
    c,
    x,
    y,
    z,
  )
  m.scale.set(r, h, r)
  return m
}
const up = v(0, 1, 0)
export function rod(p, c, a, b, r, r2 = r, n = 8) {
  const A = v(...a),
    B = v(...b),
    M = A.clone().lerp(B, 0.5)
  let m = cyl(p, c, ...M.toArray(), r, A.distanceTo(B), r2, n)
  m.quaternion.setFromUnitVectors(up, B.sub(A).normalize())
  return m
}
export function ring(p, c, x, y, z, r, t, rx = 0, ry = 0, arc = tau, n = 24) {
  let m = mesh(
    p,
    geo('t' + [r, t, arc, n], () => new T.TorusGeometry(r, t, 7, n, arc)),
    c,
    x,
    y,
    z,
  )
  m.rotation.set(rx, ry, 0, 'YXZ')
  return m
}
export function wire(p, c, pts, r = 0.014, n = 0, sides = 6) {
  const curve = new T.CatmullRomCurve3(pts.map((a) => v(...a)))
  return mesh(p, new T.TubeGeometry(curve, n || pts.length * 3, r, sides, false), c)
}
export function sheet(p, c, x, y, z, w, h, ry = 0, rx = 0) {
  let m = mesh(p, plane, c, x, y, z)
  m.scale.set(w, h, 1)
  m.rotation.set(rx, ry, 0, 'YXZ')
  return m
}
export function label(p, x, y, z, w, h, paint, ry = 0, rx = 0, res = 512, opts = {}) {
  let tx = canvas(res, Math.round((res * h) / w), paint)
  return sheet(p, mat(white, { map: tx, alphaTest: 0.46, ...opts }), x, y, z, w, h, ry, rx)
}
export function geom(pos, idx, uv) {
  let g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  if (idx) g.setIndex(idx)
  if (uv) g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.computeVertexNormals()
  return g
}
export function quad(p, c, a, b, d, e) {
  return mesh(p, geom([...a, ...b, ...d, ...e], [0, 1, 2, 0, 2, 3], [0, 0, 1, 0, 1, 1, 0, 1]), c)
}
export function shadowTexture() {
  return canvas(128, 128, (c) => {
    let g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
    g.addColorStop(0, '#fff')
    g.addColorStop(0.43, '#ffffffaa')
    g.addColorStop(1, '#ffffff00')
    c.fillStyle = g
    c.fillRect(0, 0, 128, 128)
  })
}
const contact = flat(0x183649, { map: shadowTexture(), transparent: true, depthWrite: false, opacity: 0.43 })
export function ao(p, x, y, z, w, d, ry = 0) {
  return sheet(p, contact, x, y + 0.009, z, w, d, ry, -pi / 2)
}
// Collapse static meshes into indexed draws while preserving the moving subtrees.
const solid = mat(0xffffff, { vertexColors: true })
export function batch(base = root) {
  base.updateMatrix()
  const lists = new Map()
  function walk(o, M) {
    if (o.userData.live) {
      o.matrixAutoUpdate = true
      if (o.isGroup) batch(o)
      return
    }
    o.updateMatrix()
    const matrix = M.clone().multiply(o.matrix)
    if (o.isMesh) {
      let m = o.material.userData.solid ? solid : o.material
      if (!lists.has(m)) lists.set(m, [])
      lists.get(m).push([o, matrix])
    } else o.children.forEach((k) => walk(k, matrix))
  }
  base.children.forEach((o) => walk(o, new T.Matrix4()))
  for (const [m, list] of lists) {
    if (list.length < 2) continue
    let count = 0,
      ni = 0
    for (let [o] of list) {
      count += o.geometry.attributes.position.count
      ni += o.geometry.index?.count || o.geometry.attributes.position.count
    }
    let positions = new Float32Array(count * 3),
      normals = new Float32Array(count * 3),
      colors = m === solid ? new Float32Array(count * 3) : null,
      uv = new Float32Array(count * 2)
    let ind = count > 65535 ? new Uint32Array(ni) : new Uint16Array(ni)
    let i = 0,
      j = 0,
      q = v(),
      normalM = new T.Matrix3()
    for (let [o, matrix] of list) {
      let g = o.geometry,
        A = g.attributes
      let nc = A.position.count
      normalM.getNormalMatrix(matrix)
      for (let k = 0; k < (g.index?.count || nc); k++) ind[j++] = i + (g.index ? g.index.getX(k) : k)
      for (let k = 0; k < nc; k++, i++) {
        q.fromBufferAttribute(A.position, k)
          .applyMatrix4(matrix)
          .toArray(positions, i * 3)
        if (A.normal)
          q.fromBufferAttribute(A.normal, k)
            .applyNormalMatrix(normalM)
            .toArray(normals, i * 3)
        if (A.uv) {
          uv[i * 2] = A.uv.getX(k)
          uv[i * 2 + 1] = A.uv.getY(k)
        }
        if (colors) o.material.color.toArray(colors, i * 3)
      }
      o.removeFromParent()
    }
    const g = new T.BufferGeometry()
    for (let [name, arr] of Object.entries({ position: positions, normal: normals, color: colors, uv }))
      if (arr) g.setAttribute(name, new T.BufferAttribute(arr, name === 'uv' ? 2 : 3))
    g.setIndex(new T.BufferAttribute(ind, 1))
    mesh(base, g, m)
  }
}
