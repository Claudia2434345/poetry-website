import { T, world, v, pi, put, U, sheet, flat, shadowTexture } from './core.js'
import { OrbitControls } from './lib/OrbitControls.js'
export const renderer = new T.WebGLRenderer({
  antialias: false,
  powerPreference: 'high-performance',
  preserveDrawingBuffer: true,
})
document.body.appendChild(renderer.domElement)
const camera = new T.PerspectiveCamera(27, 1, 0.24, 135)
const ctl = new OrbitControls(camera, renderer.domElement)
ctl.enableDamping = true
ctl.dampingFactor = 0.12
ctl.zoomToCursor = true
ctl.maxDistance = 89
ctl.minDistance = 0.48
ctl.maxPolarAngle = Math.PI * 0.592
ctl.minPolarAngle = 0.015
ctl.screenSpacePanning = true
ctl.rotateSpeed = 0.65
export { camera, ctl }
renderer.shadowMap.enabled = true
renderer.shadowMap.type = T.PCFSoftShadowMap
renderer.shadowMap.autoUpdate = false
const key = put(world, new T.DirectionalLight(0xffefd0, 2.24), 15, 22, -6)
key.castShadow = true
key.shadow.mapSize.set(2048, 2048)
Object.assign(key.shadow.camera, { near: 0.3, far: 55, left: -18, right: 18, bottom: -18, top: 18 })
key.shadow.normalBias = 0.019
key.shadow.bias = -0.00017
world.add(new T.HemisphereLight(0xd6f6ff, 0x96cfde, 1.8))
world.fog = new T.FogExp2(0xbfe5ed, 0.0033)
const target = new T.WebGLRenderTarget(1, 1, {
  samples: 4,
  depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
  colorSpace: T.SRGBColorSpace,
})
const mirrorCam = new T.PerspectiveCamera()
export const pool = new T.Group()
world.add(pool)
export const air = new T.Group()
world.add(air)
function reflection(height) {
  const rt = new T.WebGLRenderTarget(1, 1, { colorSpace: T.SRGBColorSpace })
  const VP = new T.Matrix4()
  const clip = new T.Plane(v(0, 1, 0), -height + 0.004)
  function render() {
    const cam = mirrorCam
    cam.copy(camera)
    cam.position.y = height * 2 - camera.position.y
    const aim = camera.getWorldDirection(v())
    aim.y *= -1
    cam.up.copy(v(0, 1, 0).applyQuaternion(camera.quaternion))
    cam.up.y *= -1
    cam.lookAt(aim.add(cam.position))
    cam.updateMatrixWorld()
    VP.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)
    renderer.clippingPlanes = [clip]
    renderer.setRenderTarget(rt)
    renderer.render(world, cam)
  }
  return { render, rt, uniforms: { reflection: { value: rt.texture }, VP: { value: VP } } }
}
export const waterMirror = reflection(0),
  groundMirror = reflection(1.31)
const screen = new T.Scene(),
  ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0, 2)
