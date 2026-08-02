/* ============================================================
 * 程序化蜜蜂建模
 *
 * 按真实解剖结构分件构建，坐标系约定：
 *   +Z = 头部朝向（前）   +Y = 背方（上）   +X = 右侧
 *   原点位于胸部中心（飞行时的自然转动中心）
 *
 * 结构：头（复眼 / 单眼 / 肘状触角 / 上颚 / 喙）
 *       胸（绒毛 / 三对足 / 两对翅）— 腹柄 — 腹部（背板环带 / 螫针）
 * 工蜂体长 13 mm、前翅 9.5 mm、腹部 5 节可见背板，
 * 蜂王腹部特别长，雄蜂复眼在头顶相接 —— 三型的比例差异按实测数据设定。
 * ============================================================ */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { COLORS } from '../core/config.js';
import { rng, TAU } from '../core/util.js';

const _v = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _m = new THREE.Matrix4();
const ZP = new THREE.Vector3(0, 0, 1);

/* ---------------- 基础工具 ---------------- */

function paint(geo, color, fn) {
  const c = new THREE.Color(color);
  const pos = geo.attributes.position;
  const arr = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    let col = c;
    if (fn) col = fn(pos.getX(i), pos.getY(i), pos.getZ(i)) || c;
    arr[i * 3] = col.r; arr[i * 3 + 1] = col.g; arr[i * 3 + 2] = col.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  if (!geo.attributes.uv) {
    geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(pos.count * 2), 2));
  }
  return geo;
}

/** 沿 +Z 从 0 延伸到 len 的锥形节段 */
function seg(r1, r2, len, sides = 6) {
  const g = new THREE.CylinderGeometry(r2, r1, len, sides, 1, false);
  g.rotateX(Math.PI / 2);
  g.translate(0, 0, len / 2);
  return g;
}

function ellipsoid(rx, ry, rz, w = 12, h = 8) {
  const g = new THREE.SphereGeometry(1, w, h);
  g.scale(rx, ry, rz);
  return g;
}

/** 把 +Z 旋到指定方向的四元数 */
function dirQuat(dx, dy, dz) {
  _v.set(dx, dy, dz).normalize();
  return new THREE.Quaternion().setFromUnitVectors(ZP, _v);
}

/**
 * 逐节指定方向的肢体链（比逐关节角度直观得多）
 * segments: [{dir:[x,y,z], len, r1, r2, color, flat?:[sx,sy]}]
 */
function limb(base, segments) {
  const out = [];
  const p = new THREE.Vector3(base[0], base[1], base[2]);
  for (const s of segments) {
    const q = dirQuat(s.dir[0], s.dir[1], s.dir[2]);
    const g = seg(s.r1, s.r2, s.len, s.sides || 5);
    if (s.flat) g.scale(s.flat[0], s.flat[1], 1);
    _m.compose(p, q, new THREE.Vector3(1, 1, 1));
    g.applyMatrix4(_m);
    out.push(paint(g, s.color));
    // 关节
    if (s.joint !== false) {
      const j = ellipsoid(s.r2 * 1.3, s.r2 * 1.3, s.r2 * 1.3, 5, 4);
      j.translate(p.x, p.y, p.z);
      out.push(paint(j, s.color));
    }
    _v.set(s.dir[0], s.dir[1], s.dir[2]).normalize().multiplyScalar(s.len);
    p.add(_v);
  }
  return out;
}

/* ---------------- 腹部：车削 + 叠瓦状背板环带 ---------------- */
function buildAbdomen(len, maxR, o = {}) {
  const {
    sides = 16, bands = 5, tipR = 0.12, blunt = false,
    dark = COLORS.chitinDark, light = COLORS.bandAmber, lightFront = COLORS.bandLight,
    darkRatio = 0.46
  } = o;

  const pts = [];
  const N = 24;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    // 纺锤形：腹柄端细 → 前 1/3 最饱满 → 末端收成钝尖
    const bulge = Math.sin(Math.pow(t, 0.58) * Math.PI * (blunt ? 0.86 : 0.97));
    const r = Math.max(tipR * maxR, maxR * (0.34 + 0.66 * bulge));
    pts.push(new THREE.Vector2(r, t * len));
  }
  const g = new THREE.LatheGeometry(pts, sides);
  g.rotateX(-Math.PI / 2);      // 车削轴 +Y → 指向 −Z（体后方）
  g.scale(1, 0.90, 1);          // 背腹略扁

  const cD = new THREE.Color(dark);
  const cL = new THREE.Color(light);
  const cF = new THREE.Color(lightFront);
  const tmp = new THREE.Color();
  paint(g, light, (x, y, z) => {
    const t = Math.min(0.999, Math.max(0, -z / len));
    const f = (t * bands) % 1;
    // 每节背板的后缘压着一圈深色几丁质，这就是蜜蜂的"黄黑环带"；
    // 且越靠腹末颜色越深，前两节最亮 —— 这是意蜂的典型体色。
    if (f > 1 - darkRatio) return cD;
    tmp.copy(t < 0.34 ? cF : cL).lerp(cD, Math.min(0.72, t * 0.85));
    return tmp;
  });
  return g;
}

