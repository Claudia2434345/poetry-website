import * as THREE from 'three';
import { NOISE_GLSL } from './planet-shading.js';
import { R } from './planet-surface.js';
import { mulberry32, createNoise3D } from './noise.js';

const rand = mulberry32(777);

export function createSky(renderer) {
  const group = new THREE.Group(); group.name = 'sky';
  // dome with soft nebulae
  const dome = new THREE.Mesh(new THREE.SphereGeometry(400, 48, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { uSun: { value: new THREE.Vector3(-0.5, 0.6, 0.6).normalize() } },
    vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); gl_Position.z = gl_Position.w; }`,
    fragmentShader: `varying vec3 vDir; uniform vec3 uSun;
      float h(vec3 p){ p=fract(p*0.3183099+.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
      float n(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f);
        return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
                   mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
      float fbm(vec3 p){ float s=0.0, a=0.5; for(int i=0;i<5;i++){ s+=a*n(p); p*=2.03; a*=0.5; } return s; }
      void main(){
        vec3 d = normalize(vDir);
        // 灰紫天顶过渡到灰粉与蜜桃色，暖色在左下方稍亮。
        float cloud = fbm(d*3.5 + vec3(2.0));
        float fineCloud = fbm(d*8.2 - vec3(4.0));
        float height = 0.46 - d.y*1.38 - d.x*0.11;
        height += (cloud-0.5)*0.15 + (fineCloud-0.5)*0.05;
        vec3 col = mix(vec3(0.61569,0.55686,0.70196), vec3(0.72157,0.63922,0.74510), smoothstep(0.03, 0.59, height));
        col = mix(col, vec3(0.85098,0.61961,0.67451), smoothstep(0.46, 0.97, height));
        col = mix(col, vec3(0.95686,0.73333,0.67059), smoothstep(0.75, 1.22, height));
        float warmGlow = max(dot(d, normalize(vec3(-0.54,-0.47,-0.70))), 0.0);
        col = mix(col, vec3(0.95294,0.78824,0.70980), pow(warmGlow, 7.0)*0.16);
        // 将 sRGB 色值转到线性空间，并补偿 NeutralToneMapping 对暗部的压低。
        col=pow((col+0.055)/1.055,vec3(2.4));
        float x=min(col.r,min(col.g,col.b));
        col+=x<0.04?sqrt(x/6.25)-x:0.04;
        float sun = max(dot(d, normalize(uSun)), 0.0);
        col += vec3(0.4, 0.52, 0.7) * (pow(sun, 30.0)*0.025 + pow(sun, 6.0)*0.004);
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`,
  }));
  dome.renderOrder = -10; dome.frustumCulled = false;
  // the nebula is static: render it once into a cubemap instead of running the noise per pixel every frame
  const bakeScene = new THREE.Scene(); bakeScene.add(dome);
  const rt = new THREE.WebGLCubeRenderTarget(1024, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const cubeCam = new THREE.CubeCamera(1, 1000, rt);
  let baked = false;
  const bake = () => { cubeCam.update(renderer, bakeScene); baked = true; };

  // twinkling stars of mixed size and colour
  const N = 4200; const pos = new Float32Array(N * 3), col = new Float32Array(N * 3), size = new Float32Array(N), ph = new Float32Array(N);
  const tints = [[0.92, 0.96, 1], [0.82, 0.9, 1], [0.96, 0.97, 1], [1, 0.94, 0.86], [0.89, 0.9, 1]];
  for (let i = 0; i < N; i++) {
    const u = rand() * 2 - 1, th = rand() * Math.PI * 2, r = Math.sqrt(1 - u * u);
    pos.set([r * Math.cos(th) * 300, u * 300, r * Math.sin(th) * 300], i * 3);
    const t = tints[Math.floor(rand() * tints.length)]; col.set(t, i * 3);
    size[i] = rand() < 0.04 ? 5 + rand() * 4 : 1.6 + Math.pow(rand(), 2.5) * 3.2; ph[i] = rand() * 100;
  }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); sg.setAttribute('color', new THREE.BufferAttribute(col, 3));
  sg.setAttribute('size', new THREE.BufferAttribute(size, 1)); sg.setAttribute('phase', new THREE.BufferAttribute(ph, 1));
  const starMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uPR: { value: 1 } },
    vertexShader: `attribute float size; attribute float phase; attribute vec3 color; uniform float uTime; uniform float uPR;
      varying vec3 vC; varying float vA;
      void main(){ vC = color; vA = 0.55 + 0.45*sin(uTime*(0.6 + fract(phase)*1.8) + phase);
        vec4 mv = modelViewMatrix*vec4(position,1.0); gl_Position = projectionMatrix*mv; gl_Position.z = gl_Position.w*0.9999; gl_PointSize = size*uPR*(0.85+0.3*vA); }`,
    fragmentShader: `varying vec3 vC; varying float vA;
      void main(){ vec2 p = gl_PointCoord-0.5; float d = length(p);
        float core = smoothstep(0.5, 0.0, d); float cross = max(smoothstep(0.06,0.0,abs(p.x))*smoothstep(0.5,0.1,abs(p.y)), smoothstep(0.06,0.0,abs(p.y))*smoothstep(0.5,0.1,abs(p.x)));
        gl_FragColor = vec4(vC*(core*core + cross*0.35), (core + cross*0.3)*vA*0.55); }`,
  });
  const stars = new THREE.Points(sg, starMat); stars.frustumCulled = false; stars.renderOrder = -9;
  group.add(stars);

  // soft sun glow sprite
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, 'rgba(220,230,245,0.8)'); grd.addColorStop(0.12, 'rgba(180,202,235,0.5)'); grd.addColorStop(0.35, 'rgba(120,150,195,0.1)'); grd.addColorStop(1, 'rgba(90,120,170,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
  const sunTex = new THREE.CanvasTexture(c); sunTex.colorSpace = THREE.SRGBColorSpace;
  const sun = new THREE.Sprite(new THREE.SpriteMaterial({ map: sunTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  sun.scale.setScalar(35); sun.material.opacity = 0.18; sun.renderOrder = -8;
  group.add(sun);

  // Small, opaque worlds sit well behind the main planet; perspective sets their apparent size.
  const distantPlanets = createDistantPlanets(); group.add(distantPlanets);

  return {
    group,
    background: rt.texture,
    update(time, sunDir, pr) { if (!baked) { dome.material.uniforms.uSun.value.copy(sunDir); bake(); } starMat.uniforms.uTime.value = time; starMat.uniforms.uPR.value = pr; sun.position.copy(sunDir).multiplyScalar(280); },
  };
}

function createDistantPlanets() {
  const group = new THREE.Group();
  group.name = 'distant-planets';
  // Twilight, glacial blue, and ember. Inclination is measured from the image plane.
  const worlds = [
    { position: [-43,26,-100], radius: 1.83, tilt: 0.81, inclination: 1.33, seed: 51,
      colors: [0x352944,0x934967,0xff975d,0xffceb6] },
    { position: [48,12,-125], radius: 2.27, tilt: 0.49, inclination: 1.40, seed: 83,
      colors: [0x292d52,0x40649c,0x69dbe8,0xbbeeff] },
    { position: [-58,-16,-145], radius: 2.29, tilt: -0.55, inclination: 1.37, seed: 97,
      colors: [0x30243e,0x7c4159,0xf77d55,0xffbd95] },
  ];
  const sphere = new THREE.SphereGeometry(1, 48, 32);
  const annulus = new THREE.RingGeometry(1.03, 1.79, 128);
  for (const world of worlds) {
    const [night, mid, seam, rim] = world.colors.map(hex => new THREE.Color(hex));
    const surface = new THREE.ShaderMaterial({
      uniforms: {
        night: {value: night}, mid: {value: mid}, seam: {value: seam}, rim: {value: rim},
        seed: {value: world.seed},
      },
      vertexShader: `
        varying vec3 vLocal, vView;
        void main() {
          vLocal = position;
          vec4 p = modelViewMatrix * vec4(position, 1.);
          vView = -p.xyz;
          gl_Position = projectionMatrix * p;
        }`,
      fragmentShader: `
        uniform vec3 night, mid, seam, rim;
        uniform float seed;
        varying vec3 vLocal, vView;
        ${NOISE_GLSL}
        void main() {
          vec3 n = normalize(vLocal);
          vec3 p = n*3.1 + seed*0.61;
          float cloud = pNoise3(p);
          p += 1.8 * cloud;
          float fine = pNoise3(p*5.8);
          float rock = 0.52*pNoise3(p*1.31) + 0.28*pNoise3(p*2.87) + 0.20*fine;
          float light = smoothstep(-0.7,0.95,dot(n, normalize(vec3(-0.5,0.55,0.55))));
          float facing = max(0.,dot(n,normalize(vView)));
          float edge = pow(1.-facing,2.2);
          float veins = 1.-smoothstep(0.006,0.042,abs(rock-0.54));
          float islands = smoothstep(0.56,0.72,rock);
          float glitter = smoothstep(0.78,0.925,pNoise3(p*10.3));
          vec3 col = mix(night,mid,0.12+0.65*light*cloud+0.23*islands);
          col = mix(col,seam,clamp(0.69*islands + veins*(0.2+0.61*fine) + 0.48*glitter,0.,1.));
          col *= 0.52+0.42*light;
          col += rim * (0.67*edge + 0.27*glitter);
          col = mix(col,vec3(0.44,0.31,0.47),0.13);
          gl_FragColor = vec4(col,1.);
          #include <colorspace_fragment>
        }`,
    });
    const body = new THREE.Mesh(sphere,surface);
    body.name = 'distant-planet-' + world.seed;
    body.position.fromArray(world.position);
    body.scale.setScalar(world.radius);
    // Align the ring with the local sight line so its near arc crosses the disk.
    body.lookAt(0,5,43);
    group.add(body);
    const ring = new THREE.Mesh(annulus,new THREE.ShaderMaterial({
      uniforms: { tint: {value: rim}, base: {value: night} },
      transparent: true, side: THREE.DoubleSide, depthWrite: false,
      vertexShader: `varying vec2 xy;
        void main(){ xy=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `
        varying vec2 xy;
        uniform vec3 tint, base;
        float line(float r,float center,float width,float aa) {
          return (1.-smoothstep(0.,max(width,aa),abs(r-center)))*min(1.,width/aa);
        }
        void main(){
          float r=length(xy);
          float aa=max(0.0001,0.65*fwidth(r));
          float filaments=line(r,1.65,0.049,aa)+line(r,1.50,0.022,aa)+line(r,1.35,0.017,aa);
          float dust=smoothstep(1.08,1.39,r)*(1.-smoothstep(1.47,1.68,r));
          gl_FragColor=vec4(mix(base,tint,smoothstep(0.01,0.35,filaments)),0.19*dust+0.84*filaments);
          #include <colorspace_fragment>
        }`,
    }));
    ring.rotation.set(world.inclination,0,world.tilt,'ZXY');
    ring.renderOrder=-7;
    body.add(ring);
  }
  return group;
}

