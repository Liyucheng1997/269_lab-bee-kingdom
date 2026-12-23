/* ============================================================
 * 环境：时间、太阳、天气、气温、地面与植被
 *
 * 太阳位置用真实的天文公式计算（赤纬 + 时角 → 高度角/方位角）。
 * 这不是为了好看：蜜蜂的摇摆舞是以太阳方位角为基准编码方向的，
 * 太阳一动，巢内舞蹈的角度就得跟着转 —— 必须算准。
 * ============================================================ */
import * as THREE from 'three';
import { TIME, HIVE, PHYSIO, seasonOf } from '../core/config.js';
import { rng, clamp, lerp, TAU, DEG, smoothstep } from '../core/util.js';
import { G } from '../render/shared.js';
import { Atmosphere } from '../render/atmosphere.js';

const LAT = 39.9 * DEG;   // 观察地纬度（北纬 40°，温带蜂场）

const _x = new THREE.Vector3(), _y = new THREE.Vector3(), _z = new THREE.Vector3(), _p = new THREE.Vector3(), _c = new THREE.Color();

export class Environment {
  constructor(scene, renderer, quality) {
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
    this.weatherTimer = rng.range(4, 10);

    this.temp = 18;
    this.sunAltitude = 0;
    this.sunAzimuth = 0;
    this.sunDir = new THREE.Vector3(0, 1, 0);
    this.daylight = 0;
    this.dayAmt = 1; this.night = 0; this.exposure = 1; this.haze = 1; this.mist = 0;
    this.ambient = new THREE.Color(1, 1, 1);
    this.snow = 0;

    if (scene) {
      this.atmosphere = new Atmosphere(renderer, scene, quality);
      this._buildLights(quality);
    }
    this.computeSun(); this.computeTemp();
  }

