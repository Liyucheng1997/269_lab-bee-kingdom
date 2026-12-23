/* ============================================================
 * 巢脾的样子
 *   每间巢房都是真几何：圆润加厚的房口、六棱收成圆筒的内壁、尖底
 *   蜜是会反光的液面（四周沿壁爬升成弯液面），成熟后封上起皱的蜡盖；
 *   封盖子是透气的茶色绒面；花粉一层层压实；幼虫珠白、蜷成 C 形
 * ============================================================ */
import * as THREE from 'three';
import { HIVE } from '../core/config.js';
import { clamp, lerp, smoothstep, TAU } from '../core/util.js';
import { patch, TRANSLUCENT } from '../render/shared.js';
import { buildLarvaGeometry, buildEggGeometry } from '../bee/model.js';
import { woodMaterial, plank, mergePlanks } from './wood.js';

const EMPTY = 0, DIRTY = 1, EGG = 2, LARVA = 3, BROOD = 4, NECTAR = 5, HONEY = 6, POLLEN = 7;
const POLLEN_COL = [0xe8a81e, 0xd8701c, 0xdcc83c, 0xb85424, 0xe6d28c, 0x8fa030, 0xc88a5a, 0x7a5a9a];
const SIDES = 18;

/** 尖顶六边形在方位 a 处的半径（外接圆 = 1），round 0→六边形 1→圆 */
const hexR = (a, round) => { const s = Math.PI / 3, t = ((a - Math.PI / 2) % s + s) % s - s / 2, h = Math.cos(Math.PI / 6) / Math.cos(t); return lerp(h, .93, round); };

