/* ============================================================
 * 蜜蜂几何：按解剖结构逐节雕出，顶点存在各自骨骼的局部坐标里
 *   头（心形颜面 / 复眼 / 三单眼 / 唇基 / 上颚 / 膝状触角 11 鞭节 / 喙）
 *   胸（前胸领 / 中胸盾片 / 小盾片 / 翅基片）
 *   腹（6 节叠瓦背板，后缘外翻套住下一节）
 *   足（腿节 / 胫节 / 基跗节 / 跗节 / 双爪；后足花粉筐带长弯毛）
 *   毛（每根都是独立的带状几何，沿曲面法线生长、按部位倒伏）
 * 同一套曲面函数按 q（精度）生成三档 LOD。
 * ============================================================ */
import * as THREE from 'three';
import { B, SPEC, LEG_LEN } from './rig.js';
import { RNG, TAU, clamp, lerp, smoothstep, fbm2D, valueNoise2D } from '../core/util.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const C = h => new THREE.Color(h);
export const MAT = { CHITIN: 0, EYE: 1, POLLEN: 2, SOFT: 3 };

const PAL = {
  worker: { hair: C(0xd9a452), hair2: C(0xf0cf8c), body: C(0x1d130b), amber: C(0xb8620f), amber2: C(0xd98a24), dark: C(0x120b06), band: C(0xe2c791), leg: C(0x22140a), leg2: C(0x4b2a10) },
  queen:  { hair: C(0xb87330), hair2: C(0xd9a45c), body: C(0x22130a), amber: C(0x8f4a14), amber2: C(0xb56a24), dark: C(0x3a1c0a), band: C(0xd0a060), leg: C(0x5a3214), leg2: C(0x7a4a20) },
  drone:  { hair: C(0xa87c42), hair2: C(0xcda66a), body: C(0x17100a), amber: C(0x7a4a18), amber2: C(0x9a6526), dark: C(0x120c07), band: C(0xb99a68), leg: C(0x1c120a), leg2: C(0x352012) },
  hornet: { hair: C(0x7a4a20), hair2: C(0xb8853c), body: C(0x24110a), amber: C(0xc25a08), amber2: C(0xe89a18), dark: C(0x1d0c06), band: C(0xb8853c), leg: C(0x4a1f0a), leg2: C(0x9a4c10) }
};

class Builder {
  constructor() { this.p = []; this.n = []; this.c = []; this.b = []; this.m = []; this.u = []; this.i = []; }
  get count() { return this.b.length; }
  vert(p, n, c, bone, mat, u = 0, v = 0) {
    this.p.push(p.x, p.y, p.z); this.n.push(n.x, n.y, n.z); this.c.push(c.r, c.g, c.b);
    this.b.push(bone); this.m.push(mat[0], mat[1], mat[2], mat[3] || 0); this.u.push(u, v);
  }
  /** 参数曲面 f(u,v)→点；法线用中心差分，并朝 center 的反方向统一 */
  surf(nu, nv, f, { bone, color, mat = [.5, 0, .5, 0], center = null, wrap = true, flip = false }) {
    const sg = orient(f, center); if (sg < 0) flip = !flip;
    const base = this.count, col = typeof color === 'function' ? color : () => color;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const u = i / nu, v = j / nv, p = f(u, v), n = normalAt(f, u, v, center, wrap);
      if (flip) n.negate();
      const m = typeof mat === 'function' ? mat(u, v, p, n) : mat;
      this.vert(p, n, col(u, v, p, n), bone, m, u, v);
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const a = base + j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1;
      this._tri(a, b, d); this._tri(a, d, c);
    }
    return this;
  }
  _tri(a, b, c) {   // 按顶点法线决定绕序
    const g = k => V(this.p[k * 3], this.p[k * 3 + 1], this.p[k * 3 + 2]);
    const A = g(a), n = g(b).sub(A).cross(g(c).sub(A));
    const s = n.x * (this.n[a * 3] + this.n[b * 3] + this.n[c * 3]) + n.y * (this.n[a * 3 + 1] + this.n[b * 3 + 1] + this.n[c * 3 + 1]) + n.z * (this.n[a * 3 + 2] + this.n[b * 3 + 2] + this.n[c * 3 + 2]);
    if (n.lengthSq() < 1e-16) return;
    if (s >= 0) this.i.push(a, b, c); else this.i.push(a, c, b);
  }
  geometry() {
    const g = new THREE.BufferGeometry(), F = (a, n) => new THREE.Float32BufferAttribute(a, n);
    g.setAttribute('position', F(this.p, 3)); g.setAttribute('normal', F(this.n, 3)); g.setAttribute('color', F(this.c, 3));
    g.setAttribute('aBone', F(this.b, 1)); g.setAttribute('aMat', F(this.m, 4)); g.setAttribute('uv', F(this.u, 2));
    g.setIndex(this.i); g.boundingSphere = new THREE.Sphere(V(), 1e6);
    return g;
  }
}