  /* ---------------- 光照 ---------------- */
  _buildLights(quality) {
    this.sun = new THREE.DirectionalLight(0xffffff, 1);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(quality.shadow, quality.shadow);
    this.scene.add(this.sun, this.sun.target);
    // 巢内补光：蜂箱本是全黑的，这里相当于从剖面观察窗斜射进来的一束暖光，
    // 蜜蜂在脾面上投下影子，层次才出得来
    const O = HIVE.origin;
    this.hiveSpot = new THREE.SpotLight(0xffd2a0, 1, 260, .46, .8, 1.2);
    this.hiveSpot.position.set(O[0] - 54, O[1] + 36, O[2] + 112);
    this.hiveSpot.target.position.set(O[0], O[1] + 18, O[2]);
    this.hiveSpot.castShadow = true; this.hiveSpot.shadow.mapSize.set(2048, 2048);
    this.hiveSpot.shadow.camera.near = 50; this.hiveSpot.shadow.camera.far = 200; this.hiveSpot.shadow.bias = -.0006; this.hiveSpot.shadow.normalBias = .03;
    this.scene.add(this.hiveSpot, this.hiveSpot.target);
    this.lamp = new THREE.PointLight(0xff9a3c, 1, 260, 1.7);
    this.scene.add(this.lamp);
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

  /** 适宜采集的条件（真实蜜蜂：气温约 10–12°C 以上、无雨、有光） */
  canForage() {
    return this.temp > PHYSIO.forageMinTemp && this.rain < 0.35 && this.sunAltitude > 0.02;
  }

  /**
   * @param {number} dt 真实秒
   * @param {{camera:THREE.Camera, focus:THREE.Vector3, dist:number, hive:object}} view 镜头信息（决定阴影范围）
   */
  update(dt, view) {
    this.computeSun();
    this.computeTemp();
    const alt = this.sunAltitude;
    // 季节权重（平滑过渡）
    const d = this.dayOfYear, w = c => { let k = Math.abs(d - c); k = Math.min(k, 365 - k); return clamp((68 - k) / 45, 0, 1); };
    const S = G.uSeason.value.set(w(105), w(197), w(289), w(15)); S.multiplyScalar(1 / Math.max(.001, S.x + S.y + S.z + S.w));
    const mean = 13.5 + 11.5 * Math.cos(TAU * (this.dayOfYear - 205) / 365), target = clamp((5.2 - mean) / 2.6, 0, 1) * clamp(S.w * .9 + this.rain * .3, 0, 1);
    this.snow = this.snow + (target - this.snow) * (1 - Math.exp(-dt * .35)); if (this._snap !== false) { this.snow = target; this._snap = false; }
    G.uSnow.value = this.snow; G.uWet.value += ((this.temp > 2 ? this.rain : 0) - G.uWet.value) * (1 - Math.exp(-dt * .5));
    G.uTime.value += dt; G.uWind.value.z = .28 + this.wind * .62 + this.rain * .3; G.uWind.value.w += dt * (.75 + this.wind * .5);

    this.dayAmt = smoothstep(-.03, .16, alt); this.night = smoothstep(.02, -.16, alt); G.uDay.value = this.dayAmt;
    // 太阳落山后由月光接班（同一盏方向光）
    const moon = alt < -.075, L = G.uSunDir.value.copy(this.sunDir), T = Atmosphere.sunTransmittance(Math.max(alt, -.02));
    const cl = 1 - this.cloud * .78, rise = smoothstep(-.03, .035, alt);
    G.uSunCol.value.setRGB(T[0] * 21 * rise, T[1] * 21 * rise, T[2] * 21 * rise);
    if (!this.atmosphere) return;
    const md = this.atmosphere.skyMat.uniforms.uMoonDir.value; { const a = this.hour / 24 * TAU; md.set(Math.sin(a) * .62, .55 + .2 * Math.cos(a), .62).normalize(); }
    const dir = moon ? md : L;
    if (moon) { const k = smoothstep(-.075, -.2, alt) * (1 - this.cloud * .7); this.sun.color.setRGB(.42, .58, 1); this.sun.intensity = .85 * k; }
    else { this.sun.color.copy(G.uSunCol.value).multiplyScalar(1 / 21); this.sun.intensity = 12.5 * cl * smoothstep(-.075, -.02, alt); }

    /* 阴影盒随镜头伸缩：贴近看一只蜂时极细腻，远望时覆盖整片草甸 */
    if (view) {
      const R = clamp(view.dist * 1.15, 7, 1500), c = this.sun.shadow.camera, f = view.focus, back = Math.max(R * 3, 700);
      if (Math.abs(c.right - R) > R * .06) { c.left = -R; c.right = R; c.top = R; c.bottom = -R; c.near = 1; c.far = back * 2; c.updateProjectionMatrix(); this._R = R; }
      const RR = this._R || R, texel = 2 * RR / this.sun.shadow.mapSize.x;
      this.sun.shadow.bias = -.00012 - .00000035 * RR; this.sun.shadow.normalBias = texel * 1.1; this.sun.shadow.radius = RR < 60 ? 2.2 : 1.6;
      // 沿光线正交平面按纹素对齐，避免阴影边缘爬动
      const z = _z.copy(dir), x = _x.set(0, 1, 0).cross(z).normalize(), y = _y.crossVectors(z, x), a = Math.round(f.dot(x) / texel) * texel, b = Math.round(f.dot(y) / texel) * texel, k = f.dot(z);
      this.sun.target.position.set(0, 0, 0).addScaledVector(x, a).addScaledVector(y, b).addScaledVector(z, k);
      this.sun.position.copy(this.sun.target.position).addScaledVector(dir, back);
      const near = view.camera.position.distanceTo(_p.set(...HIVE.origin)) < 700;
      this.hiveSpot.castShadow = near;
      if (view.hive?.lampPos) this.lamp.position.copy(view.hive.lampPos);
    }
    const flick = 1 + .05 * Math.sin(G.uTime.value * 11) + .04 * Math.sin(G.uTime.value * 23.7);
    this.lamp.intensity = lerp(0, 330, 1 - smoothstep(-.02, .14, alt)) * flick;
    this.hiveSpot.intensity = lerp(260, 1650, this.dayAmt);
    if (view?.hive?.flame) { const k = (1 - smoothstep(-.02, .14, alt)) * flick; view.hive.flame.color.setRGB(9 * k + .25, 3.6 * k + .10, .7 * k + .03); view.hive.lampGlass.emissive.setRGB(.9 * k, .38 * k, .08 * k); }

    this.atmosphere.update(dt, { cloud: this.cloud, rain: this.rain, night: this.night, wind: this.wind });
    const gnd = this.atmosphere.skyMat.uniforms.uGround.value, gl = clamp(alt * 2.2, 0, 1) * cl; gnd.setRGB(.010 + .30 * gl * T[0], .014 + .36 * gl * T[1], .010 + .10 * gl * T[2]); if (this.snow > 0) gnd.lerp(_c.setRGB(.9 * gl + .02, .95 * gl + .02, 1.05 * gl + .03), this.snow * .8);
    this.ambient.setRGB(lerp(.03, .9, this.dayAmt), lerp(.045, .98, this.dayAmt), lerp(.09, 1.08, this.dayAmt)).multiplyScalar(1 - this.rain * .3);
    // 曝光：像相机的自动测光一样随昼夜调节
    const ev = lerp(lerp(3.8, 1.0, smoothstep(-.17, -.01, alt)), .60, smoothstep(-.01, .34, alt)); this.exposure = ev * (1 + this.cloud * .30 - this.rain * .12);
    this.haze = .52 + this.cloud * .5 + this.rain * 1.7 + smoothstep(.35, .0, Math.abs(alt)) * .35;
    const dawn = smoothstep(this.sunrise - 1.5, this.sunrise + .2, this.hour) * (1 - smoothstep(this.sunrise + 1.2, this.sunrise + 3.4, this.hour));
    this.mist = dawn * (.62 - this.wind * .25) + this.rain * .30 + this.night * .14;
  }

  /** 方向 → 方位角（自正北顺时针，与太阳方位角同一坐标） */
  azimuthOf(dx, dz) {
    let a = Math.atan2(dx, -dz);
    return (a + TAU) % TAU;
  }

  get season() { return seasonOf(this.dayOfYear); }
  get isDay() { return this.sunAltitude > 0.01; }
}