// Bake an eroded billow field once. Green stores the light reaching each
// voxel from above and to the right, so the orbit needs only one texture read per step.
function cloudVolume() {
  const width=112, height=56, depth=56;
  const noise=createNoise3D(801);
  const lobes=[
    [-1.29,0.35,0,0.35],[-0.94,0.41,0,0.52],[-0.52,0.65,0,0.62],
    [-0.24,1.04,-0.05,0.47],[0.27,0.80,-0.08,0.56],[0.77,0.59,0,0.46],
    [1.14,0.4,0,0.41],[1.49,0.33,0,0.24],[0.03,0.41,0.05,0.64],
    [-0.62,0.41,0.43,0.39],[0.21,0.51,0.39,0.43],[0.66,0.37,0.32,0.36],
    [0.41,0.43,-0.39,0.38],[-0.41,0.4,-0.38,0.38],
  ];
  const data = new Uint8Array(width*height*depth*2);
  const at = (x,y,z) => 2*(x+width*(y+height*z));
  for (let z=0; z<depth; z++) for (let y=0; y<height; y++) for (let x=0; x<width; x++) {
    const px=(x+0.5)/width*4-2, py=(y+0.5)/height*2-0.28, pz=(z+0.5)/depth*2-1;
    let field=-10;
    for (const [cx,cy,cz,r] of lobes) {
      const d=r-Math.sqrt((px-cx)**2+(py-cy)**2+(pz-cz)**2);
      const overlap=Math.max(0,0.09-Math.abs(field-d));
      field=Math.max(field,d)+overlap*overlap/0.36;
    }
    if (field < -0.24) continue;
    const billow=noise(px*3.4,py*3.4,pz*3.4)*0.104 + noise(px*8,py*8,pz*8)*0.056
      + noise(px*18,py*18,pz*18)*0.03;
    const density=Math.min(field+billow,py-0.075+billow*0.47);
    data[at(x,y,z)]=255*THREE.MathUtils.smoothstep(density,-0.043,0.093);
  }
  for (let z=0; z<depth; z++) for (let y=0; y<height; y++) for (let x=0; x<width; x++) {
    const index=at(x,y,z);
    if (!data[index]) continue;
    let shadow=0;
    for (let i=1; i<=16 && x+i<width && y+i<height; i++) {
      shadow+=data[at(x+i,y+i,z)]/255;
    }
    data[index+1]=255*Math.exp(-shadow*0.15);
  }
  const texture=new THREE.Data3DTexture(data,width,height,depth);
  texture.format=THREE.RGFormat;
  texture.minFilter=texture.magFilter=THREE.LinearFilter;
  texture.needsUpdate=true;
  return texture;
}

