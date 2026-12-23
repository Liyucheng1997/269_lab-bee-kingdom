/* ============================================================
 * 树木：递归生长的枝干 + 成千上万片叶簇卡片（叶簇贴图现场绘制）
 * 四季着色：春嫩、夏浓、秋橙、冬秃；苹果树春天满树繁花。
 * ============================================================ */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { WIND, TRANSLUCENT, patch } from '../render/shared.js';
import { RNG, TAU, clamp, lerp, smoothstep, fbm2D } from '../core/util.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

function leafTexture(kind) {
  const S = 512, cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d'), r = new RNG(kind === 'leaf' ? 3 : 8);
  const leaf = (x, y, a, L, W, col, col2) => {
    g.save(); g.translate(x, y); g.rotate(a);
    const gr = g.createLinearGradient(0, 0, L, 0); gr.addColorStop(0, col2); gr.addColorStop(1, col); g.fillStyle = gr;
    g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(L * .25, -W, L * .72, -W * .85, L, 0); g.bezierCurveTo(L * .72, W * .85, L * .25, W, 0, 0); g.fill();
    g.fillStyle = 'rgba(0,0,0,.13)'; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(L * .25, W, L * .72, W * .85, L, 0); g.fill();
    g.strokeStyle = 'rgba(255,255,230,.35)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, 0); g.lineTo(L * .95, 0); for (let k = 1; k < 6; k++) { const t = k / 6 * L; g.moveTo(t, 0); g.lineTo(t + L * .13, -W * .62); g.moveTo(t, 0); g.lineTo(t + L * .13, W * .62); } g.stroke(); g.restore();
  };
  // 背景 RGB 先铺成叶色，避免 mip 之后边缘发黑
  g.fillStyle = kind === 'leaf' ? 'rgba(150,180,90,0.004)' : 'rgba(250,225,230,0.004)'; g.fillRect(0, 0, S, S);
  g.strokeStyle = '#6b5136'; g.lineWidth = 5; g.lineCap = 'round';
  for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(S / 2, S * .96); g.quadraticCurveTo(S / 2 + (i - 2) * 40, S * .6, S / 2 + (i - 2) * 95, S * (.2 + Math.abs(i - 2) * .09)); g.stroke(); }
  if (kind === 'leaf') for (let i = 0; i < 74; i++) {
    const a = r.range(0, TAU), d = Math.sqrt(r.next()) * S * .39, k = r.range(150, 235) | 0;
    leaf(S / 2 + Math.cos(a) * d * .9, S * .48 + Math.sin(a) * d, r.gauss(a, .7), r.range(52, 88), r.range(15, 25), `rgb(${k},${k + 18},${k * .62 | 0})`, `rgb(${k * .68 | 0},${k * .78 | 0},${k * .42 | 0})`);
  } else {
    for (let i = 0; i < 20; i++) { const a = r.range(0, TAU), d = Math.sqrt(r.next()) * S * .38; leaf(S / 2 + Math.cos(a) * d, S * .48 + Math.sin(a) * d, a, 58, 19, '#a9c06a', '#7d9a45'); }
    for (let i = 0; i < 30; i++) {
      const a = r.range(0, TAU), d = Math.sqrt(r.next()) * S * .37, x = S / 2 + Math.cos(a) * d, y = S * .48 + Math.sin(a) * d, R = r.range(24, 36), ph = r.next() * 6;
      for (let k = 0; k < 5; k++) { const b = ph + k / 5 * TAU, gx = x + Math.cos(b) * R * .56, gy = y + Math.sin(b) * R * .56; const gr = g.createRadialGradient(x, y, 2, gx, gy, R * .7); gr.addColorStop(0, '#f7c4cf'); gr.addColorStop(.5, '#fff1f3'); gr.addColorStop(1, '#fbdbe2'); g.fillStyle = gr; g.beginPath(); g.ellipse(gx, gy, R * .52, R * .42, b, 0, TAU); g.fill(); }
      g.fillStyle = '#e9c95a'; for (let k = 0; k < 9; k++) { const b = k / 9 * TAU; g.beginPath(); g.arc(x + Math.cos(b) * R * .24, y + Math.sin(b) * R * .24, 2.3, 0, TAU); g.fill(); }
    }
  }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