/* ---------------- 翅 ---------------- */
function wingShape(len, chord, hind = false) {
  const s = new THREE.Shape();
  if (!hind) {
    s.moveTo(0, 0);
    s.bezierCurveTo(len * 0.22, chord * 0.40, len * 0.55, chord * 0.48, len * 0.80, chord * 0.42);
    s.bezierCurveTo(len * 0.95, chord * 0.38, len * 1.02, chord * 0.10, len * 0.99, -chord * 0.08);
    s.bezierCurveTo(len * 0.92, -chord * 0.34, len * 0.62, -chord * 0.50, len * 0.34, -chord * 0.46);
    s.bezierCurveTo(len * 0.18, -chord * 0.40, len * 0.05, -chord * 0.20, 0, 0);
  } else {
    s.moveTo(0, 0);
    s.bezierCurveTo(len * 0.25, chord * 0.38, len * 0.62, chord * 0.42, len * 0.90, chord * 0.26);
    s.bezierCurveTo(len * 1.0, chord * 0.14, len * 0.98, -chord * 0.16, len * 0.82, -chord * 0.30);
    s.bezierCurveTo(len * 0.56, -chord * 0.44, len * 0.2, -chord * 0.34, 0, 0);
  }
  const g = new THREE.ShapeGeometry(s, 12);
  g.computeBoundingBox();
  const bb = g.boundingBox;
  const pos = g.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (pos.getX(i) - bb.min.x) / (bb.max.x - bb.min.x || 1);
    uv[i * 2 + 1] = (pos.getY(i) - bb.min.y) / (bb.max.y - bb.min.y || 1);
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  // 翅面并非平板，沿翅展方向略有拱起
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) / len;
    pos.setZ(i, Math.sin(Math.max(0, x) * Math.PI) * chord * 0.09);
  }
  g.computeVertexNormals();
  // 摆正到"翅展沿 +X、翅弦沿 Z、翅面水平"的姿态
  g.rotateX(-Math.PI / 2);
  return g;
}

/** 把一枚翅按上反角 / 后掠角安放到某一侧 */
function placeWing(g, side, sweep, dihedral, base) {
  g.rotateY(sweep);        // 后掠：翅尖向体后偏转
  g.rotateZ(dihedral);     // 上反：翅尖抬起
  if (side < 0) g.scale(-1, 1, 1);
  g.translate(side * base[0], base[1], base[2]);
  return g;
}

