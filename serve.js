// Tiny local server for the site. Start it with start.cmd or: node serve.js
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = Number(process.env.PORT) || 4173;
const TYPE = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  let name;
  try { name = decodeURIComponent(req.url.split('?')[0]).replace(/\/$/, '/index.html'); } catch { res.writeHead(400); return res.end(); }
  const file = path.join(__dirname, path.normalize(name));
  if (!file.startsWith(__dirname + path.sep) || file.includes(path.sep + '.')) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': TYPE[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(data);
  });
});
server.on('error', e => { console.log(e.code === 'EADDRINUSE' ? `The site is already running: http://localhost:${PORT}` : e.message); process.exit(1); });
server.listen(PORT, '127.0.0.1', () => console.log(`Forever Atlas is running: http://localhost:${PORT}  (close this window to stop it)`));
