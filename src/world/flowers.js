/* ============================================================
 * 花的造型：每一种都按真实花序搭建
 *   头状花序（蒲公英 / 向日葵 / 紫菀 / 雏菊 / 矢车菊）、球状（白三叶）、
 *   总状（油菜）、轮伞穗状（薰衣草）、蔷薇型（苹果花）、罂粟型（虞美人）
 * uv.y 沿花瓣基部→尖端，aK.x 标记紫外反射率 —— 蜜蜂视觉下会显出靶心一样的蜜导
 * ============================================================ */
import * as THREE from 'three';
import { RNG, TAU, clamp, lerp, smoothstep, fbm2D } from '../core/util.js';

const GA = Math.PI * (3 - Math.sqrt(5));
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const C = h => new THREE.Color(h);

export class Mesher {
  constructor() { this.p = []; this.c = []; this.u = []; this.k = []; this.i = []; this.n = []; }
  /** f(u,v)→点；col(u,v)→色；k 紫外反射率，gloss 光泽 */
  sheet(nu, nv, f, col, k = () => .5, M = null, thick = 0) {
    const b = this.p.length / 3, e = .01, nrm = [];
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const u = i / nu, v = j / nv, p = f(u, v), du = f(Math.min(1, u + e), v).sub(f(Math.max(0, u - e), v)), dv = f(u, Math.min(1, v + e)).sub(f(u, Math.max(0, v - e))), n = du.cross(dv); if (n.lengthSq() < 1e-16) n.set(0, 1, 0); n.normalize();
      if (M) { p.applyMatrix4(M); n.transformDirection(M); } const c = col(u, v);
      this.p.push(p.x, p.y, p.z); this.n.push(n.x, n.y, n.z); this.c.push(c.r, c.g, c.b); this.u.push(u, v); this.k.push(k(u, v), thick);
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = b + j * (nu + 1) + i, d = a + nu + 1; this.i.push(a, a + 1, d + 1, a, d + 1, d); }
  }
  /** 封闭椭球 / 管 */
  blob(nu, nv, r, c, k = .3, M = null, wob = 0) {
    const col = typeof c === 'function' ? c : () => c;
    this.sheet(nu, nv, (u, v) => { const a = -u * TAU, t = v * Math.PI, s = Math.sin(t), w = 1 + wob * Math.sin(a * 3 + t * 5); return V(Math.cos(a) * s * r.x * w, -Math.cos(t) * r.y, Math.sin(a) * s * r.z * w); }, col, () => k, M, 1);
  }
  tube(pts, rad, nu, c, k = .25) {
    const cv = new THREE.CatmullRomCurve3(pts), nv = Math.max(3, pts.length * 3), fr = cv.computeFrenetFrames(nv), col = typeof c === 'function' ? c : () => c, b = this.p.length / 3;
    for (let j = 0; j <= nv; j++) { const t = j / nv, p = cv.getPoint(t), r = rad(t), N = fr.normals[j], Bn = fr.binormals[j], q = col(0, t);
      for (let i = 0; i <= nu; i++) { const a = i / nu * TAU, n = N.clone().multiplyScalar(Math.cos(a)).addScaledVector(Bn, Math.sin(a)); this.p.push(p.x + n.x * r, p.y + n.y * r, p.z + n.z * r); this.n.push(n.x, n.y, n.z); this.c.push(q.r, q.g, q.b); this.u.push(i / nu, t); this.k.push(k, 1); } }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = b + j * (nu + 1) + i, d = a + nu + 1; this.i.push(a, a + 1, d + 1, a, d + 1, d); }
  }
  geometry() {
    const g = new THREE.BufferGeometry(), F = (a, n) => new THREE.Float32BufferAttribute(a, n);
    g.setAttribute('position', F(this.p, 3)); g.setAttribute('normal', F(this.n, 3)); g.setAttribute('color', F(this.c, 3)); g.setAttribute('uv', F(this.u, 2)); g.setAttribute('aK', F(this.k, 2)); g.setIndex(this.i); return g;
  }
}
const mat = (p, rx = 0, ry = 0, rz = 0, s = 1) => new THREE.Matrix4().compose(p, new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), V(s, s, s));