/* ---------------- 三型参数 ---------------- */
const SPEC = {
  worker: {
    scale: 1.0,
    thorax: { rx: 0.40, ry: 0.38, rz: 0.48, z: 0.34 },
    head: { rx: 0.37, ry: 0.41, rz: 0.31, z: 1.02 },
    eye: { rx: 0.13, ry: 0.28, rz: 0.18, x: 0.31, y: 0.04, tilt: 0.26, yaw: 0.20 },
    abdomen: { len: 1.60, r: 0.44, z: -0.24, bands: 5 },
    wingFore: { len: 2.38, chord: 0.80 }, wingHind: { len: 1.42, chord: 0.52 },
    wingBase: [0.13, 0.42, 0.20],
    legR: 0.050, corbicula: true, sting: true, hair: 1.0,
    fuzz: 0x9a6f34, hairTop: 0xd4a960
  },
  queen: {
    scale: 1.10,
    thorax: { rx: 0.41, ry: 0.39, rz: 0.50, z: 0.34 },
    head: { rx: 0.36, ry: 0.40, rz: 0.30, z: 1.02 },
    eye: { rx: 0.12, ry: 0.25, rz: 0.17, x: 0.29, y: 0.04, tilt: 0.26, yaw: 0.20 },
    // 蜂王最显眼的特征：腹部长而尖，远远伸出翅膀之外
    abdomen: { len: 2.70, r: 0.39, z: -0.24, bands: 6 },
    wingFore: { len: 2.20, chord: 0.74 }, wingHind: { len: 1.30, chord: 0.48 },
    wingBase: [0.13, 0.43, 0.20],
    legR: 0.053, corbicula: false, sting: true, hair: 0.55,
    fuzz: 0x92561d, hairTop: 0xbe813a
  },
  drone: {
    scale: 1.08,
    thorax: { rx: 0.48, ry: 0.45, rz: 0.53, z: 0.34 },
    head: { rx: 0.41, ry: 0.43, rz: 0.34, z: 1.00 },
    // 雄蜂复眼极大，左右在头顶几乎相接
    eye: { rx: 0.21, ry: 0.39, rz: 0.29, x: 0.23, y: 0.13, tilt: 0.44, yaw: 0.08 },
    abdomen: { len: 1.66, r: 0.54, z: -0.24, bands: 5, blunt: true },
    wingFore: { len: 2.62, chord: 0.90 }, wingHind: { len: 1.56, chord: 0.58 },
    wingBase: [0.15, 0.46, 0.20],
    legR: 0.056, corbicula: false, sting: false, hair: 1.25,
    fuzz: 0x7d5a2c, hairTop: 0xa8834a
  }
};

/* ---------------- 足 ---------------- */
const LEG_POSE = {
  walk: {
    // 六足撑开抓住脾面：腿节外展下压、胫节垂直支撑、跗节平贴
    fore: [[0.78, -0.42, 0.52], [0.50, -0.86, 0.22], [0.26, -0.52, 0.74]],
    mid:  [[0.94, -0.34, 0.02], [0.58, -0.80, -0.06], [0.32, -0.46, -0.30]],
    hind: [[0.70, -0.40, -0.58], [0.46, -0.78, -0.42], [0.22, -0.48, -0.82]]
  },
  fly: {
    // 飞行时前中足收拢贴在体下，后足向后拖曳
    fore: [[0.44, -0.62, 0.30], [0.24, -0.42, -0.80], [0.10, -0.24, -0.94]],
    mid:  [[0.52, -0.56, -0.22], [0.26, -0.34, -0.88], [0.12, -0.18, -0.96]],
    hind: [[0.46, -0.40, -0.72], [0.30, -0.48, -0.82], [0.18, -0.38, -0.90]]
  }
};

function buildLegs(spec, pose) {
  const out = [];
  const r = spec.legR;
  const cD = COLORS.chitinDark, cM = COLORS.chitinMid;
  const P = LEG_POSE[pose];
  const attach = {
    fore: [0.24, -0.26, 0.62], mid: [0.28, -0.30, 0.28], hind: [0.26, -0.28, -0.06]
  };
  const lens = { fore: [0.36, 0.40, 0.28], mid: [0.38, 0.44, 0.30], hind: [0.42, 0.52, 0.36] };

  for (const name of ['fore', 'mid', 'hind']) {
    for (const side of [-1, 1]) {
      const dirs = P[name];
      const L = lens[name];
      const a = attach[name];
      const isCorb = name === 'hind' && spec.corbicula;
      out.push(...limb([side * a[0], a[1], a[2]], [
        { dir: [dirs[0][0] * side, dirs[0][1], dirs[0][2]], len: L[0], r1: r * 1.4, r2: r * 1.05, color: cM },
        // 后足胫节外侧凹陷成"花粉筐"，因此明显扁宽
        { dir: [dirs[1][0] * side, dirs[1][1], dirs[1][2]], len: L[1], r1: r * 1.05, r2: r * 0.92, color: cD,
          flat: isCorb ? [1.85, 0.68] : null },
        { dir: [dirs[2][0] * side, dirs[2][1], dirs[2][2]], len: L[2], r1: r * 0.78, r2: r * 0.34, color: cD, joint: false }
      ]));
    }
  }
  return out;
}

