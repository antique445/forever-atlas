// Opens a hidden Chrome, lets it paint the jobs on the graphics card and saves what it sends back.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { spawn } from 'node:child_process';
const dir = import.meta.dirname;
export const read = f => fs.readFileSync(path.join(dir, f), 'utf8');
export const run = (jobs, out, page = 'page.html') => new Promise(done => {
  fs.mkdirSync(out, { recursive: true });
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'fa-art-')); let br;
  const srv = http.createServer((q, r) => {
    if (q.method === 'GET') { r.end(q.url === '/jobs' ? JSON.stringify(jobs) : q.url.startsWith('/img/') ? fs.readFileSync(path.join(out, path.basename(q.url) + '.webp')) : read(page)); return; }
    const b = []; q.on('data', x => b.push(x)).on('end', () => { r.end(); const d = Buffer.concat(b);
      if (q.url.startsWith('/img/')) fs.writeFileSync(path.join(out, path.basename(q.url) + '.webp'), d); else if (q.url === '/log') console.log(d.toString()); else if (q.url === '/done') { br.kill(); srv.close(); setTimeout(() => { try { fs.rmSync(prof, { recursive: true, force: true }); } catch {} done(); }, 400); } });
  }).listen(0, '127.0.0.1', () => {
    br = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--no-first-run', '--disable-background-timer-throttling', '--ignore-gpu-blocklist', '--use-angle=' + (process.env.ANGLE || 'vulkan'), '--user-data-dir=' + prof, 'http://127.0.0.1:' + srv.address().port + '/'], { stdio: 'ignore' });
  });
});
