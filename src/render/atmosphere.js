/* ============================================================
 * 大气：单次散射天空（瑞利 + 米氏 + 臭氧）预计算成查找表；
 * 体积积云逐条带渲进全景图；日月星辰；由天空生成环境光贴图。
 * ============================================================ */
import * as THREE from 'three';
import { G, NOISE, SKYLUT, blit, fsMaterial } from './shared.js';

const ATM = /* glsl */`
const float RE=6371e3, RA=6471e3; const vec3 bR=vec3(5.8e-6,13.5e-6,33.1e-6); const float bM=9e-6; const vec3 bO=vec3(.65e-6,1.88e-6,.085e-6);
vec2 sph(vec3 o,vec3 d,float r){ float b=dot(o,d),c=dot(o,o)-r*r,h=b*b-c; if(h<0.)return vec2(-1.); h=sqrt(h); return vec2(-b-h,-b+h); }
vec3 dens(float h){ return vec3(exp(-h/8e3),exp(-h/1200.),max(0.,1.-abs(h-25e3)/15e3)); }
vec3 od(vec3 o,vec3 d){ float L=sph(o,d,RA).y; float s=L/8.; vec3 a=vec3(0.); for(int i=0;i<8;i++){ vec3 p=o+d*s*(float(i)+.5); a+=dens(max(0.,length(p)-RE))*s; } return a; }
vec3 trans(vec3 a){ return exp(-(bR*a.x+vec3(bM*1.1*a.y)+bO*a.z)); }
`;

const LUT_FRAG = /* glsl */`
varying vec2 vUv; uniform vec3 uSunDir; uniform float uMie,uOver;
${ATM}
void main(){
  float az=(vUv.x-.5)*6.2831853+atan(uSunDir.z,uSunDir.x); float e=(vUv.y-.5)*2.; e=sign(e)*e*e*1.5707963;
  vec3 d=vec3(cos(az)*cos(e),sin(e),sin(az)*cos(e));
  vec3 o=vec3(0.,RE+350.,0.); vec2 g=sph(o,d,RE); float L=sph(o,d,RA).y; bool hit=g.x>0.; if(hit)L=g.x;
  const int N=28; vec3 A=vec3(0.),R=vec3(0.),M=vec3(0.),MS=vec3(0.); float pt=0.;
  for(int i=0;i<N;i++){ float t=L*pow((float(i)+1.)/float(N),2.); float ds=t-pt; vec3 p=o+d*(pt+ds*.5); pt=t;
    float h=max(0.,length(p)-RE); vec3 q=dens(h)*ds; q.y*=uMie; A+=q; vec3 up=normalize(p);
    vec3 tr=trans(A);
    float hz=dot(up,uSunDir); float shadow=smoothstep(-.12,.02,hz+sqrt(max(0.,1.-(RE*RE)/(dot(p,p)))));
    vec3 T=tr*trans(od(p,uSunDir))*shadow; R+=T*q.x; M+=T*q.y;
    MS+=tr*q.x*smoothstep(-.25,.35,hz); }
  float mu=dot(d,uSunDir); float pR=.0596831*(1.+mu*mu); float gg=.78; float pM=.1193662*((1.-gg*gg)*(1.+mu*mu))/((2.+gg*gg)*pow(1.+gg*gg-2.*gg*mu,1.5));
  vec3 c=(R*bR*pR+M*bM*pM)*22.+MS*bR*1.75;
  /* 夜空底色 */
  { float l=dot(c,vec3(.25,.55,.2)); c=mix(c,vec3(.92,.98,1.06)*l,uOver*.88)*(1.-uOver*.42); }
  c+=vec3(.0030,.0056,.0125)*(.7+.9*exp(-abs(e)*3.))*(1.-uOver*.5);
  gl_FragColor=vec4(c,1.);
}`;

