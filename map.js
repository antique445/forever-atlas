// Draws the Azeroth map and runs the level picker on the home page.
{
  const { zones, places, dungeons, classes } = FA;
  const $ = id => document.getElementById(id);

  // ---------- drawing helpers ----------
  const hash = (a, b, c, d) => { const s = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719 + d * 4.581) * 43758.5453; return s - Math.floor(s); };
  // Fractal edge; the same two end points always give the same line, so neighbours share a border
  const split = (a, b, n, amp) => {
    if (!n) return [a];
    const flip = a[0] > b[0] || (a[0] === b[0] && a[1] > b[1]);
    const [p, q] = flip ? [b, a] : [a, b];
    const dx = q[0] - p[0], dy = q[1] - p[1], k = (hash(p[0], p[1], q[0], q[1]) - .5) * amp;
    const m = [(p[0] + q[0]) / 2 - dy * k, (p[1] + q[1]) / 2 + dx * k];
    return [...split(a, m, n - 1, amp), ...split(m, b, n - 1, amp)];
  };
  const rough = (pts, n = 4, amp = .42) => 'M' + pts.flatMap((p, i) => split(p, pts[(i + 1) % pts.length], n, amp)).map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z';
  const pairs = s => s.trim().split(/\s+/).map(p => p.split(',').map(Number));

  const LAND = {
    K: pairs('205,118 250,100 300,92 345,110 352,150 348,178 385,190 420,202 426,234 384,232 364,254 396,272 374,292 338,290 354,315 358,360 345,394 322,385 312,400 345,413 362,440 350,468 322,478 336,505 368,530 375,575 350,615 305,632 265,618 215,625 165,610 150,570 168,532 135,505 128,465 148,440 122,415 118,375 142,350 150,318 165,290 160,258 178,232 172,190 185,150'),
    E: pairs('875,130 910,100 960,92 1000,88 1045,85 1085,105 1092,145 1075,175 1060,205 1065,235 1035,252 1035,275 1010,290 988,293 1020,310 1030,335 1035,370 1055,392 1085,415 1092,455 1065,485 1050,505 1055,540 1045,585 1010,600 990,570 975,562 980,592 975,625 950,650 928,635 915,600 902,572 875,560 858,525 870,490 885,465 895,440 910,415 885,385 882,350 910,325 935,310 942,285 950,264 920,262 900,250 865,245 852,210 865,175'),
    T: pairs('128,62 148,54 170,62 178,84 166,104 144,108 126,92')
  };
  const ISLES = ['104,470 114,466 118,480 110,490 102,484', '376,408 388,404 394,414 386,424 376,420', '364,388 371,390 370,398 363,397', '892,584 902,582 906,594 898,602 890,596'].map(pairs);

  // Voronoi cell of zone i by clipping a big box against every neighbour
  const cell = (z, all) => {
    let poly = [[0, 0], [1300, 0], [1300, 760], [0, 760]];
    for (const o of all) {
      if (o === z) continue;
      const mx = (z[1] + o[1]) / 2, my = (z[2] + o[2]) / 2, nx = o[1] - z[1], ny = o[2] - z[2];
      const side = p => (p[0] - mx) * nx + (p[1] - my) * ny, next = [];
      poly.forEach((p, i) => {
        const q = poly[(i + 1) % poly.length], a = side(p), b = side(q);
        if (a <= 0) next.push(p);
        if ((a < 0 && b > 0) || (a > 0 && b < 0)) { const t = a / (a - b); next.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
      });
      poly = next;
    }
    return poly.map(p => p.map(v => Math.round(v)));
  };

  const TINT = { forest: '#a9b48e', snow: '#dfe3d8', peak: '#c2b594', plain: '#cdc592', dune: '#dcc793', marsh: '#aeb094', ash: '#b3a08d' };
  const GLYPH = {
    peak: '<path d="M-8 5L0-9 8 5z" fill="#e9e0c4"/><path d="M0-9L8 5H1l-3-6z" fill="#59686a"/>',
    snow: '<path d="M-8 5L0-9 8 5z" fill="#fbfaf2"/><path d="M0-9L8 5H1l-3-6z" fill="#7f979d"/>',
    ash: '<path d="M-8 5L-2-6H2L8 5z" fill="#cbb7a2"/><path d="M2-6L8 5H1l-2-6z" fill="#4c4a4b"/>',
    forest: '<path d="M0-7l4.500 9h-9z" fill="#4f6f5d"/><path d="M0-7l4.500 9H0z" fill="#33524a"/><path d="M0 2v3" stroke="#33524a" stroke-width="1.400"/>',
    dune: '<path d="M-7 2q4-6 7-1 3-3 7 1" fill="none" stroke="#9c8250" stroke-width="1.300"/>',
    marsh: '<path d="M-6 3h12M-3 3v-5M0 3v-7M3 3v-5" stroke="#5c6a55" stroke-width="1.200" fill="none"/>',
    plain: '<path d="M-3 2q1-4 3-5M0 2q0-4 2-5" stroke="#8d8a55" stroke-width="1.200" fill="none"/>'
  };

  const coast = { ...Object.fromEntries(Object.entries(LAND).map(([k, p]) => [k, rough(p)])) };
  const isles = ISLES.map(p => rough(p, 2)).join('');
  const allLand = Object.values(coast).join('') + isles;

  const cells = zones.map((z, i) => {
    const d = z[7] === 'T' ? coast.T : rough(cell(z, zones.filter(o => o[7] === z[7])), 4, .3);
    return `<path class="zone" data-z="${i}" d="${d}" fill="${TINT[z[6]]}" clip-path="url(#land${z[7]})"><title>${z[0]}${z[3] ? `, ${z[3]}–${z[4]}` : ''}</title></path>`;
  }).join('');

  const pinList = Object.values(places);
  const marks = zones.flatMap((z, i) => {
    const many = { forest: 9, snow: 6, peak: 6, ash: 5, dune: 5, marsh: 6, plain: 5 }[z[6]] * (z[7] === 'T' ? .5 : 1), list = [];
    for (let k = 0; k < many; k++) {
      const a = hash(i, k, 1, 3) * 6.283, r = 7 + hash(k, i, 7, 2) * 22;
      const x = z[1] + Math.cos(a) * r * 1.15, y = z[2] + Math.sin(a) * r * .8;
      if (pinList.every(p => Math.hypot(p[0] - x, p[1] - y) > 13) && list.every(p => Math.hypot(p[0] - x, p[1] - y) > 8)) list.push([x, y, z[6], z[7]]);
    }
    return list;
  }).sort((a, b) => a[1] - b[1]).map(m => `<g transform="translate(${m[0].toFixed(1)} ${m[1].toFixed(1)})">${GLYPH[m[2]]}</g>`).join('');

  // Zone names sit on the lit zones; a few are nudged clear of pins
  const NUDGE = { 'Loch Modan': [10, 20], Silithus: [0, 26], Ashenvale: [16, 8], Wetlands: [-8, -14], 'Eastern Plaguelands': [2, 30], 'Western Plaguelands': [-6, -8], 'Mount Hyjal': [-4, 24], Winterspring: [0, -16], 'Burning Steppes': [6, 4], Azshara: [0, 6], Riverglades: [-4, 22], Badlands: [6, 26], 'Swamp of Sorrows': [-6, 22], Feralas: [0, 26], Tanaris: [0, 14], "Un'Goro Crater": [10, 34] };
  const names = zones.map((z, i) => {
    const [dx, dy] = NUDGE[z[0]] || [0, 0], w = z[0].split(' ');
    const lines = w.length > 2 ? [w.slice(0, 2).join(' '), w.slice(2).join(' ')] : w;
    return `<text class="zname" data-z="${i}" x="${z[1] + dx}" y="${z[2] + dy}">${lines.map((l, k) => `<tspan x="${z[1] + dx}" dy="${k ? '1em' : 0}">${l}</tspan>`).join('')}</text>`;
  }).join('');

  // Rhumb lines and the Maelstrom
  const mx = 646, my = 588;
  const rays = Array.from({ length: 32 }, (_, i) => { const a = i * Math.PI / 16; return `M${mx} ${my}L${(mx + Math.cos(a) * 900).toFixed(0)} ${(my + Math.sin(a) * 900).toFixed(0)}`; }).join('');
  const arm = (o, turns = 1.55, R = 82) => { let d = ''; for (let t = 0; t <= 1.001; t += .02) { const a = o + t * turns * 6.283, r = 5 + R * t; d += (d ? 'L' : 'M') + (mx + Math.cos(a) * r).toFixed(1) + ' ' + (my + Math.sin(a) * r * .5).toFixed(1); } return d; };

  $('chart').innerHTML = `
    <defs>${Object.entries(coast).map(([k, d]) => `<clipPath id="land${k}"><path d="${d}"/></clipPath>`).join('')}
      <radialGradient id="deep"><stop offset="0" stop-color="#071720"/><stop offset="1" stop-color="#071720" stop-opacity="0"/></radialGradient>
      <linearGradient id="shade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#0c2230" stop-opacity=".28"/></linearGradient></defs>
    <path d="${rays}" stroke="#8fb9bd" stroke-opacity=".1"/>
    <g fill="none" stroke-linejoin="round"><path d="${allLand}" stroke="#174050" stroke-width="58"/><path d="${allLand}" stroke="#1c4b5b" stroke-width="40"/><path d="${allLand}" stroke="#245868" stroke-width="23"/><path d="${allLand}" stroke="#336f7c" stroke-width="10"/></g>
    <ellipse cx="${mx}" cy="${my}" rx="120" ry="60" fill="url(#deep)"/>
    <g class="swirl" fill="none" stroke="#a9d3d2" stroke-linecap="round">${[0, 1.571, 3.142, 4.712].map((o, i) => `<path d="${arm(o)}" stroke-width="${i % 2 ? 1.2 : 2.6}" stroke-opacity="${i % 2 ? .45 : .7}"/>`).join('')}</g>
    <path d="${allLand}" fill="#081a24" transform="translate(4 6)" opacity=".55"/>
    <path d="${allLand}" fill="#cdc592"/>
    <g class="zones">${cells}</g>
    <path d="${allLand}" fill="url(#shade)" pointer-events="none"/>
    <path d="${allLand}" fill="none" stroke="#0a1e29" stroke-width="1.6"/>
    <path id="shore" d="${allLand}" fill="none" pointer-events="none"/><g id="marks" pointer-events="none">${marks}</g>
    <g class="seas"><text x="${mx}" y="${my + 66}" text-anchor="middle">The Maelstrom</text><text x="246" y="664" text-anchor="middle">Kalimdor</text><text x="1050" y="640" text-anchor="middle">Eastern Kingdoms</text></g>
    <g pointer-events="none">${names}</g><g class="pins">${Object.entries(places).map(([k, p]) => {
      const fresh = dungeons.some(d => d.at === k && d.isNew), r = p[2] === 'r';
      return `<g class="pin" data-p="${k}" transform="translate(${p[0]} ${p[1]})">${fresh ? '<path class="dot" d="M0-7L7 0 0 7-7 0z"/>' : '<circle class="dot" r="5"/>'}<text x="${r ? 11 : -11}" y="4.500" text-anchor="${r ? 'start' : 'end'}">${p[3]}</text></g>`;
    }).join('')}</g>`;

  // Drop trees and peaks that landed in the water
  const shore = $('shore');
  for (const g of [...$('marks').children]) {
    const [x, y] = g.getAttribute('transform').match(/[\d.]+/g).map(Number);
    if (![[-7, 0], [7, 0], [0, 7], [0, -9]].every(o => shore.isPointInFill(new DOMPoint(x + o[0], y + o[1])))) g.remove();
  }

  // Keep map lettering the same size on screen whatever the map width
  const fit = new ResizeObserver(([e]) => {
    const w = e.contentRect.width;
    $('chart').style.setProperty('--u', Math.max(1130 / w, 630 / e.contentRect.height).toFixed(3));
    // On narrow maps every label points to the open sea in the middle, so none is cut off
    document.querySelectorAll('.pin').forEach(g => {
      const p = places[g.dataset.p], right = w < 900 ? p[0] < 600 : p[2] === 'r', t = g.querySelector('text');
      t.setAttribute('x', right ? 11 : -11); t.setAttribute('text-anchor', right ? 'start' : 'end');
    });
  });
  fit.observe($('chart'));

  // ---------- picker ----------
  const saved = FA.store.get('hero', {});
  const me = { cls: saved.cls || 'paladin', side: saved.side || 'A', lvl: saved.lvl || 28 };
  $('cls').innerHTML = classes.map(c => `<label style="--c:${c.color}" title="${c.name}"><input type="radio" name="cls" id="c-${c.id}" value="${c.id}" ${c.id === me.cls ? 'checked' : ''}><span>${FA.icon(c.id)}</span><em>${c.name}</em></label>`).join('');
  $(me.side === 'A' ? 'side-a' : 'side-h').checked = true;
  $('lvl').value = me.lvl;

  const draw = () => {
    FA.setClass(me.cls);
    const L = me.lvl;
    const lit = zones.map(z => !!z[3] && z[3] <= L && L <= z[4] && (!z[5] || z[5] === me.side));
    document.querySelectorAll('.zone,.zname').forEach(p => p.classList.toggle('on', lit[p.dataset.z]));
    document.querySelectorAll('.pin').forEach(p => p.classList.toggle('on', dungeons.some(d => d.at === p.dataset.p && d.lo <= L && L <= d.hi)));
    $('lvl').style.setProperty('--p', (L - 1) / 59 * 100 + '%');
    document.querySelectorAll('.lvl').forEach(e => e.textContent = L);
    FA.road(me); FA.store.set('hero', me);
  };
  const set = n => { me.lvl = Math.min(60, Math.max(1, n)); $('lvl').value = me.lvl; draw(); };
  $('lvl').addEventListener('input', e => set(+e.target.value));
  $('less').addEventListener('click', () => set(me.lvl - 1));
  $('more').addEventListener('click', () => set(me.lvl + 1));
  $('cls').addEventListener('change', e => { me.cls = e.target.value; draw(); });
  document.querySelectorAll('[name=side]').forEach(r => r.addEventListener('change', () => { me.side = r.value; draw(); }));
  draw();
}
