/* ============================================================
 * 蜂群（superorganism）
 *
 * 一群蜜蜂在生物学上更像"一个个体"：单只工蜂活不过一个月，
 * 蜂群却能年复一年地存续。本模块负责所有跨个体的过程：
 *   世代更替（产卵 → 幼虫 → 封盖 → 出房）、
 *   日龄多态的劳动力分配、蜜粉的收支平衡、
 *   巢温调节、蜂王信息素、分蜂、失王与自然王台、防卫。
 * ============================================================ */
import * as THREE from 'three';
import {
  CASTE, PHYSIO, DEVELOPMENT, AGE_TASKS, LIFESPAN, SWARM, MATING,
  LIMITS, HIVE, WORLD, DANCE, seasonOf
} from '../core/config.js';
import { rng, clamp, lerp, damp, TAU, smoothstep } from '../core/util.js';
import { CELL, BROOD_CASTE } from '../hive/comb.js';
import { Bee, S } from './bee.js';

/** 正在巢外执行采集任务的状态（用于按时间结算蜜粉收入）。
 *  真实采集蜂一天的工作时间里约七成在巢外，起飞与降落也算在内。 */
const FORAGE_STATES = new Set([
  S.TAKEOFF, S.DEPART, S.FLOWER, S.FEED, S.RETURN, S.LAND, S.SEARCH
]);

export class Colony {
  constructor(deps) {
    Object.assign(this, deps);   // scene, comb, hive, flora, env, danceViz
    this.bees = [];
    this.queen = null;
    this.simDays = 0;
    this.hourAcc = 0;

    // 资源池（与巢房里的实物储量同步记账）
    this.honey = 0;
    this.pollen = 0;
    this.water = 0.4;

    // 生理与群体状态
    this.hiveTemp = 34.6;
    this.needFanning = 0;
    this.fanningNow = 0;
    this.shivering = 0;
    this.clustering = false;
    this.clusterCenter = new THREE.Vector3(
      HIVE.origin[0], HIVE.origin[1] + HIVE.combTop - HIVE.combH * 0.55, HIVE.origin[2]);
    this.clusterRadius = 14;
    this.qmp = 1;               // 蜂王信息素浓度
    this.qmpSpread = 1;
    this.trembleSignal = 0;
    this.danceThresholdFactor = 1;
    this.broodPheromone = 0;
    this.alarm = 0;
    this.ballHeat = 0;

    // 舞蹈与蜜源
    this.dancers = new Set();
    this.knownPatches = new Set();

    // 子脾
    this.broodList = [];
    this.larvaList = [];

    // 分蜂
    this.swarmState = 'none';
    this.swarmTimer = 0;
    this.queenCellNeed = 0;
    this.queenless = 0;
    this.queenAtDCA = null;
    this.threat = null;
    this.wildDrones = [];

    this.stats = {
      trips: 0, tripsToday: 0, visits: 0, dances: 0, recruited: 0, scoutTrips: 0,
      unloads: 0, cellsBuilt: 0, cleaned: 0, removed: 0, born: 0, died: 0,
      swarms: 0, honeyMade: 0
    };
    this.logs = [];
    this.onLog = null;
    this.taskCounts = {};
    this.broodCounts = { egg: 0, larva: 0, capped: 0 };
  }

  /* ================= 初始化 ================= */
  seed(workerCount = 240, droneCount = 16) {
    // 核群只有几张已造好的脾，其余还是光秃秃的巢础，得靠工蜂自己泌蜡造出来
    this.comb.seed(0.52);
    const census = this.comb.census();
    this.honey = census.honeyG;
    this.pollen = census.pollenG;

    // 蜂王
    const q = new Bee(this, CASTE.QUEEN, 320, { task: 'queen', lifespan: 1100 });
    q.mated = true;
    q.matings = 15;
    this.placeInHive(q);
    this.queen = q;
    this.bees.push(q);

    // 工蜂：日龄按真实群势分布（幼蜂多、老蜂少），且都还没到寿命尽头
    for (let i = 0; i < workerCount; i++) {
      const life = rng.range(LIFESPAN.workerSummer[0], LIFESPAN.workerSummer[1]);
      const b = new Bee(this, CASTE.WORKER, Math.pow(rng.next(), 1.4) * life * 0.82, { lifespan: life });
      b.wearAge = b.age;
      b.taskBias = rng.range(-2.5, 2.5);
      this.placeInHive(b);
      this.bees.push(b);
    }
    for (let i = 0; i < droneCount; i++) {
      const life = rng.range(LIFESPAN.drone[0], LIFESPAN.drone[1]);
      const b = new Bee(this, CASTE.DRONE, rng.next() * life * 0.7, { task: 'drone', lifespan: life });
      b.wearAge = b.age;
      this.placeInHive(b);
      this.bees.push(b);
    }

    // 建立子脾索引
    for (let i = 0; i < this.comb.total; i++) {
      const c = this.comb.content[i];
      if (c === CELL.EGG || c === CELL.LARVA || c === CELL.CAPPED_BROOD) {
        this.broodList.push(i);
        if (c === CELL.LARVA) this.larvaList.push(i);
      }
    }
    this.assignTasks(true);
    this.adultCount = this.bees.length;
    this.syncStores(true);      // 让面板一开局就有真实数值，而不是从 0 跳变

    // 一个已经存在的蜂群，本来就熟悉附近的蜜源 —— 让它带着这份"记忆"开局
    const blooming = this.flora.patches
      .filter(p => p.blooming > 0.15).sort((a, b) => a.dist - b.dist);
    for (const p of blooming.slice(0, 2)) {
      this.knownPatches.add(p);
      p.known = true;
    }
    if (blooming.length) {
      for (const b of this.bees) {
        if (b.caste === CASTE.WORKER && b.age > 20 && rng.chance(0.6)) {
          b.knownPatch = rng.pick(blooming.slice(0, 2));
          b.orientFlights = 3;
        }
      }
      this.log(`蜂群已熟悉附近的${blooming[0].cn}蜜源（约 ${(blooming[0].dist / 250).toFixed(0)} m）`);
    }

    this.log(`蜂群建立：工蜂 ${workerCount} 只、雄蜂 ${droneCount} 只、一只已交尾的蜂王`, 'big');
    this.log(`巢内已有子脾 ${this.broodList.length} 房，贮蜜 ${this.honey.toFixed(0)} g`);
  }

  placeInHive(bee) {
    const p = this.comb.randomBuiltPoint(new THREE.Vector3());
    bee.faceComb = p.comb;
    bee.faceDir = p.dir;
    bee.pos.copy(p.pos);
    bee.pos.z = this.hive.combZ[p.comb] + p.dir * this.hive.faceOffset;
    bee.setState(S.IDLE);
  }

