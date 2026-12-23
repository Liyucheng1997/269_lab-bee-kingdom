/* ============================================================
 * 界面层：状态面板 / 事件日志 / 个体档案 / 场景标注
 * ============================================================ */
import * as THREE from 'three';
import {
  AGE_TASKS, TASK_INFO, TASK_COLORS, CASTE, CASTE_INFO, PHYSIO, seasonOf, FLOWER_SPECIES
} from '../core/config.js';
import { clamp, fmt, formatClock } from '../core/util.js';
import { S } from '../sim/bee.js';

const STATE_CN = {
  idle: '巢内待命', walk: '爬行', work: '巢房作业', to_cell: '前往巢房',
  attend: '侍奉蜂王', dance: '跳摇摆舞', follow: '跟随舞蹈', tremble: '跳振动舞',
  exit: '走向巢门', takeoff: '起飞', depart: '飞往蜜源', search: '侦察搜索',
  flower: '接近花朵', feed: '采蜜采粉', return: '归巢途中', land: '降落',
  enter: '进入巢门', unload: '卸蜜（交哺）', receive: '接收花蜜', fan: '扇风',
  guard: '守卫巢门', cluster: '结团保温', orient: '认巢飞行', mating: '婚飞',
  dca: '前往集结区', carry: '搬运尸体', dead: '已死亡', pipe: '发声',
  emerge: '刚出王台', fight: '围攻入侵者', swarm: '随分蜂团离巢', pilot: '由你操控'
};

export class HUD {
  constructor(app) {
    this.app = app;
    this.el = {};
    const ids = [
      'loader', 'loader-text', 'season-badge', 'date-text', 'time-text', 'weather-text',
      'daylight-fill', 'daylight-cursor', 'pop-total', 'pop-queen', 'pop-worker', 'pop-drone',
      'task-bars', 'brood-bars', 'honey-fill', 'honey-val', 'pollen-fill', 'pollen-val',
      'comb-fill', 'comb-val', 'honey-flow', 'crowding-val', 'field-count',
      'temp-needle', 'hive-temp', 'fanner-count',
      'queen-state', 'queen-age', 'queen-lay', 'queen-mates', 'qmp-level',
      'trips-today', 'visits-total', 'dance-count', 'known-patches',
      'log-list', 'log-panel', 'labels', 'patch-list',
      'inspector', 'ic-name', 'ic-caste', 'ic-age', 'ic-pilot',
      'ic-task', 'ic-state', 'ic-nectar', 'ic-pollen', 'ic-dist',
      'help-modal', 'help-body', 'btn-follow', 'mini-pop', 'mini-honey', 'caption', 'panel-left', 'panel-right'
    ];
    for (const id of ids) this.el[id] = document.getElementById(id);

    this.taskRows = {};
    this.broodRows = {};
    this.labels = [];
    this.selected = null;
    this.acc = 0;
    this._toast = null;
    this._buildBars();
    this._buildHelp();
  }

  _buildBars() {
    const order = ['nurse', 'forage', 'receive', 'build', 'clean', 'fan', 'guard', 'attend', 'undertake', 'scout'];
    for (const t of order) {
      const info = TASK_INFO[t];
      const row = document.createElement('div');
      row.className = 'bar-row';
      row.title = info ? info.desc : '';
      row.innerHTML = `<span>${info ? info.cn : t}</span><b>0</b><div class="lg-meter"><i style="background:${TASK_COLORS[t] || '#888'}"></i></div>`;
      this.el['task-bars'].appendChild(row);
      this.taskRows[t] = { row, num: row.querySelector('b'), fill: row.querySelector('.lg-meter i') };
    }
    const broods = [
      ['egg', '卵（1–3 日）', '#e8e0cc'],
      ['larva', '幼虫（4–9 日）', '#f2ead6'],
      ['capped', '封盖子（10–21 日）', '#c9a06a']
    ];
    for (const [k, cn, col] of broods) {
      const row = document.createElement('div');
      row.className = 'bar-row';
      row.innerHTML = `<span>${cn}</span><b>0</b><div class="lg-meter"><i style="background:${col}"></i></div>`;
      this.el['brood-bars'].appendChild(row);
      this.broodRows[k] = { num: row.querySelector('b'), fill: row.querySelector('.lg-meter i') };
    }
  }

