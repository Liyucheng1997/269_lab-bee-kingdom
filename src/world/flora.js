/* ============================================================
 * 蜜源植物
 * 每一朵花都是独立个体，各自积累花蜜（泌蜜受温度、时段、天气影响），
 * 被访问后需要时间恢复 —— 这决定了蜂群会不断在多个蜜源之间重新分配采集力量。
 * 蜜源之外还有不入模拟的野花，把整片草甸铺成花海。
 * ============================================================ */
import * as THREE from 'three';
import { FLOWER_SPECIES, WORLD, WILD_SPECIES } from '../core/config.js';
import { rng, RNG, clamp, TAU, smoothstep, fbm2D } from '../core/util.js';
import { WIND, TRANSLUCENT, patch, windAt } from '../render/shared.js';
import { buildHead, buildStem } from './flowers.js';
import { POND, pathX } from './terrain.js';

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _w = { x: 0, y: 0 }, _c = new THREE.Color();
const UP = new THREE.Vector3(0, 1, 0);
const SWAY = .26;

function floraMaterials() {
  const vPars = `attribute vec2 aK; attribute vec4 iF; varying vec2 vK,vU; varying float vR; ${WIND}`;
  /* iF = (离地高度, 茎高, 随机数, 盛开度) */
  const pal = 'varying vec2 vK,vU; varying float vR; uniform float uBeeVis,uSnow,uWet; uniform vec4 uSeason;';
  const petal = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .56, envMapIntensity: .9 });
  patch(petal, {
    vPars, vMain: 'vK=aK; vU=uv; vR=iF.z; pP.xz*=1.+.02*sin(uTime*7.+iF.z*50.+pP.y)*uWind.z;',
    vWorld: `{ vec2 wv=windAt(instanceMatrix[3].xz)*${SWAY}; float h=iF.y; pW.xz+=wv*h; pW.y-=dot(wv,wv)*h*.45; }`,
    fPars: pal,
    fColor: /* glsl */`float vein=abs(fract(vU.x*9.)-.5)*2.; vein=smoothstep(.55,1.,vein)*(1.-vK.y)*(1.-smoothstep(.12,.45,fwidth(vU.x*9.))); diffuseColor.rgb*=1.-vein*.10*smoothstep(0.,.5,vU.y); diffuseColor.rgb*=.90+.20*vR;
      /* 蜜蜂视觉：花瓣外缘强烈反射紫外，花心全黑 —— 一个指向花蜜的靶子 */
      vec3 bv=mix(vec3(.02,.02,.05),vec3(.35,.45,1.8),vK.x); diffuseColor.rgb=mix(diffuseColor.rgb,bv,uBeeVis*.85);`,
    fRough: 'roughnessFactor=mix(.56,.30,uWet);',
    fNormal: 'normal=bumpN(normal,-vViewPosition,vein*.004,1.);',
    fLight: TRANSLUCENT('mix(1.15,.25,vK.y)')
  });
  const leaf = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .60, envMapIntensity: .8 });
  patch(leaf, {
    vPars, vMain: 'vK=aK; vU=uv; vR=iF.z; float ty=max(0.,pP.y);',
    vWorld: `{ vec2 wv=windAt(instanceMatrix[3].xz)*${SWAY}; float h=iF.y; pW.xz+=wv*h*ty*ty; pW.y-=dot(wv,wv)*h*.45*ty*ty*ty; }`,
    fPars: pal,
    fColor: 'float vv=abs(fract(vU.y*8.-abs(vU.x-.5)*3.)-.5)*2.; diffuseColor.rgb*=.62*(1.-smoothstep(.8,1.,vv)*.18*(1.-vK.y))*(.85+.3*vR); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.20,.07),uSeason.w*.75+uSeason.z*.25); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8),uSnow*.5);',
    fRough: 'roughnessFactor=mix(.58,.28,uWet);', fLight: TRANSLUCENT('mix(1.2,.2,vK.y)')
  });
  for (const m of [petal, leaf]) m.userData.depth.side = THREE.DoubleSide;
  return { petal, leaf };
}

