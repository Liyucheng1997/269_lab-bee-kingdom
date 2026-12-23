/* 开发用：一次性拍下各种场景，检查画面（在控制台 import('/dev/tour.js')） */
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export async function tour(which, w = 1600, h = 900) {
  const A = window.app, S = window.__shot; A.manual = true; A.director.stop(); document.body.classList.remove('intro'); const out = {};
  const look = (p, t, f = 34) => { A.camTween = null; A.camera.position.set(...p); A.controls.target.set(...t); A.camera.fov = f; };
  const time = (d, hr, o = {}) => { const e = A.env; e.dayOfYear = d; e.hour = hr; e.weather = o.weather || 'clear'; e.rain = o.rain || 0; e.cloud = o.cloud ?? .22; e.weatherTimer = 20; e._snap = true; e.computeSun(); A.flora.refresh(d); A.setSpeedUI(o.speed ?? 1); A.elapsed = 0; A.env.atmosphere._primed = false; };
  const near = f => A.colony.bees.filter(b => b.caste === 'worker' && !b.dead && !b.removed && f(b));
  const run = n => { for (let i = 0; i < n; i++) { A.env.advance(1 / 600); A.colony.update(1 / 24, 1 / 600); } };
  const T = {
    async feed() { time(118, 10); let b; for (let k = 0; k < 90 && !b; k++) { run(30); b = near(b => b.state === 'feed' && b.flower?.patch.spec.id !== 'apple')[0]; } out.feed = !!b; if (!b) return; b.feedTime = 99; look([b.pos.x + 5, b.pos.y + 4.4, b.pos.z + 6], b.pos.toArray()); out.sp = b.flower.patch.cn; A.apWant = .3; for (let k = 0; k < 3; k++) await S('t-feed', w, h, 20); await S('t-feed', w, h, 24); },
    async queen() { time(108, 11); const q = A.colony.queen; q.faceComb = 2; q.faceDir = 1; q.pos.set(3, 82, 0); q.pos.z = q.faceZ(); q.flying = false; if (q.cell >= 0) A.comb.reserved[q.cell] = -1; q.cell = -1; q.setState('idle'); run(170); q.faceComb = 2; q.faceDir = 1; q.flying = false; q.setState('idle'); q.pos.z = q.faceZ(); run(3); out.q = [q.faceComb, q.faceDir]; look([q.pos.x - 3, q.pos.y - 5, q.pos.z + 11], q.pos.toArray()); await S('t-queen', w, h, 1); for (let k = 0; k < 70; k++) A.pipe.final.uniforms.uFade.value = 1; await S('t-queen', w, h, 8); },
    async larva() { time(108, 11); const c = A.comb; let i = 0; for (let k = 0; k < c.total; k++) if (c.content[k] === 3 && c.nz[k] > 0 && c.pz[k] > 9 && c.broodT[k] > 6 && c.broodT[k] < 8.5 && Math.abs(c.px[k]) < 14) i = k; look([c.px[i] - 2.2, c.py[i] - 2, c.pz[i] + 9], [c.px[i], c.py[i], c.pz[i] + 1]); A.pipe.final.uniforms.uFade.value = 1; await S('t-larva', w, h, 6); },
    async sunset() { time(150, 19.0); look([190, 60, 260], [-20, 86, 0], 40); await S('t-sunset', w, h, 12); },
    async backlit() { time(150, 6.0); look([-210, 40, 60], [0, 76, 10], 36); await S('t-backlit', w, h, 12); },
    async night() { time(170, 23); look([150, 70, 240], [0, 84, 0], 40); await S('t-night', w, h, 30); },
    async rain() { time(120, 14, { weather: 'rain', rain: .9, cloud: .9 }); look([118, 100, 236], [4, 90, 0], 40); await S('t-rain', w, h, 60); },
    async autumn() { time(285, 15.5); look([118, 110, 236], [4, 96, 0], 44); await S('t-autumn', w, h, 14); },
    async winter() { time(12, 11, { cloud: .5 }); look([118, 110, 236], [4, 96, 0], 44); await S('t-winter', w, h, 14); },
    async summer() { time(205, 9); const p = A.flora.patches.find(p => p.spec.id === 'sunflower'); look([p.center.x + 60, p.center.y + 70, p.center.z + 190], [p.center.x, p.center.y + 62, p.center.z], 40); await S('t-sun', w, h, 10); const l = A.flora.patches.find(p => p.spec.id === 'lavender'); look([l.center.x + 90, l.center.y + 42, l.center.z + 90], [l.center.x, l.center.y + 24, l.center.z], 40); await S('t-lav', w, h, 10); },
    async pond() { time(150, 17.6); look([760, 40, 1420], [420, 0, 960], 44); await S('t-pond', w, h, 10); },
    async sky() { time(150, 15, { cloud: .4 }); look([120, 60, 360], [0, 190, -300], 60); await S('t-sky', w, h, 10); },
    async swarm() { time(150, 11); A.colony.swarmState = 'none'; A.colony.doSwarm(); for (let k = 0; k < 16; k++) run(40); const c = A.colony.swarmAnchor; look([c.x - 42, c.y - 14, c.z + 52], [c.x, c.y - 12, c.z]); A.pipe.final.uniforms.uFade.value = 1; await S('t-swarm', w, h, 8); out.sw = near(b => b.state === 'swarm').map(b => b._swarmPhase).reduce((a, x) => (a[x] = (a[x] || 0) + 1, a), {}); },
    async hornet() { time(118, 11); A.colony.spawnThreat(); for (let k = 0; k < 8; k++) run(24); const t = A.colony.threat; A.hornet.pos.copy(t.pos); look([t.pos.x + 9, t.pos.y + 4, t.pos.z + 13], t.pos.toArray()); A.pipe.final.uniforms.uFade.value = 1; await S('t-hornet', w, h, 3); },
    async rape() { time(110, 9); const p = A.flora.patches[0]; look([p.center.x - 60, p.center.y + 52, p.center.z + 70], [p.center.x + 10, p.center.y + 30, p.center.z], 40); await S('t-rape', w, h, 10); }
  };
  for (const k of which) await T[k](); return out;
}
