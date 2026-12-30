import * as THREE from 'three';
import { mulberry32 } from './noise.js';

const up = new THREE.Vector3(0, 1, 0);
const tau = 2 * Math.PI;
const radial = (a, r, y) => new THREE.Vector3(Math.cos(a)*r, y, Math.sin(a)*r);

// One indexed mesh per species, shared by all of its instances.
export function treeGeometry(kind, palette) {
  const random = mulberry32(palette[0]);
  const positions = [], normals = [], colors = [], indices = [];
  const surface = [];
  const bark = new THREE.Color({ birch: 0xf2ede4, conifer: 0x7a4f35, palm: 0xa97d4f }[kind] ?? 0x8a5b3d);
  const foliage = palette.map(hex => new THREE.Color(hex));
  function vertex(p, n, color, light, grain = 0) {
    surface.push(grain);
    positions.push(p.x,p.y,p.z);
    normals.push(n.x,n.y,n.z);
    colors.push(color.r*light,color.g*light,color.b*light);
    return positions.length/3 - 1;
  }

  // Longitudinal furrows follow the bend of the branch, including at its root.
  function wood(centers, radii, sides, color=bark) {
    const tangent = centers.at(-1).clone().sub(centers[0]).normalize();
    const axis = Math.abs(tangent.y)>0.9 ? new THREE.Vector3(1,0,0) : up;
    const u = new THREE.Vector3().crossVectors(tangent, axis).normalize();
    const v = new THREE.Vector3().crossVectors(tangent,u);
    const grooves = Array.from({length:sides}, () => random());
    const start = positions.length/3;
    centers.forEach((center,j) => {
      for (let i=0; i<sides; ++i) {
        const angle = tau*i/sides + j*0.042;
        const n = u.clone().multiplyScalar(Math.cos(angle)).addScaledVector(v,Math.sin(angle));
        const ridge = grooves[i];
        const radius = radii[j]*(0.92+0.17*ridge);
        const p = center.clone().addScaledVector(n,radius);
        const shade = (0.64+0.46*ridge)*(0.65+0.35*Math.min(1,center.y*4));
        vertex(p,n,color,shade,kind==='birch' ? -2 : -1);
        if (j===0) continue;
        const a = start+(j-1)*sides+i, b = start+(j-1)*sides+(i+1)%sides;
        indices.push(a,b,a+sides,b,b+sides,a+sides);
      }
    });
  }

  // A folded, pointed leaf. Bias its normals towards the crown so small leaves
  // form coherent lit clusters instead of sparkling as the camera moves.
  function leaf(base, vector, side, normal, color, light) {
    const mid = base.clone().addScaledVector(vector,0.48);
    const ridge = mid.clone().addScaledVector(normal,side.length()*0.32);
    const tilt = side.clone().normalize().multiplyScalar(0.34);
    const a = vertex(base,normal,color,light*0.68,0.01);
    const b = vertex(mid.clone().sub(side),normal.clone().sub(tilt).normalize(),color,light*0.9,1);
    const c = vertex(ridge,normal,color,light*1.09);
    const d = vertex(mid.clone().add(side),normal.clone().add(tilt).normalize(),color,light,1);
    const e = vertex(base.clone().add(vector),normal,color,light*1.16);
    if (kind==='conifer' || kind==='palm') {
      indices.push(a,b,c,a,c,d,b,e,c,c,e,d);
    } else {
      const shoulder = base.clone().addScaledVector(vector,0.76).addScaledVector(normal,side.length()*0.1);
      const f = vertex(shoulder.clone().addScaledVector(side,-0.71),normal,color,light,0.76);
      const g = vertex(shoulder.clone().addScaledVector(side,0.71),normal,color,light*1.05,0.76);
      indices.push(a,b,c,a,c,d,b,f,c,c,f,e,c,e,g,c,g,d);
    }
  }

  function crown(center, size, color, count) {
    // Recessed shadow mass behind the outer sprays.
    const core = new THREE.IcosahedronGeometry(1,1);
    const p = core.attributes.position;
    for (let i=0; i<p.count; ++i) {
      const n = new THREE.Vector3().fromBufferAttribute(p,i);
      const scale = 0.76+0.065*Math.sin(n.x*9+n.z*5+n.y*3);
      const pos = n.clone().multiply(size).multiplyScalar(scale).add(center);
      indices.push(vertex(pos,n,color,0.57+0.19*n.y));
    }
    core.dispose();
    for (let i=0; i<count; ++i) {
      const y = (i+0.5)*2/count-1;
      const n = radial(i*2.39996+random()*0.27,Math.sqrt(1-y*y),y);
      const base = n.clone().multiply(size).multiplyScalar(0.65+0.23*random()).add(center);
      const tangent = new THREE.Vector3().crossVectors(n,up).normalize();
      const bitangent = new THREE.Vector3().crossVectors(n,tangent);
      const phase = random()*tau;
      const shade = (0.89+0.22*y)*(0.82+random()*0.34);
      for (let j=0; j<3; ++j) {
        const turn = phase+j*2.094;
        const across = tangent.clone().multiplyScalar(Math.cos(turn)).addScaledVector(bitangent,Math.sin(turn));
        const length = (0.088+random()*0.055)*(kind==='birch' ? 0.81 : 1);
        const vec = n.clone().multiplyScalar(0.64).addScaledVector(across,0.81);
        vec.y -= 0.18;
        vec.multiplyScalar(length);
        const side = new THREE.Vector3().crossVectors(n,across).multiplyScalar(length*0.285);
        const normal = n.clone().addScaledVector(across,-0.34).addScaledVector(up,0.43).normalize();
        leaf(base,vec,side,normal,color,shade*(0.85+random()*0.31));
      }
    }
  }

  const slim = kind==='birch' || kind==='palm';
  const width = slim ? 0.052 : 0.077;
  const stem = (x,y,z=0) => new THREE.Vector3(x,y,z);
  for (let i=0; i<5; ++i) {
    const a = i*tau/5 + random()*0.42;
    wood([radial(a,width*0.38,0.20),radial(a,width*1.28,0.069),radial(a,width*(2.3+random()),0.006)],
      [width*0.59,width*0.43,0.006],6);
  }
  if (kind==='palm') {
    const top = stem(0.25,1.14);
    for (let i=0;i<10;++i) {
      const point = t => stem(top.x*t*t,top.y*t);
      wood([point(i/10),point((i+1)/10)],[0.073-i*0.002,0.059-i*0.002],10,
        i%2 ? new THREE.Color(0xb88d5c) : bark);
    }
    for (let i=0;i<10;++i) {
      const a = i*2.39996, reach = i%2 ? 0.44 : 0.34;
      const frond = t => radial(a,reach*t,t*(i%2 ? 0.31 : 0.62)-0.41*t*t).add(top);
      wood([top,frond(0.5),frond(1)],[0.016,0.011,0.003],5,foliage[i%2]);
      for (let j=1;j<=10;++j) for (const sign of [-1,1]) {
        const t=j/11;
        const v=radial(a+sign*0.91,0.14-0.063*t,-0.055*t);
        leaf(frond(t),v,radial(a,0.025,0),up,foliage[i%2],0.82+0.27*t);
      }
    }
  } else {
    const high = kind==='birch' || kind==='conifer' || kind==='cypress';
    wood([stem(0,-0.035),stem(0,0.072),stem(-0.018,0.21),stem(0.01,0.42,0.018),
      stem(-0.024,0.63),stem(0.019,high ? 1.25 : 0.97)],
      [width*1.72,width*1.3,width,width*0.89,width*0.63,0.011],18);
    if (kind==='conifer') {
      for (let level=0;level<7;++level) {
        const y=0.53+level*0.127, radius=0.46-level*0.057;
        const color=foliage[level%2];
        for (let i=0;i<10;++i) {
          const a=i*tau/10+level*1.77;
          const tip=radial(a,radius*(0.87+0.18*random()),-0.18+level*0.014);
          const origin=stem(0,y+random()*0.044);
          const n=radial(a,0.58,0.81);
          leaf(origin,tip,radial(a+Math.PI/2,radius*0.36,0),n,color,0.74);
          for (let j=1;j<=5;++j) for (const sign of [-1,1]) {
            const t=j/6;
            const base=origin.clone().addScaledVector(tip,t*0.88);
            const length=0.07+radius*(0.38-0.23*t);
            leaf(base,radial(a+sign*0.68,length,0.075-0.13*t),radial(a+Math.PI/2,length*0.41,0),
              radial(a+sign*0.6,0.65,0.76),color,0.73+random()*0.35);
          }
        }
      }
      crown(stem(0,1.325),stem(0.067,0.14,0.067),foliage[1],14);
    } else {
      const clusters = kind==='birch'
        ? [[0,1.02,0,0.29,0.31,0.28,0,56],[0.21,0.88,0.06,0.21,0.2,0.2,1,32],[-0.16,1.23,0,0.18,0.22,0.19,2,36]]
        : kind==='cypress'
        ? [[0,0.65,0,0.24,0.38,0.23,0,60],[0,1,0,0.18,0.35,0.18,0,52],[0,1.29,0,0.1,0.17,0.1,0,23]]
        : [[0,0.94,0,0.36,0.34,0.36,0,80],[0.26,0.77,0.1,0.27,0.23,0.25,1,43],
          [-0.24,0.8,-0.12,0.26,0.23,0.24,1,42],[0.03,1.15,0.08,0.23,0.2,0.22,0,37],
          [-0.11,0.76,0.24,0.22,0.2,0.2,0,31],[0.12,0.86,-0.24,0.23,0.21,0.21,1,31]];
      for (const [x,y,z,rx,ry,rz,index,count] of clusters) {
        const end=stem(x,y,z);
        const fork=stem(x*0.68,y*0.7,z*0.69);
        wood([stem(0,y*0.50),fork,end],[width*0.55,width*0.34,0.009],7);
        wood([fork,stem(x*1.38,y*0.92,z*1.35)],[width*0.26,0.007],5);
        crown(end,stem(rx,ry,rz),foliage[index],count);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));
  geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geometry.setAttribute('grain',new THREE.Float32BufferAttribute(surface,1));
  geometry.setIndex(indices);
  return geometry;
}
