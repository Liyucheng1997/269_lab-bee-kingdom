/* ============================================================
 * 草海：三圈由密到疏的草叶围着镜头无限平铺，位置、弯垂、随风起伏
 * 全部在顶点着色器里完成，CPU 每帧只更新一个中心点。
 * ============================================================ */
import * as THREE from 'three';
import { G, TERRAIN, WIND, NOISE, TRANSLUCENT, patch } from '../render/shared.js';
import { RNG, TAU } from '../core/util.js';

function bladeGeometry(blades, segs, spread) {
  const r = new RNG(5), P = [], A = [], I = []; let base = 0;
  for (let b = 0; b < blades; b++) {
    const a = r.next() * TAU, d = Math.sqrt(r.next()) * spread, yaw = r.next() * TAU, h = r.range(.6, 1.1);
    for (let i = 0; i <= segs; i++) {
      const t = i / segs, tip = i === segs;
      for (const s of tip ? [0] : [-1, 1]) { P.push(s, t, 0); A.push(Math.cos(a) * d, Math.sin(a) * d, yaw, h); }
      if (i < segs) { const o = base + i * 2; if (i === segs - 1) I.push(o, o + 1, o + 2); else I.push(o, o + 1, o + 3, o, o + 3, o + 2); }
    }
    base += segs * 2 + 1;
  }
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(new Float32Array(P.length), 3));
  g.setAttribute('aO', new THREE.Float32BufferAttribute(A, 4)); g.setIndex(I);
  return g;
}

