/* ============================================================
 * 蜂群渲染器：蜂型 × 四档 LOD 的实例池
 * 每只蜜蜂有自己的动作、步伐相位、动作过渡、花粉载量与磨损程度，
 * 全部以实例属性交给 GPU；体、毛、翅共用同一份实例数据。
 * ============================================================ */
import * as THREE from 'three';
import { patch, TRANSLUCENT, G } from '../render/shared.js';
import { bakeBones, CLIPS, CYCLE_ADVANCE, SPEC } from './rig.js';
import { buildBee, buildWings, makeWingTexture } from './model.js';
import { clamp } from '../core/util.js';

const BONE_GLSL = /* glsl */`
uniform highp sampler2D uBones; attribute float aBone; attribute vec4 iA,iB,iC,iP; varying vec4 vC,vP;
void rowsOf(float b,vec4 a,out vec4 r0,out vec4 r1,out vec4 r2){ int x=int(b+.5)*3; int y0=int(a.x+.5),y1=int(a.y+.5);
  r0=mix(texelFetch(uBones,ivec2(x,y0),0),texelFetch(uBones,ivec2(x,y1),0),a.z);
  r1=mix(texelFetch(uBones,ivec2(x+1,y0),0),texelFetch(uBones,ivec2(x+1,y1),0),a.z);
  r2=mix(texelFetch(uBones,ivec2(x+2,y0),0),texelFetch(uBones,ivec2(x+2,y1),0),a.z); }
void bone(float b,out vec4 r0,out vec4 r1,out vec4 r2){ rowsOf(b,iA,r0,r1,r2); if(iA.w>.001){ vec4 s0,s1,s2; rowsOf(b,vec4(iB.xyz,0.),s0,s1,s2); r0=mix(r0,s0,iA.w); r1=mix(r1,s1,iA.w); r2=mix(r2,s2,iA.w); } }
`;
const APPLY = `vec4 b0,b1,b2; bone(aBone,b0,b1,b2); pP=vec3(dot(b0,vec4(pP,1.)),dot(b1,vec4(pP,1.)),dot(b2,vec4(pP,1.)));
  objectNormal=normalize(vec3(dot(b0.xyz,objectNormal),dot(b1.xyz,objectNormal),dot(b2.xyz,objectNormal)));`;

const LOD = [
  { q: 1.0, hairs: 1.0, hairW: 1.0, ghosts: 9, cap: 8, px: 235 },
  { q: .70, hairs: .36, hairW: 1.75, ghosts: 9, cap: 34, px: 92 },
  { q: .46, hairs: .15, hairW: 3.0, ghosts: 6, cap: 420, px: 30 },
  { q: .20, hairs: 0, hairW: 0, ghosts: 3, cap: 900, px: 0 }
];
const CAP = { worker: 1, drone: .3, queen: .05, hornet: .005 };

const _v = new THREE.Vector3(), _f = new THREE.Vector3(), _s = new THREE.Vector3(), _m = new THREE.Matrix4(), _c = new THREE.Color(), _q = new THREE.Quaternion();

