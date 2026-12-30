// Coastlines, zone cells and colours of the Azeroth map, shared by the home page and the quest routes.
{
  const { zones } = FA;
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
  FA.map = { hash, coast, allLand, cells, GLYPH };
}
