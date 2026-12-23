/* ============================================================
 * 蜜蜂王国 —— 主程序：装配、镜头、交互与主循环
 * ============================================================ */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

import { HIVE, WORLD, TIME, CASTE } from './core/config.js';
import { clamp, damp, rng, TAU } from './core/util.js';
import { G } from './render/shared.js';
import { PRESETS, pickQuality } from './render/quality.js';
import { Pipeline } from './render/pipeline.js';
import { Environment } from './world/environment.js';
import { Terrain } from './world/terrain.js';
import { Grass } from './world/grass.js';
import { Trees } from './world/trees.js';
import { Weather } from './world/weather.js';
import { Flora, seedDefaultPatches } from './world/flora.js';
import { HiveBody } from './hive/hive.js';
import { Comb } from './hive/comb.js';
import { Colony } from './sim/colony.js';
import { DanceViz } from './sim/dance.js';
import { BeeRenderer } from './bee/renderer.js';
import { Overlays } from './render/overlays.js';
import { Player } from './game/player.js';
import { Director } from './game/director.js';
import { Audio } from './game/audio.js';
import { HUD } from './ui/hud.js';

const $ = id => document.getElementById(id);
const nextFrame = () => new Promise(r => { let done = false; const f = () => { if (!done) { done = true; r(); } }; requestAnimationFrame(() => setTimeout(f)); setTimeout(f, 60); });

class App {
  constructor() {
    this.canvas = $('scene');
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.NoToneMapping;       // 色调映射在后期最后一步统一做
    this.renderer.debug.checkShaderErrors = !!import.meta.env?.DEV;
    this.qName = pickQuality(this.renderer.getContext());
    this.quality = PRESETS[this.qName];

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, .5, 40000);
    this.camera.position.set(-150, 96, 330);
    this.controls = new OrbitControls(this.camera, this.canvas);
    Object.assign(this.controls, { enableDamping: true, dampingFactor: .07, minDistance: 5, maxDistance: 3200, maxPolarAngle: Math.PI * .56, zoomSpeed: .9 });
    this.controls.target.set(0, 84, 0);