const sky = new T.Mesh(
  new T.PlaneGeometry(2, 2),
  new T.ShaderMaterial({
    depthWrite: false,
    depthTest: false,
    uniforms: { ...U, aspect: { value: 1 }, rainbow: { value: 0 }, turn: { value: 0 } },
    vertexShader: `varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,1.,1.);}`,
    fragmentShader: `
  varying vec2 q;uniform float aspect,time,sun,rainbow,turn;
  float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
  float noise(vec2 p){vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);}
  void main(){
   vec2 u=vec2((q.x-.5)*aspect,q.y);
   vec2 p=vec2(u.x+turn+time*.006,q.y)*vec2(3.,7.);
   float n=noise(p)*.64+noise(p*2.5)*.23+noise(p*6.)*.09+noise(p*11.)*.04;
   vec3 col=mix(vec3(.87,.975,.97),vec3(.24,.694,.97),smoothstep(.43,1.26,u.y));
   col=mix(col,vec3(1.),smoothstep(.45,.72,n)*.76*smoothstep(.4,.75,u.y));
   col=mix(col,vec3(.36,.754,.856),.85*(1.-smoothstep(-.13,.63,u.y)));
   col+=vec3(.07,.054,.022)*pow(max(0.,1.-abs(u.x-.47)),3.);
   float arc=length(u-vec2(.38,.245))-.64;
   vec3 rb=vec3(.7)+.25*cos(arc*64.+vec3(-1.,1.,3.));
   col=mix(col,rb,rainbow*.57*(1.-smoothstep(.026,.04,abs(arc)))*smoothstep(.53,.85,u.y));
   gl_FragColor=vec4(col*(.8+.2*sun),1.);
  }`,
  }),
)
sky.frustumCulled = false
sky.renderOrder = -1e5
world.add(sky)
const ground = sheet(
  air,
  flat(0x307089, { transparent: true, map: shadowTexture(), opacity: 0.32, depthWrite: false }),
  -0.7,
  -2.82,
  0.65,
  39,
  37,
  0,
  -pi / 2,
)
const post = new T.ShaderMaterial({
  uniforms: {
    colorMap: { value: target.texture },
    depthMap: { value: target.depthTexture },
    pixel: { value: new T.Vector2() },
    weight: { value: 1 },
    sun: U.sun,
  },
  vertexShader: `varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader: `
 varying vec2 q;uniform vec2 pixel;uniform sampler2D colorMap,depthMap;uniform float weight,sun;
 float depth(vec2 p){return .24*135./(135.-texture2D(depthMap,p).r*134.76);}
 void main(){
   vec3 col=texture2D(colorMap,q).rgb;
   float z=depth(q);
   vec2 stepXY=pixel*weight;
   float scale=.6*z*stepXY.y;
   float line=0.,contact=0.;
   for(int k=0;k<4;k++){
    float a=float(k)*.785398;
    vec2 d=floor(vec2(sin(a),cos(a))*weight+.5)*pixel;
    float l=depth(q+d)-z, r=depth(q-d)-z;
    line+=smoothstep(.55,3.,abs(l+r)/scale)*(.29+.71*step(0.,l+r));
   }
   float radius=clamp(.3/scale,3.,42.);
   vec2 dir=vec2(1.,0.);
   for(int i=0;i<12;i++){
    dir=mat2(-.7374,.6755,-.6755,-.7374)*dir;
    float r=radius*(.1+.075*float(i));
    float dz=z-depth(q+pixel*floor(weight*dir*r+.5));
    contact+=clamp(dz/(scale*r)-.07,-.8,.8)*(1.-smoothstep(.12,.7,abs(dz)));
   }
   float e=min(1.,line*.355);
   float occ=clamp(contact*.061,0.,.40);
   col*=1.-occ*vec3(1.,.73,.58);
   col=mix(col,vec3(.008,.041,.076),e*.51*smoothstep(.0,.29,dot(col,vec3(.45))));
   col=mix(vec3(dot(col,vec3(.22,.66,.12))),col,1.113)*vec3(1.076,1.034,1.008);
   col=mix(col,vec3(1.,.959,.83),.07*smoothstep(.63,1.1,col.g)*sun);
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
  }`,
})
screen.add(new T.Mesh(new T.PlaneGeometry(2, 2), post))
let lastWidth, lastHeight
export function resize() {
  const w = innerWidth,
    h = innerHeight
  if (lastWidth === w && lastHeight === h) return false
  lastWidth = w
  lastHeight = h
  renderer.setSize(w, h, false)
  camera.aspect = w / h
  camera.updateProjectionMatrix()
  const s = Math.min(1.3, 2180 / h)
  // At UHD the raster already has sufficient detail. Limit multisample memory.
  target.samples = w * h > 5000000 ? 0 : 4
  target.setSize(Math.floor(w * s), Math.floor(h * s))
  for (const m of [waterMirror, groundMirror]) m.rt.setSize(Math.floor(w * 0.72), Math.floor(h * 0.72))
  post.uniforms.pixel.value.set(1 / target.width, 1 / target.height)
  post.uniforms.weight.value = Math.max(0.9, target.height / 1290)
  sky.material.uniforms.aspect.value = camera.aspect
  return true
}
resize()
export function draw(t, state) {
  sky.material.uniforms.turn.value = camera.rotation.y * 0.3
  sky.material.uniforms.rainbow.value = state.rainbow
  key.intensity = 2.57 * (0.6 + 0.4 * state.sun)
  camera.updateMatrixWorld()
  renderer.shadowMap.needsUpdate = true
  air.visible = pool.visible = false
  if (camera.position.y > 0) waterMirror.render()
  if (camera.position.y > 1.31) groundMirror.render()
  renderer.clippingPlanes = []
  air.visible = pool.visible = true
  ground.visible = camera.position.y > -1
  renderer.setRenderTarget(target)
  renderer.render(world, camera)
  renderer.setRenderTarget(null)
  renderer.render(screen, ortho)
}