/** 生长：返回枝干几何与末梢点 */
function grow(o) {
  const r = new RNG(o.seed), geos = [], tips = [];
  const branch = (p, dir, len, rad, lvl) => {
    const n = lvl === 0 ? 10 : Math.max(3, Math.round((7 - lvl) * (o.lod || 1))), pts = [p.clone()], d = dir.clone(); let q = p.clone();
    for (let i = 0; i < n; i++) {
      d.x += r.gauss(0, o.wiggle); d.z += r.gauss(0, o.wiggle); d.y += lvl === 0 ? .04 : o.up * (lvl > 1 ? .7 : 1); d.normalize();
      q = q.clone().addScaledVector(d, len / n); pts.push(q);
    }
    if (lvl <= o.maxGeo) {
      const c = new THREE.CatmullRomCurve3(pts), sides = Math.max(3, Math.round((lvl === 0 ? 18 : lvl === 1 ? 9 : lvl === 2 ? 5 : 3) * (o.lod || 1))), g = new THREE.TubeGeometry(c, n * (lvl === 0 ? 3 : lvl > 1 ? 1 : 2), 1, sides, false), P = g.attributes.position, S = n * (lvl === 0 ? 3 : lvl > 1 ? 1 : 2), ctr = V(0, 0, 0);
      for (let i = 0; i <= S; i++) { const t = i / S; c.getPointAt(t, ctr); let R = rad * lerp(1, lvl === 0 ? .30 : .14, Math.pow(t, .85)); for (let k = 0; k <= sides; k++) { const j = i * (sides + 1) + k; const a = k / sides * TAU; const root = lvl === 0 ? 1 + Math.exp(-t * 16) * (.75 + .5 * Math.sin(a * 5 + o.seed)) : 1, bark = 1 + (lvl < 2 ? .07 * Math.sin(a * 9 + t * 7) : 0); P.setXYZ(j, ctr.x + (P.getX(j) - ctr.x) * R * root * bark, ctr.y + (P.getY(j) - ctr.y) * R, ctr.z + (P.getZ(j) - ctr.z) * R * root * bark); } }
      g.computeVertexNormals(); geos.push(g);
    }
    if (lvl >= o.levels) { for (let i = 1; i < pts.length; i++) tips.push({ p: pts[i], d: d.clone() }); return; }
    const kids = o.kids[lvl], s0 = o.start[lvl]; let az = r.next() * TAU;
    for (let i = 0; i < kids; i++) {
      const t = lerp(s0, 1, (i + r.next() * .6) / kids), at = pts[Math.min(n, Math.floor(t * n))].clone().lerp(pts[Math.min(n, Math.floor(t * n) + 1)], (t * n) % 1); az += 2.39996 + r.gauss(0, .3);
      const an = o.angle[lvl] * r.range(.8, 1.2), ax = Math.abs(d.y) > .9 ? V(1, 0, 0) : V(0, 1, 0), u = V(0, 0, 0).crossVectors(d, ax).normalize(), w = V(0, 0, 0).crossVectors(d, u);
      const nd = d.clone().multiplyScalar(Math.cos(an)).addScaledVector(u, Math.cos(az) * Math.sin(an)).addScaledVector(w, Math.sin(az) * Math.sin(an)).normalize();
      branch(at, nd, len * o.ratio[lvl] * lerp(1.15, .65, (t - s0) / (1 - s0 + .01)) * r.range(.85, 1.15), rad * (lvl === 0 ? .42 : .5) * lerp(1, .6, t), lvl + 1);
    }
  };
  branch(V(0, 0, 0), V(r.gauss(0, .04), 1, r.gauss(0, .04)).normalize(), o.height, o.rad, 0);
  return { wood: geos.length ? mergeGeometries(geos) : null, tips };
}

/** 叶簇卡片：法线取自树冠中心的球面方向，整棵树的明暗才是饱满的一团 */
function foliage(tips, { count, size, seed, center, radius }) {
  const r = new RNG(seed), P = [], N = [], U = [], C = [], I = []; let b = 0; const u = V(), v = V(), n = V(), c = V();
  for (let i = 0; i < count; i++) {
    const t = tips[Math.floor(r.next() * tips.length)], s = size * r.range(.65, 1.3);
    c.copy(t.p).add(V(r.gauss(0, size * .28), r.gauss(0, size * .22), r.gauss(0, size * .28)));
    n.set(r.gauss(0, 1), r.gauss(.5, .8), r.gauss(0, 1)).normalize(); u.set(-n.z, r.gauss(0, .3), n.x).normalize(); v.crossVectors(n, u).normalize();
    const sn = c.clone().sub(center), depth = clamp(sn.length() / radius, 0, 1.2); sn.normalize();
    const ao = lerp(.32, 1, smoothstep(.35, 1, depth)) * lerp(.72, 1, smoothstep(-.6, .6, sn.y)), k = r.next();
    for (const [x, y] of [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]]) {
      const cup = (x * x + y * y) * s * .22; P.push(c.x + (u.x * x + v.x * y) * s - n.x * cup, c.y + (u.y * x + v.y * y) * s - n.y * cup, c.z + (u.z * x + v.z * y) * s - n.z * cup);
      const nn = sn.clone().multiplyScalar(1.1).addScaledVector(n, .45).normalize(); N.push(nn.x, nn.y, nn.z); U.push(x + .5, y + .5); C.push(ao, k, depth);
    }
    I.push(b, b + 1, b + 2, b, b + 2, b + 3); b += 4;
  }
  const g = new THREE.BufferGeometry(), F = (a, k) => new THREE.Float32BufferAttribute(a, k);
  g.setAttribute('position', F(P, 3)); g.setAttribute('normal', F(N, 3)); g.setAttribute('uv', F(U, 2)); g.setAttribute('aL', F(C, 3)); g.setIndex(I); return g;
}

