import {aerial,scatterLight} from './aerial.js'
import {reflect} from './water.js'
import { atmosphere } from './atmosphere.js'
import { diffusion } from './optics.js'
import { T, world, put, U } from './core.js'
import { DioramaControls,depthPicker } from './navigation.js'
export const renderer = new T.WebGLRenderer({
  antialias: false,
  powerPreference: 'high-performance',
  alpha: true,
})
document.querySelector('#model').appendChild(renderer.domElement)
const camera = new T.PerspectiveCamera(27, 1, 0.24, 135)
camera.layers.enable(1)
const ctl = new DioramaControls(camera, renderer.domElement)
export { camera, ctl }
renderer.shadowMap.enabled = true
renderer.shadowMap.type = T.PCFSoftShadowMap
renderer.shadowMap.autoUpdate = false
const key = put(world, new T.DirectionalLight(0xffefd0, 2.24), 16, 20, -8)
key.castShadow = true
key.shadow.mapSize.setScalar(innerWidth>900?3072:2048)
Object.assign(key.shadow.camera, { near: 0.3, far: 66, left: -23, right: 23, bottom: -23, top: 23 })
key.shadow.camera.updateProjectionMatrix()
key.shadow.normalBias = 0.012
key.shadow.bias = -0.00010
const sky=atmosphere()
const back=put(world,new T.DirectionalLight(),-12,9,-13)
const fill = new T.HemisphereLight()
world.add(fill)
// The key grazes the plaster at sunset. A warm street bounce faces the shadow
// side, while a cooler rim separates the night roofs from the horizon.
const bounce=put(world,new T.DirectionalLight(),-3,3.8,15)

export function lighting(i){
 sky.set(i)
 const night=[0,3,5].includes(i)
 U.dusk.value=night?1:.15
 key.position.set(...[[18,14,-5],[-11,18,19],[21,12,-6],[8,16,-22],[20,12,-7],[6,19,-17]][i])
 U.lightDir.value.copy(key.position).normalize()
 key.color.set([0xffe6bd,0xfff4e7,0xffdfae,0xc3d9ff,0xffd5a0,0xbddcff][i])
 key.intensity=[3.74,3.21,3.58,3.62,3.89,2.72][i]
 back.position.set(...(i===1?[15,10,-8]:[-13,7,-12]))
 back.color.set([0xffcc94,0xc5dfff,0xffc785,0x94baff,0xffb075,0x83c5ff][i])
 back.intensity=[.94,1.18,1.11,1.03,1.26,1.09][i]
 fill.color.set([0xffece1,0xe4efff,0xe5efff,0xb4c6ff,0xffecdf,0xc1d3ff][i])
 fill.groundColor.set([0xb88b72,0xe6d3be,0xe7bc94,0x8a7481,0xb3978a,0xae827e][i])
 fill.intensity=[.64,1.1,.94,.68,.83,.73][i]
 bounce.position.x=i===1?15:-3
 bounce.color.set([0xffdbb5,0xfffaff,0xffebdc,0xffc5a9,0xffebda,0xffb285][i])
 bounce.intensity=[.31,.4,.31,.27,.31,.29][i]
}
// Render in linear light. Some WebGL drivers expose float render targets
// without multisampling. Keep an 8-bit sRGB path for those GPUs.
const gl=renderer.getContext()
const hdr=renderer.extensions.has('EXT_color_buffer_float')&&
 gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES)?.includes(4)
