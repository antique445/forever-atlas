// Draws the Azeroth map and runs the level picker on the home page.
{
  const { zones, places, dungeons, classes } = FA;
  const $ = id => document.getElementById(id);

  const { hash, coast, allLand, cells, GLYPH } = FA.map;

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
      return `<a class="pin" data-p="${k}" href="${dungeons.find(d => d.at === k).page}" aria-label="${p[3]} guide" transform="translate(${p[0]} ${p[1]})">${fresh ? '<path class="dot" d="M0-7L7 0 0 7-7 0z"/>' : '<circle class="dot" r="5"/>'}<text x="${r ? 11 : -11}" y="4.500" text-anchor="${r ? 'start' : 'end'}">${p[3]}</text></a>`;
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

  // a click on a zone opens its map; dragging only moves the picture
  let down = null; $('chart').addEventListener('pointerdown', e => down = [e.clientX, e.clientY]);
  document.addEventListener('pointerup', e => { if (!down) return; const near = Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 6; down = null; if (!near) return; const z = document.elementFromPoint(e.clientX, e.clientY)?.closest('.zone'); if (!z) return; const id = Object.keys(FA.zinfo).find(i => FA.zinfo[i].n === zones[z.dataset.z][0]); if (id) location.href = `zones.html#${id}`; });

  // ---------- picker ----------
  const saved = FA.store.get('hero', {});
  const me = { cls: saved.cls || 'paladin', side: saved.side || 'A', lvl: saved.lvl || 28 };
  $('cls').innerHTML = classes.map(c => `<label style="--c:${c.color}" title="${c.name}"><input type="radio" name="cls" id="c-${c.id}" value="${c.id}" ${c.id === me.cls ? 'checked' : ''}><span>${FA.crest(c.id, 46)}<b>${c.name}</b></span></label>`).join('');
  $(me.side === 'A' ? 'side-a' : 'side-h').checked = true;
  $('lvl').value = me.lvl;

  const draw = () => {
    FA.setClass(me.cls);
    const L = me.lvl;
    const lit = zones.map(z => !!z[3] && z[3] <= L && L <= z[4] && (!z[5] || z[5] === me.side));
    document.querySelectorAll('.zone,.zname').forEach(p => p.classList.toggle('on', lit[p.dataset.z]));
    document.querySelectorAll('.pin').forEach(p => { const d = dungeons.find(d => d.at === p.dataset.p && d.lo <= L && L <= d.hi); p.classList.toggle('on', !!d); if (d) p.setAttribute('href', d.page); });
    $('lvl').style.setProperty('--p', (L - 1) / 59 * 100 + '%');
    document.querySelectorAll('.lvl').forEach(e => e.textContent = L);
    FA.stage(me); FA.today(me); FA.road(me); FA.store.set('hero', { ...FA.store.get('hero', {}), ...me });
  };
  const set = n => { me.lvl = Math.min(60, Math.max(1, n)); $('lvl').value = me.lvl; draw(); };
  $('lvl').addEventListener('input', e => set(+e.target.value));
  $('less').addEventListener('click', () => set(me.lvl - 1));
  $('more').addEventListener('click', () => set(me.lvl + 1));
  $('cls').addEventListener('change', e => { me.cls = e.target.value; FA.store.set('spec', me.cls); draw(); });
  document.querySelectorAll('[name=side]').forEach(r => r.addEventListener('change', () => { me.side = r.value; draw(); }));
  draw();
}