/* ---------------- 头 ---------------- */
function buildHead(spec) {
  const out = [];
  const h = spec.head, e = spec.eye;
  const head = ellipsoid(h.rx, h.ry, h.rz, 12, 9);
  head.translate(0, 0, h.z);
  out.push(paint(head, 0x2e2115));

  // 颜面绒毛
  const face = ellipsoid(h.rx * 0.66, h.ry * 0.5, h.rz * 0.42, 8, 6);
  face.translate(0, -0.10, h.z + h.rz * 0.52);
  out.push(paint(face, 0x6d5330));

  // 复眼：狭长、沿头两侧竖立
  for (const side of [-1, 1]) {
    const eye = ellipsoid(e.rx, e.ry, e.rz, 10, 8);
    eye.rotateZ(side * e.tilt);
    eye.rotateY(side * -e.yaw);
    eye.translate(side * e.x, e.y, h.z + 0.02);
    out.push(paint(eye, COLORS.eye));
  }

  // 头顶三只单眼，呈三角形排列（感知光强与偏振，用于导航）
  for (const o of [[0, 0.02], [-0.10, -0.04], [0.10, -0.04]]) {
    const oc = ellipsoid(0.038, 0.038, 0.038, 5, 4);
    oc.translate(o[0], h.ry * 0.86, h.z + o[1]);
    out.push(paint(oc, 0x0e0b08));
  }

  // 肘状触角：柄节前伸，鞭节折向前下方（蜜蜂最重要的嗅觉与触觉器官）
  for (const side of [-1, 1]) {
    out.push(...limb([side * 0.11, -0.06, h.z + h.rz * 0.62], [
      { dir: [side * 0.30, -0.06, 0.95], len: 0.26, r1: 0.042, r2: 0.036, color: 0x241a10 },
      { dir: [side * 0.46, -0.42, 0.78], len: 0.40, r1: 0.034, r2: 0.024, color: 0x1c1409, joint: false }
    ]));
  }

  // 上颚：一对匙状颚，用来咀嚼花粉、造脾、咬开蜡盖
  for (const side of [-1, 1]) {
    out.push(...limb([side * 0.11, -h.ry * 0.55, h.z + h.rz * 0.42], [
      { dir: [side * 0.42, -0.72, 0.55], len: 0.18, r1: 0.055, r2: 0.028, color: 0x3a2a18, joint: false }
    ]));
  }
  // 喙（中舌）：静止时折在头下
  out.push(...limb([0, -h.ry * 0.72, h.z + h.rz * 0.30], [
    { dir: [0, -0.88, 0.48], len: 0.30, r1: 0.040, r2: 0.012, color: 0x503722, joint: false }
  ]));

  return out;
}

/* ---------------- 绒毛 ----------------
 * 蜜蜂周身覆盖着分叉的绒毛，正是这些毛把花粉静电吸附住 ——
 * 它们既是蜜蜂"毛茸茸"外观的来源，也是蜜蜂能替植物传粉的关键。
 */
function hairTufts(count, rx, ry, rz, cz, colorRoot, colorTip, lenScale = 1) {
  const out = [];
  for (let i = 0; i < count; i++) {
    // 球面上的准均匀分布
    const u = 1 - 2 * (i + 0.5) / count;
    const a = i * 2.39996;
    const s = Math.sqrt(Math.max(0, 1 - u * u));
    const nx = Math.cos(a) * s, ny = u, nz = Math.sin(a) * s;
    const px = nx * rx, py = ny * ry, pz = nz * rz + cz;
    const len = (0.075 + rng.next() * 0.085) * lenScale;
    const jx = nx + rng.range(-0.3, 0.3);
    const jy = ny + rng.range(-0.2, 0.35);
    const jz = nz + rng.range(-0.3, 0.3);
    const g = seg(0.013, 0.003, len, 3);
    _m.compose(new THREE.Vector3(px, py, pz), dirQuat(jx, jy, jz), new THREE.Vector3(1, 1, 1));
    g.applyMatrix4(_m);
    const c = new THREE.Color(colorRoot).lerp(new THREE.Color(colorTip), 0.35 + rng.next() * 0.5);
    out.push(paint(g, c));
  }
  return out;
}

