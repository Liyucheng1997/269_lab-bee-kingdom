/* ============================================================
 * 蜂箱本体：箱体、巢门、起落板、箱架、屋顶
 * 前壁默认隐藏（剖面视角），可在界面里切换显示。
 * ============================================================ */
import * as THREE from 'three';
import { HIVE } from '../core/config.js';
import { plank, mergePlanks, woodMaterial } from './wood.js';

export class HiveBody {
  constructor(scene) {
    this.scene = scene;
    const O = HIVE.origin, I = HIVE.interior, t = HIVE.wallT;
    const halfX = I.x / 2 + t / 2, halfZ = I.z / 2 + t / 2;
    this.group = new THREE.Group();
    this.group.position.set(O[0], O[1], O[2]);
    if (scene) { scene.add(this.group); this._build(I, t, halfX, halfZ); }

    // ---- 关键坐标（世界系） ----
    this.entranceZ = O[2] + halfZ + 0.6;
    this.entrancePos = new THREE.Vector3(O[0], O[1] + HIVE.entrance.h * 0.45, this.entranceZ);
    this.landingPos = new THREE.Vector3(O[0], O[1] + 0.5, this.entranceZ + HIVE.landing * 0.45);
    this.approachPos = new THREE.Vector3(O[0], O[1] + 12, this.entranceZ + 60);
    this.interiorMin = new THREE.Vector3(O[0] - I.x / 2 + 1, O[1] + 0.6, O[2] - I.z / 2 + 1);
    this.interiorMax = new THREE.Vector3(O[0] + I.x / 2 - 1, O[1] + I.y - 1, O[2] + I.z / 2 - 1);

    // 舞蹈区（"舞池"）：紧邻巢门的那张脾、子圈下缘的一片空脾，
    // 采集蜂一进巢就在这里跳给等着出勤的同伴看
    this.danceFloor = new THREE.Vector3(
      O[0], O[1] + HIVE.combTop - HIVE.combH * 0.44,
      O[2] + (HIVE.combCount - 1) / 2 * HIVE.combSpacing + HIVE.midribT / 2 + HIVE.cellDepth + 0.62);
    this.danceFloorNormal = 1;

    this.combZ = [];
    for (let c = 0; c < HIVE.combCount; c++) {
      this.combZ.push(O[2] + (c - (HIVE.combCount - 1) / 2) * HIVE.combSpacing);
    }
    // 蜜蜂六足抓在房口边缘上，体轴中心离房口约 0.6 个单位
    this.faceOffset = HIVE.midribT / 2 + HIVE.cellDepth + 0.62;

  }