function cloudMaterial(volume) {
  return new THREE.ShaderMaterial({
    uniforms:{ volume:{value:volume}, fade:{value:1} },
    transparent:true, depthWrite:false,
    vertexShader:`
      varying vec3 vPos, vEye;
      void main(){
        vPos=position;
        vEye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      precision highp sampler3D;
      uniform sampler3D volume;
      uniform float fade;
      varying vec3 vPos, vEye;
      void main(){
        vec3 dir=normalize(vPos-vEye);
        vec3 stepDir=dir/vec3(4.,2.,2.)*0.052;
        vec3 uvw=vPos/vec3(4.,2.,2.)+0.5+stepDir*0.5;
        vec3 sum=vec3(0.);
        float alpha=0.;
        for(int i=0;i<87;i++) {
          if(any(lessThan(uvw,vec3(0.))) || any(greaterThan(uvw,vec3(1.))) || alpha>0.992) break;
          vec2 sampleData=texture(volume,uvw).rg;
          float weight=sampleData.r*0.34*(1.-alpha);
          float light=clamp(0.52*uvw.y+0.75*sampleData.g,0.,1.);
          vec3 shade=mix(vec3(0.158,0.093,0.251),vec3(0.57,0.47,0.75),smoothstep(0.09,0.64,light));
          float dusk=smoothstep(0.25,0.87,uvw.x+sampleData.g*0.15);
          shade=mix(shade,vec3(1.,0.33,0.27),dusk*0.78);
          shade=mix(shade,vec3(1.,0.84,0.82),smoothstep(0.58,1.,light));
          sum+=weight*shade;
          alpha+=weight;
          uvw+=stepDir;
        }
        if(alpha<0.004) discard;
        gl_FragColor=vec4(sum/alpha,alpha*fade);
        #include <colorspace_fragment>
      }`,
  });
}