/* ---------------- 胸 ---------------- */
function buildThorax(spec) {
  const out = [];
  const t = spec.thorax;
  const core = ellipsoid(t.rx, t.ry, t.rz, 14, 10);
  core.translate(0, 0, t.z);
  out.push(paint(core, spec.fuzz));

  // 绒毛层：外扩一圈、表面带随机起伏，塑造毛茸茸的轮廓
  const fuzz = new THREE.SphereGeometry(1, 15, 11);
  const p = fuzz.attributes.position;
  for (let i = 0; i < p.count; i++) {
    _v.fromBufferAttribute(p, i);
    _v.multiplyScalar(1 + (rng.next() - 0.5) * 0.15);
    p.setXYZ(i, _v.x, _v.y, _v.z);
  }
  fuzz.computeVertexNormals();
  fuzz.scale(t.rx * 1.06, t.ry * 1.08, t.rz * 1.03);
  fuzz.translate(0, 0.01, t.z);
  out.push(paint(fuzz, spec.fuzz, (x, y) => (y > 0.08 ? new THREE.Color(spec.hairTop) : null)));

  // 竖起的绒毛
  if (spec.hair > 0) {
    out.push(...hairTufts(30, t.rx * 1.05, t.ry * 1.07, t.rz * 1.02, t.z,
      spec.fuzz, spec.hairTop, spec.hair));
  }

  // 小盾片：胸背后缘一块光亮的深色骨板
  const scut = ellipsoid(t.rx * 0.48, t.ry * 0.30, t.rz * 0.22, 8, 6);
  scut.translate(0, t.ry * 0.46, t.z - t.rz * 0.72);
  out.push(paint(scut, 0x33240f));

  // 腹柄：胸腹之间的细腰
  const pet = seg(0.17, 0.13, 0.22, 7);
  pet.rotateY(Math.PI);
  pet.translate(0, -0.04, t.z - t.rz * 0.80);
  out.push(paint(pet, COLORS.chitinDark));

  return out;
}

/* ---------------- 整只蜜蜂 ---------------- */
export function buildBeeGeometry(caste = 'worker', pose = 'fly') {
  const spec = SPEC[caste];
  const body = [];

  body.push(...buildThorax(spec));
  body.push(...buildHead(spec));
  body.push(...buildLegs(spec, pose));

  const ab = spec.abdomen;
  const abg = buildAbdomen(ab.len, ab.r, {
    bands: ab.bands, blunt: ab.blunt,
    dark: caste === 'drone' ? 0x2a1f13 : COLORS.chitinDark,
    light: caste === 'queen' ? COLORS.queenBody : COLORS.bandAmber,
    lightFront: caste === 'queen' ? 0xc4762b : COLORS.bandLight,
    darkRatio: caste === 'drone' ? 0.54 : 0.44,
    tipR: ab.blunt ? 0.44 : 0.12
  });
  abg.translate(0, -0.02, ab.z);
  body.push(abg);

  // 腹部前两节背面覆着一层浓密的绒毛
  const abFuzz = ellipsoid(ab.r * 0.80, ab.r * 0.58, ab.len * 0.15, 9, 6);
  abFuzz.translate(0, ab.r * 0.32, ab.z - ab.len * 0.13);
  body.push(paint(abFuzz, spec.fuzz));
  if (spec.hair > 0) {
    body.push(...hairTufts(14, ab.r * 0.9, ab.r * 0.78, ab.len * 0.26,
      ab.z - ab.len * 0.20, spec.fuzz, spec.hairTop, spec.hair * 0.75));
  }

  if (spec.sting) {
    const st = seg(0.045, 0.006, caste === 'queen' ? 0.22 : 0.16, 4);
    st.rotateY(Math.PI);
    st.rotateX(-0.30);
    st.translate(0, -0.05, ab.z - ab.len + 0.02);
    body.push(paint(st, 0x1d1409));
  }

  // 翅：飞行姿展开，步行姿平覆在腹背上
  const wings = [];
  const wf = spec.wingFore, wh = spec.wingHind, wb = spec.wingBase;
  for (const side of [-1, 1]) {
    if (pose === 'fly') {
      wings.push(placeWing(wingShape(wf.len, wf.chord, false), side, 0.20, 0.13, wb));
      wings.push(placeWing(wingShape(wh.len, wh.chord, true), side, 0.52, 0.06,
        [wb[0] * 0.9, wb[1] - 0.03, wb[2] - 0.24]));
    } else {
      // 收拢：两翅向后叠在腹部上方，翅端刚好盖到腹末
      wings.push(placeWing(wingShape(wf.len, wf.chord, false), side, 1.42, 0.02,
        [wb[0] * 0.55, wb[1] + 0.02, wb[2]]));
      wings.push(placeWing(wingShape(wh.len, wh.chord, true), side, 1.50, 0.0,
        [wb[0] * 0.42, wb[1] - 0.01, wb[2] - 0.12]));
    }
  }
  for (const w of wings) paint(w, 0xffffff);

  const bodyGeo = mergeGeometries(body, false);
  const wingGeo = mergeGeometries(wings, false);
  const s = spec.scale;
  bodyGeo.scale(s, s, s); wingGeo.scale(s, s, s);
  bodyGeo.computeVertexNormals();
  bodyGeo.computeBoundingSphere(); wingGeo.computeBoundingSphere();
  for (const g of body) g.dispose();
  for (const g of wings) g.dispose();
  return { body: bodyGeo, wings: wingGeo };
}