const CLOUD_FRAG = /* glsl */`
precision highp sampler3D;
varying vec2 vUv; uniform sampler3D uNoise; uniform float uCover,uT,uStorm; uniform vec3 uSunCol; uniform vec2 uCloudWind;
${NOISE}${SKYLUT}
const float H0=1500.,H1=3300.;
float dn(vec3 p,bool hi){
  float h=clamp((p.y-H0)/(H1-H0),0.,1.); vec3 q=p+vec3(uCloudWind.x,0.,uCloudWind.y);
  float w=texture(uNoise,q*vec3(.000028,.00006,.000028)).r;
  float w2=texture(uNoise,q*.00011).r;
  float cov=mix(.66,.18,uCover)+(1.-smoothstep(.2,.7,texture(uNoise,vec3(q.xz*.0000075,.3).xzy).r))*.10;
  float shape=(w*.62+w2*.38);
  float d=smoothstep(cov,cov+.16,shape)*smoothstep(0.,.10,h)*(1.-smoothstep(mix(.35,.8,w),1.,h));
  if(hi&&d>0.){ float n=texture(uNoise,q*.00062).g; d-=(1.-n)*.42*(1.-d*.6); }
  return max(0.,d);
}
float hg(float m,float g){ return .0795775*(1.-g*g)/pow(1.+g*g-2.*g*m,1.5); }
void main(){
  float az=vUv.x*6.2831853; float e=vUv.y*vUv.y*1.5707963; vec3 d=vec3(cos(az)*cos(e),sin(e),sin(az)*cos(e));
  if(d.y<.012){ gl_FragColor=vec4(0.,0.,0.,1.); return; }
  float R=6371e3; /* 用抛物面近似地球曲率，让云层沉向地平线 */
  float a=.5/R; float t0=(-d.y+sqrt(d.y*d.y+4.*a*H0))/(2.*a), t1=(-d.y+sqrt(d.y*d.y+4.*a*H1))/(2.*a);
  t1=min(t1,t0+16000.);
  const int N=44; float st=(t1-t0)/float(N); float t=t0+st*h12(gl_FragCoord.xy+fract(uT)*61.);
  float mu=dot(d,uSunDir); vec3 L=normalize(uSunDir+vec3(0.,.06,0.));
  float ph=mix(hg(mu,.62),hg(mu,-.18),.42)+hg(mu,.93)*.12;
  vec3 amb=skyLut(vec3(0.,1.,0.))*1.5+skyLut(normalize(vec3(d.x,.12,d.z)))*.5;
  float T=1.; vec3 C=vec3(0.);
  for(int i=0;i<N;i++){
    vec3 p=d*t; p.y+=a*t*t; p.y=p.y; float s=dn(p,true);
    if(s>.002){
      float o=0.; for(int k=0;k<5;k++){ float l=110.*pow(1.75,float(k)); o+=dn(p+L*l,k<2)*l*.75; }
      float ext=s*.0105*(1.+uStorm*.8); float sh=exp(-o*.0085)*.75+exp(-o*.0021)*.25;
      float pow_=1.-exp(-s*7.); float hgt=clamp((p.y-H0)/(H1-H0),0.,1.);
      vec3 S=uSunCol*sh*ph*(.35+.65*pow_)*7.5+amb*(.52+.60*hgt)*(1.-uStorm*.45);
      float tr=exp(-ext*st); C+=T*(1.-tr)*S; T*=tr; if(T<.01)break;
    }
    t+=st;
  }
  float fade=smoothstep(.012,.11,d.y); float dist=1.-exp(-t0*.000045);
  C=mix(C,skyLut(normalize(vec3(d.x,max(d.y,.02),d.z)))*(1.-T),dist*.75);
  gl_FragColor=vec4(C*fade,mix(1.,T,fade));
}`;

