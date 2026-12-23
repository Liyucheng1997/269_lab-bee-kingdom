/* ============================================================
 * 自写 HDR 后期管线：
 *   MSAA 场景 → 屏幕空间环境光遮蔽 → 大气透视 + 晨雾 → 神光
 *   → 微距景深（按薄透镜公式算弥散圆）→ 多级泛光 → 曝光/调色/蜜蜂视觉/颗粒
 * ============================================================ */
import * as THREE from 'three';
import { G, NOISE, SKYLUT, blit, fsMaterial } from './shared.js';

const DEPTH = /* glsl */`
uniform sampler2D tDepth; uniform vec2 uNF; uniform mat4 uInvProj;
float linD(float z){ return uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x)); }
vec3 viewPos(vec2 uv){ float z=texture2D(tDepth,uv).x; vec4 p=uInvProj*vec4(uv*2.-1.,z*2.-1.,1.); return p.xyz/p.w; }
`;

const AO = /* glsl */`
varying vec2 vUv; uniform vec2 uPx; uniform float uProjY,uRadius;
${DEPTH}
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
void main(){
  float z=texture2D(tDepth,vUv).x; if(z>=.99999){ gl_FragColor=vec4(1.); return; }
  vec3 P=viewPos(vUv);
  vec3 r=viewPos(vUv+vec2(uPx.x,0.))-P,l=P-viewPos(vUv-vec2(uPx.x,0.)); vec3 dx=abs(r.z)<abs(l.z)?r:l;
  vec3 u=viewPos(vUv+vec2(0.,uPx.y))-P,d=P-viewPos(vUv-vec2(0.,uPx.y)); vec3 dy=abs(u.z)<abs(d.z)?u:d;
  vec3 N=normalize(cross(dx,dy)); vec3 V=normalize(-P);
  float rad=uRadius*clamp(-P.z*.045,.35,60.); float pr=min(rad*uProjY/-P.z,.16);
  float ph=ign(gl_FragCoord.xy)*6.2831; float jt=ign(gl_FragCoord.xy+17.3); float occ=0.; const int S=3,K=5;
  for(int s=0;s<S;s++){ float a=ph+float(s)*1.0472; vec2 dir=vec2(cos(a),sin(a)*uPx.y/uPx.x);
    for(int side=0;side<2;side++){ vec2 dd=side==0?dir:-dir; float hor=0.;
      for(int k=0;k<K;k++){ float t=(float(k)+.3+jt*.7)/float(K); vec2 q=vUv+dd*pr*t*t*(uPx.x/uPx.y); vec3 D=viewPos(q)-P; float L=length(D);
        float c=dot(D,N)/max(L,1e-4)-.09; float w=clamp(1.-(L*L)/(rad*rad),0.,1.); hor=max(hor,c*w); }
      occ+=hor; } }
  occ/=float(S*2); gl_FragColor=vec4(.20+.80*pow(clamp(1.-occ*1.45,0.,1.),1.3),linD(z)/uNF.y,0.,1.);
}`;
const AOBLUR = /* glsl */`
varying vec2 vUv; uniform sampler2D tMap; uniform vec2 uDir;
void main(){ vec2 c=texture2D(tMap,vUv).xy; float s=c.x*.2,w=.2; for(int i=-3;i<=3;i++){ if(i==0)continue; vec2 q=texture2D(tMap,vUv+uDir*float(i)).xy;
  float k=(.18-.03*abs(float(i)))*exp(-abs(q.y-c.y)/max(c.y,1e-6)*28.); s+=q.x*k; w+=k; } gl_FragColor=vec4(s/w,c.y,0.,1.); }`;

