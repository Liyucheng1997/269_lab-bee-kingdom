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
import { HIVE } from '../core/config.js';
import { rng, clamp } from '../core/util.js';
import { CombView } from './combview.js';

export const CELL = {
  EMPTY: 0, DIRTY: 1, EGG: 2, LARVA: 3, CAPPED_BROOD: 4,
  NECTAR: 5, HONEY: 6, POLLEN: 7
};
export const BROOD_CASTE = { WORKER: 0, DRONE: 1 };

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
            // 子圈跨脾呈球形，故 z 方向加权；球心落在靠巢门（也是观察窗）的那张脾上 ——
            // 蜂群确实偏爱在朝阳、近巢门的一侧育儿
            const dz = (zc - HIVE.combSpacing * (HIVE.combCount - 1) / 2) * 0.80;
            this.nestDist[idx] = Math.sqrt(x * x * 0.80 + (y - nestY) * (y - nestY) * 1.25 + dz * dz) + (dir < 0 ? 1.6 : 0);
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

    // 无场景时只跑模拟（回归测试用）
    this.view = scene ? new CombView(scene, this) : null;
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
    qc.mesh = this.view?.addQueenCell(qc) ?? null;
    this.queenCells.push(qc);
    return qc;
  }

  removeQueenCell(qc) {
    qc.alive = false;
    this.view?.removeQueenCell(qc);
    const i = this.queenCells.indexOf(qc);
    if (i >= 0) this.queenCells.splice(i, 1);
  }

  updateQueenCells() { this.view?.updateQueenCells(this.queenCells); }

  refresh() { this.view?.refresh(); this.dirty = false; }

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
