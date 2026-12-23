/* ============================================================
 * 化身工蜂：亲自飞出去采一趟蜜
 *   飞行 → 落花吸蜜沾粉 → 找路回巢 → 卸货 → 在巢脾上跳摇摆舞招募同伴
 * 舞跳得准不准，真的决定有多少姐妹跟着你去那片花 —— 用的是模拟里同一套舞蹈语言。
 * ============================================================ */
import * as THREE from 'three';
import { HIVE, CASTE, PHYSIO, COLORS } from '../core/config.js';
import { clamp, lerp, damp, rng, TAU, wrapAngle, DEG } from '../core/util.js';
import { S } from '../sim/bee.js';
import { DanceInfo } from '../sim/dance.js';
import { G } from '../render/shared.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), _a = V(), _b = V(), _c = V(), UP = V(0, 1, 0), _q = new THREE.Quaternion(), _m = new THREE.Matrix4();
const $ = id => document.getElementById(id);

export class Player {
  constructor(app) {
    this.app = app; this.active = false; this.keys = {}; this.yaw = 0; this.pitch = 0; this.zoom = 8.5; this.vel = V(); this.speed = 0; this.energy = 1; this.stats = { trips: 0, flowers: 0, nectar: 0, recruits: 0 };
    const c = app.canvas;
    addEventListener('keydown', e => { if (!this.active || e.target.tagName === 'INPUT') return; if (e.repeat) { if (e.code === 'Space') e.preventDefault(); return; } this.keys[e.code] = true; this.key(e); });
    addEventListener('keyup', e => { this.keys[e.code] = false; }); addEventListener('blur', () => { this.keys = {}; });
    c.addEventListener('click', () => { if (this.active && !document.pointerLockElement) c.requestPointerLock?.()?.catch?.(() => {}); });
    addEventListener('mousemove', e => { if (!this.active) return; if (document.pointerLockElement !== c && !(e.buttons & 1)) return; this.yaw -= e.movementX * .0026; this.pitch = clamp(this.pitch - e.movementY * .0022, -1.25, 1.2); this._look = 0; });
    c.addEventListener('wheel', e => { if (this.active) { this.zoom = clamp(this.zoom * (1 + e.deltaY * .001), 5.5, 34); e.preventDefault(); e.stopPropagation(); } }, { passive: false });
  }

  enter(bee) {
    const { colony, hive, comb } = this.app;
    if (!bee || bee.caste !== CASTE.WORKER || bee.dead || bee.removed) { const f = colony.bees.filter(b => b.caste === CASTE.WORKER && !b.dead && !b._leaving && (b.task === 'forage' || b.task === 'scout')); bee = f.find(b => b.state === S.IDLE) || f[0] || colony.bees.find(b => b.caste === CASTE.WORKER && !b.dead); }
    if (!bee) { this.app.hud.toast('蜂群里已经没有工蜂了'); return false; }
    if (bee.cell >= 0) { comb.reserved[bee.cell] = -1; bee.cell = -1; } if (bee.flower) { bee.flower.occupied = null; bee.flower = null; } if (bee.partner) { bee.partner.partner = null; bee.partner = null; } if (bee.carrying) { bee.carrying.carriedBy = null; bee.carrying = null; } colony.unregisterDancer(bee); bee.danceInfo = null;
    this.bee = bee; bee.piloted = true; bee.setState(S.PILOT); bee.nectarLoad = 0; bee.pollenLoad = 0; bee.wear = .1;
    if (hive.inside(bee.pos) || bee.pos.distanceTo(hive.entrancePos) < 120) { bee.pos.set(hive.landingPos.x + 3, HIVE.origin[1] + .1, hive.landingPos.z + 4); this.mode = 'perch'; this.surfaceUp = UP.clone(); this.flower = null; this.yaw = Math.PI; } else { this.mode = 'fly'; this.yaw = Math.atan2(-bee.vel.x, -bee.vel.z) || 0; }
    this._lp = null; this.vel.set(0, 0, 0); this.pitch = -.12; this.energy = 1; this.active = true; this.camPos = this.app.camera.position.clone(); this.patch = bee.knownPatch || null; this.blend = 0; this.usedFlowers = new Set();
    this.app.setSpeedUI(1); $('pilot').hidden = false; document.body.classList.add('piloting'); this.step = 'go'; this.objective();
    this.app.canvas.requestPointerLock?.()?.catch?.(() => {}); this.app.audio.fx('land');
    colony.log(`你化身为工蜂 #${bee.id}，日龄 ${bee.age.toFixed(0)} 天`, 'hl'); return true;
  }
  exit() {
    if (!this.active) return; const b = this.bee; this.active = false; b.piloted = false; b.animState = null; if (this.flower) this.flower.occupied = null; this.flower = null;
    b.setState(this.app.hive.inside(b.pos) ? S.IDLE : S.RETURN); b.flying = !this.app.hive.inside(b.pos); this.app.colony.unregisterDancer(b); b.danceInfo = null;
    document.exitPointerLock?.(); $('pilot').hidden = true; $('dance-game').hidden = true; document.body.classList.remove('piloting'); this.setVision(false); G.uPusher.value.y = -999; this.app.setSpeedUI(10); this.app.camera.fov = 46; this.app.controls.target.copy(b.pos); this.app.follow = b;
  }
  setVision(v) { this.vision = v; $('p-vision').classList.toggle('on', v); }

