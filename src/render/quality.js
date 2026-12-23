/* 画质档位：按显卡粗略判断默认档，运行中再按 GPU 耗时微调内部分辨率 */
export const PRESETS = {
  ultra:  { cn: '极致', msaa: 4, aoScale: .5, dofTaps: 96, dofMax: 46, cloudW: 2048, beeHi: 1, fur: 1, grass: 1, grassShadow: true, foliage: 1, wild: 1, shadow: 4096, maxPx: 4.2e6, min: .6 },
  high:   { cn: '高',   msaa: 4, aoScale: .5, dofTaps: 72, dofMax: 40, cloudW: 2048, beeHi: .7, fur: .75, grass: .7, grassShadow: false, foliage: .85, wild: .85, shadow: 4096, maxPx: 2.6e6, min: .55 },
  medium: { cn: '中',   msaa: 2, aoScale: .5, dofTaps: 48, dofMax: 30, cloudW: 1024, beeHi: .4, fur: .5, grass: .4, grassShadow: false, foliage: .6, wild: .6, shadow: 2048, maxPx: 1.6e6, min: .5 },
  low:    { cn: '低',   msaa: 0, aoScale: .4, dofTaps: 32, dofMax: 20, cloudW: 1024, beeHi: .25, fur: .3, grass: .2, grassShadow: false, foliage: .4, wild: .4, shadow: 1024, maxPx: .9e6, min: .5 }
};
export function pickQuality(gl) {
  const saved = localStorage.getItem('bee-quality');
  if (saved && PRESETS[saved]) return saved;
  const ext = gl.getExtension('WEBGL_debug_renderer_info'), n = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : '';
  if (/RTX\s*(30[89]|40[789]|50[789])0|RX\s*(69|79|90)\d0|M[1-9]\s*(Max|Ultra)/i.test(n)) return 'ultra';
  if (/RTX|RX\s*[67]\d{3}|GTX\s*1[068]\d0|Arc|M[1-9]\s*Pro/i.test(n)) return 'high';
  if (/SwiftShader|llvmpipe|Basic Render/i.test(n)) return 'low';
  return 'medium';
}
