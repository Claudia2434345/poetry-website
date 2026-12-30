import {T,world} from './core.js'

// A short spiral at the solved landmark. The scene's depth buffer occludes
// sparks behind the roofs and the stream's existing reflection pass sees them.
export function embers(){
 const geometry=new T.BufferGeometry()
 const seeds=[]
 for(let i=0;i<100;i++)seeds.push(i*2.399963,(i*37%101)/101,(i*89%101)/101)
 geometry.setAttribute('position',new T.Float32BufferAttribute(seeds,3))
 const uniforms={age:{value:0},size:{value:1}}
 const material=new T.ShaderMaterial({
  uniforms,transparent:true,depthWrite:false,blending:T.CustomBlending,
  blendSrc:T.SrcAlphaFactor,blendDst:T.OneFactor,
  blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,
  vertexShader:`
   uniform float age,size;
   varying float intensity;
   void main(){
    float t=clamp((age-.32*position.y)*.71,0.,1.);
    float angle=position.x+t*2.2;
    float r=(.4+position.z)*(.56+sin(t*2.95));
    vec3 p=vec3(sin(angle)*r, t*(2.6+position.y*2.4)-.82,cos(angle)*r);
    vec4 v=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*v;
    intensity=sin(3.14159*t)*(.73+.27*cos(position.x+age*13.));
    gl_PointSize=max(1.,size*(.65+position.y)*intensity);
   }`,
  fragmentShader:`
   varying float intensity;
   void main(){
    vec2 p=gl_PointCoord*2.-1.;
    float r=dot(p,p);
    float glow=exp(-r*5.)*.39+exp(-r*34.);
    gl_FragColor=vec4(3.65,1.91,.48,min(1.,glow*intensity));
   }`
 })
 const cloud=new T.Points(geometry,material)
 cloud.frustumCulled=false
 cloud.visible=false
 world.add(cloud)
 let start=-10
 return {
  light(p,t){
   cloud.position.copy(p)
   cloud.visible=true
   start=t
   uniforms.size.value=Math.min(28,Math.max(12,innerHeight*.021))
  },
  update(t,show){
   if(!cloud.visible)return
   uniforms.age.value=t-start
   if(!show||t-start>1.76)cloud.visible=false
  }
 }
}
