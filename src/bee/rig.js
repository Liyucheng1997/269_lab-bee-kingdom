/* ============================================================
 * 蜜蜂骨骼与动作库
 *
 * 昆虫是外骨骼动物：每一节都是刚体，关节只在节间转动。
 * 因此每个顶点只绑一根骨头。所有动作在启动时用 IK 解算好，
 * 烘进一张浮点贴图（行 = 动作帧，列 = 骨骼），GPU 上按实例取用 ——
 * 几百只蜜蜂各走各的步子，CPU 不参与任何蒙皮。
 * ============================================================ */
import * as THREE from 'three';
import { TAU, clamp, lerp, smoothstep } from '../core/util.js';

export const B = { ROOT: 0, HEAD: 1, ABD: 2, LEG: 8, ANT: 32, MAND: 36, PROB: 38, WING: 40 };
export const BONES = 44;

/* ---------- 三型的身体尺度（单位 = 4 mm，未乘 scale） ---------- */
export const SPEC = {
  worker: {
    scale: 1.0, thorax: { c: [0, 0.02, 0.30], r: [0.43, 0.405, 0.50] }, neck: [0, -0.03, 0.74], head: 1.0,
    waist: [0, -0.06, -0.17], abd: { len: 1.66, r: 0.45, cuts: [0, .12, .33, .53, .71, .87, 1] },
    wing: { fore: 2.38, hind: 1.62 }, leg: 1.0, stand: 0.62
  },
  queen: {
    scale: 1.10, thorax: { c: [0, 0.02, 0.30], r: [0.43, 0.40, 0.51] }, neck: [0, -0.03, 0.75], head: 0.95,
    waist: [0, -0.06, -0.18], abd: { len: 2.75, r: 0.43, cuts: [0, .10, .29, .49, .68, .85, 1] },
    wing: { fore: 2.20, hind: 1.48 }, leg: 1.08, stand: 0.62 / 1.10
  },
  drone: {
    scale: 1.08, thorax: { c: [0, 0.03, 0.30], r: [0.51, 0.48, 0.56] }, neck: [0, 0.0, 0.78], head: 1.0,
    waist: [0, -0.05, -0.20], abd: { len: 1.72, r: 0.555, cuts: [0, .13, .34, .54, .72, .88, 1] },
    wing: { fore: 2.72, hind: 1.85 }, leg: 1.08, stand: 0.62 / 1.08
  },
  // 胡蜂：细腰、宽头、腹部光滑，体型是蜜蜂的两倍多
  hornet: {
    scale: 2.15, thorax: { c: [0, 0.02, 0.30], r: [0.41, 0.41, 0.56] }, neck: [0, 0.0, 0.80], head: 1.10,
    waist: [0, -0.08, -0.27], abd: { len: 2.05, r: 0.50, cuts: [0, .16, .36, .55, .73, .88, 1] },
    wing: { fore: 2.65, hind: 1.7 }, leg: 1.14, stand: 0.62
  }
};

export const LEG_LEN = [[.40, .37, .17, .22], [.42, .42, .20, .24], [.47, .50, .27, .24]];
const HIP = [[.20, -.27, .60], [.24, -.30, .32], [.23, -.27, .05]];
const FOOT = [[.72, 1.10], [1.06, .30], [.92, -.72]];
const STRIDE = 0.86;
/** 一个完整步态周期身体前进的距离（支撑相占半周期） */
export const CYCLE_ADVANCE = STRIDE * 2;

/* ---------- 动作表 ---------- */
export const CLIPS = {
  idle:  { n: 72, dur: 3.6 }, groom: { n: 72, dur: 2.6 }, walk: { n: 32, dur: 1 },
  fly:   { n: 48, dur: 1.6 }, feed:  { n: 64, dur: 2.0 }, work: { n: 48, dur: 1.5 },
  guard: { n: 48, dur: 2.6 }, dance: { n: 32, dur: 1 },  lay:  { n: 24, dur: 2.4 },
  troph: { n: 48, dur: 1.8 }, fan:   { n: 32, dur: 1.2 }, sting: { n: 24, dur: .7 }, dead: { n: 1, dur: 1 }
};
{ let row = 0; for (const k in CLIPS) { CLIPS[k].row = row; row += CLIPS[k].n; } }

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const Y = V(0, 1, 0);
const _a = V(), _b = V(), _c = V(), _d = V();