  key(e) {
    const k = e.code; if (k === 'Space' || k.startsWith('Arrow')) e.preventDefault();
    if (k === 'KeyV') this.setVision(!this.vision);
    if (k === 'KeyQ') this.exit();
    if (this.mode === 'dance') { if (k === 'Space') this.waggle(); return; }
    if (k === 'KeyE') this.interact();
    if (this.mode === 'perch' && k === 'Space') this.takeoff();
    if (this.mode === 'fly' && k === 'KeyR' && this.homeNear) this.interact();
  }
  takeoff() { if (this.flower) { this.flower.occupied = null; this.flower = null; } this.mode = 'fly'; this.vel.set(Math.sin(this.yaw) * 0, 26, 0); this.bee.animState = null; this.app.audio.fx('land'); }
  interact() {
    if (this.mode === 'perch') { if (this.homeNear && (this.bee.nectarLoad > .004 || this.bee.pollenLoad > .001)) return this.goHome(); return this.takeoff(); }
    if (this.homeNear) { if (this.bee.nectarLoad > .004 || this.bee.pollenLoad > .001) return this.goHome(); this.land(null); return; }
    if (this.target) this.land(this.target); else this.app.hud.toast('附近没有可以落脚的花，再飞近一点');
  }
  land(f) { this.flower = f; this.mode = 'landing'; this.lt = 0; if (f) { f.occupied = this.bee.id; this.sip = 0; if (!this.usedFlowers.has(f)) { this.usedFlowers.add(f); this.stats.flowers++; } } }

