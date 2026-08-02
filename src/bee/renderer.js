/* ============================================================
 * 蜂群渲染器
 * 每一只蜜蜂都是独立个体，但用 InstancedMesh 按「蜂型 × 姿态」分池渲染，
 * 使上千只蜜蜂只占十几个 draw call。
 * ============================================================ */
import * as THREE from 'three';
import {
  buildBeeGeometry, buildWingBlurGeometry, buildPollenLoadGeometry,
  makeBeeMaterials, makeWingBlurMaterial, POLLEN_SLOTS
} from './geometry.js';
import { makeWingTextures, makeFuzzTexture } from '../core/textures.js';
import { LIMITS } from '../core/config.js';

const _m = new THREE.Matrix4();
const _m2 = new THREE.Matrix4();
const _s = new THREE.Vector3();
const _p = new THREE.Vector3();
const _c = new THREE.Color();

const POOL_CAP = {
  worker_fly: 520, worker_walk: 520,
  drone_fly: 90, drone_walk: 90,
  queen_fly: 6, queen_walk: 6
};

export class BeeRenderer {
  constructor(scene) {
    this.scene = scene;
    this.wingTex = makeWingTextures();
    this.fuzzTex = makeFuzzTexture(256, 1.1);
    const [bodyMat, wingMat] = makeBeeMaterials(this.wingTex, this.fuzzTex);
    this.bodyMat = bodyMat;
    this.wingMat = wingMat;
    this.blurMat = makeWingBlurMaterial(this.wingTex);

    this.pools = {};
    for (const caste of ['worker', 'drone', 'queen']) {
      for (const pose of ['fly', 'walk']) {
        const key = `${caste}_${pose}`;
        const cap = POOL_CAP[key];
        const parts = buildBeeGeometry(caste, pose);
        const body = new THREE.InstancedMesh(parts.body, bodyMat, cap);
        const wings = new THREE.InstancedMesh(parts.wings, wingMat, cap);
        body.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        wings.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        body.castShadow = true;
        body.frustumCulled = false;
        wings.frustumCulled = false;
        wings.renderOrder = 3;
        body.userData.pool = key;
        // 实例色：用于表现日龄（老蜂绒毛磨损、体色变深发亮）
        body.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3).fill(1), 3);
        body.instanceColor.setUsage(THREE.DynamicDrawUsage);
        scene.add(body, wings);
        this.pools[key] = { body, wings, count: 0, cap, bees: new Array(cap) };
      }
    }

    // 振翅残影（只有飞行中的蜜蜂才有）
    const blurGeo = buildWingBlurGeometry('worker');
    this.blur = new THREE.InstancedMesh(blurGeo, this.blurMat, 620);
    this.blur.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.blur.frustumCulled = false;
    this.blur.renderOrder = 4;
    scene.add(this.blur);
    this.blurCount = 0;
    this.blurCap = 620;

    // 花粉团
    const pgeo = buildPollenLoadGeometry();
    this.pollen = new THREE.InstancedMesh(
      pgeo,
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }),
      420
    );
    this.pollen.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(420 * 3).fill(1), 3);
    this.pollen.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.pollen.frustumCulled = false;
    scene.add(this.pollen);
    this.pollenCount = 0;
    this.pollenCap = 420;

    this.pickTargets = Object.values(this.pools).map(p => p.body);
  }

  begin() {
    for (const k in this.pools) this.pools[k].count = 0;
    this.blurCount = 0;
    this.pollenCount = 0;
  }

  /** 提交一只蜜蜂到渲染队列 */
  push(bee, t) {
    const pose = bee.flying ? 'fly' : 'walk';
    const key = `${bee.caste}_${pose}`;
    const pool = this.pools[key];
    if (!pool || pool.count >= pool.cap) return;
    const i = pool.count++;
    pool.bees[i] = bee;

    const sc = bee.renderScale;
    _s.set(sc, sc, sc);
    _m.compose(bee.pos, bee.quat, _s);
    pool.body.setMatrixAt(i, _m);
    pool.wings.setMatrixAt(i, _m);

    // 日龄着色：新出房的蜜蜂绒毛浅而密，老蜂磨秃、体色变深
    const wear = bee.wear;
    _c.setRGB(1 - wear * 0.34, 1 - wear * 0.38, 1 - wear * 0.44);
    if (bee.dead) _c.multiplyScalar(0.55);
    pool.body.setColorAt(i, _c);

    // 振翅残影
    if (bee.flying && bee.caste !== 'queen' && this.blurCount < this.blurCap) {
      const b = this.blurCount++;
      const flick = 1 + Math.sin(t * 41 + bee.phase * 7) * 0.06;
      _s.set(sc * flick, sc * (2 - flick), sc);
      _m2.compose(bee.pos, bee.quat, _s);
      this.blur.setMatrixAt(b, _m2);
    }

    // 花粉团
    if (bee.pollenLoad > 0.0008 && this.pollenCount < this.pollenCap - 1) {
      const scale = sc * (0.35 + 0.85 * Math.min(1, bee.pollenLoad / 0.018));
      _c.set(bee.pollenColor || 0xe8b83a);
      for (const slot of POLLEN_SLOTS) {
        const j = this.pollenCount++;
        _p.set(slot.x * sc, slot.y * sc, slot.z * sc).applyQuaternion(bee.quat).add(bee.pos);
        _s.set(scale * 0.34, scale * 0.34, scale * 0.34);
        _m2.compose(_p, bee.quat, _s);
        this.pollen.setMatrixAt(j, _m2);
        this.pollen.setColorAt(j, _c);
      }
    }
  }

  end() {
    for (const k in this.pools) {
      const p = this.pools[k];
      p.body.count = p.count;
      p.wings.count = p.count;
      p.body.instanceMatrix.needsUpdate = true;
      p.wings.instanceMatrix.needsUpdate = true;
      if (p.body.instanceColor) p.body.instanceColor.needsUpdate = true;
    }
    this.blur.count = this.blurCount;
    this.blur.instanceMatrix.needsUpdate = true;
    this.pollen.count = this.pollenCount;
    this.pollen.instanceMatrix.needsUpdate = true;
    if (this.pollen.instanceColor) this.pollen.instanceColor.needsUpdate = true;
  }

  setWingOpacity(v) { this.wingMat.opacity = v; }

  /** 射线拾取 → 返回被点中的蜜蜂 */
  pick(raycaster) {
    let best = null, bestDist = Infinity;
    for (const mesh of this.pickTargets) {
      if (mesh.count === 0) continue;
      const hits = raycaster.intersectObject(mesh, false);
      for (const h of hits) {
        if (h.distance < bestDist && h.instanceId != null) {
          const pool = this.pools[mesh.userData.pool];
          const bee = pool.bees[h.instanceId];
          if (bee) { best = bee; bestDist = h.distance; }
        }
      }
    }
    return best;
  }
}