export class Grass {
  constructor(scene, quality) {
    this.center = { value: new THREE.Vector2() }; this.meshes = [];
    const k = quality.grass;
    const rings = [
      { R: 180, inner: 0, n: 62000 * k, blades: 1, segs: 6, w: .21, h: 26, spread: 0, shadow: quality.grassShadow },
      { R: 640, inner: 165, n: 78000 * k, blades: 6, segs: 3, w: .36, h: 27, spread: 4.4 },
      { R: 2900, inner: 580, n: 92000 * k, blades: 6, segs: 2, w: 1.25, h: 29, spread: 15 }
    ];
    rings.forEach((c, ci) => {
      const g = bladeGeometry(c.blades, c.segs, c.spread), n = Math.round(c.n), r = new RNG(100 + ci), B = new Float32Array(n * 4);
      for (let i = 0; i < n * 4; i++) B[i] = r.next();
      g.setAttribute('aB', new THREE.InstancedBufferAttribute(B, 4)); g.instanceCount = n;
      const m = new THREE.MeshStandardMaterial({ roughness: .62, side: THREE.DoubleSide, envMapIntensity: .85 });
      const { depth } = patch(m, {
        uniforms: { uCenter: this.center, uRing: { value: new THREE.Vector4(c.inner, c.R, c.w, c.h) } },
        vPars: `attribute vec4 aB,aO; uniform vec2 uCenter; uniform vec4 uRing,uPusher,uSeason; uniform float uSnow; varying vec4 vG; ${WIND}${TERRAIN}
          float gh(vec2 p){ vec3 p3=fract(vec3(p.xyx)*.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }`,
        vMain: /* glsl */`
          float T=uRing.y*2.; vec2 rel=mod(aB.xy*T-uCenter+T*.5,T)-T*.5; float rr=length(rel); vec2 bp=uCenter+rel+aO.xy;
          vec4 ter=terrainAt(bp); float t=pP.y;
          float vis=(1.-smoothstep(uRing.y*.84,uRing.y*.99,rr+aB.z*uRing.y*.05))*smoothstep(uRing.x*.80,max(uRing.x,.005),rr+.01)*step(aB.z*.98+.02,ter.g);
          float H=uRing.w*(.36+.95*aB.w*aB.w+.30*sin(bp.x*.021+sin(bp.y*.017)*2.)*sin(bp.y*.026))*aO.w*vis; H*=mix(1.,.55,uSnow)*mix(1.,.80,uSeason.w);
          float dc=distance(bp,cameraPosition.xz); float cg=cameraPosition.y-ter.r;
          #ifndef DEPTH_PASS
          H*=mix(1.,smoothstep(3.,30.,dc),1.-smoothstep(uRing.w*.8,uRing.w*2.2,cg));   /* 镜头贴地时给眼前让路 */
          #endif
          H=max(H,0.);
          float yaw=aB.z*39.+aO.z; vec2 dir=vec2(cos(yaw),sin(yaw)); vec2 wv=windAt(bp);
          vec2 lean=dir*(.16+.42*fract(aB.w*7.7))+wv*(.55+.35*fract(aB.z*5.3))+vec2(sin(uTime*3.1+aB.z*60.),cos(uTime*2.7+aB.w*60.))*.02;
          vec2 pd=bp-uPusher.xz; float pr=1.-smoothstep(0.,26.,length(pd)); pr*=1.-smoothstep(8.,46.,abs(uPusher.y-ter.r-H*.6)); lean+=normalize(pd+.01)*pr*.75;
          float L=length(lean); float bendA=min(L,1.25); vec2 ld=lean/max(L,1e-4);
          float s1=sin(bendA*t),c1=cos(bendA*t); float rad=H/max(bendA,.05);      /* 沿圆弧弯曲，草叶不会被拉长 */
          vec3 pos=vec3(bp.x,ter.r-.4,bp.y)+vec3(ld.x*rad*(1.-c1),rad*s1,ld.y*rad*(1.-c1));
          vec3 tan_=vec3(ld.x*s1,c1,ld.y*s1);
          vec3 side=normalize(vec3(-dir.y,0.,dir.x)+vec3(-ld.y,0.,ld.x)*.3); vec3 cv=normalize(cameraPosition-pos); vec3 vs=normalize(cross(tan_,cv)+1e-4);
          side=normalize(mix(side,vs*sign(dot(vs,side)+1e-4),.45));
          float w=uRing.z*(.55+.75*aB.w)*(1.-t*t*.96)*step(.001,H)*(.55+.45*smoothstep(0.,.18,t));
          pos+=side*pP.x*w; vec3 nn=normalize(cross(side,tan_)); nn=normalize(nn+side*pP.x*.55); if(dot(nn,cv)<0.) nn=-nn;
          objectNormal=normalize(mix(nn,vec3(0.,1.,0.),.42)); pP=pos; vG=vec4(t,aB.w,ter.b,fract(aB.z*13.7));`,
        fPars: 'varying vec4 vG; uniform float uSnow,uWet; uniform vec4 uSeason;',
        fColor: /* glsl */`
          float t=vG.x; vec3 root=vec3(.030,.052,.010); vec3 a=mix(vec3(.105,.195,.024),vec3(.215,.290,.045),vG.z*1.3-.15); vec3 c=mix(a,vec3(.34,.40,.085),t*t*.62);
          c=mix(c,vec3(.42,.35,.15),step(.90,vG.w)*(.35+.5*t)); 
          c*=mix(vec3(1.),vec3(1.06,1.08,.80),uSeason.x*.6); c=mix(c,mix(vec3(.30,.24,.07),vec3(.44,.32,.12),t),uSeason.z*.55); c=mix(c,mix(vec3(.17,.14,.075),vec3(.36,.30,.18),t),uSeason.w*.75);
          c=mix(root,c,smoothstep(-.05,.62,t)); c*=.82+.36*vG.y; c=mix(c,vec3(.80,.84,.90),uSnow*smoothstep(.25,.9,t)*.85); diffuseColor.rgb=c;`,
        fRough: 'roughnessFactor=mix(mix(.66,.46,t),.22,uWet*.7);',
        fLight: 'reflectedLight.indirectDiffuse*=mix(.30,1.,smoothstep(0.,.7,t)); reflectedLight.directDiffuse*=mix(.45,1.,smoothstep(0.,.5,t));' + TRANSLUCENT('1.5*smoothstep(.1,.8,t)')
      });
      const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.receiveShadow = true; mesh.renderOrder = 2;
      if (c.shadow) { mesh.castShadow = true; mesh.customDepthMaterial = depth; depth.side = THREE.DoubleSide; }
      this.meshes.push(mesh); scene.add(mesh);
    });
  }
  update(camera, target) {
    // 圆心放在镜头前方一点：身后的草不值得画
    const c = this.center.value, d = new THREE.Vector3(); camera.getWorldDirection(d); const y = Math.max(0, Math.min(1, camera.position.y / 500));
    c.set(camera.position.x + d.x * 90 * (1 - y), camera.position.z + d.z * 90 * (1 - y));
    this.meshes[0].visible = camera.position.y < 620;
  }
}