export class Trees {
  constructor(scene, terrain, quality) {
    this.scene = scene; this.terrain = terrain;
    const tLeaf = leafTexture('leaf'), tBloom = leafTexture('bloom'), q = quality.foliage;
    const bark = this.bark = new THREE.MeshStandardMaterial({ color: 0x6b5640, roughness: .95 });
    patch(bark, {
      vPars: WIND, vWorld: 'float bh=max(0.,transformed.y); pW.xz+=windAt(pW.xz*.3)*bh*bh*.00001;',
      fPars: 'uniform float uSnow,uWet;', fColor: `float r1=fbm3(vL*vec3(.09,.018,.09)*uBS),r2=fbm3(vL*vec3(.4,.09,.4)*uBS); diffuseColor.rgb=mix(vec3(.060,.044,.032),vec3(.270,.215,.160),r1*.8+r2*.5-.2); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.12,.035),smoothstep(.62,.8,r1)*.55); diffuseColor.rgb*=1.-uWet*.4;`.replaceAll('uBS', '1.'),
      fNormal: 'normal=bumpN(normal,-vViewPosition,(1.-abs(r1*2.-1.))*3.2+r2*1.1,1.);'
    });
    const mkLeaf = (map, bloom) => {
      const m = new THREE.MeshStandardMaterial({ map, alphaTest: .42, side: THREE.DoubleSide, roughness: .62, alphaToCoverage: true, envMapIntensity: .9 });
      patch(m, {
        depthMap: map, depthAlphaTest: .42, vPars: `attribute vec3 aL; varying vec3 vA; uniform vec4 uSeason; ${WIND}`,
        vMain: `vA=aL; ${bloom ? 'float drop=step(uSeason.x*1.35-.05,aL.y);' : 'float drop=step(1.-uSeason.w*1.02,aL.y)+step(1.-uSeason.z*.35,aL.y);'} if(drop>.5) pP=vec3(0.);`,
        vWorld: 'if(drop<.5){ vec2 wv=windAt(pW.xz); float k=aL.z*(6.+4.*aL.y); pW.xz+=wv*k; pW.y+=sin(uTime*(5.+aL.y*4.)+pW.x*.05+aL.y*40.)*uWind.z*1.1; }',
        fPars: 'varying vec3 vA; uniform vec4 uSeason; uniform float uSnow;',
        fColor: `{ vec3 gn=normalize(cross(dFdx(vW),dFdy(vW))); diffuseColor.a*=smoothstep(.22,.50,abs(dot(gn,normalize(cameraPosition-vW)))); }` + (bloom ? 'diffuseColor.rgb*=mix(.72,1.15,vA.x);'
          : /* glsl */`float g=dot(diffuseColor.rgb,vec3(.33)); vec3 sp=vec3(.36,.56,.10),su=vec3(.17,.35,.065); vec3 au=mix(vec3(.80,.26,.035),vec3(.86,.55,.07),smoothstep(.2,.8,vA.y+sin(vW.x*.013)*.3));
            vec3 c=sp*uSeason.x+su*uSeason.y+au*uSeason.z+vec3(.35,.24,.12)*uSeason.w; diffuseColor.rgb=c*g*1.9*(.75+.5*vA.y)*mix(.45,1.,vA.x); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85),uSnow*.5*vA.x);`),
        fLight: 'reflectedLight.indirectDiffuse*=vA.x;' + TRANSLUCENT('1.25*vA.x')
      });
      m.userData.depth.side = THREE.DoubleSide; return m;
    };
    this.leafMat = mkLeaf(tLeaf, false); this.bloomMat = mkLeaf(tBloom, true);

    const oak = h => ({ height: h * .52, rad: h * .040, levels: 3, maxGeo: 3, wiggle: .11, up: .035, kids: [9, 6, 4], start: [.40, .25, .2], ratio: [.92, .60, .55], angle: [1.05, .75, .7] });
    const R = new RNG(77), T = this.terrain;
    /* 主角大树 × 4 种姿态 */
    this.heroes = [];
    const place = (list, spec, geo) => {
      const wood = new THREE.InstancedMesh(geo.wood, bark, list.length), leaf = geo.leaf && new THREE.InstancedMesh(geo.leaf, this.leafMat, list.length), M = new THREE.Matrix4();
      list.forEach(([x, z, s, ry], i) => { M.compose(V(x, T.height(x, z) - 6, z), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), ry), V(s, s, s)); wood.setMatrixAt(i, M); leaf && leaf.setMatrixAt(i, M); });
      for (const o of [wood, leaf]) if (o) { o.castShadow = o.receiveShadow = true; o.customDepthMaterial = o.material.userData.depth; o.frustumCulled = false; scene.add(o); }
    };
    const mk = (seed, h, count, size, extra = {}) => { const g = grow({ ...oak(h), seed, ...extra }); const box = new THREE.Box3().setFromPoints(g.tips.map(t => t.p)), c = box.getCenter(V()), rad = box.getSize(V()).length() * .30; return { wood: g.wood, tips: g.tips, center: c, radius: rad, leaf: foliage(g.tips, { count: Math.round(count * q), size, seed: seed + 1, center: c.clone().add(V(0, -rad * .2, 0)), radius: rad }) }; };
    place([[-860, -1480, 1, 0], [2050, -480, .92, 2.2], [-1900, 1650, 1.05, 4]], null, mk(12, 1500, 5200, 130));
    place([[1250, -2100, 1, 1], [-2750, -900, 1.1, 3], [2300, 1750, .85, 5]], null, mk(29, 1750, 5200, 145, { angle: [.85, .7, .7], up: .05 }));

    /* 远处成片的树：精简版，散布在丘陵脚下 */
    const far = mk(41, 900, 520, 190, { lod: .55, levels: 2, maxGeo: 2, kids: [8, 6], start: [.35, .2], ratio: [.8, .6], angle: [1.0, .8] }), far2 = mk(58, 1150, 460, 170, { lod: .55, levels: 2, maxGeo: 2, kids: [12, 5], start: [.18, .2], ratio: [.42, .5], angle: [.8, .7], up: .08 });
    const A = [], B = [], nF = Math.round(420 * q);
    for (let i = 0; i < nF * 6 && A.length + B.length < nF; i++) { const a = R.next() * TAU, d = 3000 + Math.pow(R.next(), 1.3) * 5200, x = Math.cos(a) * d, z = Math.sin(a) * d; if (fbm2D(x / 1300 + 5, z / 1300, 3, 61) < .47) continue; (R.chance(.55) ? A : B).push([x, z, R.range(.6, 1.35), R.next() * TAU]); }
    place(A, null, far); place(B, null, far2);

    /* 苹果树：花开在树冠上，采集蜂真的会飞上去 */
    this.appleSpec = { seed: 7, height: 210, rad: 15, levels: 3, maxGeo: 3, wiggle: .15, up: .03, kids: [8, 6, 4], start: [.42, .25, .2], ratio: [.95, .6, .5], angle: [1.05, .8, .75] };
    this.apple = grow(this.appleSpec); this.apple.center = V(0, 235, 0);
  }

  /** 在 (x,z) 种一棵苹果树，返回树冠外缘的一批枝梢（世界坐标 + 朝向） */
  plantApple(x, z, scale = 1, ry = 0) {
    const y = this.terrain.height(x, z) - 3, A = this.apple, M = new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), ry), V(scale, scale, scale));
    if (!this._al) { this._al = foliage(A.tips, { count: 1300, size: 40, seed: 3, center: A.center.clone().add(V(0, -40, 0)), radius: 190 }); this._ab = foliage(A.tips, { count: 2900, size: 40, seed: 5, center: A.center.clone().add(V(0, -40, 0)), radius: 180 }); }
    for (const [g, m] of [[A.wood, this.bark], [this._al, this.leafMat], [this._ab, this.bloomMat]]) { const o = new THREE.InstancedMesh(g, m, 1); o.setMatrixAt(0, M); o.castShadow = o.receiveShadow = true; o.customDepthMaterial = m.userData.depth; o.frustumCulled = false; this.scene.add(o); }
    const c = A.center.clone().applyMatrix4(M);
    return A.tips.map(t => { const p = t.p.clone().applyMatrix4(M); return { p, n: p.clone().sub(c).normalize() }; }).filter(t => t.n.y > -.05 && t.p.distanceTo(c) > 70 * scale);
  }
}
