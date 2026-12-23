/* ============================================================
 * 蜜蜂个体：运动学 + 行为状态机
 *
 * 每只蜜蜂都是一个自治体，只依据自己的日龄、体内状态、
 * 以及在巢内能"闻到/碰到"的局部信息行动。
 * 蜂群层面的一切（子脾布局、劳动力分配、蜜粉平衡、分蜂、交尾）
 * 都是这些局部规则涌现出来的，没有一个中央调度器在指挥。
 * ============================================================ */
import * as THREE from 'three';
import {
  CASTE, PHYSIO, DANCE, MATING, TASK_INFO, HIVE, WORLD, COLORS
} from '../core/config.js';
import { rng, clamp, lerp, damp, TAU, wrapAngle, smoothstep } from '../core/util.js';
import { CELL } from '../hive/comb.js';
import { DanceInfo, decodeDance } from './dance.js';

const _f = new THREE.Vector3();
const _u = new THREE.Vector3();
const _t = new THREE.Vector3();
const _m = new THREE.Matrix4();
const ZERO = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);

export const S = {
  IDLE: 'idle', WALK: 'walk', WORK: 'work', TO_CELL: 'to_cell',
  ATTEND: 'attend', DANCE: 'dance', FOLLOW: 'follow', TREMBLE: 'tremble',
  EXIT: 'exit', TAKEOFF: 'takeoff', DEPART: 'depart', SEARCH: 'search',
  FLOWER: 'flower', FEED: 'feed', RETURN: 'return', LAND: 'land', ENTER: 'enter',
  UNLOAD: 'unload', RECEIVE: 'receive', FAN: 'fan', GUARD: 'guard',
  CLUSTER: 'cluster', ORIENT: 'orient', MATING: 'mating', DCA: 'dca',
  CARRY: 'carry', SWARM: 'swarm', PILOT: 'pilot', DEAD: 'dead', PIPE: 'pipe', EMERGE: 'emerge', FIGHT: 'fight'
};

let NEXT_ID = 1;

export class Bee {
  constructor(colony, caste, age = 0, opts = {}) {
    this.id = NEXT_ID++;
    this.colony = colony;
    this.caste = caste;
    this.age = age;                 // 出房后的日龄
    this.alive = true;
    this.dead = false;
    this.deadT = 0;
    this.removed = false;

    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.quat = new THREE.Quaternion();
    this.target = new THREE.Vector3();
    this.flying = false;
    this.phase = rng.next() * TAU;
    this.renderScale = 1;
    this.wear = 0;

    // 位置约束（巢脾面）
    this.faceComb = 1;
    this.faceDir = 1;

    // 载荷
    this.nectarLoad = 0;
    this.pollenLoad = 0;
    this.pollenColor = COLORS.pollenColors[0];
    this.waterLoad = 0;

    // 任务
    this.task = opts.task || 'clean';
    this.state = S.IDLE;
    this.stateT = 0;
    this.cell = -1;
    this.patch = null;
    this.danceInfo = null;
    this.knownPatch = null;
    this.tripTarget = new THREE.Vector3();
    this.flower = null;
    this.visited = 0;
    this.trips = 0;
    this.distance = 0;
    this.partner = null;
    this.carrying = null;
    this.lifespan = opts.lifespan || 32;
    this.hunger = 0;
    this.unloadWait = 0;
    this.orientFlights = 0;
    this.matings = 0;
    this.mated = false;
    this.virgin = caste === CASTE.QUEEN ? (opts.virgin ?? false) : false;
    this.piped = false;
    this.jitter = rng.range(0.8, 1.25);

    this.flySpeed = caste === CASTE.DRONE ? 165 : caste === CASTE.QUEEN ? 150 : 155;
    this.walkSpeed = caste === CASTE.QUEEN ? 4.2 : 5.6;
  }

  get info() { return TASK_INFO[this.task] || TASK_INFO.idle; }

  setState(s) { this.state = s; this.stateT = 0; this._entered = true; }

  /** 进入某状态后的第一帧返回 true（不能用 stateT 判断：
   *  倍速播放时一帧就可能推进零点几秒，初始化会被整个跳过） */
  onEnter() {
    if (!this._entered) return false;
    this._entered = false;
    return true;
  }

  /* ================= 运动学 ================= */

  /** 由前向 + 背向确定朝向（+Z 为头部方向，+Y 为背方） */
  orient(fwd, up, dt, k = 12) {
    if (fwd.lengthSq() < 1e-8) return;
    _f.copy(fwd).normalize();
    _u.copy(up).normalize();
    if (Math.abs(_f.dot(_u)) > 0.999) _u.set(0, 0, 1);
    _m.lookAt(_f, ZERO, _u);
    const q = new THREE.Quaternion().setFromRotationMatrix(_m);
    this.quat.slerp(q, clamp(dt * k, 0, 1));
  }

  /** 飞行：加速度趋近 + 自然的抖动与倾侧 */
  flyTo(target, dt, arrive = 7, speed = this.flySpeed) {
    _t.copy(target).sub(this.pos);
    const d = _t.length();
    const slow = clamp(d / (arrive * 4.5), 0.14, 1);
    _t.normalize().multiplyScalar(speed * slow);
    // 蜜蜂的飞行轨迹并不平滑，总带着细碎的抖动
    const w = this.phase + performance.now() * 0.004 * this.jitter;
    _t.x += Math.sin(w * 2.1) * speed * 0.10;
    _t.y += Math.sin(w * 3.3) * speed * 0.09;
    _t.z += Math.cos(w * 2.7) * speed * 0.10;
    this.vel.lerp(_t, clamp(dt * 3.6, 0, 1));
    this.pos.addScaledVector(this.vel, dt);
    this.distance += this.vel.length() * dt;
    // 转弯时向内侧倾侧
    _u.copy(UP);
    const turn = this.vel.clone().normalize().cross(this._lastFwd || this.vel.clone().normalize()).y;
    _u.x += turn * 2.2;
    this.orient(this.vel, _u, dt, 7);
    this._lastFwd = this.vel.clone().normalize();
    this.flying = true;
    return d < arrive;
  }

  /** 在巢脾面上爬行 */
  walkTo(target, dt, arrive = 1.2, speed = this.walkSpeed) {
    const faceZ = this.faceZ();
    _t.set(target.x - this.pos.x, target.y - this.pos.y, 0);
    const d = _t.length();
    if (d > 1e-4) {
      _t.normalize();
      const step = Math.min(d, speed * dt * (0.85 + Math.sin(this.stateT * 22 + this.phase) * 0.15));
      this.pos.x += _t.x * step;
      this.pos.y += _t.y * step;
      this.distance += step;
      _f.set(_t.x, _t.y, 0);
      _u.set(0, 0, this.faceDir);
      this.orient(_f, _u, dt, 9);
    }
    // 贴合脾面（六足抓握）
    this.pos.z = damp(this.pos.z, faceZ, 12, dt);
    this.vel.set(0, 0, 0);
    this.flying = false;
    return d < arrive;
  }

  /** 巢内换脾：短距离飞行 */
  hopTo(target, dt, comb, dir) {
    const done = this.flyTo(target, dt, 2.2, 34);
    if (done) {
      this.faceComb = comb;
      this.faceDir = dir;
      this.flying = false;
    }
    return done;
  }

  /** 当前所处脾面的落脚高度（随该处是否已造脾而变） */
  faceZ() {
    return this.colony.comb.surfaceZ(this.pos.x, this.pos.y, this.faceComb, this.faceDir);
  }

