/* ============================================================
 * 巢脾（comb）
 *
 * 真实结构：蜜蜂在中脊（midrib）两面各造一层六角形巢房，
 *   - 巢房呈"尖顶朝上"排列，左右两壁竖直 —— 这样才承得住蜜的重量；
 *   - 工蜂房对边距 5.2–5.4 mm，雄蜂房 6.2–6.4 mm（造在巢脾下缘与边缘）；
 *   - 王台是垂吊在脾下缘的花生状大房，开口朝下；
 *   - 巢脾自上梁向下、由中心向外扩建。
 * 巢内布局遵循真实的同心结构：中央球形子圈 → 花粉环 → 外围与上方的蜜圈。
 * ============================================================ */
import * as THREE from 'three';
import { HIVE, COLORS } from '../core/config.js';
import { rng, clamp } from '../core/util.js';
import { makeWaxTexture } from '../core/textures.js';
import { buildLarvaGeometry, buildEggGeometry } from '../bee/geometry.js';

export const CELL = {
  EMPTY: 0, DIRTY: 1, EGG: 2, LARVA: 3, CAPPED_BROOD: 4,
  NECTAR: 5, HONEY: 6, POLLEN: 7
};
export const BROOD_CASTE = { WORKER: 0, DRONE: 1 };

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _v = new THREE.Vector3();
const _sc = new THREE.Vector3();
const _c = new THREE.Color();

export class Comb {
  constructor(scene) {
    this.scene = scene;
    const pitch = HIVE.cellPitch;
    this.pitch = pitch;
    this.rowStep = pitch * Math.sqrt(3) / 2;
    this.cols = Math.floor(HIVE.combW / pitch);
    this.rows = Math.floor(HIVE.combH / this.rowStep);
    this.perFace = this.cols * this.rows;
    this.faces = HIVE.combCount * 2;
    this.total = this.perFace * this.faces;

    // ---- 巢房状态 ----
    this.content = new Uint8Array(this.total);
    this.amount = new Float32Array(this.total);    // 蜜/粉存量 g
    this.built = new Float32Array(this.total);     // 营造进度 0–1
    this.broodT = new Float32Array(this.total);    // 自产卵起的天数
    this.broodCaste = new Uint8Array(this.total);
    this.reserved = new Int16Array(this.total).fill(-1); // 占用该房的蜜蜂 id
    this.cellKind = new Uint8Array(this.total);    // 0 工蜂房 1 雄蜂房

    // ---- 预计算几何信息 ----
    this.px = new Float32Array(this.total);
    this.py = new Float32Array(this.total);
    this.pz = new Float32Array(this.total);
    this.nz = new Float32Array(this.total);        // 房口朝向（±1）
    this.nestDist = new Float32Array(this.total);  // 到子圈中心的距离（决定用途）
    this.heightRank = new Float32Array(this.total);

    const ox = HIVE.origin[0], oy = HIVE.origin[1], oz = HIVE.origin[2];
    const nestY = HIVE.combTop - HIVE.combH * 0.58;   // 子圈中心偏下（靠近巢门一侧）
    let idx = 0;
    for (let c = 0; c < HIVE.combCount; c++) {
      const zc = (c - (HIVE.combCount - 1) / 2) * HIVE.combSpacing;
      for (let f = 0; f < 2; f++) {
        const dir = f === 0 ? 1 : -1;
        const zCell = zc + dir * (HIVE.midribT / 2 + HIVE.cellDepth / 2);
        for (let j = 0; j < this.rows; j++) {
          for (let i = 0; i < this.cols; i++, idx++) {
            const offset = (j % 2) * pitch * 0.5;
            const x = (i - (this.cols - 1) / 2) * pitch + offset - pitch * 0.25;
            const y = HIVE.combTop - j * this.rowStep - this.rowStep * 0.5;
            this.px[idx] = ox + x;
            this.py[idx] = oy + y;
            this.pz[idx] = oz + zCell;
            this.nz[idx] = dir;
            const dz = zc * 1.35;   // 子圈跨脾呈球形，故 z 方向加权
            this.nestDist[idx] = Math.sqrt(x * x + (y - nestY) * (y - nestY) * 1.25 + dz * dz);
            this.heightRank[idx] = y;
            // 巢脾下缘与两侧边角造雄蜂房（更大）
            const edge = Math.abs(x) > HIVE.combW * 0.36 || y < HIVE.combTop - HIVE.combH * 0.82;
            this.cellKind[idx] = edge && rng.chance(0.55) ? 1 : 0;
          }
        }
      }
    }

    // 营造顺序：自上梁向下、由中心向外（真实自然脾正是这样长出来的）
    this.buildOrder = new Int32Array(this.total);
    const order = Array.from({ length: this.total }, (_, k) => k);
    order.sort((a, b) => {
      const ka = (HIVE.origin[1] + HIVE.combTop - this.py[a]) * 1.0 + Math.abs(this.px[a] - HIVE.origin[0]) * 0.55 + rng.next() * 1.6;
      const kb = (HIVE.origin[1] + HIVE.combTop - this.py[b]) * 1.0 + Math.abs(this.px[b] - HIVE.origin[0]) * 0.55 + rng.next() * 1.6;
      return ka - kb;
    });
    this.buildOrder.set(order);
    this.buildCursor = 0;

    // 排序索引：产卵/贮蜜/贮粉时快速挑房
    this.byNest = Int32Array.from(order).sort((a, b) => this.nestDist[a] - this.nestDist[b]);
    this.byHoney = Int32Array.from(order).sort((a, b) =>
      (this.nestDist[b] + (this.py[b] - HIVE.origin[1]) * 1.8) - (this.nestDist[a] + (this.py[a] - HIVE.origin[1]) * 1.8));

    this.queenCells = [];
    this.dirty = true;
    this.showContent = true;

    this._buildMeshes();
  }

