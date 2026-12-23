/* 无画面长跑：检验蜂群能否稳定存续（重写表现层不应改坏生态平衡） */
import { Colony } from '../src/sim/colony.js'; import { Comb } from '../src/hive/comb.js'; import { HiveBody } from '../src/hive/hive.js'; import { Flora, seedDefaultPatches } from '../src/world/flora.js'; import { Environment } from '../src/world/environment.js'; import { DanceViz } from '../src/sim/dance.js';
// 用法：node dev/simtest.mjs [天数] [倍速] [起始日]；最多跑 50 秒就收工
const days = +process.argv[2] || 60, t0 = Date.now(), env = new Environment(null), flora = new Flora(null); if (process.argv[4]) env.dayOfYear = +process.argv[4]; const start = env.dayOfYear; seedDefaultPatches(flora); flora.refresh(env.dayOfYear);
const c = new Colony({ scene: null, comb: new Comb(null), hive: new HiveBody(null), flora, env, danceViz: new DanceViz(null) }); let logs = []; c.onLog = e => logs.push(e); c.seed(300, 18);
const speed = +process.argv[3] || 240, dt = 1 / 10, sh = dt * speed / 60, v = dt * Math.min(6, speed / 10), n = Math.ceil(v / .1); let last = 0;
for (let t = 0; env.totalDays < days && Date.now() - t0 < 50000; t++) { env.advance(sh); env.computeSun(); env.computeTemp(); flora.refresh(env.dayOfYear); flora.secrete(sh, env); for (let i = 0; i < n; i++) c.update(v / n, sh / n);
  if (env.totalDays >= last + 10) { last = env.totalDays; console.log('day', last, 'T', env.temp.toFixed(0), 'pop', c.countCaste('worker'), 'drone', c.countCaste('drone'), 'q', !!c.queen, 'honey', c.honey.toFixed(0), 'pollen', c.pollen.toFixed(1), 'built', (c.combBuilt ?? 0).toFixed(2), 'crowd', (c.crowding ?? 0).toFixed(2), JSON.stringify(c.broodCounts), 'swarm', c.stats.swarms); } }
console.log(logs.filter(l => l.cls === 'big').slice(-12).map(l => l.t + ' ' + l.msg).join('\n'));
let nan = 0; for (const b of c.bees) if (!isFinite(b.pos.x + b.pos.y + b.pos.z)) nan++; console.log('start', start, 'ran', env.totalDays, 'days in', ((Date.now() - t0) / 1000).toFixed(0) + 's', 'nan', nan, 'bees', c.bees.length);
