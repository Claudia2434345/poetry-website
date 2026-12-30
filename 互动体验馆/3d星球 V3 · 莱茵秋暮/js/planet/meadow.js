import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { R, SITES, lakeCoords } from './planet-surface.js';
import { mulberry32, createNoise3D } from './noise.js';

const tau = Math.PI * 2;
const up = new THREE.Vector3(0, 1, 0);

// Tapered ribbons with a dark root and sunlit tips. Each blade bends outward.
function grassClump(random) {
  const positions = [], colors = [], indices = [];
  for (let i = 0; i < 17; ++i) {
    const angle = random() * tau;
    const x = Math.cos(angle), z = Math.sin(angle);
    const radius = Math.sqrt(random()) * 0.078;
    const width = 0.004 + random() * 0.006;
    const height = 0.052 + random() * 0.092;
    const lean = 0.024 + random() * 0.08;
    const base = positions.length / 3;
    const color = new THREE.Color().setHex([0xa0b352, 0x9aaa52, 0xb9bc68, 0x849b45][i % 4]);
    for (const [t, side] of [[0,-1],[0,1],[0.53,-0.66],[0.53,0.66],[1,0]]) {
      const reach = radius + lean * t * t;
      positions.push(x*reach - z*width*side, t*height - 0.014, z*reach + x*width*side);
      const light = 0.39 + 0.8*t;
      colors.push(color.r*light, color.g*light, color.b*light);
    }
    for (const index of [0,1,2,2,1,3,2,3,4]) indices.push(base + index);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function bouquet(random, spike, tint) {
  const parts = [];
  function part(geo, color, x, y, z) {
    geo.deleteAttribute('uv');
    const rgb = new THREE.Color(color);
    const colors = new Float32Array(geo.attributes.position.count*3);
    for (let i = 0; i < colors.length; i += 3) rgb.toArray(colors, i);
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.translate(x, y, z);
    parts.push(geo.index ? geo.toNonIndexed() : geo);
  }
  for (let i = 0; i < (spike ? 3 : 6); ++i) {
    const a = i*2.4, r = 0.025 + i*0.024;
    const x = Math.cos(a)*r, z = Math.sin(a)*r;
    const h = (spike ? 0.27 : 0.11) * (0.78 + random()*0.55);
    part(new THREE.CylinderGeometry(0.003,0.005,h+0.026,4,1,true), 0x567535, x,h/2-0.013,z);
    for (let j=0; j<(spike ? 5 : 2); ++j) {
      const turn = a+j*2.5;
      const leaf = new THREE.OctahedronGeometry(1).scale(0.019,0.009,0.055).rotateX(-0.46).rotateY(turn);
      part(leaf, j%2 ? 0x537e4f : 0x729047, x+Math.sin(turn)*0.042,0.025+j*0.018,z+Math.cos(turn)*0.042);
    }
    if (spike) {
      for (let j=0; j<12; ++j) {
        const scale = 0.028 - j*0.0012;
        const petal = new THREE.OctahedronGeometry(scale).scale(1,1.15,0.9).rotateY(j);
        part(petal, j>8 ? 0xc9a4df : tint, x+Math.sin(j*2.4)*scale*0.63,h*0.51+j*h*0.049,z+Math.cos(j*2.4)*scale*0.63);
      }
    } else {
      for (let j=0; j<5; ++j) {
        const turn = a + tau*j/5;
        const petal = new THREE.OctahedronGeometry(1).scale(0.013,0.006,0.019).rotateX(-0.26).rotateY(turn);
        part(petal,tint,x+Math.sin(turn)*0.016,h,z+Math.cos(turn)*0.016);
      }
      part(new THREE.OctahedronGeometry(0.009),0xffce65,x,h+0.004,z);
    }
  }
  return mergeGeometries(parts);
}

export function createMeadow(terrain, fast) {
  const random = mulberry32(52891), patch = createNoise3D(781);
  const group = new THREE.Group();
  group.name = 'meadow';
  const grass = grassClump(random);
  const flowers = [0xdca3ad,0xa1c6e8,0xffdf91,0xf6ebe2,0x9371cd,0xb169ab]
    .map((color, i) => bouquet(random, i>=4, color));
  const pebble = new THREE.DodecahedronGeometry(1).scale(0.072,0.034,0.049);
  const time = { value: 0 };
  function material(blades, vertexColors) {
    const mat = new THREE.MeshStandardMaterial({ roughness: 1, vertexColors, side: blades ? THREE.DoubleSide : THREE.FrontSide });
    mat.customProgramCacheKey = () => blades ? 'grass' : 'flowers';
    mat.onBeforeCompile = shader => {
      shader.uniforms.meadowTime = time;
      shader.vertexShader = 'uniform float meadowTime;\n' + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        vec3 root = instanceMatrix[3].xyz;
        float dist = length((modelViewMatrix * vec4(root,1.0)).xyz);
        transformed *= 1.0 - smoothstep(${blades ? '10.0, 16.0' : '14.0, 23.0'}, dist);
        ${blades ? 'transformed.x += 0.15 * max(transformed.y,0.0) * sin(meadowTime*1.45 + dot(root,vec3(2.0,1.1,1.6)));' : ''}
      `);
      if (blades) {
        shader.vertexShader = shader.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0.0,1.0,0.0);');
        shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal *= faceDirection;');
      }
    };
    return mat;
  }
  const grassMat = material(true,true), flowerMat = material(false,true), stoneMat = material(false,false);
  const tiles = new Map(), batches = [];
  const { position, aField } = terrain.mesh.geometry.attributes;
  const faces = terrain.mesh.geometry.index.array;
  const a = new THREE.Vector3(), b = a.clone(), c = a.clone(), point = a.clone(), dir = a.clone();
  const q = new THREE.Quaternion(), yaw = new THREE.Quaternion(), scale = a.clone();
  const cross = a.clone();
  function add(geometry, size, tint) {
    const tile = [point.x,point.y,point.z].map(v => Math.floor(v/4)).join(',');
    if (!tiles.has(tile)) tiles.set(tile, new Map());
    const list = tiles.get(tile);
    if (!list.has(geometry)) list.set(geometry, []);
    q.setFromUnitVectors(up,dir).multiply(yaw.setFromAxisAngle(up,random()*tau));
    scale.setScalar(size);
    const matrix = new THREE.Matrix4().compose(point,q,scale);
    list.get(geometry).push({matrix,tint});
  }

  // Sample the actual triangles so even the reduced-resolution terrain supports the roots.
  for (let i=0; i<faces.length; i+=3) {
    const ia=faces[i], ib=faces[i+1], ic=faces[i+2];
    a.fromBufferAttribute(position,ia);
    b.fromBufferAttribute(position,ib).sub(a);
    c.fromBufferAttribute(position,ic).sub(a);
    const area = cross.crossVectors(b,c).length()*0.5;
    const count = Math.floor(area*(fast ? 34 : 83) + random());
    for (let j=0; j<count; ++j) {
      let u=random(), v=random();
      if (u+v>1) { u=1-u; v=1-v; }
      point.copy(a).addScaledVector(b,u).addScaledVector(c,v);
      if (point.lengthSq() < (R+0.065)**2) continue;
      const field = k => aField.array[ia*4+k]*(1-u-v)+aField.array[ib*4+k]*u+aField.array[ic*4+k]*v;
      if (field(1)>0.22 || field(2)>0.15 || field(3)>0.35) continue;
      dir.copy(point).normalize();
      if (lakeCoords(dir).u<1.3 || SITES.some(s => dir.dot(s.n)>Math.cos(s.core+0.004) || dir.distanceToSquared(s.stand)<0.00058)) continue;
      const path = field(0);
      const {x,y,z} = point;
      const density = patch(x*1.45,y*1.45,z*1.45);
      if (random() < (path>0.06 ? 0.075 : 0.018) && path<0.87) {
        add(pebble,0.32+random()*0.88,[0xc4aa8c,0xb7a08a,0xd9b99c,0xa49983][Math.floor(random()*4)]);
      } else if (path<0.51) {
        if (random()<0.032 && density>-0.15 && path<0.24) {
          const kind = Math.floor((patch(x*0.65+10,y*0.65,z*0.65)*0.5+0.5)*9);
          add(flowers[kind%flowers.length],0.69+random()*0.64);
        }
        if (random()<0.77+density*0.45) {
          add(grass,(0.72+random()*0.65+density*0.3)*(1-path*0.85));
        }
      }
    }
  }
  for (const tile of tiles.values()) for (const [geo, items] of tile) {
    const mat = geo===grass ? grassMat : geo===pebble ? stoneMat : flowerMat;
    const mesh = new THREE.InstancedMesh(geo,mat,items.length);
    items.forEach(({matrix,tint},i) => {
      mesh.setMatrixAt(i,matrix);
      if (tint) mesh.setColorAt(i,new THREE.Color(tint));
    });
    mesh.receiveShadow = true;
    mesh.computeBoundingSphere();
    group.add(mesh);
    batches.push(mesh);
  }
  const cameraLocal = new THREE.Vector3();
  return { group, update(seconds,camera,planet) {
    time.value = seconds;
    planet.worldToLocal(cameraLocal.copy(camera.position));
    for (const mesh of batches) {
      const sphere = mesh.boundingSphere;
      mesh.visible = sphere.center.distanceTo(cameraLocal) < sphere.radius + (mesh.geometry===grass ? 16 : 23);
    }
  }};
}
