/* 空气里的东西：雨丝、雪花、逆光浮尘花粉、萤火虫、白蝴蝶 —— 全部围绕镜头循环，GPU 驱动 */
import * as THREE from 'three';
import { G, NOISE, TERRAIN, WIND, patch, TRANSLUCENT } from '../render/shared.js';
import { RNG, TAU } from '../core/util.js';

export class Weather {
  constructor(scene, terrain) {
    this.scene = scene; this.terrain = terrain; const r = new RNG(31);
    const rand = (n, k = 4) => { const a = new Float32Array(n * k); for (let i = 0; i < a.length; i++) a[i] = r.next(); return a; };
    this.cam = { value: new THREE.Vector3() };
    const base = { uTime: G.uTime, uWind: G.uWind, uSunDir: G.uSunDir, uSunCol: G.uSunCol, uCam: this.cam, uAmt: { value: 0 }, uTerrain: G.uTerrain, uTerrainSize: G.uTerrainSize, uAmb: { value: new THREE.Color(1, 1, 1) } };
    const u = () => ({ ...base, uAmt: { value: 0 } });

    /* 雨：被拉长的面片，近粗远细，带一点天光折射 */
    const rg = new THREE.InstancedBufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); rg.setIndex([0, 1, 2, 0, 2, 3]); rg.setAttribute('aR', new THREE.InstancedBufferAttribute(rand(9000), 4)); rg.instanceCount = 9000;
    this.rain = new THREE.Mesh(rg, new THREE.ShaderMaterial({
      uniforms: u(), transparent: true, depthWrite: false, side: THREE.DoubleSide,
      vertexShader: `attribute vec4 aR; uniform vec3 uCam; uniform float uAmt; varying vec2 vQ; varying float vA; ${WIND}${TERRAIN}
        void main(){ float S=mix(120.,620.,step(.45,aR.w)); vec3 p=aR.xyz*S*2.; p.y-=uTime*(330.+90.*aR.w); vec3 dir=normalize(vec3(uWind.x*uWind.z*.35,-1.,uWind.y*uWind.z*.35)); p.xz+=-dir.xz*p.y*.0; p=mod(p-uCam+S,S*2.)-S+uCam;
          float len=mix(9.,20.,aR.w); vec3 c=normalize(uCam-p); vec3 s=normalize(cross(dir,c)); float d=distance(uCam,p); p+=dir*len*position.y+s*position.x*max(.045,d*.00050); float g=terrainAt(p.xz).r; vA=step(aR.x,uAmt)*step(g,p.y)*smoothstep(4.,24.,d)*(1.-smoothstep(S*.7,S,d)); 
          /* 不让雨落进蜂舍 */ if(abs(p.x)<38.&&p.z>-24.&&p.z<20.&&p.y<122.) vA=0.; vQ=position.xy; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
      fragmentShader: 'varying vec2 vQ; varying float vA; uniform vec3 uAmb; void main(){ float a=(1.-vQ.x*vQ.x)*sin(vQ.y*3.14159)*vA*.34; if(a<.004) discard; gl_FragColor=vec4(uAmb*1.5,a); }'
    }));
    /* 雪 / 浮尘 / 萤火虫：柔边圆点 */
    const pts = (n, vs, fs, add) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('aR', new THREE.BufferAttribute(rand(n), 4)); const m = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: { ...u(), uH: { value: 1000 } }, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, vertexShader: `attribute vec4 aR; uniform vec3 uCam,uSunDir; uniform float uAmt,uH; varying float vA; varying float vS; ${WIND}${TERRAIN} void main(){ ${vs} }`, fragmentShader: `varying float vA; varying float vS; uniform vec3 uAmb,uSunCol; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.||vA<.003) discard; ${fs} }` })); m.frustumCulled = false; scene.add(m); return m; };
    const wrap = S => `float S=${S}; vec3 p=aR.xyz*S*2.;`, tail = 'p=mod(p-uCam+S,S*2.)-S+uCam; float d=distance(uCam,p);';
    this.snow = pts(5200, `${wrap('260.')} p.y-=uTime*(16.+12.*aR.w); p.x+=sin(uTime*(.6+aR.w)+aR.x*40.)*9.+uTime*uWind.x*uWind.z*26.; p.z+=cos(uTime*(.5+aR.y)+aR.z*40.)*9.; ${tail} vA=step(aR.w,uAmt)*smoothstep(3.,14.,d)*(1.-smoothstep(S*.75,S,d)); if(abs(p.x)<38.&&p.z>-24.&&p.z<20.) vA=0.; vS=1.; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); gl_PointSize=clamp(uH*(.45+.5*aR.x)/gl_Position.w,1.5,40.);`, 'gl_FragColor=vec4(uAmb*1.25,vA*(1.-d*d)*.9);');
    this.motes = pts(900, `${wrap('90.')} p+=vec3(sin(uTime*.31+aR.x*50.),sin(uTime*.23+aR.y*50.)*.8,cos(uTime*.27+aR.z*50.))*7.; p.xz+=uWind.xy*uTime*uWind.z*5.; ${tail} float g=terrainAt(p.xz).r; vec3 v=normalize(p-uCam); vS=pow(max(dot(v,uSunDir),0.),5.)*1.3+.05; vA=uAmt*smoothstep(1.5,7.,d)*(1.-smoothstep(S*.6,S,d))*step(g,p.y); if(abs(p.x)<30.&&abs(p.z)<17.&&p.y>60.) vA*=.4; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); gl_PointSize=clamp(uH*(.045+.09*aR.w*aR.w)/gl_Position.w,1.2,22.);`, 'gl_FragColor=vec4(uSunCol*vS*.16*vec3(1.,.93,.72),vA*(1.-d*d));', true);
    this.fire = pts(420, `float a=aR.x*6.2831,R=40.+1100.*pow(aR.y,.8); vec3 p=vec3(cos(a)*R,0.,sin(a)*R+120.); p+=vec3(sin(uTime*.35+aR.x*60.)*22.+sin(uTime*.9+aR.y*30.)*6.,0.,cos(uTime*.31+aR.z*60.)*22.); p.y=terrainAt(p.xz).r+14.+46.*aR.w+sin(uTime*.6+aR.z*50.)*9.; float bl=pow(max(0.,sin(uTime*(.8+aR.z*.9)+aR.x*90.)),3.); vA=uAmt*bl; vS=1.; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); gl_PointSize=clamp(uH*3.4/gl_Position.w,3.,90.);`, 'float c=exp(-d*d*26.)*5.+exp(-d*d*5.)*.22*(1.-d); gl_FragColor=vec4(vec3(.72,1.,.22)*c*.7,vA);', true);
    this.rain.frustumCulled = false; scene.add(this.rain);

    /* 菜粉蝶：两片翅扑扇着在花间乱飘 */
    const P = [], N = [], C = [], W = [], I = []; let b = 0;
    for (const s of [-1, 1]) for (const hind of [0, 1]) { const n = 12; for (let j = 0; j <= n; j++) for (let i = 0; i <= 5; i++) { const t = j / n, a = hind ? -2.1 + t * 1.5 : -.35 + t * 1.25, R = (hind ? 2.5 : 3.3) * (.72 + .28 * Math.sin(t * Math.PI)), k = i / 5, x = Math.cos(a) * R * k, z = Math.sin(a) * R * k * (hind ? 1 : 1.0); P.push(s * x, 0, z); N.push(0, 1, 0); const tip = !hind && k > .78 && t > .62; const v = Math.hypot(k - .55, t - .45) < .1 && !hind; const c = tip || v ? [.09, .085, .08] : [.93, .92, .82]; C.push(...c); W.push(s); } for (let j = 0; j < n; j++) for (let i = 0; i < 5; i++) { const q = b + j * 6 + i; I.push(q, q + 1, q + 7, q, q + 7, q + 6); } b += (n + 1) * 6; }
    const body = new THREE.CapsuleGeometry(.16, 1.9, 4, 8).rotateX(Math.PI / 2), bp = body.attributes.position; for (let i = 0; i < bp.count; i++) { P.push(bp.getX(i), bp.getY(i), bp.getZ(i)); N.push(body.attributes.normal.getX(i), body.attributes.normal.getY(i), body.attributes.normal.getZ(i)); C.push(.10, .09, .08); W.push(0); } for (const k of body.index.array) I.push(b + k);
    const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); bg.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); bg.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); bg.setAttribute('aS', new THREE.Float32BufferAttribute(W, 1)); bg.setIndex(I);
    const NB = 26, sd = new Float32Array(NB); for (let i = 0; i < NB; i++) sd[i] = r.next(); bg.setAttribute('iS', new THREE.InstancedBufferAttribute(sd, 1));
    const bm = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .7 });
    patch(bm, { vPars: 'attribute float aS,iS; uniform float uTime;', vMain: 'float fl=sin(uTime*(15.+iS*5.)+iS*60.)*.95+.42; float ca=cos(fl*aS),sa=sin(fl*aS); pP=vec3(pP.x*ca,pP.x*sa*1.,pP.z); pP.y+=-fl*.18; objectNormal=normalize(vec3(-sa,ca,0.)); if(aS==0.) objectNormal=normal;', fLight: TRANSLUCENT(1.1) }); bm.userData.depth.side = THREE.DoubleSide;
    this.bf = new THREE.InstancedMesh(bg, bm, NB); this.bf.castShadow = true; this.bf.customDepthMaterial = bm.userData.depth; this.bf.frustumCulled = false; scene.add(this.bf);
    this.bfs = Array.from({ length: NB }, () => ({ a: r.next() * TAU, R: r.range(110, 900), h: r.range(26, 60), s: r.range(.7, 1.2), p: r.next() * 100, x: 0, z: 0, y: 0 }));
  }
  update(t, dt, env, camera, h) {
    this.cam.value.copy(camera.position);
    const set = (o, a) => { o.material.uniforms.uAmt.value = a; o.visible = a > .003; if (o.material.uniforms.uH) o.material.uniforms.uH.value = h * camera.projectionMatrix.elements[5] * .5; o.material.uniforms.uAmb.value = env.ambient; };
    const cold = env.temp < 1.5; set(this.rain, cold ? 0 : env.rain); set(this.snow, cold ? env.rain : 0);
    set(this.motes, env.dayAmt * (1 - env.rain) * (1 - G.uSnow.value)); set(this.fire, env.night * (1 - env.rain) * Math.max(0, Math.min(1, (env.temp - 9) / 5)) * (G.uSeason.value.x * .7 + G.uSeason.value.y));
    this.bf.visible = env.dayAmt > .4 && env.rain < .2 && env.temp > 12;
    if (this.bf.visible) {
      const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
      this.bfs.forEach((b, i) => {
        b.p += dt; const T = b.p, a = b.a + T * .05 + Math.sin(T * .31) * .5, R = b.R + Math.sin(T * .23 + i) * 60, x = Math.cos(a) * R + Math.sin(T * 1.3) * 9, z = Math.sin(a) * R + Math.cos(T * 1.1) * 9 + 60, y = this.terrain.height(x, z) + b.h + Math.sin(T * 1.7) * 8 + Math.sin(T * 4.3) * 3;
        const yaw = Math.atan2(x - b.x, z - b.z); b.x = x; b.z = z; b.yaw = b.yaw === undefined ? yaw : b.yaw + Math.atan2(Math.sin(yaw - b.yaw), Math.cos(yaw - b.yaw)) * Math.min(1, dt * 4);
        e.set(-.25, b.yaw, Math.sin(T * 2.1) * .3, 'YXZ'); M.compose(new THREE.Vector3(x, y, z), q.setFromEuler(e), new THREE.Vector3(b.s, b.s, b.s)); this.bf.setMatrixAt(i, M);
      }); this.bf.instanceMatrix.needsUpdate = true;
    }
  }
}