const COMP = /* glsl */`
varying vec2 vUv; uniform sampler2D tColor,tAO; uniform mat4 uCamWorld; uniform vec3 uCam,uSunCol; uniform float uHaze,uMist,uAOAmt,uNight;
${DEPTH}${NOISE}${SKYLUT}
void main(){
  vec4 col=texture2D(tColor,vUv); float z=texture2D(tDepth,vUv).x; vec3 c=min(col.rgb,vec3(60.));
  /* 个别退化三角形会算出 NaN，若不拦下会被景深和泛光扩散成黑斑 */
  if(any(isnan(col.rgb))||any(isinf(col.rgb))){ c=vec3(0.); float w=0.; for(int i=0;i<8;i++){ vec3 s=texelFetch(tColor,ivec2(gl_FragCoord.xy)+ivec2(i%3-1,i/3-1)*2,0).rgb; if(!any(isnan(s))&&!any(isinf(s))){ c+=min(s,vec3(60.)); w+=1.; } } c/=max(w,1.); }
  c=max(c,vec3(0.));
  if(z<.99999){
    vec3 vp=viewPos(vUv); float L=length(vp); vec3 rd=normalize((uCamWorld*vec4(vp,0.)).xyz); vec3 W=uCam+rd*L;
    float ao=texture2D(tAO,vUv).x; float lum=dot(c,vec3(.3,.6,.1)); ao=mix(ao,1.,smoothstep(1.2,5.,lum)); ao=mix(1.,ao,uAOAmt);
    c*=mix(vec3(ao),vec3(1.),vec3(.16,.08,.05)*(1.-ao)*2.);
    float mu=max(dot(rd,uSunDir),0.);
    vec3 fogC=skyLut(normalize(vec3(rd.x,.035+max(rd.y,0.)*.6,rd.z)))*vec3(1.08,1.02,.93)+uSunCol*(pow(mu,8.)*.05+pow(mu,40.)*.08);
    float f=1.-exp(-pow(L/11000.,1.15)*uHaze);
    /* 贴地晨雾：沿视线对指数高度雾做解析积分，并用噪声撕出丝缕 */
    float hs=85.; float y0=max(uCam.y,0.),y1=max(W.y,0.); float dy=y1-y0; float H=abs(dy)<1.?exp(-y0/hs):hs*(exp(-y0/hs)-exp(-y1/hs))/dy;
    float wisp=.55+.9*fbm2(W.xz*.0022+vec2(uHaze*0.,0.)); float m=1.-exp(-L*max(H,0.)*uMist*.0011*wisp);
    f=clamp(1.-(1.-f)*(1.-m*.88),0.,1.);
    c=mix(c,fogC,f);
  }
  gl_FragColor=vec4(c,1.);
}`;

const RAYMASK = /* glsl */`
varying vec2 vUv; uniform sampler2D tColor,tDepth; void main(){ float z=texture2D(tDepth,vUv).x; vec3 c=texture2D(tColor,vUv).rgb; gl_FragColor=vec4(z>=.99999?min(c,vec3(9.)):vec3(0.),1.); }`;
const RAYS = /* glsl */`
varying vec2 vUv; uniform sampler2D tMap; uniform vec2 uSun; uniform float uLen;
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
void main(){ vec2 d=(uSun-vUv)*uLen/32.; vec2 p=vUv+d*ign(gl_FragCoord.xy); vec3 s=vec3(0.); float w=1.,tw=0.; for(int i=0;i<32;i++){ s+=texture2D(tMap,p).rgb*w; tw+=w; w*=.955; p+=d; } gl_FragColor=vec4(s/tw,1.); }`;

const COCP = /* glsl */`
varying vec2 vUv; uniform sampler2D tColor; uniform vec4 uLens; uniform vec2 uPx;
${DEPTH}
float coc(float d){ return clamp((1.-uLens.x/d)*uLens.y,-uLens.z,uLens.z); }
void main(){ vec3 c=vec3(0.); float w=0.; float cc=1e9; for(int i=0;i<4;i++){ vec2 o=vec2(i&1,i>>1)-.5; vec2 u=vUv+o*uPx; vec3 s=min(texture2D(tColor,u).rgb,vec3(30.)); float k=1./(1.+max(s.r,max(s.g,s.b))); c+=s*k; w+=k; }
  float d=linD(texture2D(tDepth,vUv).x); gl_FragColor=vec4(c/w,coc(d)); }`;
