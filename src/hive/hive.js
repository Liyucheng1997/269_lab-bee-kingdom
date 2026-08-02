/* ============================================================
 * 蜂箱本体：箱体、巢门、起落板、箱架、屋顶
 * 前壁默认隐藏（剖面视角），可在界面里切换显示。
 * ============================================================ */
import * as THREE from 'three';
import { HIVE } from '../core/config.js';
import { rng } from '../core/util.js';

function woodMat(color, rough = 0.92) {
  return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0 });
}

export class HiveBody {
  constructor(scene) {
    this.scene = scene;
    const O = HIVE.origin;
    const I = HIVE.interior;
    const t = HIVE.wallT;

    this.group = new THREE.Group();
    this.group.position.set(O[0], O[1], O[2]);
    scene.add(this.group);

    const wood = woodMat(0xb99a6b);
    const woodDark = woodMat(0x8f7147);
    const woodIn = woodMat(0x6f5636, 0.96);

    const halfX = I.x / 2 + t / 2;
    const halfZ = I.z / 2 + t / 2;

    // 侧壁 / 后壁
    const mk = (w, h, d, x, y, z, m, shadow = true) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
      mesh.position.set(x, y, z);
      mesh.castShadow = shadow; mesh.receiveShadow = true;
      this.group.add(mesh);
      return mesh;
    };

    mk(t, I.y + t, I.z + t * 2, -halfX, I.y / 2, 0, wood);
    mk(t, I.y + t, I.z + t * 2, halfX, I.y / 2, 0, wood);
    mk(I.x + t * 2, I.y + t, t, 0, I.y / 2, -halfZ, woodIn);
    // 箱底（前缘留出巢门缝）
    mk(I.x + t * 2, t, I.z + t * 2, 0, -t / 2, 0, woodDark);

    // 前壁：分成巢门上方一大块（默认隐藏）
    this.frontWall = new THREE.Group();
    const fw = new THREE.Mesh(
      new THREE.BoxGeometry(I.x + t * 2, I.y + t - HIVE.entrance.h, t),
      wood);
    fw.position.set(0, HIVE.entrance.h + (I.y + t - HIVE.entrance.h) / 2, halfZ);
    fw.castShadow = true;
    this.frontWall.add(fw);
    // 巢门两侧的门挡
    for (const s of [-1, 1]) {
      const w = (I.x - HIVE.entrance.w) / 2 + t;
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, HIVE.entrance.h, t), wood);
      b.position.set(s * (I.x / 2 + t - w / 2), HIVE.entrance.h / 2, halfZ);
      b.castShadow = true;
      this.group.add(b);
    }
    this.group.add(this.frontWall);
    this.frontWall.visible = false;

    // 起落板：蜜蜂降落、守卫蜂列队、扇风蜂扇风的地方
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(I.x + t * 2, 1.0, HIVE.landing),
      woodDark);
    board.position.set(0, -t / 2 + 0.4, halfZ + HIVE.landing / 2);
    board.castShadow = true; board.receiveShadow = true;
    this.group.add(board);
    // 起落板前缘的斜坡
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(I.x + t * 2, 0.9, 6), woodDark);
    ramp.position.set(0, -t / 2 - 0.4, halfZ + HIVE.landing + 2.4);
    ramp.rotation.x = 0.22;
    this.group.add(ramp);

    // 箱盖（大盖 + 覆布）
    const lid = new THREE.Mesh(new THREE.BoxGeometry(I.x + t * 4, 2.2, I.z + t * 4), woodDark);
    lid.position.set(0, I.y + t + 1.1, 0);
    lid.castShadow = true;
    this.group.add(lid);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(I.x + t * 5, 1.2, I.z + t * 5), woodMat(0x5f6a5a));
    roof.position.set(0, I.y + t + 2.8, 0);
    roof.castShadow = true;
    this.group.add(roof);
    this.lid = new THREE.Group();
    this.lid.add(lid, roof);
    this.group.add(this.lid);

    // 箱架（两条木腿）
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const leg = new THREE.Mesh(
          new THREE.BoxGeometry(3.2, HIVE.standH, 3.2), woodMat(0x7a6244));
        leg.position.set(sx * (I.x / 2 - 2), -t - HIVE.standH / 2, sz * (I.z / 2 - 2));
        leg.castShadow = true;
        this.group.add(leg);
      }
    }
    const rail = new THREE.Mesh(new THREE.BoxGeometry(I.x + 6, 2.0, 3), woodMat(0x7a6244));
    rail.position.set(0, -t - 8, halfZ - 2);
    this.group.add(rail);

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

    this._makeEntranceMarker();
  }

  _makeEntranceMarker() {
    // 巢门口一圈磨得发亮的蜂胶痕迹
    const g = new THREE.PlaneGeometry(HIVE.entrance.w + 6, 8);
    const m = new THREE.MeshStandardMaterial({
      color: 0x4a3418, roughness: 0.6, transparent: true, opacity: 0.55
    });
    const mesh = new THREE.Mesh(g, m);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(0, -HIVE.wallT / 2 + 0.92, HIVE.interior.z / 2 + HIVE.wallT / 2 + 4);
    this.group.add(mesh);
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