    this.speed = TIME.defaultSpeed; this.follow = null; this.followMode = false; this.elapsed = 0; this.apScale = 1; this.apWant = .34; this.scale = 1; this.ft = 16;
    this.hud = new HUD(this); this.audio = new Audio();
    this.build().then(() => this.ready()).catch(e => { console.error(e); this.hud.setLoaderText('加载失败：' + e.message); });
  }

  async build() {
    const step = async t => { this.hud.setLoaderText(t); await nextFrame(); }, q = this.quality, s = this.scene;
    await step('升起太阳与云层');
    this.env = new Environment(s, this.renderer, q); this.pipe = new Pipeline(this.renderer, q);
    await step('铺开草甸与远山');
    this.terrain = new Terrain(s, this.renderer); this.grass = new Grass(s, q);
    await step('种下橡树与苹果树');
    this.trees = new Trees(s, this.terrain, q);
    await step('播撒七种蜜源与野花');
    this.flora = new Flora(s, this.terrain, this.trees, q); seedDefaultPatches(this.flora); this.flora.scatterWild(); this.flora.refresh(this.env.dayOfYear);
    this.weather = new Weather(s, this.terrain);
    await step('搭起蜂舍、营造巢脾');
    this.hive = new HiveBody(s); this.comb = new Comb(s);
    await step('梳理每一根绒毛');
    this.beeRenderer = new BeeRenderer(s, q);
    await step('唤醒蜂群');
    this.danceViz = new DanceViz(s); this.overlays = new Overlays(this);
    this.colony = new Colony({ scene: s, comb: this.comb, hive: this.hive, flora: this.flora, env: this.env, danceViz: this.danceViz });
    this.colony.swarmAnchor = this._swarmBranch();
    this.colony.onLog = e => this.hud.pushLog(e);
    this.colony.seed(300, 18);
    this.hornet = { caste: 'hornet', pos: new THREE.Vector3(), quat: new THREE.Quaternion(), flying: true, renderScale: 1, wear: 0, pollenLoad: 0, state: 'fly', phase: 0 };
    this.player = new Player(this); this.director = new Director(this);
    this.buildLabels(); this.comb.refresh();
    this.bindUI(); this.onResize();
    await step('预热着色器');
  }

  /** 蜂舍旁的老苹果树：分蜂时蜂团就挂在它的低枝上 */
  _swarmBranch() {
    const tips = this.trees.plantApple(330, 170, .92, 2.4), c = new THREE.Vector3(330, 0, 170), dir = new THREE.Vector3(-.62, 0, .78); let best = null, d = -1e9;
    for (const t of tips) { const o = t.p.clone().sub(c), k = o.x * dir.x + o.z * dir.z - Math.abs(t.p.y - 205) * .8 - Math.abs(o.x * dir.z - o.z * dir.x) * .35; if (k > d) { d = k; best = t.p; } }
    // 树冠外伸出一根秃枝，蜂团就吊在枝头
    const tip = best.clone().addScaledVector(dir, 34).add(new THREE.Vector3(0, -6, 0)), g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([best.clone().addScaledVector(dir, -70).add(new THREE.Vector3(0, 16, 0)), best.clone().addScaledVector(dir, -20).add(new THREE.Vector3(0, 8, 0)), tip.clone().addScaledVector(dir, 5)]), 24, 1.5, 9);
    const b = new THREE.Mesh(g, this.trees.bark); b.castShadow = b.receiveShadow = true; b.customDepthMaterial = this.trees.bark.userData.depth; this.scene.add(b); return tip;
  }

  ready() {
    this.last = performance.now(); this._loaded = true;
    this.director.start(); this.director.next('wide');
    // 预先跑几秒，让蜂群散开进入各自的工作
    for (let i = 0; i < 90; i++) { this.env.advance(1 / 60); this.flora.secrete(1 / 60, this.env); this.colony.update(1 / 20, 1 / 120); }
    this.frame(1 / 60); this.frame(1 / 60);
    setTimeout(() => this.hud.hideLoader(), 200);
    const loop = () => { requestAnimationFrame(loop); if (this.manual) return; const n = performance.now(), dt = (n - this.last) / 1000; this.last = n; this.autoScale(dt); this.frame(Math.min(dt, .05)); }; requestAnimationFrame(loop);
    addEventListener('resize', () => this.onResize());
  }

  buildLabels() {
    const O = HIVE.origin, h = this.hive, V = (x, y, z) => new THREE.Vector3(x, y, z), hud = this.hud;
    hud.addLabel('巢门 · 守卫蜂在此查验气味', h.entrancePos.clone().add(V(0, -6, 16)));
    hud.addLabel('舞池', h.danceFloor.clone().add(V(0, -7, 6)), true);
    hud.addLabel('育儿圈 34–35°C', V(O[0], O[1] + HIVE.combTop - HIVE.combH * .58, O[2] + 26), true);
    hud.addLabel('雄蜂集结区', V(...WORLD.dcaCenter).add(V(0, 90, 0)));
    for (const p of this.flora.patches) this._patchLabel(p); hud.setLabelsVisible(false);
  }
  _patchLabel(p) { this.hud.addLabel(`${p.cn} ${(p.dist / 250).toFixed(1)} m`, new THREE.Vector3(p.center.x, p.center.y + (p.spec.id === 'apple' ? 380 : p.spec.h + 30), p.center.z), true); }

  /* ================= 交互 ================= */
  setSpeedUI(v) { this.speed = v; for (const b of document.querySelectorAll('#speed-btns button')) b.classList.toggle('on', +b.dataset.speed === v); }
  start(mode) { document.body.classList.remove('intro'); this.audio.start(); this.audio.fx('hive'); if (mode === 'film') return this.setFilm(true); this.director.stop(); this.fadeCut(); if (mode === 'play') this.player.enter(); else { this.setCamera('overview', true); } }
  setFilm(v) { document.body.classList.toggle('film', v); if (v) { this.follow = null; this.followMode = false; this.hud.select(null); this.camTween = null; this.setSpeedUI(1); this.director.start(); } else { this.director.stop(); this.fadeCut(); this.setSpeedUI(10); this.camera.fov = 40; this.setCamera('overview', true); } }
  fadeCut() { const f = $('fade'); f.classList.add('cut'); requestAnimationFrame(() => requestAnimationFrame(() => f.classList.remove('cut'))); }
  pilot(bee) { this.camTween = null; this.followMode = false; this.hud.select(null); this.player.enter(bee); }

  bindUI() {
    $('t-play').onclick = () => this.start('play'); $('t-watch').onclick = () => this.start('watch'); $('t-film').onclick = () => this.start('film');
    $('btn-film').onclick = () => this.setFilm(true); $('film-exit').onclick = () => this.setFilm(false);
    $('btn-pilot').onclick = () => this.pilot(null); $('ic-pilot').onclick = () => this.pilot(this.hud.selected); $('p-exit').onclick = () => this.player.exit(); $('p-vision').onclick = () => this.player.setVision(!this.player.vision);
    for (const b of document.querySelectorAll('#speed-btns button')) b.onclick = () => this.setSpeedUI(+b.dataset.speed);
    for (const b of document.querySelectorAll('#camera-btns button')) b.onclick = () => this.setCamera(b.dataset.cam);
    $('btn-follow').onclick = () => { this.followMode = !this.followMode; this.camTween = null; $('btn-follow').classList.toggle('on', this.followMode); };
    $('ic-close').onclick = () => { this.hud.select(null); this.follow = null; this.followMode = false; };
    for (const [t, p] of [['tab-left', 'panel-left'], ['tab-right', 'panel-right']]) $(t).onclick = () => { $(p).hidden = !$(p).hidden; $(t).classList.toggle('on', !$(p).hidden); document.body.classList.toggle('left-open', !$('panel-left').hidden); };
    const tg = (id, fn) => { const el = $(id); el.onchange = () => fn(el.checked); fn(el.checked); };
    tg('tg-dance', v => this.danceViz.setEnabled(v)); tg('tg-trail', v => { this.overlays.trailOn = v; }); tg('tg-pheromone', v => { this.overlays.pheroOn = v; });
    tg('tg-cellinfo', v => { this.comb.showContent = v; this.comb.dirty = true; }); tg('tg-labels', v => this.hud.setLabelsVisible(v)); tg('tg-wall', v => this.hive.setFrontWall(v));
    for (const b of document.querySelectorAll('#quality-btns button')) { b.classList.toggle('on', b.dataset.q === this.qName); b.onclick = () => { localStorage.setItem('bee-quality', b.dataset.q); location.reload(); }; }
    $('rg-dof').oninput = e => { this.apScale = +e.target.value; }; $('rg-vol').value = this.audio.vol; $('rg-vol').oninput = e => this.audio.setVolume(+e.target.value);
    $('btn-sound').onclick = () => { this.audio.start(); const off = this.audio.vol > 0; if (off) this._vol = this.audio.vol; this.audio.setVolume(off ? 0 : this._vol || .7); $('btn-sound').classList.toggle('off', off); $('rg-vol').value = this.audio.vol; };
    const seasons = document.querySelectorAll('#season-btns button'); for (const b of seasons) b.onclick = () => { this.env.dayOfYear = +b.dataset.day; this.env.hour = 9.5; this.env.weather = 'clear'; this.env.rain = 0; this.env.cloud = .25; this.env.weatherTimer = 10; this.env._snap = true; this.flora.refresh(this.env.dayOfYear); this.fadeCut(); seasons.forEach(x => x.classList.toggle('on', x === b)); this.colony.log(`时间来到${b.textContent}天`, 'hl'); };
    // 事件
    const C = () => this.colony, hud = this.hud;
    $('ev-flowers').onclick = () => this.eventFlowers();
    $('ev-rain').onclick = () => { const e = this.env, r = e.weather !== 'rain'; e.weather = r ? 'rain' : 'clear'; e.weatherTimer = 6; hud.toast(r ? '乌云聚拢，采集蜂正往回赶' : '雨过天晴'); C().log(r ? '天色转阴、开始落雨，采集蜂全部回巢' : '雨停放晴，采集蜂重新涌出巢门', 'hl'); };
    $('ev-hornet').onclick = () => { C().spawnThreat(); hud.toast('胡蜂正从东南方飞来'); this.audio.fx('bad'); };
    $('ev-swarm').onclick = () => {
      const c = C(); if (c.swarmState === 'clustered') { hud.toast('蜂团已经在枝头了'); return; } if (!c.queen) { hud.toast('群内无王，无法分蜂'); return; }
      for (let i = 0; i < 3; i++) this.comb.addQueenCell('swarm'); c.log('（人为干预）王台封盖，老蜂王动身', 'hl'); c.doSwarm(); hud.toast('分蜂开始 —— 看巢门'); this.setCamera('swarm');
    };
    $('ev-queenless').onclick = () => { if (!C().queen) { hud.toast('蜂群已经失王'); return; } C().queen.die(C().ctx, '被移走（人为干预）'); };
    $('ev-harvest').onclick = () => hud.toast(`取蜜 ${C().harvestHoney().toFixed(1)} g`);
    // 帮助
    const modal = $('help-modal'); $('help-btn').onclick = () => { modal.hidden = false; }; $('help-close').onclick = () => { modal.hidden = true; }; modal.onclick = e => { if (e.target === modal) modal.hidden = true; };
    addEventListener('keydown', e => {
      if (this.player.active || document.body.classList.contains('intro') || e.target.tagName === 'INPUT') return;
      if (e.key === 'Escape') { modal.hidden = true; if (this.director.active) this.setFilm(false); }
      if (e.key === 'h' || e.key === 'H') document.body.classList.toggle('clean');
      if (e.key === ' ') { e.preventDefault(); if (e.target.blur) e.target.blur(); this.setSpeedUI(this.speed === 0 ? this._sp || 10 : ((this._sp = this.speed), 0)); }
    });
    let mt; addEventListener('mousemove', () => { document.body.classList.add('moving'); clearTimeout(mt); mt = setTimeout(() => document.body.classList.remove('moving'), 1800); });
    this.canvas.addEventListener('pointerdown', e => { this._down = [e.clientX, e.clientY, performance.now()]; if (!this.player.active && !this.director.active) this.camTween = null; });
    this.canvas.addEventListener('pointerup', e => this.onPick(e));
    this.canvas.addEventListener('wheel', () => { this.camTween = null; }, { passive: true });
    this.raycaster = new THREE.Raycaster();
  }

  onPick(e) {
    const d = this._down; if (!d || this.player.active || this.director.active || Math.hypot(e.clientX - d[0], e.clientY - d[1]) > 5 || performance.now() - d[2] > 400) return;
    this.raycaster.setFromCamera(new THREE.Vector2(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2), this.camera);
    const bee = this.beeRenderer.pick(this.raycaster, this.colony.bees); if (!bee) return;
    this.follow = bee; this.hud.select(bee); this.audio.fx('ui');
  }

  eventFlowers() {
    if (this.flora.patches.length > 13) { this.hud.toast('花丛已经够多了'); return; }
    const pool = { 春: ['dandelion', 'rape'], 夏: ['clover', 'lavender'], 秋: ['aster', 'sunflower'], 冬: ['dandelion'] }[this.env.season.cn];
    const a = rng.next() * TAU, d = rng.range(WORLD.foragingRange[0] * .8, WORLD.foragingRange[1] * .7), p = this.flora.addPatch(rng.pick(pool), Math.sin(a) * d, -Math.cos(a) * d, 170, 160);
    this.flora._day = -1; this.flora.refresh(this.env.dayOfYear); this._patchLabel(p); this.hud.setLabelsVisible($('tg-labels').checked);
    this.colony.log(`${this.colony.compass(p.center.x, p.center.z)}方新开了一片${p.cn} —— 侦察蜂很快会发现它`, 'hl'); this.hud.toast(`已播撒${p.cn}花丛`); this.focusPatch(p);
  }

  /* ================= 镜头 ================= */
  tween(p, t, dur = 1.8, instant = false) {
    const P = new THREE.Vector3(...p), Tt = new THREE.Vector3(...t); P.y = Math.max(P.y, this.terrain.height(P.x, P.z) + 4);
    if (instant) { this.camera.position.copy(P); this.controls.target.copy(Tt); this.camTween = null; return; }
    // 对「相机相对目标的偏移」做球面插值，绕着飞而不是穿过去
    const f = new THREE.Spherical().setFromVector3(this.camera.position.clone().sub(this.controls.target)), g = new THREE.Spherical().setFromVector3(P.clone().sub(Tt)); let dth = g.theta - f.theta; dth = Math.atan2(Math.sin(dth), Math.cos(dth));
    this.camTween = { f, g, dth, a: this.controls.target.clone(), b: Tt, t: 0, dur };
  }
  setCamera(mode, instant = false) {
    this.followMode = false; $('btn-follow').classList.remove('on'); for (const b of document.querySelectorAll('#camera-btns button')) b.classList.toggle('on', b.dataset.cam === mode);
    const O = HIVE.origin, go = (p, t, d) => this.tween(p, t, d, instant), g = (x, z) => this.terrain.height(x, z);
    switch (mode) {
      case 'overview': go([118, 128, 236], [4, 90, 0]); break;
      case 'hive': go([-10, O[1] + 20, 82], [0, O[1] + 19, 6]); break;
      case 'entrance': go([24, O[1] + 9, 62], [-2, O[1] + 3, 22]); break;
      case 'dance': { const d = this.hive.danceFloor; go([d.x + 5, d.y - 4, d.z + 24], [d.x, d.y, d.z]); break; }
      case 'queen': { const q = this.colony.queen; if (!q) { this.hud.toast('蜂群目前没有蜂王'); return; } this.follow = q; this.hud.select(q); const dir = q.faceDir; go([q.pos.x - 5, q.pos.y - 5, q.pos.z + dir * 15], [q.pos.x, q.pos.y, q.pos.z]); if (Math.abs(q.pos.z - O[2]) < 8 || dir < 0) this.hud.toast('蜂王正在里侧的巢脾上'); break; }
      case 'field': { const L = this.flora.patches.filter(x => x.blooming > .2); const p = L[(this._fi = (this._fi || 0) + 1) % Math.max(1, L.length)] || this.flora.patches[0]; this.focusPatch(p, instant); break; }
      case 'dca': { const c = WORLD.dcaCenter; go([c[0] + 340, c[1] + 40, c[2] + 480], [c[0], c[1], c[2]], 3); this.hud.toast('温暖的午后，雄蜂会在这片空域等待处女王'); break; }
      case 'swarm': { const c = this.colony.swarmAnchor; go([c.x - 62, c.y - 14, c.z + 82], [c.x, c.y - 12, c.z], 3); break; }
    }
  }
  focusPatch(p, instant) { this.followMode = false; const ap = p.spec.id === 'apple', y = p.center.y + (ap ? 230 : p.spec.h * .9), k = ap ? 560 : 46 + p.spec.h * 1.9; const a = Math.atan2(p.center.z, p.center.x) + 2.4; this.tween([p.center.x + Math.cos(a) * k, y + (ap ? 60 : p.spec.h * .75 + 5), p.center.z + Math.sin(a) * k], [p.center.x, y, p.center.z], 2.6, instant); }

  updateCamera(dt) {
    const cam = this.camera, ctl = this.controls;
    if (this.director.active) { ctl.enabled = false; this.director.update(dt); return; }
    if (this.player.active) { ctl.enabled = false; return; }
    ctl.enabled = true; this.apWant = .34; cam.fov = damp(cam.fov, 40, 4, dt);
    const tw = this.camTween;
    if (tw) { tw.t = Math.min(1, tw.t + dt / tw.dur); const t = tw.t, e = t * t * t * (t * (t * 6 - 15) + 10), s = new THREE.Spherical(Math.exp(Math.log(tw.f.radius) * (1 - e) + Math.log(tw.g.radius) * e), tw.f.phi + (tw.g.phi - tw.f.phi) * e, tw.f.theta + tw.dth * e); ctl.target.lerpVectors(tw.a, tw.b, e); cam.position.setFromSpherical(s).add(ctl.target); if (t >= 1) this.camTween = null; }
    else if (this.followMode && this.follow && !this.follow.removed) { const d = this.follow.pos.clone().sub(ctl.target).multiplyScalar(1 - Math.exp(-dt * 9)); ctl.target.add(d); cam.position.add(d); const L = cam.position.distanceTo(ctl.target); if (L > 16) cam.position.lerp(ctl.target, (1 - 16 / L) * Math.min(1, dt * 1.6)); }
    ctl.update(); const g = this.terrain.height(cam.position.x, cam.position.z) + 2.5; if (cam.position.y < g) cam.position.y = g;
  }

  /* ================= 画面 ================= */
  onResize() {
    const w = Math.max(2, innerWidth), h = Math.max(2, innerHeight), pr = Math.min(devicePixelRatio, Math.sqrt(this.quality.maxPx / (w * h))) * this.scale; this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(1); const W = Math.round(w * pr), H = Math.round(h * pr); this.renderer.setSize(W, H, false); this.pipe.setSize(W, H); this.H = H;
  }
  /** 用 GPU 计时器量真实渲染耗时来调内部分辨率（标签页被节流、显示器刷新率低都不会误伤画质）；
   *  没有计时器扩展时退回到帧间隔判断 */
  _gpuBegin() {
    const gl = this.renderer.getContext(); if (this._tq === undefined) this._tq = gl.getExtension('EXT_disjoint_timer_query_webgl2');
    if (!this._tq || this._q || (this._fc = (this._fc || 0) + 1) % 8) return; this._q = gl.createQuery(); gl.beginQuery(this._tq.TIME_ELAPSED_EXT, this._q); this._qOpen = true;
  }
  _gpuEnd() {
    const gl = this.renderer.getContext(); if (this._qOpen) { gl.endQuery(this._tq.TIME_ELAPSED_EXT); this._qOpen = false; return; }
    if (this._q && gl.getQueryParameter(this._q, gl.QUERY_RESULT_AVAILABLE)) { if (!gl.getParameter(this._tq.GPU_DISJOINT_EXT)) { const ms = gl.getQueryParameter(this._q, gl.QUERY_RESULT) / 1e6; this.gpuMs = this.gpuMs ? this.gpuMs + (ms - this.gpuMs) * .2 : ms; } gl.deleteQuery(this._q); this._q = null; }
  }
  autoScale(dt) {
    if (dt > .25 || document.hidden) return; this.ft += (dt * 1000 - this.ft) * .04; this._as = (this._as || 0) + dt; if (this._as < 1.1) return; this._as = 0;
    // 只有真的掉帧、且瓶颈确实在 GPU（而不是浏览器节流、显卡闲时降频）才降分辨率
    const s = this.scale, g = this.gpuMs, hi = g ? g > 13.5 && this.ft > 18.5 && g > this.ft * .55 : this.ft > 23, lo = g ? g < 11 || this.ft < 17.2 && g < 12.5 : this.ft < 13.5; if (hi) this.scale = Math.max(this.quality.min, s * (g ? Math.sqrt(clamp(12.5 / g, .6, .97)) : .88)); else if (lo) this.scale = Math.min(1, s * 1.07);
    if (Math.abs(s - this.scale) > .015) this.onResize(); $('fps').textContent = `${Math.round(1000 / this.ft)}${g ? ` · GPU ${g.toFixed(1)} ms` : ''}${this.scale < .99 ? ` · ${Math.round(this.scale * 100)}%` : ''}`;
  }

  /** 推进并渲染一帧。模拟时钟（speed = 模拟分钟/真实秒）与蜜蜂的动作节奏是分开的：
   *  画面上的蜜蜂最多按 visualSpeedCap 倍速播放，再快就只剩一团光影；
   *  蜜粉收支在群体尺度上按模拟时间结算（见 colony.updateForagingIncome），不受播放倍速影响。 */
  frame(dt) {
    this.elapsed += dt; const env = this.env, simHours = dt * this.speed / 60, raw = this.speed / TIME.defaultSpeed;
    // 1× 是"真实时间"慢放：看得清步伐与触角；10× 及以上动作逐渐加快
    const vs = this.speed === 0 ? 0 : this.speed <= 1 ? .55 : clamp(raw, .1, TIME.visualSpeedCap), vdt = dt * (this.player.active ? 1 : vs);
    if (this.speed > 0) {
      env.advance(simHours); this.flora.secrete(simHours, env);
      // 倍速播放时拆成小步，动作才不会跳变
      const n = Math.max(1, Math.ceil(vdt / .034)); for (let i = 0; i < n; i++) { this.colony.update(vdt / n, simHours / n); this.danceViz.update(vdt / n); }
    }
    this.flora.refresh(env.dayOfYear);
    this._ct = (this._ct || 0) + dt; if (this.comb.dirty && this._ct > .25) { this.comb.refresh(); this._ct = 0; }

    this.player.update(dt); this.updateCamera(dt);
    const cam = this.camera, follow = this.player.active ? this.player.bee : this.director.active ? null : this.followMode ? this.follow : null;
    const target = this.player.active ? this.player.bee.pos : this.controls.target, dist = cam.position.distanceTo(target);
    cam.near = clamp(dist * .012, .06, 2.2); cam.far = 42000; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    G.uBeeVis.value = damp(G.uBeeVis.value, this.player.active && this.player.vision ? 1 : 0, 6, dt); if (G.uBeeVis.value < .002) G.uBeeVis.value = 0;

    env.update(dt, { camera: cam, focus: target, dist: Math.max(dist, this.player.active ? 90 : 0), hive: this.hive });
    this.grass.update(cam, target); this.flora.draw(cam); this.weather.update(this.elapsed, dt, env, cam, this.H);

    const R = this.beeRenderer; R.uFlap.value = this.speed === 0 ? 0 : this.speed <= 1 && !this.player.active ? 7.3 : 31.7; R.uShutter.value = damp(R.uShutter.value, this.speed <= 1 && !this.player.active ? .55 : 1, 3, dt);
    R.begin(cam, this.player.active ? dt : Math.min(vdt, .08), this.H);
    for (const b of this.colony.bees) if (!b.removed) R.push(b); for (const b of this.colony.wildDrones) if (!b.removed) R.push(b);
    const th = this.colony.threat; if (th?.alive) { const h = this.hornet; h.pos.copy(th.pos); if (th.vel.lengthSq() > 1) h.quat.slerp(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(th.vel.clone().normalize(), new THREE.Vector3(), new THREE.Vector3(0, 1, 0))), clamp(dt * 6, 0, 1)); R.push(h); }
    R.end(); this.overlays.update(dt, this.followMode || this.hud.selected ? this.hud.selected || follow : follow);

    // 对焦：平滑追焦，光圈随画面尺度变化
    const P = this.pipe; P.wantAF = !this.director.active && !this.player.active && !this.followMode;
    const fd = P.wantAF && P.afDepth > 0 ? clamp(P.afDepth, dist * .45, dist * 2.2) : dist;
    P.focus = damp(P.focus, fd, this.camTween || this.director.active ? 12 : 8, dt); if (P.focus > dist * 2.6 || P.focus < dist * .35) P.focus = dist; P.aperture = damp(P.aperture, this.apWant * this.apScale, 3, dt);
    P.exposure = damp(P.exposure, env.exposure, 2.5, dt); if (this.elapsed < 1) P.exposure = env.exposure; P.haze = env.haze; P.mist = env.mist; P.night = env.night; P.rayStrength = (1 - env.cloud * .6) * (1 - env.rain);
    const u = P.final.uniforms, film = document.body.classList.contains('film'); u.uLetter.value = damp(u.uLetter.value, film ? .105 : 0, 3, dt); u.uFade.value = this.director.active ? .06 + .94 * this.director.fade : damp(u.uFade.value, 1, 6, dt);
    this._gpuBegin(); P.render(this.scene, cam); this._gpuEnd();
    this.hud.update(dt, this.colony, env, this.flora);
    this.audio.update(dt, { cam, env, bees: this.colony.bees, hivePos: this._hp ||= new THREE.Vector3(...HIVE.origin).add(new THREE.Vector3(0, 16, 8)), pop: this.colony.bees.length, player: this.player.active ? this.player : null, speed: this.speed });
  }
}

const app = new App();

/* ---- 开发调试入口（正式构建时会被剔除） ---- */
if (import.meta.env?.DEV) {
  window.app = app; window.THREE = THREE; window.G = G;
  window.__shot = async (name = 'shot', w = 1600, h = 900, n = 1, dt = 1 / 60) => {
    app.manual = true; app.camera.aspect = w / h; app.renderer.setSize(w, h, false); app.pipe.setSize(w, h); app.H = h;
    for (let i = 0; i < n; i++) app.frame(dt); const data = app.renderer.domElement.toDataURL('image/png'); app.onResize();
    return (await (await fetch('/__shot', { method: 'POST', body: JSON.stringify({ name, data }) })).json()).ok;
  };
}