const DOF = /* glsl */`
varying vec2 vUv; uniform sampler2D tMap; uniform vec2 uPx; uniform float uMax,uStep;
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
void main(){
  vec4 c0=texture2D(tMap,vUv); float cs=abs(c0.a); vec3 col=c0.rgb; float tot=1.; float rs=sqrt(uStep); float near=0.,nt=0.;
  for(float a=ign(gl_FragCoord.xy)*6.2831;rs<uMax;a+=2.39996323){ vec2 uv=vUv+vec2(cos(a),sin(a))*uPx*rs; vec4 s=textureLod(tMap,uv,0.); float ss=abs(s.a);
    if(s.a>c0.a) ss=clamp(ss,0.,cs*2.);
    float sp=.6+uStep*.35/rs; float m=smoothstep(rs-sp,rs+sp,ss); col+=mix(col/tot,s.rgb,m); tot+=1.; if(s.a<-.8&&s.a<c0.a-.5){ near+=m; } nt+=1.; rs+=uStep/rs; }
  gl_FragColor=vec4(col/tot,max(smoothstep(.35,1.3,cs),clamp(near/nt*2.6,0.,1.)));
}`;
const DOFMIX = /* glsl */`
varying vec2 vUv; uniform sampler2D tColor,tDof,tRays; uniform vec2 uPx; uniform float uDof; uniform vec3 uRayCol;
void main(){ vec3 c=texture2D(tColor,vUv).rgb; if(uDof>.5){ vec4 d=vec4(0.); for(int i=0;i<4;i++) d+=texture2D(tDof,vUv+(vec2(i&1,i>>1)-.5)*uPx*1.6); d*=.25; c=mix(c,d.rgb,d.a); }
  c+=texture2D(tRays,vUv).rgb*uRayCol; gl_FragColor=vec4(c,1.); }`;

const DOWN = /* glsl */`
varying vec2 vUv; uniform sampler2D tMap; uniform vec2 uPx; uniform float uFirst;
vec3 S(vec2 o){ return min(texture2D(tMap,vUv+o*uPx).rgb,vec3(40.)); } float K(vec3 c){ return uFirst>.5?1./(1.+max(c.r,max(c.g,c.b))):1.; }
void main(){ vec3 e=S(vec2(0.)); vec3 a=(S(vec2(-1,-1))+S(vec2(1,-1))+S(vec2(-1,1))+S(vec2(1,1)))*.25;
  vec3 b=(S(vec2(-2,-2))+S(vec2(0,-2))+S(vec2(-2,0))+e)*.25,c=(S(vec2(2,-2))+S(vec2(0,-2))+S(vec2(2,0))+e)*.25,d=(S(vec2(-2,2))+S(vec2(0,2))+S(vec2(-2,0))+e)*.25,f=(S(vec2(2,2))+S(vec2(0,2))+S(vec2(2,0))+e)*.25;
  float ka=.5*K(a),kb=.125*K(b),kc=.125*K(c),kd=.125*K(d),kf=.125*K(f); gl_FragColor=vec4((a*ka+b*kb+c*kc+d*kd+f*kf)/(ka+kb+kc+kd+kf),1.); }`;
const UP = /* glsl */`
varying vec2 vUv; uniform sampler2D tMap,tBase; uniform vec2 uPx; uniform float uR;
void main(){ vec3 s=texture2D(tMap,vUv).rgb*4.; for(int i=0;i<4;i++){ vec2 o=vec2(i<2?float(i*2-1):0.,i<2?0.:float((i-2)*2-1)); s+=texture2D(tMap,vUv+o*uPx).rgb*2.; vec2 q=vec2(i&1,i>>1)*2.-1.; s+=texture2D(tMap,vUv+q*uPx).rgb; }
  gl_FragColor=vec4(mix(texture2D(tBase,vUv).rgb,s/16.,uR),1.); }`;

