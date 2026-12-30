// 星球共享着色：程序化凹凸与值噪声。
// 全部是片元级注入，不改顶点；标准材质在自己的 onBeforeCompile 里按需引用。
// （之前的边缘大气透视 haze 已去掉：它会给远景和星球轮廓蒙上一层蓝紫色。）

export const NOISE_GLSL = /* glsl */`
float pHash13(vec3 p){ p = fract(p*0.1031); p += dot(p, p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float pHash21(vec2 p){ vec3 q = fract(vec3(p.xyx)*0.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float pNoise3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(pHash13(i),pHash13(i+vec3(1,0,0)),f.x),mix(pHash13(i+vec3(0,1,0)),pHash13(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(pHash13(i+vec3(0,0,1)),pHash13(i+vec3(1,0,1)),f.x),mix(pHash13(i+vec3(0,1,1)),pHash13(i+vec3(1,1,1)),f.x),f.y),f.z); }
float pNoise2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(pHash21(i),pHash21(i+vec2(1,0)),f.x),mix(pHash21(i+vec2(0,1)),pHash21(i+vec2(1,1)),f.x),f.y); }
`;

// 程序化凹凸：dHdxy 是「每像素」的高度差；先乘 (参考像素 / 实际像素) 让强度与远近无关。
export const BUMP_GLSL = /* glsl */`
vec3 pBump(vec3 surfPos, vec3 surfNorm, vec2 dHdxy, float faceDir){
  vec3 sx = normalize(dFdx(surfPos)); vec3 sy = normalize(dFdy(surfPos));
  vec3 r1 = cross(sy, surfNorm); vec3 r2 = cross(surfNorm, sx);
  float det = dot(sx, r1) * faceDir;
  vec3 grad = sign(det) * (dHdxy.x * r1 + dHdxy.y * r2);
  return normalize(abs(det) * surfNorm - grad);
}
`;