/** 由 +Z 方向与参考上向量建矩阵 */
function basis(p, dir, up, m = new THREE.Matrix4()) {
  const z = _a.copy(dir).normalize();
  const x = _b.crossVectors(up, z);
  if (x.lengthSq() < 1e-6) x.set(1, 0, 0);
  x.normalize();
  const y = _c.crossVectors(z, x);
  m.makeBasis(x, y, z); m.setPosition(p);
  return m;
}
const R = (x, y = 0, z = 0) => new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(x, y, z, 'YXZ'));
const T = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);

function solvePose(spec, o) {
  const M = new Array(BONES);
  const k = spec.leg;
  const root = T(0, o.y || 0, o.z || 0).multiply(R(o.pitch || 0, o.yaw || 0, o.roll || 0));
  M[B.ROOT] = root;

  /* 头 */
  const h = o.head || [0, 0, 0];
  const head = root.clone().multiply(T(...spec.neck)).multiply(R(h[0], h[1], h[2]));
  M[B.HEAD] = head;

  /* 腹：六节套叠，逐节弯曲，呼吸时像风琴一样伸缩 */
  const ab = o.abd || {};
  let m = root.clone().multiply(T(...spec.waist)).multiply(R(-0.06 + (ab.base || 0), ab.yaw || 0, 0));
  const cuts = spec.abd.cuts;
  for (let i = 0; i < 6; i++) {
    M[B.ABD + i] = m;
    const L = (cuts[i + 1] - cuts[i]) * spec.abd.len * (1 + (ab.stretch || 0) * (i > 0 ? 1 : 0));
    m = m.clone().multiply(T(0, 0, -L)).multiply(R(-0.035 + (ab.bend || 0), (ab.side || 0), 0));
  }

  /* 足 */
  for (let i = 0; i < 6; i++) {
    const side = i % 2 ? 1 : -1, li = i >> 1;
    const L = LEG_LEN[li].map(v => v * k);
    const hip = V(HIP[li][0] * side, HIP[li][1], HIP[li][2]).applyMatrix4(root);
    const leg = o.legs[i];
    const bi = B.LEG + i * 4;
    if (leg.dirs) {
      const p = hip.clone();
      for (let s = 0; s < 4; s++) {
        const d = V(leg.dirs[s][0] * side, leg.dirs[s][1], leg.dirs[s][2]).normalize();
        if (leg.body !== false) d.transformDirection(root);
        M[bi + s] = basis(p, d, _d.set(side * .5, 1, 0).clone());
        p.addScaledVector(d, L[s]);
      }
    } else {
      const F = leg.foot;
      const n = leg.n || Y;                       // 落脚面的法线
      const out = V(F.x - hip.x, F.y - hip.y, F.z - hip.z);
      out.addScaledVector(n, -out.dot(n)).normalize();
      const t0 = F.clone().addScaledVector(out, -L[3]).addScaledVector(n, .035 + (leg.lift || 0) * .5);
      const A = t0.clone().addScaledVector(out, -.74 * L[2]).addScaledVector(n, .67 * L[2]);
      const d = A.clone().sub(hip); let dist = d.length();
      const max = (L[0] + L[1]) * .985;
      if (dist > max) { A.copy(hip).addScaledVector(d, max / dist); dist = max; }
      const dn = d.clone().normalize();
      const ca = clamp((L[0] * L[0] + dist * dist - L[1] * L[1]) / (2 * L[0] * dist), -1, 1);
      const pole = V(side * .42, 0, li === 0 ? .30 : li === 2 ? -.34 : 0).add(n);
      pole.addScaledVector(dn, -pole.dot(dn)).normalize();
      const knee = hip.clone().addScaledVector(dn, ca * L[0]).addScaledVector(pole, Math.sqrt(1 - ca * ca) * L[0]);
      M[bi] = basis(hip, V().subVectors(knee, hip), pole);
      M[bi + 1] = basis(knee, V().subVectors(A, knee), pole);
      M[bi + 2] = basis(A, V().subVectors(t0, A), n);
      M[bi + 3] = basis(t0, V().subVectors(F, t0).addScaledVector(n, -.02), n);
    }
  }

  /* 触角 */
  const an = o.ant || [[0, 0, 0], [0, 0, 0]];
  for (let s = 0; s < 2; s++) {
    const side = s ? 1 : -1, q = an[s];
    const sc = head.clone().multiply(basis(V(side * .085, .06, .44), V(side * (.52 + q[1]), .62 + q[0], .62), V(0, 0, -1)));
    M[B.ANT + s * 2] = sc;
    const end = V(0, 0, .27).applyMatrix4(sc);
    const d = V(side * (.38 + q[1] * 1.4), -.30 + q[0] * .8 + q[2], .92).transformDirection(head);
    M[B.ANT + s * 2 + 1] = basis(end, d, Y);
  }
  /* 上颚与喙 */
  for (let s = 0; s < 2; s++) {
    const side = s ? 1 : -1;
    M[B.MAND + s] = head.clone().multiply(T(side * .125, -.345, .25)).multiply(R(0, 0, side * (o.mand || 0) * .7)).multiply(basis(V(0, 0, 0), V(-side * .52, -.80, .22), V(0, 0, 1)));
  }
  const e = o.prob || 0;
  const pd = V(0, lerp(-.30, -.86, e), lerp(-.95, .42, e));
  const pb = head.clone().multiply(basis(V(0, -.36, .22), pd, V(0, 0, 1)));
  M[B.PROB] = pb.clone().multiply(new THREE.Matrix4().makeScale(1, 1, lerp(.62, 1, e)));
  M[B.PROB + 1] = pb.clone().multiply(T(0, 0, .40 * lerp(.62, 1, e))).multiply(new THREE.Matrix4().makeScale(1, 1, Math.max(.02, e * (.75 + .25 * (o.lick || 0)))));

  /* 翅基：fold=1 时平叠在腹背，fold=0 时展开 */
  const f = o.fold ?? 1;
  const wy = spec.thorax.r[1];
  for (let w = 0; w < 4; w++) {
    const side = w % 2 ? 1 : -1, hind = w > 1;
    const base = T(side * spec.thorax.r[0] * .50, wy * (hind ? .74 : .82), hind ? .20 : .40);
    const yaw = side * lerp(hind ? .30 : .06, hind ? 1.50 : 1.44, f);
    const roll = side * lerp(.06, hind ? -.05 : -.02, f);
    const pit = lerp(-.12, hind ? .02 : .07, f);
    M[B.WING + w] = root.clone().multiply(base).multiply(R(0, yaw, 0)).multiply(R(pit * .0, 0, roll)).multiply(R(side * 0 + (f > .5 ? 0 : pit), 0, 0));
    if (f > .5) M[B.WING + w].premultiply(T(0, hind ? -.012 : .012, 0));
  }
  return M;
}