  /* ================= 日志 ================= */
  log(msg, cls = '') {
    const entry = { t: this.clockString(), msg, cls };
    this.logs.push(entry);
    if (this.logs.length > 260) this.logs.shift();
    if (this.onLog) this.onLog(entry);
  }
  clockString() {
    const h = Math.floor(this.env.hour), m = Math.floor((this.env.hour % 1) * 60);
    return `D${this.env.dayCount} ${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }

  /* ================= 主循环 ================= */
  update(dt, simHours) {
    const ctx = {
      colony: this, comb: this.comb, hive: this.hive, flora: this.flora,
      env: this.env, danceViz: this.danceViz
    };
    this.ctx = ctx;

    // ---- 个体行为（实时） ----
    this.fanningNow = 0;
    this.retinue = this.retinueNow || 0;
    this.retinueNow = 0;
    for (let i = this.bees.length - 1; i >= 0; i--) {
      const b = this.bees[i];
      b.update(dt, ctx);
      if (b.removed || (b.dead && b.deadT > 90)) {
        this.dancers.delete(b);
        this.bees.splice(i, 1);
      }
    }
    this.separate(dt);
    // 舞者名单只保留正在跳的（有的蜜蜂会因天黑、遇险等原因中途离场）
    for (const d of this.dancers) {
      if (d.dead || d.removed || d.state !== S.DANCE) this.dancers.delete(d);
    }
    this.updateWildDrones(dt, ctx);
    if (this.threat) this.updateThreat(dt);
    if (this.swarmState === 'clustered') this.swarmReal = (this.swarmReal || 0) + dt;
    this.trembleSignal = Math.max(0, this.trembleSignal - dt * 0.12);
    this.alarm = Math.max(0, this.alarm - dt * 0.05);

    // ---- 群体过程（按模拟小时推进） ----
    this.simDays += simHours / 24;
    this.simMinutes = (this.simMinutes || 0) + simHours * 60;
    this.hourAcc += simHours;
    while (this.hourAcc >= 0.2) {
      const dh = 0.2;
      this.hourAcc -= dh;
      this.slowTick(dh);
    }
  }

  /** 起落板上的站位：在候选点里挑离同伴最远的，守卫与扇风蜂才会散开成一排排 */
  boardSpot(bee, halfW, z0, z1) {
    const h = this.hive, out = new THREE.Vector3(), c = new THREE.Vector3(); let best = -1;
    const others = [];
    for (const b of this.bees) if (b !== bee && !b.dead) { const s = b.state === S.FAN ? b.fanSpot : b.state === S.GUARD ? b.guardSpot : null; if (s) others.push(s); }
    for (let k = 0; k < 12; k++) {
      c.set(h.entrancePos.x + rng.range(-halfW, halfW), h.landingPos.y - 0.42, h.entrancePos.z + rng.range(z0, z1));
      let d = 99; for (const o of others) d = Math.min(d, o.distanceTo(c));
      if (d > best) { best = d; out.copy(c); }
    }
    return out;
  }

  /** 同一脾面上的蜜蜂互相让位：身体不会叠进身体里 */
  separate(dt) {
    const grid = this._grid || (this._grid = new Map()), C = 3.2; grid.clear();
    for (const b of this.bees) {
      if (b.dead || b.flying || (b.outside && !b.piloted) || b.removed || (b.piloted && !b.danceInfo) || b.state === S.GUARD || b.state === S.FAN || b.state === S.ENTER || b.state === S.CLUSTER) continue;
      const k = (b.faceComb * 2 + (b.faceDir > 0 ? 1 : 0)) * 1e6 + (Math.floor((b.pos.x + 60) / C)) * 1000 + Math.floor(b.pos.y / C);
      b._gk = k; const l = grid.get(k); if (l) l.push(b); else grid.set(k, [b]);
    }
    const push = Math.min(1, dt * 5);
    for (const list of grid.values()) for (const a of list) {
      const anchored = a.piloted || a.state === S.WORK || a.state === S.DANCE || a.caste === CASTE.QUEEN;
      if (anchored) continue;
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
        const l = grid.get(a._gk + i * 1000 + j); if (!l) continue;
        for (const b of l) {
          if (a === b || a.partner === b) continue;
          const dx = a.pos.x - b.pos.x, dy = a.pos.y - b.pos.y, d = Math.hypot(dx, dy), dancer = b.piloted || b.state === S.DANCE, R = b.piloted ? 3.2 : dancer ? 2.9 : b.caste === CASTE.QUEEN ? 2.7 : 2.15;
          if (d >= R) continue; const f = (R - d) * push * 0.5 / Math.max(d, 0.05);
          a.pos.x += (d < 0.05 ? Math.cos(a.phase) * 0.1 : dx * f); a.pos.y += (d < 0.05 ? Math.sin(a.phase) * 0.1 : dy * f);
        }
      }
    }
  }

  slowTick(dh) {
    this.updateBrood(dh);
    this.updateAging(dh);
    this.updateForagingIncome(dh);
    this.updateMetabolism(dh);
    this.updateTemperature(dh);
    this.updatePheromones(dh);
    this.updateQueenCells(dh);
    this.updateSwarm(dh);
    this.assignTasks(false);
    this.resolveQueenRivalry();
    this.syncStores();

    // 产卵配额按模拟时间累积，与画面帧率、播放倍速无关
    this.computeLayRate();
    this.layBudget = Math.min(48, (this.layBudget || 0) + this.layRate * dh / 24);

    // 换日
    if (Math.floor(this.env.hour) === 0 && !this._daySwitched) {
      this._daySwitched = true;
      this.onNewDay();
    } else if (Math.floor(this.env.hour) !== 0) this._daySwitched = false;
  }

  onNewDay() {
    this.stats.tripsToday = 0;
    const s = seasonOf(this.env.dayOfYear);
    const net = (this.todayIn || 0) - (this.todayOut || 0);
    this.log(`—— 第 ${this.env.dayCount} 天（${s.cn}季）：工蜂 ${this.countCaste(CASTE.WORKER)} 只，` +
      `贮蜜 ${this.honey.toFixed(0)} g（昨日进 ${(this.todayIn || 0).toFixed(1)} / 耗 ${(this.todayOut || 0).toFixed(1)}，` +
      `${net >= 0 ? '净增' : '净减'} ${Math.abs(net).toFixed(1)} g）——`, 'hl');
    this.yesterdayIn = this.todayIn || 0;
    this.yesterdayOut = this.todayOut || 0;
    this.todayIn = 0;
    this.todayOut = 0;
    // 秋季蜜源枯竭时，工蜂会把雄蜂拖出巢外，任其冻饿而死
    if ((s.id === 'autumn' || this.flora.totalBlooming() < 0.4) && this.countCaste(CASTE.DRONE) > 3) {
      const drones = this.bees.filter(b => b.caste === CASTE.DRONE && !b.dead);
      const n = Math.ceil(drones.length * 0.35);
      for (let i = 0; i < n; i++) drones[i].die(this.ctx, '蜜源断绝，被工蜂驱逐出巢');
      if (n > 0) this.log(`蜜源断绝，工蜂驱逐了 ${n} 只雄蜂 —— 这是蜂群过冬前的例行清算`, 'bad');
    }
  }

  /* ================= 子脾发育 ================= */
  updateBrood(dh) {
    const comb = this.comb;
    const dd = dh / 24;
    let egg = 0, larva = 0, capped = 0;
    const emerged = [];
    this.larvaList.length = 0;

    // 哺育能力：每条幼虫需要约 2.6 只哺育蜂
    const nurses = this.taskCounts.nurse || 0;
    let larvaCount = 0;
    for (const i of this.broodList) if (comb.content[i] === CELL.LARVA) larvaCount++;
    const careRatio = larvaCount > 0 ? clamp(nurses / (larvaCount * PHYSIO.nursePerLarva), 0, 1) : 1;
    const foodRatio = clamp(Math.min(this.honey / 5, this.pollen / 2.5), 0, 1);
    this.foodRatio = foodRatio;
    this.broodCare = careRatio * (0.35 + 0.65 * foodRatio);

    for (let k = this.broodList.length - 1; k >= 0; k--) {
      const i = this.broodList[k];
      const c = comb.content[i];
      if (c !== CELL.EGG && c !== CELL.LARVA && c !== CELL.CAPPED_BROOD) {
        this.broodList.splice(k, 1);
        continue;
      }
      comb.broodT[i] += dd;
      const isDrone = comb.broodCaste[i] === BROOD_CASTE.DRONE;
      const dev = isDrone ? DEVELOPMENT.drone : DEVELOPMENT.worker;
      const t = comb.broodT[i];

      if (c === CELL.EGG) {
        egg++;
        // 卵在第 3 天孵化，工蜂随即开始投喂蜂王浆
        if (t >= dev.egg) { comb.content[i] = CELL.LARVA; comb.dirty = true; }
      } else if (c === CELL.LARVA) {
        larva++;
        this.larvaList.push(i);
        // 真正断粮（尤其是缺花粉）时，工蜂才会吃掉幼虫来保全成年蜂群；
        // 只是哺育蜂偏少并不会触发食子，那时只是幼虫发育得慢一些。
        if (this.foodRatio < 0.5 && rng.chance(dh * 0.05 * (1 - this.foodRatio))) {
          comb.content[i] = CELL.DIRTY;
          comb.broodT[i] = 0;
          comb.dirty = true;
          this.broodList.splice(k, 1);
          this.stats.cannibalized = (this.stats.cannibalized || 0) + 1;
          continue;
        }
        if (t >= dev.larva) {
          // 幼虫吐丝作茧，工蜂用多孔的蜡盖把它封起来
          comb.content[i] = CELL.CAPPED_BROOD;
          comb.dirty = true;
        }
      } else {
        capped++;
        if (t >= dev.capped) {
          emerged.push(i);
          this.broodList.splice(k, 1);
        }
      }
    }
    this.broodCounts = { egg, larva, capped };

    for (const i of emerged) this.emergeBee(i);
  }

  emergeBee(cellIdx) {
    const comb = this.comb;
    const isDrone = comb.broodCaste[cellIdx] === BROOD_CASTE.DRONE;
    comb.content[cellIdx] = CELL.DIRTY;    // 空房留下蛹衣与碎屑，需要清理蜂打扫
    comb.broodT[cellIdx] = 0;
    comb.dirty = true;

    if (this.bees.length >= LIMITS.maxBees) return;
    const winter = seasonOf(this.env.dayOfYear).id === 'winter' ||
                   (this.env.dayOfYear > 270 && this.flora.totalBlooming() < 0.5);
    const b = new Bee(this, isDrone ? CASTE.DRONE : CASTE.WORKER, 0, {
      task: isDrone ? 'drone' : 'clean',
      lifespan: isDrone ? rng.range(LIFESPAN.drone[0], LIFESPAN.drone[1])
        : winter ? rng.range(LIFESPAN.workerWinter[0], LIFESPAN.workerWinter[1])
                 : rng.range(LIFESPAN.workerSummer[0], LIFESPAN.workerSummer[1])
    });
    b.taskBias = rng.range(-2.5, 2.5);
    comb.mouth(cellIdx, b.pos);
    b.snapToCell(cellIdx, this.ctx || { comb, hive: this.hive });
    b.setState(S.IDLE);
    this.bees.push(b);
    this.stats.born++;
    if (this.stats.born % 25 === 0) {
      this.log(`又有 25 只新蜂咬破蜡盖出房 —— 出房时它们浑身湿软、绒毛蓬松`, '');
    }
  }

  /* ================= 衰老与死亡 ================= */
  updateAging(dh) {
    const dd = dh / 24;
    for (const b of this.bees) {
      if (b.dead || b.piloted) continue;      // 玩家附身期间不会老死
      b.age += dd;
      if (b.caste === CASTE.QUEEN) {
        if (b.virgin && b.age > MATING.virginFlightAgeMax + 10 && !b.mated) {
          // 迟迟没能交尾的处女王会变成"产雄性王"，蜂群就此走向衰亡
          if (!b.droneLayer) {
            b.droneLayer = true;
            this.log('处女王错过交尾期，成了只能产未受精卵的"产雄性王"', 'bad');
          }
        }
        if (b.age > b.lifespan) b.die(this.ctx, '蜂王衰老');
        continue;
      }
      // 采集蜂的翅膀会飞到磨损破裂，衰老得比内勤蜂快得多，
      // 而且多数最终死在野外，而不是死在巢里。
      const wearFactor = b.task === 'forage' || b.task === 'scout' ? 1.4 : 1;
      b.wearAge = (b.wearAge ?? b.age) + dd * wearFactor;
      if (b.wearAge > b.lifespan) {
        if (b.outside) { b.removed = true; this.stats.died++; this.onDeath(b, null, true); }
        else b.die(this.ctx, null);
      } else if (b.outside && rng.chance(dh * 0.0010)) {
        // 野外风险：鸟类、蜘蛛、风雨
        b.removed = true; this.stats.died++;
        this.onDeath(b, null, true);
      }
    }
  }

  onDeath(bee, reason, inField = false) {
    if (bee.foreign) return;          // 别家的雄蜂不计入本群的生死簿
    this.stats.died++;
    if (bee === this.queen) {
      this.queen = null;
      this.queenless = 0.01;
      this.log('蜂王死亡！蜂群在几小时内就会察觉 —— 蜂王信息素消失，工蜂开始骚动', 'bad');
    }
    if (reason) {
      const cn = bee.caste === CASTE.DRONE ? '雄蜂' : bee.caste === CASTE.QUEEN ? '蜂王' : '工蜂';
      this.log(`${cn} #${bee.id}：${reason}`, 'bad');
    }
  }

  /* ================= 物质代谢 ================= */
  updateMetabolism(dh) {
    let eat = 0;
    let adults = 0, foragers = 0;
    for (const b of this.bees) {
      if (b.dead) continue;
      adults++;
      const isForager = b.task === 'forage' || b.task === 'scout' || b.outside;
      if (isForager) foragers++;
      eat += (isForager ? PHYSIO.foragerEat : PHYSIO.adultEat) * (dh / 24);
    }
    // 蜂王与雄蜂由工蜂喂养，消耗更高
    eat += (this.queen ? PHYSIO.adultEat * 2.5 : 0) * (dh / 24);

    // 幼虫：蜜提供能量、花粉提供蛋白质，两者缺一不可
    const larvae = this.broodCounts.larva;
    const needHoney = larvae * PHYSIO.larvaHoney * (dh / 24);
    const needPollen = larvae * PHYSIO.larvaPollen * (dh / 24);
    eat += needHoney;

    // 震颤产热额外耗蜜 —— 寒冷的夜里，蜂群靠烧蜂蜜给孩子取暖
    eat += this.shivering * adults * 0.00035 * dh;

    this.consumeHoney(eat);
    this.consumePollen(needPollen);
    this.adultCount = adults;
    this.foragerCount = foragers;

    if (this.honey < 1.5 && !this._starveWarned) {
      this._starveWarned = true;
      this.log('贮蜜即将耗尽！蜂群面临饥饿，蜂王会停止产卵', 'bad');
    } else if (this.honey > 8) this._starveWarned = false;

    // 未成熟的稀蜜逐步脱水成熟并封盖（扇风蜂的功劳）
    this.ripenNectar(dh);
  }

  consumeHoney(g) {
    const take = Math.min(this.honey, g);
    this.honey -= take;
    this.todayOut = (this.todayOut || 0) + take;
    this._pendingHoneyDraw = (this._pendingHoneyDraw || 0) + take;
    if (this._pendingHoneyDraw > 0.35) { this.drawFromCells(this._pendingHoneyDraw, 'honey'); this._pendingHoneyDraw = 0; }
    return take;
  }
  consumePollen(g) {
    const take = Math.min(this.pollen, g);
    this.pollen -= take;
    this._pendingPollenDraw = (this._pendingPollenDraw || 0) + take;
    if (this._pendingPollenDraw > 0.25) { this.drawFromCells(this._pendingPollenDraw, 'pollen'); this._pendingPollenDraw = 0; }
    return take;
  }

  /** 从巢房里真正取走食物（蜜蜂总是先吃离蜂团最近的储备） */
  drawFromCells(g, type) {
    const comb = this.comb;
    const want = type === 'honey' ? [CELL.HONEY, CELL.NECTAR] : [CELL.POLLEN];
    let left = g;
    const list = comb.byNest;
    for (let k = 0; k < list.length && left > 1e-6; k++) {
      const i = list[k];
      const c = comb.content[i];
      if (!want.includes(c)) continue;
      const avail = c === CELL.HONEY ? PHYSIO.honeyPerCell : comb.amount[i] * (c === CELL.NECTAR ? PHYSIO.nectarToHoney : 1);
      const take = Math.min(avail, left);
      left -= take;
      if (c === CELL.HONEY) {
        comb.amount[i] = Math.max(0, PHYSIO.honeyPerCell - take);
        comb.content[i] = comb.amount[i] < 0.02 ? CELL.EMPTY : CELL.NECTAR;
        if (comb.content[i] === CELL.NECTAR) comb.amount[i] /= PHYSIO.nectarToHoney;
      } else {
        const raw = c === CELL.NECTAR ? take / PHYSIO.nectarToHoney : take;
        comb.amount[i] = Math.max(0, comb.amount[i] - raw);
        if (comb.amount[i] < 0.01) { comb.content[i] = CELL.EMPTY; comb.amount[i] = 0; }
      }
      comb.dirty = true;
    }
  }

  /** 花蜜含水量约 40–70%，必须降到 18% 以下才封盖，否则会发酵 */
  ripenNectar(dh) {
    const comb = this.comb;
    const rate = 0.03 + this.fanningNow * 0.004;
    let n = 0;
    const start = this._ripenCursor || 0;
    for (let k = 0; k < 900; k++) {
      const i = (start + k) % comb.total;
      if (comb.content[i] === CELL.NECTAR && comb.amount[i] >= PHYSIO.honeyPerCell * 0.94) {
        if (rng.chance(rate * dh * 6)) {
          comb.content[i] = CELL.HONEY;
          comb.amount[i] = PHYSIO.honeyPerCell;
          comb.dirty = true;
          n++;
        }
      }
    }
    this._ripenCursor = (start + 900) % comb.total;
    if (n > 0) this.stats.honeyMade += n;
  }

  syncStores(force = false) {
    // 定期以巢房实物为准校正账面（防止浮点漂移）
    this._syncTimer = (this._syncTimer || 0) + 1;
    if (!force && this._syncTimer % 24 !== 0) return;
    const c = this.comb.census();
    this.honey = c.honeyG;
    this.pollen = c.pollenG;
    this.combBuilt = c.built / this.comb.total;
    this.combFull = 1 - c.empty / Math.max(1, c.built);
    this.emptyCells = c.empty;
    // 拥挤度：蜂数相对于已造好的巢脾面积。
    // 真正逼出分蜂的是"蜂多脾少"——箱内挤满了蜂、蜂王无处产卵、
    // 信息素也传不匀，而不是简单的巢房占用比例。
    this.crowding = clamp((this.adultCount || this.bees.length) /
                          Math.max(1, c.built * 0.22), 0, 2);
    this.census = c;
  }

  /* ================= 巢温调节 ================= */
  updateTemperature(dh) {
    const env = this.env;
    const pop = this.adultCount || this.bees.length;
    // 蜂群是恒温超个体：育儿区常年维持在 34.5–35.5 °C
    const insulTau = 1.1;                       // 箱体热惯性（小时）
    const metabolic = clamp(pop / 420, 0, 1) * 6.5;
    const target = env.temp + metabolic;
    let T = this.hiveTemp + (target - this.hiveTemp) * clamp(dh / insulTau, 0, 1);
    const ideal = PHYSIO.broodTempIdeal;
    // 群势决定调温能力：蜂少了既产不出热，也扇不动风
    const capacity = clamp(pop / 200, 0.12, 1);

    // 主动升温：工蜂脱开翅膀空转胸部飞行肌，单只蜂的胸温可达 44 °C。
    // 这是蜂群把育儿区稳定在 34–35 °C 的主力，代价是大量耗蜜。
    // 产热是按需调节的，不是全开或全关，所以这里取"缺多少补多少、但受能力上限约束"。
    this.shivering = 0;
    if (T < ideal && this.honey > 0.5) {
      const maxHeat = 26 * capacity * dh;
      const heat = Math.min(ideal - T, maxHeat);
      T += heat;
      this.shivering = heat / Math.max(maxHeat, 1e-6);
    }

    // 主动降温：巢门扇风形成穿堂气流，并采水回巢摊成水膜靠蒸发吸热
    const excess = T - ideal;
    this.needFanning = excess > 0.3 ? Math.ceil(clamp(excess * 9, 1, 34)) : 0;
    if (excess > 0) {
      const maxCool = (0.4 + this.fanningNow * 0.45) * dh;
      T -= Math.min(excess, maxCool);
    }

    this.hiveTemp = clamp(T, -5, 48);

    // 严寒结团
    const wasCluster = this.clustering;
    this.clustering = env.temp < PHYSIO.clusterTemp && !env.canForage();
    // 早春每晚都会结团散团，逐次播报会把日志刷屏，故限制播报频率
    if (this.clustering !== wasCluster && this.simDays - (this._clusterLogAt ?? -9) > 2.5) {
      this._clusterLogAt = this.simDays;
      if (this.clustering) this.log('气温跌破 8 °C，蜂群在子脾中央抱成蜂球，靠震颤维持核心温度', 'hl');
      else this.log('气温回升，蜂团散开，工蜂重新爬满巢脾');
    }
    this.clusterRadius = clamp(6 + Math.sqrt(pop) * 0.62, 8, 26);
  }

  /* ================= 信息素 ================= */
  updatePheromones(dh) {
    // 蜂王信息素（QMP）由侍从蜂通过舔舐和交哺一级级传遍全群，
    // 它抑制工蜂卵巢发育、抑制王台的建造 —— 蜂群"有王"的凭据。
    const hasQueen = this.queen && this.queen.alive;
    if (hasQueen && !this.queen.virgin) {
      const crowding = clamp(1 - (this.adultCount || 0) / (SWARM.popThreshold * 1.15), 0.25, 1);
      const ageF = clamp(1 - (this.queen.age - 700) / 900, 0.35, 1);
      this.qmp = damp(this.qmp, crowding * ageF, 0.9, dh);
      this.queenless = 0;
    } else {
      // 处女王只分泌很少的蜂王信息素，蜂群因此显得"半失王"，
      // 但巢里确实有王，就不会再改造急造王台了
      this.qmp = damp(this.qmp, hasQueen ? 0.30 : 0.02, 1.6, dh);
      if (hasQueen) this.queenless = 0; else this.queenless += dh / 24;
    }
    this.broodPheromone = clamp((this.broodCounts.larva) / 220, 0, 1);
    // 幼虫信息素直接刺激采集蜂多带花粉回来
    this.pollenDemand = clamp(this.broodPheromone * 1.4 - this.pollen / 26, 0, 1);

    // 确实无王、且巢里一个王台都没有 → 工蜂立即用 1–3 日龄的小幼虫改造急造王台
    if (!hasQueen && this.comb.queenCells.length === 0 && this.queenless > 0.15) {
      const n = rng.int(2, 4);
      for (let i = 0; i < n; i++) this.comb.addQueenCell('emergency');
      this.log(`蜂群察觉失王，改造 ${n} 个急造王台 —— 把 3 日龄以内的工蜂幼虫改喂蜂王浆`, 'big');
    }
  }

  /* ================= 王台 ================= */
  startQueenCell() {
    if (this.comb.queenCells.length >= 12) return;
    this.comb.addQueenCell('swarm');
    this.queenCellNeed = Math.max(0, this.queenCellNeed - 1);
  }

  updateQueenCells(dh) {
    const comb = this.comb;
    for (let i = comb.queenCells.length - 1; i >= 0; i--) {
      const qc = comb.queenCells[i];
      qc.age += dh / 24;
      qc.progress = clamp(qc.age / 3.5, 0, 1);
      if (!qc.capped && qc.age > 5.5) {
        qc.capped = true;
        this.log('王台封盖 —— 距离新蜂王出房还有约 8 天', 'hl');
      }
      if (qc.age > DEVELOPMENT.queen.capped) {
        comb.removeQueenCell(qc);
        this.hatchVirginQueen(qc);
      }
    }
    comb.updateQueenCells();
  }

  hatchVirginQueen(qc) {
    if (this.queen && this.queen.alive && !this.queen.virgin) {
      // 老王仍在 → 交替（supersedure）：两王短暂并存，或老王被围杀
      this.log('新蜂王出房，而老王仍在巢中 —— 蜂群进入"交替"状态', 'hl');
      if (rng.chance(0.6)) this.queen.die(this.ctx, '被工蜂围成蜂球处决，让位给新王');
    }
    const q = new Bee(this, CASTE.QUEEN, 0, { task: 'queen', virgin: true, lifespan: rng.range(700, 1400) });
    q.virgin = true;
    q.pos.set(qc.x, qc.y, qc.z);
    q.faceDir = qc.face;
    q.setState(S.EMERGE);
    this.bees.push(q);
    this.queen = q;
    this.log('一只处女王咬开王台盖出房', 'big');
  }

  /**
   * 一巢不容二王：若同时出了两只处女王，她们会用光滑的螫针反复对刺，
   * 直到只剩一只。已交尾的、或日龄更大的通常胜出。
   */
  resolveQueenRivalry() {
    const queens = this.bees.filter(b => b.caste === CASTE.QUEEN && !b.dead);
    if (queens.length < 2) {
      if (queens.length === 1) this.queen = queens[0];
      return;
    }
    queens.sort((a, b) => (b.mated ? 1 : 0) - (a.mated ? 1 : 0) || b.age - a.age);
    const winner = queens[0];
    for (let i = 1; i < queens.length; i++) {
      queens[i].die(this.ctx, null);
    }
    this.queen = winner;
    this.log('两只蜂王相遇，以螫针决斗 —— 一巢不容二王，败者当场毙命', 'bad');
  }

  virginTearsQueenCells(virgin) {
    // 先出房的处女王会去撕开其他王台，把还没出生的对手蜇死
    const cells = [...this.comb.queenCells];
    let n = 0;
    for (const qc of cells) {
      if (rng.chance(0.85)) { this.comb.removeQueenCell(qc); n++; }
    }
    if (n > 0) this.log(`处女王撕毁了 ${n} 个王台，除掉尚未出房的姐妹 —— 蜂群里只容得下一只蜂王`, 'bad');
  }

  /* ================= 产卵 ================= */
  canLay() {
    const q = this.queen;
    if (!q || !q.alive || q.virgin) return false;
    if (q.layStartAt && this.simDays < q.layStartAt) return false;
    if (this.clustering) return false;
    if (this.honey < 1.2) return false;
    if (this.hiveTemp < 31) return false;
    return true;
  }

  /** 日产卵量：受季节、蜜粉贮备、哺育力、巢温与蜂王信息素共同限制 */
  computeLayRate() {
    if (!this.canLay()) { this.layRate = 0; return 0; }
    const season = seasonOf(this.env.dayOfYear).id;
    const seasonF = season === 'spring' ? 1.0 : season === 'summer' ? 0.88 : season === 'autumn' ? 0.32 : 0.04;
    const foodF = clamp(Math.min(this.honey / 12, this.pollen / 4), 0.08, 1);
    // 哺育力是"上限"而不是"驱动力"：只要群里还有足够多的适龄幼蜂
    // （3–12 日龄、咽下腺正处于分泌高峰）能照料更多幼虫，蜂王就照产不误；
    // 一旦幼虫数逼近哺育能力，产卵才会被压下来。
    const capacity = this.nursePotential / PHYSIO.nursePerLarva;
    const headroom = capacity - this.broodCounts.larva;
    const nurseF = clamp(headroom / Math.max(8, capacity * 0.45), 0.05, 1);
    // 限制产卵的是"子圈里还有多少现成的空房"，而不是全脾的占用比例
    const spaceF = clamp((this.emptyCells ?? 200) / 150, 0.06, 1);
    const dayF = this.env.isDay ? 1 : 0.6;
    this.layRate = PHYSIO.maxLayPerDay * seasonF * foodF * nurseF *
                   Math.min(1, spaceF) * dayF * this.qmpLayFactor();
    return this.layRate;
  }
  qmpLayFactor() { return clamp(0.4 + this.qmp * 0.8, 0.2, 1.2); }

  /** 时间被压缩时，蜂王来不及一房一房地产 —— 超出的份额直接落到最靠近子圈中心的空房里 */
  autoLay(n) {
    let laid = 0;
    for (let k = 0; k < n; k++) {
      const drone = this.wantDroneBrood();
      const c = this.comb.findCell('lay', -1, { drone, maxScan: 600 });
      if (c < 0) break;
      this.layEgg(c, drone);
      laid++;
    }
    return laid;
  }

  wantDroneBrood() {
    const season = seasonOf(this.env.dayOfYear).id;
    if (season === 'autumn' || season === 'winter') return false;
    const drones = this.countCaste(CASTE.DRONE);
    const workers = this.countCaste(CASTE.WORKER);
    // 健康的蜂群会主动培育 5–15% 的雄蜂，为周边处女王提供交尾对象
    return drones < workers * 0.09 && this.honey > 8 && rng.chance(0.25);
  }

  layEgg(cellIdx, drone) {
    const comb = this.comb;
    if (comb.content[cellIdx] !== CELL.EMPTY) return;
    comb.content[cellIdx] = CELL.EGG;
    comb.broodT[cellIdx] = 0;
    // 蜂王用前足测量房宽：工蜂房产受精卵（雌），雄蜂房产未受精卵（雄）
    comb.broodCaste[cellIdx] = drone ? BROOD_CASTE.DRONE : BROOD_CASTE.WORKER;
    comb.dirty = true;
    this.broodList.push(cellIdx);
    this.stats.eggs = (this.stats.eggs || 0) + 1;
  }

  /* ================= 采集收获的记账 =================
   * 一次真实的采集飞行约 40 分钟、带回约 40 mg 花蜜，一只采集蜂一天飞 10–15 趟。
   * 而画面上一趟飞行只演几十秒，其间却流逝了好几个模拟小时 ——
   * 若按"看到几趟算几趟"记账，蜂群的收支就会随播放倍速而变，这显然不对。
   *
   * 因此收获在群体尺度上按时间结算：谁在外面、去的是哪片蜜源、那片蜜源多甜多远，
   * 决定了每一模拟小时流进巢里多少蜜和粉。画面上的每一次飞行、访花、卸蜜、
   * 跳舞，都是这一过程的可视化，而不是记账单位 —— 但"有多少蜂在外面"
   * 恰恰是舞蹈招募涌现出来的，所以两者依然紧紧咬合。
   */
  updateForagingIncome(dh) {
    let inField = 0;
    for (const b of this.bees) if (!b.dead && FORAGE_STATES.has(b.state)) inField++;
    this.foragingNow = inField;

    if (!this.env.canForage()) { this.nectarRate = 0; return; }
    let nect = 0, poll = 0, force = 0;
    for (const b of this.bees) {
      if (b.dead || b.caste !== CASTE.WORKER) continue;
      if (b.task !== 'forage' && b.task !== 'scout') continue;
      const p = b.knownPatch;
      // 还没有蜜源信息的蜂在四处侦察，收获很少但不为零
      const q = p && p.blooming > 0.05 ? this.flora.profitability(p) : 0.18;
      if (q <= 0.01) continue;
      force++;
      // 一只采集蜂一天带回约 480 mg 花蜜或 140 mg 花粉，
      // 这是在大约 7 小时可飞行的天气窗口里完成的，故按小时结算。
      // 蜜源好坏的影响是放大的：大流蜜期一只采集蜂能带回平时的两三倍，
      // 而蜜源一断，收入几乎归零 —— 蜂群的丰年与荒年正是这样拉开的。
      const qm = 0.35 + 1.9 * clamp(q, 0, 1);
      if (b.wantsPollen) poll += (0.140 / 7) * qm * dh;
      else nect += (0.480 / 7) * qm * dh;
    }
    this.foragingForce = force;
    this.nectarRate = dh > 0 ? nect * 24 / dh : 0;
    if (nect > 0) this.depositNectar(nect * PHYSIO.nectarToHoney);
    if (poll > 0) this.depositPollen(poll);
  }

  /**
   * 把花蜜灌进巢房。amount 以成熟蜜的克数计。
   * 入库顺序沿 byHoney（越靠外、越靠上越优先），
   * 于是蜜圈自然地从子圈外缘向上向外铺开 —— 这正是真实巢脾的样子。
   */
  depositNectar(g) {
    const comb = this.comb;
    const list = comb.byHoney;
    let left = g;
    for (let k = 0; k < list.length && left > 1e-5; k++) {
      const i = list[k];
      if (comb.built[i] < 0.95) continue;
      const ct = comb.content[i];
      if (ct !== CELL.EMPTY && ct !== CELL.NECTAR) continue;
      const room = PHYSIO.honeyPerCell - comb.amount[i];
      if (room <= 1e-5) continue;
      const put = Math.min(room, left);
      comb.content[i] = CELL.NECTAR;
      comb.amount[i] += put;
      left -= put;
    }
    const stored = g - left;
    this.honey += stored;
    this.stats.nectarIn = (this.stats.nectarIn || 0) + stored;
    this.todayIn = (this.todayIn || 0) + stored;
    if (stored > 0) comb.dirty = true;
    return stored;
  }

  /** 花粉存在紧贴子圈的"花粉环"里，方便哺育蜂随取随用 */
  depositPollen(g) {
    const comb = this.comb;
    const list = comb.byNest;
    let left = g;
    for (let k = 0; k < list.length && left > 1e-5; k++) {
      const i = list[k];
      if (comb.built[i] < 0.95) continue;
      const ct = comb.content[i];
      if (ct !== CELL.EMPTY && ct !== CELL.POLLEN) continue;
      if (ct === CELL.EMPTY && (comb.nestDist[i] < 7 || comb.nestDist[i] > 30)) continue;
      const room = PHYSIO.pollenPerCell - comb.amount[i];
      if (room <= 1e-5) continue;
      const put = Math.min(room, left);
      comb.content[i] = CELL.POLLEN;
      comb.amount[i] += put;
      left -= put;
    }
    const stored = g - left;
    this.pollen += stored;
    if (stored > 0) comb.dirty = true;
    return stored;
  }

  /* ================= 哺育 ================= */
  findHungryLarva() {
    if (this.larvaList.length === 0) return -1;
    for (let k = 0; k < 8; k++) {
      const i = this.larvaList[Math.floor(rng.next() * this.larvaList.length)];
      if (this.comb.content[i] === CELL.LARVA) return i;
    }
    return -1;
  }

  feedLarva(cellIdx, bee) {
    if (this.comb.content[cellIdx] !== CELL.LARVA) return;
    // 哺育蜂用咽下腺分泌的蜂王浆饲喂 3 日龄内的幼虫，
    // 之后改喂蜂蜜与花粉调成的"蜂粮"
    const t = this.comb.broodT[cellIdx];
    const royal = t < 6;
    this.consumeHoney(0.004);
    this.consumePollen(royal ? 0.0016 : 0.0009);
    this.stats.fed = (this.stats.fed || 0) + 1;
  }

  /* ================= 内勤与舞蹈 ================= */
  findReceiver(pos, forager) {
    let best = null, bd = 34;
    for (const b of this.bees) {
      if (b.dead || b === forager) continue;
      if (b.task !== 'receive') continue;
      if (b.state !== S.IDLE) continue;
      if (b.nectarLoad > PHYSIO.honeyStomach * 0.6) continue;
      const d = b.pos.distanceTo(pos);
      if (d < bd) { bd = d; best = b; }
    }
    return best;
  }

  registerDancer(b) { this.dancers.add(b); }
  unregisterDancer(b) { this.dancers.delete(b); }

  findDancer(pos) {
    let best = null, bd = DANCE.followRadius;
    for (const d of this.dancers) {
      if (d.state !== S.DANCE) continue;
      const dd = d.pos.distanceTo(pos);
      if (dd < bd) { bd = dd; best = d; }
    }
    return best;
  }

  discoverPatch(patch, bee) {
    if (!this.knownPatches.has(patch)) {
      this.knownPatches.add(patch);
      patch.known = true;
      const dirName = this.compass(patch.center.x, patch.center.z);
      this.log(`侦察蜂在${dirName}方约 ${(patch.dist / 250).toFixed(0)} m 处发现${patch.cn}花丛`, 'big');
    }
  }

  compass(x, z) {
    const az = this.env.azimuthOf(x, z) * 180 / Math.PI;
    const names = ['正北', '东北', '正东', '东南', '正南', '西南', '正西', '西北'];
    return names[Math.round(az / 45) % 8];
  }

  findCorpseInHive() {
    for (const b of this.bees) {
      if (b.dead && !b.carriedBy && !b.removed && this.hive.inside(b.pos)) return b;
    }
    return null;
  }

  /* ================= 劳动力分配 =================
   * 日龄多态（age polyethism）给出默认倾向，
   * 但真正决定去干什么的是"群体当下缺什么"：
   * 哺育蜂不够就有人提前转岗，采集蜂损失惨重时年轻蜂会提早出巢，
   * 蜜源大流蜜时内勤蜂比例上升 —— 这套弹性正是蜂群的韧性来源。
   */
  assignTasks(force) {
    const counts = {};
    for (const t of AGE_TASKS) counts[t.task] = 0;
    counts.scout = 0; counts.idle = 0;

    const workers = [];
    for (const b of this.bees) {
      if (b.dead || b.caste !== CASTE.WORKER || b._leaving) continue;
      workers.push(b);
      counts[b.task] = (counts[b.task] || 0) + 1;
    }
    const N = workers.length || 1;

    // 潜在哺育力：3–12 日龄的工蜂，此时咽下腺发育到高峰、能分泌蜂王浆
    let potential = 0;
    for (const b of workers) if (b.age >= 2.5 && b.age <= 13) potential++;
    this.nursePotential = potential;

    // ---- 需求评估 ----
    const larvae = this.broodCounts.larva;
    const needNurse = Math.ceil(larvae / PHYSIO.nursePerLarva);
    const needFan = this.needFanning;
    const needGuard = Math.max(2, Math.round(N * 0.03 + this.alarm * 12));
    const needClean = Math.min(30, Math.round(this.dirtyCells() * 0.35));
    const bloom = this.flora.totalBlooming();
    const storeDeficit = clamp(1 - this.honey / 120, 0, 1);
    const needForage = this.env.canForage()
      ? Math.round(N * clamp(0.22 + storeDeficit * 0.36 + bloom * 0.09, 0.1, 0.62)) : 0;
    const needReceive = Math.round(clamp(needForage * 0.32 + this.trembleSignal * N * 0.08, 2, N * 0.22));
    const needBuild = this.wantComb() ? Math.round(N * 0.06) : 1;

    const need = {
      nurse: needNurse, fan: needFan, guard: needGuard, clean: needClean,
      forage: needForage, receive: needReceive, build: needBuild,
      undertake: 2, attend: Math.max(4, Math.round(N * 0.025)), scout: Math.max(1, Math.round(N * 0.035))
    };

    for (const b of workers) {
      if (b.outside || b.state === S.DANCE || b.state === S.FOLLOW ||
          b.state === S.UNLOAD || b.state === S.RECEIVE || b.state === S.CARRY) continue;
      const age = b.age + (b.taskBias || 0);
      // 该日龄"天然"能胜任的职务
      const eligible = AGE_TASKS.filter(t => age >= t.from - 2 && age < t.to + 3).map(t => t.task);
      if (eligible.length === 0) { b.task = age < 3 ? 'clean' : 'forage'; continue; }

      // 在能胜任的职务里，挑当前缺口最大的那个
      let bestTask = eligible[0], bestScore = -Infinity;
      for (const t of eligible) {
        const want = need[t] ?? 0;
        const have = counts[t] ?? 0;
        // 日龄越接近该职务的典型区间，胜任度越高
        const info = AGE_TASKS.find(x => x.task === t);
        const mid = (info.from + Math.min(info.to, 42)) / 2;
        const fit = 1 - clamp(Math.abs(age - mid) / 16, 0, 0.85);
        const deficit = (want - have) / Math.max(1, want);
        const score = deficit * 1.6 + fit + rng.range(-0.18, 0.18);
        if (score > bestScore) { bestScore = score; bestTask = t; }
      }
      // 采集蜂里分化出少量侦察蜂（真实比例 5–35%，取决于蜜源丰度）
      if (bestTask === 'forage' && counts.scout < need.scout && rng.chance(0.12)) bestTask = 'scout';
      if (b.task !== bestTask) {
        counts[b.task] = Math.max(0, (counts[b.task] || 0) - 1);
        counts[bestTask] = (counts[bestTask] || 0) + 1;
        b.task = bestTask;
      }
    }
    this.taskCounts = counts;
    this.taskNeed = need;
  }

  dirtyCells() {
    let n = 0;
    const comb = this.comb;
    const start = this._dirtyScan || 0;
    for (let k = 0; k < 1500; k++) {
      const i = (start + k) % comb.total;
      if (comb.content[i] === CELL.DIRTY) n++;
    }
    this._dirtyScan = (start + 1500) % comb.total;
    return n * (comb.total / 1500);
  }

  wantComb() {
    // 蜂多脾少、外面又在流蜜、还有蜜可烧 —— 三个条件同时满足，工蜂才泌蜡造新脾。
    // （泌 1 kg 蜡要耗掉六七 kg 蜜，蜂群不会无缘无故地造脾）
    return (this.crowding ?? 0) > 0.60 && this.honey > 10 && this.env.temp > 16 &&
           this.flora.totalBlooming() > 0.3;
  }

  /* ================= 分蜂 ================= */
  updateSwarm(dh) {
    const pop = this.countCaste(CASTE.WORKER);
    if (this.swarmState === 'none') {
      const crowded = pop > SWARM.popThreshold;
      const combFull = (this.crowding ?? 0) > SWARM.crowdingThreshold;
      const season = seasonOf(this.env.dayOfYear).id;
      const springy = season === 'spring' || season === 'summer';
      // 拥挤 → 蜂王信息素传递不畅 → 工蜂开始在脾下缘垒起分蜂王台
      if (crowded && combFull && springy && this.qmp < 0.62 && this.queen && !this.queen.virgin) {
        this.swarmState = 'preparing';
        this.queenCellNeed = rng.int(6, 11);
        this.swarmTimer = 0;
        this.log('蜂群过于拥挤，工蜂在巢脾下缘垒起分蜂王台 —— 分蜂的倒计时开始了', 'big');
      }
    } else if (this.swarmState === 'preparing') {
      this.swarmTimer += dh / 24;
      if (this.queenCellNeed > 0 && rng.chance(dh * 0.9)) this.startQueenCell();
      const capped = this.comb.queenCells.filter(q => q.capped).length;
      // 头批王台一封盖，老王就带着大半群飞走
      if (capped >= 1 && this.env.isDay && this.env.temp > 18 && this.env.rain < 0.2 &&
          this.env.hour > 10 && this.env.hour < 15.5) {
        this.doSwarm();
      }
      if (this.comb.queenCells.length === 0 && this.swarmTimer > 3) this.swarmState = 'none';
    } else if (this.swarmState === 'clustered') {
      this.swarmTimer += dh / 24;
      this.swarmReal = (this.swarmReal || 0);
      if (this.swarmTimer > 0.12 && this.swarmReal > 45) {
        this.swarmReal = 0;
        this.swarmState = 'none';
        for (const b of this.swarmBees || []) { b.removed = true; }
        this.swarmBees = null;
        this.log('分蜂团随侦察蜂飞向新居 —— 一个新的蜂群就此诞生', 'big');
      }
    }
  }

  doSwarm() {
    const workers = this.bees.filter(b => b.caste === CASTE.WORKER && !b.dead);
    const n = Math.floor(workers.length * SWARM.leaveFraction);
    const leaving = [];
    for (let i = 0; i < n; i++) {
      const b = workers[Math.floor(rng.next() * workers.length)];
      if (!b || b._leaving) continue;
      b._leaving = true;
      leaving.push(b);
    }
    // 老王在飞走前几天就被工蜂"减食"以便飞得动
    if (this.queen) { this.queen._leaving = true; leaving.push(this.queen); this.queen = null; }
    for (const b of leaving) {
      if (b.cell >= 0) { this.comb.reserved[b.cell] = -1; b.cell = -1; }
      b.setState(S.SWARM);
      b.removed = false;
      b.swarming = true;
    }
    this.swarmBees = leaving;
    this.swarmState = 'clustered';
    this.swarmTimer = 0;
    this.stats.swarms++;
    this.log(`分蜂！老蜂王带着约 ${leaving.length} 只工蜂涌出巢门，在附近结成蜂团`, 'big');
    // 蜂团挂在附近的树枝上：一颗倒垂的水滴，蜜蜂铺满表面
    const c = this.swarmAnchor || new THREE.Vector3(320, 210, 300), N = leaving.length, L = 5 + Math.sqrt(N) * 1.12;
    leaving.forEach((b, i) => {
      const t = (i + 0.5) / N, a = i * 2.39996, r = L * 0.40 * Math.pow(Math.sin(Math.pow(t, 0.7) * Math.PI * 0.93 + 0.12), 0.85) * (i % 3 === 0 ? 0.62 : rng.range(0.90, 1.05));
      b._swarmPt = new THREE.Vector3(c.x + Math.cos(a) * r, c.y - 1 - t * L, c.z + Math.sin(a) * r);
      b._swarmN = new THREE.Vector3(Math.cos(a), t > 0.8 ? -(t - 0.8) * 4 : 0, Math.sin(a)).normalize();
      b._swarmPhase = undefined; b._swirl = undefined;
    });
    this.swarmTimer = 0;
  }

  /* ================= 雄蜂集结区 =================
   * 每年同一片空域会年复一年地聚起成千上万只雄蜂，它们来自方圆数公里内的
   * 几十上百个蜂群。处女王专程飞到这里交尾，因此几乎不会和自己的兄弟配对 ——
   * 这是蜜蜂避免近交、维持遗传多样性的关键机制。
   * 所以这里必须有"别家的雄蜂"，只靠本群那几只是配不成的。
   */
  updateWildDrones(dt, ctx) {
    const env = this.env;
    const open = env.hour >= MATING.flightWindow[0] && env.hour <= MATING.flightWindow[1] &&
                 env.temp >= MATING.minTemp && env.rain < 0.3;
    const want = open ? MATING.foreignDrones : 0;

    if (this.wildDrones.length < want && rng.chance(dt * 3)) {
      const d = new Bee(this, CASTE.DRONE, 20, { task: 'drone', lifespan: 40 });
      d.foreign = true;
      const a = rng.next() * TAU, r = rng.range(0.2, 1) * WORLD.dcaRadius;
      d.pos.set(WORLD.dcaCenter[0] + Math.cos(a) * r,
                WORLD.dcaCenter[1] + rng.range(-70, 70),
                WORLD.dcaCenter[2] + Math.sin(a) * r);
      d.setState(S.DCA);
      this.wildDrones.push(d);
    }

    for (let i = this.wildDrones.length - 1; i >= 0; i--) {
      const d = this.wildDrones[i];
      d.update(dt, ctx);
      if (!open && rng.chance(dt * 1.2)) d.removed = true;
      if (d.removed || (d.dead && d.deadT > 25)) this.wildDrones.splice(i, 1);
    }
  }

  /* ================= 天敌 ================= */
  spawnThreat() {
    if (this.threat && this.threat.alive) return;
    this.threat = {
      alive: true, hp: 16,
      pos: new THREE.Vector3(600, 260, 520),
      vel: new THREE.Vector3(),
      mesh: null, kills: 0
    };
    this.alarm = 1;
    this.log('一只胡蜂逼近巢门！守卫蜂释放报警信息素（乙酸异戊酯），全群戒备', 'bad');
  }

  updateThreat(dt) {
    const t = this.threat;
    if (!t.alive) return;
    const target = this.hive.entrancePos.clone().add(new THREE.Vector3(
      Math.sin(performance.now() * 0.0008) * 26, 14, 30));
    const to = target.clone().sub(t.pos);
    const d = to.length();
    to.normalize().multiplyScalar(120);
    t.vel.lerp(to, clamp(dt * 2, 0, 1));
    t.pos.addScaledVector(t.vel, dt);
    // 抓捕落单的工蜂
    if (d < 60 && rng.chance(dt * 0.25)) {
      const prey = this.bees.find(b => !b.dead && !b.piloted && b.outside && b.pos.distanceTo(t.pos) < 70);
      if (prey) { prey.die(this.ctx, '被胡蜂捕杀'); t.kills++; }
    }
    if (t.hp <= 0) {
      t.alive = false;
      this.log(`胡蜂被 ${Math.round(this.ballHeat)} 只工蜂围成蜂球"热杀"—— 蜂球核心可达 46 °C，超过胡蜂的致死温度`, 'big');
      this.ballHeat = 0;
      this.threat = null;
    }
  }

  /* ================= 查询 ================= */
  countCaste(c) {
    let n = 0;
    for (const b of this.bees) if (b.caste === c && !b.dead) n++;
    return n;
  }
  get population() { return this.bees.filter(b => !b.dead).length; }

  harvestHoney() {
    const comb = this.comb;
    let got = 0;
    for (let i = 0; i < comb.total; i++) {
      if (comb.content[i] === CELL.HONEY && comb.nestDist[i] > 20) {
        got += comb.amount[i];
        comb.content[i] = CELL.EMPTY;
        comb.amount[i] = 0;
      }
    }
    comb.dirty = true;
    this.honey = Math.max(0, this.honey - got);
    this.log(`取蜜 ${got.toFixed(1)} g —— 养蜂人只取外围的封盖成熟蜜，育儿圈周围的口粮必须留给蜂群`, 'hl');
    return got;
  }
}