const SKY_VERT = 'varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }';
const SKY_FRAG = /* glsl */`
varying vec3 vD; uniform sampler2D uCloudA,uCloudB; uniform float uCloudMix,uDisc,uNight,uTime; uniform vec3 uSunCol,uMoonDir,uGround; uniform mat3 uStarRot;
${NOISE}${SKYLUT}
vec4 cloudAt(vec3 d){ vec2 uv=vec2(fract(atan(d.z,d.x)/6.2831853),sqrt(max(0.,asin(clamp(d.y,0.,1.)))/1.5707963)); return mix(texture2D(uCloudA,uv),texture2D(uCloudB,uv),uCloudMix); }
void main(){
  vec3 d=normalize(vD); vec3 c=skyLut(d);
  float cs=dot(d,uSunDir);
  if(uNight>.01&&d.y>-.05){
    vec3 s=uStarRot*d; float star=0.; vec3 sc=vec3(0.);
    for(int k=0;k<2;k++){ float f=k==0?90.:210.; vec3 q=s*f; vec3 i=floor(q); vec3 r=h33(i+float(k)*31.); vec3 o=fract(q)-.5-(r-.5)*.7; float m=step(k==0?.985:.96,h13(i+7.));
      float b=m*exp(-dot(o,o)*(k==0?60.:80.))*pow(r.x,3.)*(k==0?1.6:.7); b*=.75+.25*sin(uTime*(2.+r.y*4.)+r.z*40.); star+=b; sc+=b*mix(vec3(1.,.75,.55),vec3(.65,.8,1.),r.y); }
    float mw=exp(-pow(dot(s,normalize(vec3(.4,.5,-.75)))*3.2,2.)); float dust=fbm3(s*5.); mw*=smoothstep(.25,.8,dust)*(.5+.5*fbm3(s*11.+4.));
    c+=(sc*2.6+vec3(.42,.46,.62)*mw*.16)*uNight*smoothstep(-.02,.25,d.y);
    float md=dot(d,uMoonDir); float r=.018; float x=acos(clamp(md,-1.,1.))/r;
    vec3 t1=normalize(cross(uMoonDir,vec3(0.,1.,0.))); vec3 t2=cross(t1,uMoonDir); vec2 mp=vec2(dot(d,t1),dot(d,t2))/r;
    float disc=smoothstep(1.,.94,x); float mz=sqrt(max(0.,1.-dot(mp,mp))); float lit=smoothstep(-.1,.5,dot(vec3(mp,mz),normalize(vec3(.55,.25,.7))));
    c+=vec3(1.,.95,.85)*uNight*(disc*(.55+.45*fbm2(mp*3.+5.))*lit*1.3+exp(-x*.55)*.035+exp(-x*.09)*.006);
  }
  float sun=smoothstep(.99990,.99996,cs)*uDisc;
  c+=uSunCol*(sun*26.+pow(max(cs,0.),900.)*.45*uDisc+pow(max(cs,0.),64.)*.035);
  if(d.y>0.){ vec4 k=cloudAt(d); c=c*k.a+k.rgb; }
  else { float k=smoothstep(0.,-.06,d.y); c=mix(c,uGround,k); }
  gl_FragColor=vec4(min(c,vec3(60.)),1.);
}`;

