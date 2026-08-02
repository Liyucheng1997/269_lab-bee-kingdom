/* ============================================================
 * 蜜蜂王国模拟器 —— 主程序
 * ============================================================ */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

import { HIVE, WORLD, TIME, CASTE, LIMITS } from './core/config.js';
import { clamp, lerp, damp, rng, TAU } from './core/util.js';
import { Environment } from './world/environment.js';
import { Flora, seedDefaultPatches } from './world/flora.js';
import { HiveBody } from './hive/hive.js';
import { Comb } from './hive/comb.js';
import { Colony } from './sim/colony.js';
import { DanceViz } from './sim/dance.js';
import { BeeRenderer } from './bee/renderer.js';
import { buildBeeGeometry } from './bee/geometry.js';
import { HUD } from './ui/hud.js';

class App {
  constructor() {
    this.canvas = document.getElementById('scene');
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas, antialias: true, powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.setSize(innerWidth, innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.96;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(46, innerWidth / innerHeight, 0.4, 20000);
    this.camera.position.set(190, 148, 245);

    this.controls = new OrbitControls(this.camera, this.canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.075;
    this.controls.target.set(0, 74, 0);
    this.controls.minDistance = 6;
    this.controls.maxDistance = 4200;
    this.controls.maxPolarAngle = Math.PI * 0.495;

    this.clock = new THREE.Clock();
    this.speed = TIME.defaultSpeed;
    this.follow = null;
    this.followMode = false;

    this.hud = new HUD(this);
    this.build();
    this.bindUI();
    addEventListener('resize', () => this.onResize());
    this.canvas.addEventListener('pointerdown', e => this.onPointerDown(e));
    this.canvas.addEventListener('pointerup', e => this.onPointerUp(e));

    this.raycaster = new THREE.Raycaster();
    this.raycaster.params.Points.threshold = 4;
    this.pointer = new THREE.Vector2();

    requestAnimationFrame(() => this.loop());
  }

  build() {
    this.hud.setLoaderText('正在计算日照与气候…');
    this.env = new Environment(this.scene, this.renderer);

    this.hud.setLoaderText('正在播种蜜源植物…');
    this.flora = new Flora(this.scene);
    seedDefaultPatches(this.flora);
    // 先按当前日期定下花期，蜂群建立时才知道附近哪些花正开着
    this.flora.refresh(this.env.dayOfYear, 0, 1);

    this.hud.setLoaderText('正在营造巢脾…');
    this.hive = new HiveBody(this.scene);
    this.comb = new Comb(this.scene);

    this.hud.setLoaderText('正在唤醒蜂群…');
    this.danceViz = new DanceViz(this.scene);
    this.colony = new Colony({
      scene: this.scene, comb: this.comb, hive: this.hive,
      flora: this.flora, env: this.env, danceViz: this.danceViz
    });
    this.colony.onLog = e => this.hud.pushLog(e);
    this.colony.seed(240, 16);

    this.beeRenderer = new BeeRenderer(this.scene);
    this.buildHornet();
    this.buildLabels();
    this.comb.refresh();
    this.flora.refresh(this.env.dayOfYear, 0, 1);

    for (const e of this.colony.logs) this.hud.pushLog(e);
  }

  /** 胡蜂：体型明显大于蜜蜂，配色更黄更亮 */
  buildHornet() {
    const parts = buildBeeGeometry('drone', 'fly');
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffc93c, roughness: 0.55, metalness: 0.05, vertexColors: true
    });
    const wmat = new THREE.MeshStandardMaterial({
      color: 0xd8c8a0, transparent: true, opacity: 0.4, side: THREE.DoubleSide, depthWrite: false
    });
    this.hornet = new THREE.Group();
    const body = new THREE.Mesh(parts.body, mat);
    const wings = new THREE.Mesh(parts.wings, wmat);
    this.hornet.add(body, wings);
    this.hornet.scale.setScalar(2.3);
    this.hornet.visible = false;
    this.scene.add(this.hornet);
  }

