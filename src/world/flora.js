/* ============================================================
 * 蜜源植物
 * 每一朵花都是独立个体，各自积累花蜜（泌蜜受温度、时段、天气影响），
 * 被访问后需要时间恢复 —— 这决定了蜂群会不断在多个蜜源之间重新分配采集力量。
 * ============================================================ */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { FLOWER_SPECIES, WORLD } from '../core/config.js';
import { rng, clamp, TAU, smoothstep } from '../core/util.js';
import { makePetalTexture } from '../core/textures.js';

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _v = new THREE.Vector3();
const _s = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);

/* ---------------- 花头造型 ---------------- */
function buildHead(spec) {
  const parts = [];
  const R = spec.headR;
  const c = new THREE.Color(spec.color);
  const cc = new THREE.Color(spec.center);
  const paint = (g, col) => {
    const n = g.attributes.position.count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { arr[i * 3] = col.r; arr[i * 3 + 1] = col.g; arr[i * 3 + 2] = col.b; }
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    if (!g.attributes.normal) g.computeVertexNormals();
    return g;
  };

  if (spec.petal === 'ray') {
    // 舌状花：一圈细长花瓣 + 中央管状花盘（蒲公英、向日葵、紫菀）
    const n = spec.id === 'sunflower' ? 26 : 20;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU;
      const p = new THREE.PlaneGeometry(R * 0.9, R * 0.30, 1, 2);
      p.translate(R * 0.52, 0, 0);
      p.rotateY(-0.0);
      p.rotateZ(0.12 + rng.range(-0.05, 0.05));
      p.rotateX(-Math.PI / 2);
      p.rotateY(a);
      p.translate(0, R * 0.10, 0);
      parts.push(paint(p, c));
    }
    const disc = new THREE.SphereGeometry(R * 0.42, 12, 6, 0, TAU, 0, Math.PI / 2);
    disc.scale(1, 0.45, 1);
    parts.push(paint(disc, cc));
  } else if (spec.petal === 'ball') {
    // 头状花序：几十朵小花攒成球（白三叶）
    for (let i = 0; i < 26; i++) {
      const a = rng.next() * TAU, b = Math.acos(rng.range(-0.3, 1));
      const f = new THREE.SphereGeometry(R * 0.26, 5, 4);
      f.scale(0.7, 1.35, 0.7);
      f.translate(0, R * 0.55, 0);
      f.applyMatrix4(new THREE.Matrix4().makeRotationX(b * 0.9));
      f.applyMatrix4(new THREE.Matrix4().makeRotationY(a));
      parts.push(paint(f, i % 4 === 0 ? cc : c));
    }
  } else if (spec.petal === 'cross') {
    // 十字花科的总状花序：一串小花簇生在花轴顶端，
    // 下面的先开、顶端的还是花蕾（油菜）
    const florets = 9;
    for (let f = 0; f < florets; f++) {
      const t = f / florets;
      const a = f * 2.39996;
      const rr = R * (0.34 + t * 0.30);
      const fx = Math.cos(a) * R * 0.55 * (0.4 + t * 0.6);
      const fz = Math.sin(a) * R * 0.55 * (0.4 + t * 0.6);
      const fy = t * R * 1.5;
      if (t > 0.72) {          // 顶端未开的花蕾
        const bud = new THREE.SphereGeometry(R * 0.15, 5, 4);
        bud.scale(0.8, 1.4, 0.8);
        bud.translate(fx, fy, fz);
        parts.push(paint(bud, new THREE.Color(0xc9d46a)));
        continue;
      }
      for (let i = 0; i < 4; i++) {
        const p = new THREE.CircleGeometry(rr * 0.26, 6);
        p.scale(1, 1.15, 1);
        p.translate(rr * 0.26, 0, 0);
        p.rotateZ(0.42);
        p.rotateX(-Math.PI / 2);
        p.rotateY((i / 4) * TAU + a);
        p.translate(fx, fy, fz);
        parts.push(paint(p, c));
      }
      const cn = new THREE.SphereGeometry(rr * 0.11, 5, 4);
      cn.translate(fx, fy, fz);
      parts.push(paint(cn, cc));
    }
  } else if (spec.petal === 'spike') {
    // 穗状花序：小花沿花轴层层排列（薰衣草）
    for (let i = 0; i < 16; i++) {
      const t = i / 16;
      const f = new THREE.SphereGeometry(R * (0.5 - t * 0.22), 5, 4);
      f.scale(1, 1.5, 1);
      const a = i * 2.4;
      f.translate(Math.cos(a) * R * 0.35, t * R * 3.4, Math.sin(a) * R * 0.35);
      parts.push(paint(f, c));
    }
  } else {
    // 蔷薇型：五片圆瓣（苹果花）
    for (let i = 0; i < 5; i++) {
      const sh = new THREE.CircleGeometry(R * 0.46, 8);
      sh.scale(1, 1.25, 1);
      sh.rotateX(-Math.PI / 2 + 0.35);
      sh.translate(R * 0.44, R * 0.06, 0);
      sh.rotateY((i / 5) * TAU);
      parts.push(paint(sh, c));
    }
    const cn = new THREE.SphereGeometry(R * 0.22, 7, 5);
    cn.scale(1, 0.7, 1);
    cn.translate(0, R * 0.1, 0);
    parts.push(paint(cn, cc));
    // 雄蕊
    for (let i = 0; i < 8; i++) {
      const st = new THREE.CylinderGeometry(R * 0.02, R * 0.02, R * 0.30, 3);
      st.translate(0, R * 0.2, 0);
      st.rotateX(0.45);
      st.rotateY((i / 8) * TAU);
      parts.push(paint(st, new THREE.Color(0xf0e28a)));
    }
  }
  const g = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  return g;
}

