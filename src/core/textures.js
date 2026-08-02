/* ============================================================
 * 程序化贴图（全部用 Canvas 现场绘制，不依赖外部资源）
 * ============================================================ */
import * as THREE from 'three';
import { fbm2D, valueNoise2D, clamp } from './util.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function toTexture(canvas, { repeat = 1, srgb = true, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = aniso;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

/* ---------- 蜂翅：翅脉 + 翅室 ---------- */
export function makeWingTextures() {
  const W = 512, H = 256;
  const canvas = makeCanvas(W, H);
  const g = canvas.getContext('2d');
  g.clearRect(0, 0, W, H);

  // 翅膜：极淡的珠光，带轻微彩虹干涉色
  const grad = g.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0.0, 'rgba(226,236,246,0.30)');
  grad.addColorStop(0.35, 'rgba(240,232,246,0.20)');
  grad.addColorStop(0.6, 'rgba(226,246,240,0.22)');
  grad.addColorStop(1.0, 'rgba(238,240,248,0.34)');
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);

  // 纵脉（前缘脉最粗）
  const vein = (pts, w, alpha) => {
    g.beginPath();
    g.moveTo(pts[0][0] * W, pts[0][1] * H);
    for (let i = 1; i < pts.length - 1; i++) {
      const xc = (pts[i][0] + pts[i + 1][0]) / 2 * W;
      const yc = (pts[i][1] + pts[i + 1][1]) / 2 * H;
      g.quadraticCurveTo(pts[i][0] * W, pts[i][1] * H, xc, yc);
    }
    const last = pts[pts.length - 1];
    g.lineTo(last[0] * W, last[1] * H);
    g.strokeStyle = `rgba(120,96,64,${alpha})`;
    g.lineWidth = w;
    g.lineCap = 'round';
    g.stroke();
  };

  vein([[0.02, 0.42], [0.3, 0.20], [0.62, 0.12], [0.9, 0.16]], 5.0, 0.72);   // 前缘脉 C
  vein([[0.03, 0.50], [0.32, 0.36], [0.66, 0.30], [0.94, 0.30]], 3.0, 0.55); // 径脉 R
  vein([[0.03, 0.56], [0.30, 0.54], [0.60, 0.52], [0.86, 0.50]], 2.6, 0.5);  // 中脉 M
  vein([[0.04, 0.62], [0.28, 0.70], [0.55, 0.74], [0.78, 0.72]], 2.4, 0.45); // 肘脉 Cu
  vein([[0.04, 0.68], [0.20, 0.82], [0.38, 0.88]], 2.0, 0.4);                // 臀脉 A
  // 横脉，划分出翅室
  const cross = [
    [[0.30, 0.21], [0.31, 0.36]], [[0.44, 0.16], [0.46, 0.33]],
    [[0.58, 0.13], [0.60, 0.31]], [[0.72, 0.13], [0.74, 0.31]],
    [[0.33, 0.36], [0.31, 0.54]], [[0.50, 0.32], [0.49, 0.53]],
    [[0.66, 0.30], [0.65, 0.52]], [[0.34, 0.55], [0.32, 0.71]],
    [[0.52, 0.53], [0.51, 0.73]], [[0.68, 0.52], [0.66, 0.70]],
    [[0.20, 0.52], [0.19, 0.70]], [[0.19, 0.71], [0.30, 0.84]]
  ];
  for (const c of cross) vein(c, 1.7, 0.36);

  // 翅痣（前缘中部的深色小斑）
  g.beginPath();
  g.ellipse(0.70 * W, 0.155 * H, 0.035 * W, 0.022 * H, -0.1, 0, Math.PI * 2);
  g.fillStyle = 'rgba(120,90,52,0.55)';
  g.fill();

  // 细密的翅毛（边缘）
  g.strokeStyle = 'rgba(140,115,80,0.28)';
  g.lineWidth = 1;
  for (let i = 0; i < 90; i++) {
    const t = i / 90;
    const x = (0.06 + t * 0.88) * W;
    const y = (0.12 + Math.sin(t * Math.PI) * 0.02) * H;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + 1.5, y - 4); g.stroke();
  }

  return toTexture(canvas, { repeat: 1 });
}

