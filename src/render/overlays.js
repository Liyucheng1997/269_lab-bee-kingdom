/* 可视化图层：选中蜜蜂的飞行光带、信息素场 */
import * as THREE from 'three';
import { G } from './shared.js';

const N = 160;
export class Overlays {
  constructor(app) {
    this.app = app; this.trailOn = false; this.pheroOn = false; this.pts = [];
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 6), 3)); g.setAttribute('aA', new THREE.BufferAttribute(new Float32Array(N * 2), 1)); const I = []; for (let i = 0; i < N - 1; i++) { const a = i * 2; I.push(a, a + 1, a + 3, a, a + 3, a + 2); } g.setIndex(I);
    this.trail = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'attribute float aA; varying float vA; void main(){ vA=aA; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', fragmentShader: 'varying float vA; void main(){ gl_FragColor=vec4(vec3(4.,1.9,.45)*vA,vA); }' }));
    this.trail.frustumCulled = false; this.trail.visible = false; app.scene.add(this.trail);
    /* 信息素：蜂王物质（琥珀）随侍从扩散，报警信息素（红）聚在巢门，子脾信息素（青）弥漫育儿圈 */
    const M = 1400, A = new Float32Array(M * 4), K = new Float32Array(M); for (let i = 0; i < M; i++) { for (let k = 0; k < 4; k++) A[i * 4 + k] = Math.random(); K[i] = i % 7 < 3 ? 0 : i % 7 < 6 ? 1 : 2; }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(M * 3), 3)); pg.setAttribute('aR', new THREE.BufferAttribute(A, 4)); pg.setAttribute('aK', new THREE.BufferAttribute(K, 1));
    this.u = { uTime: G.uTime, uQ: { value: new THREE.Vector4() }, uB: { value: new THREE.Vector4() }, uD: { value: new THREE.Vector4() }, uH: { value: 900 } };
    this.phero = new THREE.Points(pg, new THREE.ShaderMaterial({
      uniforms: this.u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec4 aR; attribute float aK; uniform float uTime,uH; uniform vec4 uQ,uB,uD; varying vec4 vC; void main(){ vec4 s=aK<.5?uQ:aK<1.5?uB:uD; float t=fract(uTime*(.05+.05*aR.w)+aR.w*7.); float a=aR.x*6.2831+uTime*.2; float z=aR.y*2.-1.; float q=sqrt(1.-z*z); float R=(aK<.5?24.:aK<1.5?15.:34.)*(aK<1.5?pow(t,.6):t); vec3 p=s.xyz+vec3(cos(a)*q,z,sin(a)*q*.55)*R+vec3(sin(uTime+aR.z*30.),cos(uTime*.8+aR.x*30.),0.)*1.2; if(aK<1.5) p.z=max(p.z,s.z-1.);
        vC=vec4(aK<.5?vec3(1.6,.75,.12):aK<1.5?vec3(.12,.85,.95):vec3(2.2,.16,.06),s.w*sin(t*3.14159)*.30); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); gl_PointSize=clamp(uH*(2.2+2.*aR.z)/gl_Position.w,2.,120.); }`,
      fragmentShader: 'varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(vC.rgb,vC.a*pow(1.-d,2.)); }'
    })); this.phero.frustumCulled = false; this.phero.visible = false; app.scene.add(this.phero);
  }
  update(dt, bee) {
    const cam = this.app.camera, c = this.app.colony;
    if (this.trailOn && bee && !bee.removed) {
      if (this.bee !== bee) { this.bee = bee; this.pts = []; } const L = this.pts[this.pts.length - 1]; if (!L || L.distanceToSquared(bee.pos) > .35) { this.pts.push(bee.pos.clone()); if (this.pts.length > N) this.pts.shift(); }
      const P = this.trail.geometry.attributes.position, A = this.trail.geometry.attributes.aA, d = new THREE.Vector3(), s = new THREE.Vector3(), n = this.pts.length;
      for (let i = 0; i < n; i++) { const p = this.pts[i]; d.subVectors(this.pts[Math.min(n - 1, i + 1)], this.pts[Math.max(0, i - 1)]); s.subVectors(cam.position, p); const w = Math.max(.10, s.length() * .0011) * (i / n); s.cross(d).normalize().multiplyScalar(w); P.setXYZ(i * 2, p.x + s.x, p.y + s.y, p.z + s.z); P.setXYZ(i * 2 + 1, p.x - s.x, p.y - s.y, p.z - s.z); const a = Math.pow(i / n, 1.6) * .8; A.setX(i * 2, a); A.setX(i * 2 + 1, a); }
      P.needsUpdate = A.needsUpdate = true; this.trail.geometry.setDrawRange(0, Math.max(0, (n - 1) * 6)); this.trail.visible = n > 2;
    } else { this.trail.visible = false; this.pts.length = 0; }
    this.phero.visible = this.pheroOn;
    if (this.pheroOn) { const q = c.queen, h = this.app.hive, cc = c.clusterCenter; this.u.uH.value = this.app.H; if (q) this.u.uQ.value.set(q.pos.x, q.pos.y, q.pos.z, c.qmp); else this.u.uQ.value.w = 0; this.u.uB.value.set(cc.x, cc.y, cc.z + 15, Math.min(1, c.broodCounts.larva / 140)); this.u.uD.value.set(h.entrancePos.x, h.entrancePos.y + 4, h.entrancePos.z + 6, c.alarm); }
  }
}