/** 参数面 du×dv 是朝外(+1)还是朝内(−1)：在面上撒点投票 */
function orient(f, center) {
  let s = 0; const e = 2e-3;
  for (let i = 0; i < 9; i++) for (let j = 1; j < 8; j++) {
    const u = i / 9, v = j / 8, p = f(u, v), q = f((u + .5) % 1, v);
    const n = f(u + e, v).sub(f(u - e, v)).cross(f(u, v + e).sub(f(u, v - e)));
    s += Math.sign(n.dot(center ? p.sub(center) : p.sub(q)));
  }
  return s < 0 ? -1 : 1;
}
function normalAt(f, u, v, center, wrap = true) {
  const e = 2e-3, w = x => x;
  const du = f(w(u + e), v).sub(f(w(u - e), v)), dv = f(u, Math.min(1, v + e)).sub(f(u, Math.max(0, v - e)));
  const n = du.cross(dv), p = f(u, v);
  if (n.lengthSq() < 1e-14) {          // 极点退化：借邻近一圈的平均法线
    const v2 = v < .5 ? v + .03 : v - .03, a = V();
    for (let i = 0; i < 6; i++) { const k = i / 6; a.add(f(k + e, v2).sub(f(k - e, v2)).cross(f(k, Math.min(1, v2 + e)).sub(f(k, Math.max(0, v2 - e)))).normalize()); }
    return a.lengthSq() > 1e-9 ? a.normalize() : V(0, 1, 0);
  }
  return n.normalize();
}
/** 单位球方向：u 绕 +Y 轴，v 从上极到下极 */
const sph = (u, v) => { const a = u * TAU, t = v * Math.PI, s = Math.sin(t); return V(Math.cos(a) * s, Math.cos(t), Math.sin(a) * s); };
/** 单位球方向：极轴沿 Z（v=0 在 +Z） */
const sphZ = (u, v) => { const a = u * TAU, t = v * Math.PI, s = Math.sin(t); return V(Math.cos(a) * s, Math.sin(a) * s, Math.cos(t)); };

/* ================= 毛发 ================= */
class Fur {
  constructor(seed = 7) { this.r = new RNG(seed); this.a = { p: [], n: [], c: [], b: [], t: [], s: [], i: [] }; }
  hair(p, n, dir, len, width, c0, c1, bone, seed) {
    const a = this.a, base = a.b.length;
    // 两段带：根、中、尖共 5 个顶点
    for (const [t, sd] of [[0, -1], [0, 1], [.55, -1], [.55, 1], [1, 0]]) {
      a.p.push(p.x, p.y, p.z); a.n.push(n.x, n.y, n.z); a.t.push(dir.x, dir.y, dir.z);
      const k = Math.pow(t, .8); a.c.push(lerp(c0.r, c1.r, k), lerp(c0.g, c1.g, k), lerp(c0.b, c1.b, k));
      a.b.push(bone); a.s.push(t, sd * width, len, seed);
    }
    a.i.push(base, base + 1, base + 3, base, base + 3, base + 2, base + 2, base + 3, base + 4);
  }
  /** 在曲面上撒毛：mask 返回密度 0–1；lay 为倒伏方向 */
  grow(f, count, { bone, len, width, c0, c1, mask, lay, up = 1, jitter = .25, center = null, wrap = true, uRange = [0, 1], vRange = [0, 1] }) {
    const r = this.r, e = 2e-3, sg = orient(f, center);
    // 粗略估计最大面积元，做拒绝采样，让毛的面密度均匀
    let maxA = 0; const area = (u, v) => f(Math.min(1, u + e), v).sub(f(u, v)).cross(f(u, Math.min(1, v + e)).sub(f(u, v))).length();
    for (let i = 0; i < 300; i++) maxA = Math.max(maxA, area(r.range(...uRange), r.range(...vRange)));
    let made = 0, tries = 0;
    while (made < count && tries++ < count * 30) {
      const u = r.range(...uRange), v = r.range(...vRange);
      if (area(u, v) < r.next() * maxA) continue;
      const p = f(u, v), n = normalAt(f, u, v, center, wrap).multiplyScalar(sg);
      const d = mask ? mask(p, n, u, v) : 1;
      if (r.next() > d) continue;
      const dir = n.clone().multiplyScalar(up); if (lay) dir.add(typeof lay === 'function' ? lay(p, n) : lay);
      dir.x += r.gauss(0, jitter); dir.y += r.gauss(0, jitter); dir.z += r.gauss(0, jitter); dir.normalize();
      const L = (typeof len === 'function' ? len(p, n, u, v) : len) * r.range(.65, 1.25);
      const k = r.next() * .5, a = (typeof c0 === 'function' ? c0(p, n, u, v) : c0), b = (typeof c1 === 'function' ? c1(p, n, u, v) : c1);
      const dk = .8 + r.next() * .4;
      this.hair(p, n, dir, L, width, a.clone().multiplyScalar(dk), b.clone().lerp(a, k * .6).multiplyScalar(dk), bone, r.next());
      made++;
    }
  }
  geometry() {
    const a = this.a, g = new THREE.BufferGeometry(), F = (x, n) => new THREE.Float32BufferAttribute(x, n);
    g.setAttribute('position', F(a.p, 3)); g.setAttribute('normal', F(a.n, 3)); g.setAttribute('color', F(a.c, 3));
    g.setAttribute('aBone', F(a.b, 1)); g.setAttribute('aDir', F(a.t, 3)); g.setAttribute('aS', F(a.s, 4));
    g.setIndex(a.i); g.boundingSphere = new THREE.Sphere(V(), 1e6);
    return g;
  }
}