function buildStem(spec) {
  const parts = [];
  const green = new THREE.Color(0x4d7a33);
  const paint = (g, col) => {
    const n = g.attributes.position.count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { arr[i * 3] = col.r; arr[i * 3 + 1] = col.g; arr[i * 3 + 2] = col.b; }
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    return g;
  };
  const st = new THREE.CylinderGeometry(spec.h * 0.012, spec.h * 0.024, spec.h, 5);
  st.translate(0, spec.h / 2, 0);
  parts.push(paint(st, green));

  // 披针形的叶：基部窄、中段宽、叶尖收尖，并向斜上方伸展
  const leaf = (len, wid) => {
    const g = new THREE.BufferGeometry();
    const p = [], n = [], u = [], id = [];
    const prof = [[0, 0.18], [0.22, 0.85], [0.55, 1.0], [0.82, 0.6], [1, 0.0]];
    for (let k = 0; k < prof.length; k++) {
      const [t, w] = prof[k];
      const y = Math.sin(t * 1.1) * len;
      const droop = -t * t * len * 0.22;
      p.push(-w * wid * 0.5, droop, y, w * wid * 0.5, droop, y);
      n.push(0, 1, 0, 0, 1, 0);
      u.push(0, t, 1, t);
    }
    for (let k = 0; k < prof.length - 1; k++) {
      const o = k * 2;
      id.push(o, o + 1, o + 2, o + 2, o + 1, o + 3);
      id.push(o + 2, o + 1, o, o + 3, o + 1, o + 2);
    }
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2));
    g.setIndex(id);
    return g;
  };
  for (let i = 0; i < 3; i++) {
    const lf = leaf(spec.h * 0.42, spec.h * 0.17);
    lf.rotateX(-0.85);
    lf.rotateY((i / 3) * TAU + rng.next());
    lf.translate(0, spec.h * rng.range(0.06, 0.26), 0);
    parts.push(paint(lf, new THREE.Color(0x54873a)));
  }
  const g = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  return g;
}