  /** 随机在当前脾面上游走（只走有脾的地方） */
  wanderComb(dt) {
    if (!this._wanderTgt || this.pos.distanceTo(this._wanderTgt) < 1.5 || rng.chance(dt * 0.15)) {
      const p = this.colony.comb.randomBuiltPoint(new THREE.Vector3(), this.faceComb);
      if (rng.chance(0.22)) { this.faceDir = p.dir; this.faceComb = p.comb; }
      this._wanderTgt = p.pos.clone();
      this._wanderTgt.z = this.faceZ();
    }
    this.walkTo(this._wanderTgt, dt, 1.0, this.walkSpeed * 0.6);
  }

  snapToCell(idx, ctx) {
    const comb = ctx.comb;
    this.faceDir = comb.nz[idx];
    const z = comb.pz[idx];
    let best = 0, bd = Infinity;
    for (let c = 0; c < ctx.hive.combZ.length; c++) {
      const dd = Math.abs(ctx.hive.combZ[c] - z);
      if (dd < bd) { bd = dd; best = c; }
    }
    this.faceComb = best;
  }

  /* ================= 主更新 ================= */
  update(dt, ctx) {
    this.stateT += dt;
    this.wear = clamp(this.age / (this.lifespan * 0.9), 0, 1) * 0.75;

    if (this.dead) { this.updateDead(dt, ctx); return; }
    if (this.state === S.PILOT) return;            // 正由玩家亲自操控

    switch (this.caste) {
      case CASTE.QUEEN: this.updateQueen(dt, ctx); break;
      case CASTE.DRONE: this.updateDrone(dt, ctx); break;
      default: this.updateWorker(dt, ctx); break;
    }
  }