/** 一个物种的全部植株：按与镜头的距离在精模 / 简模两个实例池之间分配 */
class SpeciesLayer {
  constructor(group, spec, mats, cap) {
    this.spec = spec; this.flowers = []; this.cap = cap; const id = spec.id;
    const mk = (geo, mat, n) => { const o = new THREE.InstancedMesh(geo, mat, n); o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); const a = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); a.setUsage(THREE.DynamicDrawUsage); geo.setAttribute('iF', a); o.castShadow = o.receiveShadow = true; o.customDepthMaterial = mat.userData.depth; o.frustumCulled = false; o.count = 0; group.add(o); return o; };
    const hi = buildHead(id, spec.headR, 1), lo = buildHead(id, spec.headR, .32); this.perch = hi.perch; const nH = Math.min(cap, 240);
    this.head = [mk(hi.geo, mats.petal, nH), mk(lo.geo, mats.petal, cap)];
    this.stem = id === 'apple' ? null : [mk(buildStem(id, spec.h, 1), mats.leaf, nH), mk(buildStem(id, spec.h, .4), mats.leaf, cap)];
    this.R = spec.h * 2.4 + spec.headR * 9 + 40;
  }
  sort(cam) {
    const n = [0, 0], cp = cam.position, d = cam.getWorldDirection(_v).clone(), R2 = this.R * this.R;
    for (const f of this.flowers) {
      const dx = f.x - cp.x, dy = f.headY - cp.y, dz = f.z - cp.z, d2 = dx * dx + dy * dy + dz * dz;
      if (d2 > 14400 && dx * d.x + dy * d.y + dz * d.z < -30) continue;
      let l = d2 < R2 ? 0 : 1; if (l === 0 && n[0] >= this.head[0].instanceMatrix.count) l = 1; if (n[l] >= this.cap) continue;
      const i = n[l]++, b = f.patch ? f.patch.blooming : f.bloom; f.bl = b;
      const sH = f.scale * (.12 + .88 * b);
      _s.set(sH, sH, sH); _m.compose(_v.set(f.x, f.headY, f.z), f.q, _s); _m.toArray(this.head[l].instanceMatrix.array, i * 16);
      const A = this.head[l].geometry.attributes.iF.array; A[i * 4] = f.headY - f.y; A[i * 4 + 1] = f.stemH; A[i * 4 + 2] = f.rand; A[i * 4 + 3] = b;
      if (this.stem) { const h = f.headY - f.y; _s.set(h, h, h); _q.setFromAxisAngle(UP, f.rand * TAU); _m.compose(_v.set(f.x, f.y, f.z), _q, _s); _m.toArray(this.stem[l].instanceMatrix.array, i * 16); this.stem[l].geometry.attributes.iF.array.set([h, f.stemH, f.rand, b], i * 4); }
    }
    for (let l = 0; l < 2; l++) for (const o of [this.head[l], this.stem?.[l]]) if (o) { o.count = n[l]; o.visible = n[l] > 0; o.instanceMatrix.clearUpdateRanges(); o.instanceMatrix.addUpdateRange(0, n[l] * 16); o.instanceMatrix.needsUpdate = true; const a = o.geometry.attributes.iF; a.clearUpdateRanges(); a.addUpdateRange(0, n[l] * 4); a.needsUpdate = true; }
  }
}

export class Flora {
  constructor(scene, terrain = null, trees = null, quality = { wild: 1 }) {
    this.scene = scene; this.terrain = terrain; this.trees = trees; this.quality = quality;
    this.patches = []; this.flowers = []; this.layers = {}; this.pollinations = 0;
    this.group = scene ? new THREE.Group() : null; if (scene) { scene.add(this.group); this.mats = floraMaterials(); }
    this._last = new THREE.Vector3(1e9, 0, 0); this._ld = new THREE.Vector3(); this.dirty = true;
  }
  ground(x, z) { return this.terrain ? this.terrain.height(x, z) : 0; }
  _layer(spec, cap) { if (!this.scene) return null; return this.layers[spec.id] || (this.layers[spec.id] = new SpeciesLayer(this.group, spec, this.mats, cap)); }