/* ---------- 绒毛法线/粗糙度：给胸部一层毛茸茸的质感 ---------- */
export function makeFuzzTexture(size = 256, density = 1.0) {
  const c = makeCanvas(size, size);
  const g = c.getContext('2d');
  g.fillStyle = '#808080';
  g.fillRect(0, 0, size, size);
  const n = Math.floor(2600 * density);
  for (let i = 0; i < n; i++) {
    const x = Math.random() * size, y = Math.random() * size;
    const len = 3 + Math.random() * 7;
    const a = Math.random() * Math.PI * 2;
    const bright = Math.random() < 0.5;
    g.strokeStyle = bright ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.35)';
    g.lineWidth = 0.8 + Math.random();
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    g.stroke();
  }
  return toTexture(c, { repeat: 1, srgb: false });
}

/* ---------- 地面：草地混色 ---------- */
export function makeGroundTexture(size = 512) {
  const c = makeCanvas(size, size);
  const g = c.getContext('2d');
  const img = g.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n = fbm2D(x / 26, y / 26, 4, 11);
      const n2 = valueNoise2D(x / 5.5, y / 5.5, 91);
      const t = clamp(n * 0.78 + n2 * 0.32, 0, 1);
      const i = (y * size + x) * 4;
      img.data[i] = 62 + t * 78;
      img.data[i + 1] = 92 + t * 74;
      img.data[i + 2] = 40 + t * 44;
      img.data[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  // 零星的枯草与土色斑
  for (let i = 0; i < 240; i++) {
    const x = Math.random() * size, y = Math.random() * size;
    g.fillStyle = `rgba(${140 + Math.random() * 40},${125 + Math.random() * 30},${70 + Math.random() * 30},${0.06 + Math.random() * 0.12})`;
    g.beginPath();
    g.ellipse(x, y, 4 + Math.random() * 22, 3 + Math.random() * 14, Math.random() * 3, 0, Math.PI * 2);
    g.fill();
  }
  return toTexture(c, { repeat: 26 });
}

/* ---------- 蜂蜡：巢脾表面的细腻纹理 ---------- */
export function makeWaxTexture(size = 256) {
  const c = makeCanvas(size, size);
  const g = c.getContext('2d');
  const img = g.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n = fbm2D(x / 14, y / 14, 3, 41);
      const i = (y * size + x) * 4;
      const v = 205 + n * 50;
      img.data[i] = v; img.data[i + 1] = v * 0.9; img.data[i + 2] = v * 0.68; img.data[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  return toTexture(c, { repeat: 3 });
}

/* ---------- 径向光晕（用于信息素、舞蹈轨迹、太阳光晕） ---------- */
export function makeGlowTexture(size = 128, inner = 'rgba(255,225,160,1)', outer = 'rgba(255,190,80,0)') {
  const c = makeCanvas(size, size);
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.35, inner.replace(/,1\)$/, ',0.55)'));
  grad.addColorStop(1, outer);
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return toTexture(c);
}

/* ---------- 花瓣：带脉络与蜜导 ---------- */
export function makePetalTexture(size = 128) {
  const c = makeCanvas(size, size);
  const g = c.getContext('2d');
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, size, size);
  g.strokeStyle = 'rgba(180,150,90,0.22)';
  g.lineWidth = 1.2;
  for (let i = 0; i < 9; i++) {
    g.beginPath();
    g.moveTo(size * 0.5, size);
    g.quadraticCurveTo(size * (0.5 + (i - 4) * 0.06), size * 0.5, size * (0.5 + (i - 4) * 0.11), 0);
    g.stroke();
  }
  const grad = g.createLinearGradient(0, size, 0, 0);
  grad.addColorStop(0, 'rgba(255,240,190,0.85)');
  grad.addColorStop(0.45, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return toTexture(c);
}

/* ---------- 天空：随时间变化的渐变贴图 ---------- */
export function makeSkyCanvas() {
  const c = makeCanvas(4, 256);
  return { canvas: c, ctx: c.getContext('2d'), texture: toTexture(c, { repeat: 1 }) };
}