  /* ---------- 卸货 → 舞池 ---------- */
  goHome() {
    const { colony, hive, hud } = this.app, b = this.bee, n = b.nectarLoad, p = b.pollenLoad;
    colony.depositNectar(n * PHYSIO.nectarToHoney); if (p > 0) colony.depositPollen(p); this.stats.nectar += n; this.stats.trips++; colony.stats.trips++; colony.stats.tripsToday++; colony.stats.unloads++;
    colony.log(`你带回 ${(n * 1000).toFixed(0)} mg 花蜜、${(p * 1000).toFixed(0)} mg 花粉`, 'hl'); hud.toast(`卸下 ${(n * 1000).toFixed(0)} mg 花蜜 · ${(p * 1000).toFixed(0)} mg 花粉`); this.app.audio.fx('hive');
    b.nectarLoad = 0; b.pollenLoad = 0; this.energy = 1; this.app.fadeCut();
    if (!this.patch || this.patch.blooming < .05) { this.step = 'go'; this.mode = 'perch'; this.flower = null; b.pos.set(hive.landingPos.x, HIVE.origin[1] + .1, hive.landingPos.z + 4); this.objective(); return; }
    b.faceComb = hive.combZ.length - 1; b.faceDir = 1; this.mode = 'dance'; this.dAng = rng.range(-1.2, 1.2); this.runs = 0; this.runT = -1; this.score = [];
    b.pos.set(hive.danceFloor.x, hive.danceFloor.y, 0); b.pos.z = b.faceZ(); this.dOrg = b.pos.clone(); b.danceInfo = new DanceInfo(this.patch, this.app.env, .8); b.danceOrigin = this.dOrg; b.danceInfo.round = false; $('dance-game').hidden = false; this.step = 'dance'; this.objective(); this.drawDial();
  }
  get wantAngle() { return wrapAngle(this.app.env.azimuthOf(this.patch.center.x, this.patch.center.z) - this.app.env.sunAzimuth); }
  drawDial() {
    const env = this.app.env, r2d = 180 / Math.PI, sun = env.sunAzimuth, fl = env.azimuthOf(this.patch.center.x, this.patch.center.z);
    $('dg-sun').setAttribute('transform', `rotate(${sun * r2d} 60 60)`); $('dg-flower').setAttribute('transform', `rotate(${fl * r2d} 60 60)`); $('dg-needle').setAttribute('transform', `rotate(${this.dAng * r2d} 110 110)`);
    const w = wrapAngle(fl - sun) * r2d; $('dg-text').innerHTML = `${this.patch.cn}在太阳的<b>${Math.abs(w) < 4 ? '正下方' : (w > 0 ? '右' : '左') + '侧 ' + Math.abs(w).toFixed(0) + '°'}</b>，所以摇摆段要偏离正上方同样的角度`;
    const s = ((this._dk ||= 0), sun), e = fl, large = Math.abs(wrapAngle(e - s)) > Math.PI ? 1 : 0, sw = wrapAngle(e - s) > 0 ? 1 : 0, P = (a, r) => `${60 + Math.sin(a) * r} ${60 - Math.cos(a) * r}`; $('dg-arc').setAttribute('d', `M ${P(s, 22)} A 22 22 0 ${large} ${sw} ${P(e, 22)}`);
  }
  waggle() { if (this.runT >= 0 || this.runs >= 3) return; this.runT = 0; const err = Math.abs(wrapAngle(this.dAng - this.wantAngle)); this.score.push(Math.max(0, 1 - err / (32 * DEG))); $('dg-run' + this.runs).className = err < 8 * DEG ? 'great' : err < 20 * DEG ? 'ok' : 'miss'; this.app.audio.fx(err < 20 * DEG ? 'sip' : 'bad'); this.app.hud.toast(err < 8 * DEG ? '完美！姐妹们看懂了' : err < 20 * DEG ? '方向大致对了' : '方向偏得有点远'); this.app.danceViz.show({ faceDir: 1, danceOrigin: this.dOrg, pos: this.dOrg }, Object.assign(Object.create(this.bee.danceInfo), { round: false, combAngle: () => this.dAng }), this.app.env); }
  endDance() {
    const { colony, hud } = this.app, acc = this.score.reduce((a, b) => a + b, 0) / 3, n = Math.round(acc * 14); let k = 0;
    const W = colony.bees.filter(b => b.caste === CASTE.WORKER && !b.dead && !b.piloted && !b._leaving && !b.outside && b.state === S.IDLE).sort((a, b) => (b.task === 'forage') - (a.task === 'forage') || b.age - a.age);
    for (const b of W) { if (k >= n) break; b.knownPatch = this.patch; b.orientFlights = 3; b.recruitTarget = { x: this.patch.center.x, z: this.patch.center.z }; b.exitPurpose = 'forage'; b.setState(S.EXIT); k++; }
    this.stats.recruits += k; colony.stats.recruited += k; colony.stats.dances++; colony.discoverPatch(this.patch, this.bee); hud.toast(k ? `${k} 只姐妹跟着你的舞蹈飞向${this.patch.cn}` : '没有蜜蜂看懂这支舞'); colony.log(`你的摇摆舞招募了 ${k} 只采集蜂前往${this.patch.cn}`, 'hl'); this.app.audio.fx('full');
    for (let i = 0; i < 3; i++) $('dg-run' + i).className = ''; $('dance-game').hidden = true; this.bee.danceInfo = null; this.app.fadeCut(); const h = this.app.hive; this.bee.pos.set(h.landingPos.x, HIVE.origin[1] + .1, h.landingPos.z + 4); this.mode = 'perch'; this.surfaceUp = UP.clone(); this.flower = null; this.yaw = Math.PI; this.step = 'go'; this.usedFlowers.clear(); this.objective();
  }
  objective() { const p = this.patch; $('p-goal').textContent = { go: p ? `飞往${p.cn}花丛，落在花上采蜜` : '飞出去，找到一片盛开的花丛', fill: '继续访花，把蜜囊装满', home: '蜜囊已满 —— 顺着蜂巢标记回家', dance: '转动方向，对准角度，跳三次摇摆舞' }[this.step]; }