/** 花瓣：从原点沿 +Z 伸出；rise 起始仰角，curl 向外翻卷，cup 横向凹陷 */
function petal(L, W, { rise = .3, curl = .5, cup = .15, shape = 'round', notch = 0, ruffle = 0, ph = 0 } = {}) {
  const w = v => shape === 'strap' ? Math.min(1, .42 + v * 2.4) * (1 - Math.pow(v, 14)) : shape === 'lance' ? Math.pow(Math.sin(Math.pow(v, .62) * Math.PI * .97 + .02), .8) : shape === 'heart' ? Math.sin(Math.pow(v, .75) * Math.PI * .84) * 1.05 : Math.pow(Math.sin(Math.min(1, .06 + v * .94) * Math.PI * .80), .8);
  return (u, v) => {
    const s = u * 2 - 1, a = rise - curl * v; let len = v; if (notch) len = v * (1 - notch * smoothstep(.75, 1, v) * (shape === 'strap' ? Math.abs(Math.sin(u * Math.PI * 5)) : Math.exp(-s * s * 9)));
    const k = curl === 0 ? 1e-4 : curl; const z = (Math.sin(rise) - Math.sin(rise - k * len)) / k, y = (Math.cos(rise - k * len) - Math.cos(rise)) / k;   // 沿圆弧弯曲
    return V(s * W * .5 * w(v), y * L + cup * W * s * s * w(v) + ruffle * L * Math.sin(u * 13 + ph) * v * v, z * L);
  };
}
const grad = (a, b, c, m = .5) => (u, v) => v < m ? a.clone().lerp(b, v / m) : b.clone().lerp(c, (v - m) / (1 - m));
const uvTip = (a = .05, b = .95, t = .45) => (u, v) => lerp(a, b, smoothstep(t - .1, t + .1, v));