/* ---------------- 蜜源地块 ---------------- */
export class Flora {
  constructor(scene) {
    this.scene = scene;
    this.patches = [];
    this.flowers = [];       // 扁平化的全部花朵
    this.speciesMeshes = {};
    this.petalTex = makePetalTexture();
    this.group = new THREE.Group();
    scene.add(this.group);
    this.headMat = new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.72, metalness: 0, side: THREE.DoubleSide
    });
    // 叶片按正反两种绕序各画了一次，因此只渲染正面 ——
    // 否则背面会被着色器翻转法线，整片叶子变成死黑
    this.stemMat = new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.9, side: THREE.FrontSide
    });
    this.pollinations = 0;
  }

  _ensureSpecies(specId) {
    if (this.speciesMeshes[specId]) return this.speciesMeshes[specId];
    const spec = FLOWER_SPECIES.find(s => s.id === specId);
    const CAP = 460;
    const head = new THREE.InstancedMesh(buildHead(spec), this.headMat, CAP);
    const stem = new THREE.InstancedMesh(buildStem(spec), this.stemMat, CAP);
    head.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    head.castShadow = true; stem.castShadow = true;
    head.count = 0; stem.count = 0;
    head.frustumCulled = false; stem.frustumCulled = false;
    this.group.add(head, stem);
    const rec = { head, stem, spec, count: 0, cap: CAP };
    this.speciesMeshes[specId] = rec;
    return rec;
  }

  addPatch(specId, cx, cz, radius, count, label) {
    const spec = FLOWER_SPECIES.find(s => s.id === specId);
    const patch = {
      id: this.patches.length, spec, cn: spec.cn, label: label || spec.cn,
      center: new THREE.Vector3(cx, 0, cz), radius,
      flowers: [], nectarTotal: 0, capacity: 0,
      dist: Math.hypot(cx, cz), blooming: 0, known: false, visits: 0, color: spec.color
    };
    for (let i = 0; i < count; i++) {
      const a = rng.next() * TAU, r = Math.sqrt(rng.next()) * radius;
      const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r;
      const scale = rng.range(0.82, 1.25);
      const f = {
        patch, x, y: 0, z, scale,
        headY: spec.h * scale * (spec.petal === 'spike' ? 0.72 : 1.0),
        nectar: rng.range(0.3, 1), pollen: rng.range(0.4, 1),
        phase: rng.next() * TAU, occupied: null, lastVisit: -99
      };
      patch.flowers.push(f);
      this.flowers.push(f);
    }
    patch.capacity = count;
    this.patches.push(patch);
    this._rebuildSpecies(specId);
    return patch;
  }

  _rebuildSpecies(specId) {
    const rec = this._ensureSpecies(specId);
    let n = 0;
    for (const p of this.patches) {
      if (p.spec.id !== specId) continue;
      for (const f of p.flowers) {
        if (n >= rec.cap) break;
        f.instance = n;
        f.rec = rec;
        n++;
      }
    }
    rec.count = n;
    rec.head.count = n;
    rec.stem.count = n;
    this.dirty = true;
  }

  /** 季节决定各蜜源是否开花；同时刷新实例矩阵（含随风摆动） */
  refresh(dayOfYear, windPhase, wind = 1) {
    for (const p of this.patches) {
      const [b0, b1] = p.spec.bloom;
      const d = ((dayOfYear - 1) % 365) + 1;
      // 花期两端各有约 10 天的渐入渐出
      p.blooming = smoothstep(b0 - 8, b0 + 6, d) * (1 - smoothstep(b1 - 6, b1 + 8, d));
    }
    for (const key in this.speciesMeshes) {
      const rec = this.speciesMeshes[key];
      rec.dirtyDraw = true;
    }
    for (const p of this.patches) {
      const rec = this.speciesMeshes[p.spec.id];
      if (!rec) continue;
      for (const f of p.flowers) {
        if (f.instance == null) continue;
        const sway = Math.sin(windPhase + f.phase) * 0.06 * wind;
        const s = f.scale * (0.35 + 0.65 * p.blooming);
        _q.setFromAxisAngle(new THREE.Vector3(Math.cos(f.phase), 0, Math.sin(f.phase)), sway);
        _v.set(f.x, 0, f.z);
        _s.set(f.scale, f.scale, f.scale);
        _m.compose(_v, _q, _s);
        rec.stem.setMatrixAt(f.instance, _m);
        _v.set(f.x + sway * f.headY * 0.9, f.headY, f.z);
        _s.set(s, s, s);
        _m.compose(_v, _q, _s);
        rec.head.setMatrixAt(f.instance, _m);
      }
    }
    for (const key in this.speciesMeshes) {
      const rec = this.speciesMeshes[key];
      rec.head.instanceMatrix.needsUpdate = true;
      rec.stem.instanceMatrix.needsUpdate = true;
    }
  }

  /** 泌蜜：受光照、温度、降雨影响 */
  secrete(simHours, env) {
    const tempF = clamp((env.temp - 8) / 16, 0, 1.15);
    const lightF = clamp(env.sunAltitude * 1.6 + 0.15, 0, 1);
    const rainF = env.rain > 0.4 ? 0.25 : 1;
    for (const p of this.patches) {
      if (p.blooming < 0.05) continue;
      // 泌蜜速率：晴暖的白天最旺，雨天几乎停止。
      // 一朵花被采空后要过一阵才重新蓄满，这正是采集蜂需要不断换花的原因。
      const rate = p.spec.nectar * tempF * lightF * rainF * 0.68 * simHours;
      let tot = 0;
      for (const f of p.flowers) {
        f.nectar = clamp(f.nectar + rate, 0, 1);
        f.pollen = clamp(f.pollen + rate * 0.8, 0, 1);
        tot += f.nectar;
      }
      p.nectarTotal = tot;
    }
  }

  /** 蜜蜂访问一朵花 */
  visit(flower, wantNectar, wantPollen) {
    const p = flower.patch;
    const take = Math.min(flower.nectar, wantNectar);
    flower.nectar -= take;
    const tp = Math.min(flower.pollen, wantPollen);
    flower.pollen -= tp;
    p.visits++;
    if (tp > 0 || take > 0) this.pollinations++;
    return {
      // 花蜜的含糖量决定它值不值得跑一趟 —— 蜂群的收益核算就基于此
      nectar: take * 0.010 * p.spec.nectar,
      pollen: tp * 0.004 * p.spec.pollen,
      sugar: p.spec.sugar
    };
  }

  /** 在地块内找一朵还没被占用、且有蜜的花 */
  pickFlower(patch, near, beeId) {
    let best = null, bestScore = -Infinity;
    const n = patch.flowers.length;
    const start = Math.floor(rng.next() * n);
    for (let k = 0; k < 26; k++) {
      const f = patch.flowers[(start + k * 7) % n];
      if (f.occupied != null && f.occupied !== beeId) continue;
      const d = near ? Math.hypot(f.x - near.x, f.z - near.z) : 0;
      const score = f.nectar * 2 + f.pollen - d * 0.004;
      if (score > bestScore) { bestScore = score; best = f; }
    }
    return best;
  }

  /** 地块收益：含糖量 × 蜜量 ÷ 距离成本（蜜蜂据此决定跳不跳舞、跳多久） */
  profitability(patch) {
    if (patch.blooming < 0.05) return 0;
    const mean = patch.nectarTotal / Math.max(1, patch.flowers.length);
    const distCost = 1 / (1 + patch.dist / 1100);
    return clamp(mean * patch.spec.sugar * 2.6 * distCost * (0.55 + patch.blooming * 0.45), 0, 1);
  }

  totalBlooming() {
    return this.patches.reduce((s, p) => s + p.blooming, 0);
  }
}

/** 默认蜜源布局：不同方向、不同距离、不同花期 */
export function seedDefaultPatches(flora) {
  const R = WORLD.foragingRange;
  const layout = [
    ['rape', 0.35, 0.42, 200, 150],
    ['apple', 2.10, 0.30, 150, 90],
    ['dandelion', 3.55, 0.62, 190, 130],
    ['clover', 4.75, 0.50, 210, 160],
    ['lavender', 1.25, 0.85, 160, 110],
    ['sunflower', 5.65, 0.72, 175, 70],
    ['aster', 2.85, 0.95, 165, 100]
  ];
  for (const [id, ang, distF, radius, count] of layout) {
    const d = R[0] + (R[1] - R[0]) * distF;
    flora.addPatch(id, Math.cos(ang) * d, Math.sin(ang) * d, radius, count);
  }
}
