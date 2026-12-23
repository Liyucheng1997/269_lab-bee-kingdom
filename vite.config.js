import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

/**
 * 开发期截图中间件：页面把 canvas 的 dataURL POST 过来，写成 PNG 落盘，
 * 方便在没有可视预览窗口的环境下检查渲染结果。仅在 dev 模式下挂载。
 */
function devShot() {
  return {
    name: 'dev-shot',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__shot', (req, res) => {
        if (req.method !== 'POST') { res.statusCode = 405; res.end(); return; }
        let body = '';
        req.on('data', c => (body += c));
        req.on('end', () => {
          try {
            const { name = 'shot', data } = JSON.parse(body);
            // 文件名只保留安全字符，避免 ../ 之类的路径穿越写到项目之外
            const safe = String(name).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) || 'shot';
            const b64 = String(data).replace(/^data:image\/png;base64,/, '');
            const dir = path.resolve(process.cwd(), '.shots');
            fs.mkdirSync(dir, { recursive: true });
            const file = path.join(dir, `${safe}.png`);
            fs.writeFileSync(file, Buffer.from(b64, 'base64'));
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ ok: true, file, bytes: b64.length }));
          } catch (e) {
            res.statusCode = 500;
            res.end(JSON.stringify({ ok: false, error: String(e) }));
          }
        });
      });
    }
  };
}

export default defineConfig({
  base: './',
  plugins: [devShot()],
  server: {
    port: Number(process.env.PORT) || 5173,
    strictPort: !!process.env.PORT,
    host: 'localhost',
    open: false
  },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 1500
  }
});
