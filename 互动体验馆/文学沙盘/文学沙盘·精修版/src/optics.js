import {T} from './core.js'

// Keep light scatter in linear space. Alpha carries a softened coverage mask
// for the cast shadow under the diorama.
export function diffusion(source){
 const a=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
 const b=a.clone()
 const scene=new T.Scene()
 const u={map:{value:null},dir:{value:new T.Vector2()},sampleSize:{value:new T.Vector2()}}
 const pass=new T.ShaderMaterial({
  uniforms:u,depthWrite:false,depthTest:false,
  vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`
  varying vec2 q;uniform sampler2D map;uniform vec2 dir,sampleSize;
  void main(){
    if(dir.x+dir.y==0.){
      vec4 total=vec4(0.);
      for(int i=0;i<4;i++){
        vec2 shift=vec2(float(i%2),float(i/2))-.5;
        vec4 s=texture2D(map,q+shift*sampleSize);
        float peak=max(max(s.r,s.g),s.b);
        float hot=smoothstep(.8,1.65,peak)*smoothstep(.12,.73,peak-min(s.b,s.g)+.12*peak);
        total+=vec4(s.rgb*hot,s.a);
      }
      gl_FragColor=total*.25;
    }else{
      vec4 color=.227027*texture2D(map,q);
      for(int i=-1;i<=1;i+=2){
        color+=.316216*texture2D(map,q+float(i)*dir*1.38462);
        color+=.070270*texture2D(map,q+float(i)*dir*3.23077);
      }
      gl_FragColor=color;
    }
  }`
 })
 scene.add(new T.Mesh(new T.PlaneGeometry(2,2),pass))
 function step(renderer,ortho,input,output,x,y){
  u.map.value=input.texture
  u.dir.value.set(x/output.width,y/output.height)
  renderer.setRenderTarget(output)
  renderer.render(scene,ortho)
 }
 return {
  texture:a.texture,
  draw(renderer,ortho){
   const w=Math.ceil(source.width/4),h=Math.ceil(source.height/4)
   a.setSize(w,h);b.setSize(w,h)
   u.sampleSize.value.set(2/source.width,2/source.height)
   step(renderer,ortho,source,a,0,0)
   step(renderer,ortho,a,b,1.35,0)
   step(renderer,ortho,b,a,0,1.35)
  }
 }
}