const target = new T.WebGLRenderTarget(1, 1, {
  samples: 4,
  depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType),
  type: hdr ? T.HalfFloatType : T.UnsignedByteType,
  colorSpace: hdr ? T.LinearSRGBColorSpace : T.SRGBColorSpace,
})
ctl.pick=depthPicker(renderer,target,camera)
const screen = new T.Scene(), ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0, 2)
const scatter=diffusion(target),air=aerial(target,key)
const post = new T.ShaderMaterial({
  uniforms: {
    focus:{value:50},
    skyMap:{value:sky.buffer.texture},
    airMap:{value:air.texture},
    bloomMap:{value:scatter.texture},
    nearPlane:{value:.24},farPlane:{value:135},
    colorMap: { value: target.texture },
    depthMap: { value: target.depthTexture },
    pixel: { value: new T.Vector2() },
    era: U.era,
  },
  vertexShader: `varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader: `
 varying vec2 q;uniform vec2 pixel;uniform sampler2D colorMap,depthMap;uniform float era;
 uniform float nearPlane,farPlane,focus;
 uniform sampler2D skyMap,bloomMap;
 ${scatterLight}
 float dither(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))))-.5;}
 float depth(vec2 p){return nearPlane*farPlane/(farPlane-texture2D(depthMap,p).r*(farPlane-nearPlane));}
 void main(){
   vec4 src=texture2D(colorMap,q);
   src.a=clamp(src.a,0.,1.);
   vec3 bg=texture2D(skyMap,q).rgb;
   vec3 halo=texture2D(bloomMap,q).rgb;
   float shadow=texture2D(bloomMap,q+vec2(.007,.022)).a;
   float grain=dither(gl_FragCoord.xy)*.006;
   bg=bg*(1.-.53*shadow*(1.-smoothstep(.34,.55,q.y)))+halo*.21;
   float macro=1.-smoothstep(16.,24.,focus);
   if(src.a<.001){gl_FragColor=vec4(bg+grain,1.);return;}
   float z=depth(q);
   vec3 col=src.rgb/max(src.a,.2);
   // Keep contact shading local to a crease. Reject both taps when a
   // pair straddles an unrelated surface, especially a foreground figure.
   float footprint=max(.0001,.48*z*pixel.y);
   float contact=0.;
   for(int i=0;i<4;i++){
     float a=float(i)*.785398;
     vec2 dir=vec2(cos(a),sin(a));
     for(int j=1;j<=2;j++){
       float r=1.5*float(j);
       vec2 d=pixel*floor(dir*r+.5);
       vec2 dz=z-vec2(depth(q+d),depth(q-d));
       float span=footprint*r;
       float edge=max(abs(dz.x),abs(dz.y));
       float confidence=1.-smoothstep(2.*span,5.*span,edge);
       contact+=confidence*smoothstep(.18,1.6,(dz.x+dz.y)/span);
     }
   }
   col*=1.-.024*contact*vec3(.97,1.,1.);
   // Local contrast with a bounded correction on high-contrast edges.
   vec2 dx=vec2(pixel.x,0.),dy=vec2(0.,pixel.y);
   vec3 avg=(texture2D(colorMap,q+dx).rgb+texture2D(colorMap,q-dx).rgb+
             texture2D(colorMap,q+dy).rgb+texture2D(colorMap,q-dy).rgb)*.25;
   vec3 limit=min(vec3(.024),col*.1+.001);
   col+=clamp((src.rgb-avg)*.2,-limit,limit)*smoothstep(.85,1.,src.a);
   col=atmosphereAt(z,col);
   float night=(era==3.||era==5.)?1.:0.;
   float day=(era==1.||era==2.)?1.:0.;
   float luma=dot(col,vec3(.2126,.7152,.0722));
   col=mix(vec3(luma),col,1.036+night*.035);
   col+=halo*mix(vec3(.245,.201,.17),vec3(.065),day);
   col=max(vec3(0.),col);
   // Linear midtones and a smooth film shoulder. Keep coloured highlights.
   col*=mix(1.225,1.42,night)-day*.06;
   col*=smoothstep(.0,.076,luma)*.19+.81;
   vec3 excess=max(col-.51,0.);
   col=min(col,vec3(.51))+.49*excess/(excess+.49);
   col+=vec3(.001,.0011,.0017);
   if(macro>0.&&era==2.){
     float sunward=smoothstep(.15,1.,q.x);
     col+=vec3(.065,.028,.005)*sunward*macro*smoothstep(2.,9.,z-focus);
   }
   vec3 displayRGB=linearToOutputTexel(vec4(col,1.)).rgb;
   gl_FragColor=vec4(mix(bg,displayRGB,src.a)+grain,1.);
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
  renderer.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(3700000/(w*h))))
  renderer.setSize(w, h, false)
  camera.aspect = w / h
  camera.updateProjectionMatrix()
  const s = Math.min(Math.min(2,Math.max(1.42,devicePixelRatio)), Math.sqrt(3650000/(w*h)))
  // At UHD the raster already has sufficient detail. Limit multisample memory.
  target.samples = w * h > 5000000 ? 0 : 4
  target.setSize(Math.floor(w * s), Math.floor(h * s))
  post.uniforms.pixel.value.set(1 / target.width, 1 / target.height)
  return true
}
export function draw(t) {
  const near=Math.max(.24,Math.min(10.,camera.position.length()-29))
  if(near!==camera.near){camera.near=near;camera.updateProjectionMatrix()}
  post.uniforms.nearPlane.value=near
  post.uniforms.farPlane.value=camera.far
  U.time.value=t
  camera.updateMatrixWorld()
  reflect(renderer,camera)
  renderer.shadowMap.needsUpdate = true
  renderer.setRenderTarget(target)
  renderer.render(world, camera)
  post.uniforms.focus.value=camera.position.distanceTo(ctl.target)
  air.draw(renderer,ortho,camera,post.uniforms.focus.value)
  scatter.draw(renderer,ortho)
  sky.draw(renderer,ortho,camera)
  renderer.setRenderTarget(null)
  renderer.render(screen, ortho)
}