/* ---------- 各动作的参数曲线 ---------- */
function feet(spec, fn) {
  const legs = [];
  for (let i = 0; i < 6; i++) {
    const side = i % 2 ? 1 : -1, li = i >> 1, k = spec.leg;
    const f = V(FOOT[li][0] * side * k, -spec.stand, FOOT[li][1] * k);
    const l = { foot: f };
    fn && fn(l, i, side, li);
    legs.push(l);
  }
  return legs;
}
const TUCK = [
  [[.42, -.66, .34], [.16, -.30, -.90], [.05, -.30, -.95], [.05, -.42, -.90]],
  [[.60, -.62, -.10], [.20, -.38, -.90], [.10, -.30, -.95], [.08, -.40, -.92]],
  [[.46, -.62, -.50], [.24, -.52, -.80], [.14, -.62, -.76], [.10, -.70, -.70]]
];
const antWave = (t, a = 1, sp = 1) => [
  [Math.sin(t * TAU * sp) * .16 * a, Math.sin(t * TAU * sp * 2 + 1) * .14 * a, Math.sin(t * TAU * sp * 2 + 2) * .14 * a],
  [Math.sin(t * TAU * sp + 1.9) * .16 * a, Math.sin(t * TAU * sp * 2 + 3.4) * .14 * a, Math.sin(t * TAU * sp * 2 + .6) * .14 * a]
];