  addPatch(specId, cx, cz, radius, count, label) {
    const spec = FLOWER_SPECIES.find(s => s.id === specId), layer = this._layer(spec, 620);
    const patch_ = {
      id: this.patches.length, spec, cn: spec.cn, label: label || spec.cn, center: new THREE.Vector3(cx, this.ground(cx, cz), cz), radius,
      flowers: [], nectarTotal: 0, capacity: 0, dist: Math.hypot(cx, cz), blooming: 0, known: false, visits: 0, color: spec.color
    };
    const perch = layer ? layer.perch : 0;
    let tips = null; if (specId === 'apple' && this.trees) tips = this.trees.plantApple(cx, cz, 1, 1.2);
    for (let i = 0; i < count; i++) {
      const a = rng.next() * TAU, r = Math.sqrt(rng.next()) * radius, scale = rng.range(.78, 1.22), rand = rng.next();
      let x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r, y = this.ground(x, z), headY = y + spec.h * scale, stemH = spec.h * scale; const n = new THREE.Vector3(rng.gauss(0, .16), 1, rng.gauss(0, .16));
      if (tips) { const t = tips[Math.floor(rng.next() * tips.length)]; x = t.p.x + rng.gauss(0, 5); headY = t.p.y + rng.range(2, 14); z = t.p.z + rng.gauss(0, 5); y = headY; stemH = 6; n.copy(t.n).add(new THREE.Vector3(rng.gauss(0, .2), .75, rng.gauss(0, .2))); }
      else if (specId === 'sunflower') { n.set(.15 + rng.gauss(0, .1), .92, .55 + rng.gauss(0, .1)); }
      n.normalize();
      const f = { patch: patch_, x, y, z, headY, stemH, scale, rand, n, q: new THREE.Quaternion().setFromUnitVectors(UP, n).multiply(_q2.setFromAxisAngle(UP, rand * TAU)), perch: perch * scale, nectar: rng.range(.3, 1), pollen: rng.range(.4, 1), phase: rng.next() * TAU, occupied: null, lastVisit: -99 };
      patch_.flowers.push(f); this.flowers.push(f); layer?.flowers.push(f);
    }
    patch_.capacity = count; this.patches.push(patch_); this.dirty = true;
    return patch_;
  }

  /** 蜜蜂落脚点：花盘表面此刻（含风摆）的世界坐标 */
  headPos(f, out) {
    windAt(f.x, f.z, _w); const wx = _w.x * SWAY, wz = _w.y * SWAY, h = f.stemH;
    return out.set(f.x + f.n.x * f.perch + wx * h, f.headY + f.n.y * f.perch - (wx * wx + wz * wz) * h * .45, f.z + f.n.z * f.perch + wz * h);
  }

  /** 草甸野花：成片成片地长，不参与蜜粉收支，只管好看 */
  scatterWild() {
    const r = new RNG(2024), k = this.quality.wild;
    for (const [si, s] of WILD_SPECIES.entries()) {
      const L = this._layer(s, Math.ceil(s.count * k)); let made = 0;
      for (let t = 0; t < s.count * k * 40 && made < s.count * k; t++) {
        const a = r.next() * TAU, d = 75 + Math.pow(r.next(), .75) * 1700, x = Math.cos(a) * d, z = Math.sin(a) * d;
        if (fbm2D(x / 260 + si * 17, z / 260 + si * 9, 3, 70 + si) < s.patchy + (d < 420 ? -.10 : 0) || Math.abs(x - pathX(z)) < 34 && z > 0) continue;
        if (Math.hypot(x - POND.x, z - POND.z) < POND.r * 1.12 || this.patches.some(p => p.spec.id !== 'apple' && Math.hypot(x - p.center.x, z - p.center.z) < p.radius * .8 && r.next() < .85)) continue;
        const scale = r.range(.72, 1.25), y = this.ground(x, z), n = new THREE.Vector3(r.gauss(0, .2), 1, r.gauss(.12, .2)).normalize(), rand = r.next();
        L.flowers.push({ x, y, z, headY: y + s.h * scale, stemH: s.h * scale, scale, rand, n, q: new THREE.Quaternion().setFromUnitVectors(UP, n).multiply(_q2.setFromAxisAngle(UP, rand * TAU)), bloom: 1, spec: s }); made++;
      }
    }
    this.dirty = true;
  }