const FINAL = /* glsl */`
varying vec2 vUv; uniform sampler2D tColor,tBloom; uniform float uExp,uBloom,uTime,uVig,uCA,uSat,uBee,uLetter,uFade,uAspect,uNight,uGrain; uniform vec3 uTint; uniform vec2 uRes; uniform vec4 uFlare; uniform vec3 uSunCol;
${NOISE}
vec3 aces(vec3 c){ c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c; vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.4329510)+.238081; c=a/b;
  return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.); }
void main(){
  vec2 uv=vUv; float edge=1.;
  if(uBee>.001){ vec2 p=(uv-.5)*vec2(uAspect,1.)*92.; vec3 h=hexGrid(p); vec2 cell=(p-h.xy)/92./vec2(uAspect,1.)+.5; uv=mix(uv,cell+(uv-cell)*.35,uBee); edge=mix(1.,smoothstep(0.,.09,h.z)*.35+.65,uBee*.9); }
  vec2 q=uv-.5; float r2=dot(q,q);
  vec3 c; vec2 ca=q*r2*uCA; c.r=texture2D(tColor,uv-ca).r; c.g=texture2D(tColor,uv).g; c.b=texture2D(tColor,uv+ca).b;
  c=mix(c,texture2D(tBloom,uv).rgb,uBloom);
  /* 镜头眩光：太阳在画面内时的一串光斑 */
  if(uFlare.z>.001){ vec2 s=uFlare.xy-.5; vec3 fl=vec3(0.); vec2 a=vec2(uAspect,1.);
    for(int i=0;i<5;i++){ float k=float(i); float pos=-.35-k*.33; float rad=.035+.05*h11(k+3.); float d=length((q-s*pos)*a); vec3 hue=.5+.5*cos(6.283*(k*.21+vec3(0.,.33,.67))); fl+=hue*smoothstep(rad,rad*.72,d)*(.4+.6*smoothstep(rad*.3,rad,d))*.028; }
    vec2 e=(q-s)*a; fl+=vec3(1.,.72,.42)*exp(-abs(e.y)*130.)*exp(-abs(e.x)*2.2)*.12; c+=fl*uFlare.z*uSunCol; }
  c*=uExp*uTint*edge;
  if(uBee>.001){ /* 蜜蜂看不见红色，却看得见紫外：绿→红、蓝→绿、紫外→蓝 的假彩映射 */
    float uv_=max(0.,c.b*1.15-c.r*.35)+max(0.,c.b-c.g)*.9; vec3 b=vec3(c.g*.82+c.r*.10,c.g*.35+c.b*.75,uv_*1.25+c.b*.35); c=mix(c,b,uBee); }
  c=aces(c*1.12);
  float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,uSat); 
  { float pk=uNight*.66*(1.-smoothstep(.05,.24,l))*(1.-.6*smoothstep(.03,.14,c.r-c.b)); c=mix(c,vec3(.60,.86,1.42)*l*1.05,pk); }
  c=pow(c,vec3(1./2.2)); c=mix(c,c*c*(3.-2.*c),.34);
  c*=1.-uVig*smoothstep(.12,.78,r2*1.5);
  c+=(h12(gl_FragCoord.xy+fract(uTime)*917.)-.5)*uGrain;
  float bar=step(uLetter,vUv.y)*step(uLetter,1.-vUv.y); c*=bar*uFade;
  gl_FragColor=vec4(c,1.);
}`;