/* ================= 花头 ================= */
export function buildHead(id, R, q = 1) {
  const m = new Mesher(), r = new RNG(id.length * 131 + 7), n = (h, l = 1) => Math.max(l, Math.round(h * q));
  let perch = 0;
  const sepals = (y, count, L, W, col = 0x5d8038, droop = -.9) => { for (let i = 0; i < count; i++) m.sheet(2, n(5, 2), petal(L, W, { rise: droop, curl: -.5, shape: 'lance' }), grad(C(col), C(col), C(0x86a552)), () => .15, mat(V(0, y, 0), 0, i / count * TAU + r.range(-.1, .1))); };
  if (id === 'dandelion') {
    perch = R * .40;
    m.blob(n(16, 6), n(8, 3), V(R * .36, R * .34, R * .36), C(0x6d8f3e), .1, mat(V(0, -R * .10, 0)));
    sepals(-R * .28, n(14, 6), R * .55, R * .13, 0x64863a, -1.15);
    const N = n(210, 34);
    for (let i = 0; i < N; i++) { const t = Math.sqrt((i + .5) / N), a = i * GA, L = R * lerp(.42, 1.0, Math.pow(t, .8)) * r.range(.92, 1.06), W = R * lerp(.07, .118, t) * (q < .6 ? 1.9 : 1), rise = lerp(1.45, .12, Math.pow(t, 1.15)) + r.gauss(0, .05);
      const c0 = C(0xf5ac00), c1 = C(0xffd21a).lerp(C(0xffb800), (1 - t) * .7), c2 = C(0xffee5a); m.sheet(n(4, 1), n(7, 2), petal(L, W, { rise, curl: .35 + t * .25, cup: .25, shape: 'strap', notch: q > .6 ? .06 : 0 }), grad(c0, c1, c2), uvTip(.05, .95, .5 - .3 * (1 - t)), mat(V(Math.sin(a) * R * .20 * t, R * .20 * (1 - t * t), Math.cos(a) * R * .20 * t), 0, a)); }
    if (q > .4) for (let i = 0; i < n(46); i++) { const t = Math.sqrt(i / 46) * .62, a = i * GA, x = Math.sin(a) * R * t * .55, z = Math.cos(a) * R * t * .55, y = R * .2; m.tube([V(x, y, z), V(x * 1.1, y + R * .2, z * 1.1), V(x * 1.35 + r.gauss(0, .06), y + R * .32, z * 1.35)], () => R * .011, 3, C(0xffb700), .1); }
  } else if (id === 'sunflower' || id === 'aster' || id === 'daisy') {
    const sun = id === 'sunflower', das = id === 'daisy', dr = R * (sun ? .46 : das ? .30 : .24); perch = dr * (sun ? .20 : .52);
    const pal = sun ? [C(0xd97800), C(0xffb208), C(0xffd034)] : das ? [C(0xe8ead8), C(0xffffff), C(0xffffff)] : [C(0x6a45b0), C(0x9873dc), C(0xc0a5f2)];
    const layers = sun ? [[n(21, 13), 1, .10], [n(20, 0), .88, .34]] : das ? [[n(26, 12), 1, .10]] : [[n(38, 14), 1, .10], [n(24, 0), .90, .26]];
    layers.forEach(([cnt, k, rise], li) => { for (let i = 0; i < cnt; i++) { const a = (i + li * .5) / cnt * TAU + r.gauss(0, .025), L = (R - dr * .82) * k * r.range(.90, 1.08), W = R * (sun ? .27 : das ? .155 : .098) * (q < .6 ? 1.35 : 1); m.sheet(n(6, 2), n(9, 3), petal(L, W, { rise: rise + r.gauss(0, .07), curl: r.range(.15, .5), cup: .22, shape: 'lance', ph: i, ruffle: sun ? .012 : 0 }), grad(pal[0], pal[1], pal[2], .4), uvTip(.04, .95, sun ? .5 : .35), mat(V(Math.sin(a) * dr * .82, 0, Math.cos(a) * dr * .82), 0, a)); } });
    const dome = sun ? .18 : .52, D = t => dr * dome * Math.sqrt(Math.max(0, 1 - t * t));
    m.sheet(n(28, 10), n(8, 3), (u, v) => V(-Math.sin(u * TAU) * dr * v, D(v) - dr * .05, -Math.cos(u * TAU) * dr * v), (u, v) => sun ? C(0x3a2208).lerp(C(0x6b3d0c), v) : C(0xb87a08), () => .04);
    const F = n(sun ? 420 : das ? 170 : 90, sun ? 60 : 24);                                     // 斐波那契管状花
    for (let i = 0; i < F; i++) { const t = Math.sqrt((i + .5) / F), a = i * GA, s = dr * (sun ? .058 : das ? .095 : .125) * (q < .6 ? 2 : 1), o = V(Math.sin(a) * dr * t * .97, D(t * .97), Math.cos(a) * dr * t * .97), op = sun ? smoothstep(.42, .72, t) : smoothstep(.3, .7, t); const c = sun ? C(0x4d2f0c).lerp(C(0xe39a14), op) : C(0xd9a512).lerp(C(0xffd23a), op); m.blob(q > .6 ? 5 : 4, q > .6 ? 3 : 2, V(s, s * (1.1 + op * .9), s), c, .06, mat(o, t * .5, a)); }
    m.blob(n(18, 7), n(6, 3), V(dr * 1.02, dr * .42, dr * 1.02), C(0x55762f), .1, mat(V(0, -dr * .26, 0)));
    sepals(-dr * .14, sun ? n(22, 9) : n(16, 7), dr * (sun ? 1.2 : .9), dr * (sun ? .38 : .24), 0x527431, -.35);
  } else if (id === 'cornflower') {
    perch = R * .42;
    for (let i = 0; i < n(11, 7); i++) { const a = i / n(11, 7) * TAU; for (let k = -2; k <= 2; k++) m.sheet(n(3, 1), n(6, 3), petal(R * r.range(.86, 1.02), R * .17, { rise: .62 + Math.abs(k) * -.05, curl: .85, shape: 'lance' }), grad(C(0x1c2fa0), C(0x3358e8), C(0x6d92ff)), () => .8, mat(V(0, 0, 0), 0, a + k * .10)); }
    for (let i = 0; i < n(26, 10); i++) { const t = Math.sqrt(i / 26) * .32, a = i * GA; m.tube([V(0, 0, 0), V(Math.sin(a) * R * t * .7, R * .34, Math.cos(a) * R * t * .7), V(Math.sin(a) * R * t * 1.4, R * .56, Math.cos(a) * R * t * 1.4)], v => R * .022 * (1 + v), 4, C(0x5a2f9a), .5); }
    m.blob(n(14, 6), n(8, 4), V(R * .24, R * .32, R * .24), (u, v) => C(0x5d7a40).lerp(C(0x2f3a1c), Math.abs(Math.sin(u * 30) * Math.sin(v * 16)) * .5), .1, mat(V(0, -R * .24, 0)));
  } else if (id === 'poppy') {
    perch = R * .24;
    for (let i = 0; i < 4; i++) { const o = i % 2; m.sheet(n(18, 6), n(14, 5), petal(R * (o ? 1.02 : .92), R * 1.75, { rise: o ? .62 : .80, curl: .55, cup: .16, ruffle: .055, ph: i * 2.3 }), (u, v) => { const c = C(0xb80a02).lerp(C(0xf5300c), smoothstep(.1, .8, v)); return c.lerp(C(0x0d0206), (1 - smoothstep(.12, .26, v + Math.abs(u - .5) * .22)) * .95); }, uvTip(.02, .5, .3), mat(V(0, 0, 0), 0, i * Math.PI / 2 + r.gauss(0, .06))); }
    m.blob(n(14, 7), n(8, 4), V(R * .13, R * .17, R * .13), C(0x7f9a55), .3, mat(V(0, R * .15, 0)));
    m.sheet(n(20, 9), 2, (u, v) => V(-Math.sin(u * TAU) * R * .145 * v, R * .30 + (Math.cos(u * TAU * 10) * .02 - .03) * R * v, -Math.cos(u * TAU) * R * .145 * v), (u) => Math.cos(u * TAU * 10) > .2 ? C(0x2c1a22) : C(0x9bb06a), () => .1);
    for (let i = 0; i < n(56, 12); i++) { const a = i * GA, k = r.range(.20, .34), y = r.range(.16, .32), e = V(Math.sin(a) * R * k, R * y, Math.cos(a) * R * k); m.tube([V(Math.sin(a) * R * .08, 0, Math.cos(a) * R * .08), e], () => R * .008, 3, C(0x2a1420), .1); m.blob(5, 3, V(R * .020, R * .034, R * .020), C(0x3a2c4a), .3, mat(e, 0, a)); }
  } else if (id === 'clover') {
    perch = R * 1.36;
    const N = n(92, 26);
    for (let i = 0; i < N; i++) { const t = (i + .5) / N, y = 1 - t * 1.62, a = i * GA, s = Math.sqrt(Math.max(0, 1 - y * y)), d = V(Math.sin(a) * s, y, Math.cos(a) * s).normalize(), L = R * r.range(.55, .68), old = smoothstep(.62, 1, t);
      const M = new THREE.Matrix4().compose(d.clone().multiplyScalar(R * .46).add(V(0, R * .60, 0)), new THREE.Quaternion().setFromUnitVectors(V(0, 0, 1), d.clone().add(V(0, old * -.9 + .15, 0)).normalize()), V(1, 1, 1));
      const c0 = C(0xc9dca0).lerp(C(0xb58f6a), old), c1 = C(0xffffff).lerp(C(0xe6c2b4), old * .8 + (r.next() < .3 ? .2 : 0));
      m.sheet(n(6, 3), n(6, 2), petal(L, R * .24, { rise: .10, curl: -.35, cup: 1.1, shape: 'heart' }), grad(c0, c1, c1), uvTip(.1, .7, .4), M); if (q > .5) m.sheet(3, 4, petal(L * .72, R * .16, { rise: -.12, curl: .3, cup: 1.2, shape: 'lance' }), grad(c0, c1, C(0xfff2ee)), () => .5, M); }
  } else if (id === 'rape') {
    perch = R * 1.55; const G0 = C(0x7fa044);
    m.tube([V(0, -R * .4, 0), V(0, R * .6, 0), V(0, R * 1.5, 0)], t => R * lerp(.075, .035, t), n(7, 4), G0);
    const F = n(24, 11);
    for (let i = 0; i < F; i++) { const t = i / F, a = i * GA, y = R * lerp(.02, 1.42, t), out = R * lerp(1.05, .30, Math.pow(t, .85)), e = V(Math.sin(a) * out, y + R * .22, Math.cos(a) * out);
      if (q > .35) m.tube([V(0, y - R * .15, 0), V(e.x * .5, e.y - R * .16, e.z * .5), e], () => R * .022, 3, G0);
      if (t > .70) { m.blob(n(12, 5), n(9, 4), V(R * .085, R * .13, R * .085), C(0xb7c94a), .3, mat(e, .4, a)); continue; }
      const M0 = mat(e, lerp(.95, .25, t), a, 0), s = R * r.range(.40, .47);
      for (let k = 0; k < 4; k++) m.sheet(n(5, 2), n(6, 2), petal(s, s * .82, { rise: .55, curl: .95, cup: .05, shape: 'round' }), grad(C(0xd9c21a), C(0xffe11e), C(0xfff04a)), uvTip(.05, .95, .42), M0.clone().multiply(mat(V(0, 0, 0), 0, k * Math.PI / 2 + .4)));
      if (q > .5) for (let k = 0; k < 6; k++) { const b = k / 6 * TAU, p = V(Math.sin(b) * s * .16, s * .34, Math.cos(b) * s * .16); m.blob(4, 3, V(s * .045, s * .085, s * .045), C(0xf0c000), .08, M0.clone().multiply(mat(p))); }
      m.blob(5, 4, V(s * .055, s * .20, s * .055), C(0xa9c24a), .1, M0.clone().multiply(mat(V(0, s * .2, 0)))); }
  } else if (id === 'lavender') {
    perch = R * 6.1; const wh = n(9, 5);
    m.tube([V(0, -R, 0), V(0, R * 3, 0), V(0, R * 6, 0)], t => R * lerp(.10, .05, t), n(6, 4), C(0x7f9468));
    for (let w = 0; w < wh; w++) { const t = w / (wh - 1), y = R * lerp(0, 5.6, Math.pow(t, .92)), cnt = n(9, 5), k = lerp(1, .55, t * t);
      for (let i = 0; i < cnt; i++) { const a = i / cnt * TAU + w * .7, o = V(Math.sin(a) * R * .42 * k, y, Math.cos(a) * R * .42 * k), M = mat(o, -.95 + r.gauss(0, .12) + 1.57 * .35, a); m.blob(n(7, 4), n(5, 3), V(R * .15 * k, R * .36 * k, R * .15 * k), (u, v) => C(0x4a3688).lerp(C(0x7a62bc), v), .35, mat(o, .75, a));
        if (r.next() < .72 && q > .4) { const tip = V(Math.sin(a) * R * .80 * k, y + R * .30 * k, Math.cos(a) * R * .80 * k), MM = mat(tip, .8, a); for (let p = 0; p < 5; p++) m.sheet(2, 3, petal(R * .28 * k, R * .24 * k, { rise: .35, curl: .5 }), grad(C(0x6d4fc4), C(0xa58af0), C(0xc6b2ff)), () => .75, MM.clone().multiply(mat(V(0, 0, 0), 0, p / 5 * TAU))); } } }
  } else {   // apple
    perch = R * .22;
    for (let i = 0; i < 5; i++) m.sheet(n(10, 4), n(10, 4), petal(R * r.range(.94, 1.04), R * .98, { rise: .62, curl: .60, cup: .20, ruffle: .02, ph: i }), (u, v) => C(0xf4a8bb).lerp(C(0xffffff), smoothstep(.0, .55, v)).lerp(C(0xffc9d6), smoothstep(.75, 1, v) * .55), uvTip(.05, .7, .35), mat(V(0, 0, 0), 0, i / 5 * TAU));
    for (let i = 0; i < n(20, 6); i++) { const a = i / n(20, 6) * TAU + r.gauss(0, .1), k = r.range(.12, .34), h = r.range(.28, .46), e = V(Math.sin(a) * R * k, R * h, Math.cos(a) * R * k); m.tube([V(Math.sin(a) * R * .05, 0, Math.cos(a) * R * .05), e], () => R * .011, 3, C(0xf8f3e0), .4); m.blob(5, 4, V(R * .030, R * .044, R * .030), C(0xf3c93a), .08, mat(e, .4, a)); }
    m.blob(n(8, 5), 4, V(R * .11, R * .10, R * .11), C(0x9ab85a), .1); sepals(-R * .05, 5, R * .45, R * .18, 0x7a9a48, .1);
  }
  return { geo: m.geometry(), perch };
}