/** 64³ 可平铺噪声：R = Perlin-Worley 基础形体，G = 高频 Worley（啃出云边的絮状） */
function buildNoise3D(n = 64) {
  const hash = (x, y, z, s) => {
    let h = (x * 374761393 + y * 668265263 + z * 2147483647 + s * 1274126177) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };
  const value = (x, y, z, f, s) => {
    const X = x * f, Y = y * f, Z = z * f, xi = Math.floor(X), yi = Math.floor(Y), zi = Math.floor(Z);
    const sm = t => t * t * (3 - 2 * t), u = sm(X - xi), v = sm(Y - yi), w = sm(Z - zi);
    const h = (a, b, c) => hash((xi + a) % f, (yi + b) % f, (zi + c) % f, s);
    const L = (a, b, t) => a + (b - a) * t;
    return L(L(L(h(0, 0, 0), h(1, 0, 0), u), L(h(0, 1, 0), h(1, 1, 0), u), v),
             L(L(h(0, 0, 1), h(1, 0, 1), u), L(h(0, 1, 1), h(1, 1, 1), u), v), w);
  };
  const cells = {};
  const worley = (x, y, z, f, s) => {
    const key = f + '_' + s;
    const C = cells[key] || (cells[key] = (() => {
      const a = new Float32Array(f * f * f * 3);
      for (let i = 0; i < f * f * f; i++) for (let k = 0; k < 3; k++) a[i * 3 + k] = hash(i, k, f, s);
      return a;
    })());
    const X = x * f, Y = y * f, Z = z * f, xi = Math.floor(X), yi = Math.floor(Y), zi = Math.floor(Z);
    let best = 9;
    for (let c = -1; c < 2; c++) for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) {
      const i = (((zi + c + f) % f) * f + (yi + b + f) % f) * f + (xi + a + f) % f;
      const dx = xi + a + C[i * 3] - X, dy = yi + b + C[i * 3 + 1] - Y, dz = zi + c + C[i * 3 + 2] - Z;
      const d = dx * dx + dy * dy + dz * dz; if (d < best) best = d;
    }
    return 1 - Math.min(1, Math.sqrt(best));
  };
  const data = new Uint8Array(n * n * n * 4);
  let o = 0;
  for (let z = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const u = x / n, v = y / n, w = z / n;
    const p = value(u, v, w, 4, 1) * .55 + value(u, v, w, 8, 2) * .28 + value(u, v, w, 16, 3) * .17;
    const w1 = worley(u, v, w, 4, 5) * .62 + worley(u, v, w, 8, 6) * .38;
    const hi = worley(u, v, w, 8, 8) * .6 + worley(u, v, w, 16, 9) * .4;
    data[o++] = 255 * Math.min(1, Math.max(0, p * .55 + w1 * .55 - .02));
    data[o++] = 255 * hi; data[o++] = 255 * w1; data[o++] = 255;
  }
  const t = new THREE.Data3DTexture(data, n, n, n);
  t.format = THREE.RGBAFormat; t.minFilter = t.magFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true;
  return t;
}

