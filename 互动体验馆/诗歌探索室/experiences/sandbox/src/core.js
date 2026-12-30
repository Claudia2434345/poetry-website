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
export const U = { lightDir:{value:v()}, street:{value:null},reflectionVP:{value:new T.Matrix4()}, era:{value:0}, dusk:{value:0}, time: { value: 0 }, cloud: { value: -50 }, sun: { value: 1 }, wind: { value: 0 } }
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
// World-space mineral grain. Mipmaps keep oblique paving and masonry
// stable during a dolly. A private seed preserves the town layout.
function mineralNoise(){
  let seed=76231
  const data=Uint8Array.from({length:256*256*4},()=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    return seed>>>24
  })
  const map=new T.DataTexture(data,256,256)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.generateMipmaps=true
  map.minFilter=T.LinearMipmapLinearFilter
  map.magFilter=T.LinearFilter
  map.needsUpdate=true
  return map
}
const mineral={value:mineralNoise()}
function shade(sh) {
  sh.uniforms.mineral=mineral
  sh.uniforms.street = U.street
  sh.uniforms.reflectionVP = U.reflectionVP
  sh.uniforms.lightDir = U.lightDir
  sh.uniforms.era = U.era
  sh.uniforms.dusk = U.dusk
  sh.uniforms.cloud = U.cloud
  sh.uniforms.time = U.time
  sh.vertexShader =
    'varying vec3 wPos;\n' +
    sh.vertexShader.replace(
      '#include <project_vertex>',
      '#include <project_vertex>\nwPos=(modelMatrix*vec4(transformed,1.)).xyz;',
    )
  sh.fragmentShader =
     `varying vec3 wPos; uniform vec3 lightDir; uniform mat4 reflectionVP; uniform sampler2D street,mineral; uniform float cloud,time,dusk,era;
    float grain(vec3 p){
      p=fract(p*vec3(.1031,.103,.0973));
      p+=dot(p,p.yxz+33.33);
      return fract((p.x+p.y)*p.z);
    }
    float paving(vec2 p){
      vec2 width=fwidth(p);
      p.x+=mod(floor(p.y),2.)*.5;
      vec2 edge=abs(fract(p)-.5);
      float block=grain(vec3(floor(p),31.));
      vec2 cracks=smoothstep(.448-width*.34,vec2(.499)+width*.08,edge);
      float corner=smoothstep(.55,.69,length(edge));
      float face=.81+.3*block-.43*max(cracks.x,cracks.y)-.17*corner;
      return mix(face,.915,smoothstep(.19,.83,max(width.x,width.y)));
    }
    ` +
    sh.fragmentShader
      .replace(
        '#include <opaque_fragment>',
        `
 vec3 N=inverseTransformDirection(normal,viewMatrix);
 vec3 V=normalize(cameraPosition-wPos);
 vec3 L=lightDir;
 vec3 H=normalize(V+L);
 vec3 R=reflect(-V,N);
 float fres=pow(clamp(1.-abs(dot(N,V)),0.,1.),3.);
 float pixelWorld=length(fwidth(wPos));
 vec2 surfaceUV=wPos.xz+vec2(.61,.79)*wPos.y;
 vec4 pore=texture2D(mineral,surfaceUV*.315);
 vec4 patina=texture2D(mineral,surfaceUV*.052);
 float fleck=pore.r,weather=patina.g;
 float r=length(wPos.xz);
 float w=wPos.y;
 vec3 pigment=diffuseColor.rgb;
 bool gilded=distance(pigment,vec3(.694,.352,.084))<.021;
 float cloudLight=sin(wPos.x*.37-wPos.z*.26+time*.29);
 outgoingLight*=.9+.084*fleck+.098*weather+.037*cloudLight;
 float rimLight=pow(1.-clamp(dot(N,V),0.,1.),3.)*max(0.,dot(N,normalize(vec3(-.62,.48,-.6))));
 outgoingLight+=rimLight*(era==3.||era==5.?vec3(.23,.38,.65):vec3(.47,.24,.095));
 outgoingLight+=pigment*(.03+.06*max(dot(-L,N),0.))*vec3(.85,.84,.91);
 if(distance(pigment,vec3(.02217,.1878,.23455))<.013){
   vec2 river=wPos.xz;
   float curl=sin(river.x*11.+time*.8+sin(river.y*5.));
   float flow=sin(river.y*21.+time*1.3+curl*1.4)+.45*sin(51.*river.y-time*2.+river.x*23.);
   float shimmer=smoothstep(.87,1.43,flow);
   float sparkle=pow(.5+.5*cos(8.*river.x+time*.82+flow),7.);
   vec3 mirror=mix(vec3(.027,.148,.184),vec3(.007,.046,.112),dusk);
   outgoingLight=mirror*(.81+flow*.16)+vec3(.33,.54,.65)*shimmer*(.28+.7*sparkle);
   outgoingLight+=vec3(.84,.68,.38)*sparkle*shimmer*(.62+.31*curl);
 }else if(gilded){
   float sky=smoothstep(-.09,.075,R.y);
   float panel=pow(max(0.,dot(R,normalize(vec3(.35,.43,.86)))),16.);
   float strip=pow(max(0.,1.-abs(R.y-.36)),26.);
   float highlight=pow(max(dot(H,N),0.),80.);
   float env=.082+.42*sky+.65*strip+1.67*panel+.4*fres;
   env+=.58*pow(max(0.,1.-abs(R.y+.42)),18.);
   outgoingLight=outgoingLight*.28+env*vec3(.95,.504,.172)+vec3(1.,.85,.56)*highlight*2.8;
 }else{
   outgoingLight+=vec3(.141,.133,.12)*fres*max(.0,N.y+.27);
   if(N.y>.92 && w>=-.005 && w<.091){
     float angle=atan(wPos.z,wPos.x);
     vec2 blocks=r<4.65 ? vec2(angle*15.278,r*4.1):wPos.xz*vec2(2.74,5.48);
     // Eroded joints and a narrow highlight on the sunward bevel.
     blocks+=.039*(pore.gb-.5)+.055*(patina.rg-.5);
     float cobble=paving(blocks);
     vec2 seam=fract(blocks+vec2(.5*mod(floor(blocks.y),2.),0.))-.5;
     vec2 bevel=sign(seam)*smoothstep(vec2(.32),vec2(.456),abs(seam));
     float closeStone=1.-smoothstep(.016,.073,pixelWorld);
     vec2 side=r<4.65?vec2(dot(L.xz,vec2(-sin(angle),cos(angle))),dot(L.xz,vec2(cos(angle),sin(angle)))):L.xz;
     cobble*=1.+closeStone*(.118*dot(bevel,side)+.072*(patina.a-.5));
     float skylight=era==3.?.54:era==5.?.35:era==0.?.73:.86;
     outgoingLight*=cobble*skylight;
     float lantern=length(vec2(r-4.26,sin(angle*5.)*1.65));
     if(era!=5.)outgoingLight+=dusk*vec3(.63,.235,.052)*exp(-1.72*lantern*lantern);
     if(era==3.){
       outgoingLight+=vec3(.49,.191,.048)*exp(-1.58*abs(r-2.16))*(.54+.51*cobble);
       vec2 flower=wPos.xz-vec2(5.6,-2.);
       outgoingLight+=vec3(.025,.087,.48)*exp(-.27*dot(flower,flower));
     }
     outgoingLight*=.76+.24*smoothstep(1.75,3.09,r);
     // Reflected gaslight on the polished stone paving.
     float wet=era==5.?1.:(era==3.?.55:.23);
     vec2 wobble=vec2(.016*weather,.021*fleck);
     
     vec2 litPos=wPos.xz-V.xz*1.255/max(.2,V.y)+wobble;
     float litA=atan(litPos.y,litPos.x);
     float smear=length(vec2(length(litPos)-4.26,sin(litA*5.)*.94));
     if(era!=5.)outgoingLight+=wet*vec3(.69,.32,.076)*exp(-2.7*smear)*(.36+.82*weather);
     outgoingLight+=wet*vec3(.032,.054,.089)*pow(1.-V.y,1.26)*(.2+fleck);
     if(era==5.){
       // Broken reflections follow the real tram and shop windows across
       // individual blocks in the wet cobblestones.
       vec4 mirrorClip=reflectionVP*vec4(wPos.x,.071,wPos.z,1.);
       vec2 uv=mirrorClip.xy/mirrorClip.w*.5+.5;
       float tile=grain(vec3(floor(blocks),8.));
       float pool=.5+.25*sin(wPos.x*2.73+sin(wPos.z*1.64))+.25*sin(wPos.z*3.24+.88*cos(wPos.x*4.));
       float slick=smoothstep(.38,.78,pool+.16*(weather-.5));
       vec2 rough=vec2(patina.b-.5,weather-.5)*vec2(.006,.011)+vec2(.003,.005)*(pore.ga-.5);
       rough+=vec2(.002,.005)*(tile-.5)+bevel*.0038*closeStone;
       rough*=mix(1.21,.24,slick);
       rough+=vec2(.00086,.00136)*sin(23.*wPos.xz+17.*wPos.zx+time*3.);
       outgoingLight*=.73-.24*slick;
       vec2 sampleUV=clamp(uv+rough,.002,.998);
       vec2 blurY=vec2(0.,.0014+.0056*(1.-slick));
       vec3 refl=texture2D(street,sampleUV).rgb*.52;
       refl+=(texture2D(street,sampleUV+blurY).rgb+texture2D(street,sampleUV-blurY).rgb)*.24;
       float gloss=clamp(.304+.256*tile+.124*weather+.084*fleck+.276*slick,.12,.91);
       outgoingLight+=refl*gloss*gloss*(.95+.59*pow(1.-V.y,2.))*cobble;
       float turn=time*.17;
       vec2 local=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*wPos.xz;
       vec2 lamp=local-vec2(1.65,5.05);
       float span=max(.001,.125+.24*lamp.x);
       vec2 offAxis=vec2(lamp.y,.816-w-.275*lamp.x)/span;
       float cone=exp(-1.23*dot(offAxis,offAxis))*smoothstep(.3,1.4,lamp.x)*(1.-smoothstep(2.,3.45,lamp.x));
       outgoingLight+=vec3(.49,.224,.058)*cone*cobble*(.61+.39*slick);
       float neon=cos(angle*9.+.5*sin(time*.29));
       float u=litPos.x+.23*weather;
       float z=litPos.y+.28*fleck;
       vec3 lamps=vec3(.58,.24,.052)*exp(-.26*dot(vec2(u+7.9,z+2.4),vec2(u+7.9,z+2.4)));
       lamps+=vec3(.013,.37,.49)*exp(-.78*abs(u-9.8)-.31*abs(z+1.));
       lamps+=vec3(.54,.051,.22)*exp(-.76*abs(u-8.5)-.28*abs(z+2.9));
       lamps+=vec3(.07,.04,.093)*exp(-.41*abs(r-6.8))*(.55+.5*neon);
       outgoingLight+=lamps*(.17+weather*fleck*.73);
       outgoingLight+=vec3(.41,.174,.04)*exp(-1.36*abs(length(litPos)-5.)-1.44*abs(sin(litA-1.57+time*.17)*5.))*(.31+weather);

       outgoingLight+=mix(vec3(.19,.034,.084),vec3(.014,.123,.218),.5+.5*neon)*exp(-1.7*abs(r-2.34))*(.24+fleck);
     }
   }
   if(era==5.&&w>1.81&&N.y>.42){
     float gleam=pow(max(0.,dot(R,normalize(vec3(.27,.48,-.86)))),13.);
     outgoingLight*=.85;
     outgoingLight+=vec3(.17,.27,.45)*(.035+.11*fres+gleam*.46)*(.66+weather*.38);
   }
   if(N.y>.16&&N.y<.978&&w>1.88&&r>4.7){
     vec2 slope=vec2(dot(wPos.xz,normalize(vec2(-N.z,N.x))),w);
     float tile=paving(slope*vec2(5.4,9.6));
     outgoingLight*=.16+.84*tile;
     float roofShine=pow(max(0.,dot(N,H)),19.);
     outgoingLight+=vec3(.34,.32,.29)*roofShine*tile*(.6+.48*weather);
   }
   if(abs(N.y)<.06&&w>.22&&w<4.3&&r>5.15){
     float wash=.68+.32*smoothstep(.0,.31,fract(w*1.037));
     if(pigment.r>.28){
       vec2 wallST=vec2(dot(wPos.xz,vec2(-N.z,N.x)),w);
       float joint=paving(wallST*vec2(2.25,4.35));
       outgoingLight*=.78+.231*joint;
     }
     outgoingLight*=mix(1.,wash,.68);
     if(pigment.r<.055 && pigment.g<.044){
       float skyBand=smoothstep(-.54,-.08,R.y+.12*R.x);
       outgoingLight+=vec3(.032,.049,.067)*(.22+.78*skyBand)+vec3(.082,.074,.061)*fres;
     }
   }
   if(w<-.13){
     vec3 bed=wPos*vec3(6.,12.,6.);
     float strata=sin(w*32.+sin((wPos.x+wPos.z)*3.)*.6+sin(wPos.x-wPos.z)*.8);
     outgoingLight*=.87+.19*weather+.17*(grain(floor(bed))-.5)+.067*strata;
   }
   if(abs(N.y)<.06&&w<-.07){
     outgoingLight*=.32+.67*paving(vec2(wPos.x+wPos.z,w)*vec2(1.8,4.5));
   }
   if(w>.09 && w<1.27)outgoingLight*=.66+.34*smoothstep(.0,.82,w);
   if(w<-.03)outgoingLight*=mix(.99,.52,smoothstep(.0,1.77,-w));
   float green=smoothstep(.03,.24,pigment.g-pigment.r);
   if(green>.09&&w>.18){
     float leaves=patina.a;
     float tint=.59+.42*weather+.34*leaves;
     outgoingLight*=mix(1.,tint,green);
     outgoingLight+=vec3(.048,.069,.012)*green*max(0.,dot(N,L))*leaves;
   }
   outgoingLight+=vec3(.052,.12,.11)*green*pow(max(0.,dot(H,N)),19.);
 }
 outgoingLight*=1.-(era==0.?.28:.13)*smoothstep(8.,17.,r);
 if(era==2.||era==4.||era==0.){
   float sunlight=smoothstep(-10.,14.,wPos.x-wPos.z*.69);
   outgoingLight*=mix(vec3(.76,.79,.88),vec3(1.14,1.045,.94),sunlight);
 }
 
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
// In an HDR buffer additive blending can push alpha above one. Accumulate
// light in RGB, while the coverage channel stays a standard over operation.
export const flat = (color, opts) => {
  const m=new T.MeshBasicMaterial({color,...opts})
  if(opts?.blending===T.AdditiveBlending){
    m.blending=T.CustomBlending
    m.blendSrc=T.SrcAlphaFactor
    m.blendDst=T.OneFactor
    m.blendSrcAlpha=T.OneFactor
    m.blendDstAlpha=T.OneMinusSrcAlphaFactor
  }
  return m
}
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
const contact = flat(0x211813, { map: shadowTexture(), transparent: true, depthWrite: false, opacity: 0.43 })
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
    mesh(base, g, m).geometry.userData.merged=true
  }
}

// Subtle irregular variations, synchronised within each window.
export function hearth(color){
 const m=flat(color)
 m.onBeforeCompile=sh=>{
  sh.uniforms.time=U.time
  sh.vertexShader='varying vec3 wall;\n'+sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nwall=(modelMatrix*vec4(transformed,1.)).xyz;')
  sh.fragmentShader='uniform float time;varying vec3 wall;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
    float seed=dot(floor(wall+vec3(.5,.04,.5)),vec3(5.3,2.68,1.81));
    float flame=.8+.12*sin(seed+time*1.61)+.068*cos(4.63*time+seed)+.025*sin(time*9.+seed*3.);
    outgoingLight*=vec3(1.1,flame,.81*flame)*(1.45+.19*sin(seed+time*.44));
    #include <opaque_fragment>`)
 }
 return m
}
export function reseed(i){seed=7050826+i;U.era.value=i}
