// The calm look. Takes style.css and guide.css of the stone look, takes the heavy frames, stone, paper and shadows away, adds look/calm-layer.css and writes calm.css (guide pages) and calm-home.css (home).
// update.cmd runs it by itself. By hand after a change in style.css, guide.css or calm-layer.css:  node look/calm.mjs
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), D = path.join(here, '..') + '/';
const GOLDS = '#8a6428|#7a5222|#8f6a30|#c9963f|#a8772c|#6b5a3a|#7d86a0|#6b6258|#c08a35|#8f8272|#a8772c';
const RULES = [
  // borders
  [/border:(?:2|3)px solid #000/g, 'border:1px solid var(--ln)'], [/border:1px solid #000/g, 'border:1px solid var(--ln)'], [/border:2px solid #1c0705/g, 'border:0'], [/border:3px solid #1a0f06/g, 'border:1px solid var(--ln)'],
  [/border-(top|bottom|left|right):(?:1|2|3|4)px solid #000/g, 'border-$1:1px solid var(--ln)'], [/border-left:4px solid #081821/g, 'border-left:1px solid var(--ln)'],
  [/border:(?:12|14|18|20)px solid #0000;border-image:var\(--goldf\) [^;}]+;?/g, 'border:1px solid var(--ln);'], [/border-width:1[24]px;border-image-width:1[58]px;?/g, ''], [/border-image:var\(--goldf\) [^;}]+;?/g, ''],
  // rings and shadows that only draw a frame
  [new RegExp(`box-shadow:0 0 0 \\dpx (?:${GOLDS}|var\\(--edge\\)|var\\(--c\\)|var\\(--g\\))(?:,0 \\d+px \\d+px #000[0-9a-f])?(?:,inset 0 2px #[0-9a-f]+)?`, 'g'), 'box-shadow:none'],
  [/box-shadow:0 0 0 2px #000,0 0 0 3px (?:#c9963f|#8a6428|var\(--edge\))/g, 'box-shadow:none'], [/box-shadow:0 0 0 1px #000,0 0 0 2px #c9963f/g, 'box-shadow:none'], [/box-shadow:0 1px 0 var\(--edge\)(?:,0 8px 18px #0008)?/g, 'box-shadow:none'], [/box-shadow:inset (?:-?4px 0|0 4px|0 -3px) #7a5222(?:,inset -7px 0 #000)?/g, 'box-shadow:none'],
  [/box-shadow:0 0 0 2px var\(--qc,#[0-9a-f]+\)/g, 'box-shadow:0 0 0 1px var(--qc,var(--ln2))'], [/box-shadow:0 0 0 3px var\(--ec\),0 10px 24px #0009/g, 'box-shadow:none'], [/,0 8px 20px #0007|,0 10px 24px #000[0-9a]/g, ''],
  [/box-shadow:0 0 0 (?:2|3|4|5)px var\(--gold\)(?:,0 0 1[46]px 3px #ffb52e)?/g, 'box-shadow:0 0 0 2px var(--gold)'], [/box-shadow:0 0 0 3px #000,0 0 0 5px var\(--gold\)/g, 'box-shadow:none'],
  // chosen things are light, bars use the accent
  [/linear-gradient\(#ffe07a,#e0a02c\)/g, 'var(--on)'], [/#241404|#2a1400|#2a1400/g, 'var(--onink)'], [/linear-gradient\(#ffe07a,#c98a1c\)|linear-gradient\(#b06cff,#6a26c4\)|linear-gradient\(#b06cff,#7a33d6 45%,#5a1fae\)/g, 'var(--gold)'],
  // paper, stone, tooltips
  [/url\(img\/paper\.webp\) 0 0\/\d+px/g, 'var(--box)'], [/,url\(img\/stone\.webp\) 0 0\/420px/g, ''], [/url\(img\/stone\.webp\) 0 0\/420px,/g, ''], [/linear-gradient\(#141a30,#0a0d1a\)/g, 'var(--box)'], [/linear-gradient\(#ffffff0a,#0000(?: \d+px)?\),|linear-gradient\(#ffffff12,#0000 80px\),/g, ''],
  [/color:#2c1a08/g, 'color:var(--text)'], [/color:#(?:1d3f8f)/g, 'color:var(--hi)'], [/color:#(?:8f1e0c|7c1a0c|4a1408|9c220d|a5250f|8a2a10)/g, 'color:var(--hi)'], [/color:#(?:6d4c20|5d4423|6b4d25)/g, 'color:var(--soft)'], [/#a5803f88/g, 'var(--hair)'], [/background:#a5250f/g, 'background:var(--gold)'], [/background:#2c1a08;color:#ffe7a8/g, 'background:#ffffff12;color:var(--hi)'],
  // small dark surfaces, buttons, badges
  [/#120b08e6|#17100ce6|#1a1210/g, 'var(--glass)'], [/#120b08|#0c0708/g, 'var(--inset)'], [/linear-gradient\(#5a5048,#2a2420\)/g, 'var(--box2)'], [/background:#c3210f/g, 'background:var(--badge)'], [/#0a0806|#0e0b09|#0b0807/g, 'var(--inset)'],
  // letters
  [/text-shadow:0 (?:2|3|1)px 0 #000(?:,0 0 \d+px #000)*/g, 'text-shadow:none'], [/font:\d+ ([^;}]*?) var\(--disp\)(!important)?/g, 'font:600 $1 var(--disp)$2;font-stretch:75%$2'], [/font:700 /g, 'font:600 '], [/font-weight:700/g, 'font-weight:600'],
  [/font-size:(\d+(?:\.\d+)?)px/g, (m, n) => +n >= 14 && +n <= 25 ? `font-size:${Math.max(14.5, Math.round(n * 9.4) / 10)}px` : m], [/font:(\d+) (\d+(?:\.\d+)?)px/g, (m, w, n) => +n >= 14 && +n <= 25 ? `font:${w} ${Math.max(14.5, Math.round(n * 9.4) / 10)}px` : m],
  [/\.warn\{margin-top:16px!important;padding:10px 14px;border-left:4px solid #e0a63c/g, '.warn{margin-top:16px!important;padding:10px 14px;border-left:2px solid #e0a63c'], [/border-left:4px solid var\(--gold\)/g, 'border-left:2px solid var(--gold)'], [/inset 4px 0 var\(--gold\)/g, 'inset 2px 0 var(--gold)']
];
const clean = f => RULES.reduce((s, [a, b]) => s.replace(a, b), fs.readFileSync(D + f, 'utf8')), layer = fs.readFileSync(path.join(here, 'calm-layer.css'), 'utf8'), note = '/* Made by look/calm.mjs. Do not edit here: change style.css, guide.css or look/calm-layer.css and run it again. */\n';
const base = clean('style.css'), guide = clean('guide.css'); fs.writeFileSync(D + 'calm.css', note + base + '\n' + guide + '\n' + layer); fs.writeFileSync(D + 'calm-home.css', note + base + '\n' + layer);
console.log('calm.css', Math.round(fs.statSync(D + 'calm.css').size / 1024) + ' KB, calm-home.css', Math.round(fs.statSync(D + 'calm-home.css').size / 1024) + ' KB');