  /* ---------------- 渲染资源 ---------------- */
  _buildMeshes() {
    const waxTex = makeWaxTexture();
    const R = this.pitch / Math.sqrt(3);   // 外接圆半径

    // 巢房壁：六棱管
    const wallGeo = new THREE.CylinderGeometry(R, R * 0.985, HIVE.cellDepth, 6, 1, true);
    wallGeo.rotateX(Math.PI / 2);
    wallGeo.rotateZ(Math.PI / 2);          // 顶点朝上、左右壁竖直
    // 颜色逐实例给出（instanceColor），几何体本身没有顶点色属性，
    // 所以这里不能开 vertexColors，否则着色器取到的是未定义的颜色。
    this.wallMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, roughness: 0.72, metalness: 0.0,
      map: waxTex, side: THREE.DoubleSide
    });
    this.walls = new THREE.InstancedMesh(wallGeo, this.wallMat, this.total);
    this.walls.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(this.total * 3).fill(1), 3);
    this.walls.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.walls.frustumCulled = false;
    this.walls.castShadow = false;
    this.walls.receiveShadow = true;

    // 巢房内容物：蜜/粉/封盖，用一个短的六棱柱表示
    const fillGeo = new THREE.CylinderGeometry(R * 0.92, R * 0.92, 1, 6, 1, false);
    fillGeo.rotateX(Math.PI / 2);
    fillGeo.rotateZ(Math.PI / 2);
    this.fillMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, roughness: 0.45, metalness: 0.0
    });
    this.fills = new THREE.InstancedMesh(fillGeo, this.fillMat, this.total);
    this.fills.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(this.total * 3).fill(1), 3);
    this.fills.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.fills.frustumCulled = false;

    // 幼虫与卵
    this.larvaMesh = new THREE.InstancedMesh(
      buildLarvaGeometry(),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62 }),
      1400);
    this.larvaMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.larvaMesh.frustumCulled = false;

    this.eggMesh = new THREE.InstancedMesh(
      buildEggGeometry(),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 }),
      900);
    this.eggMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.eggMesh.frustumCulled = false;

    // 中脊
    this.midribs = new THREE.Group();
    const midMat = new THREE.MeshStandardMaterial({ color: 0xd9bd85, roughness: 0.8, map: waxTex });
    for (let c = 0; c < HIVE.combCount; c++) {
      const zc = (c - (HIVE.combCount - 1) / 2) * HIVE.combSpacing;
      const g = new THREE.BoxGeometry(HIVE.combW, HIVE.combH, HIVE.midribT);
      const m = new THREE.Mesh(g, midMat);
      m.position.set(HIVE.origin[0], HIVE.origin[1] + HIVE.combTop - HIVE.combH / 2, HIVE.origin[2] + zc);
      m.receiveShadow = true;
      this.midribs.add(m);
      // 上梁（框梁）
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(HIVE.combW + 6, 2.2, 6.2),
        new THREE.MeshStandardMaterial({ color: 0x8a6a45, roughness: 0.9 }));
      bar.position.set(HIVE.origin[0], HIVE.origin[1] + HIVE.combTop + 1.6, HIVE.origin[2] + zc);
      bar.castShadow = true;
      this.midribs.add(bar);
    }

    this.group = new THREE.Group();
    this.group.add(this.walls, this.fills, this.larvaMesh, this.eggMesh, this.midribs);
    this.queenCellGroup = new THREE.Group();
    this.group.add(this.queenCellGroup);
    this.scene.add(this.group);

    this.waxTex = waxTex;
  }

  /* ---------------- 查询与操作 ---------------- */
  pos(idx, out = new THREE.Vector3()) {
    return out.set(this.px[idx], this.py[idx], this.pz[idx]);
  }
  /** 房口位置（蜜蜂停靠的地方） */
  mouth(idx, out = new THREE.Vector3()) {
    return out.set(this.px[idx], this.py[idx], this.pz[idx] + this.nz[idx] * (HIVE.cellDepth / 2 + 0.2));
  }
  isBuilt(idx) { return this.built[idx] > 0.95; }
  free(idx) { return this.reserved[idx] < 0; }

  /** 随机取一个已造好的巢房口作为落脚点 —— 蜜蜂只会待在有脾的地方 */
  randomBuiltPoint(out = new THREE.Vector3(), preferComb = -1) {
    const span = Math.max(1, this.buildCursor);
    for (let k = 0; k < 24; k++) {
      const i = this.buildOrder[Math.floor(rng.next() * span)];
      if (this.built[i] < 0.95) continue;
      if (preferComb >= 0 && k < 12) {
        const zc = (preferComb - (HIVE.combCount - 1) / 2) * HIVE.combSpacing + HIVE.origin[2];
        if (Math.abs(this.pz[i] - zc) > HIVE.cellDepth + 1) continue;
      }
      out.set(this.px[i], this.py[i], this.pz[i]);
      return { pos: out, dir: this.nz[i], idx: i, comb: this.combOf(i) };
    }
    out.set(HIVE.origin[0], HIVE.origin[1] + HIVE.combTop - 4, HIVE.origin[2]);
    return { pos: out, dir: 1, idx: -1, comb: Math.floor(HIVE.combCount / 2) };
  }

  /** 由脾面坐标反查巢房编号（−1 表示落在脾外） */
  cellIndexAt(x, y, combIdx, dir) {
    const j = Math.round((HIVE.origin[1] + HIVE.combTop - this.rowStep * 0.5 - y) / this.rowStep);
    if (j < 0 || j >= this.rows) return -1;
    const offset = (j % 2) * this.pitch * 0.5;
    const i = Math.round((x - HIVE.origin[0] + this.pitch * 0.25 - offset) / this.pitch + (this.cols - 1) / 2);
    if (i < 0 || i >= this.cols) return -1;
    const face = dir > 0 ? 0 : 1;
    return (combIdx * 2 + face) * this.perFace + j * this.cols + i;
  }

  /**
   * 蜜蜂在脾面上的落脚高度：
   * 有脾的地方站在房口边缘上，没造脾的地方就贴着中脊（巢础）爬。
   */
  surfaceZ(x, y, combIdx, dir) {
    const zc = HIVE.origin[2] + (combIdx - (HIVE.combCount - 1) / 2) * HIVE.combSpacing;
    const i = this.cellIndexAt(x, y, combIdx, dir);
    const b = i >= 0 ? this.built[i] : 0;
    return zc + dir * (HIVE.midribT / 2 + HIVE.cellDepth * b + 0.62);
  }

  combOf(idx) {
    const z = this.pz[idx] - HIVE.origin[2];
    return clamp(Math.round(z / HIVE.combSpacing + (HIVE.combCount - 1) / 2), 0, HIVE.combCount - 1);
  }

  /** 按用途挑一个合适的空房 */
  findCell(purpose, beeId = -1, opts = {}) {
    const list = purpose === 'honey' ? this.byHoney : this.byNest;
    const wantDrone = opts.drone === true;
    let scanned = 0;
    const maxScan = opts.maxScan || 2600;
    for (let k = 0; k < list.length && scanned < maxScan; k++) {
      const i = list[k];
      if (this.built[i] < 0.95) continue;
      scanned++;
      const ct = this.content[i];
      if (purpose === 'lay') {
        if (ct !== CELL.EMPTY || this.reserved[i] >= 0) continue;
        if (wantDrone !== (this.cellKind[i] === 1)) continue;
        return i;
      } else if (purpose === 'pollen') {
        // 花粉环：紧贴子圈外缘
        if (ct === CELL.POLLEN && this.amount[i] < 0.95 * 0.20) return i;
        if (ct !== CELL.EMPTY || this.reserved[i] >= 0) continue;
        if (this.nestDist[i] < 7 || this.nestDist[i] > 26) continue;
        return i;
      } else if (purpose === 'honey') {
        if (ct === CELL.NECTAR && this.amount[i] < 0.40) return i;
        if (ct !== CELL.EMPTY || this.reserved[i] >= 0) continue;
        return i;
      } else if (purpose === 'clean') {
        if (ct === CELL.DIRTY) return i;
      }
    }
    return -1;
  }

  /** 下一个待营造的巢房 */
  nextBuildSite() {
    for (let n = 0; n < this.total; n++) {
      const i = this.buildOrder[this.buildCursor];
      this.buildCursor = (this.buildCursor + 1) % this.total;
      if (this.built[i] < 1) return i;
    }
    return -1;
  }

  buildRatio() {
    let b = 0;
    for (let i = 0; i < this.total; i++) if (this.built[i] > 0.95) b++;
    return b / this.total;
  }

  /** 统计各类巢房数量 */
  census() {
    const out = { empty: 0, dirty: 0, egg: 0, larva: 0, capped: 0, nectar: 0, honey: 0, pollen: 0, built: 0 };
    let honeyG = 0, pollenG = 0;
    for (let i = 0; i < this.total; i++) {
      if (this.built[i] > 0.95) out.built++; else continue;
      switch (this.content[i]) {
        case CELL.EMPTY: out.empty++; break;
        case CELL.DIRTY: out.dirty++; break;
        case CELL.EGG: out.egg++; break;
        case CELL.LARVA: out.larva++; break;
        case CELL.CAPPED_BROOD: out.capped++; break;
        case CELL.NECTAR: out.nectar++; honeyG += this.amount[i]; break;
        case CELL.HONEY: out.honey++; honeyG += this.amount[i]; break;
        case CELL.POLLEN: out.pollen++; pollenG += this.amount[i]; break;
      }
    }
    out.honeyG = honeyG;
    out.pollenG = pollenG;
    return out;
  }

  /* ---------------- 王台 ---------------- */
  addQueenCell(kind = 'swarm') {
    // 分蜂王台建在脾的下缘，急造王台则改造脾面上已有的工蜂房
    const comb = Math.floor(rng.next() * HIVE.combCount);
    const zc = (comb - (HIVE.combCount - 1) / 2) * HIVE.combSpacing;
    const face = rng.chance(0.5) ? 1 : -1;
    const x = HIVE.origin[0] + rng.range(-HIVE.combW * 0.4, HIVE.combW * 0.4);
    const y = kind === 'swarm'
      ? HIVE.origin[1] + HIVE.combTop - HIVE.combH + rng.range(0.5, 3.5)
      : HIVE.origin[1] + HIVE.combTop - HIVE.combH * rng.range(0.35, 0.7);
    const z = HIVE.origin[2] + zc + face * (HIVE.midribT / 2 + 1.2);

    // 急造王台是把已经孵化 1–3 天的工蜂幼虫改造过来的，
    // 所以它"出生"时就已经带着几天的日龄 —— 失王后约 11 天就能出新王。
    const qc = {
      kind, x, y, z, face, capped: false, alive: true, progress: 0, mesh: null, torn: false,
      age: kind === 'emergency' ? rng.range(4.0, 5.2) : 0
    };
    // 花生状垂吊王台
    const pts = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      const r = 1.55 * Math.sin(Math.pow(t, 0.75) * Math.PI * 0.95) * (1 - t * 0.25) + 0.18;
      pts.push(new THREE.Vector2(Math.max(0.1, r), t * 5.2));
    }
    const g = new THREE.LatheGeometry(pts, 10);
    g.rotateX(Math.PI);     // 开口朝下
    const mat = new THREE.MeshStandardMaterial({
      color: 0xd8b478, roughness: 0.88, map: this.waxTex, side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(g, mat);
    mesh.position.set(x, y, z);
    mesh.rotation.z = rng.range(-0.15, 0.15);
    mesh.scale.setScalar(0.25);
    mesh.castShadow = true;
    qc.mesh = mesh;
    this.queenCellGroup.add(mesh);
    this.queenCells.push(qc);
    return qc;
  }

  removeQueenCell(qc) {
    qc.alive = false;
    if (qc.mesh) {
      this.queenCellGroup.remove(qc.mesh);
      qc.mesh.geometry.dispose();
      qc.mesh.material.dispose();
      qc.mesh = null;
    }
    const i = this.queenCells.indexOf(qc);
    if (i >= 0) this.queenCells.splice(i, 1);
  }

  updateQueenCells() {
    for (const qc of this.queenCells) {
      if (!qc.mesh) continue;
      qc.mesh.scale.setScalar(0.25 + 0.75 * clamp(qc.progress, 0, 1));
      qc.mesh.material.color.setHex(qc.capped ? 0xc79a5e : 0xdcbd85);
    }
  }

  /* ---------------- 实例刷新 ---------------- */
  refresh() {
    const R = 1;
    let larvaN = 0, eggN = 0, fillN = 0;
    const cd = HIVE.cellDepth;
    for (let i = 0; i < this.total; i++) {
      const b = this.built[i];
      // 巢房壁：按营造进度从房底往外长
      if (b <= 0.02) {
        _sc.set(0.001, 0.001, 0.001);
        _m.compose(_v.set(this.px[i], this.py[i], this.pz[i]), _q.identity(), _sc);
      } else {
        const d = cd * b;
        _sc.set(1, 1, b);
        _v.set(this.px[i], this.py[i], this.pz[i] - this.nz[i] * (cd - d) / 2);
        _m.compose(_v, _q.identity(), _sc);
      }
      this.walls.setMatrixAt(i, _m);

      // 蜡色：新脾洁白，用过的脾（育过子）颜色变深
      const used = this.content[i] === CELL.CAPPED_BROOD || this.content[i] === CELL.LARVA;
      const t = used ? 0.55 : (this.nestDist[i] < 16 ? 0.3 : 0.05);
      _c.setHex(COLORS.waxNew).lerp(new THREE.Color(COLORS.waxOld), t * (this.showContent ? 1 : 0.4));
      this.walls.setColorAt(i, _c);

      // 内容物
      const ct = this.content[i];
      if (ct === CELL.EMPTY || ct === CELL.EGG || !this.showContent) {
        if (ct === CELL.EGG && this.showContent) {
          // 卵：直立粘在房底
          _v.set(this.px[i], this.py[i] - 0.1, this.pz[i] - this.nz[i] * cd * 0.34);
          _q.identity();
          _sc.set(1, 1, 1);
          _m.compose(_v, _q, _sc);
          if (eggN < 900) this.eggMesh.setMatrixAt(eggN++, _m);
        }
        continue;
      }
      // offset / depth 以「房底 0 → 房口 1」的归一化深度表示
      let depth = 0.28, color = 0xffffff, offset = 0.0;
      switch (ct) {
        case CELL.DIRTY: depth = 0.12; color = 0x6b5a44; offset = 0.02; break;
        case CELL.LARVA: {
          // 幼虫蜷在房底，随日龄长大，第 6 天几乎充满整个巢房
          const t2 = clamp((this.broodT[i] - 3) / 6, 0, 1);
          const s = 0.5 + t2 * 0.95;
          const norm = 0.16 + t2 * 0.24;
          _v.set(this.px[i], this.py[i] - 0.16 * (1 - t2), this.pz[i] + this.nz[i] * (norm - 0.5) * cd);
          _q.setFromAxisAngle(new THREE.Vector3(0, 0, 1), (i % 7) * 0.4);
          _sc.set(s, s, s * 0.8);
          _m.compose(_v, _q, _sc);
          if (larvaN < 1400) this.larvaMesh.setMatrixAt(larvaN++, _m);
          depth = 0.1; color = 0xf7f0dc; offset = 0.01;  // 房底的蜂王浆
          break;
        }
        case CELL.CAPPED_BROOD:
          // 封盖子：透气的褐色蜡盖，雄蜂房的盖明显凸起
          depth = 0.14; color = this.broodCaste[i] === BROOD_CASTE.DRONE ? 0xa87f4a : COLORS.cappedBrood;
          offset = this.broodCaste[i] === BROOD_CASTE.DRONE ? 0.90 : 0.85; break;
        case CELL.NECTAR: {
          // 未成熟的稀蜜积在房底，能透出琥珀色的光
          const f = clamp(this.amount[i] / 0.42, 0, 1);
          depth = 0.06 + f * 0.80; color = COLORS.nectar; offset = 0.02;
          break;
        }
        case CELL.HONEY:
          // 成熟封盖蜜：外面只看得见一层洁白的蜡盖
          depth = 0.13; color = COLORS.cappedHoney; offset = 0.86; break;
        case CELL.POLLEN: {
          const f = clamp(this.amount[i] / 0.20, 0, 1);
          depth = 0.10 + f * 0.72;
          color = COLORS.pollenColors[i % COLORS.pollenColors.length];
          offset = 0.02;
          break;
        }
      }
      _v.set(this.px[i], this.py[i], this.pz[i] + this.nz[i] * (offset + depth / 2 - 0.5) * cd);
      _sc.set(1, 1, depth * cd);
      _m.compose(_v, _q.identity(), _sc);
      this.fills.setMatrixAt(fillN, _m);
      _c.setHex(color);
      // 封盖蜜是白色的蜡盖
      if (ct === CELL.HONEY) _c.setHex(COLORS.cappedHoney);
      this.fills.setColorAt(fillN, _c);
      fillN++;
    }

    this.fills.count = fillN;
    this.larvaMesh.count = larvaN;
    this.eggMesh.count = eggN;
    this.walls.instanceMatrix.needsUpdate = true;
    this.walls.instanceColor.needsUpdate = true;
    this.fills.instanceMatrix.needsUpdate = true;
    this.fills.instanceColor.needsUpdate = true;
    this.larvaMesh.instanceMatrix.needsUpdate = true;
    this.eggMesh.instanceMatrix.needsUpdate = true;
    this.dirty = false;
  }

  /** 播种一个已经发展了一段时间的蜂群：中央成片的子脾 + 花粉环 + 蜜圈 */
  seed(initialBuilt = 0.38) {
    const n = Math.floor(this.total * initialBuilt);
    for (let k = 0; k < n; k++) {
      const i = this.buildOrder[k];
      this.built[i] = 1;
    }
    this.buildCursor = n;
    for (let k = 0; k < n; k++) {
      const i = this.buildOrder[k];
      const d = this.nestDist[i];
      if (d < 13 && this.cellKind[i] === 0) {
        // 子圈：卵、幼虫、封盖子按同心圈层分布（蜂王由内向外产卵）
        const r = rng.next();
        const stage = clamp(1 - d / 13, 0, 1);
        if (r < 0.16) { this.content[i] = CELL.EMPTY; }
        else if (r < 0.30 + stage * 0.25) { this.content[i] = CELL.EGG; this.broodT[i] = rng.range(0, 3); }
        else if (r < 0.62) { this.content[i] = CELL.LARVA; this.broodT[i] = rng.range(3, 9); }
        else { this.content[i] = CELL.CAPPED_BROOD; this.broodT[i] = rng.range(9, 20.5); }
        this.broodCaste[i] = BROOD_CASTE.WORKER;
      } else if (d < 19) {
        if (rng.chance(0.42)) { this.content[i] = CELL.POLLEN; this.amount[i] = rng.range(0.05, 0.2); }
      } else {
        const r = rng.next();
        if (r < 0.30) { this.content[i] = CELL.HONEY; this.amount[i] = 0.42; }
        else if (r < 0.52) { this.content[i] = CELL.NECTAR; this.amount[i] = rng.range(0.05, 0.4); }
      }
    }
    this.dirty = true;
  }
}