  update(dt) {
    if (!this.active) return; const { flora, hive, camera, env } = this.app, b = this.bee; if (b.dead || b.removed) { this.exit(); return; }
    const K = this.keys; this.blend = Math.min(1, this.blend + dt * 1.2); b.state = S.PILOT;
    if (this.mode === 'dance') return this.updateDance(dt);
    const turn = (K.ArrowLeft ? 1 : 0) - (K.ArrowRight ? 1 : 0); this.yaw += turn * dt * 1.9; this.pitch = clamp(this.pitch + ((K.ArrowUp ? 1 : 0) - (K.ArrowDown ? 1 : 0)) * dt * 1.2, -1.25, 1.2);
    const cp = Math.cos(this.pitch), look = _a.set(-Math.sin(this.yaw) * cp, Math.sin(this.pitch), -Math.cos(this.yaw) * cp).clone(), right = _b.crossVectors(look, UP).normalize().clone();

    /* 找最近、最靠近视线中心的花 */
    this.target = null; let bs = 1e9; if (this.mode === 'fly') for (const p of flora.patches) { if (p.blooming < .1) continue; if (Math.hypot(p.center.x - b.pos.x, p.center.z - b.pos.z) > p.radius + 60) continue; for (const f of p.flowers) { if (f.occupied != null && f.occupied !== b.id) continue; const dx = f.x - b.pos.x, dy = f.headY - b.pos.y, dz = f.z - b.pos.z, d = Math.hypot(dx, dy, dz); if (d > 34) continue; const al = (dx * look.x + dy * look.y + dz * look.z) / d; const s = d * (1.7 - al) - f.nectar * 8; if (s < bs) { bs = s; this.target = f; } } }
    this.homeNear = b.pos.distanceTo(hive.entrancePos) < 42;

    if (this.mode === 'fly') {
      const boost = K.ShiftLeft || K.ShiftRight, sp = (boost ? 260 : 125) * lerp(.35, 1, clamp(this.energy * 4, 0, 1)), w = _c.set(0, 0, 0);
      const F = (K.KeyW ? 1 : 0) - (K.KeyS ? .6 : 0), R = (K.KeyD ? 1 : 0) - (K.KeyA ? 1 : 0), U = (K.Space ? 1 : 0) - (K.KeyC || K.ControlLeft ? 1 : 0);
      w.addScaledVector(look, F).addScaledVector(right, R * .8); w.y += U * .75; if (w.lengthSq() > 1) w.normalize(); w.multiplyScalar(sp);
      const t = G.uTime.value; w.x += Math.sin(t * 5.1) * 2.4; w.y += Math.sin(t * 6.7) * 2.8 ; w.z += Math.cos(t * 4.3) * 2.4;      // 悬停时的细碎漂移
      this.vel.lerp(w, 1 - Math.exp(-dt * (F || R || U ? 2.6 : 3.4))); b.pos.addScaledVector(this.vel, dt); this.collide(b.pos);
      this.speed = this.vel.length(); this.energy = Math.max(0, this.energy - dt * (.0022 + (boost ? .012 : .0018) * Math.min(1, this.speed / 100))); b.distance += this.speed * dt; b.flying = true; b.vel.copy(this.vel);
      const hv = Math.hypot(this.vel.x, this.vel.z), f = _a.copy(hv > 16 ? this.vel : look).setY(0).normalize(), lean = clamp(hv / 260, 0, 1); f.y = clamp(this.vel.y / 300, -.35, .35) - lean * .30; const roll = clamp(-this.vel.dot(right) / 190, -.6, .6), up = _b.copy(UP).addScaledVector(right, -roll);
      b.orient(f, up, dt, 7);
    } else if (this.mode === 'landing') {
      this.lt += dt; const f = this.flower; if (f) { flora.headPos(f, _a); this.surfaceUp = f.n.clone(); } else { _a.set(hive.landingPos.x + clamp(b.pos.x - hive.landingPos.x, -14, 14), HIVE.origin[1] - .5, hive.landingPos.z + 3); this.surfaceUp = UP.clone(); }
      _a.addScaledVector(this.surfaceUp, .60); const d = b.pos.distanceTo(_a); b.pos.lerp(_a, 1 - Math.exp(-dt * (4 + this.lt * 5))); this.speed = d * 3; b.flying = d > .8; if (d < .25 || this.lt > 1.6) { this.mode = 'perch'; this.app.audio.fx('land'); this.vel.set(0, 0, 0); this.perchOff = V(); }
      const fw = _b.copy(look).addScaledVector(this.surfaceUp, -look.dot(this.surfaceUp)); b.orient(fw, this.surfaceUp, dt, 6);
    } else {
      /* 停在花上：WASD 小步爬动，自动吸蜜沾粉 */
      b.flying = false; this.speed = 0; const up = this.surfaceUp, f = this.flower, fw = _b.copy(look).addScaledVector(up, -look.dot(up)).normalize().clone(), F = (K.KeyW ? 1 : 0) - (K.KeyS ? 1 : 0), R = (K.KeyD ? 1 : 0) - (K.KeyA ? 1 : 0), moving = F || R;
      const mv = fw.clone().multiplyScalar(F).addScaledVector(right, R); mv.addScaledVector(up, -mv.dot(up)); if (moving) mv.normalize();
      if (f) { flora.headPos(f, _a).addScaledVector(up, .60); this.perchOff.addScaledVector(mv, dt * 4); const lim = f.patch.spec.headR * .55 * f.scale; if (this.perchOff.length() > lim) this.perchOff.setLength(lim); b.pos.copy(_a).add(this.perchOff);
        const got = flora.visit(f, dt * .34, dt * .30); if (got.nectar + got.pollen > 0) { b.nectarLoad = Math.min(PHYSIO.honeyStomach, b.nectarLoad + got.nectar * 1.6); b.pollenLoad = Math.min(PHYSIO.pollenBasket, b.pollenLoad + got.pollen * 1.5); b.pollenColor = COLORS.pollenColors[f.patch.id % COLORS.pollenColors.length]; this.energy = Math.min(1, this.energy + dt * .16); this.sip += dt; if (this.sip > .9) { this.sip = 0; this.app.audio.fx('sip'); } }
        if (this.patch !== f.patch) { this.patch = f.patch; b.knownPatch = f.patch; } if (this.step === 'go') { this.step = 'fill'; this.objective(); } if (b.nectarLoad >= PHYSIO.honeyStomach * .98 && this.step === 'fill') { this.step = 'home'; this.objective(); this.app.audio.fx('full'); this.app.hud.toast('蜜囊装满了！回家吧'); }
        b.animState = moving ? 'walk' : f.nectar > .02 ? 'feed' : 'idle';
      } else { b.pos.addScaledVector(mv, dt * 7); b.pos.x = clamp(b.pos.x, -30, 30); b.pos.z = clamp(b.pos.z, hive.entranceZ + 1, hive.entranceZ + HIVE.landing - 1); b.pos.y = HIVE.origin[1] + .1; b.animState = 'idle'; }
      if (moving) b.orient(mv, up, dt, 9); else b.orient(fw, up, dt, 1.2);
    }
    G.uPusher.value.set(b.pos.x, b.pos.y, b.pos.z, 1);

    /* 追尾镜头：弹簧跟随、随速度拉开视野，贴地时抬高 */
    const near = this.mode !== 'fly', dist = this.zoom * (near ? .82 : 1 + clamp(this.speed / 260, 0, 1) * .25), back = look.clone().multiplyScalar(-dist); const want = b.pos.clone().add(back).addScaledVector(UP, near ? (this.flower ? 3.4 : 1.6) : 2.4); want.y = Math.max(want.y, flora.ground(want.x, want.z) + 2.2);
    // 蜂舍里外不要让镜头钻进木板
    if (Math.abs(want.x) < 42 && want.y > 50 && want.y < 125 && want.z < 19 && want.z > -24 && b.pos.z > 15) want.z = 19;
    if (this._lp) this.camPos.addScaledVector(_c.subVectors(b.pos, this._lp), .72); (this._lp ||= V()).copy(b.pos);      // 随身平移，加速时只被甩开一点点
    this.camPos.lerp(want, 1 - Math.exp(-dt * lerp(2, near ? 7 : 11, this.blend))); camera.position.copy(this.camPos); const aim = b.pos.clone().addScaledVector(look, near ? 1 : 6 + this.speed * .03).addScaledVector(UP, near ? .2 : .9); if (!this._aim || this.blend < .05) this._aim = aim.clone(); this._aim.lerp(aim, 1 - Math.exp(-dt * 14)); camera.up.set(0, 1, 0); camera.lookAt(this._aim); this.app.controls.target.copy(b.pos);
    camera.fov = damp(camera.fov, near ? 40 : 52 + clamp(this.speed / 260, 0, 1) * 18, 4, dt); this.app.apWant = near ? .22 : .10;
    this.hud(dt);
  }
  updateDance(dt) {
    const b = this.bee, K = this.keys, cam = this.app.camera; b.flying = false; if (this.runT < 0) this.dAng = wrapAngle(this.dAng + ((K.KeyD || K.ArrowRight ? 1 : 0) - (K.KeyA || K.ArrowLeft ? 1 : 0)) * dt * (K.ShiftLeft ? .35 : 1.1)); const ux = Math.sin(this.dAng), uy = Math.cos(this.dAng), len = 5;
    if (this.runT >= 0) { this.runT += dt; const T = 1.5, R = 1.0; if (this.runT < T) { const t = this.runT / T, w = Math.sin(this.runT * 46) * .22; b.pos.set(this.dOrg.x + ux * len * t - uy * w, this.dOrg.y + uy * len * t + ux * w, 0); b.animState = 'dance'; } else if (this.runT < T + R) { const a = (this.runT - T) / R * Math.PI, sd = this.runs % 2 ? -1 : 1, c = len / 2; b.pos.set(this.dOrg.x + ux * (c + c * Math.cos(a)) + -uy * sd * c * Math.sin(a), this.dOrg.y + uy * (c + c * Math.cos(a)) + ux * sd * c * Math.sin(a), 0); b.animState = 'walk'; } else { this.runT = -1; this.runs++; if (this.runs >= 3) return this.endDance(); } } else b.animState = 'idle';
    // 同伴退到舞池边上围观，把场地让出来
    for (const o of this.app.colony.bees) { if (o === b || o.dead || o.flying || o.faceComb !== b.faceComb || o.faceDir !== b.faceDir || o.caste === CASTE.QUEEN) continue; const dx = o.pos.x - this.dOrg.x - ux * 2.5, dy = o.pos.y - this.dOrg.y - uy * 2.5, d = Math.hypot(dx, dy) || .01; if (d < 6.2) { const k = (6.2 - d) * Math.min(1, dt * 3) / d; o.pos.x += dx * k; o.pos.y += dy * k; } }
    b.pos.z = b.faceZ(); b.orient(_a.set(ux, uy, 0), _b.set(0, 0, 1), dt, this.runT < 0 ? 14 : 8); this.drawDial();
    const w = _a.set(this.dOrg.x + 1.5, this.dOrg.y - 3, this.dOrg.z + 27); this.camPos.lerp(w, 1 - Math.exp(-dt * 5)); cam.position.copy(this.camPos); cam.lookAt(this.dOrg.x + 1.5, this.dOrg.y + 1, this.dOrg.z); cam.fov = damp(cam.fov, 36, 4, dt); this.app.apWant = .35; this._aim = b.pos.clone(); this.app.controls.target.copy(this.dOrg); this.hud(dt);
  }
  collide(p) {
    const g = this.app.flora.ground(p.x, p.z) + 1.6; if (p.y < g) { p.y = g; if (this.vel.y < 0) this.vel.y *= -.2; }
    // 蜂舍：把玩家推出箱体与屋顶
    const O = HIVE.origin, bx = 37, y0 = O[1] - 4, y1 = O[1] + 58, z0 = -23, z1 = 18.5; if (Math.abs(p.x) < bx && p.y > y0 && p.y < y1 && p.z > z0 && p.z < z1) { const d = [bx - Math.abs(p.x), p.y - y0, y1 - p.y, p.z - z0, z1 - p.z], i = d.indexOf(Math.min(...d)); if (i === 0) p.x = Math.sign(p.x) * bx; else if (i === 1) p.y = y0; else if (i === 2) p.y = y1; else p.z = i === 3 ? z0 : z1; this.vel.multiplyScalar(.6); }
    if (Math.abs(p.x) < 33 && p.z > 17 && p.z < 45 && p.y < O[1] + .2 && p.y > O[1] - 5) p.y = O[1] + .2;
    const r = Math.hypot(p.x, p.z); if (r > 3600) { p.x *= 3600 / r; p.z *= 3600 / r; } p.y = Math.min(p.y, 1500);
  }
  hud(dt) {
    this._h = (this._h || 0) + dt; const { hive, camera, env } = this.app, b = this.bee;
    if (this._h > .08) {
      this._h = 0; $('p-nectar').style.width = b.nectarLoad / PHYSIO.honeyStomach * 100 + '%'; $('p-pollen').style.width = b.pollenLoad / PHYSIO.pollenBasket * 100 + '%'; $('p-energy').style.width = this.energy * 100 + '%'; $('p-energy').classList.toggle('low', this.energy < .2);
      $('p-nectar-v').textContent = `${(b.nectarLoad * 1000).toFixed(0)} / 50 mg`; $('p-pollen-v').textContent = `${(b.pollenLoad * 1000).toFixed(0)} / 18 mg`; $('p-speed').textContent = (this.speed * .004 * 3.6 * 6).toFixed(0);
      $('p-stat').textContent = `第 ${this.stats.trips + 1} 趟 · 访花 ${this.stats.flowers} · 招募 ${this.stats.recruits}`;
      const load = b.nectarLoad > .004 || b.pollenLoad > .001, tip = $('p-tip'); let s = '';
      if (this.mode === 'fly') { if (this.homeNear && load) s = '<kbd>E</kbd> 进巢卸货'; else if (this.target) s = `<kbd>E</kbd> 落在${this.target.patch.cn}上 · 蜜量 ${(this.target.nectar * 100).toFixed(0)}%`; else if (this.homeNear) s = '<kbd>E</kbd> 降落到起落板'; }
      else if (this.mode === 'perch') s = this.flower ? (this.flower.nectar > .02 ? '正在吸蜜… · <kbd>空格</kbd> 起飞' : '这朵花已经采空 · <kbd>空格</kbd> 起飞') : (load ? '<kbd>E</kbd> 进巢卸货' : '<kbd>空格</kbd> 起飞');
      if (tip._s !== s) { tip._s = s; tip.innerHTML = s; tip.classList.toggle('show', !!s); }
    }
    /* 屏幕标记：蜂巢与目标花丛 */
    const mark = (el, p, label, on) => { if (!on) { el.hidden = true; return; } el.hidden = false; _a.copy(p).project(camera); const behind = _a.z > 1; let x = _a.x, y = _a.y; if (behind) { x = -x; y = -1; } const m = Math.max(Math.abs(x) / .90, Math.abs(y) / .80); const edge = m > 1 || behind; if (edge) { x /= Math.max(m, .001); y /= Math.max(m, .001); } el.style.transform = `translate(${(x * .5 + .5) * innerWidth}px, ${(-y * .5 + .5) * innerHeight}px) translate(-50%,-50%)`; el.classList.toggle('edge', edge); el.querySelector('span').textContent = `${label} ${(p.distanceTo(b.pos) / 250).toFixed(1)} m`; };
    mark($('m-home'), _b.copy(hive.entrancePos).setY(hive.entrancePos.y + 16), '蜂巢', this.mode !== 'dance' && b.pos.distanceTo(hive.entrancePos) > 60);
    const P = this.patch; mark($('m-flower'), P ? _c.copy(P.center).setY(P.center.y + (P.spec.id === 'apple' ? 300 : P.spec.h + 24)) : _c, P?.cn || '', !!P && this.step !== 'home' && this.mode === 'fly' && Math.hypot(P.center.x - b.pos.x, P.center.z - b.pos.z) > P.radius);
    const el = $('m-target'); if (this.target && this.mode === 'fly') { this.app.flora.headPos(this.target, _a).project(camera); el.hidden = _a.z > 1; el.style.transform = `translate(${(_a.x * .5 + .5) * innerWidth}px, ${(-_a.y * .5 + .5) * innerHeight}px) translate(-50%,-50%)`; el.style.setProperty('--n', this.target.nectar); } else el.hidden = true;
  }
}