export function createClouds() {
  const group=new THREE.Group();
  group.name='clouds';
  const volume=cloudVolume();
  const box=new THREE.BoxGeometry(4,2,2);
  const clouds=[];
  // 云带：原项目两团，各自绕不同轴慢慢漂
  const defs = [
    { axis: new THREE.Vector3(0.3, 1, 0.2).normalize(), start: 2.48, speed: 0.022, height: 4.4, scale: 1.09, yaw: 0.22 },
    { axis: new THREE.Vector3(-0.6, 0.4, 0.7).normalize(), start: 4.66, speed: -0.016, height: 5.1, scale: 0.89, yaw: -0.42 },
  ];
  for (const def of defs) {
    const mesh=new THREE.Mesh(box,cloudMaterial(volume));
    mesh.scale.setScalar(def.scale);
    mesh.renderOrder=1;
    // Soft oval shadow under the denser center, independent of the volume box.
    const shadow = new THREE.Mesh(new THREE.SphereGeometry(1,16,8),
      new THREE.MeshBasicMaterial({ colorWrite:false, depthWrite:false }));
    shadow.scale.set(1.24,0.45,0.60);
    shadow.position.y = -0.17;
    shadow.castShadow = true;
    mesh.add(shadow);
    const pivot = new THREE.Group(); pivot.add(mesh);
    // initial direction perpendicular to the orbit axis
    const ref = Math.abs(def.axis.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const dir0 = ref.sub(def.axis.clone().multiplyScalar(ref.dot(def.axis))).normalize();
    clouds.push({ mesh, pivot, def, dir0 });
    group.add(pivot);
  }
  const orbitRotation = new THREE.Quaternion();
  const direction = new THREE.Vector3();
  const tangent = new THREE.Vector3();
  const across = new THREE.Vector3();
  const worldPosition = new THREE.Vector3();
  const basis = new THREE.Matrix4();
  return {
    group, clouds,
    update(time, camera) {
      for (const c of clouds) {
        orbitRotation.setFromAxisAngle(c.def.axis, c.def.start + time * c.def.speed);
        direction.copy(c.dir0).applyQuaternion(orbitRotation);
        const altitude = R + c.def.height + Math.sin(time * 0.5 + c.def.start) * 0.12;
        c.mesh.position.copy(direction).multiplyScalar(altitude);

        // The cloud's local Y follows the radial normal, while X follows the orbit tangent.
        // This keeps the cloud base tangent to the sphere without a roll flip at the poles.
        tangent.crossVectors(c.def.axis, direction).normalize();
        across.crossVectors(tangent, direction);
        c.mesh.quaternion.setFromRotationMatrix(basis.makeBasis(tangent, direction, across));
        c.mesh.rotateY(c.def.yaw);

        // Fade clouds that drift close to the camera.
        c.mesh.getWorldPosition(worldPosition);
        const dist = worldPosition.distanceTo(camera.position);
        c.mesh.material.uniforms.fade.value = THREE.MathUtils.smoothstep(dist, 3, 6);
        c.mesh.visible = c.mesh.material.uniforms.fade.value > 0.02;
      }
    },
  };
}