/* ================= 茎叶（单位高度 1，顶端在 y=1；径向尺寸按 H 归一） ================= */
export function buildStem(id, H, q = 1) {
  const m = new Mesher(), r = new RNG(id.length * 77 + 3), n = (h, l = 1) => Math.max(l, Math.round(h * q));
  const g0 = C(0x4a6b28), g1 = C(0x7a9a45), hair = id === 'poppy' || id === 'sunflower';
  const rad = { dandelion: .017, clover: .013, rape: .0095, lavender: .0075, sunflower: .0105, aster: .0085, daisy: .0095, cornflower: .0075, poppy: .0072, apple: .02 }[id] || .01;
  m.tube([V(0, -.02, 0), V(.012, .35, -.01), V(-.010, .7, .008), V(0, 1, 0)], t => rad * lerp(1.15, .75, t), n(8, 4), (u, t) => g0.clone().lerp(id === 'dandelion' ? C(0x9a9a62) : g1, t * .7));
  const leaf = (y, L, W, a, rise, curl, o = {}) => m.sheet(n(o.lobe ? 14 : 6, 2), n(o.lobe ? 22 : 9, 3), (() => { const f = petal(L, W, { rise, curl, cup: o.heart ? .10 : -.12, shape: o.heart ? 'heart' : 'lance', ruffle: o.heart ? .012 : 0 }); return (u, v) => { const s = Math.abs(u * 2 - 1); let vv = v; const p = f(u, vv); if (o.lobe) { const k = 1 - .72 * Math.pow(Math.abs(Math.sin(v * Math.PI * o.lobe)), 1.4) * smoothstep(.95, .45, v); p.x *= k; } return p; }; })(), (u, v) => { const mid = 1 - smoothstep(0, .10, Math.abs(u - .5)); return g0.clone().lerp(g1, .25 + .5 * v).lerp(C(0xb4c98a), mid * .55); }, () => .12, mat(V(0, y, 0), 0, a));
  if (id === 'dandelion' || id === 'daisy') { const N = n(id === 'daisy' ? 9 : 8, 4); for (let i = 0; i < N; i++) leaf(0, r.range(.55, .92) * (id === 'daisy' ? .5 : 1), id === 'daisy' ? .13 : .24, i * GA + r.gauss(0, .2), r.range(.5, 1.0), r.range(.9, 1.5), id === 'dandelion' && q > .5 ? { lobe: 5 } : {}); }
  else if (id === 'clover') { for (let i = 0; i < n(6, 3); i++) { const a = i * GA + 1, h = r.range(.45, .85), d = r.range(.16, .40), e = V(Math.sin(a) * d, h, Math.cos(a) * d); m.tube([V(0, 0, 0), V(e.x * .5, h * .6, e.z * .5), e], () => .010, 4, g1);
    for (let k = 0; k < 3; k++) m.sheet(n(8, 3), n(7, 3), petal(.21, .19, { rise: .28, curl: .35, cup: -.1, shape: 'heart', notch: .10 }), (u, v) => { const s = Math.abs(u - .5), ch = Math.exp(-Math.pow((v - .52 + s * .5) / .055, 2)); return g0.clone().lerp(g1, v * .5).lerp(C(0xc4d8a4), ch * .75); }, () => .12, mat(e, 0, a + k / 3 * TAU)); } }
  else if (id === 'sunflower') for (let i = 0; i < n(9, 5); i++) leaf(.10 + i * .083, r.range(.20, .28), r.range(.19, .25), i * GA, .62, r.range(.7, 1.1), { heart: 1 });
  else if (id === 'poppy') for (let i = 0; i < n(5, 3); i++) leaf(.02 + i * .05, .34, .12, i * GA, .8, 1.1, q > .5 ? { lobe: 6 } : {});
  else if (id === 'rape') { for (let i = 0; i < n(8, 4); i++) leaf(.06 + i * .10, lerp(.36, .16, i / 8), lerp(.15, .06, i / 8), i * GA, .75, .9); }
  else if (id !== 'apple') for (let i = 0; i < n(id === 'lavender' ? 12 : 9, 4); i++) leaf(.03 + i * (id === 'lavender' ? .035 : .085), r.range(.18, .28), id === 'aster' ? .055 : .028, i * GA, 1.0, .7);
  return m.geometry();
}