/* ---------------- 振翅残影 ----------------
 * 蜜蜂翅频约 230 Hz，任何屏幕都无法呈现单次振动，
 * 真实照片里看到的是一片扇形残影，这里用几层低透明度的翅形叠加来还原。
 */
export function buildWingBlurGeometry(caste = 'worker') {
  const spec = SPEC[caste];
  const parts = [];
  const wf = spec.wingFore, wb = spec.wingBase;
  for (const side of [-1, 1]) {
    for (const a of [-0.55, -0.30, -0.06, 0.20, 0.46]) {
      const g = wingShape(wf.len * (1 + Math.abs(a) * 0.02), wf.chord * 1.05, false);
      parts.push(placeWing(g, side, 0.18, a, wb));
    }
  }
  for (const p of parts) paint(p, 0xffffff);
  const merged = mergeGeometries(parts, false);
  merged.scale(spec.scale, spec.scale, spec.scale);
  for (const g of parts) g.dispose();
  return merged;
}

/* ---------------- 花粉团 ----------------
 * 工蜂用后足胫节外侧的凹陷（花粉筐）把花粉压成团带回，
 * 满载时两侧各约 9 mg。颜色随粉源植物而异 —— 养蜂人正是据此辨认蜜蜂去过哪里。
 */
export function buildPollenLoadGeometry() {
  const g = new THREE.SphereGeometry(1, 9, 7);
  g.scale(0.95, 1.0, 1.45);
  paint(g, 0xffffff);
  return g;
}
export const POLLEN_SLOTS = [
  { x: 0.50, y: -0.52, z: -0.62 },
  { x: -0.50, y: -0.52, z: -0.62 }
];

/* ---------------- 幼虫 / 卵 ---------------- */
export function buildLarvaGeometry() {
  // C 形弯曲、分节，蜷在巢房底部
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.32, -0.12, 0), new THREE.Vector3(-0.15, 0.13, 0),
    new THREE.Vector3(0.13, 0.14, 0), new THREE.Vector3(0.30, -0.10, 0),
    new THREE.Vector3(0.17, -0.28, 0)
  ]);
  const g = new THREE.TubeGeometry(curve, 16, 0.16, 7, false);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    _v.fromBufferAttribute(p, i);
    const s = 1 + Math.sin(i * 0.85) * 0.06;
    p.setXYZ(i, _v.x * s, _v.y * s, _v.z * s);
  }
  g.computeVertexNormals();
  paint(g, COLORS.larva);
  return g;
}

export function buildEggGeometry() {
  const g = new THREE.CapsuleGeometry(0.05, 0.17, 3, 6);
  g.rotateX(Math.PI / 2);
  paint(g, COLORS.egg);
  return g;
}

/* ---------------- 材质 ---------------- */
export function makeBeeMaterials(wingTex, fuzzTex) {
  const bodyMat = new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.85, metalness: 0.02,
    bumpMap: fuzzTex, bumpScale: 0.12
  });
  const wingMat = new THREE.MeshStandardMaterial({
    map: wingTex, transparent: true, opacity: 0.55, roughness: 0.15, metalness: 0,
    side: THREE.DoubleSide, depthWrite: false
  });
  return [bodyMat, wingMat];
}

export function makeWingBlurMaterial(wingTex) {
  return new THREE.MeshBasicMaterial({
    map: wingTex, transparent: true, opacity: 0.12, side: THREE.DoubleSide,
    depthWrite: false, color: 0xe6edf5
  });
}

export const BEE_SPEC = SPEC;
