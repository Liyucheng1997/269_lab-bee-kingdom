/* ============================================================
 * 渲染公共层
 *   - 全局 uniform（时间、风、太阳、季节、积雪……），所有材质共用同一份引用
 *   - GLSL 噪声 / 风场 / 地形采样 / 天空查表
 *   - patch()：给 three 的标准材质打补丁，同时为阴影生成同样变形的深度材质
 * ============================================================ */
import * as THREE from 'three';

export const G = {
  uTime:     { value: 0 },
  uWind:     { value: new THREE.Vector4(0.86, 0.5, 0.5, 0) },   // dir.xz, 强度, 相位
  uSunDir:   { value: new THREE.Vector3(0, 1, 0) },
  uSunCol:   { value: new THREE.Color(1, 1, 1) },               // 到达地面的日光（含强度）
  uSkyLut:   { value: null },
  uTerrain:  { value: null },
  uTerrainSize: { value: 12000 },
  uSnow:     { value: 0 },
  uWet:      { value: 0 },
  uSeason:   { value: new THREE.Vector4(1, 0, 0, 0) },          // 春 夏 秋 冬 权重
  uBeeVis:   { value: 0 },                                       // 蜜蜂视觉（紫外）混合量
  uDay:      { value: 1 },
  uPusher:   { value: new THREE.Vector4(0, -999, 0, 1) }         // 玩家蜂的气流会压弯草
};

export const NOISE = /* glsl */`
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h12(vec2 p){ vec3 p3=fract(vec3(p.xyx)*.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
vec2 h22(vec2 p){ vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); p3+=dot(p3,p3.yzx+33.33); return fract((p3.xx+p3.yz)*p3.zy); }
float h13(vec3 p3){ p3=fract(p3*.1031); p3+=dot(p3,p3.zyx+31.32); return fract((p3.x+p3.y)*p3.z); }
vec3 h33(vec3 p3){ p3=fract(p3*vec3(.1031,.1030,.0973)); p3+=dot(p3,p3.yxz+33.33); return fract((p3.xxy+p3.yxx)*p3.zyx); }
float vn2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h12(i),h12(i+vec2(1,0)),f.x),mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),f.x),f.y); }
float vn3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm2(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*vn2(p); p=p*2.03+17.1; a*=.5; } return s; }
float fbm3(vec3 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*vn3(p); p=p*2.03+17.1; a*=.5; } return s; }
float worley2(vec2 p){ vec2 i=floor(p),f=fract(p); float d=1.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 r=g+h22(i+g)-f; d=min(d,dot(r,r)); } return sqrt(d); }
/* 六边形晶格：xy = 到格心的向量，z = 到格边的距离 */
vec3 hexGrid(vec2 p){ const vec2 s=vec2(1.,1.7320508); vec4 hc=floor(vec4(p,p-vec2(.5,1.))/s.xyxy)+.5;
  vec4 h=vec4(p-hc.xy*s,p-(hc.zw+.5)*s); vec2 q=dot(h.xy,h.xy)<dot(h.zw,h.zw)?h.xy:h.zw; vec2 a=abs(q);
  return vec3(q,.5-max(dot(a,s*.5),a.x)); }
`;

/** 风场：JS 与 GLSL 必须逐项一致（蜜蜂要稳稳站在摇曳的花上） */
export const WIND = /* glsl */`
uniform float uTime; uniform vec4 uWind;
vec2 windAt(vec2 p){
  float t=uWind.w; float a=dot(p,uWind.xy); float b=dot(p,vec2(-uWind.y,uWind.x));
  float g=sin(a*.0085-t*1.5+sin(b*.006)*1.3)*.55+sin(a*.027-t*2.9+b*.013)*.28+sin(b*.041+t*3.7+a*.05)*.17;
  return uWind.xy*(.32+.68*g)*uWind.z+vec2(-uWind.y,uWind.x)*sin(b*.05+t*2.3+a*.02)*.16*uWind.z;
}`;
export function windAt(x, z, out) {
  const w = G.uWind.value, t = w.w;
  const a = x * w.x + z * w.y, b = -x * w.y + z * w.x;
  const g = Math.sin(a * .0085 - t * 1.5 + Math.sin(b * .006) * 1.3) * .55 +
            Math.sin(a * .027 - t * 2.9 + b * .013) * .28 + Math.sin(b * .041 + t * 3.7 + a * .05) * .17;
  const k = (.32 + .68 * g) * w.z, c = Math.sin(b * .05 + t * 2.3 + a * .02) * .16 * w.z;
  out.x = w.x * k - w.y * c;
  out.y = w.y * k + w.x * c;
  return out;
}