function poseAt(name, t, spec) {
  const s1 = Math.sin(t * TAU), s2 = Math.sin(t * TAU * 2), c1 = Math.cos(t * TAU);
  const breathe = { stretch: .022 * s2, bend: 0 };
  switch (name) {
    case 'idle': return { y: .008 * s2, head: [.04 + .05 * s1, .12 * Math.sin(t * TAU + 1), 0], ant: antWave(t, 1.1, 1), abd: breathe, legs: feet(spec) };
    case 'groom': {      // 前足并拢刷洗触角与复眼
      const rub = Math.sin(t * TAU * 4), sweep = .5 + .5 * Math.sin(t * TAU);
      return {
        y: .03, pitch: -.10, head: [.28 + .16 * sweep, .16 * s1, .22 * s1], abd: breathe, mand: .2,
        ant: [[-.5 * sweep, -.1, -.55 * sweep], [-.5 * (1 - sweep), -.1, -.55 * (1 - sweep)]],
        legs: feet(spec, (l, i, side, li) => {
          if (li === 0) {
            const q = side > 0 ? sweep : 1 - sweep;
            l.dirs = [[.30, -.10, .95], [-.10 - .15 * q, .10 + .55 * q, .80], [-.35, .35 * q + .12 * rub, .45], [-.30, -.35 + .2 * rub, .25]];
          }
        })
      };
    }
    case 'walk': case 'dance': {
      const dance = name === 'dance';
      const wag = dance ? Math.sin(t * TAU) : 0;
      return {
        y: .012 * Math.cos(t * TAU * 2), roll: .03 * s1 + (dance ? .10 * wag : 0), yaw: dance ? .26 * wag : .035 * s1,
        head: [.05, -.03 * s1 - (dance ? .1 * wag : 0), 0], ant: antWave(t, .8, 1),
        abd: { stretch: .012 * s2, yaw: dance ? .20 * wag : -.05 * s1, side: dance ? .07 * wag : -.012 * s1 },
        legs: feet(spec, (l, i, side, li) => {
          const group = (li + (side > 0 ? 0 : 1)) % 2;       // 三足步态：前-后同侧 + 中对侧
          const p = (t * (dance ? 1 : 1) + group * .5) % 1;
          const S = STRIDE * spec.leg * (dance ? .35 : 1);
          if (p < .5) l.foot.z += S * (.5 - p * 2);          // 支撑相：脚钉在地上，身体前移
          else {
            const q = (p - .5) * 2, e = q * q * (3 - 2 * q);
            l.foot.z += S * (-.5 + e); l.lift = Math.sin(q * Math.PI) * .22;
            l.foot.y += Math.sin(q * Math.PI) * .20; l.foot.x += side * Math.sin(q * Math.PI) * .05;
          }
        })
      };
    }
    case 'fly': return {
      fold: 0, y: .02 * s1, pitch: -.26 + .03 * s1, roll: .03 * c1, head: [.20 + .03 * s2, .05 * s1, 0],
      ant: antWave(t, .45, 1).map(a => [a[0] + .10, a[1] + .05, a[2] + .12]),
      abd: { base: -.10 + .03 * s1, bend: -.028 + .008 * s2, stretch: .02 * s2, side: .01 * s1 },
      legs: feet(spec, (l, i, side, li) => {
        const w = .06 * Math.sin(t * TAU + i * 1.7);
        l.dirs = TUCK[li].map((d, j) => [d[0], d[1] + w * (j + 1) * .4, d[2] + w * .3]);
      })
    };
    case 'feed': {       // 埋头伸喙舔吸，腹部一缩一缩地泵蜜
      const dip = .5 + .5 * Math.sin(t * TAU);
      return {
        y: -.05, pitch: .16 + .05 * dip, head: [.32 + .16 * dip, .10 * Math.sin(t * TAU + 1), 0], prob: .85 + .15 * dip, lick: Math.sin(t * TAU * 6), mand: .5,
        ant: antWave(t, .8, 2).map(a => [a[0] - .30, a[1], a[2] - .35]), abd: { base: .05, bend: -.02, stretch: .055 * Math.sin(t * TAU * 3) },
        legs: feet(spec, (l, i, side, li) => { l.foot.y += -.02 + (li === 0 ? .04 * Math.sin(t * TAU * 2 + i * 2) : 0); l.foot.x *= .92; })
      };
    }
    case 'work': return {     // 头探进巢房，六足撑住房口
      z: -.10 + .05 * s1, head: [.12 * s1, .16 * Math.sin(t * TAU * 2), .1 * c1], mand: .5 + .5 * Math.sin(t * TAU * 5), prob: .25,
      ant: antWave(t, 1, 2), abd: { stretch: .05 * Math.sin(t * TAU * 2), base: .04 * s1, bend: .01 },
      legs: feet(spec, (l, i, side, li) => {
        const x = [.52, .80, .66][li] * side, y = [.36, -.06, -.52][li];
        l.foot.set(x, y, [.66, .52, .46][li] + .03 * Math.sin(t * TAU + i)); l.n = V(0, 0, -1);
      })
    };
    case 'guard': return {    // 抬起前足、挺胸张颚、触角前探
      y: .06, pitch: -.30 + .03 * s1, head: [.16, .22 * s1, 0], mand: .6 + .3 * s2, ant: antWave(t, 1.2, 2).map(a => [a[0] + .12, a[1] + .06, a[2] + .15]),
      abd: { base: .20, bend: -.02, stretch: .02 * s2 },
      legs: feet(spec, (l, i, side, li) => { if (li === 0) l.dirs = [[.52, .20, .82], [.32, -.42 + .1 * s1 * side, .80], [.10, -.60, .55], [.05, -.75, .35]]; })
    };
    case 'fan': return {      // 头低尾高、六足抓紧、双翅猛扇
      fold: 0, y: -.02, pitch: .24 + .01 * s2, head: [.05, 0, 0], ant: antWave(t, .5, 1), abd: { base: .06, bend: -.045, stretch: .02 * s1 }, legs: feet(spec)
    };
    case 'lay': {
      const e = smoothstep(.1, .5, t) * (1 - smoothstep(.85, 1, t));
      return { pitch: -.05, head: [.05, 0, 0], ant: antWave(t, .7, 1), abd: { base: .02 - .14 * e, bend: -.05 - .11 * e, stretch: .05 * e }, legs: feet(spec) };
    }
    case 'troph': return {    // 口对口交哺：伸喙、触角不停敲打对方
      y: .02 + .01 * s2, pitch: -.06, head: [.02 + .05 * s1, 0, 0], prob: .80, lick: Math.sin(t * TAU * 5), mand: .7,
      ant: antWave(t, 1.3, 4).map(a => [a[0] - .1, a[1] - .18, a[2] - .05]), abd: { stretch: .045 * Math.sin(t * TAU * 2) }, legs: feet(spec)
    };
    case 'sting': return {
      fold: 0, pitch: -.45, head: [.2, 0, 0], mand: .9, ant: antWave(t, 1, 2), abd: { base: -.55 - .15 * s1, bend: -.16 - .04 * s1, stretch: .04 },
      legs: feet(spec, (l, i, side, li) => { l.dirs = [[.6, -.7, [.6, .1, -.5][li]], [.3, -.9, [.5, .1, -.2][li]], [.2, -.8, [.5, .2, .1][li]], [.1, -.6, .4]]; })
    };
    default: return {         // 死亡：六足向腹面蜷缩
      fold: .72, head: [.35, .1, .1], ant: [[-.4, .1, -.5], [-.5, 0, -.4]], prob: .55, abd: { base: -.12, bend: -.09 },
      legs: feet(spec, (l, i, side, li) => { l.dirs = [[.5, -.8, [.3, 0, -.3][li]], [-.62, -.62, [.2, .05, -.2][li]], [-.8, .1, .1], [-.6, .5, .1]]; })
    };
  }
}

/** 烘焙：返回 RGBA32F 贴图，每根骨 3 个像素（3×4 矩阵按行存） */
export function bakeBones(caste) {
  const spec = SPEC[caste];
  let rows = 0; for (const k in CLIPS) rows += CLIPS[k].n;
  const W = BONES * 3, data = new Float32Array(W * rows * 4);
  for (const name in CLIPS) {
    const c = CLIPS[name];
    for (let f = 0; f < c.n; f++) {
      const M = solvePose(spec, poseAt(name, f / c.n, spec));
      for (let b = 0; b < BONES; b++) {
        const e = M[b].elements, o = ((c.row + f) * W + b * 3) * 4;
        for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) data[o + r * 4 + k] = e[k * 4 + r];
      }
    }
  }
  const t = new THREE.DataTexture(data, W, rows, THREE.RGBAFormat, THREE.FloatType);
  t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true;
  return t;
}