/* ================= 曲面定义 ================= */
function surfaces(caste) {
  const S = SPEC[caste], drone = caste === 'drone', hs = S.head;
  /* 头：正面看是倒心形，侧看扁 */
  const headC = V(0, 0, .22);
  const head = (u, v) => {
    const d = sph(u, v); const y = d.y;
    const w = .375 * (1 - .30 * smoothstep(-.05, -1, y) + .02 * y);
    let hy = y > 0 ? .345 : .455;
    let zf = d.z > 0 ? .225 : .20;
    zf *= 1 + .16 * smoothstep(.2, -.7, y) * (1 - Math.abs(d.x)) * (d.z > 0 ? 1 : 0);       // 唇基隆起
    const dip = .035 * Math.exp(-(d.x * d.x) / .05) * smoothstep(.55, 1, y);                 // 头顶正中微凹
    return V(d.x * w * hs, (y * hy - dip) * hs, headC.z + d.z * zf * hs);
  };
  /* 复眼 */
  const E = drone
    ? { c: V(.198, .130, .215), r: V(.222, .385, .265), rz: .34, ry: .12 }
    : caste === 'queen' ? { c: V(.285, .03, .205), r: V(.112, .245, .158), rz: .20, ry: .10 }
      : { c: V(.292, .035, .205), r: V(.122, .275, .170), rz: .18, ry: .10 };
  const eq = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, E.ry, E.rz));
  const eye = side => (u, v) => {
    const d = sph(u, v); const k = 1 + .10 * d.y * d.z;
    const p = V(d.x * E.r.x * k, d.y * E.r.y, d.z * E.r.z).applyQuaternion(eq).add(E.c).multiplyScalar(hs);
    p.x *= side; return p;
  };
  const eyeC = side => E.c.clone().multiplyScalar(hs).multiply(V(side, 1, 1));
  /* 胸 */
  const tc = V(...S.thorax.c), tr = S.thorax.r;
  const thorax = (u, v) => {
    const d = sphZ(u, v);       // 极轴沿 Z：v=0 前端
    const z = d.z; let rx = tr[0], ry = tr[1];
    const front = smoothstep(.35, 1, z), back = smoothstep(-.35, -1, z);
    rx *= 1 - .10 * front - .08 * back;
    let y = d.y * ry, x = d.x * rx;
    if (d.y > 0) {
      y *= 1 + .06 * Math.exp(-((z - .15) ** 2) / .12);                                     // 盾片拱起
      y += .055 * Math.exp(-((z + .62) ** 2) / .018) * smoothstep(.1, .8, d.y) * (1 - smoothstep(.35, .75, Math.abs(d.x)));   // 小盾片
      y -= .030 * Math.exp(-((z + .43) ** 2) / .004) * smoothstep(.2, .8, d.y);              // 盾间沟
    }
    y -= .05 * back * (d.y > 0 ? 1 : 0);
    return V(tc.x + x, tc.y + y, tc.z + z * tr[2]);
  };
  /* 腹：整体轮廓 R(s) */
  const A = S.abd;
  const prof = s => {
    const a = smoothstep(0, .17, s), tip = drone ? 1 - Math.pow(clamp((s - .55) / .45, 0, 1), 3.2) * .62 : 1 - Math.pow(clamp((s - .34) / .66, 0, 1), 1.75) * .93;
    return A.r * lerp(.30, 1, Math.pow(a, .75)) * (.94 + .06 * Math.sin(Math.min(1, s * 2.2) * Math.PI * .5)) * tip;
  };
  const seg = k => {
    const s0 = A.cuts[k], s1 = A.cuts[k + 1], L = (s1 - s0) * A.len;
    const over = k < 5 ? .055 * A.len / 1.66 : 0;
    return (u, v) => {        // v: 0 前 → 1 后缘（盖住下一节）
      const a = u * TAU, z = -.03 + v * (L + over + .03), s = s0 + (z / A.len);
      let r = prof(clamp(s, 0, 1));
      const local = clamp(z / L, 0, 1.3);
      r *= lerp(.93, 1.025, smoothstep(0, .55, local)) * (k === 0 ? lerp(1, 1, 0) : 1);
      if (v > .97) r *= .965;                                                               // 后缘收口，形成一道棱
      if (k === 5) r = Math.max(.012, r * Math.sqrt(Math.max(0, 1 - Math.pow(v, 5))));
      const y = Math.sin(a), flat = y < 0 ? .84 : .93;
      const dent = y < 0 ? 1 - .10 * smoothstep(.5, 1, -y) : 1;
      return V(Math.cos(a) * r, y * r * flat * dent, -z);
    };
  };
  return { S, head, headC, eye, eyeC, thorax, tc, seg, prof, A };
}

/** 肢节：沿 +Z 的锥形管，(rx,ry) 随 t 变化 */
const tube = (L, prof, bend = 0) => (u, v) => {
  const a = u * TAU, [rx, ry] = prof(v);
  return V(Math.cos(a) * rx, Math.sin(a) * ry + bend * Math.sin(v * Math.PI), v * L);
};
/** 两端封圆的肢节轮廓 */
const capsule = (r0, r1, mid = 1, fx = 1, fy = 1) => v => {
  const cap = Math.sqrt(clamp(1 - Math.pow(Math.abs(v * 2 - 1), 14), 0, 1));
  const r = (lerp(r0, r1, v) * (1 + (mid - 1) * Math.sin(v * Math.PI))) * cap; return [r * fx, r * fy];
};

