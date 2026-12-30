import {T,U} from './core.js'

// Integrate scattered key light inside the miniature. A roof, the moving
// tram or a bird can all interrupt a shaft, using the same shadow atlas.
export function aerial(source,key){
 const buffer=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
 const scene=new T.Scene()
 const uniforms={
  viewWorld:{value:new T.Matrix4()},lightProjection:{value:key.shadow.matrix},
  eye:{value:null},zMap:{value:source.depthTexture},shadowAtlas:{value:null},
  era:U.era,time:U.time,focus:{value:0},clip:{value:new T.Vector2()}
 }
 const pass=new T.ShaderMaterial({
  uniforms,depthTest:false,depthWrite:false,
  vertexShader:`
   uniform mat4 viewWorld;
   varying vec2 q;
   varying vec3 ray;
   void main(){
    q=uv;
    ray=(viewWorld*vec4(position.xy,0.,1.)).xyz;
    gl_Position=vec4(position.xy,0.,1.);
   }`,
  fragmentShader:`
   #include <packing>
   varying vec2 q;
   varying vec3 ray;
   uniform vec3 eye;
   uniform vec2 clip;
   uniform sampler2D zMap,shadowAtlas;
   uniform mat4 lightProjection;
   uniform float focus,era,time;
   void main(){
    float raw=texture2D(zMap,q).r;
    float z=-perspectiveDepthToViewZ(raw,clip.x,clip.y);
    float tag=clamp(.5+(z-focus)/56.,0.,1.);
    float from=max(.0,focus-11.);
    float to=min(z,focus+22.);
    if(raw>=.999999||to<=from){gl_FragColor=vec4(0.,0.,0.,tag);return;}
    float dt=(to-from)/14.;
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    vec3 stepRay=ray*dt;
    vec3 p=eye+ray*(from+dt*jitter);
    vec3 sp=(lightProjection*vec4(p,1.)).xyz;
    vec3 ds=mat3(lightProjection)*stepRay;
    float a=time*.17;
    mat2 turn=mat2(cos(a),sin(a),-sin(a),cos(a));
    float air=0.,sun=0.,beam=0.;
    for(int j=0;j<14;j++){
     vec2 edge=abs(p.xz+1.);
     float w=(1.-smoothstep(12.,15.,max(edge.x,edge.y)))*(1.-smoothstep(2.,8.6,p.y))*smoothstep(-.3,.3,p.y);
     if(w>.001){
      float shadowZ=unpackRGBAToDepth(texture2D(shadowAtlas,sp.xy));
      float open=smoothstep(-.0006,.0006,shadowZ-sp.z);
      float band=dot(p.xz,vec2(.38,-.31))-.08*time;
      w*=.91+.12*sin(band+.45*sin(band*2.2+p.y*.2));
      air+=w;
      sun+=w*open;
      if(era==5.){
       // The headlamp is mounted at local +X on the circular tramway.
       vec2 lamp=turn*p.xz-vec2(1.65,5.05);
       float x=clamp(lamp.x,0.,3.2);
       float width=.115+.234*x;
       vec2 crossSection=vec2(lamp.y,p.y-.816+.275*x)/width;
       beam+=exp(-dot(crossSection,crossSection)*1.46)*smoothstep(-.08,.1,lamp.x)*(1.-smoothstep(1.2,3.16,x));
      }
     }
     p+=stepRay;sp+=ds;
    }
    gl_FragColor=vec4(vec3(air/25.,sun/25.,beam*.65)*dt,tag);
   }`
 })
 scene.add(new T.Mesh(new T.PlaneGeometry(2,2),pass))
 return {texture:buffer.texture,draw(renderer,ortho,camera,focus){
  buffer.setSize(Math.ceil(source.width/3),Math.ceil(source.height/3))
  uniforms.eye.value=camera.position
  uniforms.viewWorld.value.extractRotation(camera.matrixWorld).multiply(camera.projectionMatrixInverse)
  uniforms.focus.value=focus
  uniforms.clip.value.set(camera.near,camera.far)
  uniforms.shadowAtlas.value=key.shadow.map.texture
  renderer.setRenderTarget(buffer)
  renderer.render(scene,ortho)
 }}
}

// Depth-aware upsampling keeps foreground cornices, lettering and fine
// silhouettes from acquiring a fringe of mist from the far side of town.
export const scatterLight=`
 uniform sampler2D airMap;
 vec3 atmosphereAt(float z,vec3 col){
  float tag=clamp(.5+(z-focus)/56.,0.,1.);
  vec2 s=2.35*pixel;
  vec4 total=vec4(0.);
  for(int j=0;j<4;j++){
   vec4 t=texture2D(airMap,q+s*(vec2(float(j%2),float(j/2))-.5));
   float diff=(tag-t.a)*23.;
   total+=vec4(t.rgb,1.)/(1.+diff*diff);
  }
  vec3 field=total.rgb/max(total.a,.13);
  bool night=era==3.||era==5.;
  vec3 tint=era==0.?vec3(.42,.185,.075):era==1.?vec3(.92,.80,.63):
            era==2.?vec3(1.,.556,.209):era==3.?vec3(.049,.111,.275):
            era==4.?vec3(.58,.314,.167):vec3(.059,.091,.166);
  float distant=smoothstep(-3.,14.,z-focus);
  float density=(night?.35:.255)*mix(.36,1.,distant);
  float lit=field.g*density;
  float haze=field.r*density;
  vec3 fill=night?vec3(.016,.025,.052):vec3(.128,.135,.153);
  vec3 scattered=fill*haze+tint*lit;
  scattered+=field.b*vec3(.53,.264,.081);
  return col*(1.-haze)+scattered;
 }
`