export class Atmosphere {
  constructor(renderer, scene, quality) {
    this.renderer = renderer; this.scene = scene;
    const hf = { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    this.lut = new THREE.WebGLRenderTarget(256, 160, hf);
    this.lut.texture.wrapS = THREE.RepeatWrapping;
    G.uSkyLut.value = this.lut.texture;
    this.lutMat = fsMaterial(LUT_FRAG, { uSunDir: G.uSunDir, uMie: { value: 1 }, uOver: { value: 0 } });

    const W = quality.cloudW, H = W / 4;
    this.cH = H;
    const mk = () => { const r = new THREE.WebGLRenderTarget(W, H, hf); r.texture.wrapS = THREE.RepeatWrapping; return r; };
    this.clouds = [mk(), mk(), mk()];
    this.noise = buildNoise3D();
    this.cloudMat = fsMaterial(CLOUD_FRAG, {
      uNoise: { value: this.noise }, uCover: { value: .3 }, uT: { value: 0 }, uStorm: { value: 0 },
      uSunCol: G.uSunCol, uSunDir: G.uSunDir, uSkyLut: G.uSkyLut, uCloudWind: { value: new THREE.Vector2() }
    });
    this.strip = 0; this.strips = 16;

    this.skyMat = new THREE.ShaderMaterial({
      vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, side: THREE.BackSide, depthWrite: false, depthFunc: THREE.LessEqualDepth, toneMapped: false,
      uniforms: {
        uCloudA: { value: this.clouds[0].texture }, uCloudB: { value: this.clouds[1].texture }, uCloudMix: { value: 0 },
        uDisc: { value: 1 }, uNight: { value: 0 }, uTime: G.uTime, uSunCol: G.uSunCol, uSunDir: G.uSunDir, uSkyLut: G.uSkyLut,
        uMoonDir: { value: new THREE.Vector3(.3, .6, -.5).normalize() }, uGround: { value: new THREE.Color(.1, .12, .06) },
        uStarRot: { value: new THREE.Matrix3() }
      }
    });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), this.skyMat);
    this.sky.frustumCulled = false; this.sky.renderOrder = 1000;      // 最后画，只补没有几何体的像素
    scene.add(this.sky);

    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.envScene = new THREE.Scene();
    this.envSky = new THREE.Mesh(this.sky.geometry, this.skyMat); this.envSky.frustumCulled = false;
    this.envScene.add(this.envSky);
    this.envT = 9; this._lastSun = new THREE.Vector3(9, 9, 9);
    this.cloudWind = this.cloudMat.uniforms.uCloudWind.value;
  }

  /** 太阳光穿过大气后剩下的颜色（与 LUT 同一套系数） */
  static sunTransmittance(alt) {
    const RE = 6371e3, RA = 6471e3, o = RE + 350, s = Math.sin(alt), c = Math.cos(alt);
    const b = o * s, L = -b + Math.sqrt(b * b - o * o + RA * RA), n = 40;
    let r = 0, m = 0, z = 0;
    for (let i = 0; i < n; i++) {
      const t = L * (i + .5) / n, h = Math.max(0, Math.hypot(t * c, o + t * s) - RE), d = L / n;
      r += Math.exp(-h / 8e3) * d; m += Math.exp(-h / 1200) * d; z += Math.max(0, 1 - Math.abs(h - 25e3) / 15e3) * d;
    }
    return [Math.exp(-(5.8e-6 * r + 9.9e-6 * m + .65e-6 * z)), Math.exp(-(13.5e-6 * r + 9.9e-6 * m + 1.88e-6 * z)),
      Math.exp(-(33.1e-6 * r + 9.9e-6 * m + .085e-6 * z))];
  }

  _cloudStrips(n) {
    const h = this.cH / this.strips;
    for (let i = 0; i < n; i++) {
      const t = this.clouds[2]; t.scissorTest = true; t.scissor.set(0, this.strip * h, t.width, h);
      blit(this.renderer, this.cloudMat, t);
      this.strip++;
      if (this.strip >= this.strips) {
        this.strip = 0;
        const [a, b, c] = this.clouds; this.clouds = [b, c, a];
        this.skyMat.uniforms.uCloudA.value = b.texture; this.skyMat.uniforms.uCloudB.value = c.texture;
      }
    }
    this.skyMat.uniforms.uCloudMix.value = this.strip / this.strips;
  }

  update(dt, { cloud, rain, night, wind }) {
    const u = this.cloudMat.uniforms, r = this.renderer;
    const ac = r.autoClear; r.autoClear = false;
    if (this._lastSun.distanceToSquared(G.uSunDir.value) > 1e-7 || Math.abs((this._mie ?? -9) - cloud - rain) > .004) {
      this._lastSun.copy(G.uSunDir.value); this._mie = cloud + rain; this.lutMat.uniforms.uOver.value = Math.max(rain, Math.min(1, Math.max(0, cloud - .32) * 1.5));
      this.lutMat.uniforms.uMie.value = 1 + cloud * 2.5;
      blit(r, this.lutMat, this.lut);
    }
    u.uCover.value = cloud; u.uStorm.value = rain; u.uT.value += dt;
    this.cloudWind.x += dt * (18 + wind * 40); this.cloudWind.y += dt * (8 + wind * 14);
    if (!this._primed) { this._primed = true; this.strip = 0; this._cloudStrips(this.strips * 3); }
    else this._cloudStrips(1);
    r.autoClear = ac;
    this.skyMat.uniforms.uNight.value = night;
    this.envT += dt;
    if (this.envT > 0.45) {
      this.envT = 0;
      const old = this.env;
      this.skyMat.uniforms.uDisc.value = 0;
      this.env = this.pmrem.fromScene(this.envScene, 0, .1, 10, { size: 128 });
      this.skyMat.uniforms.uDisc.value = 1;
      this.scene.environment = this.env.texture;
      old?.dispose();
    }
    r.setRenderTarget(null);
  }
}