export const TERRAIN = /* glsl */`
uniform sampler2D uTerrain; uniform float uTerrainSize;
vec4 terrainAt(vec2 xz){ return texture2D(uTerrain, xz/uTerrainSize+.5); }`;

/** 天空查表：方向 → 天空辐射亮度（方位相对太阳，纵向在地平线附近加密） */
export const SKYLUT = /* glsl */`
uniform sampler2D uSkyLut; uniform vec3 uSunDir;
vec3 skyLut(vec3 d){
  float az=atan(d.z,d.x)-atan(uSunDir.z,uSunDir.x);
  float u=az/6.2831853+.5; float e=asin(clamp(d.y,-1.,1.))/1.5707963;
  float v=.5+.5*sign(e)*sqrt(abs(e));
  return texture2D(uSkyLut,vec2(fract(u),v)).rgb;
}`;

export const BUMP = /* glsl */`
/* 逐像素前向差分的凹凸：在相邻像素位置真正求值，不受 2×2 像素块导数的马赛克影响 */
float vnw(vec3 p,float w){ return w>.85?.5:mix(vn3(p),.5,smoothstep(.28,.85,w)); }
#define BUMPF(H,AMP) { vec3 bX=dFdx(vW),bY=dFdy(vW); float bw=length(bX)+length(bY); float b0=H(vW,bw),b1=H(vW+bX,bw)-b0,b2=H(vW+bY,bw)-b0; vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition); vec3 r1=cross(sy,normal),r2=cross(normal,sx); float dt_=dot(sx,r1); normal=normalize(abs(dt_)*normal-(AMP)*sign(dt_)*(b1*r1+b2*r2)+1e-9*normal); }
float vnf(vec3 p){ float w=length(fwidth(p)); return w>.85?.5:mix(vn3(p),.5,smoothstep(.28,.85,w)); }
vec3 bumpN(vec3 N, vec3 vp, float h, float s){
  vec3 sx=dFdx(vp), sy=dFdy(vp); float hx=dFdx(h), hy=dFdy(h);
  vec3 r1=cross(sy,N), r2=cross(N,sx); float det=dot(sx,r1);
  vec3 g=sign(det)*(hx*r1+hy*r2); return normalize(abs(det)*N-s*g+1e-9*N);
}`;

const inc = n => `#include <${n}>`;

function buildVertex(src, o, depth) {
  const main = o.vMain || '';
  const world = o.vWorld || '';
  let s = src.replace(inc('common'), `${inc('common')}
    ${depth ? '#define DEPTH_PASS' : 'varying vec3 vW; varying vec3 vL;'}
    ${o.vPars || ''}`);
  if (depth || o.basic) {
    s = s.replace(inc('begin_vertex'), `vec3 pP=position; vec3 objectNormal=normal; vec4 pTint=vec4(1.);
      ${main}
      vec3 transformed=pP; ${depth ? '' : 'vL=position;'}`);
  } else {
    s = s.replace(inc('beginnormal_vertex'), `vec3 pP=position; vec3 objectNormal=normal; vec4 pTint=vec4(1.);
      ${main}`)
      .replace(inc('begin_vertex'), 'vec3 transformed=pP; vL=position;');
  }
  s = s.replace(inc('project_vertex'), `
      vec4 mvPosition=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        mvPosition=instanceMatrix*mvPosition;
      #endif
      vec3 pW=(modelMatrix*mvPosition).xyz;
      ${world}
      mvPosition=viewMatrix*vec4(pW,1.);
      gl_Position=projectionMatrix*mvPosition;
      ${depth ? '' : 'vW=pW;'}
      ${o.vEnd && !depth ? o.vEnd : ''}`)
    .replace(inc('worldpos_vertex'), 'vec4 worldPosition=vec4(pW,1.);');
  return s;
}