/* ================= 生成一档 LOD ================= */
export function buildBee(caste, q = 1, hairs = 1, hairW = 1) {
  const D = surfaces(caste), S = D.S, P = PAL[caste], b = new Builder(), fur = new Fur(11 + caste.length), k = S.leg;
  const n = (hi, lo = 5) => Math.max(lo, Math.round(hi * q));
  const drone = caste === 'drone', worker = caste === 'worker', hornet = caste === 'hornet'; if (hornet) hairs *= .10;
  const bald = hairs <= 0 && !hornet;            // 最远一档没有毛，把毛色直接画进体色
  const bodyC = bald ? P.hair.clone().multiplyScalar(.72) : hairs < .42 && !hornet ? P.body.clone().lerp(P.hair2.clone().multiplyScalar(.62), hairs < .2 ? .72 : .42) : P.body;

  /* ---- 头 ---- */
  b.surf(n(44, 10), n(32, 7), D.head, {
    bone: B.HEAD, center: D.headC, mat: [.42, MAT.CHITIN, .8],
    color: (u, v, p) => hornet ? C(0xd8780e).lerp(C(0xf0a626), smoothstep(-.1, -.4, p.y)).lerp(P.body, .8 * smoothstep(.24, .32, p.y)) : (bald ? P.body.clone().lerp(P.hair, .22 * smoothstep(-.1, .2, p.z)) : P.body.clone().lerp(P.leg2, .35 * smoothstep(-.18, -.40, p.y)))
  });
  for (const side of [-1, 1]) {
    b.surf(n(40, 9), n(30, 7), D.eye(side), { bone: B.HEAD, center: D.eyeC(side), mat: [.16, MAT.EYE, 0], color: drone ? C(0x3a1a10) : hornet ? C(0x2a0e06) : C(0x140c0a) });
  }
  // 单眼：头顶三颗玻璃珠
  const hs = S.head;
  if (q > .3) for (const [x, y, z] of drone ? [[0, .16, .455], [-.055, .22, .435], [.055, .22, .435]] : [[0, .318, .275], [-.075, .322, .205], [.075, .322, .205]]) {
    const c = V(x * hs, y * hs, z * hs);
    b.surf(n(14), n(10), (u, v) => sph(u, v).multiplyScalar(.034).add(c), { bone: B.HEAD, center: c, mat: [.06, MAT.CHITIN, 0], color: C(0x2a1206) });
  }
  // 唇基与上唇
  if (q > .3) {
    const c = V(0, -.21 * hs, (.22 + .135) * hs);
    b.surf(n(22), n(14), (u, v) => { const d = sph(u, v); return V(d.x * .165 * (1 - .25 * d.y) * hs, d.y * .145 * hs, d.z * .085 * hs).add(c); }, { bone: B.HEAD, center: c, mat: [.34, MAT.CHITIN, .7], color: hornet ? C(0xf0b030) : P.body.clone().lerp(P.leg2, .4) });
    const c2 = V(0, -.375 * hs, .345 * hs);
    b.surf(n(16), n(10), (u, v) => { const d = sph(u, v); return V(d.x * .085, d.y * .055, d.z * .045).add(c2); }, { bone: B.HEAD, center: c2, mat: [.35, MAT.CHITIN, .3], color: P.leg2 });
  }
  /* 上颚 */
  for (let s = 0; s < 2; s++) b.surf(n(12, 4), n(12, 3), tube(.175 * hs, v => { const c = Math.sqrt(clamp(1 - Math.pow(Math.abs(v * 2 - 1), 10), 0, 1)); return [lerp(.050, .030, v) * c, .026 * c]; }, .012), { bone: B.MAND + s, center: V(0, 0, .1), mat: [.3, MAT.CHITIN, .2], color: P.leg2.clone().multiplyScalar(.8) });
  /* 喙：下唇须包着的中唇舌 */
  b.surf(n(12, 4), n(10, 3), tube(.42, capsule(.042, .024, 1.1, 1.15, .8)), { bone: B.PROB, center: V(0, 0, .2), mat: [.32, MAT.CHITIN, .2], color: C(0x5a2c0e) });
  if (q > .25) b.surf(n(9, 4), n(12, 3), tube(.34, v => { const r = lerp(.017, .010, v) * Math.sqrt(clamp(1 - Math.pow(v, 9), 0, 1)) * (1 + .25 * Math.exp(-((v - .95) ** 2) / .002)); return [r, r]; }), { bone: B.PROB + 1, center: V(0, 0, .15), mat: [.5, MAT.SOFT, .1], color: C(0x9a5a28) });

  /* 触角：柄节 + 梗节 + 鞭节 */
  for (let s = 0; s < 2; s++) {
    const Ls = drone ? .20 : .27, N = drone ? 11 : 10, Lf = drone ? .56 : .47;
    b.surf(n(10, 4), n(8, 2), tube(.27, capsule(.026, .033, 1.05)), { bone: B.ANT + s * 2, center: V(0, 0, .13), mat: [.38, MAT.CHITIN, .5], color: P.leg });
    // 鞭节做成一串微微鼓起的小节，节间有收束
    b.surf(n(12, 4), q > .5 ? N * 6 : n(20, 3), (u, v) => {
      const a = u * TAU, f = (v * N) % 1, joint = q > .5 ? 1 - .20 * Math.pow(Math.abs(f * 2 - 1), 8) : 1;
      const r = .0305 * joint * smoothstep(0, .02, v + .012) * Math.sqrt(clamp(1 - Math.pow(v, 22), 0, 1)) * lerp(.92, 1.04, v);
      return V(Math.cos(a) * r, Math.sin(a) * r - .055 * v * v, v * Lf);
    }, { bone: B.ANT + s * 2 + 1, center: null, mat: [.62, MAT.CHITIN, 1], color: (u, v) => P.leg.clone().lerp(P.leg2, .25 + .3 * (v > .5 ? 0 : 1)) });
  }

  /* ---- 胸 ---- */
  b.surf(n(48, 10), n(40, 8), D.thorax, { bone: B.ROOT, center: D.tc, mat: [hairs < .3 ? .92 : .55, MAT.CHITIN, 1], color: (u, v, p) => bald ? bodyC.clone().multiplyScalar(.75 + .5 * smoothstep(-.3, .3, p.y)) : bodyC });
  for (const side of [-1, 1]) if (q > .3) {   // 翅基片
    const c = V(side * S.thorax.r[0] * .80, S.thorax.r[1] * .56, .44);
    b.surf(n(14), n(10), (u, v) => { const d = sph(u, v); return V(d.x * .062, d.y * .05, d.z * .095).applyAxisAngle(V(0, 0, 1), -side * .8).add(c); }, { bone: B.ROOT, center: c, mat: [.25, MAT.CHITIN, .2], color: C(0x5a3312) });
  }
  // 腹柄
  b.surf(n(14, 5), n(6, 2), (u, v) => { const a = u * TAU, r = lerp(.19, .11, smoothstep(0, .8, v)); return V(Math.cos(a) * r, -.05 + Math.sin(a) * r * .85, -.02 - v * .24); }, { bone: B.ROOT, center: V(0, -.05, -.1), mat: [.4, MAT.CHITIN, .4], color: P.body });

  /* ---- 腹 ---- */
  const abdColor = (kk) => (u, v, p, nn) => {
    const up = nn.y, t = clamp(v * 1.08, 0, 1), wob = .035 * Math.sin(p.x * 14 + kk * 2) ;
    const c = V0(); let blackFrom, front = P.amber2, rear = P.amber;
    if (worker) { blackFrom = [.30, .80, .64, .44, .30, .10][kk]; }
    else if (hornet) { blackFrom = [.42, .56, .62, .66, .74, .95][kk]; }
    else if (caste === 'queen') { blackFrom = [.45, .82, .76, .72, .70, .9][kk]; }
    else { blackFrom = [.35, .60, .48, .40, .34, .20][kk]; }
    const amber = front.clone().lerp(rear, smoothstep(.0, blackFrom, t)).multiplyScalar(kk > 2 ? .8 : 1);
    const k1 = smoothstep(blackFrom - .07 + wob, blackFrom + .07 + wob, t);
    amber.lerp(P.dark, k1 * (caste === 'queen' ? .82 : .96));
    if (hornet) { amber.copy(kk < 2 ? P.amber : P.amber2).lerp(P.dark, 1 - smoothstep(.30, .46, t + wob + .10 * Math.abs(Math.sin(u * TAU * 2)))); return amber; }
    if (kk === 0) amber.lerp(P.dark, .45 * (1 - smoothstep(0, .4, t)));
    // 腹面色浅，深色带变细
    if (up < 0) amber.lerp(P.amber2.clone().multiplyScalar(worker ? .62 : .5), .55 * smoothstep(0, .7, -up) * (1 - k1 * .5));
    // 节间膜：后缘最后一线透出蜡黄
    if (v > .955 && kk < 5) amber.lerp(C(0x8a5a28), .5);
    if (bald && (kk < 2)) amber.lerp(P.hair, .35 * (1 - t));
    if (bald && kk >= 2 && kk < 5) amber.lerp(P.band, .55 * smoothstep(.02, .1, t) * (1 - smoothstep(.18, .34, t)) * smoothstep(-.2, .3, up));
    return amber;
  };
  for (let i = 0; i < 6; i++) b.surf(n(44, 9), n(i === 5 ? 14 : 16, 3), D.seg(i), { bone: B.ABD + i, center: V(0, 0, -.2), mat: (u, v) => [v > .9 ? .30 : .36, MAT.CHITIN, .55, 0], color: abdColor(i) });
  if (!drone) b.surf(n(8, 4), n(6, 2), (u, v) => { const a = u * TAU, r = .026 * (1 - v); return V(Math.cos(a) * r, Math.sin(a) * r - .02, -(D.A.cuts[6] - D.A.cuts[5]) * D.A.len - v * .10 + .03); }, { bone: B.ABD + 5, center: V(0, -.02, -.2), mat: [.2, MAT.CHITIN, 0], color: C(0x1d0d05) });

  /* ---- 足 ---- */
  for (let i = 0; i < 6; i++) {
    const li = i >> 1, L = LEG_LEN[li].map(v => v * k), bi = B.LEG + i * 4, side = i % 2 ? 1 : -1;
    const hind = li === 2, R = (drone ? .050 : .046) * Math.sqrt(k);
    const lc = P.leg.clone().lerp(P.leg2, .25);
    // 基节 + 腿节
    const c0 = V(0, 0, .02); b.surf(n(12, 4), n(8, 3), (u, v) => sph(u, v).multiplyScalar(R * 1.75).add(c0), { bone: bi, center: c0, mat: [.42, MAT.CHITIN, .5], color: P.body });
    b.surf(n(14, 4), n(12, 2), tube(L[0], capsule(R * 1.05, R * .95, 1.28, 1, .85), .012), { bone: bi, center: V(0, 0, L[0] / 2), mat: [.38, MAT.CHITIN, .5], color: lc });
    // 胫节：工蜂后足端部极度扁宽，外侧光滑微凹 = 花粉筐
    const basket = hind && worker;
    const tib = basket
      ? v => { const c = Math.sqrt(clamp(1 - Math.pow(Math.abs(v * 2 - 1), 12), 0, 1)); return [lerp(.040, .115, smoothstep(.05, .85, v)) * c, lerp(.036, .030, v) * c]; }
      : capsule(R * .82, R * (hind ? 1.25 : 1), 1.05, 1, .85);
    b.surf(n(16, 4), n(14, 2), tube(L[1], tib), { bone: bi + 1, center: V(0, 0, L[1] / 2), mat: [basket ? .24 : .38, MAT.CHITIN, .4], color: (u, v) => lc.clone().lerp(P.dark, .5 * v) });
    // 基跗节
    const bas = hind ? v => { const c = Math.sqrt(clamp(1 - Math.pow(Math.abs(v * 2 - 1), 10), 0, 1)); return [(worker ? .088 : .062) * c * (1 - .18 * v), .026 * c]; } : capsule(R * .80, R * .66, 1, 1, .8);
    b.surf(n(14, 4), n(8, 2), tube(L[2], bas), { bone: bi + 2, center: V(0, 0, L[2] / 2), mat: [.42, MAT.CHITIN, .6], color: P.leg2.clone().multiplyScalar(.75) });
    // 跗节：4 小节 + 双爪 + 中垫
    b.surf(n(10, 4), q > .5 ? 26 : n(16, 2), (u, v) => { const a = u * TAU, f = (v * 4) % 1, r = R * .52 * (q > .5 ? .72 + .42 * f * (1 - smoothstep(.88, 1, f)) : .8) * Math.sqrt(clamp(1 - Math.pow(v, 14), 0, 1)); return V(Math.cos(a) * r, Math.sin(a) * r, v * L[3] * .92); }, { bone: bi + 3, center: V(0, 0, L[3] / 2), mat: [.45, MAT.CHITIN, .3], color: P.leg2 });
    if (q > .5) for (const s2 of [-1, 1]) b.surf(6, 6, (u, v) => { const a = u * TAU, r = .010 * (1 - v * .92); return V(s2 * (.008 + v * .036) + Math.cos(a) * r, -.022 * v * v + Math.sin(a) * r, L[3] * .90 + v * .062 - v * v * .02); }, { bone: bi + 3, center: null, mat: [.25, MAT.CHITIN, 0], color: P.leg });
    // 花粉团：顶点绕中心按实例载重缩放
    if (basket) {
      const c = V(0, .070, L[1] * .60);
      b.surf(n(26, 7), n(20, 5), (u, v) => {
        const d = sph(u, v), l = 1 + (fbm2D(d.x * 3 + 7, d.y * 3 + d.z * 2.3 + 9, 3, 3 + i) - .45) * .34;
        return V(d.x * .165 * l, d.y * .115 * l, d.z * .235 * l).add(c);
      }, { bone: bi + 1, center: c, mat: [.95, MAT.POLLEN, 1, 0], color: C(0xffffff) });
    }
    /* 足毛 */
    if (hairs > 0) {
      const H = m => Math.round(m * hairs);
      fur.grow(tube(L[0], capsule(R * 1.05, R * .95, 1.28, 1, .85), .012), H(110), { bone: bi, len: .085, width: .0042 * hairW, c0: P.leg2, c1: P.hair2, lay: V(0, 0, .9), up: .8, jitter: .2, center: V(0, 0, L[0] / 2) });
      fur.grow(tube(L[1], tib), H(basket ? 60 : 90), { bone: bi + 1, len: .06, width: .0036 * hairW, c0: P.leg, c1: P.hair, lay: V(0, 0, 1), up: .6, jitter: .15, center: V(0, 0, L[1] / 2), mask: (p, nn) => basket && nn.y > .3 ? 0 : 1 });
      if (basket) for (const s2 of [-1, 1]) for (let h = 0, N = H(46); h < N; h++) {       // 花粉筐边缘的一圈长弯毛
        const t = lerp(.12, .97, h / N), [rx] = tib(t);
        fur.hair(V(s2 * rx * .95, .006, t * L[1]), V(s2, .6, 0).normalize(), V(s2 * .42 + fur.r.gauss(0, .08), .90, .35 + fur.r.gauss(0, .1)).normalize(), .17 * fur.r.range(.8, 1.2), .0046 * hairW, P.leg, P.hair2, bi + 1, fur.r.next());
      }
      fur.grow(tube(L[2], bas), H(hind ? 130 : 60), { bone: bi + 2, len: .045, width: .0038 * hairW, c0: P.leg2, c1: C(0xc98a3a), lay: V(0, 0, .9), up: .7, jitter: .12, center: V(0, 0, L[2] / 2) });
    }
  }

  /* ---- 体毛 ---- */
  if (hairs > 0) {
    const H = m => Math.round(m * hairs), W = .0027 * hairW;
    const root = P.hair.clone().multiplyScalar(.50);
    // 胸：浓密、直立、微微后倒
    fur.grow(D.thorax, H(caste === 'queen' ? 6000 : 13500), {
      bone: B.ROOT, center: D.tc, width: W, jitter: .30, up: 1, lay: V(0, .10, -.38),
      len: (p, nn) => (drone ? .145 : caste === 'queen' ? .095 : .125) * (nn.y < -.3 ? .75 : 1) * (1 + .35 * smoothstep(.3, .8, nn.z)),
      c0: root, c1: (p, nn) => P.hair2.clone().lerp(P.hair, .35 + .45 * smoothstep(-.2, .8, nn.y)),
      mask: (p, nn) => 1 - .55 * smoothstep(.75, .98, nn.y) * (1 - smoothstep(.1, .28, Math.abs(p.z - .34)))
    });
    // 头：颜面短绒毛、头顶一撮长毛，复眼处不长
    const eyeMask = p => { for (const s of [-1, 1]) { const d = p.clone().sub(D.eyeC(s)); if ((d.x / .17) ** 2 + (d.y / (drone ? .42 : .30)) ** 2 + (d.z / .22) ** 2 < 1) return 0; } return 1; };
    fur.grow(D.head, H(drone ? 1100 : 2300), {
      bone: B.HEAD, center: D.headC, width: W * .85, jitter: .28, up: 1, lay: p => V(0, p.y > .15 ? .5 : -.35, .25),
      len: p => (p.y > .2 ? .125 : p.y < -.12 ? .045 : .070) * (caste === 'queen' ? .7 : 1), c0: root, c1: P.hair2, mask: (p, nn) => eyeMask(p) * (nn.z < -.75 ? .4 : 1) * (p.y < -.08 && Math.abs(p.x) < .19 && p.z > .3 ? .28 : 1)
    });
    if (q > .8 && worker) for (const s of [-1, 1]) fur.grow(D.eye(s), 260, { bone: B.HEAD, center: D.eyeC(s), width: .0026 * hairW, len: .038, jitter: .06, up: 1, c0: C(0x3a2a18), c1: C(0xb89a68) });
    // 腹：前两节长绒，3–5 节前缘贴伏的浅色毛带，后缘稀疏刚毛
    for (let i = 0; i < 6; i++) {
      const f = D.seg(i), up1 = [1900, 1700, 1400, 1250, 900, 260][i] * (caste === 'queen' ? .45 : drone ? .9 : 1);
      fur.grow(f, H(up1), {
        bone: B.ABD + i, center: V(0, 0, -.2), width: W * (i < 2 ? .95 : .85), jitter: i < 2 ? .22 : .12, up: i < 2 ? .85 : .30, lay: V(0, 0, -1),
        len: () => i === 0 ? .15 : i === 1 ? .105 : .075, c0: i < 2 ? root : P.band.clone().multiplyScalar(.55), c1: i < 2 ? P.hair2 : P.band, vRange: [.02, .98],
        mask: (p, nn, u, v) => i < 2 ? 1 - .6 * smoothstep(.3, .9, v) : (v < .42 ? (nn.y > -.35 ? 1 : .35) * smoothstep(.03, .1, v) : .07)
      });
    }
    if (drone) fur.grow(D.seg(5), H(420), { bone: B.ABD + 5, center: V(0, 0, -.2), width: W, len: .14, jitter: .2, up: .7, lay: V(0, 0, -1), c0: root, c1: P.hair });
  }
  return { body: b.geometry(), hair: hairs > 0 ? fur.geometry() : null };
}
const V0 = () => null;

