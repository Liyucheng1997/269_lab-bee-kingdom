/* ============================================================
 * 蜜蜂的舞蹈语言（von Frisch 1946）
 *
 * 摇摆舞在垂直的巢脾上进行，是一套坐标变换：
 *   方向 —— 摇摆直线段与重力方向（正上方）的夹角，
 *            等于「蜜源方位角 − 此刻太阳方位角」。
 *            太阳一直在动，舞蹈的角度也随之缓慢旋转，
 *            蜜蜂靠体内的时间感做补偿。
 *   距离 —— 摇摆直线段的持续时长，约 1 秒 / 1 公里。
 *   收益 —— 决定跳几个"8"字回合：越甜越近，回合越多，招募的同伴越多。
 * 距离很近（<50–100 m）时改跳圆圈舞，只说"附近有货"，不给方向。
 * ============================================================ */
import * as THREE from 'three';
import { DANCE } from '../core/config.js';
import { rng, clamp, TAU, wrapAngle } from '../core/util.js';

export class DanceInfo {
  constructor(patch, env, quality) {
    this.patch = patch;
    this.distance = patch.dist;
    this.round = this.distance < DANCE.roundMax;
    // 蜜源的绝对方位角（自正北顺时针）
    this.azimuth = env.azimuthOf(patch.center.x, patch.center.z);
    this.quality = quality;
    this.sunAzAtEncode = env.sunAzimuth;
    this.runTime = DANCE.waggleBase + this.distance * DANCE.wagglePerUnit;
    this.circuits = Math.max(1, Math.round(clamp(quality, 0, 1) * DANCE.circuitsMax * (this.round ? 0.6 : 1)));
    this.pollenCarrier = false;
  }

  /** 此刻应当采用的舞蹈角度（相对重力方向，顺时针为正） */
  combAngle(env) {
    return wrapAngle(this.azimuth - env.sunAzimuth);
  }
}

/** 跟随者解读舞蹈：方向与距离都带有误差，这正是蜂群"分散下注"的来源 */
export function decodeDance(info, env) {
  const angle = info.combAngle(env) + rng.gauss(0, DANCE.angleNoise);
  const az = (info.sunAzAtEncode * 0 + env.sunAzimuth + angle + TAU) % TAU;
  const dist = info.distance * (1 + rng.gauss(0, DANCE.distNoise));
  return {
    patch: info.patch,
    x: Math.sin(az) * dist,
    z: -Math.cos(az) * dist,
    dist, azimuth: az
  };
}

/* ---------------- 舞蹈轨迹可视化 ---------------- */
export class DanceViz {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    scene?.add(this.group);
    this.items = [];
    this.enabled = true;
    this.mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(5.2, 1.9, 0.25), transparent: true, opacity: 0.92, depthWrite: false
    });
    this.matRound = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0.5, 2.6, 3.4), transparent: true, opacity: 0.85, depthWrite: false
    });
  }

  /** 生成一次舞蹈的"8"字轨迹 */
  show(bee, info, env) {
    if (!this.enabled || !this.scene) return null;
    const pts = [];
    const angle = info.combAngle(env);
    const dir = bee.faceDir;                 // 所在脾面（+1 / −1）
    const runLen = info.round ? 0 : clamp(2.0 + info.distance * 0.0022, 2.2, 7.5);
    const ux = Math.sin(angle) * (dir > 0 ? 1 : -1), uy = Math.cos(angle);
    const px = -uy * (dir > 0 ? 1 : -1), py = ux * (dir > 0 ? 1 : -1);

    if (info.round) {
      // 圆圈舞：来回绕小圈，不含方向信息
      for (let i = 0; i <= 60; i++) {
        const t = i / 60 * TAU * 1.5;
        const r = 1.6 + Math.sin(t * 3) * 0.22;
        pts.push(new THREE.Vector3(Math.cos(t) * r, Math.sin(t) * r, 0));
      }
    } else {
      // "8"字：摇摆直线段 → 向一侧绕回起点 → 再走一次直线段 → 向另一侧绕回
      const R = runLen * 0.5;
      for (let s = 0; s < 2; s++) {
        const side = s === 0 ? 1 : -1;
        // 摇摆段：一边直行一边高频左右摆动腹部
        for (let i = 0; i <= 24; i++) {
          const t = i / 24;
          const w = Math.sin(t * Math.PI * 6.5) * 0.5;
          pts.push(new THREE.Vector3(
            ux * runLen * t + px * w, uy * runLen * t + py * w, 0));
        }
        // 折返：从直线段末端画半圆回到起点
        for (let i = 1; i < 22; i++) {
          const t = i / 22;
          const ang = Math.PI * t;
          const c = Math.cos(ang), sn = Math.sin(ang);
          pts.push(new THREE.Vector3(
            ux * R + (ux * R) * c + px * side * R * sn,
            uy * R + (uy * R) * c + py * side * R * sn, 0));
        }
      }
      pts.push(new THREE.Vector3(0, 0, 0));
    }
    // 用有实体粗细的管来画轨迹：WebGL 的线宽恒为 1 像素，太细看不清
    const curve = new THREE.CatmullRomCurve3(pts);
    const geo = new THREE.TubeGeometry(curve, Math.min(260, pts.length * 3), 0.055, 6, false);
    const line = new THREE.Mesh(geo, info.round ? this.matRound.clone() : this.mat.clone());
    line.position.copy(bee.danceOrigin || bee.pos);
    line.position.z -= dir * 0.50;      // 紧贴房口，蜜蜂走在光迹之上
    this.group.add(line);
    const item = { line, life: 0, max: 4.2, bee };
    this.items.push(item);
    return item;
  }

  update(dt) {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i];
      it.life += dt;
      const t = it.life / it.max;
      it.line.material.opacity = (1 - t) * 0.85;
      if (t >= 1) {
        this.group.remove(it.line);
        it.line.geometry.dispose();
        it.line.material.dispose();
        this.items.splice(i, 1);
      }
    }
  }

  setEnabled(v) {
    this.enabled = v;
    if (!v) {
      for (const it of this.items) {
        this.group.remove(it.line);
        it.line.geometry.dispose();
        it.line.material.dispose();
      }
      this.items.length = 0;
    }
  }
}