  /** 季节决定各蜜源是否开花 */
  refresh(dayOfYear) {
    if (dayOfYear === this._day) return; this._day = dayOfYear; this.dirty = true;
    const d = ((dayOfYear - 1) % 365) + 1, B = ([b0, b1]) => smoothstep(b0 - 8, b0 + 6, d) * (1 - smoothstep(b1 - 6, b1 + 8, d));
    for (const p of this.patches) p.blooming = B(p.spec.bloom);          // 花期两端各有约 10 天的渐入渐出
    for (const s of WILD_SPECIES) { const b = B(s.bloom); for (const f of this.layers[s.id]?.flowers || []) f.bloom = b; }
  }

  /** 每帧：镜头移动足够远才重新分配 LOD */
  draw(camera) {
    camera.getWorldDirection(_v);
    if (!this.dirty && this._last.distanceToSquared(camera.position) < 400 && this._ld.dot(_v) > .985) return;
    this.dirty = false; this._last.copy(camera.position); this._ld.copy(_v);
    for (const k in this.layers) this.layers[k].sort(camera);
  }

  /** 泌蜜：受光照、温度、降雨影响 */
  secrete(simHours, env) {
    const tempF = clamp((env.temp - 8) / 16, 0, 1.15), lightF = clamp(env.sunAltitude * 1.6 + .15, 0, 1), rainF = env.rain > .4 ? .25 : 1;
    for (const p of this.patches) {
      if (p.blooming < .05) continue;
      // 泌蜜速率：晴暖的白天最旺，雨天几乎停止。
      // 一朵花被采空后要过一阵才重新蓄满，这正是采集蜂需要不断换花的原因。
      const rate = p.spec.nectar * tempF * lightF * rainF * .68 * simHours; let tot = 0;
      for (const f of p.flowers) { f.nectar = clamp(f.nectar + rate, 0, 1); f.pollen = clamp(f.pollen + rate * .8, 0, 1); tot += f.nectar; }
      p.nectarTotal = tot;
    }
  }

  /** 蜜蜂访问一朵花 */
  visit(flower, wantNectar, wantPollen) {
    const p = flower.patch, take = Math.min(flower.nectar, wantNectar); flower.nectar -= take;
    const tp = Math.min(flower.pollen, wantPollen); flower.pollen -= tp; p.visits++;
    if (tp > 0 || take > 0) this.pollinations++;
    // 花蜜的含糖量决定它值不值得跑一趟 —— 蜂群的收益核算就基于此
    return { nectar: take * .010 * p.spec.nectar, pollen: tp * .004 * p.spec.pollen, sugar: p.spec.sugar };
  }

  /** 在地块内找一朵还没被占用、且有蜜的花 */
  pickFlower(p, near, beeId) {
    let best = null, bestScore = -Infinity; const n = p.flowers.length, start = Math.floor(rng.next() * n);
    for (let k = 0; k < 26; k++) {
      const f = p.flowers[(start + k * 7) % n]; if (f.occupied != null && f.occupied !== beeId) continue;
      const d = near ? Math.hypot(f.x - near.x, f.z - near.z) : 0, score = f.nectar * 2 + f.pollen - d * .004;
      if (score > bestScore) { bestScore = score; best = f; }
    }
    return best;
  }

  /** 地块收益：含糖量 × 蜜量 ÷ 距离成本（蜜蜂据此决定跳不跳舞、跳多久） */
  profitability(p) {
    if (p.blooming < .05) return 0;
    const mean = p.nectarTotal / Math.max(1, p.flowers.length), distCost = 1 / (1 + p.dist / 1100);
    return clamp(mean * p.spec.sugar * 2.6 * distCost * (.55 + p.blooming * .45), 0, 1);
  }
  totalBlooming() { return this.patches.reduce((s, p) => s + p.blooming, 0); }
}

/** 默认蜜源布局：不同方向、不同距离、不同花期 */
export function seedDefaultPatches(flora) {
  const R = WORLD.foragingRange;
  const layout = [
    ['rape', .35, .42, 200, 420], ['apple', 2.10, .30, 150, 110], ['dandelion', 3.55, .62, 190, 260], ['clover', 4.75, .50, 210, 320],
    ['lavender', 1.25, .85, 160, 340], ['sunflower', 5.65, .72, 190, 90], ['aster', 2.85, .95, 165, 260]
  ];
  for (const [id, ang, distF, radius, count] of layout) { const d = R[0] + (R[1] - R[0]) * distF; flora.addPatch(id, Math.cos(ang) * d, Math.sin(ang) * d, radius, count); }
}
