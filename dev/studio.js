import * as THREE from 'three';
import { G } from '../src/render/shared.js';
import { Atmosphere } from '../src/render/atmosphere.js';
import { Pipeline } from '../src/render/pipeline.js';
import { BeeRenderer } from '../src/bee/renderer.js';
const Q = { msaa: 4, aoScale: .5, dofTaps: 96, dofMax: 44, cloudW: 1024, beeHi: 1, fur: 1 };
const r = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), powerPreference: 'high-performance' });
r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.debug.checkShaderErrors = true;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 16 / 9, .1, 20000);
const sun = new THREE.DirectionalLight(0xffffff, 4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 200 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .01; scene.add(sun, sun.target);
const atm = new Atmosphere(r, scene, Q), pipe = new Pipeline(r, Q); pipe.haze = .3;
const ground = new THREE.Mesh(new THREE.CircleGeometry(4000, 64).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x6b7a45, roughness: .95 })); ground.receiveShadow = true; ground.position.y = -.62; scene.add(ground);
const bees = new BeeRenderer(scene, Q);
const mk = (caste, state, x, z, yaw, o = {}) => ({ caste, state, pos: new THREE.Vector3(x, 0, z), quat: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw), renderScale: 1, wear: .15, pollenLoad: 0, ...o });
window.S = { THREE, G, scene, cam, sun, atm, pipe, bees, mk, list: [], r, ground };
window.shot = async (name, { alt = .55, az = 2.2, pos = [3, 2, 5], at = [0, 0, 0], fov = 30, w = 1600, h = 900, steps = 30, ap = .1, dt = 1 / 60, exp = .5 } = {}) => {
  G.uSunDir.value.set(Math.cos(az) * Math.cos(alt), Math.sin(alt), Math.sin(az) * Math.cos(alt)); const t = Atmosphere.sunTransmittance(alt); G.uSunCol.value.setRGB(t[0] * 20, t[1] * 20, t[2] * 20);
  sun.color.copy(G.uSunCol.value).multiplyScalar(1 / 20); sun.intensity = 6; sun.position.copy(G.uSunDir.value).multiplyScalar(60);
  cam.fov = fov; cam.aspect = w / h; cam.position.set(...pos); cam.lookAt(...at); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); r.setPixelRatio(1); r.setSize(w, h, false); pipe.setSize(w, h);
  pipe.focus = cam.position.distanceTo(new THREE.Vector3(...at)); pipe.aperture = ap; pipe.exposure = exp;
  for (let i = 0; i < steps; i++) { G.uTime.value += dt; bees.begin(cam, dt, h); for (const b of S.list) bees.push(b); bees.end(); atm.envT = i ? 0 : 9; if (i < 2) atm.update(dt, { cloud: .3, rain: 0, night: 0, wind: .3 }); }
  pipe.render(scene, cam); const data = r.domElement.toDataURL('image/png');
  return (await (await fetch('/__shot', { method: 'POST', body: JSON.stringify({ name, data }) })).json()).ok;
};
window.ready = true;
