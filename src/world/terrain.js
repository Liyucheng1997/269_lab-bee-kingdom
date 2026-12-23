/* ============================================================
 * 地形：高度图（JS 与 GPU 共用）、地表材质、池塘、远山、小路与石头、木栅栏
 * ============================================================ */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { G, TERRAIN, SKYLUT, WIND, NOISE, patch } from '../render/shared.js';
import { RNG, clamp, lerp, smoothstep, fbm2D, valueNoise2D, TAU } from '../core/util.js';

const SIZE = 12000, N = 768;
export const POND = { x: 470, z: 1080, r: 290, y: -16 };
const pathX = z => -30 + 150 * Math.sin(z * .0021) * smoothstep(40, 500, z);

/** 解析高度（世界任意处） */
function rawHeight(x, z) {
  const r = Math.hypot(x, z);
  let h = (fbm2D(x / 950 + 3.3, z / 950 + 7.1, 4, 3) - .47) * 190 * smoothstep(170, 1500, r);
  h += (fbm2D(x / 210 + 9, z / 210 + 2, 3, 12) - .45) * 16 * smoothstep(110, 500, r);
  const far = smoothstep(3600, 9500, r);
  h += far * (fbm2D(x / 4200 + 11, z / 4200 + 5, 5, 21) - .22) * 2100;
  const ridge = 1 - Math.abs(fbm2D(x / 7600 + 4, z / 7600 + 1, 5, 33) * 2 - .95);
  h += smoothstep(9500, 21000, r) * Math.pow(clamp(ridge, 0, 1), 2.0) * 3300;
  const d = Math.hypot(x - POND.x, z - POND.z) / POND.r + (valueNoise2D(x / 90, z / 90, 5) - .5) * .28;
  h = lerp(h, POND.y - 46, 1 - smoothstep(.62, 1.02, d));
  h = lerp(h, POND.y + 9, (1 - smoothstep(1.0, 1.7, d)) * smoothstep(.62, 1.02, d) * .8);
  return h;
}

