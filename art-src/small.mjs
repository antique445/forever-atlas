// Makes the small pictures of the zone maps: node art-src/small.mjs
import fs from 'node:fs'; import path from 'node:path'; import { run } from './run.mjs';
const out = path.join(import.meta.dirname, '..', 'img', 'zones');
await run(fs.readdirSync(out).filter(f => f.endsWith('.webp') && !f.endsWith('-s.webp')).map(f => ({ name: f.slice(0, -5), w: 450, h: 300 })), out, 'small.html');