export class BeeRenderer {
  constructor(scene, quality) {
    this.scene = scene; this.quality = quality; this.pools = {}; this.all = [];
    this.wingTex = makeWingTexture();
    this.uShutter = { value: 1 }; this.uFlap = { value: 0 };
    for (const caste of ['worker', 'drone', 'queen', 'hornet']) {
      const bones = { value: bakeBones(caste) };
      const mats = this._materials(bones);
      this.pools[caste] = LOD.map((L, li) => {
        const cap = Math.max(4, Math.ceil(L.cap * CAP[caste] * (li < 2 ? quality.beeHi : 1)));
        const q = L.q, hairs = L.hairs * (li < 2 ? quality.fur : 1);
        const g = buildBee(caste, q, hairs, L.hairW * (li < 2 ? 1 / Math.sqrt(quality.fur) : 1));
        const wg = buildWings(caste, L.ghosts, [26, 18, 11, 6][li], [9, 6, 4, 2][li]);
        const at = {}; for (const k of ['iA', 'iB', 'iC', 'iP']) { at[k] = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4); at[k].setUsage(THREE.DynamicDrawUsage); }
        const body = new THREE.InstancedMesh(g.body, mats.body, cap); body.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        body.customDepthMaterial = mats.body.userData.depth; body.castShadow = true; body.receiveShadow = true;
        const wings = new THREE.InstancedMesh(wg, mats.wing[li], cap); wings.instanceMatrix = body.instanceMatrix; wings.renderOrder = 5;
        const list = [body, wings];
        if (g.hair) { const h = new THREE.InstancedMesh(g.hair, mats.hair, cap); h.instanceMatrix = body.instanceMatrix; h.receiveShadow = true; if (li === 0) { h.castShadow = true; h.customDepthMaterial = mats.hair.userData.depth; } list.push(h); }
        if (li < 3) { const wd = new THREE.InstancedMesh(wg, mats.wingDepth, cap); wd.instanceMatrix = body.instanceMatrix; wd.renderOrder = 6; list.push(wd); }
        for (const o of list) { for (const k in at) o.geometry.setAttribute(k, at[k]); o.frustumCulled = false; o.count = 0; scene.add(o); }
        return { meshes: list, at, cap, count: 0, matrix: body.instanceMatrix, px: L.px };
      });
    }
    this.visible = [];
  }

  _materials(bones) {
    const uniforms = { uBones: bones, uShutter: this.uShutter, uWingTex: { value: this.wingTex } };
    const body = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5, metalness: 0, envMapIntensity: 1 });
    patch(body, {
      uniforms,
      vPars: BONE_GLSL + 'attribute vec4 aMat; varying vec4 vM; varying vec2 vU;',
      vMain: /* glsl */`
        vM=aMat; vU=uv; vC=iC; vP=iP;
        if(aMat.y>1.5&&aMat.y<2.5){ vec3 c=vec3(0.,.060,.30); pP=c+(pP-c)*iC.y; if(iC.y<.05) pP=c; }
        ${APPLY}`,
      fPars: 'varying vec4 vM,vC,vP; varying vec2 vU; uniform float uTime;',
      fColor: /* glsl */`
        float tp=vM.y; float fine=vnf(vL*95.); float mid=vnf(vL*26.);
        if(tp<.5){ diffuseColor.rgb*=.78+.34*mid; diffuseColor.rgb=mix(diffuseColor.rgb,vP.rgb,vP.a*.35*smoothstep(.55,.8,fine)); diffuseColor.rgb*=1.-vC.x*.35; }
        else if(tp<1.5){ vec3 hx=hexGrid(vU*vec2(74.,46.)); float fa=clamp(1.-fwidth(vU.x*74.)*1.6,0.,1.); float dome=smoothstep(.0,.42,hx.z); diffuseColor.rgb*=mix(1.,.45+.9*dome,fa); }
        else if(tp<2.5){ diffuseColor.rgb=vP.rgb*(.62+.55*vnf(vL*70.))*(.8+.35*mid); }`,
      fRough: /* glsl */`roughnessFactor=vM.x; if(tp<.5) roughnessFactor=clamp(roughnessFactor+(mid-.5)*.18-vC.x*.10,.1,1.);`,
      fNormal: /* glsl */`
        { float lod=clamp(1.2-length(fwidth(vL))*42.,0.,1.);
        if(tp<.5) normal=bumpN(normal,-vViewPosition,(fine*.0022+vnf(vL*200.)*.0011)*vM.z*lod,1.);
        else if(tp<1.5){ vec3 hx=hexGrid(vU*vec2(74.,46.)); float fa=clamp(1.-fwidth(vU.x*74.)*1.6,0.,1.); normal=bumpN(normal,-vViewPosition,smoothstep(0.,.5,hx.z)*.0034*fa,1.); }
        else if(tp<2.5) normal=bumpN(normal,-vViewPosition,(vnf(vL*70.)*.010+vnf(vL*150.)*.004)*lod,1.); }`,
      fLight: /* glsl */`
        if(tp>.5&&tp<1.5){ float nv=saturate(dot(normal,geometryViewDir)); vec3 ir=.5+.5*cos(6.283*(nv*1.3+vL.y*2.2+vec3(.0,.28,.55))); reflectedLight.indirectSpecular*=.55+1.1*ir; reflectedLight.indirectSpecular+=vec3(.10,.035,.012)*pow(1.-nv,2.)*.35; }
        if(tp<.5){ float amb=max(0.,diffuseColor.r-diffuseColor.b*2.2); 
          #if NUM_DIR_LIGHTS > 0
          float bk=max(dot(-normal,directLight.direction),0.)*.5+pow(max(dot(-geometryViewDir,directLight.direction),0.),4.); reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*amb*bk*1.1;
          #endif
        }`
    });

    const hair = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .62, side: THREE.DoubleSide, envMapIntensity: .9 });
    patch(hair, {
      uniforms,
      vPars: BONE_GLSL + 'attribute vec3 aDir; attribute vec4 aS; varying float vT; vec3 hD;',
      vMain: /* glsl */`
        vC=iC; vP=iP; vT=aS.x;
        vec4 b0,b1,b2; bone(aBone,b0,b1,b2);
        vec3 root=vec3(dot(b0,vec4(pP,1.)),dot(b1,vec4(pP,1.)),dot(b2,vec4(pP,1.)));
        vec3 nn=normalize(vec3(dot(b0.xyz,objectNormal),dot(b1.xyz,objectNormal),dot(b2.xyz,objectNormal)));
        hD=normalize(vec3(dot(b0.xyz,aDir),dot(b1.xyz,aDir),dot(b2.xyz,aDir)));
        /* 老蜂的毛会磨秃：按每根毛的种子依次脱落 */
        float keep=step(iC.x*.72,aS.w+.12); float L=aS.z*(1.-iC.x*.25)*keep;
        pP=root+hD*L*aS.x+vec3(0.,-.10,0.)*L*aS.x*aS.x+nn*.10*L*aS.x*(1.-aS.x);
        objectNormal=normalize(nn*.8+hD*.45);`,
      vWorld: /* glsl */`{ vec3 wd=normalize(mat3(instanceMatrix)*hD); vec3 vd=cameraPosition-pW; float dist=length(vd); vec3 sd=normalize(cross(wd,vd/dist)+1e-5);
        float wpx=dist*uPx; float w=aS.y*(1.-aS.x*.7); float aw=abs(w); w=sign(w)*max(aw,min(wpx*.55,aw*3.5)); pW+=sd*w; }`,
      fPars: 'varying vec4 vC,vP; varying float vT;',
      fColor: /* glsl */`diffuseColor.rgb*=mix(1.,.62,vC.x); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.86,.92,1.02)+.05,step(vC.x,.08)*.5);
        diffuseColor.rgb=mix(diffuseColor.rgb,vP.rgb*1.05,vP.a*smoothstep(.35,1.,vT)*.75); diffuseColor.rgb*=.50+.95*vT;`,
      fLight: TRANSLUCENT(1.9)
    });
    hair.userData.depth.side = THREE.DoubleSide;
    for (const m of [hair, hair.userData.depth]) {
      const f = m.onBeforeCompile; m.onBeforeCompile = sh => { f(sh); sh.uniforms.uPx = this.uPx || (this.uPx = { value: .001 }); sh.vertexShader = 'uniform float uPx;\n' + sh.vertexShader; };
    }

    /* 翅：薄膜干涉 + 翅脉；飞行时每一份残影落在振翅周期的不同相位 */
    const wingV = /* glsl */`
      vC=iC; vP=iP; vU=uv; float flap=iB.w; vGA=1.;
      if(flap>.02){ float ph=6.2831853*(aW.y*uShutter+fract(iC.z*7.13)+uTime*uShutF); float A=cos(ph)*.98*flap+.10, tw=sin(ph)*.72*flap;
        if(aW.z>.5){ A*=.94; }
        float ct=cos(tw),st=sin(tw); pP=vec3(pP.x,pP.y*ct-pP.z*st,pP.y*st+pP.z*ct);
        A*=aW.x; float ca=cos(A),sa=sin(A); pP=vec3(pP.x*ca-pP.y*sa,pP.x*sa+pP.y*ca,pP.z); objectNormal=vec3(-sa*aW.x*aW.x,ca,0.);
        vGA=mix(1.,GHOST_A,uShutter*min(1.,flap*2.)); }
      else if(aW.y>.001){ pP=vec3(0.); }
      ${APPLY}`;
    const mkWing = (li) => {
      const m = new THREE.MeshStandardMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: .22, metalness: 0, envMapIntensity: 1.2, forceSinglePass: true });
      m.defines = { ...m.defines, GHOST_A: (2.6 / LOD[li].ghosts).toFixed(3) };
      patch(m, {
        uniforms: { ...uniforms, uShutF: this.uFlap }, depth: false,
        vPars: BONE_GLSL + 'attribute vec4 aW; varying vec2 vU; varying float vGA; uniform float uShutter,uTime,uShutF;', vMain: wingV,
        fPars: 'varying vec4 vC,vP; varying vec2 vU; varying float vGA; uniform sampler2D uWingTex;',
        fColor: /* glsl */`vec4 wt=texture2D(uWingTex,vU); float vein=smoothstep(.30,.75,wt.r); float torn=vC.x*smoothstep(.72,1.,vU.x+(wt.b-.5)*.5); if(torn>.62) discard;
          diffuseColor.rgb=mix(vec3(.52,.50,.44),vec3(.15,.075,.028),vein); diffuseColor.a=mix(.075+wt.r*.10,.93,vein);`,
        fRough: 'roughnessFactor=mix(.24,.5,vein);',
        fLight: /* glsl */`{ float nv=abs(dot(normal,geometryViewDir)); float th=(wt.g*1.7+.55)*(.55+.45*nv); vec3 film=.5+.5*cos(6.2831853*(th*vec3(1.,1.24,1.52)*1.55)); float fr=pow(1.-nv,3.);
          reflectedLight.indirectSpecular*=mix(vec3(1.),film*1.5+.25,1.-vein)*(1.+fr*2.5); reflectedLight.directSpecular*=mix(vec3(.5),film*.5+.12,1.-vein);
          diffuseColor.a=clamp(diffuseColor.a+fr*.30*(1.-vein)+dot(reflectedLight.directSpecular,vec3(.05)),0.,1.); }
          ${TRANSLUCENT('1.3*(.25+vein)')}`,
        fEnd: 'diffuseColor.a*=vGA;'
      });
      return m;
    };
    const wingDepth = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, colorWrite: false, forceSinglePass: true });
    patch(wingDepth, {
      uniforms: { ...uniforms, uShutF: this.uFlap }, depth: false, basic: true,
      vPars: '#define GHOST_A 1.\n' + BONE_GLSL + 'attribute vec4 aW; varying vec2 vU; varying float vGA; uniform float uShutter,uTime,uShutF;', vMain: wingV + 'if(flap>.02) pP=vec3(0.);',
      fPars: 'varying vec2 vU; uniform sampler2D uWingTex;', fColor: 'if(texture2D(uWingTex,vU).r<.45) discard;'
    });
    return { body, hair, wing: [0, 1, 2, 3].map(mkWing), wingDepth };
  }

  /* ---------- 动作状态 ---------- */
  _anim(b, dt) {
    let a = b._an;
    if (!a) a = b._an = { clip: 'idle', prev: 'idle', t: Math.random(), pt: 0, mix: 1, px: b.pos.x, py: b.pos.y, pz: b.pos.z, flap: 0, seed: Math.random(), speed: 0, groomT: Math.random() * 14 };
    const dx = b.pos.x - a.px, dy = b.pos.y - a.py, dz = b.pos.z - a.pz; a.px = b.pos.x; a.py = b.pos.y; a.pz = b.pos.z;
    let adv = Math.sqrt(dx * dx + dy * dy + dz * dz); if (adv > 8) adv = 0;
    const sp = dt > 0 ? adv / dt : 0; a.speed += (sp - a.speed) * Math.min(1, dt * 10);
    let clip = 'idle', flap = 0;
    const st = b.animState || b.state;
    if (b.dead) clip = 'dead';
    else if (st === 'fan' && b.flying) { clip = 'fan'; flap = 1; }
    else if (st === 'fight' && b.flying && b.colony?.threat && b.pos.distanceToSquared(b.colony.threat.pos) < 60) { clip = 'sting'; flap = 1; }
    else if (b.flying) { clip = 'fly'; flap = 1; }
    else if (st === 'feed') clip = 'feed';
    else if (st === 'swarm' || st === 'cluster') clip = 'idle';
    else if (st === 'work') clip = b.caste === 'queen' ? 'lay' : 'work';
    else if (st === 'dance' || st === 'tremble') clip = 'dance';
    else if (a.speed > .55) clip = 'walk';
    else if (st === 'guard') clip = 'guard';
    else if (st === 'unload' || st === 'receive') clip = 'troph';
    else { a.groomT -= dt; if (a.groomT < 0) a.groomT = 9 + Math.random() * 16; if (a.groomT < 3.2) clip = 'groom'; }
    if (clip !== a.clip && a.mix >= .6) { a.prev = a.clip; a.pt = a.t; a.clip = clip; a.mix = 0; if (clip === 'lay' || clip === 'sting') a.t = 0; }
    a.mix = Math.min(1, a.mix + dt * 7);
    const step = (name, t) => (name === 'walk' ? t + adv * .98 / (CYCLE_ADVANCE * SPEC[b.caste].scale * b.renderScale) : name === 'dance' ? t + dt * 13 : t + dt / CLIPS[name].dur) % 1;
    a.t = step(a.clip, a.t); a.pt = step(a.prev, a.pt);
    a.flap += (flap - a.flap) * Math.min(1, dt * 9); if (a.flap < .02 && !flap) a.flap = 0;
    return a;
  }

  begin(camera, dt, h) {
    for (const k in this.pools) for (const p of this.pools[k]) p.count = 0;
    this.visible.length = 0; this.dt = dt; this.cam = camera;
    this.pxk = 1080 / h; this.k = h / (2 * Math.tan(camera.fov * Math.PI / 360)); (this.uPx || (this.uPx = { value: 0 })).value = 1 / this.k;
    camera.getWorldPosition(this._cp || (this._cp = new THREE.Vector3())); camera.getWorldDirection(this._cd || (this._cd = new THREE.Vector3()));
  }

  push(bee) {
    if (bee.hidden) return;
    const a = this._anim(bee, this.dt);
    const L = this.pools[bee.caste], sc = bee.renderScale * SPEC[bee.caste].scale;
    _v.subVectors(bee.pos, this._cp); const d = _v.length(), ahead = _v.dot(this._cd);
    if (d > 60 && ahead < -40) return;
    const px = 3.3 * sc * this.k / Math.max(.5, d);
    const n1 = px * this.pxk; let li = 0; while (li < 3 && n1 <= L[li].px) li++;
    while (li < 3 && L[li].count >= L[li].cap) li++;
    const p = L[li]; if (p.count >= p.cap) return;
    const i = p.count++, o = i * 4;
    _s.setScalar(sc); _m.compose(bee.pos, bee.quat, _s); _m.toArray(p.matrix.array, i * 16);
    const fr = (name, t, arr, oo) => { const c = CLIPS[name], x = t * c.n, f = Math.floor(x) % c.n; arr[oo] = c.row + f; arr[oo + 1] = c.row + (f + 1) % c.n; arr[oo + 2] = x - Math.floor(x); };
    const A = p.at.iA.array, Bb = p.at.iB.array, Cc = p.at.iC.array, P = p.at.iP.array;
    fr(a.clip, a.t, A, o); const mx = a.mix * a.mix * (3 - 2 * a.mix); A[o + 3] = 1 - mx;
    fr(a.prev, a.pt, Bb, o); Bb[o + 3] = a.flap;
    Cc[o] = clamp(bee.wear, 0, 1); Cc[o + 1] = bee.pollenLoad > .0006 ? .35 + .75 * Math.min(1, bee.pollenLoad / .018) : 0; Cc[o + 2] = a.seed; Cc[o + 3] = 0;
    _c.set(bee.pollenColor || 0xe8b83a);
    a.dust = clamp((a.dust || 0) + ((bee.animState || bee.state) === 'feed' ? this.dt * .35 : -this.dt * .012), 0, .85);
    P[o] = _c.r; P[o + 1] = _c.g; P[o + 2] = _c.b; P[o + 3] = a.dust;
  }

  end() {
    for (const k in this.pools) for (const p of this.pools[k]) {
      for (const m of p.meshes) { m.count = p.count; m.visible = p.count > 0; }
      if (!p.count) continue;
      p.matrix.clearUpdateRanges(); p.matrix.addUpdateRange(0, p.count * 16); p.matrix.needsUpdate = true;
      for (const q in p.at) { p.at[q].clearUpdateRanges(); p.at[q].addUpdateRange(0, p.count * 4); p.at[q].needsUpdate = true; }
    }
  }

  /** 射线拾取：按到射线的距离取最近的一只（小虫子给宽一点的命中半径） */
  pick(ray, bees) {
    let best = null, bs = Infinity; const o = ray.ray.origin, d = ray.ray.direction;
    for (const b of bees) {
      if (b.removed || b.hidden) continue;
      _v.subVectors(b.pos, o); const t = _v.dot(d); if (t < .2) continue;
      const off = _f.copy(o).addScaledVector(d, t).distanceTo(b.pos), r = 1.5 * b.renderScale + 14 * t / this.k;
      if (off < r && t + off * 4 < bs) { bs = t + off * 4; best = b; }
    }
    return best;
  }
}