/* ================= 翅 ================= */
const FORE = { lead: [[0, .020], [.06, .045], [.18, .098], [.4, .142], [.62, .152], [.8, .138], [.91, .100], [.97, .048], [1, -.012]], trail: [[0, -.020], [.10, -.045], [.24, -.115], [.42, -.176], [.58, -.194], [.74, -.178], [.88, -.128], [.965, -.066], [1, -.012]] };
const HIND = { lead: [[0, .018], [.15, .060], [.4, .098], [.65, .098], [.84, .070], [.95, .030], [1, -.02]], trail: [[0, -.018], [.12, -.075], [.28, -.150], [.46, -.170], [.66, -.150], [.84, -.105], [.95, -.060], [1, -.02]] };
function curveY(pts, x) {
  let i = 0; while (i < pts.length - 2 && x > pts[i + 1][0]) i++;
  const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
  const t = clamp((x - p1[0]) / (p2[0] - p1[0]), 0, 1), h = p2[0] - p1[0];
  const m1 = (p2[1] - p0[1]) / Math.max(1e-6, p2[0] - p0[0]) * h, m2 = (p3[1] - p1[1]) / Math.max(1e-6, p3[0] - p1[0]) * h;
  const t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * p1[1] + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * p2[1] + (t3 - t2) * m2;
}
/** 四片翅合成一个几何体，再复制 ghosts 份做振翅残影 */
export function buildWings(caste, ghosts = 5, nx = 18, ny = 7) {
  const S = SPEC[caste], P = [], N = [], U = [], Bn = [], W = [], I = [];
  for (let g = 0; g < ghosts; g++) for (let w = 0; w < 4; w++) {
    const side = w % 2 ? 1 : -1, hind = w > 1, O = hind ? HIND : FORE, L = hind ? S.wing.hind : S.wing.fore;
    const base = Bn.length;
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) {
      const x = 1 - Math.pow(1 - i / nx, 1.25), a = curveY(O.lead, x), b = curveY(O.trail, x), y = lerp(b, a, j / ny);
      // 前缘脉加厚成梁、翅面沿翅脉起伏成瓦楞，翅端微微下垂
      const cor = (.010 * Math.sin(y * 70) * (1 - x * .6) + .018 * Math.sin(x * Math.PI) - .030 * x * x) * L;
      P.push(side * x * L, cor, y * L); N.push(0, 1, 0);
      U.push(x, hind ? .02 + (y + .20) / .36 * .46 : .52 + (y + .20) / .36 * .46);
      Bn.push(B.WING + w); W.push(side, g / ghosts, hind ? 1 : 0, x);
    }
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const a = base + i * (ny + 1) + j, c = a + ny + 1; I.push(a, a + 1, c + 1, a, c + 1, c);
    }
  }
  const geo = new THREE.BufferGeometry(), F = (a, n) => new THREE.Float32BufferAttribute(a, n);
  geo.setAttribute('position', F(P, 3)); geo.setAttribute('normal', F(N, 3)); geo.setAttribute('uv', F(U, 2));
  geo.setAttribute('aBone', F(Bn, 1)); geo.setAttribute('aW', F(W, 4)); geo.setIndex(I);
  geo.computeVertexNormals(); geo.boundingSphere = new THREE.Sphere(V(), 1e6);
  return geo;
}

