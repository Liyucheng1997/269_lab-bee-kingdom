/* ============================================================
 * 声音：全部用 WebAudio 现场合成，没有任何音频文件
 *   风 / 雨 / 鸟 / 虫鸣、蜂箱的低频嗡鸣、掠过耳边的翅音（带多普勒）、
 *   以及一段会随昼夜变换和声的生成式配乐
 * ============================================================ */
import { clamp, lerp } from '../core/util.js';

export class Audio {
  constructor() { this.on = false; this.vol = +(localStorage.getItem('bee-vol') ?? .7); }
  start() {
    if (this.ctx) { this.ctx.resume(); return; }
    const c = this.ctx = new (window.AudioContext || window.webkitAudioContext)(); this.on = true;
    this.master = c.createGain(); this.master.gain.value = 0; const comp = c.createDynamicsCompressor(); this.master.connect(comp).connect(c.destination);
    this.master.gain.linearRampToValueAtTime(this.vol, c.currentTime + 2.5);
    const nb = c.createBuffer(1, c.sampleRate * 4, c.sampleRate), d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; this.nb = nb;
    // 混响：指数衰减噪声脉冲
    const ir = c.createBuffer(2, c.sampleRate * 3.4, c.sampleRate); for (let k = 0; k < 2; k++) { const x = ir.getChannelData(k); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / x.length, 3.2); }
    this.rev = c.createConvolver(); this.rev.buffer = ir; const rg = c.createGain(); rg.gain.value = .55; this.rev.connect(rg).connect(this.master);
    this.wind = this._noise('lowpass', 420, .4); this.wind2 = this._noise('bandpass', 1400, .7); this.rain = this._noise('highpass', 2600, .3); this.rain2 = this._noise('lowpass', 700, .4);
    /* 蜂箱嗡鸣：一群略微失谐的翅音 */
    this.hum = c.createGain(); this.hum.gain.value = 0; const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 620; this.hum.connect(lp).connect(this.master);
    for (let i = 0; i < 9; i++) { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 188 + Math.random() * 74; const g = c.createGain(); g.gain.value = .05; const l = c.createOscillator(); l.frequency.value = .2 + Math.random() * 1.4; const lg = c.createGain(); lg.gain.value = 4 + Math.random() * 5; l.connect(lg).connect(o.frequency); l.start(); o.connect(g).connect(this.hum); o.start(); }
    /* 近处的蜜蜂：四个声部轮流分给最近的飞行者 */
    this.voices = Array.from({ length: 4 }, () => { const o = c.createOscillator(), o2 = c.createOscillator(); o.type = 'sawtooth'; o2.type = 'triangle'; const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 520; f.Q.value = .6; const g = c.createGain(); g.gain.value = 0; const p = c.createStereoPanner(); o.connect(f); o2.connect(f); f.connect(g).connect(p).connect(this.master); o.start(); o2.start(); return { o, o2, g, p, f }; });
    this.nextBird = 2; this.nextNote = 1; this.t = 0; this.step = 0;
  }
  _noise(type, f, q) { const c = this.ctx, s = c.createBufferSource(); s.buffer = this.nb; s.loop = true; s.loopStart = Math.random() * 2; const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(b).connect(g).connect(this.master); s.start(0, Math.random() * 3); return { g, b }; }
  setVolume(v) { this.vol = v; localStorage.setItem('bee-vol', v); if (this.master) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, .1); }
  _set(p, v, k = .25) { p.setTargetAtTime(v, this.ctx.currentTime, k); }
  _chirp(night) {
    const c = this.ctx, t = c.currentTime, g = c.createGain(), p = c.createStereoPanner(), o = c.createOscillator(); p.pan.value = Math.random() * 1.6 - .8; o.connect(g).connect(p); p.connect(this.master); p.connect(this.rev); g.gain.value = 0;
    if (night) { o.frequency.value = 4100 + Math.random() * 500; const n = 3 + (Math.random() * 3 | 0); for (let i = 0; i < n; i++) { const a = t + i * .062; g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(.010, a + .012); g.gain.linearRampToValueAtTime(0, a + .042); } o.start(t); o.stop(t + n * .062 + .1); return; }
    const n = 2 + (Math.random() * 6 | 0), base = 2300 + Math.random() * 2100, kind = Math.random(); let a = t; const v = .008 + Math.random() * .020;
    for (let i = 0; i < n; i++) { const L = .05 + Math.random() * .10, f = base * (1 + (Math.random() - .5) * .35); o.frequency.setValueAtTime(f, a); o.frequency.exponentialRampToValueAtTime(f * (kind < .5 ? 1.35 : .72), a + L); g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(v, a + L * .25); g.gain.linearRampToValueAtTime(0, a + L); a += L + .03 + Math.random() * .06; }
    o.start(t); o.stop(a + .1);
  }
  _pluck(f, v, dur = 3.2, pan = 0) { const c = this.ctx, t = c.currentTime, p = c.createStereoPanner(); p.pan.value = pan; p.connect(this.master); p.connect(this.rev); for (const [m, a, d] of [[1, 1, 1], [2.001, .32, .55], [3.98, .12, .22]]) { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f * m; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * a, t + .006); g.gain.exponentialRampToValueAtTime(.00008, t + dur * d); o.connect(g).connect(p); o.start(t); o.stop(t + dur * d + .05); } }
  _pad(fs, dur, v) { const c = this.ctx, t = c.currentTime, lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900; lp.connect(this.rev); lp.connect(this.master); for (const f of fs) for (const dt of [-4, 4]) { const o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.value = f; o.detune.value = dt; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + dur * .4); g.gain.linearRampToValueAtTime(0, t + dur * 1.15); o.connect(g).connect(lp); o.start(t); o.stop(t + dur * 1.2); } }
  /** 一次性音效 */
  fx(name) {
    if (!this.ctx) return; const N = { sip: [[880, .05], [1174, .04]], land: [[392, .05]], full: [[659, .06], [784, .06], [988, .07]], hive: [[523, .07], [659, .06], [784, .06], [1046, .06]], ui: [[1318, .018]], bad: [[220, .08], [207, .07]] }[name] || []; N.forEach(([f, v], i) => setTimeout(() => this._pluck(f, v, name === 'ui' ? .3 : 1.4), i * 85));
  }
  update(dt, s) {
    if (!this.ctx || this.ctx.state !== 'running') return; this.t += dt; const { cam, env, bees, hivePos, pop, player, speed } = s;
    const alt = clamp(cam.position.y / 600, 0, 1);
    this._set(this.wind.g.gain, .05 + env.wind * .10 + alt * .08); this._set(this.wind.b.frequency, 260 + env.wind * 420 + 90 * Math.sin(this.t * .37)); this._set(this.wind2.g.gain, .004 + env.wind * .012 + (player ? clamp(player.speed / 260, 0, 1) * .05 : 0));
    this._set(this.rain.g.gain, env.rain * .07); this._set(this.rain2.g.gain, env.rain * .16);
    const dh = cam.position.distanceTo(hivePos); this._set(this.hum.gain, speed > 0 ? clamp(pop / 300, .1, 1.6) * .42 / (1 + Math.pow(dh / 55, 1.7)) : 0);
    // 最近的飞行蜜蜂
    const near = []; for (const b of bees) { if (!b.flying || b.removed || b.dead) continue; const d = b.pos.distanceTo(cam.position); if (d < 90) near.push([d, b]); } near.sort((a, b) => a[0] - b[0]);
    const m = cam.matrixWorldInverse.elements;
    this.voices.forEach((v, i) => {
      const n = speed > 0 ? near[i] : null; if (!n) { this._set(v.g.gain, 0, .12); return; } const [d, b] = n; const x = (m[0] * b.pos.x + m[4] * b.pos.y + m[8] * b.pos.z + m[12]) / Math.max(2, d);
      const rv = v.b === b ? clamp((v.d - d) / Math.max(dt, .001) / 900, -.25, .25) : 0; v.b = b; v.d = d; const f = (b.caste === 'drone' ? 190 : b.caste === 'hornet' ? 118 : 232) * (.96 + (b.phase || 0) / 80) * (1 + rv) * (b.piloted ? .92 + clamp((player?.speed || 0) / 600, 0, .25) : 1);
      this._set(v.o.frequency, f, .05); this._set(v.o2.frequency, f * 2.01, .05); this._set(v.p.pan, clamp(x, -.9, .9), .06); this._set(v.g.gain, (b.piloted ? .030 : .10) / (1 + d * d / 90), .08);
    });
    this.nextBird -= dt; if (this.nextBird < 0) { if (env.night > .6 && env.temp > 11) { this._chirp(true); this.nextBird = .25 + Math.random() * .8; } else if (env.dayAmt > .3 && env.rain < .3 && env.temp > 3) { this._chirp(false); this.nextBird = 1.2 + Math.random() * 5; } else this.nextBird = 2; }
    this.nextNote -= dt; if (this.nextNote < 0) {
      const day = env.night < .5, CH = day ? [[0, 7, 16, 23], [-3, 4, 12, 19], [5, 12, 16, 21], [-5, 7, 14, 17]] : [[-3, 4, 12, 16], [-7, 5, 9, 16], [0, 7, 14, 16], [-5, 2, 11, 14]], ch = CH[Math.floor(this.step / 8) % 4], F = n => 174.61 * Math.pow(2, n / 12);
      if (this.step % 8 === 0) this._pad([F(ch[0] - 12), F(ch[0]), F(ch[1]), F(ch[2])], 8.2, .0085);
      if (Math.random() < (day ? .72 : .45)) this._pluck(F(ch[Math.random() * 4 | 0] + (Math.random() < .4 ? 12 : 0)) * 2, .016 + Math.random() * .014, 3.4, Math.random() * 1.2 - .6);
      this.step++; this.nextNote = lerp(.95, 1.05, Math.random());
    }
  }
}