export class Pipeline {
  constructor(renderer, quality) {
    this.renderer = renderer; this.q = quality;
    const m = (f, u, x) => fsMaterial(f, u, x), v = value => ({ value });
    this.depthU = { tDepth: v(null), uNF: v(new THREE.Vector2()), uInvProj: v(new THREE.Matrix4()) };
    this.ao = m(AO, { ...this.depthU, uPx: v(new THREE.Vector2()), uProjY: v(1), uRadius: v(1) });
    this.aoB = m(AOBLUR, { tMap: v(null), uDir: v(new THREE.Vector2()) });
    this.comp = m(COMP, { ...this.depthU, tColor: v(null), tAO: v(null), uCamWorld: v(new THREE.Matrix4()), uCam: v(new THREE.Vector3()), uSunCol: G.uSunCol, uSunDir: G.uSunDir, uSkyLut: G.uSkyLut, uHaze: v(1), uMist: v(0), uAOAmt: v(.9), uNight: v(0) });
    this.rayMask = m(RAYMASK, { tColor: v(null), tDepth: this.depthU.tDepth });
    this.rays = m(RAYS, { tMap: v(null), uSun: v(new THREE.Vector2()), uLen: v(.8) });
    this.cocp = m(COCP, { ...this.depthU, tColor: v(null), uLens: v(new THREE.Vector4()), uPx: v(new THREE.Vector2()) });
    this.dof = m(DOF, { tMap: v(null), uPx: v(new THREE.Vector2()), uMax: v(16), uStep: v(1) });
    this.dofMix = m(DOFMIX, { tColor: v(null), tDof: v(null), tRays: v(null), uPx: v(new THREE.Vector2()), uDof: v(1), uRayCol: v(new THREE.Color(0, 0, 0)) });
    this.down = m(DOWN, { tMap: v(null), uPx: v(new THREE.Vector2()), uFirst: v(0) });
    this.up = m(UP, { tMap: v(null), tBase: v(null), uPx: v(new THREE.Vector2()), uR: v(.6) });
    this.final = m(FINAL, {
      tColor: v(null), tBloom: v(null), uExp: v(1), uBloom: v(.055), uTime: G.uTime, uVig: v(.24), uCA: v(.0024), uSat: v(1.14), uBee: G.uBeeVis,
      uLetter: v(0), uFade: v(1), uAspect: v(1), uNight: v(0), uGrain: v(.018), uTint: v(new THREE.Color(1.045, 1.0, .945)), uRes: v(new THREE.Vector2()), uFlare: v(new THREE.Vector4()), uSunCol: v(new THREE.Color())
    });
    /* 自动对焦：画面中央一小片的最近深度，异步读回，不阻塞渲染 */
    this.afMat = m(`varying vec2 vUv; ${DEPTH} void main(){ float d=1e9; for(int i=0;i<25;i++){ vec2 o=(vec2(i%5,i/5)-2.)*vec2(.006,.010); d=min(d,linD(texture2D(tDepth,vec2(.5)+o).x)); } gl_FragColor=vec4(d); }`, { ...this.depthU });
    this.afRT = new THREE.WebGLRenderTarget(1, 1, { type: THREE.FloatType, depthBuffer: false }); this.afBuf = new Float32Array(4); this.afDepth = 0; this._af = false;
    this.black = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); this.black.needsUpdate = true;
    this.white = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); this.white.needsUpdate = true;
    this.focus = 200; this.aperture = .34; this.haze = 1; this.mist = 0; this.exposure = 1; this.night = 0; this.rayStrength = 1;
    this.enabled = { ao: true, dof: true };
    this._sun = new THREE.Vector3(); this._fl = 0;
  }

  setSize(w, h) {
    if (this.w === w && this.h === h) return;
    this.w = w; this.h = h;
    for (const t of this.targets || []) t.dispose();
    const hf = { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    const T = (s, o) => new THREE.WebGLRenderTarget(Math.max(1, Math.round(w * s)), Math.max(1, Math.round(h * s)), { ...hf, ...o });
    const dt = new THREE.DepthTexture(w, h, THREE.UnsignedIntType);
    this.main = T(1, { samples: this.q.msaa, depthBuffer: true, depthTexture: dt });
    this.aoA = T(this.q.aoScale); this.aoC = T(this.q.aoScale);
    this.c0 = T(1); this.c1 = T(1);
    this.h0 = T(.5); this.h1 = T(.5);
    this.r0 = T(.25); this.r1 = T(.25); this.r2 = T(.25);
    this.mips = []; for (let i = 1; i <= 7; i++) this.mips.push(T(1 / (1 << i)));
    this.ups = []; for (let i = 1; i <= 6; i++) this.ups.push(T(1 / (1 << i)));
    this.targets = [this.main, this.aoA, this.aoC, this.c0, this.c1, this.h0, this.h1, this.r0, this.r1, this.r2, ...this.mips, ...this.ups];
    this.final.uniforms.uRes.value.set(w, h); this.final.uniforms.uAspect.value = w / h;
  }

  render(scene, camera, target = null) {
    const r = this.renderer, w = this.w, h = this.h;
    r.setRenderTarget(this.main); r.clear(); r.render(scene, camera);
    const ac = r.autoClear; r.autoClear = false;
    const D = this.depthU;
    D.tDepth.value = this.main.depthTexture; D.uNF.value.set(camera.near, camera.far); D.uInvProj.value.copy(camera.projectionMatrixInverse);

    if (this.wantAF && !this._af) {
      this._af = true; blit(r, this.afMat, this.afRT);
      r.readRenderTargetPixelsAsync(this.afRT, 0, 0, 1, 1, this.afBuf).then(() => { this.afDepth = this.afBuf[0]; }).catch(() => {}).finally(() => { this._af = false; });
    }
    if (this.enabled.ao) {
      const u = this.ao.uniforms; u.uPx.value.set(1 / this.aoA.width, 1 / this.aoA.height);
      u.uProjY.value = camera.projectionMatrix.elements[5] * .5;
      blit(r, this.ao, this.aoA);
      const b = this.aoB.uniforms;
      b.tMap.value = this.aoA.texture; b.uDir.value.set(1 / this.aoA.width, 0); blit(r, this.aoB, this.aoC);
      b.tMap.value = this.aoC.texture; b.uDir.value.set(0, 1 / this.aoA.height); blit(r, this.aoB, this.aoA);
    }
    const c = this.comp.uniforms;
    c.tColor.value = this.main.texture; c.tAO.value = this.enabled.ao ? this.aoA.texture : this.white;
    c.uCamWorld.value.copy(camera.matrixWorld); c.uCam.value.setFromMatrixPosition(camera.matrixWorld);
    c.uHaze.value = this.haze; c.uMist.value = this.mist;
    blit(r, this.comp, this.c0);

    // 神光 / 眩光
    const s = this._sun.copy(G.uSunDir.value).transformDirection(camera.matrixWorldInverse);
    const inFront = s.z < -.05;
    let vis = 0;
    if (inFront) {
      const p = this._sun.copy(G.uSunDir.value).multiplyScalar(camera.far * .5).add(c.uCam.value).project(camera);
      const sx = p.x * .5 + .5, sy = p.y * .5 + .5;
      const off = Math.max(Math.abs(sx - .5), Math.abs(sy - .5));
      vis = Math.max(0, Math.min(1, (1.25 - off) / .75)) * this.rayStrength * (G.uSunDir.value.y > -.03 ? 1 : 0);
      if (vis > 0) {
        this.rayMask.uniforms.tColor.value = this.main.texture;
        blit(r, this.rayMask, this.r0);
        const u = this.rays.uniforms; u.uSun.value.set(sx, sy);
        u.tMap.value = this.r0.texture; u.uLen.value = .85; blit(r, this.rays, this.r1);
        u.tMap.value = this.r1.texture; u.uLen.value = .22; blit(r, this.rays, this.r2);
        this.final.uniforms.uFlare.value.set(sx, sy, 0, 0);
      }
      this._flTarget = off < .5 ? vis : 0;
    } else this._flTarget = 0;

    // 景深
    const useDof = this.enabled.dof && this.aperture > .001;
    if (useDof) {
      const u = this.cocp.uniforms; u.tColor.value = this.c0.texture; u.uPx.value.set(1 / w, 1 / h);
      const max = this.q.dofMax * h / 1080 * .5;
      // 薄透镜：无穷远处弥散圆直径 = 光圈直径 / 对焦距离处的画幅高度
      const px = this.aperture / this.focus * camera.projectionMatrix.elements[5] * .5 * h * .5 * .5;
      u.uLens.value.set(this.focus, px, max, 0);
      blit(r, this.cocp, this.h0);
      const d = this.dof.uniforms; d.tMap.value = this.h0.texture; d.uPx.value.set(1 / this.h0.width, 1 / this.h0.height); d.uMax.value = max; d.uStep.value = Math.max(.9, max * max / (2 * this.q.dofTaps));
      blit(r, this.dof, this.h1);
    }
    const dm = this.dofMix.uniforms;
    dm.tColor.value = this.c0.texture; dm.tDof.value = useDof ? this.h1.texture : this.black; dm.uDof.value = useDof ? 1 : 0;
    dm.uPx.value.set(1 / this.h1.width, 1 / this.h1.height);
    dm.tRays.value = vis > 0 ? this.r2.texture : this.black; dm.uRayCol.value.setScalar(vis * .30);
    blit(r, this.dofMix, this.c1);

    // 泛光
    let src = this.c1; const dn = this.down.uniforms;
    for (let i = 0; i < this.mips.length; i++) {
      dn.tMap.value = src.texture; dn.uPx.value.set(1 / src.width, 1 / src.height); dn.uFirst.value = i === 0 ? 1 : 0;
      blit(r, this.down, this.mips[i]); src = this.mips[i];
    }
    const up = this.up.uniforms;
    for (let i = this.ups.length - 1; i >= 0; i--) {
      up.tMap.value = src.texture; up.uPx.value.set(1 / src.width, 1 / src.height); up.tBase.value = this.mips[i].texture;
      blit(r, this.up, this.ups[i]); src = this.ups[i];
    }

    const f = this.final.uniforms;
    f.tColor.value = this.c1.texture; f.tBloom.value = this.ups[0].texture; f.uExp.value = this.exposure; f.uNight.value = this.night;
    this._fl += (this._flTarget - this._fl) * .15; f.uFlare.value.z = this._fl * .8; f.uSunCol.value.copy(G.uSunCol.value).multiplyScalar(.12);
    blit(r, this.final, target);
    r.autoClear = ac;
    r.setRenderTarget(null);
  }
}