/** 翅脉贴图：R = 翅脉，G = 膜厚（薄膜干涉），B = 边缘磨损，按西方蜜蜂真实脉序绘制 */
export function makeWingTexture() {
  const W = 2048, H = 1024, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const g = cv.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  // 膜厚：低频流动 + 细纹
  const img = g.getImageData(0, 0, W, H), d = img.data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const v = .5 + (fbm2D(x / 190, y / 110, 3, 5) - .44) * 1.5 + (valueNoise2D(x / 5, y / 5, 9) - .5) * .06, o = (y * W + x) * 4;
    d[o + 1] = clamp(v, 0, 1) * 255; d[o + 2] = valueNoise2D(x / 26, y / 26, 77) * 255;
  }
  g.putImageData(img, 0, 0); g.globalCompositeOperation = 'lighter'; g.lineCap = g.lineJoin = 'round';
  const line = (hind, pts, w, a = 1) => {
    const X = x => x * W, Yy = y => H * (1 - ((hind ? .02 : .52) + (y + .20) / .36 * .46));
    g.strokeStyle = `rgba(255,0,0,${a})`; g.lineWidth = w; g.beginPath(); g.moveTo(X(pts[0][0]), Yy(pts[0][1]));
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      g.bezierCurveTo(X(p1[0] + (p2[0] - p0[0]) / 6), Yy(p1[1] + (p2[1] - p0[1]) / 6), X(p2[0] - (p3[0] - p1[0]) / 6), Yy(p2[1] - (p3[1] - p1[1]) / 6), X(p2[0]), Yy(p2[1]));
    }
    g.stroke();
  };
  const f = (p, w, a) => line(false, p, w, a), h = (p, w, a) => line(true, p, w, a);
  f([[0, .012], [.08, .048], [.2, .096], [.4, .136], [.6, .146], [.72, .141], [.84, .122]], 17);
  f([[0, .002], [.12, .055], [.3, .104], [.47, .122], [.60, .128]], 12);
  f([[.60, .130], [.665, .140]], 26, .9);
  f([[0, -.004], [.18, .010], [.36, .022]], 12); f([[.36, .022], [.40, .064], [.47, .118]], 10);
  f([[.60, .124], [.635, .086], [.72, .074], [.83, .083], [.90, .108]], 9);
  f([[.425, .082], [.55, .056], [.645, .049], [.77, .043], [.855, .058]], 9);
  f([[.55, .056], [.555, .088], [.60, .118]], 8); f([[.655, .048], [.668, .064], [.645, .084]], 8); f([[.77, .043], [.80, .060], [.79, .076]], 8);
  f([[.36, .022], [.44, -.020], [.50, -.047], [.62, -.062], [.68, -.086], [.72, -.128]], 9);
  f([[.50, -.047], [.535, .000], [.565, .055]], 8); f([[.62, -.062], [.71, -.026], [.745, .004], [.752, .044]], 8);
  f([[0, -.014], [.10, -.032], [.24, -.066], [.40, -.088], [.51, -.112]], 9); f([[.335, .020], [.325, -.078]], 8);
  f([[.855, .058], [.93, .022], [.975, -.006]], 4, .5); f([[.71, -.026], [.80, -.052], [.88, -.092]], 4, .5);
  h([[0, .010], [.18, .055], [.42, .090], [.62, .088]], 12); h([[0, -.002], [.2, .022], [.42, .032], [.66, .020], [.86, -.02]], 9);
  h([[.42, .090], [.45, .060], [.42, .032]], 8); h([[0, -.012], [.18, -.040], [.36, -.062], [.62, -.090]], 8); h([[.42, .032], [.38, -.016], [.36, -.062]], 7); h([[0, -.018], [.14, -.082], [.28, -.128]], 6, .7);
  // 微毛
  for (let i = 0; i < 26000; i++) { const x = Math.random() * W, y = Math.random() * H; g.strokeStyle = `rgba(${40 + Math.random() * 50 | 0},0,0,1)`; g.lineWidth = 1.1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 5, y + 2); g.stroke(); }
  const t = new THREE.CanvasTexture(cv); t.anisotropy = 16; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

