/* ============================================================
 * 通用数学 / 随机工具
 * ============================================================ */

export const TAU = Math.PI * 2;
export const DEG = Math.PI / 180;

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const invLerp = (a, b, v) => (b === a ? 0 : (v - a) / (b - a));
export const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0 || 1e-9), 0, 1);
  return t * t * (3 - 2 * t);
};
/** 帧率无关的指数趋近 */
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));
/** 角度差归一到 [-PI, PI] */
export const wrapAngle = (a) => {
  a = (a + Math.PI) % TAU;
  if (a < 0) a += TAU;
  return a - Math.PI;
};

/** mulberry32：小巧、可复现的伪随机数发生器 */
export class RNG {
  constructor(seed = 0x9e3779b9) { this.s = seed >>> 0; }
  next() {
    this.s = (this.s + 0x6d2b79f5) >>> 0;
    let t = this.s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  range(a, b) { return a + this.next() * (b - a); }
  int(a, b) { return Math.floor(this.range(a, b + 1)); }
  pick(arr) { return arr[Math.floor(this.next() * arr.length)]; }
  chance(p) { return this.next() < p; }
  sign() { return this.next() < 0.5 ? -1 : 1; }
  /** Box–Muller 正态分布 */
  gauss(mu = 0, sigma = 1) {
    let u = 0, v = 0;
    while (u === 0) u = this.next();
    while (v === 0) v = this.next();
    return mu + sigma * Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v);
  }
  /** 单位圆内均匀取点 */
  inDisk() {
    const r = Math.sqrt(this.next()), a = this.next() * TAU;
    return [Math.cos(a) * r, Math.sin(a) * r];
  }
}

export const rng = new RNG(20260802);

/** 简易 2D 值噪声（用于地形起伏、风场） */
export function valueNoise2D(x, y, seed = 1337) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const h = (a, b) => {
    let n = (a * 374761393 + b * 668265263 + seed * 1274126177) | 0;
    n = (n ^ (n >>> 13)) * 1274126177;
    return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
  };
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  return lerp(
    lerp(h(xi, yi), h(xi + 1, yi), u),
    lerp(h(xi, yi + 1), h(xi + 1, yi + 1), u),
    v
  );
}

export function fbm2D(x, y, oct = 3, seed = 7) {
  let s = 0, a = 0.5, f = 1;
  for (let i = 0; i < oct; i++) { s += a * valueNoise2D(x * f, y * f, seed + i * 91); a *= 0.5; f *= 2; }
  return s;
}

/** 把 [0,1) 的时间转成 HH:MM */
export function formatClock(dayFrac) {
  const totalMin = Math.floor(dayFrac * 1440) % 1440;
  const h = Math.floor(totalMin / 60), m = totalMin % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

/** 数字紧凑显示 */
export function fmt(n, digits = 0) {
  if (!isFinite(n)) return '—';
  if (Math.abs(n) >= 1000 && digits === 0) return Math.round(n).toLocaleString('zh-CN');
  return n.toFixed(digits);
}