function ringSurface(rings, close = false) {
  const P = [], I = [], T = [];
  rings.forEach(([r, z, rd, t]) => { for (let i = 0; i <= SIDES; i++) { const a = Math.PI / 2 + i / SIDES * TAU, k = r * hexR(a, rd);   // 从顶角起步，18 边正好踩中六个角
      P.push(Math.cos(a) * k, Math.sin(a) * k, z); T.push(t ?? z); } });
  const n = SIDES + 1; for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < SIDES; i++) { const a = j * n + i, b = a + n; I.push(a, b, b + 1, a, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aT', new THREE.Float32BufferAttribute(T, 1)); g.setIndex(I); g.computeVertexNormals();
  // 首尾接缝处法线对齐
  const N = g.attributes.normal; for (let j = 0; j < rings.length; j++) { const a = j * n, b = a + SIDES, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; for (const k of [a, b]) N.setXYZ(k, x / l, y / l, z / l); }
  return g;
}

export class CombView {
  constructor(scene, comb) {
    this.scene = scene; this.comb = comb; const R = comb.pitch / Math.sqrt(3), cd = HIVE.cellDepth, S = (g) => { g.scale(R, R, cd); g.computeVertexNormals; return g; };
    const tot = comb.total; this.group = new THREE.Group(); scene.add(this.group);

    /* ---- 蜡壁 ---- */
    const wall = S(ringSurface([[1, 0, 0], [1, .93, 0], [.985, .985, 0], [.945, 1.006, .15], [.885, .990, .42], [.858, .945, .5], [.872, .70, .4], [.885, .10, .3], [.62, .028, .45], [.001, 0, 1]].reverse()));
    const wax = this.wax = new THREE.MeshStandardMaterial({ roughness: .48, envMapIntensity: .42, side: THREE.DoubleSide });
    patch(wax, {
      vPars: 'attribute float aT; varying float vT;', vMain: 'vT=aT;', uniforms: { uWarm: this.uWarm = { value: 1 } }, fPars: 'varying float vT; uniform float uWarm; float hf(vec3 p,float w){ return vnw(p*13.,w*13.)*.030+vnw(p*34.,w*34.)*.010; }',
      fColor: /* glsl */`float n=vnf(vW*3.1),n2=vnf(vW*13.); vec3 deep=vec3(.56,.345,.120); diffuseColor.rgb=mix(diffuseColor.rgb*deep*1.9,diffuseColor.rgb,smoothstep(.35,1.,vT)); diffuseColor.rgb*=.82+.26*n+.10*(n2-.5);`,
      fRough: 'roughnessFactor=mix(.62,.36,smoothstep(.9,1.,vT))+(n2-.5)*.18;',
      fNormal: 'BUMPF(hf,1.)',
      /* 蜂蜡次表面散射：薄壁透光，房底发出温润的橘色 */
      fLight: `reflectedLight.indirectDiffuse*=mix(.35,1.,smoothstep(.2,1.,vT)); reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.66,.26)*mix(.80,.22,vT)*uWarm; ${TRANSLUCENT('1.1', 'diffuseColor.rgb*vec3(1.2,.75,.32)')}`
    });
    const mk = (geo, m, n) => { const o = new THREE.InstancedMesh(geo, m, n); o.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3); o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); o.customDepthMaterial = m.userData.depth || undefined; o.frustumCulled = false; o.receiveShadow = true; o.count = 0; this.group.add(o); return o; };
    this.walls = mk(wall, wax, tot); this.walls.castShadow = true;

    /* ---- 液面：蜜 / 花蜜 / 蜂王浆 ---- */
    const liquid = new THREE.MeshPhysicalMaterial({ roughness: .06, metalness: 0, ior: 1.49, specularIntensity: 1, envMapIntensity: .5 });
    patch(liquid, {
      depth: false, vPars: 'attribute float aT; varying float vT;', vMain: 'vT=aT;', fPars: 'varying float vT;',
      fColor: 'float nz=vnf(vW*1.7); vec3 base=diffuseColor.rgb; diffuseColor.rgb*=mix(.62,1.18,vT)*(.8+.4*nz);',
      fNormal: 'normal=bumpN(normal,-vViewPosition,vnf(vW*4.)*.025,1.);',
      fLight: `float nv=saturate(dot(normal,geometryViewDir)); reflectedLight.directDiffuse*=mix(vec3(.95,.72,.40),vec3(1.),vT*.6); totalEmissiveRadiance+=base*(base*.55+.12)*(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)*1.4*(1.-nv*.5); ${TRANSLUCENT('1.6', 'base')}`
    });
    // 中央平、近壁上翘
    this.liquid = mk(S(ringSurface([[.001, .0, 1, 0], [.35, .002, .8, .1], [.62, .010, .5, .3], [.78, .026, .35, .6], [.862, .070, .3, 1]])), liquid, tot);

    /* ---- 蜡盖 ---- */
    const cap = (o) => { const H = `float hf(vec3 p,float w){ return ${o.h}; }`; const m = new THREE.MeshStandardMaterial({ roughness: o.rough, envMapIntensity: .45 }); patch(m, { depth: false, vPars: 'attribute float aT; varying float vT;', vMain: 'vT=aT;', fPars: 'varying float vT;' + H, fNormal: 'BUMPF(hf,1.)', ...o.p }); return m; };
    const dome = (h, e = .93) => S(ringSurface([[.001, h, 1, 0], [.25, h * .97, .9, .25], [.5, h * .80, .7, .5], [.72, h * .48, .4, .72], [.88, h * .16, .15, .88], [e, 0, .05, 1]]));
    this.honeyCap = mk(dome(.075), cap({
      rough: .46, h: 'abs(vn3(p*2.6)*.6+vn3(p*5.3)*.4-.5)*.40+vnw(p*11.,w*11.)*.045+vnw(p*30.,w*30.)*.012', p: {
        fColor: 'float w=fbm3(vW*vec3(2.6,2.6,2.6)),w2=vnf(vW*11.); float wet=smoothstep(.50,.72,w); diffuseColor.rgb*=mix(vec3(1.),vec3(.86,.62,.30),wet*.75); diffuseColor.rgb*=mix(1.,.72,smoothstep(.78,1.,vT));',
        fRough: 'roughnessFactor=mix(.55,.28,wet);', fLight: TRANSLUCENT('1.0', 'diffuseColor.rgb*vec3(1.,.72,.35)')
      }
    }), tot);
    this.broodCap = mk(dome(.115), cap({
      rough: .86, h: 'vnw(p*7.,w*7.)*.05+vnw(p*26.,w*26.)*.030+vnw(p*60.,w*60.)*.012', p: {
        fColor: 'float w=vnf(vW*7.),w2=vnf(vW*26.),w3=vnf(vW*60.); diffuseColor.rgb*=(.72+.36*w+.22*(w2-.5))*mix(1.,.62,smoothstep(.74,1.,vT)); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.45,smoothstep(.80,.9,w3));'
      }
    }), tot);
    this.pollen = mk(S(ringSurface([[.001, .035, 1, 0], [.3, .032, .8, .3], [.6, .02, .5, .6], [.80, .004, .35, .85], [.87, -.012, .3, 1]])), cap({
      rough: .95, h: 'vnw(p*9.,w*9.)*.09+vnw(p*30.,w*30.)*.05+vnw(p*70.,w*70.)*.018', p: {
        fColor: 'float w=vnf(vW*9.),w2=vnf(vW*30.); vec3 c2=diffuseColor.rgb.brg; diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(.75,.42,.08),.5),smoothstep(.55,.7,w)); diffuseColor.rgb*=.62+.7*w2; diffuseColor.rgb*=mix(1.,.6,smoothstep(.7,1.,vT));'
      }
    }), tot);

    /* ---- 幼虫与卵 ---- */
    const flesh = new THREE.MeshPhysicalMaterial({ color: 0xf3ead6, roughness: .24, envMapIntensity: .6 });
    patch(flesh, { depth: false, fColor: 'float seg=1.; diffuseColor.rgb*=.90+.14*vnf(vL*7.);', fLight: `{ float nv=saturate(dot(normal,geometryViewDir)); reflectedLight.directDiffuse*=mix(vec3(1.12,.92,.72),vec3(1.),nv); reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,vec3(dot(reflectedLight.indirectDiffuse,vec3(.33))),.7)+diffuseColor.rgb*vec3(1.,.74,.44)*(.45+.35*(1.-nv)); } ${TRANSLUCENT('1.0')}` });
    this.larva = mk(buildLarvaGeometry(), flesh, 2600); this.egg = mk(buildEggGeometry(), flesh, 1600);

    this._frames(); this.queenGroup = new THREE.Group(); this.group.add(this.queenGroup);
    this.sets = [this.walls, this.liquid, this.honeyCap, this.broodCap, this.pollen, this.larva, this.egg];
  }

  /** 木框与压着六角纹的巢础 */
  _frames() {
    const H = HIVE, O = H.origin, W = H.combW, top = H.combTop, h = H.combH, P = [], c = this.comb;
    const sheet = new THREE.MeshStandardMaterial({ color: 0xe9c070, roughness: .5, envMapIntensity: .45, side: THREE.DoubleSide });
    patch(sheet, {
      depth: false, uniforms: { uC0: { value: new THREE.Vector3(c.px[0], c.py[0], c.pitch) } }, fPars: 'uniform vec3 uC0;',
      fColor: 'vec3 hx=hexGrid((vW.xy-uC0.xy)/uC0.z+vec2(.5,.8660254)); float rim=1.-smoothstep(.02,.10,hx.z); float n=fbm3(vW*.5); float br=0.; { float a=atan(hx.y,hx.x); br=smoothstep(.06,0.,abs(fract(a/2.0943951+.25)-.5)-.44)*.0; } diffuseColor.rgb*=mix(vec3(.80,.62,.40),vec3(1.12,1.02,.86),rim)*(.78+.45*n);',
      fNormal: 'normal=bumpN(normal,-vViewPosition,rim*.12-length(hx.xy)*-.10+vnf(vW*16.)*.02,1.);', fLight: TRANSLUCENT('1.0', 'diffuseColor.rgb*vec3(1.1,.7,.3)')
    });
    for (let i = 0; i < H.combCount; i++) {
      const z = O[2] + (i - (H.combCount - 1) / 2) * H.combSpacing;
      const s = new THREE.Mesh(new THREE.BoxGeometry(W + 1, h + .6, H.midribT * .7), sheet); s.position.set(O[0], O[1] + top - h / 2, z); s.receiveShadow = true; this.group.add(s);
      P.push(plank(W + 6.4, 2.0, 5.6, [O[0], O[1] + top + 1.25, z], .1 + i), plank(W + 2.6, 1.3, 3.0, [O[0], O[1] + top - h - .75, z], .3 + i));
      for (const sx of [-1, 1]) P.push(plank(1.2, h + 1.6, 4.8, [O[0] + sx * (W / 2 + 1.0), O[1] + top - h / 2, z], .5 + i + sx));
    }
    const m = woodMaterial({ a: 0x7a4e26, b: 0xc79558, age: .15, wax: 1 }), g = new THREE.Mesh(mergePlanks(P), m); g.castShadow = g.receiveShadow = true; g.customDepthMaterial = m.userData.depth; this.group.add(g);
  }

  addQueenCell(qc) {
    const pts = []; for (let i = 0; i <= 26; i++) { const t = i / 26, r = 1.42 * Math.sin(Math.pow(t, .72) * Math.PI * .94) * (1 - t * .26) + .22; pts.push(new THREE.Vector2(Math.max(.1, r), t * 5.6)); }
    const g = new THREE.LatheGeometry(pts, 40); g.rotateX(Math.PI);
    if (!this.qMat) { this.qMat = new THREE.MeshStandardMaterial({ color: 0xd8a04e, roughness: .62, side: THREE.DoubleSide }); patch(this.qMat, { depth: false, fColor: 'float d=worley2(vec2(atan(vL.x,vL.z)*2.6,vL.y*1.25)); float n=fbm3(vL*2.); diffuseColor.rgb*=mix(.55,1.1,d)*(.75+.5*n);', fNormal: 'normal=bumpN(normal,-vViewPosition,smoothstep(0.,.75,d)*.26+vnf(vL*14.)*.03,1.);', fLight: TRANSLUCENT('1.0', 'diffuseColor.rgb*vec3(1.1,.7,.3)') }); }
    const m = new THREE.Mesh(g, this.qMat); m.position.set(qc.x, qc.y + 1.2, qc.z + qc.face * 1.2); m.rotation.set(qc.face * .14, 0, (qc.x * 7 % 1) * .24); m.scale.setScalar(.25); m.castShadow = m.receiveShadow = true; this.queenGroup.add(m); return m;
  }
  removeQueenCell(qc) { if (qc.mesh) { this.queenGroup.remove(qc.mesh); qc.mesh.geometry.dispose(); qc.mesh = null; } }
  updateQueenCells(list) { for (const q of list) if (q.mesh) q.mesh.scale.setScalar(.25 + .75 * clamp(q.progress, 0, 1)); }

  refresh() {
    const c = this.comb, cd = HIVE.cellDepth, M = new THREE.Matrix4(), col = new THREE.Color(), col2 = new THREE.Color(), cnt = new Map(this.sets.map(s => [s, 0])), show = c.showContent;
    const put = (set, x, y, z, dir, sx, sy, sz, rot, cl) => {
      const i = cnt.get(set); if (i >= set.instanceMatrix.count) return; cnt.set(set, i + 1); const a = set.instanceMatrix.array, o = i * 16, cr = Math.cos(rot), sr = Math.sin(rot);
      // 法线朝 dir：绕 Y 翻面（x、z 同时取反，保持右手系）
      a[o] = cr * sx * dir; a[o + 1] = sr * sx; a[o + 2] = 0; a[o + 3] = 0; a[o + 4] = -sr * sy * dir; a[o + 5] = cr * sy; a[o + 6] = 0; a[o + 7] = 0; a[o + 8] = 0; a[o + 9] = 0; a[o + 10] = sz * dir; a[o + 11] = 0; a[o + 12] = x; a[o + 13] = y; a[o + 14] = z; a[o + 15] = 1;
      const q = set.instanceColor.array, k = i * 3; q[k] = cl.r; q[k + 1] = cl.g; q[k + 2] = cl.b;
    };
    const WN = new THREE.Color(0xf0cd86), WO = new THREE.Color(0xc08636), HR = i => { const s = Math.sin(i * 127.1) * 43758.5453; return s - Math.floor(s); };
    for (let i = 0; i < c.total; i++) {
      const b = c.built[i]; if (b <= .02) continue; const x = c.px[i], y = c.py[i], n = c.nz[i], z0 = c.pz[i] - n * cd / 2, ct = c.content[i], h = HR(i), at = t => z0 + n * cd * t;
      const used = ct === BROOD || ct === LARVA || ct === EGG, t = used ? .75 : c.nestDist[i] < 15 ? .5 : .12;
      put(this.walls, x, y, z0, n, 1, 1, b * (1 + (h - .5) * .03), 0, col.copy(WN).lerp(WO, clamp(t + (h - .5) * .25, 0, 1)));
      if (!show || ct === EMPTY || b < .9) continue;
      switch (ct) {
        case EGG: put(this.egg, x + (h - .5) * .2, y - .05, at(.10), n, 1, 1, 1, h * 6, col.setRGB(1, 1, 1)); break;
        case LARVA: {
          const g = clamp((c.broodT[i] - 3) / 6, 0, 1), s = .42 + g * 1.12;
          put(this.liquid, x, y, at(.055 + g * .02), n, 1, 1, 1, 0, col.setRGB(1, .90, .70)); put(this.larva, x, y - .02, at(.12 + g * .22), n, s, s, s * (1 + g * .35), h * TAU, col.setRGB(1, 1, 1)); break;
        }
        case BROOD: { const dr = c.broodCaste[i] === 1; put(this.broodCap, x, y, at(.955), n, 1, 1, dr ? 2.6 : 1, 0, col.setHex(dr ? 0xa8743a : 0xb98247).offsetHSL((h - .5) * .02, 0, (h - .5) * .09)); break; }
        case NECTAR: { const f = clamp(c.amount[i] / .42, 0, 1); put(this.liquid, x, y, at(.12 + f * .74), n, 1, 1, 1, 0, col.setHex(0xffbe3c).lerp(col2.setHex(0xe8850e), f * .8)); break; }
        case HONEY: put(this.honeyCap, x, y, at(.965), n, 1, 1, 1 + (h - .5) * .7, 0, col.setHex(0xf4dfb0).lerp(col2.setHex(0xe2b86c), h * .5)); break;
        case POLLEN: { const f = clamp(c.amount[i] / .20, 0, 1), k = Math.floor((HR(i * 3 + 1) * .55 + HR(Math.floor(i / 5)) * .45) * POLLEN_COL.length) % POLLEN_COL.length; put(this.pollen, x, y, at(.15 + f * .68), n, 1, 1, 1, 0, col.setHex(POLLEN_COL[k])); break; }
        case DIRTY: put(this.pollen, x, y, at(.08), n, 1, 1, 1, 0, col.setHex(0x4a3622)); break;
      }
    }
    for (const s of this.sets) { const n = cnt.get(s); s.count = n; s.instanceMatrix.needsUpdate = true; s.instanceColor.needsUpdate = true; }
  }
}