  _buildHelp() {
    this.el['help-body'].innerHTML = `
      <section><h4>这是什么</h4>
        一个按真实蜜蜂行为学建立的蜂群模拟。<b>没有中央调度</b>：每只蜜蜂只根据自己的日龄、
        体内状态和局部接触到的信息行动，你在画面里看到的分工、子圈布局、蜜粉调配、
        分蜂与交尾，全部是这些局部规则涌现出来的。</section>
      <section><h4>蜂型</h4>
        <b>蜂王</b>：腹部特别长，唯一能产受精卵的雌蜂，日产卵可达自身体重。<br>
        <b>工蜂</b>：全部是不育的雌蜂，蜂群里的一切劳作都由她们完成。<br>
        <b>雄蜂</b>：复眼巨大到在头顶相接，不采集不筑巢，唯一使命是与处女王交尾。</section>
      <section><h4>日龄多态分工</h4>
        工蜂并非终身一职，而是随日龄更替：<br>
        1–3 日 <b>清理蜂</b> → 4–12 日 <b>哺育蜂</b>（咽下腺分泌蜂王浆）→
        12–18 日 <b>造脾/内勤蜂</b>（腹部蜡腺泌蜡）→ 18–21 日 <b>守卫蜂</b> →
        21 日以后 <b>采集蜂</b>。<br>
        但这只是倾向 —— 若哺育蜂锐减，采集蜂会"返岗"哺育；若采集蜂损失惨重，
        幼蜂会提前出巢采集。</section>
      <section><h4>摇摆舞：蜜蜂的语言</h4>
        采集蜂在垂直巢脾上跳"8"字舞：<br>
        <b>方向</b> = 摇摆直线段与重力方向的夹角，等于蜜源方位角与<b>此刻太阳方位角</b>之差。
        太阳整天在移动，舞蹈角度会随之缓慢旋转。<br>
        <b>距离</b> = 摇摆段的持续时长（约 1 秒 / 1 公里）。<br>
        <b>收益</b> = 跳几个回合。越甜越近，回合越多，招募到的同伴越多。<br>
        距离很近时改跳<b>圆圈舞</b>，只说"附近有货"。<br>
        采集蜂久等不到内勤蜂接蜜，会改跳<b>振动舞</b>，呼叫更多内勤蜂上岗。</section>
      <section><h4>巢脾与巢内布局</h4>
        六角形巢房尖顶朝上、左右壁竖直，这样才承得住蜜的重量。巢内自发形成同心结构：
        <b>中央球形子圈 → 花粉环 → 外围和上方的蜜圈</b>。
        雄蜂房比工蜂房大（6.4 mm vs 5.4 mm），造在巢脾的下缘与边角。</section>
      <section><h4>恒温的超个体</h4>
        育儿区常年维持在 34–35 °C。过热时工蜂在巢门扇风、采水蒸发降温；
        过冷时抱成蜂球、震颤胸肌产热。低于 8 °C 全群结团停止劳作。</section>
      <section><h4>交尾</h4>
        处女王出房后先撕毁其他王台，6–13 日龄挑一个温暖的午后飞往
        <b>雄蜂集结区</b>（空中一个固定空域），在飞行中与十余只来自不同蜂群的雄蜂交尾。
        雄蜂交尾后生殖器断裂，随即坠地死亡。蜂王一生只婚飞这几次，
        储存的精子够用好几年。</section>
      <section><h4>分蜂</h4>
        蜂群拥挤 → 蜂王信息素传不匀 → 工蜂在脾下缘垒起王台。
        头批王台一封盖，<b>老王带着约六成工蜂飞走</b>，留下王台里的新王继承旧巢。
        这是蜂群的繁殖方式 —— 繁殖的单位是"群"，不是"只"。</section>
      <section><h4>操作</h4>
        左键拖动旋转 · 滚轮缩放 · 右键平移 · 空格暂停 · H 隐藏界面 · <b>点击任意一只蜜蜂</b>查看档案。<br>
        右上角「干预与设置」可以跳转季节、制造降雨 / 胡蜂 / 分蜂 / 失王，以及调画质。</section>
      <section><h4>化身工蜂</h4>
        WASD 飞行，鼠标转向，空格升、C 降，Shift 冲刺。靠近花朵按 <b>E</b> 落脚吸蜜，装满后跟着蜂巢标记回家，
        在起落板附近按 E 卸货，然后跳一支<b>摇摆舞</b> —— 角度越准，跟你出去的姐妹越多。
        按 <b>V</b> 切换蜜蜂视觉：红色消失，花瓣上人眼看不见的紫外「蜜导」会亮起来。</section>
      <section><h4>关于尺度</h4>
        蜂体、巢房、蜂箱之间严格按真实比例（工蜂体长 13 mm，巢房对边距 5.4 mm）。
        只有采集距离做了压缩：真实工蜂可飞 3 公里，这里压缩到几米到十几米，
        否则一个画面里根本看不到蜜蜂和花。群势按<b>核群</b>规模（数百只）模拟，
        以便每一只蜜蜂都被真正计算和渲染。</section>`;
  }

