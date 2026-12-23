/* ============================================================
 * 导演：像拍自然纪录片一样自动找故事
 * 在蜂群里挑正在发生的事（跳舞、产卵、采蜜、归巢……），给一个运镜和一句旁白
 * ============================================================ */
import * as THREE from 'three';
import { HIVE, CASTE } from '../core/config.js';
import { lerp, smoothstep, TAU, clamp } from '../core/util.js';
import { POND } from '../world/terrain.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), _a = V(), _b = V();
const pick = a => a[Math.random() * a.length | 0];

export class Director {
  constructor(app) { this.app = app; this.active = false; this.last = []; }
  start() { this.active = true; this.t = 0; this.next(); }
  stop() { this.active = false; this.shot = null; }

  _candidates() {
    const { colony, hive, flora, env, comb } = this.app, O = HIVE.origin, L = [], day = env.dayAmt > .35, W = colony.bees.filter(b => b.caste === CASTE.WORKER && !b.dead && !b.removed);
    const add = (id, w, f) => L.push({ id, w: this.last.includes(id) ? w * .06 : w, f });
    /* 绕着一只蜂转的微距 */
    const orbit = (b, cap, o = {}) => ({ cap, dur: o.dur || 9, bee: b, ap: o.ap ?? .30, fov: o.fov || 30, alive: () => !b.removed && !b.dead && (!o.ok || o.ok(b)), at: () => b.pos,
      cam: (t, out) => { const a = (o.a0 ?? this.seed * TAU) + t * (o.w ?? .14), r = lerp(o.r0 ?? 8, o.r1 ?? 6.5, smoothstep(0, 1, t / 9)); const n = o.n; if (n) { const t1 = _a.set(1, 0, 0).cross(n).normalize(), t2 = _b.crossVectors(n, t1); return out.copy(b.pos).addScaledVector(t1, Math.cos(a) * r * .84).addScaledVector(t2, Math.sin(a) * r * .84).addScaledVector(n, r * .50); } const nz = o.wall; if (nz) return out.set(b.pos.x + Math.sin(a) * r * .55, b.pos.y - r * .28 + Math.cos(a) * r * .2, b.pos.z + r * .82); return out.set(b.pos.x + Math.cos(a) * r, b.pos.y + (o.h ?? 1.8), b.pos.z + Math.sin(a) * r); } });
    const feed = W.filter(b => b.state === 'feed' && b.stateT < b.feedTime * .5 && b.flower);
    const f2 = feed.filter(b => b.flower.patch.spec.id !== 'apple'); if (f2.length) add('feed', 6, () => { const b = pick(f2); return orbit(b, pick([`她把喙伸进${b.flower.patch.cn}的花心，一次只能吸到不足一毫克的花蜜`, '花粉靠静电吸附在她分叉的绒毛上 —— 植物的婚事就这样办成了', '装满一次蜜囊，她要拜访五十到上百朵花']), { r0: 11, r1: 8, n: b.flower.n.clone(), ap: .22 }); });
    const dance = W.filter(b => b.state === 'dance' && !b.danceInfo?.round); if (dance.length) add('dance', 6, () => { const b = pick(dance), o = b.danceOrigin; return { cap: '摇摆舞：身体与重力的夹角，就是蜜源与太阳的夹角。这是昆虫世界里唯一的符号语言', dur: 10, ap: .30, fov: 30, at: () => _a.lerpVectors(o, b.pos, .4), cam: (t, out) => out.set(o.x + 5 - t * .35, o.y - 7, o.z + 15 - t * .3), alive: () => b.state === 'dance' }; });
    const q = colony.queen; if (q && !q.dead && q.pos.z > O[2] && !q.flying && q.faceDir > 0 && q.faceComb === 2) add('queen', 6, () => orbit(q, pick(['蜂王。她身边的侍从时刻不停地舔舐，把她的气味传遍整个蜂群', '一天之内，她产下的卵可以重过她自己的身体']), { wall: 1, r0: 15, r1: 11, w: .1, a0: -.4 }));
    const troph = W.filter(b => b.state === 'unload' && b.partner && b.faceDir > 0 && b.faceComb === 2); if (troph.length) add('troph', 4, () => orbit(pick(troph), '口对口交哺：采集蜂把花蜜交给内勤蜂，酶已经开始把它变成蜂蜜', { wall: 1, r0: 11, r1: 8, w: .1 }));
    if (day && env.canForage()) {
      add('gate', 3, () => ({ cap: pick(['巢门是蜂群的咽喉。守卫蜂靠气味分辨谁是自家姐妹', '晴天里，每分钟都有几十只采集蜂从这里进出']), dur: 9, ap: .5, fov: 34, at: () => _a.set(O[0] + 2, O[1] + 2, O[2] + 25), cam: (t, out) => out.set(O[0] - 22 + t * 2.0, O[1] + 4.5, O[2] + 48 - t * .6) }));
      const fly = W.filter(b => (b.state === 'depart' || b.state === 'return') && b.stateT > .6 && b.stateT < 6); if (fly.length) add('chase', 4, () => { const b = pick(fly), back = b.vel.clone().normalize(), p = b.pos.clone().addScaledVector(back, -14).add(V(3, 3, 0)); return { cap: pick(['双翅每秒扇动二百三十次，她以每小时二十多公里的速度飞向蜜源', '偏振光、地标、体内的时钟 —— 她靠这些在旷野里导航']), dur: 7, ap: .22, fov: 42, bee: b, carry: p, at: () => b.pos, alive: () => b.flying && !b.removed, cam: (t, out, dt) => { back.lerp(_b.copy(b.vel).normalize(), Math.min(1, dt * 2)); _b.copy(b.pos).addScaledVector(back, -11).add(V(Math.sin(t * .7) * 5, 2.6, 0)); p.lerp(_b, 1 - Math.exp(-dt * 4)); return out.copy(p); } }; });
    }
    const bl = flora.patches.filter(p => p.blooming > .4); if (bl.length && env.dayAmt > .2) add('field', 3, () => { const p = pick(bl), a0 = Math.random() * TAU, ap = p.spec.id === 'apple', H = p.center.y + (ap ? 210 : p.spec.h * 1.35); return { cap: `${p.cn}盛开。侦察蜂会记住它的颜色、气味与方位`, dur: 9, ap: ap ? 1.2 : .9, fov: 36, at: () => _a.set(p.center.x, H + (ap ? 20 : -2), p.center.z), cam: (t, out) => { const r = (ap ? 520 : 120) - t * 4, a = a0 + t * .035; out.set(p.center.x + Math.cos(a) * r, 0, p.center.z + Math.sin(a) * r); out.y = Math.max(flora.ground(out.x, out.z) + 8, H + 8 - t * .8); return out; } }; });
    add('comb', 2, () => { let c = -1; for (let k = 0; k < 400 && c < 0; k++) { const i = (Math.random() * comb.total) | 0; if (comb.nz[i] > 0 && comb.pz[i] > O[2] + 8 && comb.content[i] === pick([3, 5, 6, 7])) c = i; } if (c < 0) c = 0; const p = comb.mouth(c, V()); return { cap: { 3: '幼虫蜷在房底的蜂王浆里，六天之内体重会增长一千倍', 5: '花蜜被一遍遍吞吐、扇干，水分从七成降到两成以下，才算是蜜', 6: '成熟的蜂蜜用白蜡封存 —— 这一房够一只蜂飞上好几百公里', 7: '各色花粉压实、发酵成"蜂粮"，这是幼虫唯一的蛋白质来源' }[comb.content[c]] || '六角形：用最少的蜡，围出最大的空间', dur: 8, ap: .30, fov: 32, at: () => p, cam: (t, out) => out.set(p.x - 5 + t * .9, p.y - 3 + t * .15, p.z + 12 - t * .25) }; });
    add('hive', 2, () => ({ cap: pick(['几百个个体，没有首领，却像同一个生命那样呼吸', '每一只工蜂都只依据自己碰到的那一点点信息行动，秩序却自己长了出来']), dur: 9, ap: .8, fov: 38, at: () => _a.set(O[0], O[1] + 22, O[2] + 8), cam: (t, out) => out.set(O[0] - 26 + t * 5, O[1] + 24, O[2] + 74 - t * 1.6) }));
    add('wide', 2, () => { const k = Math.random() * 4 | 0, g = (x, z) => flora.ground(x, z); return [
      { cap: env.night > .5 ? '夜里，采集蜂留在巢中。萤火虫接管了草甸' : '三公里之内的每一朵花，都在这个蜂群的地图上', dur: 11, ap: .6, fov: 42, at: () => _a.set(0, 78, 0), cam: (t, out) => { const a = .55 + t * .045; return out.set(Math.sin(a) * 330, 0, Math.cos(a) * 330).setY(g(Math.sin(a) * 330, Math.cos(a) * 330) + 52 + t * 3); } },
      { cap: '水面映着天空。蜜蜂会来这里采水，带回去给蜂巢降温', dur: 10, ap: .5, fov: 44, at: () => _a.set(POND.x, POND.y, POND.z), cam: (t, out) => out.set(POND.x + 230 - t * 12, POND.y + 34 + t * 2, POND.z + 420) },
      { cap: '草甸在风里起伏', dur: 9, ap: .5, fov: 40, at: () => _a.set(40, 70, -300), cam: (t, out) => out.set(-190 + t * 9, g(-190, 420) + 46 + t * 1.5, 420 - t * 10) },
      { cap: '蜂舍立在原野中央', dur: 10, ap: .6, fov: 34, at: () => _a.set(0, 84, 0), cam: (t, out) => { const a = 2.5 + t * .03; const x = Math.cos(a) * 420, z = 200 + Math.sin(a) * 260; return out.set(x, g(x, z) + 30 + t * 2, z); } }][k]; });
    if (colony.swarmState === 'clustered' && colony.swarmAnchor) add('swarm', 14, () => { const c = colony.swarmAnchor; return { cap: '分蜂：老蜂王带着六成工蜂离开。蜂群的繁殖，是整群一分为二', dur: 12, ap: .7, fov: 36, at: () => _a.copy(c).setY(c.y - 14), cam: (t, out) => out.set(c.x + Math.sin(-.9 + t * .05) * (92 - t * 4), c.y - 16, c.z + Math.cos(-.9 + t * .05) * (92 - t * 4)) }; });
    if (colony.threat?.alive) add('threat', 14, () => { const h = colony.threat; return { cap: '胡蜂来袭。工蜂会裹成一团，用体温把它活活热死', dur: 9, ap: .4, fov: 40, at: () => h.pos, alive: () => h.alive, cam: (t, out) => out.set(h.pos.x + Math.cos(t * .3) * 24, h.pos.y + 5, h.pos.z + Math.sin(t * .3) * 24) }; });
    return L;
  }
  next(id) {
    this.seed = Math.random(); let L = this._candidates(); if (id) L = L.filter(x => x.id === id); if (!L.length) return false;
    let k = Math.random() * L.reduce((s, x) => s + x.w, 0), c = L[0]; for (const x of L) { k -= x.w; if (k <= 0) { c = x; break; } }
    this.last.push(c.id); if (this.last.length > 3) this.last.shift();
    this.shot = c.f(); this.t = 0; this.id = c.id; this.app.hud.caption(this.shot.cap); this.look = this.shot.at().clone(); this.cut = 1; return true;
  }
  update(dt) {
    if (!this.active) return; if (!this.shot) this.next(); const s = this.shot, cam = this.app.camera; this.t += dt;
    if (this.t > s.dur || (s.alive && this.t > 1.2 && !s.alive())) { this.next(); return this.update(0); }
    // 跟拍飞行目标：先随它平移，再做平滑，镜头才不会被甩开、脱焦
    if (s.bee) { if (this._bp && this._bb === s.bee) _d.subVectors(s.bee.pos, this._bp); else _d.set(0, 0, 0); if (_d.lengthSq() > 900) _d.set(0, 0, 0); (this._bp ||= new THREE.Vector3()).copy(s.bee.pos); this._bb = s.bee; if (s.bee.flying) { this.look.add(_d); s.carry?.add(_d); } }
    s.cam(this.t, _b2, Math.max(dt, .001)); const g = this.app.flora.ground(_b2.x, _b2.z) + 3; if (_b2.y < g) _b2.y = g;
    cam.position.copy(_b2); const at = s.at(); this.look.lerp(at, this.cut ? 1 : 1 - Math.exp(-dt * 9)); this.cut = 0;
    cam.position.x += Math.sin(this.t * 1.3) * .010 * cam.position.distanceTo(at) * .3; cam.position.y += Math.sin(this.t * 1.7) * .008 * cam.position.distanceTo(at) * .3;     // 手持感
    cam.lookAt(this.look); cam.fov += (s.fov - cam.fov) * (this.t < .05 ? 1 : .1); this.app.controls.target.copy(this.look); this.app.apWant = s.ap;
  }
  /** 镜头切换时的暗场量 */
  get fade() { const s = this.shot; return s ? Math.min(1, this.t / .35, Math.max(0, (s.dur - this.t) / .3)) : 1; }
}
const _b2 = V(), _d = V();