/* ================= 子脾：幼虫与卵 ================= */
export function buildLarvaGeometry() {
  // C 形蜷卧、13 体节、体壁半透明珠白
  const N = 72, M = 18, P = [], I = [], c = V(), R = .40;
  const pt = (u, v) => {
    const a = -2.4 + v * 4.9, e = Math.sin(clamp(v, .001, .999) * Math.PI), r = .185 * Math.pow(e, .42) * (1 - .10 * Math.pow(Math.abs(((v * 13) % 1) * 2 - 1), 4));
    const cx = Math.cos(a) * R * .72, cy = Math.sin(a) * R * .72, t = u * TAU, rr = Math.cos(t) * r;
    return V(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, Math.sin(t) * r * .95);
  };
  const g = new THREE.BufferGeometry();
  for (let j = 0; j <= N; j++) for (let i = 0; i <= M; i++) { const p = pt(i / M, j / N); P.push(p.x, p.y, p.z); }
  for (let j = 0; j < N; j++) for (let i = 0; i < M; i++) { const a = j * (M + 1) + i, b = a + 1, d = a + M + 1; I.push(a, b, d + 1, a, d + 1, d); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals();
  return g;
}
export function buildEggGeometry() {
  const g = new THREE.CapsuleGeometry(.062, .26, 5, 10); g.rotateX(Math.PI / 2);
  const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) - p.getZ(i) * p.getZ(i) * .9);
  g.computeVertexNormals(); return g;
}