function buildFragment(src, o) {
  return src
    .replace(inc('common'), `${inc('common')}
      varying vec3 vW; varying vec3 vL;
      ${NOISE}${BUMP}
      ${o.fPars || ''}`)
    .replace(inc('color_fragment'), `${inc('color_fragment')}\n${o.fColor || ''}`)
    .replace(inc('roughnessmap_fragment'), `${inc('roughnessmap_fragment')}\n${o.fRough || ''}`)
    .replace(inc('metalnessmap_fragment'), `${inc('metalnessmap_fragment')}\n${o.fMetal || ''}`)
    .replace(inc('normal_fragment_maps'), `${inc('normal_fragment_maps')}\n${o.fNormal || ''}`)
    .replace(inc('lights_fragment_end'), `${inc('lights_fragment_end')}\n${o.fLight || ''}`)
    .replace(inc('opaque_fragment'), `${o.fEnd || ''}\n${inc('opaque_fragment')}`);
}

let KEY = 0;
/**
 * 给标准材质打补丁。
 * vMain  —— 物体空间变形（可改 pP / objectNormal），阴影 pass 同样执行
 * vWorld —— 世界空间变形（可改 pW）
 * f*     —— 片元各阶段
 * 返回 { material, depth }，depth 挂到 mesh.customDepthMaterial
 */
export function patch(mat, o) {
  const id = `bk${KEY++}`;
  const uni = o.uniforms || {};
  const bind = (sh) => {
    for (const k in G) sh.uniforms[k] = G[k];
    for (const k in uni) sh.uniforms[k] = uni[k];
  };
  mat.onBeforeCompile = (sh) => {
    bind(sh);
    sh.vertexShader = buildVertex(sh.vertexShader, o, false);
    sh.fragmentShader = buildFragment(sh.fragmentShader, o);
  };
  mat.customProgramCacheKey = () => id;
  let depth = null;
  if (o.depth !== false) {
    depth = new THREE.MeshDepthMaterial({ side: o.depthSide ?? mat.side });
    if (o.depthMap) { depth.map = o.depthMap; depth.alphaTest = o.depthAlphaTest ?? 0.5; }
    depth.onBeforeCompile = (sh) => {
      bind(sh);
      sh.vertexShader = buildVertex(sh.vertexShader, o, true);
    };
    depth.customProgramCacheKey = () => id + 'd';
  }
  mat.userData.depth = depth;
  return { material: mat, depth };
}

/** 薄片透光：日光从背面穿过叶片 / 花瓣 / 蜂蜡（directLight 此刻正是带阴影的太阳光） */
export const TRANSLUCENT = (strength, tint = 'diffuseColor.rgb') => /* glsl */`
#if NUM_DIR_LIGHTS > 0
{ float bl=max(dot(-normal,directLight.direction),0.);
  float fw=pow(max(dot(-geometryViewDir,directLight.direction),0.),6.);
  reflectedLight.directDiffuse+=directLight.color*(${tint})*(bl*.55+fw*.9)*float(${strength})*.3183; }
#endif`;

/* ---------- 全屏绘制 ---------- */
const _cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const _tri = new THREE.BufferGeometry();
_tri.setAttribute('position', new THREE.Float32BufferAttribute([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3));
_tri.setAttribute('uv', new THREE.Float32BufferAttribute([0, 2, 0, 0, 2, 0], 2));
const _mesh = new THREE.Mesh(_tri); _mesh.frustumCulled = false;
export function blit(renderer, material, target) {
  _mesh.material = material;
  renderer.setRenderTarget(target);
  renderer.render(_mesh, _cam);
}
export function fsMaterial(fragmentShader, uniforms = {}, extra = {}) {
  return new THREE.ShaderMaterial({
    uniforms, fragmentShader,
    vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
    depthTest: false, depthWrite: false, toneMapped: false, ...extra
  });
}