export class Terrain {
  constructor(scene, renderer) {
    renderer.extensions.get('OES_texture_float_linear');
    const data = new Float32Array(N * N * 4);
    this.data = data;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const x = ((i + .5) / N - .5) * SIZE, z = ((j + .5) / N - .5) * SIZE, o = (j * N + i) * 4, r = Math.hypot(x, z);
      data[o] = rawHeight(x, z);
      // 草密度：小路、蜂箱脚下、池塘里不长草
      let g = .62 + fbm2D(x / 330, z / 330, 3, 9) * .75;
      const dp = Math.abs(x - pathX(z)) + (valueNoise2D(x / 22, z / 22, 4) - .5) * 26;
      const path = z > 20 && z < 3400 ? 1 - smoothstep(15, 40, dp) : 0;
      g *= 1 - path * .97;
      g *= lerp(.42, 1, smoothstep(50, 150, Math.hypot(x, z - 18)));
      const pd = Math.hypot(x - POND.x, z - POND.z) / POND.r + (valueNoise2D(x / 90, z / 90, 5) - .5) * .28;
      g *= smoothstep(.95, 1.06, pd);
      data[o + 1] = clamp(g, 0, 1);
      data[o + 2] = fbm2D(x / 480 + 30, z / 480 + 60, 4, 44);               // 色调斑块
      data[o + 3] = path;
    }
    const t = this.tex = new THREE.DataTexture(data, N, N, THREE.RGBAFormat, THREE.FloatType);
    t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true;
    G.uTerrain.value = t; G.uTerrainSize.value = SIZE;
    this.scene = scene;
    this._ground(); this._water(); this._props();
  }

  height(x, z) {
    if (Math.abs(x) > SIZE * .49 || Math.abs(z) > SIZE * .49) return rawHeight(x, z);
    return this._s(x, z, 0);
  }
  _s(x, z, c) {
    const u = (x / SIZE + .5) * N - .5, v = (z / SIZE + .5) * N - .5, i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j, d = this.data;
    const a = (j * N + i) * 4 + c, b = a + N * 4;
    return (d[a] * (1 - f) + d[a + 4] * f) * (1 - g) + (d[b] * (1 - f) + d[b + 4] * f) * g;
  }
  density(x, z) { return this._s(x, z, 1); }

  _ground() {
    const S = 260, R = 23000, P = [], I = [];
    const w = t => Math.sign(t) * Math.pow(Math.abs(t), 2.5) * R + t * 700;
    for (let j = 0; j <= S; j++) for (let i = 0; i <= S; i++) { const x = w(i / S * 2 - 1), z = w(j / S * 2 - 1); P.push(x, this.height(x, z), z); }
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const a = j * (S + 1) + i, c = a + S + 1; I.push(a, c, c + 1, a, c + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals();
    const m = this.mat = new THREE.MeshStandardMaterial({ roughness: 1, metalness: 0 });
    patch(m, {
      depth: false,
      fPars: TERRAIN + 'uniform float uSnow,uWet; uniform vec4 uSeason;',
      fColor: /* glsl */`
        vec4 ter=terrainAt(vW.xz); float inside=step(max(abs(vW.x),abs(vW.z)),uTerrainSize*.49);
        float dist=length(vViewPosition); float n1=fbm2(vW.xz*.045),n2=fbm2(vW.xz*.42),n3=fbm2(vW.xz*.0017+4.);
        vec3 grassA=mix(vec3(.085,.135,.026),vec3(.155,.185,.040),ter.b*1.25-.1); 
        grassA=mix(grassA,vec3(.20,.175,.060),uSeason.z*.65); grassA=mix(grassA,vec3(.15,.13,.075),uSeason.w*.8); grassA*=mix(vec3(1.),vec3(.92,1.02,.9),uSeason.y);
        vec3 soil=mix(vec3(.105,.070,.042),vec3(.205,.150,.095),n2*.8+n1*.4-.1); soil*=1.-uWet*.45;
        float gr=mix(1.,smoothstep(.10,.55,ter.g+(n1-.5)*.35),inside);
        float nearSoil=mix(.72,0.,smoothstep(60.,700.,dist));           /* 近处草根间露土，远处是整片草色 */
        vec3 c=mix(soil,grassA*(.62+.75*n2),gr*(1.-nearSoil*.65));
        float mead=smoothstep(.52,.75,fbm2(vW.xz*.0042+9.))*(1.-smoothstep(3000.,8000.,dist)); c=mix(c,c*vec3(1.32,1.22,.92),mead*.5);
        /* 远处丘陵披着森林，更远是裸岩与雪线 */
        float rr=length(vW.xz); float forest=smoothstep(4300.,7200.,rr)*smoothstep(.36,.56,n3+.08); float tr=vn2(vW.xz*.012)*.6+vn2(vW.xz*.03)*.4;
        vec3 fc=mix(vec3(.022,.050,.014),vec3(.060,.095,.026),tr); fc=mix(fc,mix(vec3(.24,.10,.02),vec3(.17,.13,.03),vn2(vW.xz*.006)),uSeason.z*.8); fc=mix(fc,vec3(.075,.062,.050),uSeason.w*.8); c=mix(c,fc,forest);
        float slope=1.-normalize(vNormal).y; float rock=smoothstep(1500.,2700.,vW.y+(n3-.5)*1300.); c=mix(c,mix(vec3(.17,.165,.17),vec3(.30,.285,.27),fbm2(vW.xz*.003)),rock);
        float snow=max(uSnow*smoothstep(.15,.6,uSnow*1.2+n1*.5-.25),smoothstep(2350.,3100.,vW.y+(n3-.5)*1100.)*.8); c=mix(c,vec3(.80,.84,.90),snow);
        diffuseColor.rgb=c;`,
      fRough: 'roughnessFactor=mix(mix(.97,.45,uWet*(1.-gr)),.6,snow);',
      fNormal: 'normal=bumpN(normal,-vViewPosition,(fbm2(vW.xz*.55)*1.3+n1*2.2)*(1.-smoothstep(150.,900.,dist))+tr*26.*forest*(1.-smoothstep(9000.,20000.,dist)),.9);'
    });
    this.ground = new THREE.Mesh(g, m); this.ground.receiveShadow = true; this.ground.frustumCulled = false; this.scene.add(this.ground);
  }

  _water() {
    const m = new THREE.MeshStandardMaterial({ color: 0x0b1a16, roughness: .10, metalness: 0, envMapIntensity: 1.4, transparent: true });
    patch(m, {
      depth: false, fPars: `uniform float uTime,uSnow; ${TERRAIN}`,
      fColor: `float deep=clamp((${POND.y.toFixed(1)}-terrainAt(vW.xz).r)/34.,0.,1.); diffuseColor.rgb=mix(vec3(.050,.062,.030),vec3(.010,.030,.028),deep); diffuseColor.a=mix(.35,.97,smoothstep(0.,.55,deep)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.72,.80),uSnow*.8);`,
      fRough: 'roughnessFactor=mix(.10,.35,uSnow);',
      fNormal: `{ vec2 q=vW.xz*.045; float t=uTime; float h=vn2(q*2.+vec2(t*.5,t*.23))*.6+vn2(q*4.7-vec2(t*.6,-t*.42))*.3+vn2(q*11.+vec2(-t*.9,t*.7))*.12; normal=bumpN(normal,-vViewPosition,h*.85*(1.-uSnow)*(1.-smoothstep(60.,900.,length(vViewPosition))*.93),1.); }`,
      fLight: 'float wf=pow(1.-saturate(dot(normal,geometryViewDir)),4.); diffuseColor.a=max(diffuseColor.a,wf);'
    });
    const w = new THREE.Mesh(new THREE.CircleGeometry(POND.r * 1.35, 72).rotateX(-Math.PI / 2), m);
    w.position.set(POND.x, POND.y, POND.z); w.receiveShadow = true; w.renderOrder = 1; this.scene.add(w); this.water = w;
    // 睡莲
    const r = new RNG(4), pads = [], c = new THREE.Color();
    for (let i = 0; i < 46; i++) {
      const cl = i % 4, a = r.gauss([.6, 2.4, 3.9, 5.2][cl], .28), d = POND.r * r.range(.42, .84), R = r.range(9, 20);
      const g = new THREE.CircleGeometry(R, 26, .22, TAU - .44).rotateX(-Math.PI / 2).rotateY(r.next() * TAU);
      const p = g.attributes.position; for (let k = 0; k < p.count; k++) { const q = Math.hypot(p.getX(k), p.getZ(k)) / R; p.setY(k, q * q * .9 + Math.sin(k * 2.1) * .12); }
      g.computeVertexNormals(); g.translate(POND.x + Math.cos(a) * d, POND.y + .35 + i * .01, POND.z + Math.sin(a) * d);
      c.setRGB(.10 + r.next() * .05, .22 + r.next() * .08, .055); const col = new Float32Array(p.count * 3); for (let k = 0; k < p.count; k++) { const e = k === 0 ? .7 : 1; col[k * 3] = c.r * e; col[k * 3 + 1] = c.g * e; col[k * 3 + 2] = c.b * e; }
      g.setAttribute('color', new THREE.BufferAttribute(col, 3)); pads.push(g);
    }
    const pad = new THREE.Mesh(mergeGeometries(pads), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .38, side: THREE.DoubleSide })); pad.receiveShadow = true; this.scene.add(pad); this.pads = pad;
  }

  _props() {
    const r = new RNG(99), scene = this.scene;
    /* 石头：路边、池边、蜂箱脚下 */
    const g = new THREE.IcosahedronGeometry(1, 5), p = g.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i); let k = 1 + (fbm2D(v.x * 1.7 + 5, v.y * 1.7 + v.z * 1.9 + 9, 4, 8) - .45) * .55;
      for (const [a, b, c, d] of [[.7, .5, .3, .72], [-.6, .6, -.5, .70], [.1, .9, .3, .58], [-.4, .2, .85, .74], [.5, -.1, -.85, .72]]) { const l = Math.hypot(a, b, c), q = (v.x * a + v.y * b + v.z * c) / l * k; if (q > d) k *= lerp(1, d / q, .85); }
      p.setXYZ(i, v.x * k, v.y * k * .72, v.z * k * .9);
    }
    g.computeVertexNormals();
    const m = new THREE.MeshStandardMaterial({ color: 0x8b867b, roughness: .92 });
    patch(m, {
      fPars: 'uniform float uSnow,uWet;',
      fColor: `float a=fbm3(vW*.10),b=fbm3(vW*.55); vec3 wn=normalize((vec4(vNormal,0.)*viewMatrix).xyz); diffuseColor.rgb=mix(vec3(.13,.125,.115),vec3(.34,.325,.295),a*.9+b*.3-.15); float moss=smoothstep(.45,.8,wn.y+(b-.5)*.9+(a-.5)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.115,.026)*(.6+b),moss*.85); float li=smoothstep(.70,.76,vnf(vW*.36)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.42,.33),li*.6*(1.-moss)); diffuseColor.rgb*=1.-uWet*.35; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.82,.86,.92),smoothstep(.35,.7,wn.y)*uSnow);`,
      fRough: 'roughnessFactor=mix(.92,.4,uWet);', fNormal: 'normal=bumpN(normal,-vViewPosition,b*.9+vnf(vW*2.2)*.18,1.);'
    });
    const list = [], M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    const add = (x, z, s, sink = .25) => { e.set(r.range(-.2, .2), r.next() * TAU, r.range(-.2, .2)); list.push(new THREE.Matrix4().compose(new THREE.Vector3(x, this.height(x, z) - s * sink * .6, z), q.setFromEuler(e).clone(), new THREE.Vector3(s * r.range(.8, 1.3), s * r.range(.7, 1.1), s))); };
    for (let i = 0; i < 120; i++) { const z = 60 + Math.pow(r.next(), 1.4) * 2200, sd = r.sign(); add(pathX(z) + sd * r.range(22, 44), z, 1.6 + Math.pow(r.next(), 3) * 11); }
    for (let i = 0; i < 60; i++) { const a = r.next() * TAU, d = POND.r * r.range(.94, 1.16); add(POND.x + Math.cos(a) * d, POND.z + Math.sin(a) * d, r.range(4, 24)); }
    for (let i = 0; i < 70; i++) { const a = r.next() * TAU, d = r.range(300, 3200); add(Math.cos(a) * d, Math.sin(a) * d, 5 + Math.pow(r.next(), 4) * 70); }
    for (const [x, z, s] of [[-62, 30, 9], [-74, 16, 6], [66, -26, 11], [58, 40, 4.5], [-50, -34, 7], [-300, -260, 60], [350, -420, 48]]) add(x, z, s);
    const st = new THREE.InstancedMesh(g, m, list.length); list.forEach((x, i) => st.setMatrixAt(i, x)); st.castShadow = st.receiveShadow = true; st.customDepthMaterial = m.userData.depth; st.frustumCulled = false; scene.add(st);
  }
}
export { pathX };
