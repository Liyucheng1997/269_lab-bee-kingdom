/* ============================================================
 * 环境：时间、太阳、天气、气温、地面与植被
 *
 * 太阳位置用真实的天文公式计算（赤纬 + 时角 → 高度角/方位角）。
 * 这不是为了好看：蜜蜂的摇摆舞是以太阳方位角为基准编码方向的，
 * 太阳一动，巢内舞蹈的角度就得跟着转 —— 必须算准。
 * ============================================================ */
import * as THREE from 'three';
import { WORLD, TIME, seasonOf } from '../core/config.js';
import { rng, clamp, lerp, TAU, DEG, smoothstep, fbm2D } from '../core/util.js';
import { makeGroundTexture, makeGlowTexture } from '../core/textures.js';

const LAT = 39.9 * DEG;   // 观察地纬度（北纬 40°，温带蜂场）

const SKY_VERT = /* glsl */`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
  }`;

const SKY_FRAG = /* glsl */`
  varying vec3 vDir;
  uniform vec3 uZenith, uHorizon, uGround, uSunColor, uSunDir;
  uniform float uSunI, uHaze;
  void main() {
    vec3 d = normalize(vDir);
    float h = clamp(d.y, -1.0, 1.0);
    float t = pow(clamp(h, 0.0, 1.0), 0.55);
    vec3 col = mix(uHorizon, uZenith, t);
    col = mix(uGround, col, smoothstep(-0.06, 0.02, h));
    // 日轮与日晕
    float cosA = dot(d, normalize(uSunDir));
    float disc = smoothstep(0.99965, 0.99992, cosA);
    float glow = pow(max(cosA, 0.0), 220.0) * 0.55 + pow(max(cosA, 0.0), 12.0) * 0.16;
    col += uSunColor * (disc * 12.0 + glow) * uSunI;
    // 地平线附近的大气霾
    col = mix(col, uHorizon * 1.06, uHaze * (1.0 - smoothstep(0.0, 0.35, h)) * 0.8);
    gl_FragColor = vec4(col, 1.0);
  }`;

export class Environment {
  constructor(scene, renderer) {
    this.scene = scene;
    this.renderer = renderer;

    // ---- 时间 ----
    this.dayOfYear = TIME.startDay;
    this.hour = TIME.startHour;
    this.dayCount = 1;
    this.totalDays = 0;

    // ---- 天气 ----
    this.weather = 'clear';     // clear | cloud | rain
    this.rain = 0;
    this.cloud = 0.15;
    this.wind = 0.45;
    this.windPhase = 0;
    this.weatherTimer = rng.range(4, 10);

    this.temp = 18;
    this.sunAltitude = 0;
    this.sunAzimuth = 0;
    this.sunDir = new THREE.Vector3(0, 1, 0);
    this.daylight = 0;

    this._buildSky();
    this._buildLights();
    this._buildGround();
    this._buildScenery();
    this._buildRain();
    this.update(0);
  }

  /* ---------------- 天空 ---------------- */
  _buildSky() {
    const geo = new THREE.SphereGeometry(WORLD.groundR * 2.2, 32, 20);
    this.skyMat = new THREE.ShaderMaterial({
      vertexShader: SKY_VERT, fragmentShader: SKY_FRAG,
      uniforms: {
        uZenith: { value: new THREE.Color(0x2f6fc4) },
        uHorizon: { value: new THREE.Color(0xbcd8f0) },
        uGround: { value: new THREE.Color(0x5d6a52) },
        uSunColor: { value: new THREE.Color(1, 0.92, 0.76) },
        uSunDir: { value: new THREE.Vector3(0, 1, 0) },
        uSunI: { value: 1 },
        uHaze: { value: 0.35 }
      },
      side: THREE.BackSide, depthWrite: false, fog: false
    });
    this.sky = new THREE.Mesh(geo, this.skyMat);
    this.sky.frustumCulled = false;
    this.scene.add(this.sky);

    // 星空
    const N = 900;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const u = rng.range(-1, 1), a = rng.next() * TAU;
      const r = Math.sqrt(1 - u * u);
      const R = WORLD.groundR * 1.9;
      pos[i * 3] = Math.cos(a) * r * R;
      pos[i * 3 + 1] = Math.abs(u) * R;
      pos[i * 3 + 2] = Math.sin(a) * r * R;
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.starMat = new THREE.PointsMaterial({
      size: 9, color: 0xffffff, transparent: true, opacity: 0, sizeAttenuation: true, fog: false
    });
    this.stars = new THREE.Points(sg, this.starMat);
    this.stars.frustumCulled = false;
    this.scene.add(this.stars);

    // 云
    this.clouds = new THREE.Group();
    const cloudTex = makeGlowTexture(128, 'rgba(255,255,255,1)', 'rgba(255,255,255,0)');
    this.cloudMat = new THREE.SpriteMaterial({
      map: cloudTex, transparent: true, opacity: 0.0, depthWrite: false, fog: false, color: 0xffffff
    });
    for (let i = 0; i < 26; i++) {
      const s = new THREE.Sprite(this.cloudMat.clone());
      const a = rng.next() * TAU, r = rng.range(600, WORLD.groundR * 1.3);
      s.position.set(Math.cos(a) * r, rng.range(1400, 2600), Math.sin(a) * r);
      const w = rng.range(700, 1800);
      s.scale.set(w, w * rng.range(0.32, 0.5), 1);
      s.userData.drift = rng.range(3, 9);
      this.clouds.add(s);
    }
    this.scene.add(this.clouds);
  }

