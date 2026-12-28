// Локальный сервер: node tools/server.js  (адрес для телефона печатается в окне)
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const root = path.join(__dirname, '..'), port = Number(process.env.PORT) || 5173, lan = process.argv.includes('--lan');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json' };
http.createServer((req, res) => {
  let p; try { p = decodeURIComponent(req.url.split('?')[0]); } catch { res.writeHead(400).end(); return; }
  if (p.includes('\0')) { res.writeHead(400).end(); return; }
  const file = path.normalize(path.join(root, p === '/' ? 'index.html' : p)), type = types[path.extname(file)];
  if (!file.startsWith(root + path.sep) || !type) { res.writeHead(404).end(); return; }
  fs.readFile(file, (err, data) => err ? res.writeHead(404).end() : res.writeHead(200, { 'Content-Type': type + (type.startsWith('image/png') ? '' : '; charset=utf-8'), 'Cache-Control': 'no-cache' }).end(data));
}).on('error', e => {
  console.log(e.code === 'EADDRINUSE' ? `Сервер уже запущен в другом окне: http://localhost:${port}` : 'Сервер не запустился: ' + e.message);
  process.exit(1);
}).listen(port, lan ? '0.0.0.0' : '127.0.0.1', () => {
  console.log(`На этом компьютере: http://localhost:${port}`);
  if (lan) for (const a of Object.values(os.networkInterfaces()).flat()) if (a.family === 'IPv4' && !a.internal) console.log(`На телефоне (та же сеть Wi-Fi): http://${a.address}:${port}`);
});
