// Renders the scenes: node art-src/render.mjs [--draft] [--out folder] [names...]
import path from 'node:path'; import { read, run } from './run.mjs';
import { scenes } from './scenes.mjs';
const dir = import.meta.dirname, a = process.argv.slice(2), draft = a.includes('--draft'), oi = a.indexOf('--out');
const out = oi >= 0 ? a[oi + 1] : path.join(dir, '..', 'img'), names = a.filter((x, i) => !x.startsWith('--') && (oi < 0 || i !== oi + 1));
const jobs = Object.entries(scenes).filter(([n]) => !names.length || names.includes(n)).map(([name, s]) => {
  const [w, h] = s.size || [1600, 760], k = draft ? .32 : 1;
  const defs = Object.entries(s.set).map(([k, v]) => `#define ${k} ${v}`).join('\n');
  const lib = read('lib.glsl'), cut = lib.indexOf('\n') + 1;
  return { name, w: Math.round(w * k), h: Math.round(h * k), ss: draft ? 1 : 2, thumb: !draft && s.kind !== 'tile' && !s.size, q: s.q || .8, src: lib.slice(0, cut) + defs + '\n' + lib.slice(cut).replace('#define sat', (s.pre || '').replace(/^/, '') + '\n#define sat') + (s.kind === "hall" || s.kind === "tile" ? "" : read("lit.glsl")) + read(s.kind + '.glsl') };
});
await run(jobs, out); process.exit();
