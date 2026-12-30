// Renders the scenes: node art-src/render.mjs [--draft] [--out folder] [names...]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { spawn } from 'node:child_process';
import { scenes } from './scenes.mjs';
const dir = import.meta.dirname, a = process.argv.slice(2), draft = a.includes('--draft'), oi = a.indexOf('--out');
const out = oi >= 0 ? a[oi + 1] : path.join(dir, '..', 'img'), names = a.filter((x, i) => !x.startsWith('--') && (oi < 0 || i !== oi + 1));
const read = f => fs.readFileSync(path.join(dir, f), 'utf8');
const jobs = Object.entries(scenes).filter(([n]) => !names.length || names.includes(n)).map(([name, s]) => {
  const [w, h] = s.size || [1600, 760], k = draft ? .32 : 1;
  const defs = Object.entries(s.set).map(([k, v]) => `#define ${k} ${v}`).join('\n');
  const lib = read('lib.glsl'), cut = lib.indexOf('\n') + 1;
  return { name, w: Math.round(w * k), h: Math.round(h * k), ss: draft ? 1 : 2, thumb: !draft && s.kind !== 'tile' && !s.size, q: s.q || .8, src: lib.slice(0, cut) + defs + '\n' + lib.slice(cut).replace('#define sat', (s.pre || '').replace(/^/, '') + '\n#define sat') + (s.kind === "hall" || s.kind === "tile" ? "" : read("lit.glsl")) + read(s.kind + '.glsl') };
});
fs.mkdirSync(out, { recursive: true });
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'fa-art-')); let br;
const srv = http.createServer((q, r) => {
  if (q.method === 'GET') { r.end(q.url === '/jobs' ? JSON.stringify(jobs) : read('page.html')); return; }
  const b = []; q.on('data', x => b.push(x)).on('end', () => { r.end(); const d = Buffer.concat(b);
    if (q.url.startsWith('/img/')) fs.writeFileSync(path.join(out, path.basename(q.url) + '.webp'), d); else if (q.url === '/log') console.log(d.toString()); else if (q.url === '/done') { br.kill(); srv.close(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch {} process.exit(); }, 400); } });
}).listen(0, '127.0.0.1', () => {
  br = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--no-first-run', '--disable-background-timer-throttling', '--ignore-gpu-blocklist', '--use-angle=' + (process.env.ANGLE || 'vulkan'), '--user-data-dir=' + prof, 'http://127.0.0.1:' + srv.address().port + '/'], { stdio: 'ignore' });
});