  _build(I, t, halfX, halfZ) {
    const add = (list, mat, parent = this.group) => { const m = new THREE.Mesh(mergePlanks(list), mat); m.castShadow = m.receiveShadow = true; m.customDepthMaterial = mat.userData.depth; parent.add(m); return m; };
    const wall = woodMaterial({ a: 0x6e4420, b: 0xc28d50, age: .45 }), inner = woodMaterial({ a: 0x4a2c14, b: 0x8f6436, age: .1, wax: 1 }), dark = woodMaterial({ a: 0x3c2817, b: 0x84603a, age: .85, moss: 1 }), roof = woodMaterial({ a: 0x3a2a1c, b: 0x7b5c3e, age: 1, moss: 1 });
    const W = [], N = [], D = [], n = 4, ph = (I.y + t) / n;
    for (let i = 0; i < n; i++) {
      const y = ph * (i + .5), g = .22;
      for (const s of [-1, 1]) W.push(plank(t, ph - g, I.z + t * 2 + (i % 2) * .5, [s * halfX, y, 0], i * 3 + s));
      N.push(plank(I.x + t * 2, ph - g, t, [0, y, -halfZ], i * 5));
    }
    // 四角立柱、箱口镶边
    for (const sx of [-1, 1]) { for (const sz of [-1, 1]) W.push(plank(2.0, I.y + t + .4, 2.0, [sx * (halfX + 1.3), (I.y + t) / 2, sz * (halfZ - .1)], sx * 7 + sz * 3)); }
    W.push(plank(I.x + t * 2 + 4.4, 3.0, 2.4, [0, I.y + t - 1.1, halfZ + .5], 41));
    add(W, wall); add(N, inner);
    // 箱底
    for (let i = 0; i < 4; i++) D.push(plank(I.x + t * 2, t, (I.z + t * 2) / 4 - .15, [0, -t / 2, (i - 1.5) * (I.z + t * 2) / 4], i + 60));
    // 起落板：被千万只脚磨得发亮
    for (let i = 0; i < 6; i++) D.push(plank((I.x + t * 2) / 6 - .22, 1.15, HIVE.landing + (i * 7 % 3) * .5, [(i - 2.5) * (I.x + t * 2) / 6, -t / 2 + .32, halfZ + HIVE.landing / 2 + .3], i + 80));
    for (const x of [-22, 22]) D.push(plank(2.6, 1.6, HIVE.landing, [x, -t / 2 - 1.0, halfZ + HIVE.landing / 2], x + 90), plank(1.6, 1.6, 30, [x, -t - 11.5, halfZ + 10.5], x + 92, [-.78, 0, 0]));
    // 巢门门挡
    for (const s of [-1, 1]) { const w = (I.x - HIVE.entrance.w) / 2 + t; D.push(plank(w, HIVE.entrance.h, t, [s * (I.x / 2 + t - w / 2), HIVE.entrance.h / 2, halfZ], s + 100)); }
    // 箱架
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) D.push(plank(4.2, HIVE.standH + 6, 4.2, [sx * (I.x / 2 + 1), -t - HIVE.standH / 2 - 1, sz * (I.z / 2 + .5)], sx + sz * 2 + 120, [sz * -.055, 0, sx * .055], .5));
    for (const z of [-1, 1]) D.push(plank(I.x + 9, 3.2, 2.4, [0, -t - 4.2, z * (halfZ - .2)], z + 130), plank(I.x + 7, 2.4, 2.0, [0, -t - 38, z * (halfZ + 1.4)], z + 134));
    for (const x of [-1, 1]) D.push(plank(2.4, 3.0, I.z + 6, [x * (halfX - 1), -t - 4.6, 0], x + 140), plank(2.0, 2.4, I.z + 8, [x * (halfX + 1.6), -t - 40, 0], x + 143));
    add(D, dark);

    // 前壁（默认打开成剖面）
    this.frontWall = new THREE.Group(); const F = [], fy = HIVE.entrance.h, fh = (I.y + t - fy) / 4;
    for (let i = 0; i < 4; i++) F.push(plank(I.x + t * 2, fh - .22, t, [0, fy + fh * (i + .5), halfZ], i + 150));
    add(F, wall, this.frontWall); this.frontWall.visible = false; this.group.add(this.frontWall);

    /* 双坡屋顶：一片片手劈木瓦 */
    this.lid = new THREE.Group(); const S = [], pitch = .50, rows = 7, cols = 13, len = (I.z / 2 + 10) / Math.cos(pitch), ridge = I.y + t + 13.5; let r = 12345; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
    for (const s of [-1, 1]) for (let j = 0; j < rows; j++) {
      const d = (j + .5) / rows * len; let x = -(I.x / 2 + 9);
      while (x < I.x / 2 + 9) { const w = 4.2 + rnd() * 3.4, lift = (rnd() - .5) * .5; S.push(plank(Math.min(w, I.x / 2 + 9.6 - x) - .2, .75, len / rows * 1.62, [x + w / 2, ridge - Math.sin(pitch) * d + .55 + lift * .3, s * Math.cos(pitch) * d], rnd() * 90, [s * (pitch - .075 + lift * .04), lift * .06, 0], .22)); x += w; }
    }
    S.push(plank(I.x + 20, 2.0, 3.4, [0, ridge + 1.25, .9], 5, [.42, 0, 0]), plank(I.x + 20, 2.0, 3.4, [0, ridge + 1.25, -.9], 6, [-.42, 0, 0]));
    add(S, roof, this.lid);
    // 山墙与檐板
    const G = [], sh = ridge - (I.y + t);
    for (const x of [-1, 1]) for (let i = 0; i < 5; i++) { const y = sh * (i + .5) / 5.4, w = (I.z + t * 2 + 8) * (1 - (i + .3) / 5.6); G.push(plank(1.8, sh / 5.4 - .15, w, [x * (halfX + .4), I.y + t + y, 0], i + x * 9 + 170)); }
    G.push(plank(I.x + t * 4, 1.6, I.z + t * 4, [0, I.y + t + .4, 0], 180), plank(I.x + t * 2 + 6, 4.4, 1.6, [0, I.y + t + 2.4, halfZ + 1.6], 183));
    add(G, wall, this.lid); this.group.add(this.lid);