  /* ---------------- 日志 ---------------- */
  pushLog(entry) {
    const li = document.createElement('li');
    li.className = entry.cls || '';
    li.innerHTML = `<span class="t">${entry.t}</span><span>${entry.msg}</span>`;
    const list = this.el['log-list'];
    list.appendChild(li);
    while (list.children.length > 6) list.removeChild(list.firstChild);
  }

  toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(this._toast);
    this._toast = setTimeout(() => t.classList.remove('show'), 2600);
  }

  /** 纪录片旁白 */
  caption(text) {
    const el = this.el.caption; el.classList.remove('show'); clearTimeout(this._cap);
    this._cap = setTimeout(() => { el.textContent = text; el.classList.add('show'); this._cap = setTimeout(() => el.classList.remove('show'), 6800); }, 650);
  }

  /* ---------------- 主面板 ---------------- */
  update(dt, colony, env, flora) {
    this.acc += dt;
    if (this.acc < 0.22) { this.updateInspector(colony); this.updateLabels(); return; }
    this.acc = 0;

    // 时间与天气
    const s = seasonOf(env.dayOfYear);
    const badge = this.el['season-badge'];
    badge.textContent = s.cn;
    
    this.el['date-text'].textContent = `第 ${env.dayCount} 天`;
    this.el['time-text'].textContent = formatClock(env.hour / 24);
    const wName = env.rain > 0.35 ? (env.temp < 1.5 ? '雪' : '雨') : env.cloud > 0.45 ? '多云' : '晴';
    this.el['weather-text'].textContent =
      `${wName} ${env.temp.toFixed(0)}°C · ${env.canForage() ? '适宜出勤' : '停止出勤'}`;
    this.el['daylight-cursor'].style.left = `${(env.hour / 24) * 100}%`;

    // 种群
    const q = colony.countCaste(CASTE.QUEEN);
    const w = colony.countCaste(CASTE.WORKER);
    const d = colony.countCaste(CASTE.DRONE);
    this.el['mini-pop'].textContent = q + w + d; this.el['mini-honey'].textContent = fmt(colony.honey);
    this.el['pop-total'].textContent = `${q + w + d} 只`;
    this.el['pop-queen'].textContent = q;
    this.el['pop-worker'].textContent = w;
    this.el['pop-drone'].textContent = d;

    // 分工
    const counts = colony.taskCounts || {};
    const maxT = Math.max(1, ...Object.values(counts).filter(v => typeof v === 'number'));
    for (const k in this.taskRows) {
      const c = counts[k] || 0;
      this.taskRows[k].num.textContent = c;
      this.taskRows[k].fill.style.width = `${(c / maxT) * 100}%`;
      this.taskRows[k].row.style.opacity = c === 0 ? 0.35 : 1;
    }

    // 子脾
    const b = colony.broodCounts;
    const maxB = Math.max(1, b.egg, b.larva, b.capped);
    for (const k of ['egg', 'larva', 'capped']) {
      this.broodRows[k].num.textContent = b[k];
      this.broodRows[k].fill.style.width = `${(b[k] / maxB) * 100}%`;
    }

    // 贮藏
    const honeyCap = colony.comb.total * PHYSIO.honeyPerCell * 0.55;
    this.el['honey-fill'].style.width = `${clamp(colony.honey / honeyCap, 0, 1) * 100}%`;
    this.el['honey-val'].textContent = `${fmt(colony.honey, colony.honey < 100 ? 1 : 0)} g`;
    const pollenCap = colony.comb.total * PHYSIO.pollenPerCell * 0.12;
    this.el['pollen-fill'].style.width = `${clamp(colony.pollen / pollenCap, 0, 1) * 100}%`;
    this.el['pollen-val'].textContent = `${fmt(colony.pollen, 1)} g`;
    const cb = colony.combBuilt ?? 0;
    this.el['comb-fill'].style.width = `${cb * 100}%`;
    this.el['comb-val'].textContent = `${(cb * 100).toFixed(0)}%`;
    this.el['honey-flow'].textContent =
      `${(colony.yesterdayIn ?? 0).toFixed(1)} / ${(colony.yesterdayOut ?? 0).toFixed(1)} g`;
    const crowd = colony.crowding ?? 0;
    this.el['crowding-val'].textContent =
      `${(crowd * 100).toFixed(0)}%${crowd > 0.88 ? ' · 濒临分蜂' : crowd > 0.6 ? ' · 正在造脾' : ''}`;
    this.el['field-count'].textContent = `${colony.foragingNow ?? 0} 只`;

    // 巢温
    const t = clamp((colony.hiveTemp - 20) / 20, 0, 1);
    this.el['temp-needle'].style.left = `calc(${t * 100}% - 1.5px)`;
    this.el['hive-temp'].textContent = `${colony.hiveTemp.toFixed(1)} °C`;
    this.el['fanner-count'].textContent =
      `${colony.fanningNow} 只${colony.shivering > 0.05 ? ' · 震颤产热中' : ''}`;

    // 蜂王
    const qb = colony.queen;
    if (qb && qb.alive) {
      this.el['queen-state'].textContent = qb.virgin
        ? (qb.droneLayer ? '产雄性王（已失效）' : '处女王 · 待婚飞')
        : (qb.layStartAt && colony.simDays < qb.layStartAt ? '交尾归来 · 待产' : '已交尾 · 产卵中');
      this.el['queen-age'].textContent = `${qb.age.toFixed(0)} 天`;
      this.el['queen-lay'].textContent = `${(colony.layRate || 0).toFixed(1)} 粒/日`;
      this.el['queen-mates'].textContent = `${qb.matings} 只`;
    } else {
      this.el['queen-state'].textContent = '失王！';
      this.el['queen-age'].textContent = '—';
      this.el['queen-lay'].textContent = '0 粒/日';
      this.el['queen-mates'].textContent = '—';
    }
    this.el['qmp-level'].textContent = `${(colony.qmp * 100).toFixed(0)}%`;

    // 采集
    this.el['trips-today'].textContent = `${colony.stats.tripsToday} 架次`;
    this.el['visits-total'].textContent = `${fmt(colony.stats.visits)}`;
    this.el['dance-count'].textContent = `${colony.stats.dances} 次`;
    this.el['known-patches'].textContent = `${colony.knownPatches.size} / ${flora.patches.length} 处`;

    this.updatePatchList(colony, flora);
    this.updateInspector(colony);
    this.updateLabels();
  }

  updatePatchList(colony, flora) {
    const host = this.el['patch-list'];
    if (!this._patchEls || this._patchEls.length !== flora.patches.length) {
      host.innerHTML = '';
      this._patchEls = flora.patches.map(p => {
        const el = document.createElement('div');
        el.className = 'patch-item';
        el.innerHTML = `<span class="swatch" style="background:${p.color}"></span>
          <span class="pn"></span><span class="pd"></span>`;
        el.onclick = () => this.app.focusPatch(p);
        host.appendChild(el);
        return el;
      });
    }
    flora.patches.forEach((p, i) => {
      const el = this._patchEls[i];
      const bloom = p.blooming;
      el.classList.toggle('known', p.known);
      el.style.opacity = bloom < 0.05 ? 0.35 : 1;
      el.querySelector('.pn').textContent = p.cn;
      el.querySelector('.pd').textContent = bloom < 0.05
        ? '未开花'
        : `${(p.dist / 250).toFixed(0)}m · ${(flora.profitability(p) * 100).toFixed(0)}%`;
    });
  }

  select(bee) { this.selected = bee; }

  updateInspector(colony) {
    const b = this.selected;
    const card = this.el.inspector;
    if (!b || b.removed) { card.hidden = true; return; }
    card.hidden = false;
    const ci = CASTE_INFO[b.caste];
    this.el['ic-name'].textContent = `${ci.cn} #${b.id}`;
    this.el['ic-caste'].textContent = ci.sci;
    this.el['ic-pilot'].hidden = b.caste !== CASTE.WORKER || b.dead;
    this.el['ic-age'].textContent = b.dead ? '已死亡' : `${b.age.toFixed(1)} / ${b.lifespan.toFixed(0)} 天`;
    const ti = TASK_INFO[b.task];
    this.el['ic-task'].textContent = ti ? ti.cn : b.task;
    this.el['ic-task'].title = ti ? ti.desc : '';
    this.el['ic-state'].textContent = STATE_CN[b.state] || b.state;
    this.el['ic-nectar'].textContent = `${(b.nectarLoad * 1000).toFixed(1)} / ${(PHYSIO.honeyStomach * 1000).toFixed(0)} mg`;
    this.el['ic-pollen'].textContent = `${(b.pollenLoad * 1000).toFixed(1)} / ${(PHYSIO.pollenBasket * 1000).toFixed(0)} mg`;
    this.el['ic-dist'].textContent = `${(b.distance / 250).toFixed(1)} m · ${b.trips} 趟`;
  }

  /* ---------------- 场景标注 ---------------- */
  addLabel(text, pos, sub = false) {
    const el = document.createElement('div');
    el.className = 'scene-label' + (sub ? ' sub' : '');
    el.textContent = text;
    this.el.labels.appendChild(el);
    const rec = { el, pos: pos.clone(), visible: true };
    this.labels.push(rec);
    return rec;
  }

  setLabelsVisible(v) {
    this.labelsOn = v;
    for (const l of this.labels) l.el.style.display = v ? '' : 'none';
  }

  updateLabels() {
    if (!this.labelsOn) return;
    const cam = this.app.camera;
    const v = new THREE.Vector3();
    const w = window.innerWidth, h = window.innerHeight;
    for (const l of this.labels) {
      v.copy(l.pos).project(cam);
      const on = v.z < 1 && v.x > -1.15 && v.x < 1.15 && v.y > -1.15 && v.y < 1.15;
      l.el.style.display = on ? '' : 'none';
      if (!on) continue;
      l.el.style.transform = `translate(${(v.x * 0.5 + 0.5) * w}px, ${(-v.y * 0.5 + 0.5) * h}px) translate(-50%, -50%)`;
      const d = cam.position.distanceTo(l.pos);
      l.el.style.opacity = clamp(1.6 - d / 2400, 0.15, 1);
    }
  }

  hideLoader() {
    this.el.loader.classList.add('hidden');
  }
  setLoaderText(t) { this.el['loader-text'].textContent = t; }
}