  /* ---------------- 光照 ---------------- */
  _buildLights() {
    this.sun = new THREE.DirectionalLight(0xfff2dc, 3.0);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    const d = 190;
    const c = this.sun.shadow.camera;
    c.left = -d; c.right = d; c.top = d; c.bottom = -d;
    c.near = 10; c.far = 1400;
    this.sun.shadow.bias = -0.0009;
    this.sun.shadow.normalBias = 0.35;
    this.sun.target.position.set(0, 60, 0);
    this.scene.add(this.sun, this.sun.target);

    this.hemi = new THREE.HemisphereLight(0xbfd8f5, 0x4a5a34, 1.1);
    this.scene.add(this.hemi);

    // 巢内补光：蜂箱本是全黑的，这里相当于剖面观察窗透进来的光，
    // 否则巢脾上发生的一切都看不见。
    // 作用范围刻意收得很小，免得这盏"观察灯"漏到草地上照出一片光斑
    this.hiveLight = new THREE.PointLight(0xffdcae, 9000, 130, 2);
    this.hiveLight.position.set(0, 84, 44);
    this.scene.add(this.hiveLight);
    this.hiveFill = new THREE.PointLight(0xffe8c8, 3600, 110, 2);
    this.hiveFill.position.set(0, 76, -22);
    this.scene.add(this.hiveFill);

    this.scene.fog = new THREE.Fog(0xbcd8f0, WORLD.fogNear, WORLD.fogFar);
  }