    /* 匾额 */
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 256; const c = cv.getContext('2d'); c.clearRect(0, 0, 1024, 256);
    c.font = '700 150px "STKaiti","KaiTi","Noto Serif SC",serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.letterSpacing = '46px'; c.fillText('蜜蜂王国', 535, 134);
    const tx = new THREE.CanvasTexture(cv); tx.anisotropy = 8; const pl = woodMaterial({ a: 0x2a170b, b: 0x5c3517, age: .1, wax: 1 }); const sy = -t / 2 - 6.4, sz = halfZ + HIVE.landing + .9; add([plank(33, 8.6, 1.4, [0, sy, sz], 190, [0, 0, 0], .5), plank(.35, 3.2, .35, [-13, sy + 5.4, sz], 191, [0, 0, 0], .1), plank(.35, 3.2, .35, [13, sy + 5.4, sz], 192, [0, 0, 0], .1)], pl);
    const gold = new THREE.Mesh(new THREE.PlaneGeometry(29, 7.25), new THREE.MeshStandardMaterial({ color: 0xe8b04a, metalness: .85, roughness: .34, alphaMap: tx, transparent: true, alphaTest: .4, envMapIntensity: 1.6 })); gold.position.set(0, sy, sz + .74); this.group.add(gold);

    /* 提灯：夜里照亮起落板 */
    const L = this.lantern = new THREE.Group(), iron = new THREE.MeshStandardMaterial({ color: 0x2b2724, metalness: .85, roughness: .48 });
    const put = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; L.add(o); return o; };
    put(new THREE.CylinderGeometry(1.9, 2.5, .8, 24), iron, 0, -3.4); put(new THREE.CylinderGeometry(.4, 2.6, 1.8, 24), iron, 0, 3.6); put(new THREE.TorusGeometry(1.0, .14, 8, 24), iron, 0, 5.1);
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .78; put(new THREE.CylinderGeometry(.13, .13, 6.4, 6), iron, Math.cos(a) * 2.05, 0, Math.sin(a) * 2.05); }
    this.lampGlass = new THREE.MeshStandardMaterial({ color: 0xffd9a0, transparent: true, opacity: .22, roughness: .08, side: THREE.DoubleSide, depthWrite: false }); put(new THREE.CylinderGeometry(1.75, 1.95, 6.2, 24, 1, true), this.lampGlass).castShadow = false;
    this.flame = new THREE.MeshBasicMaterial({ color: 0xffa040 }); put(new THREE.SphereGeometry(.62, 16, 12).scale(1, 1.9, 1), this.flame, 0, -.9).castShadow = false;
    const hook = put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-7.5, 5.2, -4), new THREE.Vector3(-3.5, 8.2, -2), new THREE.Vector3(-.4, 8.0, 0), new THREE.Vector3(0, 5.6, 0)]), 20, .26, 8), iron); hook.castShadow = true;
    L.position.set(halfX + 9, 30, halfZ + 2); this.group.add(L);
    this.lampPos = new THREE.Vector3(HIVE.origin[0] + halfX + 9, HIVE.origin[1] + 29, HIVE.origin[2] + halfZ + 2);
  }

  setFrontWall(v) { this.frontWall.visible = v; }
  setLid(v) { this.lid.visible = v; }

  /** 距某点最近的巢脾面（返回该面的 z 与朝向） */
  nearestFace(pos) {
    let best = 0, bd = Infinity, dir = 1;
    for (let c = 0; c < this.combZ.length; c++) {
      for (const d of [1, -1]) {
        const z = this.combZ[c] + d * this.faceOffset;
        const dd = Math.abs(pos.z - z);
        if (dd < bd) { bd = dd; best = c; dir = d; }
      }
    }
    return { comb: best, dir, z: this.combZ[best] + dir * this.faceOffset };
  }

  inside(pos) {
    return pos.x > this.interiorMin.x - 2 && pos.x < this.interiorMax.x + 2 &&
           pos.y > this.interiorMin.y - 2 && pos.y < this.interiorMax.y + 2 &&
           pos.z > this.interiorMin.z - 2 && pos.z < this.interiorMax.z + 2;
  }
}
