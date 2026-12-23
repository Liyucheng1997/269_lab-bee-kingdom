/* 木料：倒圆角的板材 + 程序化木纹（年轮、导管、节疤、风化） */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { patch } from '../render/shared.js';

let SEED = 1;
/** 一块板：木纹沿最长边走，尺寸带一点手工误差 */
export function plank(w, h, d, pos, seed = 0, rot = [0, 0, 0], round = .28) {
  const g = new RoundedBoxGeometry(w, h, d, 3, Math.min(round, w * .3, h * .3, d * .3)), p = g.attributes.position, n = p.count, A = new Float32Array(n * 4), s = (seed * 7.31 + SEED++ * 3.17) % 97;
  const ax = w >= h && w >= d ? 0 : h >= d ? 1 : 2, o = [[0, 1, 2], [1, 0, 2], [2, 0, 1]][ax];
  for (let i = 0; i < n; i++) { const c = [p.getX(i), p.getY(i), p.getZ(i)]; A[i * 4] = c[o[0]]; A[i * 4 + 1] = c[o[1]]; A[i * 4 + 2] = c[o[2]]; A[i * 4 + 3] = s; }
  g.setAttribute('aG', new THREE.BufferAttribute(A, 4)); g.deleteAttribute('uv');
  g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...pos), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), new THREE.Vector3(1, 1, 1)));
  return g;
}
export const mergePlanks = list => mergeGeometries(list.map(g => g.index ? g.toNonIndexed() : g), false);

export function woodMaterial({ a = 0x5a3a1e, b = 0xb98a54, age = .4, wax = 0, moss = 0 } = {}) {
  const m = new THREE.MeshStandardMaterial({ roughness: .78, metalness: 0, envMapIntensity: .8 });
  patch(m, {
    uniforms: { uA: { value: new THREE.Color(a) }, uB: { value: new THREE.Color(b) } },
    vPars: 'attribute vec4 aG; varying vec4 vG;', vMain: 'vG=aG;', fPars: 'varying vec4 vG; uniform vec3 uA,uB; uniform float uSnow,uWet;',
    fColor: /* glsl */`
      vec3 q=vec3(vG.x*.035+vG.w*1.7,vG.y,vG.z); float warp=fbm3(vec3(vG.x*.05+vG.w,vG.yz*.22))*3.4;
      vec2 kc=vec2(fract(vG.w*.37)*30.-15.,fract(vG.w*.73)*5.-2.5); float kd=length((vec2(vG.x,vG.y)-kc)*vec2(.55,1.)); float knot=exp(-kd*kd*.55); warp+=knot*3.2;
      float ring=(length(vec2(vG.y+fract(vG.w*.19)*14.-7.,vG.z+6.+fract(vG.w*.31)*7.))*1.15+warp); float gr=pow(abs(sin(ring*2.6)),1.6); float fw=length(fwidth(vG.yz)); float k1=1.-smoothstep(.05,.14,fw),k2=1.-smoothstep(.012,.045,fw); float fib=mix(.5,vn2(vec2(vG.x*.9,(vG.y+vG.z)*7.)+vG.w)*.6+vn2(vec2(vG.x*2.6,(vG.y+vG.z)*13.)+vG.w)*.4,k1),fine=mix(.5,vn2(vec2(vG.x*4.5,(vG.y+vG.z)*30.)+vG.w),k2); float crack=smoothstep(.80,.93,vn2(vec2(vG.x*.16,(vG.y+vG.z)*3.1)+vG.w*3.))*k1;
      float tone=clamp(gr*.55+fib*.45,0.,1.); vec3 c=mix(uA,uB,tone); c*=.80+.35*fract(vG.w*.613); c=mix(c,uA*.35,smoothstep(.55,.95,knot)); c*=.80+.38*fine; c*=1.-crack*.62;
      float weather=fbm3(vW*.09+vG.w)*${age.toFixed(2)}*1.6; c=mix(c,vec3(.27,.255,.235)*(.6+.7*fib),clamp(weather-.12,0.,.8));
      vec3 wn=normalize((vec4(vNormal,0.)*viewMatrix).xyz);
      ${moss ? 'float ms=smoothstep(.50,.72,fbm3(vW*.16)+wn.y*.12-.05); c=mix(c,vec3(.075,.105,.022)*(.6+1.*vnf(vW*2.4)),ms);' : 'float ms=0.;'}
      c*=1.-uWet*.35*smoothstep(-.2,.5,wn.y); c=mix(c,vec3(.80,.85,.92),smoothstep(.45,.8,wn.y+(fine-.5)*.3)*uSnow*${wax ? '0.' : '1.'}); diffuseColor.rgb=c;`,
    fRough: `roughnessFactor=mix(${wax ? '.62' : '.84'},.60,tone); roughnessFactor=mix(roughnessFactor,.30,uWet*.6);`,
    fNormal: `normal=bumpN(normal,-vViewPosition,(fib*.055+fine*.028+gr*.05-crack*.10-smoothstep(.6,1.,knot)*.08)+ms*vnf(vW*3.)*.35,1.);`
  });
  return m;
}