  buildLabels() {
    const O = HIVE.origin;
    const h = this.hive;
    this.hud.addLabel('巢门 · 守卫蜂在此查验气味', h.entrancePos.clone().add(new THREE.Vector3(0, -6, 16)));
    this.hud.addLabel('舞蹈区（舞池）', h.danceFloor.clone().add(new THREE.Vector3(0, -7, 6)), true);
    this.hud.addLabel('育儿圈 · 34–35°C', new THREE.Vector3(O[0], O[1] + HIVE.combTop - HIVE.combH * 0.58, O[2] + 26), true);
    this.hud.addLabel('雄蜂集结区（DCA）', new THREE.Vector3(...WORLD.dcaCenter).add(new THREE.Vector3(0, 90, 0)));
    for (const p of this.flora.patches) {
      this.hud.addLabel(`${p.cn}（${(p.dist / 250).toFixed(0)} m）`,
        new THREE.Vector3(p.center.x, 46, p.center.z), true);
    }
    this.hud.setLabelsVisible(true);
  }

  /* ================= 交互 ================= */
  bindUI() {
    // 速度
    for (const btn of document.querySelectorAll('#speed-btns button')) {
      btn.onclick = () => {
        document.querySelectorAll('#speed-btns button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.speed = parseFloat(btn.dataset.speed);
      };
    }
    // 镜头
    for (const btn of document.querySelectorAll('#camera-btns button')) {
      btn.onclick = () => {
        document.querySelectorAll('#camera-btns button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.setCamera(btn.dataset.cam);
      };
    }
    document.getElementById('btn-follow').onclick = (e) => {
      this.followMode = !this.followMode;
      e.target.classList.toggle('active', this.followMode);
      if (this.followMode && !this.follow) this.hud.toast('请先点击场景中的一只蜜蜂');
      else if (this.followMode) this.hud.toast('跟随中 —— 再次点击可退出');
    };
    // 面板折叠
    for (const btn of document.querySelectorAll('.collapse')) {
      btn.onclick = () => {
        const p = document.getElementById(btn.dataset.target);
        p.classList.toggle('collapsed');
        btn.textContent = p.classList.contains('collapsed') ? '+' : '–';
      };
    }
    document.getElementById('log-toggle').onclick = (e) => {
      const p = document.getElementById('log-panel');
      p.classList.toggle('collapsed');
      e.target.textContent = p.classList.contains('collapsed') ? '+' : '–';
    };
    // 图层
    const tg = (id, fn) => { const el = document.getElementById(id); el.onchange = () => fn(el.checked); fn(el.checked); };
    tg('tg-dance', v => this.danceViz.setEnabled(v));
    tg('tg-trail', v => { this.trailsOn = v; if (!v) this.clearTrails(); });
    tg('tg-pheromone', v => { this.pheroOn = v; if (this.pheroField) this.pheroField.visible = v; });
    tg('tg-cellinfo', v => { this.comb.showContent = v; this.comb.dirty = true; });
    tg('tg-labels', v => { this.hud.setLabelsVisible(v); this.env.dcaMarker.visible = v; });
    tg('tg-wall', v => this.hive.setFrontWall(v));
    // 事件
    document.getElementById('ev-flowers').onclick = () => this.eventFlowers();
    document.getElementById('ev-rain').onclick = () => {
      this.env.weather = this.env.weather === 'rain' ? 'clear' : 'rain';
      this.env.weatherTimer = 6;
      this.hud.toast(this.env.weather === 'rain' ? '开始下雨 —— 蜜蜂全部停止出勤' : '雨过天晴');
      this.colony.log(this.env.weather === 'rain'
        ? '天色转阴、开始落雨，采集蜂全部回巢' : '雨停放晴，采集蜂重新涌出巢门', 'hl');
    };
    document.getElementById('ev-hornet').onclick = () => this.colony.spawnThreat();
    document.getElementById('ev-swarm').onclick = () => {
      if (this.colony.swarmState !== 'none') { this.hud.toast('蜂群已在分蜂准备中'); return; }
      if (!this.colony.queen) { this.hud.toast('群内无王，无法分蜂'); return; }
      this.colony.swarmState = 'preparing';
      this.colony.queenCellNeed = 8;
      this.colony.qmp = 0.4;
      for (let i = 0; i < 3; i++) this.comb.addQueenCell('swarm');
      this.colony.log('（人为干预）蜂群开始筑造分蜂王台', 'hl');
    };
    document.getElementById('ev-queenless').onclick = () => {
      if (!this.colony.queen) { this.hud.toast('蜂群已经失王'); return; }
      this.colony.queen.die(this.colony.ctx, '被移走（人为干预）');
    };
    document.getElementById('ev-harvest').onclick = () => {
      const g = this.colony.harvestHoney();
      this.hud.toast(`取蜜 ${g.toFixed(1)} g`);
    };
    // 帮助
    const modal = document.getElementById('help-modal');
    modal.hidden = true;
    document.getElementById('help-btn').onclick = () => { modal.hidden = false; };
    document.getElementById('help-close').onclick = () => { modal.hidden = true; };
    modal.onclick = e => { if (e.target === modal) modal.hidden = true; };
    addEventListener('keydown', e => {
      if (e.key === 'Escape') modal.hidden = true;
      if (e.key === ' ') {
        e.preventDefault();
        const btns = [...document.querySelectorAll('#speed-btns button')];
        const cur = btns.find(b => b.classList.contains('active'));
        (parseFloat(cur.dataset.speed) === 0 ? btns[2] : btns[0]).click();
      }
    });
  }

  eventFlowers() {
    if (this.flora.patches.length > 13) { this.hud.toast('花丛已经够多了'); return; }
    const species = ['clover', 'dandelion', 'lavender', 'aster', 'rape'];
    const a = rng.next() * TAU;
    const d = rng.range(WORLD.foragingRange[0] * 0.6, WORLD.foragingRange[1]);
    const id = rng.pick(species);
    const p = this.flora.addPatch(id, Math.sin(a) * d, -Math.cos(a) * d, 170, 110);
    this.hud.addLabel(`${p.cn}（${(p.dist / 250).toFixed(0)} m）`,
      new THREE.Vector3(p.center.x, 46, p.center.z), true);
    this.hud.setLabelsVisible(document.getElementById('tg-labels').checked);
    this.colony.log(`${this.colony.compass(p.center.x, p.center.z)}方新开了一片${p.cn} —— 侦察蜂很快会发现它`, 'hl');
    this.hud.toast(`已播撒${p.cn}花丛`);
  }

  setCamera(mode) {
    this.followMode = false;
    document.getElementById('btn-follow').classList.remove('active');
    const O = HIVE.origin;
    const set = (px, py, pz, tx, ty, tz) => {
      this.camTween = {
        from: this.camera.position.clone(), to: new THREE.Vector3(px, py, pz),
        fromT: this.controls.target.clone(), toT: new THREE.Vector3(tx, ty, tz), t: 0
      };
    };
    switch (mode) {
      case 'overview': set(190, 148, 245, 0, 74, 0); break;
      case 'hive': set(0, O[1] + 22, 78, 0, O[1] + 20, 0); break;
      case 'entrance': set(6, O[1] + 14, 74, 0, O[1] + 2, 22); break;
      case 'dance': {
        const d = this.hive.danceFloor;
        set(d.x + 3, d.y + 5, d.z + 30, d.x, d.y, d.z);
        break;
      }
      case 'field': {
        const p = this.flora.patches.find(x => x.blooming > 0.2) || this.flora.patches[0];
        set(p.center.x + 70, 60, p.center.z + 90, p.center.x, 14, p.center.z);
        break;
      }
      case 'dca': {
        const c = WORLD.dcaCenter;
        set(c[0] + 340, c[1] + 120, c[2] + 380, c[0], c[1], c[2]);
        break;
      }
    }
  }

  focusPatch(p) {
    this.followMode = false;
    this.camTween = {
      from: this.camera.position.clone(),
      to: new THREE.Vector3(p.center.x + 90, 70, p.center.z + 110),
      fromT: this.controls.target.clone(),
      toT: new THREE.Vector3(p.center.x, 14, p.center.z), t: 0
    };
  }

  onPointerDown(e) { this._downAt = { x: e.clientX, y: e.clientY, t: performance.now() }; }

  onPointerUp(e) {
    const d = this._downAt;
    if (!d) return;
    if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 5 || performance.now() - d.t > 400) return;
    this.pointer.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const bee = this.beeRenderer.pick(this.raycaster);
    if (bee) {
      this.follow = bee;
      this.hud.select(bee);
      this.hud.toast(`已选中：${bee.caste === CASTE.QUEEN ? '蜂王' : bee.caste === CASTE.DRONE ? '雄蜂' : '工蜂'} #${bee.id}`);
    }
  }

  clearTrails() {
    if (this.trailGroup) {
      this.scene.remove(this.trailGroup);
      this.trailGroup.traverse(o => { if (o.geometry) o.geometry.dispose(); });
      this.trailGroup = null;
    }
  }

  updateTrails(dt) {
    if (!this.trailsOn) return;
    if (!this.trailGroup) {
      this.trailGroup = new THREE.Group();
      this.scene.add(this.trailGroup);
      this.trailPts = [];
      const N = 90;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
      this.trailLine = new THREE.Line(g, new THREE.LineBasicMaterial({
        color: 0xffd76e, transparent: true, opacity: 0.6
      }));
      this.trailGroup.add(this.trailLine);
    }
    const b = this.follow;
    if (!b) return;
    this.trailPts.push(b.pos.clone());
    if (this.trailPts.length > 90) this.trailPts.shift();
    const arr = this.trailLine.geometry.attributes.position;
    for (let i = 0; i < 90; i++) {
      const p = this.trailPts[Math.min(i, this.trailPts.length - 1)] || b.pos;
      arr.setXYZ(i, p.x, p.y, p.z);
    }
    arr.needsUpdate = true;
    this.trailLine.geometry.setDrawRange(0, this.trailPts.length);
  }

  onResize() {
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(innerWidth, innerHeight);
  }

  /* ================= 主循环 ================= */
  loop() {
    requestAnimationFrame(() => this.loop());
    this.frame(Math.min(this.clock.getDelta(), 0.05));
  }

  frame(dt) {
    const t = this.clock.elapsedTime;

    // 时间：speed = 模拟分钟 / 真实秒
    const simHours = dt * this.speed / 60;
    // 画面上的蜜蜂最多按 6 倍速播放，再快就只剩一团光影、什么也看不清了。
    // 因此模拟时钟与蜜蜂的动作节奏是分开的：
    // 蜜粉收支在群体尺度上按模拟时间结算（见 colony.updateForagingIncome），
    // 不受这里的播放倍速影响。
    const rawScale = this.speed / TIME.defaultSpeed;
    const visualScale = this.speed === 0 ? 0 : clamp(rawScale, 0.1, TIME.visualSpeedCap);
    const vdt = dt * visualScale;

    if (this.speed > 0) {
      this.env.advance(simHours);
      this.flora.secrete(simHours, this.env);
      this.colony.update(vdt, simHours);
      this.danceViz.update(vdt);
    }
    this.env.update(dt);
    this.flora.refresh(this.env.dayOfYear, this.env.windPhase, this.env.wind);

    // 巢脾内容有变化时才重建实例（每秒最多 5 次）
    this._combTimer = (this._combTimer || 0) + dt;
    if (this.comb.dirty && this._combTimer > 0.2) { this.comb.refresh(); this._combTimer = 0; }

    // 蜂群渲染
    this.beeRenderer.begin();
    for (const b of this.colony.bees) {
      if (b.removed) continue;
      this.beeRenderer.push(b, t);
    }
    // 集结区里来自其他蜂群的雄蜂
    for (const b of this.colony.wildDrones) {
      if (b.removed) continue;
      this.beeRenderer.push(b, t);
    }
    this.beeRenderer.end();

    // 胡蜂
    const threat = this.colony.threat;
    if (threat && threat.alive) {
      this.hornet.visible = true;
      this.hornet.position.copy(threat.pos);
      if (threat.vel.lengthSq() > 1) {
        const m = new THREE.Matrix4().lookAt(threat.vel.clone().normalize(), new THREE.Vector3(), new THREE.Vector3(0, 1, 0));
        this.hornet.quaternion.slerp(new THREE.Quaternion().setFromRotationMatrix(m), clamp(dt * 6, 0, 1));
      }
    } else this.hornet.visible = false;

    this.updateTrails(dt);
    this.updateCamera(dt);
    this.hud.update(dt, this.colony, this.env, this.flora);

    this.controls.update();
    this.renderer.render(this.scene, this.camera);

    if (!this._loaded) {
      this._loaded = true;
      setTimeout(() => this.hud.hideLoader(), 260);
    }
  }

  updateCamera(dt) {
    if (this.camTween) {
      const tw = this.camTween;
      tw.t = Math.min(1, tw.t + dt * 1.5);
      const e = tw.t < 0.5 ? 2 * tw.t * tw.t : 1 - Math.pow(-2 * tw.t + 2, 2) / 2;
      this.camera.position.lerpVectors(tw.from, tw.to, e);
      this.controls.target.lerpVectors(tw.fromT, tw.toT, e);
      if (tw.t >= 1) this.camTween = null;
      return;
    }
    if (this.followMode && this.follow && !this.follow.removed) {
      const b = this.follow;
      const back = new THREE.Vector3(0, 0, -1).applyQuaternion(b.quat).multiplyScalar(15);
      const want = b.pos.clone().add(back).add(new THREE.Vector3(0, 6, 0));
      this.camera.position.lerp(want, clamp(dt * 3.2, 0, 1));
      this.controls.target.lerp(b.pos, clamp(dt * 6, 0, 1));
    }
  }
}

const app = new App();

/* ---- 开发调试入口（不影响正常使用） ---- */
if (import.meta.env?.DEV) {
  window.app = app;
  window.__step = (n = 1, dt = 1 / 60) => { for (let i = 0; i < n; i++) app.frame(dt); return 'ok'; };
  // 模型检视台：把单只蜜蜂放到空旷处放大观察
  window.__inspectBee = (caste = 'worker', pose = 'fly', az = 0.9, el = 0.35) => {
    if (window.__viewer) { app.scene.remove(window.__viewer); }
    const g = new THREE.Group();
    const parts = buildBeeGeometry(caste, pose);
    g.add(new THREE.Mesh(parts.body, app.beeRenderer.bodyMat));
    g.add(new THREE.Mesh(parts.wings, app.beeRenderer.wingMat));
    g.position.set(2600, 300, 0);
    app.scene.add(g);
    window.__viewer = g;
    const d = 7.5;
    app.camera.position.set(
      2600 + Math.cos(el) * Math.sin(az) * d, 300 + Math.sin(el) * d, Math.cos(el) * Math.cos(az) * d);
    app.controls.target.set(2600, 300, 0);
    app.camTween = null;
    return `${caste}/${pose}`;
  };

  window.__shot = async (name = 'shot', w = 1280, h = 720) => {
    const oldW = innerWidth, oldH = innerHeight;
    app.renderer.setSize(w, h, false);
    app.camera.aspect = w / h;
    app.camera.updateProjectionMatrix();
    app.frame(1 / 60);
    const data = app.renderer.domElement.toDataURL('image/png');
    app.renderer.setSize(oldW, oldH, false);
    app.camera.aspect = oldW / oldH;
    app.camera.updateProjectionMatrix();
    const r = await fetch('/__shot', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, data })
    });
    return await r.json();
  };
}