  /* ---------------- 地面与植被 ---------------- */
  /**
   * 一簇草：几片向外弯垂、由根部深绿渐变到叶尖黄绿的草叶。
   * 法线一律朝上，并把每个面片按正反两种绕序各画一次 ——
   * 这样从任何角度看都是"正面"，不会被背面法线翻转成一片死黑。
   */
  _bladeTuft() {
    const pos = [], nrm = [], col = [], uv = [], idx = [];
    const BLADES = 4, SEGS = 3;
    const root = new THREE.Color(0x3d5a20), tip = new THREE.Color(0x93bb58);
    const c = new THREE.Color();
    let base = 0;
    for (let b = 0; b < BLADES; b++) {
      const yaw = (b / BLADES) * TAU + rng.range(-0.35, 0.35);
      const H = rng.range(7, 14);
      const W = rng.range(0.55, 0.95);
      const bend = rng.range(0.35, 1.1);
      const dx = Math.cos(yaw), dz = Math.sin(yaw);
      for (let i = 0; i <= SEGS; i++) {
        const t = i / SEGS;
        const w = W * Math.pow(1 - t, 0.75);
        const y = H * Math.sin(t * 1.32) / Math.sin(1.32);
        const out = bend * H * 0.26 * t * t;
        const px = dx * out, pz = dz * out;
        // 叶片宽度方向垂直于叶片朝向
        const sx = -dz * w, sz = dx * w;
        pos.push(px - sx, y, pz - sz, px + sx, y, pz + sz);
        nrm.push(0, 1, 0, 0, 1, 0);
        uv.push(0, t, 1, t);
        c.copy(root).lerp(tip, t * 0.85 + rng.range(-0.08, 0.08));
        col.push(c.r, c.g, c.b, c.r, c.g, c.b);
      }
      for (let i = 0; i < SEGS; i++) {
        const o = base + i * 2;
        idx.push(o, o + 1, o + 2, o + 2, o + 1, o + 3);
        idx.push(o + 2, o + 1, o, o + 3, o + 1, o + 2);   // 反面
      }
      base += (SEGS + 1) * 2;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    return g;
  }

  _buildGround() {
    const tex = makeGroundTexture();
    const geo = new THREE.CircleGeometry(WORLD.groundR, 72);
    geo.rotateX(-Math.PI / 2);
    // 轻微起伏，避免一览无余的平板
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      const d = Math.hypot(x, z);
      p.setY(i, (fbm2D(x / 900, z / 900, 3, 3) - 0.5) * 90 * smoothstep(200, 1400, d));
    }
    geo.computeVertexNormals();
    this.groundMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.96, metalness: 0 });
    this.ground = new THREE.Mesh(geo, this.groundMat);
    this.ground.receiveShadow = true;
    this.scene.add(this.ground);

    // 草丛：每一簇由几片弯曲收尖的草叶组成，
    // 法线一律朝上，这样从任意角度看都不会出现忽明忽暗的黑片。
    const gg = this._bladeTuft();

    const N = 7000;
    this.grass = new THREE.InstancedMesh(gg, new THREE.MeshStandardMaterial({
      vertexColors: true, roughness: 0.92, side: THREE.FrontSide
    }), N);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3();
    this.grassBase = [];
    for (let i = 0; i < N; i++) {
      const a = rng.next() * TAU;
      const r = 45 + Math.pow(rng.next(), 0.62) * 1700;
      v.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rng.next() * TAU);
      const sc = rng.range(0.7, 1.8);
      s.set(sc, sc * rng.range(0.7, 1.4), sc);
      m4.compose(v, q, s);
      this.grass.setMatrixAt(i, m4);
      this.grassBase.push({ v: v.clone(), q: q.clone(), s: s.clone(), ph: rng.next() * TAU });
    }
    this.grass.castShadow = false;
    this.grass.receiveShadow = true;
    this.scene.add(this.grass);
  }

  _buildScenery() {
    // 远景的几棵树，用来提供尺度参照
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b5236, roughness: 0.95 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x4a7433, roughness: 0.9 });
    const g = new THREE.Group();
    for (let i = 0; i < 16; i++) {
      const a = rng.next() * TAU;
      const r = rng.range(1500, 3400);
      const h = rng.range(180, 420);
      const t = new THREE.Mesh(new THREE.CylinderGeometry(h * 0.045, h * 0.075, h, 6), trunkMat);
      t.position.set(Math.cos(a) * r, h / 2, Math.sin(a) * r);
      t.castShadow = true;
      g.add(t);
      for (let k = 0; k < 4; k++) {
        const f = new THREE.Mesh(new THREE.IcosahedronGeometry(h * rng.range(0.22, 0.34), 1), leafMat);
        f.position.set(
          t.position.x + rng.range(-h * 0.16, h * 0.16),
          h * rng.range(0.72, 1.05),
          t.position.z + rng.range(-h * 0.16, h * 0.16));
        f.castShadow = true;
        g.add(f);
      }
    }
    this.scene.add(g);
    this.scenery = g;

    // 雄蜂集结区（DCA）的空域标记
    const dcaGeo = new THREE.TorusGeometry(WORLD.dcaRadius, 3.5, 6, 40);
    dcaGeo.rotateX(Math.PI / 2);
    this.dcaMarker = new THREE.Mesh(dcaGeo, new THREE.MeshBasicMaterial({
      color: 0x9a86ff, transparent: true, opacity: 0.18, depthWrite: false
    }));
    this.dcaMarker.position.set(WORLD.dcaCenter[0], WORLD.dcaCenter[1], WORLD.dcaCenter[2]);
    this.dcaMarker.visible = false;
    this.scene.add(this.dcaMarker);
  }

  _buildRain() {
    const N = 2400;
    const pos = new Float32Array(N * 3);
    this.rainVel = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = rng.range(-900, 900);
      pos[i * 3 + 1] = rng.range(0, 900);
      pos[i * 3 + 2] = rng.range(-900, 900);
      this.rainVel[i] = rng.range(700, 1300);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.rainMat = new THREE.PointsMaterial({
      color: 0xaecbe0, size: 5.5, transparent: true, opacity: 0, depthWrite: false, sizeAttenuation: true
    });
    this.rainPts = new THREE.Points(g, this.rainMat);
    this.rainPts.frustumCulled = false;
    this.scene.add(this.rainPts);
  }

  /* ---------------- 天文 ---------------- */
  computeSun() {
    const decl = 23.44 * DEG * Math.sin(TAU * (this.dayOfYear - 81) / 365);
    const H = (this.hour - 12) * 15 * DEG;
    const sinAlt = Math.sin(LAT) * Math.sin(decl) + Math.cos(LAT) * Math.cos(decl) * Math.cos(H);
    const alt = Math.asin(clamp(sinAlt, -1, 1));
    let cosAz = (Math.sin(decl) - Math.sin(LAT) * sinAlt) / (Math.cos(LAT) * Math.cos(alt) || 1e-6);
    let az = Math.acos(clamp(cosAz, -1, 1));
    if (H > 0) az = TAU - az;    // 下午太阳在西边
    this.sunAltitude = alt;
    this.sunAzimuth = az;        // 自正北顺时针
    // 世界坐标：北 = -Z，东 = +X
    this.sunDir.set(
      Math.sin(az) * Math.cos(alt),
      Math.sin(alt),
      -Math.cos(az) * Math.cos(alt)
    ).normalize();

    // 日长
    const cosH0 = -Math.tan(LAT) * Math.tan(decl);
    if (cosH0 >= 1) this.daylight = 0;
    else if (cosH0 <= -1) this.daylight = 24;
    else this.daylight = 2 * Math.acos(cosH0) / (15 * DEG);
    this.sunrise = 12 - this.daylight / 2;
    this.sunset = 12 + this.daylight / 2;
  }

  computeTemp() {
    // 季节基准温度（北温带）：年内第 205 天（7 月下旬）最热，隆冬最冷
    const seasonal = 13.5 + 11.5 * Math.cos(TAU * (this.dayOfYear - 205) / 365);
    // 日变化：正午后 2–3 小时最热
    const diurnal = 7.2 * Math.sin(TAU * (this.hour - 9.2) / 24);
    const cloudCool = -this.cloud * 3.0 - this.rain * 3.5;
    this.temp = seasonal + diurnal + cloudCool;
  }

  /** @param {number} simHours 本次推进的模拟小时数 */
  advance(simHours) {
    this.hour += simHours;
    while (this.hour >= 24) {
      this.hour -= 24;
      this.dayOfYear++;
      this.dayCount++;
      this.totalDays++;
      if (this.dayOfYear > 365) this.dayOfYear = 1;
    }
    // 天气马尔可夫链
    this.weatherTimer -= simHours;
    if (this.weatherTimer <= 0) {
      this.weatherTimer = rng.range(3, 16);
      const r = rng.next();
      const season = seasonOf(this.dayOfYear).id;
      const rainP = season === 'summer' ? 0.26 : season === 'spring' ? 0.22 : 0.18;
      if (r < rainP) this.weather = 'rain';
      else if (r < rainP + 0.32) this.weather = 'cloud';
      else this.weather = 'clear';
    }
    const targetRain = this.weather === 'rain' ? rng.range(0.55, 1) : 0;
    const targetCloud = this.weather === 'rain' ? 0.9 : this.weather === 'cloud' ? 0.6 : 0.13;
    const k = clamp(simHours * 1.6, 0, 1);
    this.rain = lerp(this.rain, targetRain, k);
    this.cloud = lerp(this.cloud, targetCloud, k);
    this.wind = clamp(this.wind + rng.range(-0.25, 0.25) * simHours, 0.1, 1.6);
  }

  /** 适宜采集的条件（真实蜜蜂：气温 >12°C、无雨、有光） */
  canForage() {
    return this.temp > 12 && this.rain < 0.35 && this.sunAltitude > 0.02;
  }

  update(dt) {
    this.computeSun();
    this.computeTemp();
    this.windPhase += dt * (0.7 + this.wind);

    const alt = this.sunAltitude;
    const day = clamp(alt * 3.2 + 0.1, 0, 1);
    const dusk = smoothstep(-0.22, 0.16, alt) * (1 - smoothstep(0.12, 0.45, alt));

    // 天空配色随太阳高度变化
    const zenithDay = new THREE.Color(0x2c6cc6), zenithNight = new THREE.Color(0x070d1c);
    const horDay = new THREE.Color(0xc2dcef), horNight = new THREE.Color(0x131c2e);
    const duskC = new THREE.Color(0xf58a3c);
    const u = this.skyMat.uniforms;
    u.uZenith.value.copy(zenithNight).lerp(zenithDay, day);
    u.uHorizon.value.copy(horNight).lerp(horDay, day).lerp(duskC, dusk * 0.75);
    u.uGround.value.setHex(0x3c4433).multiplyScalar(0.35 + day * 0.75);
    u.uSunDir.value.copy(this.sunDir);
    u.uSunI.value = clamp(day * 1.3, 0, 1.3);
    u.uSunColor.value.setRGB(1, lerp(0.62, 0.94, day), lerp(0.36, 0.80, day));
    u.uHaze.value = 0.25 + this.cloud * 0.5;

    // 阴天让天空变灰
    if (this.cloud > 0.2) {
      const grey = new THREE.Color(0x9aa4ad).multiplyScalar(0.35 + day * 0.65);
      u.uZenith.value.lerp(grey, this.cloud * 0.6);
      u.uHorizon.value.lerp(grey, this.cloud * 0.5);
    }

    // 太阳光
    const sunI = clamp(alt * 4.0, 0, 1) * (1 - this.cloud * 0.72);
    this.sun.intensity = sunI * 3.4;
    this.sun.color.setRGB(1, lerp(0.66, 0.96, clamp(alt * 3, 0, 1)), lerp(0.42, 0.86, clamp(alt * 3, 0, 1)));
    this.sun.position.copy(this.sunDir).multiplyScalar(700).add(new THREE.Vector3(0, 60, 0));
    this.hemi.intensity = 0.28 + day * 1.15;
    this.hemi.color.setHex(0x9fc0e8).lerp(new THREE.Color(0x24304a), 1 - day);
    this.hiveLight.intensity = 1800 + day * 3400;
    this.hiveFill.intensity = 700 + day * 1400;

    // 雾随光照与天气变化
    this.scene.fog.color.copy(u.uHorizon.value);
    this.renderer.setClearColor(u.uHorizon.value);
    this.scene.fog.near = lerp(500, WORLD.fogNear, 1 - this.cloud * 0.5);
    this.scene.fog.far = lerp(2600, WORLD.fogFar, 1 - this.cloud * 0.45);

    // 星星与云
    this.starMat.opacity = clamp(-alt * 5.5, 0, 0.9) * (1 - this.cloud);
    for (const c of this.clouds.children) {
      c.material.opacity = clamp(this.cloud * 0.85, 0, 0.8);
      c.material.color.setRGB(1, 1, 1).multiplyScalar(0.35 + day * 0.7).lerp(new THREE.Color(0x8b8f96), this.rain * 0.5);
      c.position.x += c.userData.drift * dt * this.wind;
      if (c.position.x > WORLD.groundR * 1.4) c.position.x = -WORLD.groundR * 1.4;
    }

    // 雨
    this.rainMat.opacity = this.rain * 0.55;
    if (this.rain > 0.02) {
      const p = this.rainPts.geometry.attributes.position;
      for (let i = 0; i < p.count; i++) {
        let y = p.getY(i) - this.rainVel[i] * dt;
        if (y < 0) { y = 900; p.setX(i, rng.range(-900, 900)); p.setZ(i, rng.range(-900, 900)); }
        p.setY(i, y);
      }
      p.needsUpdate = true;
    }

    // 草随风起伏
    if (this.grassBase) {
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), axis = new THREE.Vector3(1, 0, 0);
      const step = 6;
      this._grassCursor = ((this._grassCursor || 0) + 1) % step;
      for (let i = this._grassCursor; i < this.grassBase.length; i += step) {
        const b = this.grassBase[i];
        const sway = Math.sin(this.windPhase * 1.6 + b.ph + b.v.x * 0.01) * 0.10 * this.wind;
        q.setFromAxisAngle(axis, sway).multiply(b.q);
        m4.compose(b.v, q, b.s);
        this.grass.setMatrixAt(i, m4);
      }
      this.grass.instanceMatrix.needsUpdate = true;
    }

    this.sky.position.set(0, 0, 0);
  }

  /** 方向 → 方位角（自正北顺时针，与太阳方位角同一坐标） */
  azimuthOf(dx, dz) {
    let a = Math.atan2(dx, -dz);
    return (a + TAU) % TAU;
  }

  get season() { return seasonOf(this.dayOfYear); }
  get isDay() { return this.sunAltitude > 0.01; }
}
