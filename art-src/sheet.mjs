// Contact sheet of a folder of pictures: node art-src/sheet.mjs <folder> <out.png> [names...]
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { execFileSync } from 'node:child_process'; import { pathToFileURL } from 'node:url';
const [dir, out, ...n] = process.argv.slice(2), l = (n.length ? n : fs.readdirSync(dir).filter(x => x.endsWith('.webp')).map(x => x.slice(0, -5)));
const h = path.join(dir, 'sheet.html'), p = fs.mkdtempSync(path.join(os.tmpdir(), 'fa-sheet-'));
fs.writeFileSync(h, `<body style="margin:0;background:#000;display:grid;grid-template-columns:repeat(3,1fr);gap:4px;font:14px sans-serif;color:#fff">${l.map(x => `<div style="position:relative"><img src="${pathToFileURL(path.join(dir, x + '.webp'))}" style="width:100%;display:block"><b style="position:absolute;left:4px;top:2px">${x}</b></div>`).join('')}`);
execFileSync('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--no-first-run', '--user-data-dir=' + p, '--hide-scrollbars', `--window-size=1500,${Math.ceil(l.length / 3) * 244}`, '--screenshot=' + out, String(pathToFileURL(h))], { stdio: 'ignore' });