  updateDead(dt, ctx) {
    this.deadT += dt;
    this.flying = false;
    if (this.carriedBy) return;         // 正被清尸蜂搬运
    // 尸体落到箱底或地面
    const floorY = ctx.hive.inside(this.pos) ? HIVE.origin[1] + 0.45 : this.groundY(ctx);
    if (this.pos.y > floorY) {
      this.vel.y -= 240 * dt;
      this.pos.addScaledVector(this.vel, dt);
      if (this.pos.y <= floorY) { this.pos.y = floorY; this.vel.set(0, 0, 0); }
    }
    // 侧躺
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, this.phase, Math.PI * 0.86));
    this.quat.slerp(q, clamp(dt * 3, 0, 1));
  }

  groundY(ctx) { return ctx.flora.ground(this.pos.x, this.pos.z) + 0.4; }

  /** 飞行时的安全高度：地面起伏之上 */
  overGround(ctx, x, z, h) { return Math.max(ctx.flora.ground(x, z), ctx.flora.ground(this.pos.x, this.pos.z)) + h; }

  /* ================= 工蜂 ================= */
  updateWorker(dt, ctx) {
    const { colony, env } = ctx;

    // 极端低温：全群抱团，一切劳作停止
    if (colony.clustering && this.state !== S.CLUSTER && !this.outside) {
      this.setState(S.CLUSTER);
    }
    // 天黑或下雨 —— 还在赶路的采集蜂掉头回巢。
    // （已经落在花上的那趟让它采完：高倍速下一次飞行会横跨好几个模拟小时，
    //   若中途一律打断，就再也没有蜜蜂能完成一趟完整的采集了。）
    if (!env.canForage() && this.stateT > 2 &&
        (this.state === S.DEPART || this.state === S.SEARCH)) {
      this.setState(S.RETURN);
    }

    switch (this.state) {
      case S.CLUSTER: this.stCluster(dt, ctx); break;
      case S.IDLE: this.stIdle(dt, ctx); break;
      case S.TO_CELL: this.stToCell(dt, ctx); break;
      case S.WORK: this.stWork(dt, ctx); break;
      case S.ATTEND: this.stAttendQueen(dt, ctx); break;
      case S.EXIT: this.stExit(dt, ctx); break;
      case S.TAKEOFF: this.stTakeoff(dt, ctx); break;
      case S.ORIENT: this.stOrientFlight(dt, ctx); break;
      case S.DEPART: this.stDepart(dt, ctx); break;
      case S.SEARCH: this.stSearch(dt, ctx); break;
      case S.FLOWER: this.stFlowerApproach(dt, ctx); break;
      case S.FEED: this.stFlowerFeed(dt, ctx); break;
      case S.RETURN: this.stReturn(dt, ctx); break;
      case S.LAND: this.stLand(dt, ctx); break;
      case S.ENTER: this.stEnter(dt, ctx); break;
      case S.UNLOAD: this.stUnload(dt, ctx); break;
      case S.RECEIVE: this.stReceive(dt, ctx); break;
      case S.DANCE: this.stDance(dt, ctx); break;
      case S.TREMBLE: this.stTremble(dt, ctx); break;
      case S.FOLLOW: this.stFollowDance(dt, ctx); break;
      case S.FAN: this.stFan(dt, ctx); break;
      case S.GUARD: this.stGuard(dt, ctx); break;
      case S.FIGHT: this.stFight(dt, ctx); break;
      case S.CARRY: this.stCarry(dt, ctx); break;
      case S.SWARM: this.stSwarm(dt, ctx); break;
      default: this.setState(S.IDLE); break;
    }
  }

  get outside() {
    return this.state === S.DEPART || this.state === S.SEARCH || this.state === S.FLOWER ||
           this.state === S.FEED || this.state === S.RETURN || this.state === S.LAND ||
           this.state === S.ORIENT || this.state === S.DCA || this.state === S.MATING ||
           this.state === S.TAKEOFF || this.state === S.SWARM || this.state === S.PILOT;
  }

  /* ---------- 待命：按职务寻找活干 ---------- */
  stIdle(dt, ctx) {
    const { colony, comb, env } = ctx;
    this.wanderComb(dt);

    // 真实蜂群里任何时刻都有大约三分之一的蜜蜂在"无所事事"，
    // 这是应对突发需求的机动储备，不是浪费。
    if (this.stateT < this.idleWait()) return;
    this.stateT = 0;

    switch (this.task) {
      case 'clean': {
        const c = comb.findCell('clean', this.id);
        if (c >= 0 && comb.free(c)) { this.claim(c, ctx); this.work = 'clean'; this.setState(S.TO_CELL); }
        break;
      }
      case 'nurse': {
        const c = colony.findHungryLarva();
        if (c >= 0) { this.cell = c; this.work = 'feed'; this.setState(S.TO_CELL); }
        break;
      }
      case 'attend': {
        // 蜂王的"侍从圈"始终只有十来只，会不断轮换
        if (colony.queen && colony.queen.alive && colony.retinue < 12) this.setState(S.ATTEND);
        break;
      }
      case 'build': {
        if (colony.honey > 6 && colony.wantComb()) {
          const c = comb.nextBuildSite();
          if (c >= 0) { this.claim(c, ctx); this.work = 'build'; this.setState(S.TO_CELL); }
        } else if (colony.queenCellNeed > 0) {
          colony.startQueenCell();
        }
        break;
      }
      case 'receive': {
        // 内勤蜂在舞池附近待命，等采集蜂来卸货
        if (this.nectarLoad > 0.004) {
          const c = comb.findCell('honey', this.id);
          if (c >= 0) { this.claim(c, ctx); this.work = 'store'; this.setState(S.TO_CELL); }
        } else if (rng.chance(0.35)) {
          this.gotoDanceFloor(ctx);
        }
        break;
      }
      case 'undertake': {
        const corpse = colony.findCorpseInHive();
        if (corpse) { this.carrying = corpse; corpse.carriedBy = this; this.setState(S.CARRY); }
        break;
      }
      case 'fan': {
        if (colony.needFanning > 0) this.setState(S.FAN);
        break;
      }
      case 'guard': {
        this.setState(S.GUARD);
        break;
      }
      case 'forage': case 'scout': {
        if (this.age < 8 || this.orientFlights < 2) {
          // 认巢飞行：新蜂正式采集前必须先记住蜂巢的位置与周围地标
          if (env.canForage() && rng.chance(0.5)) { this.setState(S.EXIT); this.exitPurpose = 'orient'; }
          break;
        }
        if (!env.canForage()) break;
        if (this.knownPatch && this.knownPatch.blooming > 0.05) {
          // 巢内幼虫散发的信息素越强，越多采集蜂改采花粉
          this.wantsPollen = rng.chance(clamp(colony.pollenDemand * 0.7 + 0.14, 0.08, 0.7));
          this.exitPurpose = 'forage';
          this.setState(S.EXIT);
        } else if (this.task === 'scout' || rng.chance(0.10)) {
          this.exitPurpose = 'scout';
          this.setState(S.EXIT);
        } else {
          // 没有蜜源信息的采集蜂会去舞池"打听"
          this.gotoDanceFloor(ctx);
          const dancer = colony.findDancer(this.pos);
          if (dancer) { this.partner = dancer; this.setState(S.FOLLOW); }
        }
        break;
      }
    }
  }

  idleWait() {
    return this.task === 'forage' || this.task === 'scout' ? rng.range(0.4, 1.6) : rng.range(0.8, 3.0);
  }

  gotoDanceFloor(ctx) {
    const d = ctx.hive.danceFloor;
    this._wanderTgt = new THREE.Vector3(
      d.x + rng.range(-9, 9), d.y + rng.range(-4, 5), 0);
    this.faceComb = ctx.hive.combZ.length - 1;
    this.faceDir = 1;
    this._wanderTgt.z = this.faceZ();
  }

  claim(idx, ctx) {
    if (this.cell >= 0) ctx.comb.reserved[this.cell] = -1;
    this.cell = idx;
    ctx.comb.reserved[idx] = this.id;
  }
  release(ctx) {
    if (this.cell >= 0) ctx.comb.reserved[this.cell] = -1;
    this.cell = -1;
  }

  /* ---------- 走向目标巢房 ---------- */
  stToCell(dt, ctx) {
    const comb = ctx.comb;
    if (this.cell < 0) { this.setState(S.IDLE); return; }
    const cz = comb.pz[this.cell];
    const needFace = Math.abs(this.faceZ() - (cz + comb.nz[this.cell] * (HIVE.cellDepth / 2 + 0.55))) > 2.5;
    comb.mouth(this.cell, _t);
    if (needFace) {
      if (this.hopTo(_t, dt)) this.snapToCell(this.cell, ctx);
      return;
    }
    this.snapToCell(this.cell, ctx);
    if (this.walkTo(_t, dt, 0.9)) {
      this.setState(S.WORK);
      this.workTime = this.work === 'build' ? rng.range(1.6, 3.4)
        : this.work === 'feed' ? rng.range(0.6, 1.5)
        : this.work === 'clean' ? rng.range(1.4, 2.8)
        : rng.range(0.8, 1.8);
    }
    if (this.stateT > 22) { this.release(ctx); this.setState(S.IDLE); }
  }

  /* ---------- 在巢房上作业 ---------- */
  stWork(dt, ctx) {
    const comb = ctx.comb, colony = ctx.colony;
    // 头朝巢房、身体贴着脾面轻轻摆动
    comb.mouth(this.cell, _t);
    this.pos.x = damp(this.pos.x, _t.x, 8, dt);
    this.pos.y = damp(this.pos.y, _t.y, 8, dt);
    this.pos.z = damp(this.pos.z, _t.z - this.faceDir * 0.15 * Math.sin(this.stateT * 6), 8, dt);
    _f.set(Math.sin(this.stateT * 3) * 0.15, -0.35, this.faceDir * 0.9);
    _u.set(0, 0.9, this.faceDir * 0.35);
    this.orient(_f, _u, dt, 6);
    this.flying = false;

    if (this.stateT < this.workTime) return;

    switch (this.work) {
      case 'clean':
        if (comb.content[this.cell] === CELL.DIRTY) {
          comb.content[this.cell] = CELL.EMPTY;
          comb.amount[this.cell] = 0;
          comb.dirty = true;
          colony.stats.cleaned++;
        }
        break;
      case 'build':
        // 泌蜡造脾要消耗大量蜂蜜（约 7 : 1）
        if (colony.honey > PHYSIO.waxCostHoney) {
          const before = comb.built[this.cell];
          comb.built[this.cell] = Math.min(1, before + 0.55);
          colony.consumeHoney(PHYSIO.waxCostHoney * (comb.built[this.cell] - before));
          comb.dirty = true;
          if (comb.built[this.cell] >= 1) colony.stats.cellsBuilt++;
          else { this.workTime = rng.range(1.4, 2.6); this.stateT = 0; return; }
        }
        break;
      case 'feed':
        colony.feedLarva(this.cell, this);
        break;
      case 'store': {
        // 内勤蜂把蜜囊里的花蜜吐进巢房，再反复吞吐把它拉成薄膜加速脱水。
        // （入库的克数由蜂群按时间统一结算，见 colony.updateForagingIncome）
        const c = this.cell;
        if (comb.content[c] === CELL.EMPTY) { comb.content[c] = CELL.NECTAR; comb.dirty = true; }
        this.nectarLoad = 0;
        break;
      }
      case 'storePollen': {
        // 花粉团被后足蹬下、再由内勤蜂用头压实，加一层蜜封存，成为"蜂粮"
        const c = this.cell;
        if (comb.content[c] === CELL.EMPTY) { comb.content[c] = CELL.POLLEN; comb.dirty = true; }
        this.pollenLoad = 0;
        break;
      }
    }
    this.release(ctx);
    if (this.nectarLoad > 0.004 && this.work === 'store') {
      const c2 = ctx.comb.findCell('honey', this.id);
      if (c2 >= 0) { this.claim(c2, ctx); this.setState(S.TO_CELL); return; }
    }
    if (this.pollenLoad > 0.002 && this.work === 'storePollen') {
      const c2 = ctx.comb.findCell('pollen', this.id);
      if (c2 >= 0) { this.claim(c2, ctx); this.setState(S.TO_CELL); return; }
    }
    this.setState(S.IDLE);
  }

  /* ---------- 侍从：围绕蜂王 ---------- */
  stAttendQueen(dt, ctx) {
    const q = ctx.colony.queen;
    if (!q || !q.alive) { this.setState(S.IDLE); return; }
    ctx.colony.retinueNow++;
    if (Math.abs(q.pos.z - this.faceZ()) > 2.5) {
      _t.copy(q.pos).add(new THREE.Vector3(rng.range(-3, 3), rng.range(-2, 2), 0));
      if (this.hopTo(_t, dt)) { this.faceComb = q.faceComb; this.faceDir = q.faceDir; }
      return;
    }
    this.faceComb = q.faceComb; this.faceDir = q.faceDir;
    const a = this.phase + this.stateT * 0.6;
    _t.set(q.pos.x + Math.cos(a) * 2.6, q.pos.y + Math.sin(a) * 2.2, this.faceZ());
    this.walkTo(_t, dt, 0.8, this.walkSpeed * 0.9);
    // 侍从蜂舔舐蜂王体表，把蜂王信息素（QMP）传遍全群
    if (this.stateT > rng.range(6, 14)) {
      ctx.colony.qmpSpread = Math.min(1, ctx.colony.qmpSpread + 0.02);
      this.setState(S.IDLE);
    }
  }

  /* ---------- 出巢 ---------- */
  stExit(dt, ctx) {
    const hive = ctx.hive;
    // 每只蜂各走各的一条"通道"，否则几百只蜂会挤成一条直线
    if (this.onEnter() || this.exitLane === undefined) {
      this.exitLane = rng.range(-HIVE.entrance.w * 0.42, HIVE.entrance.w * 0.42);
    }
    _t.copy(hive.entrancePos);
    _t.x += this.exitLane;
    if (this.pos.distanceTo(_t) > 3) {
      // 先爬到巢门，真实蜜蜂在巢内很少起飞
      if (Math.abs(this.pos.z - this.faceZ()) < 3 && this.pos.y > hive.entrancePos.y + 6) {
        _u.set(hive.entrancePos.x + this.exitLane * 1.6, HIVE.origin[1] + 2.5, this.faceZ());
        this.walkTo(_u, dt, 2.0, this.walkSpeed * 1.9);
      } else {
        this.flyTo(_t, dt, 3, 42);
      }
      if (this.stateT > 26) this.pos.copy(_t);
      return;
    }
    this.setState(S.TAKEOFF);
  }

  stTakeoff(dt, ctx) {
    const hive = ctx.hive;
    _t.copy(hive.approachPos);
    _t.y += 14;
    if (this.flyTo(_t, dt, 14, 105) || this.stateT > 6) {
      if (this.exitPurpose === 'orient') { this.setState(S.ORIENT); }
      else if (this.exitPurpose === 'scout') {
        const a = rng.next() * TAU;
        const d = rng.range(WORLD.foragingRange[0] * 0.7, WORLD.foragingRange[1] * 1.05);
        this.tripTarget.set(Math.sin(a) * d, rng.range(40, 120), -Math.cos(a) * d);
        this.setState(S.SEARCH);
        ctx.colony.stats.scoutTrips++;
      } else {
        this.setState(S.DEPART);
        ctx.colony.stats.trips++;
        ctx.colony.stats.tripsToday++;
      }
    }
  }

  /* ---------- 认巢飞行 ---------- */
  stOrientFlight(dt, ctx) {
    // 新蜂面朝蜂巢、以逐渐扩大的弧线来回飞行，把蜂巢位置和周围地标刻进记忆
    const hive = ctx.hive;
    const t = this.stateT;
    const r = 26 + t * 16;
    const a = t * 1.5 + this.phase;
    _t.set(hive.entrancePos.x + Math.cos(a) * r,
           hive.entrancePos.y + 22 + Math.sin(t * 0.8) * 14,
           hive.entrancePos.z + 24 + Math.abs(Math.sin(a)) * r * 0.7);
    this.flyTo(_t, dt, 5, 95);
    // 始终把头朝向蜂巢
    _f.copy(hive.entrancePos).sub(this.pos).normalize().multiplyScalar(0.4).add(this.vel.clone().normalize());
    this.orient(_f, UP, dt, 5);
    if (t > rng.range(7, 12)) {
      this.orientFlights++;
      this.setState(S.RETURN);
    }
  }

  /* ---------- 飞往蜜源 ---------- */
  stDepart(dt, ctx) {
    if (!this.knownPatch) { this.setState(S.RETURN); return; }
    const p = this.knownPatch;
    if (this.onEnter()) {
      const off = this.recruitTarget || p.center;
      this.tripTarget.set(off.x + rng.range(-p.radius, p.radius), 70,
                          (off.z ?? off.z) + rng.range(-p.radius, p.radius));
    }
    _t.copy(this.tripTarget);
    _t.y = this.overGround(ctx, _t.x, _t.z, 72) + Math.sin(this.stateT * 1.2) * 18;
    // 只看水平距离：树冠上的花比航线高得多
    this.flyTo(_t, dt, 12);
    if (Math.hypot(_t.x - this.pos.x, _t.z - this.pos.z) < 40) {
      const f = ctx.flora.pickFlower(p, this.pos, this.id);
      if (f) { this.flower = f; f.occupied = this.id; this.setState(S.FLOWER); }
      else this.setState(S.RETURN);
    }
    if (this.stateT > 40) this.setState(S.RETURN);
  }

  /* ---------- 侦察 ---------- */
  stSearch(dt, ctx) {
    _t.copy(this.tripTarget);
    _t.y = this.overGround(ctx, _t.x, _t.z, 80) + Math.sin(this.stateT * 0.9) * 26;
    const near = this.flyTo(_t, dt, 45);
    // 沿途扫描：蜜蜂靠颜色与气味发现花丛，几十米外就能锁定一片盛开的蜜源
    for (const p of ctx.flora.patches) {
      if (p.blooming < 0.08) continue;
      const d = Math.hypot(p.center.x - this.pos.x, p.center.z - this.pos.z);
      if (d < p.radius + 520) {
        this.knownPatch = p;
        ctx.colony.discoverPatch(p, this);
        const f = ctx.flora.pickFlower(p, this.pos, this.id);
        if (f) { this.flower = f; f.occupied = this.id; this.setState(S.FLOWER); return; }
      }
    }
    if (near) {
      // 没找到就换个方向继续搜
      const a = rng.next() * TAU;
      const d = rng.range(WORLD.foragingRange[0], WORLD.foragingRange[1]);
      this.tripTarget.set(Math.sin(a) * d, 70, -Math.cos(a) * d);
    }
    if (this.stateT > rng.range(26, 44)) this.setState(S.RETURN);
  }

  /* ---------- 接近花朵 ---------- */
  stFlowerApproach(dt, ctx) {
    const f = this.flower;
    if (!f) { this.setState(S.RETURN); return; }
    // 先悬停在花的上方，再垂直落下
    ctx.flora.headPos(f, _t); _t.y += this.pos.distanceTo(_t) > 9 ? 6 : 1.4;
    if (this.flyTo(_t, dt, 1.9, 78)) {
      this.setState(S.FEED);
      this.feedTime = rng.range(2.6, 5.5);
    }
    if (this.stateT > 12) { if (f) f.occupied = null; this.setState(S.RETURN); }
  }

  /* ---------- 采蜜采粉 ---------- */
  stFlowerFeed(dt, ctx) {
    const f = this.flower;
    if (!f) { this.setState(S.RETURN); return; }
    // 停在花上，头钻进花冠，六足抱住花盘
    // 六足踏在花盘上，随花一起在风里摇，边吸蜜边慢慢转着身子
    const up = f.n || UP;
    ctx.flora.headPos(f, _t); _t.addScaledVector(up, 0.60);
    const a = this.phase + this.stateT * 0.5, rr = f.patch.spec.headR * 0.16;
    _t.x += Math.cos(a) * rr; _t.z += Math.sin(a) * rr;
    this.pos.lerp(_t, clamp(dt * 9, 0, 1));
    _f.set(-Math.sin(a), 0, Math.cos(a)); _f.addScaledVector(up, -_f.dot(up) - 0.10);
    this.orient(_f, up, dt, 6);
    this.flying = false;
    this.vel.set(0, 0, 0);

    if (this.stateT < this.feedTime) return;

    const wantN = this.wantsPollen ? 0.25 : 1.0;
    const wantP = this.wantsPollen ? 1.0 : 0.22;
    const got = ctx.flora.visit(f, wantN, wantP);
    this.nectarLoad += got.nectar;
    this.pollenLoad += got.pollen;
    this.lastSugar = got.sugar;
    if (got.pollen > 0) this.pollenColor = COLORS.pollenColors[f.patch.id % COLORS.pollenColors.length];
    this.visited++;
    ctx.colony.stats.visits++;
    f.occupied = null;
    this.flower = null;

    const full = this.nectarLoad >= PHYSIO.honeyStomach * 0.92 ||
                 this.pollenLoad >= PHYSIO.pollenBasket * 0.92;
    if (full || this.visited > 9 || this.stateT > 30) { this.setState(S.RETURN); return; }
    const nf = ctx.flora.pickFlower(this.knownPatch || f.patch, this.pos, this.id);
    if (nf) { this.flower = nf; nf.occupied = this.id; this.setState(S.FLOWER); }
    else this.setState(S.RETURN);
  }

  /* ---------- 归巢 ---------- */
  stReturn(dt, ctx) {
    const hive = ctx.hive;
    _t.copy(hive.approachPos);
    if (this.flyTo(_t, dt, 16)) this.setState(S.LAND);
    if (this.stateT > 60) this.pos.copy(hive.approachPos);
  }

  stLand(dt, ctx) {
    const hive = ctx.hive;
    _t.copy(hive.landingPos).add(new THREE.Vector3(rng.range(-6, 6), 0.9, rng.range(-3, 3)));
    if (this.onEnter() || !this._landPt) this._landPt = _t.clone();
    if (this.flyTo(this._landPt || _t, dt, 2.4, 46)) {
      this.setState(S.ENTER);
    }
    if (this.stateT > 8) this.setState(S.ENTER);
  }

  stEnter(dt, ctx) {
    const hive = ctx.hive;
    if (this.onEnter() || this.enterLane === undefined) {
      this.enterLane = rng.range(-HIVE.entrance.w * 0.4, HIVE.entrance.w * 0.4);
    }
    // 走过起落板、钻进巢门（守卫蜂就在这里查验每一只归巢蜂的气味）
    _t.copy(hive.entrancePos);
    _t.x += this.enterLane;
    _t.y += 0.6;
    this.flying = false;
    const d = this.pos.distanceTo(_t);
    if (d > 1.6) {
      _f.copy(_t).sub(this.pos).normalize();
      this.pos.addScaledVector(_f, Math.min(d, this.walkSpeed * 2.6 * dt));
      this.orient(_f, UP, dt, 8);
      this.pos.y = damp(this.pos.y, _t.y, 8, dt);
      return;
    }
    // 进入巢内，落到最近的脾面上
    this.faceComb = ctx.hive.combZ.length - 1;
    this.faceDir = 1;
    this.pos.set(hive.danceFloor.x + rng.range(-8, 8),
                 hive.danceFloor.y + rng.range(-3, 6), this.faceZ());
    this.orientFlights = Math.max(this.orientFlights, 1);

    if (this.nectarLoad > 0.004) { this.unloadWait = 0; this.setState(S.UNLOAD); }
    else if (this.pollenLoad > 0.002) {
      const c = ctx.comb.findCell('pollen', this.id);
      if (c >= 0) { this.claim(c, ctx); this.work = 'storePollen'; this.setState(S.TO_CELL); }
      else this.setState(S.IDLE);
    } else this.setState(S.IDLE);
  }

  /* ---------- 卸货：交哺（trophallaxis） ---------- */
  stUnload(dt, ctx) {
    const colony = ctx.colony;
    if (!this.partner || !this.partner.alive || this.partner.state !== S.RECEIVE) {
      const r = colony.findReceiver(this.pos, this);
      if (r) {
        this.partner = r; r.partner = this; r.setState(S.RECEIVE);
        r.faceComb = this.faceComb; r.faceDir = this.faceDir;
      } else {
        this.unloadWait += dt;
        this.wanderComb(dt);
        // 等待卸货的时间过长 → 跳"振动舞"，招募更多内勤蜂来接蜜
        if (this.unloadWait > 7 && !this.trembled) {
          this.trembled = true;
          this.setState(S.TREMBLE);
          colony.log('采集蜂等不到内勤接蜜，开始跳振动舞', 'hl');
        }
        return;
      }
    }
    const p = this.partner;
    _t.copy(p.pos).addScaledVector(new THREE.Vector3(
      Math.sign(this.pos.x - p.pos.x) || 1, 0, 0), 1.5);
    _t.z = this.faceZ();
    this.walkTo(_t, dt, 1.0, this.walkSpeed * 1.4);
    // 口对口传递花蜜
    if (this.pos.distanceTo(p.pos) < 2.4) {
      const rate = PHYSIO.honeyStomach * 0.9 * dt;
      const give = Math.min(this.nectarLoad, rate);
      this.nectarLoad -= give;
      p.nectarLoad += give;
      _f.copy(p.pos).sub(this.pos).normalize();
      this.orient(_f, new THREE.Vector3(0, 0, this.faceDir), dt, 8);
    }
    if (this.nectarLoad < 0.003 || this.stateT > 14) {
      if (p) p.partner = null;
      this.partner = null;
      this.trembled = false;
      colony.stats.unloads++;
      this.afterUnload(ctx);
    }
  }

  stReceive(dt, ctx) {
    // 内勤蜂：接蜜时静止张开口器
    this.flying = false;
    if (this.partner) {
      _f.copy(this.partner.pos).sub(this.pos).normalize();
      this.orient(_f, new THREE.Vector3(0, 0, this.faceDir), dt, 8);
    }
    if (!this.partner || this.stateT > 15 || this.nectarLoad > PHYSIO.honeyStomach * 0.9) {
      if (this.partner) this.partner.partner = null;
      this.partner = null;
      const c = ctx.comb.findCell('honey', this.id);
      if (c >= 0 && this.nectarLoad > 0.002) {
        this.claim(c, ctx); this.work = 'store'; this.setState(S.TO_CELL);
      } else this.setState(S.IDLE);
    }
  }

  afterUnload(ctx) {
    const colony = ctx.colony, env = ctx.env;
    this.trips++;
    // 卸完货，评估这趟收益值不值得广而告之
    const p = this.knownPatch;
    if (p) {
      const q = ctx.flora.profitability(p);
      const threshold = DANCE.minProfitToDance * colony.danceThresholdFactor;
      if (q > threshold && env.canForage()) {
        this.danceInfo = new DanceInfo(p, env, q);
        this.danceInfo.pollenCarrier = this.pollenLoad > 0.004;
        this.setState(S.DANCE);
        colony.stats.dances++;
        return;
      }
    }
    if (this.pollenLoad > 0.002) {
      const c = ctx.comb.findCell('pollen', this.id);
      if (c >= 0) { this.claim(c, ctx); this.work = 'storePollen'; this.setState(S.TO_CELL); return; }
    }
    this.setState(S.IDLE);
  }

  /* ---------- 摇摆舞 ---------- */
  stDance(dt, ctx) {
    const info = this.danceInfo;
    if (!info) { this.setState(S.IDLE); return; }
    if (this.onEnter() || !this.danceOrigin) {
      // 舞池：靠近巢门那张脾的下部
      this.faceComb = ctx.hive.combZ.length - 1;
      this.faceDir = 1;
      this.danceOrigin = new THREE.Vector3(
        ctx.hive.danceFloor.x + rng.range(-10, 10),
        ctx.hive.danceFloor.y + rng.range(-3, 4),
        this.faceZ());
      this.circuit = 0;
      this.cycleT = 0;
      ctx.danceViz.show(this, info, ctx.env);
      ctx.colony.registerDancer(this);
    }
    this.flying = false;
    this.pos.z = damp(this.pos.z, this.faceZ(), 12, dt);

    const angle = info.combAngle(ctx.env);   // 太阳在动，舞蹈角度随之实时修正
    const runT = info.runTime;
    const loopT = 1.05;
    const total = runT + loopT;
    this.cycleT += dt;
    if (this.cycleT > total) {
      this.cycleT = 0;
      this.circuit++;
      if (this.circuit % 3 === 0) ctx.danceViz.show(this, info, ctx.env);
    }

    const dirS = this.faceDir > 0 ? 1 : -1;
    const ux = Math.sin(angle) * dirS, uy = Math.cos(angle);
    const px = -uy * dirS, py = ux * dirS;

    if (info.round) {
      // 圆圈舞：只说"附近有好东西"，不含方向信息
      const a = this.stateT * 4.2;
      const r = 1.5;
      this.pos.x = this.danceOrigin.x + Math.cos(a) * r;
      this.pos.y = this.danceOrigin.y + Math.sin(a) * r;
      _f.set(-Math.sin(a), Math.cos(a), 0);
    } else if (this.cycleT < runT) {
      // 摇摆直线段：一边直行一边以约 13 Hz 左右摆动腹部
      const t = this.cycleT / runT;
      const len = clamp(2.0 + info.distance * 0.0022, 2.2, 7.5);
      const wag = Math.sin(this.cycleT * 15 * TAU / 2) * 0.62;
      this.pos.x = this.danceOrigin.x + ux * len * t + px * wag;
      this.pos.y = this.danceOrigin.y + uy * len * t + py * wag;
      _f.set(ux, uy, 0);
      // 摇摆时整只蜂高频左右扭动
      _u.set(px * Math.sin(this.cycleT * 42) * 0.35, py * Math.sin(this.cycleT * 42) * 0.35, this.faceDir);
      this.orient(_f, _u, dt, 20);
      return;
    } else {
      // 返回起点的半圆，左右交替
      const t = (this.cycleT - runT) / loopT;
      const side = this.circuit % 2 === 0 ? 1 : -1;
      const len = clamp(2.0 + info.distance * 0.0022, 2.2, 7.5);
      const a = Math.PI * t;
      const cx = this.danceOrigin.x + ux * len * 0.5;
      const cy = this.danceOrigin.y + uy * len * 0.5;
      const r = len * 0.55;
      this.pos.x = cx + (ux * Math.cos(a) + px * side * Math.sin(a)) * r;
      this.pos.y = cy + (uy * Math.cos(a) + py * side * Math.sin(a)) * r;
      _f.set(-ux * Math.sin(a) + px * side * Math.cos(a), -uy * Math.sin(a) + py * side * Math.cos(a), 0);
    }
    this.orient(_f, new THREE.Vector3(0, 0, this.faceDir), dt, 12);

    if (this.circuit >= info.circuits || this.stateT > 26) {
      ctx.colony.unregisterDancer(this);
      this.danceInfo = null;
      if (this.pollenLoad > 0.002) {
        const c = ctx.comb.findCell('pollen', this.id);
        if (c >= 0) { this.claim(c, ctx); this.work = 'storePollen'; this.setState(S.TO_CELL); return; }
      }
      this.setState(S.IDLE);
    }
  }

  /* ---------- 振动舞：告诉蜂群"该多派人手接蜜了" ---------- */
  stTremble(dt, ctx) {
    this.flying = false;
    this.pos.z = damp(this.pos.z, this.faceZ(), 10, dt);
    const a = this.stateT * 1.7;
    this.pos.x += Math.sin(this.stateT * 19) * 0.09;
    this.pos.y += Math.cos(this.stateT * 23) * 0.07;
    _f.set(Math.cos(a), Math.sin(a), 0);
    this.orient(_f, new THREE.Vector3(0, 0, this.faceDir), dt, 6);
    ctx.colony.trembleSignal = Math.min(1, ctx.colony.trembleSignal + dt * 0.5);
    if (this.stateT > rng.range(6, 12)) { this.trembled = false; this.setState(S.UNLOAD); }
  }

  /* ---------- 跟随舞蹈 ---------- */
  stFollowDance(dt, ctx) {
    const d = this.partner;
    if (!d || d.state !== S.DANCE || !d.danceInfo) {
      this.partner = null; this.setState(S.IDLE); return;
    }
    this.faceComb = d.faceComb; this.faceDir = d.faceDir;
    // 跟随者紧贴舞者身后，用触角接触感知她的摆动与气味
    const a = this.phase + this.stateT * 2.2;
    _t.set(d.pos.x - Math.cos(a) * 1.9, d.pos.y - Math.sin(a) * 1.7, this.faceZ());
    this.walkTo(_t, dt, 0.5, this.walkSpeed * 2.2);
    if (this.stateT > rng.range(2.5, 6.5)) {
      const decoded = decodeDance(d.danceInfo, ctx.env);
      this.knownPatch = decoded.patch;
      this.recruitTarget = { x: decoded.x, z: decoded.z };
      this.partner = null;
      ctx.colony.stats.recruited++;
      this.exitPurpose = 'forage';
      this.setState(S.EXIT);
    }
  }

  /* ---------- 扇风控温 ---------- */
  stFan(dt, ctx) {
    const hive = ctx.hive, colony = ctx.colony;
    if (this.onEnter() || !this.fanSpot) {
      this.fanSpot = colony.boardSpot(this, 13, 1.5, 15);
    }
    const d = this.pos.distanceTo(this.fanSpot);
    if (d > 1.2) {
      if (ctx.hive.inside(this.pos) && this.pos.y > HIVE.origin[1] + 5) {
        this.walkTo(new THREE.Vector3(hive.entrancePos.x, HIVE.origin[1] + 2, this.faceZ()), dt, 2, this.walkSpeed * 1.8);
      } else {
        _f.copy(this.fanSpot).sub(this.pos).normalize();
        this.pos.addScaledVector(_f, Math.min(d, this.walkSpeed * 2.4 * dt));
        this.pos.y = damp(this.pos.y, this.fanSpot.y, 8, dt);
        this.orient(_f, UP, dt, 8);
        this.flying = false;
      }
      return;
    }
    // 头朝巢门、六足抓地、双翅高速扇动，把热气和水汽抽出去
    _f.set(0, 0, -1);
    this.orient(_f, UP, dt, 8);
    this.flying = true;               // 借用飞行姿以显示振翅残影
    this.vel.set(0, 0, 0);
    this.pos.y = damp(this.pos.y, this.fanSpot.y, 8, dt);
    colony.fanningNow++;
    if (this.stateT > rng.range(8, 20) || colony.needFanning <= 0) this.setState(S.IDLE);
  }

  /* ---------- 守卫 ---------- */
  stGuard(dt, ctx) {
    const hive = ctx.hive, colony = ctx.colony;
    if (colony.threat && colony.threat.alive) {
      this.setState(S.FIGHT); return;
    }
    if (this.onEnter() || !this.guardSpot) {
      this.guardSpot = colony.boardSpot(this, 26, 2, 21);
    }
    const d = this.pos.distanceTo(this.guardSpot);
    if (d > 1.5) {
      if (ctx.hive.inside(this.pos) && this.pos.y > HIVE.origin[1] + 5) {
        this.walkTo(new THREE.Vector3(hive.entrancePos.x, HIVE.origin[1] + 2, this.faceZ()), dt, 2, this.walkSpeed * 1.6);
      } else {
        _f.copy(this.guardSpot).sub(this.pos).normalize();
        this.pos.addScaledVector(_f, Math.min(d, this.walkSpeed * 1.8 * dt));
        this.pos.y = damp(this.pos.y, this.guardSpot.y, 8, dt);
        this.orient(_f, UP, dt, 6);
        this.flying = false;
      }
      return;
    }
    // 守卫蜂特有的姿态：前足抬起、触角前伸，检查每一只回巢蜜蜂的气味
    const a = Math.sin(this.stateT * 1.6 + this.phase) * 0.8;
    _f.set(Math.sin(a + this.phase) * 0.9, 0, 0.85);
    this.orient(_f, UP, dt, 4);
    this.flying = false;
    if (rng.chance(dt * 0.06)) this.guardSpot = null;
    if (this.stateT > 40) this.setState(S.IDLE);
  }

  stFight(dt, ctx) {
    const t = ctx.colony.threat;
    if (!t || !t.alive) { this.setState(S.GUARD); return; }
    // 蜂团围攻：几十只工蜂把入侵者裹成球，靠肌肉产热把它"烤"死
    const a = this.phase + this.stateT * 3.4;
    const r = 3.2 + Math.sin(this.stateT * 2 + this.phase) * 1.2;
    _t.set(t.pos.x + Math.cos(a) * r, t.pos.y + Math.sin(a * 1.3) * r * 0.7, t.pos.z + Math.sin(a) * r);
    this.flyTo(_t, dt, 1.0, 130);
    if (this.pos.distanceTo(t.pos) < 6) {
      t.hp -= dt * 0.9;
      ctx.colony.ballHeat += dt;
      if (rng.chance(dt * 0.05)) {     // 螫刺后工蜂自身也会死亡
        this.die(ctx, '守卫巢门时螫敌牺牲');
      }
    }
  }

  /* ---------- 清尸 ---------- */
  stCarry(dt, ctx) {
    const body = this.carrying;
    if (!body) { this.setState(S.IDLE); return; }
    const d = this.pos.distanceTo(body.pos);
    if (d > 2 && !body.attached) {
      _f.copy(body.pos).sub(this.pos);
      if (Math.abs(_f.z) > 3) { this.hopTo(body.pos, dt); }
      else this.walkTo(body.pos, dt, 1.5, this.walkSpeed * 1.5);
      if (this.stateT > 20) { body.carriedBy = null; this.carrying = null; this.setState(S.IDLE); }
      return;
    }
    body.attached = true;
    // 抱着尸体飞出巢外抛掉（真实蜜蜂会把尸体带到几十米外）
    const away = new THREE.Vector3(
      ctx.hive.entrancePos.x + 260, 90, ctx.hive.entrancePos.z + 340);
    const arrived = this.flyTo(away, dt, 40, 120);
    body.pos.copy(this.pos).addScaledVector(new THREE.Vector3(0, -1.6, -1.2), 1);
    if (arrived || this.stateT > 30) {
      body.carriedBy = null;
      body.attached = false;
      body.removed = true;
      this.carrying = null;
      ctx.colony.stats.removed++;
      this.setState(S.RETURN);
    }
  }

  /* ---------- 分蜂：先涌出巢门，再挂到枝头结成一串蜂团 ---------- */
  stSwarm(dt, ctx) {
    const hive = ctx.hive, p = this._swarmPt;
    if (this._swarmPhase === undefined) { this._swarmPhase = 0; this._swarmDelay = rng.range(0, 7); }
    if (this._swarmPhase === 0) {           // 依次挤出巢门
      this._swarmDelay -= dt;
      if (this._swarmDelay > 0) { if (hive.inside(this.pos)) this.wanderComb(dt); return; }
      _t.copy(hive.approachPos); _t.x += Math.sin(this.phase * 9) * 26; _t.y += Math.cos(this.phase * 7) * 14;
      if (this.flyTo(_t, dt, 14, 95) || this.stateT > 22) this._swarmPhase = 1;
    } else if (this._swarmPhase === 1) {    // 在空中盘旋成蜂云，慢慢聚拢
      this._swirl = (this._swirl || rng.range(4, 12)) - dt;
      const a = this.stateT * 1.5 + this.phase, r = 34 + 20 * Math.sin(this.phase * 5 + this.stateT);
      _t.set(p.x + Math.cos(a) * r, p.y + 12 + Math.sin(a * 1.3) * 18, p.z + Math.sin(a) * r);
      this.flyTo(_t, dt, 4, 90);
      if (this._swirl < 0) this._swarmPhase = 2;
    } else if (this._swarmPhase === 2) {
      if (this.flyTo(p, dt, 1.6, 48)) this._swarmPhase = 3;
    } else {                                // 一只拉着一只，头朝上挂着
      this.flying = false; this.vel.set(0, 0, 0);
      this.pos.lerp(p, clamp(dt * 5, 0, 1));
      _u.copy(this._swarmN); _f.set(Math.sin(this.phase + this.stateT * .2) * .5, 1, Math.cos(this.phase) * .4);
      this.orient(_f, _u, dt, 4);
    }
  }

  /* ---------- 结团越冬 ---------- */
  stCluster(dt, ctx) {
    const colony = ctx.colony;
    if (!colony.clustering) { this.setState(S.IDLE); return; }
    // 蜂群抱成球，外层蜜蜂当"保温层"，内层震颤胸肌产热
    const c = colony.clusterCenter;
    if (this.onEnter() || !this._clusterPt) {
      const a = rng.next() * TAU, b = Math.acos(rng.range(-1, 1));
      const r = Math.pow(rng.next(), 0.4) * colony.clusterRadius;
      this._clusterPt = new THREE.Vector3(
        c.x + Math.sin(b) * Math.cos(a) * r,
        c.y + Math.cos(b) * r * 0.8,
        c.z + Math.sin(b) * Math.sin(a) * r * 0.5);
    }
    this.pos.lerp(this._clusterPt, clamp(dt * 1.4, 0, 1));
    this.pos.x += Math.sin(this.stateT * 3 + this.phase) * 0.02;
    _f.set(Math.cos(this.phase), Math.sin(this.phase) * 0.2, this.faceDir * 0.4);
    this.orient(_f, new THREE.Vector3(0, 0, this.faceDir), dt, 2);
    this.flying = false;
    if (rng.chance(dt * 0.05)) this._clusterPt = null;
  }

  /* ================= 蜂王 ================= */
  updateQueen(dt, ctx) {
    const colony = ctx.colony;
    switch (this.state) {
      case S.EMERGE: {
        // 处女王出房后要先"发声"（piping），并撕毁其他王台
        this.wanderComb(dt);
        if (this.stateT > 4 && !this.piped) {
          this.piped = true;
          colony.log('处女王出房，发出"嘟嘟"的王声（piping）', 'big');
          colony.virginTearsQueenCells(this);
        }
        if (this.stateT > 8) this.setState(S.IDLE);
        break;
      }
      case S.IDLE: {
        if (this.virgin) {
          // 处女王：日龄够、天气好、下午时段 → 婚飞
          if (this.age >= MATING.virginFlightAgeMin && this.age <= MATING.virginFlightAgeMax + 6 &&
              ctx.env.hour >= MATING.flightWindow[0] && ctx.env.hour <= MATING.flightWindow[1] &&
              ctx.env.temp >= MATING.minTemp && ctx.env.rain < 0.3 && this.matings < MATING.targetMates) {
            this.setState(S.EXIT);
            colony.log(`处女王起飞婚飞（已交尾 ${this.matings} 只雄蜂）`, 'big');
            break;
          }
          this.wanderComb(dt);
          break;
        }
        // 已交尾的蜂王：不停巡视巢脾，用前足测量巢房大小，合适就转身产卵
        if (colony.canLay() && (colony.layBudget || 0) >= 1) {
          const drone = colony.wantDroneBrood();
          const c = ctx.comb.findCell('lay', this.id, { drone });
          if (c >= 0) {
            this.claim(c, ctx);
            this.work = 'lay';
            this.layDrone = drone;
            this.setState(S.TO_CELL);
            break;
          }
        }
        this.wanderComb(dt);
        break;
      }
      case S.TO_CELL: {
        const comb = ctx.comb;
        if (this.cell < 0) { this.setState(S.IDLE); break; }
        comb.mouth(this.cell, _t);
        if (Math.abs(this.faceZ() - _t.z) > 2.5) {
          if (this.hopTo(_t, dt)) this.snapToCell(this.cell, ctx);
          break;
        }
        this.snapToCell(this.cell, ctx);
        if (this.walkTo(_t, dt, 0.9, this.walkSpeed)) {
          this.setState(S.WORK);
          this.workTime = rng.range(1.6, 3.2);   // 探房 + 把腹部插进房底产卵
        }
        if (this.stateT > 25) { this.release(ctx); this.setState(S.IDLE); }
        break;
      }
      case S.WORK: {
        const comb = ctx.comb;
        comb.mouth(this.cell, _t);
        // 头先探进房口检查，随后转身把细长的腹部弯进巢房
        const t = this.stateT / this.workTime;
        const insert = smoothstep(0.35, 0.7, t);
        this.pos.x = damp(this.pos.x, _t.x, 9, dt);
        this.pos.y = damp(this.pos.y, _t.y + insert * 0.3, 9, dt);
        this.pos.z = damp(this.pos.z, _t.z - this.faceDir * insert * 1.1, 9, dt);
        _f.set(0, lerp(-0.2, 0.55, insert), this.faceDir * lerp(0.95, -0.75, insert));
        _u.set(0, lerp(0.9, 0.4, insert), this.faceDir * 0.5);
        this.orient(_f, _u, dt, 5);
        this.flying = false;
        if (this.stateT > this.workTime) {
          colony.layEgg(this.cell, this.layDrone);
          colony.layBudget = Math.max(0, (colony.layBudget || 0) - 1);
          // 高倍速下蜂王一房一房地产来不及，积压的配额直接补进子圈
          if (colony.layBudget > 4) colony.layBudget -= colony.autoLay(Math.floor(colony.layBudget - 1));
          this.release(ctx);
          this.setState(S.IDLE);
        }
        break;
      }
      case S.EXIT: this.stExit(dt, ctx); break;
      case S.TAKEOFF: {
        _t.copy(ctx.hive.approachPos); _t.y += 30;
        if (this.flyTo(_t, dt, 16, 130) || this.stateT > 6) this.setState(S.MATING);
        break;
      }
      case S.MATING: this.stQueenMating(dt, ctx); break;
      case S.SWARM: this.stSwarm(dt, ctx); break;
      case S.RETURN: {
        if (this.flyTo(ctx.hive.approachPos, dt, 16)) this.setState(S.LAND);
        break;
      }
      case S.LAND: this.stLand(dt, ctx); break;
      case S.ENTER: {
        this.stEnter(dt, ctx);
        if (this.state === S.IDLE || this.state === S.UNLOAD) {
          this.setState(S.IDLE);
          if (this.virgin && this.matings >= MATING.targetMates * 0.65) {
            this.virgin = false;
            this.mated = true;
            this.layStartAt = ctx.colony.simDays + MATING.layDelay;
            colony.log(`蜂王完成婚飞，与 ${this.matings} 只雄蜂交尾，${MATING.layDelay} 天后开始产卵`, 'big');
          }
        }
        break;
      }
      case S.CLUSTER: this.stCluster(dt, ctx); break;
      default: this.setState(S.IDLE);
    }
  }

  /** 婚飞：飞向雄蜂集结区，在空中与十余只雄蜂交尾 */
  stQueenMating(dt, ctx) {
    const dca = new THREE.Vector3(...WORLD.dcaCenter);
    const d = this.pos.distanceTo(dca);
    if (d > WORLD.dcaRadius * 0.8) {
      _t.copy(dca).add(new THREE.Vector3(rng.range(-40, 40), rng.range(-30, 30), rng.range(-40, 40)));
      this.flyTo(_t, dt, WORLD.dcaRadius * 0.7, 175);
    } else {
      // 在集结区高速盘旋，雄蜂循信息素（9-ODA）追成"彗星尾"
      const a = this.stateT * 1.1;
      _t.set(dca.x + Math.cos(a) * 90, dca.y + Math.sin(a * 0.7) * 50, dca.z + Math.sin(a) * 90);
      this.flyTo(_t, dt, 12, 170);
      ctx.colony.queenAtDCA = this;
    }
    if (this.stateT > 55 || this.matings >= MATING.targetMates ||
        ctx.env.hour > MATING.flightWindow[1] + 0.4) {
      ctx.colony.queenAtDCA = null;
      this.setState(S.RETURN);
    }
  }

  /* ================= 雄蜂 ================= */
  updateDrone(dt, ctx) {
    const colony = ctx.colony, env = ctx.env;
    switch (this.state) {
      case S.IDLE: {
        this.wanderComb(dt);
        // 雄蜂不采集、不筑巢、不哺育，靠工蜂饲喂，
        // 只在温暖的午后飞往集结区，等待处女王经过。
        if (this.age >= MATING.droneMatureAge && env.temp >= MATING.minTemp &&
            env.hour >= MATING.flightWindow[0] && env.hour <= MATING.flightWindow[1] &&
            env.rain < 0.3 && rng.chance(dt * 0.25)) {
          this.setState(S.EXIT);
          this.exitPurpose = 'dca';
        }
        break;
      }
      case S.EXIT: this.stExit(dt, ctx); break;
      case S.TAKEOFF: {
        _t.copy(ctx.hive.approachPos); _t.y += 40;
        if (this.flyTo(_t, dt, 18, 150) || this.stateT > 6) this.setState(S.DCA);
        break;
      }
      case S.DCA: this.stDroneDCA(dt, ctx); break;
      case S.RETURN: {
        if (this.flyTo(ctx.hive.approachPos, dt, 16)) this.setState(S.LAND);
        break;
      }
      case S.LAND: this.stLand(dt, ctx); break;
      case S.ENTER: { this.stEnter(dt, ctx); if (!this.outside) this.setState(S.IDLE); break; }
      case S.CLUSTER: this.stCluster(dt, ctx); break;
      default: this.setState(S.IDLE);
    }
  }

  stDroneDCA(dt, ctx) {
    const dca = new THREE.Vector3(...WORLD.dcaCenter);
    const queen = ctx.colony.queenAtDCA;
    if (queen && queen.alive && queen.state === S.MATING) {
      // 追逐处女王
      _t.copy(queen.pos).add(new THREE.Vector3(rng.range(-16, 16), rng.range(-10, 10), rng.range(-16, 16)));
      this.flyTo(_t, dt, 4, 190);
      if (this.pos.distanceTo(queen.pos) < 9 && queen.matings < MATING.targetMates) {
        queen.matings++;
        this.matings = 1;
        ctx.colony.log('一只雄蜂在空中与蜂王交尾 —— 交尾后它的生殖器断裂，随即坠地死亡', 'bad');
        // 交尾即是雄蜂生命的终点
        this.die(ctx, null, true);
        return;
      }
    } else {
      // 没有蜂王时，成千上万只雄蜂在固定空域来回巡飞
      const a = this.stateT * 0.9 + this.phase;
      const r = WORLD.dcaRadius * rng.range(0.35, 0.95);
      _t.set(dca.x + Math.cos(a) * r, dca.y + Math.sin(a * 1.7) * 60, dca.z + Math.sin(a) * r);
      this.flyTo(_t, dt, 22, 150);
    }
    if (this.stateT > 50 || ctx.env.hour > MATING.flightWindow[1] || ctx.env.rain > 0.35) {
      // 别家的雄蜂各自飞回各自的蜂巢，就此离开这片天空
      if (this.foreign) this.removed = true;
      else this.setState(S.RETURN);
    }
  }

  /* ================= 死亡 ================= */
  die(ctx, reason, falling = false) {
    if (this.dead) return;
    this.dead = true;
    this.alive = false;
    this.deadT = 0;
    this.flying = false;
    if (this.cell >= 0 && ctx) this.release(ctx);
    if (this.flower) { this.flower.occupied = null; this.flower = null; }
    if (falling) this.vel.set(rng.range(-8, 8), 0, rng.range(-8, 8));
    else this.vel.set(0, 0, 0);
    if (ctx && ctx.colony) ctx.colony.onDeath(this, reason);
  }
}
