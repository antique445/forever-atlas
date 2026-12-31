// The real maps of the game: the world, both continents and every zone, with layers you switch on and your own pins.
// map.html shows the big map alone, and the key M opens it over any page. Needs data.js, zones-info.js, db/zmap.js, db/quests.js, db/ways.js, base.js and atlas.js.
{
  const W = 1002, H = 668, Z = FA.zinfo, esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'), num = n => n.toLocaleString('en-US');
  const SHEET = { world: ['Azeroth', 'azeroth'], K: ['Kalimdor', 'kalimdor'], E: ['Eastern Kingdoms', 'eastern'] }, CITY = ['stormwind', 'ironforge', 'darnassus', 'orgrimmar', 'thunderbluff', 'undercity'], CREST = { A: 'inv_bannerpvp_02', H: 'inv_bannerpvp_01' };
  const COLOR = FA.DOTS, IN = { stormwind: 'elwynn', ironforge: 'dunmorogh', darnassus: 'teldrassil', orgrimmar: 'durotar', thunderbluff: 'mulgore', undercity: 'tirisfal' };

  // ---------- from a zone to its continent and to the whole world ----------
  FA.toCont = (z, x, y) => { const r = FA.zrect[z]; return r ? [r[0], r[1] + x / 100 * (r[3] - r[1]), r[2] + y / 100 * (r[4] - r[2])] : null; };
  FA.toWorld = (z, x, y) => { const p = FA.toCont(z, x, y); if (!p) return null; const c = FA.zcont[p[0]]; return [c[2] + p[1] * c[3], c[4] + p[2] * c[5]]; };
  const from = (z, X, Y) => { const r = FA.zrect[z]; return [(X - r[1]) / (r[3] - r[1]) * 100, (Y - r[2]) / (r[4] - r[2]) * 100]; };
  // yards between two places, straight as a bird flies
  FA.yards = (a, b) => { const p = FA.toCont(...a), q = FA.toCont(...b); if (!p || !q || p[0] !== q[0]) return null; const c = FA.zcont[p[0]]; return Math.hypot((p[1] - q[1]) / 100 * c[0], (p[2] - q[2]) / 100 * c[1]); };
  const cx = document.createElement('canvas').getContext('2d'), P2 = {}, land = (z, X, Y) => FA.zshape[z] && cx.isPointInPath(P2[z] ??= new Path2D(FA.zshape[z]), X * W / 100, Y * H / 100);
  const zoneAt = (c, X, Y) => Object.keys(FA.zshape).find(z => FA.zrect[z][0] === c && land(z, X, Y));
  // the neighbour under this spot of a zone map, only when it is clearly outside of the zone
  const beside = (z, x, y) => { if (!FA.zshape[z]) return null; const [c, X, Y] = FA.toCont(z, x, y); for (let i = 0; i < 9; i++) { const a = i * Math.PI / 4, r = i < 8 ? .9 : 0; if (land(z, X + Math.cos(a) * r, Y + Math.sin(a) * r * 1.5)) return null; } const n = zoneAt(c, X, Y); return n && n !== z ? n : null; };

  // ---------- what is where ----------
  let byZ; const inZone = z => (byZ ??= FA.qall().reduce((o, q) => { new Set(q.st.map(FA.zof).filter(Boolean)).forEach(k => (o[k] ??= []).push(q)); return o; }, {}))[z] || [];
  const fits = (z, m, all) => inZone(z).filter(q => FA.qfits(q, m) && (all || FA.qgood(q, m.lvl)) && !FA.isDone(q.id));
  const xpOf = (l, L) => l.reduce((a, q) => a + FA.qxp(q, L), 0), lv = z => Z[z].hi ? `${Z[z].lo}–${Z[z].hi}` : '';
  const RAIDS = [{ id: 'barrow', name: 'The Barrow Deeps', lo: 60, hi: 60, page: 'raids.html#barrow', raid: 1 }, { id: 'hyjal', name: 'Hyjal Summit', lo: 60, hi: 60, page: 'raids.html#hyjal', raid: 1 }, { id: 'onyxia', name: "Onyxia's Lair", lo: 60, hi: 60, page: 'raids.html#onyxia', raid: 1 }];
  // one door can lead to several dungeons
  const doors = f => { const o = []; for (const d of [...FA.dungeons, ...RAIDS]) for (const p of (FA.ways[d.id] || {}).d || []) { if (!f(p[0])) continue; const s = o.find(x => x.z === p[0] && Math.hypot(x.x - p[1], x.y - p[2]) < (x.d.includes(d) ? 6 : 2.5)); if (s) { if (!s.d.includes(d)) s.d.push(d); } else o.push({ z: p[0], x: p[1], y: p[2], d: [d] }); } return o; };
  const doorName = d => d.length === 1 ? d[0].name : /Scarlet/.test(d[0].name) ? 'Scarlet Monastery' : /Dire Maul/.test(d[0].name) ? 'Dire Maul' : /Blackrock/.test(d.map(x => x.name).join()) ? 'Blackrock Mountain' : d.map(x => x.name).join(', ');
  // boats, zeppelins and the tram: [side, name, from, to, from, to…]
  const SEA = [['A', 'Boat', ['stormwind', 24, 38, 'Stormwind Harbor'], ['darkshore', 32.4, 43.8, 'Auberdine']], ['A', 'Boat, only in this direction', ['darkshore', 33.2, 40.2, 'Auberdine'], ['wetlands', 4.7, 57, 'Menethil Harbor']], ['A', 'Boat, only in this direction', ['wetlands', 4.7, 57, 'Menethil Harbor'], ['hillsbrad', 48, 64, 'Southshore']], ['A', 'Boat, only in this direction', ['hillsbrad', 48, 64, 'Southshore'], ['darkshore', 33.2, 40.2, 'Auberdine']], ['A', 'Boat', ['wetlands', 5, 63.4, 'Menethil Harbor'], ['dustwallow', 71.6, 56.4, 'Theramore']], ['A', 'Boat', ['teldrassil', 54.9, 96.8, "Rut'theran Village"], ['darkshore', 33.2, 40.2, 'Auberdine']], ['A', 'Boat', ['feralas', 31, 39.8, 'Feathermoon Stronghold'], ['feralas', 43.3, 42.8, 'Forgotten Coast']], ['A', 'Deeprun Tram', ['stormwind', 60, 12, 'Stormwind'], ['ironforge', 77, 51, 'Ironforge']],
    ['H', 'Zeppelin', ['durotar', 50.9, 13.9, 'Orgrimmar'], ['tirisfal', 60.7, 58.8, 'Undercity']], ['H', 'Zeppelin', ['tirisfal', 61.9, 59.1, 'Undercity'], ['stranglethorn', 31.4, 30.2, "Grom'gol"]], ['H', 'Zeppelin', ['durotar', 50.6, 12.6, 'Orgrimmar'], ['stranglethorn', 31.6, 29.1, "Grom'gol"]],
    ['', 'Goblin boat', ['barrens', 63.7, 38.6, 'Ratchet'], ['stranglethorn', 25.9, 73.1, 'Booty Bay']], ['', 'Goblin boat', ['tanaris', 68, 22.5, 'Steamwheedle Port'], ['riverglades', 77.5, 50, 'Powderfuse Port']]];
  FA.sea = SEA;
  const pinsOf = () => FA.store.get('pins', []), savePins = l => FA.store.set('pins', l);

  // ---------- pictures ----------
  const line = l => l.map((p, i) => `${i ? 'L' : 'M'}${(p[0] * W / 100).toFixed(1)} ${(p[1] * H / 100).toFixed(1)}`).join('');
  const way = l => l.length > 1 ? `<path class="mway0" d="${line(l)}"/><path class="mway" d="${line(l)}"/>` : '';

  // The two continents next to each other, without most of the empty sea. For the first page and for long questlines
  const CUT = { K: [25, 79], E: [27, 76] }, GAP = 16, KW = (CUT.K[1] - CUT.K[0]) * W / 100, EW = (CUT.E[1] - CUT.E[0]) * W / 100;
  FA.onTwo = (c, X, Y) => [(c === 'K' ? 0 : KW + GAP) + (X - CUT[c][0]) * W / 100, Y * H / 100];
  FA.twoMaps = ({ only = '', over = '', label = 'Map of Azeroth' } = {}) => {
    const px = v => (v * W / 100).toFixed(0), one = (c, x, w) => { const l = Object.keys(FA.zshape).filter(z => FA.zrect[z][0] === c); return `<svg x="${x}" y="0" width="${w.toFixed(1)}" height="${H}" viewBox="${(CUT[c][0] * W / 100).toFixed(1)} 0 ${w.toFixed(1)} ${H}"><image href="img/map/${SHEET[c][1]}.jpg" width="${W}" height="${H}"/>${l.map(z => `<path class="mz" data-zone="${z}" d="${FA.zshape[z]}"><title>${Z[z].n}${lv(z) ? `, ${lv(z)}` : ''}</title></path>`).join('')}${l.map(z => { const [x, y] = FA.zmid[z], n = Z[z].n.replace('The ', ''), w = n.split(' '), t = w.length > 1 && n.length > 11 ? [w.slice(0, -1).join(' '), w[w.length - 1]] : [n]; return `<text class="mzn" data-zone="${z}" y="${(y * H / 100 - (t.length - 1) * 7 + 4).toFixed(0)}">${t.map((t, i) => `<tspan x="${px(x)}" dy="${i ? 14 : 0}">${t}</tspan>`).join('')}</text>`; }).join('')}</svg>`; };
    const vb = only === 'K' ? [0, KW] : only === 'E' ? [KW + GAP, EW] : [0, KW + GAP + EW];
    return `<svg class="mtwo" viewBox="${vb[0].toFixed(1)} 0 ${vb[1].toFixed(1)} ${H}" role="img" aria-label="${esc(label)}">${only === 'E' ? '' : one('K', 0, KW)}${only === 'K' ? '' : one('E', KW + GAP, EW)}${over}</svg>`;
  };
  // all doors of dungeons and raids on those two maps, names point away from the land
  FA.twoDoors = () => doors(z => FA.zrect[z]).map(d => { const [c, X, Y] = FA.toCont(d.z, d.x, d.y), [x, y] = FA.onTwo(c, X, Y), l = X < 50.5, n = doorName(d.d); return `<a class="mdoor ${l ? 'l' : ''}" href="${d.d[0].page}" data-lv="${d.d.map(x => `${x.lo}-${x.hi}`).join()}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><title>${esc(n)}</title><circle r="6.5"/><text x="${l ? -11 : 11}" y="4.500">${esc(n)}</text></a>`; }).join('');

  // ---------- the layers ----------
  const LAY = [
    ['q', 'Quests', 'inv_misc_note_01', 'z'], ['l', 'Zones for my level', 'inv_misc_note_01', 'c'], ['d', 'Dungeons and cities', 'inv_misc_key_14', 'zc'], ['f', 'Flights, inns, banks', 'ability_mount_gryphon_01', 'z'], ['g', 'Flight masters', 'ability_mount_gryphon_01', 'c'], ['b', 'Boats and zeppelins', 'inv_misc_map_01', 'cw'],
    ['t', 'Trainers and shops', 'inv_misc_book_09', 'z'], ['h', 'Herbs', 'inv_misc_flower_02', 'z'], ['o', 'Ore', 'inv_ore_copper_01', 'z'], ['c', 'Chests', 'inv_box_01', 'z'], ['r', 'Rare creatures', 'inv_misc_head_dragon_01', 'z'], ['m', 'Creatures', 'ability_hunter_pet_wolf', 'z'], ['p', 'My pins', 'ability_hunter_snipershot', 'zcw']
  ], SV = { f: 'ability_mount_gryphon_01', i: 'inv_misc_rune_01', b: 'inv_misc_bag_10', s: 'ability_hunter_beasttaming', t: 'inv_misc_book_09', v: 'inv_misc_coin_01' };
  const flySide = r => /Gryphon|Hippogryph/i.test(r) ? 'A' : /Wind Rider|Bat Handler/i.test(r) ? 'H' : '';

  FA.mapView = (box, { at = '', extra = null, go = null, close = null } = {}) => {
    const M = { at: 'world', k: 1, x: 0, y: 0, w: 1, h: 1 }, on = new Set(FA.store.get('map-on', ['q', 'l', 'd', 'g', 'b', 'p'])), off = {}, was = [];
    let open = '', mark = null, quest = null, mob = '', role = '', every = false, find = '', pins = [], shown = null, frame = 0;
    if (extra) { on.clear(); on.add('x'); }
    box.classList.add('mv');
    box.innerHTML = `<div class="mvmap" tabindex="0" role="group" aria-label="Map. Drag to move, use the wheel or plus and minus to zoom, right click to go out"><svg class="mvs" aria-hidden="true"><g></g></svg><div class="mvp"></div><p class="mvname" hidden></p>
      <div class="mvtools"><button type="button" data-m="in" title="Closer, key +" aria-label="Closer">+</button><button type="button" data-m="out" title="Farther, key −" aria-label="Farther">−</button><button type="button" data-m="fit" title="Whole map" aria-label="Whole map"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 8V3h5M17 8V3h-5M3 12v5h5M17 12v5h-5"/></svg></button></div>
      <button type="button" class="mvup" data-m="up"></button>${close ? '<button type="button" class="mvclose" data-m="close" aria-label="Close the map">×</button>' : ''}<p class="mvfoot"><span class="mvxy"></span><small>Map © Blizzard Entertainment</small></p></div><aside class="mvside"></aside>`;
    const $ = s => box.querySelector(s), map = $('.mvmap'), G = $('.mvs g'), PIN = $('.mvp'), NAME = $('.mvname'), SIDE = $('.mvside'), XY = $('.mvxy'), me = () => FA.me();
    const sort = () => M.at === 'world' ? 'w' : M.at === 'K' || M.at === 'E' ? 'c' : 'z', is = k => on.has(k), D = () => FA.zdb?.[M.at];

    // ---------- moving and zooming ----------
    const min = () => Math.min(M.w / W, M.h / H), hold = () => { const lim = (o, size, room) => size <= room ? (room - size) / 2 : Math.min(0, Math.max(room - size, o)); M.x = lim(M.x, W * M.k, M.w); M.y = lim(M.y, H * M.k, M.h); };
    const place = () => { frame = 0; G.setAttribute('transform', `matrix(${M.k} 0 0 ${M.k} ${M.x} ${M.y})`); PIN.style.cssText = `transform:translate(${M.x}px,${M.y}px);--mw:${W * M.k}px;--mh:${H * M.k}px`; const z = M.k / min(); box.dataset.zoom = z > 2.4 ? 3 : z > 1.5 ? 2 : 1; };
    const move = () => { hold(); frame ||= requestAnimationFrame(place); };
    const zoom = (f, px = M.w / 2, py = M.h / 2) => { const k = Math.min(min() * 7, Math.max(min(), M.k * f)), r = k / M.k; M.x = px - (px - M.x) * r; M.y = py - (py - M.y) * r; M.k = k; move(); };
    const fit = () => { M.w = map.clientWidth || 1; M.h = map.clientHeight || 1; M.k = min(); M.x = M.y = 0; move(); };
    // slide so that a spot is in the middle, closer if you want
    const slide = (x, y, z = 0) => { const k = Math.max(M.k, min() * z), X = M.w / 2 - x / 100 * W * k, Y = M.h / 2 - y / 100 * H * k, a = [M.k, M.x, M.y], t0 = performance.now(), T = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 320, step = t => { const p = Math.min(1, (t - t0) / T), e = 1 - (1 - p) ** 3; M.k = a[0] + (k - a[0]) * e; M.x = a[1] + (X - a[1]) * e; M.y = a[2] + (Y - a[2]) * e; hold(); place(); if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
    const spot = e => { const r = map.getBoundingClientRect(); return [(e.clientX - r.left - M.x) / M.k / W * 100, (e.clientY - r.top - M.y) / M.k / H * 100]; };

    // ---------- what every layer puts on the map ----------
    const pinHtml = (p, i) => `<button type="button" class="mp ${p.k || ''} ${p.icon ? 'ic' : ''}" data-i="${i}" style="left:calc(var(--mw)*${(p.x / 100).toFixed(4)});top:calc(var(--mh)*${(p.y / 100).toFixed(4)})" title="${esc(p.t || '')}">${p.icon ? FA.wow(p.icon, 26) : `<b>${p.n ?? ''}</b>`}${p.lab ? `<span>${esc(p.lab)}</span>` : ''}</button>`;
    const dots = l => l.map((g, i) => ({ g, i, c: COLOR[i % COLOR.length] }));
    const hid = k => off[M.at + k] ??= new Set(k === 'h' || k === 'o' ? (() => { const L = me(), sk = FA.skillAt ? FA.skillAt(L.lvl) : Math.min(300, L.lvl * 5), l = D()?.[k === 'h' ? 'herb' : 'ore'] || [], can = l.filter(g => (g[3] || 0) <= sk); return can.length && can.length < l.length ? l.filter(g => (g[3] || 0) > sk).map(g => g[0]) : []; })() : []);
    const kinds = k => D() ? D()[{ h: 'herb', o: 'ore', c: 'chest' }[k]] : [];
    const people = () => { const m = me(), g = {}; (D()?.svc || []).filter(s => 'tv'.includes(s[4])).forEach(s => (g[s[1] || 'Shop'] ??= []).push(s)); const c = FA.classes.find(c => c.id === m.cls).name, mine = r => r.includes(c) || [m.p1, m.p2].some(p => p && r.toLowerCase().includes(p.slice(0, 6))) || /Weapon Master|Riding|Reagent/.test(r); return Object.entries(g).map(([r, l]) => [r, l, mine(r)]).sort((a, b) => b[2] - a[2] || a[0].localeCompare(b[0])); };
    const stops = () => FA.stops(fits(M.at, me(), every), me().side, M.at);
    const draw = () => {
      const s = sort(), z = M.at, m = me(), P = []; let svg = `<image href="img/map/${SHEET[z] ? SHEET[z][1] : z}.jpg" width="${W}" height="${H}"/>`;
      if (s === 'c') { svg += Object.keys(FA.zshape).filter(i => FA.zrect[i][0] === z).map(i => { const q = is('l') && Z[i].hi && Z[i].lo <= m.lvl + 1 && Z[i].hi >= m.lvl - 1 && (!Z[i].s || Z[i].s === m.side); return `<path class="mz ${q ? 'on' : ''}" data-zone="${i}" d="${FA.zshape[i]}"/>`; }).join('');
        if (is('l')) Object.keys(FA.zshape).filter(i => FA.zrect[i][0] === z && Z[i].hi && Z[i].lo <= m.lvl + 1 && Z[i].hi >= m.lvl - 1 && (!Z[i].s || Z[i].s === m.side)).forEach(i => P.push({ x: FA.zmid[i][0], y: FA.zmid[i][1], k: 'zn', lab: Z[i].n, n: '', zone: i }));
        if (is('d')) { doors(i => FA.zrect[i]?.[0] === z).forEach(d => { const p = FA.toCont(d.z, d.x, d.y), mine = d.d.some(x => x.lo <= m.lvl && x.hi + 1 >= m.lvl); P.push({ x: p[1], y: p[2], k: `door ${mine ? 'now' : 'dim'}`, n: '', t: `${doorName(d.d)}, ${d.d[0].lo}${d.d[0].hi > d.d[0].lo ? `–${d.d[d.d.length - 1].hi}` : ''}`, d }); }); CITY.filter(i => FA.zrect[i][0] === z).forEach(i => { const p = FA.toCont(i, 50, 50); P.push({ x: p[1], y: p[2], k: 'city', icon: CREST[Z[i].s], t: Z[i].n, zone: i }); }); }
        if (is('g')) Object.keys(Z).filter(i => FA.zrect[i]?.[0] === z).forEach(i => Z[i].f.filter(f => f[3] === 'N' || f[3] === m.side).forEach(f => { const p = FA.toCont(i, f[1], f[2]); P.push({ x: p[1], y: p[2], k: 'fly', n: '', t: `${f[0]}, ${Z[i].n}`, z: i, a: f }); }));
      }
      if (s !== 'z' && is('b')) SEA.filter(r => !r[0] || r[0] === m.side).forEach(r => { const f = s === 'w' ? FA.toWorld : (...a) => { const p = FA.toCont(...a); return p && p[0] === z ? [p[1], p[2]] : null; }, l = r.slice(2).map(p => f(p[0], p[1], p[2])); if (l.every(Boolean)) { const [a, b] = l, q = [(a[0] + b[0]) / 2 + (b[1] - a[1]) * .13, (a[1] + b[1]) / 2 - (b[0] - a[0]) * .2], d = `M${a[0] * W / 100} ${a[1] * H / 100}Q${q[0] * W / 100} ${q[1] * H / 100} ${b[0] * W / 100} ${b[1] * H / 100}`; svg += `<path class="mway0" d="${d}"/><path class="mway sea" d="${d}"/>`; } r.slice(2).forEach((p, i) => { if (l[i] && !P.some(o => o.k === 'dock' && o.t.startsWith(p[3]) && Math.hypot(o.x - l[i][0], o.y - l[i][1]) < 2.2)) P.push({ x: l[i][0], y: l[i][1], k: 'dock', n: '', t: p[3], lab: s === 'w' && !P.some(o => o.k === 'dock' && o.lab && Math.abs(o.x - l[i][0]) < 9 && Math.abs(o.y - l[i][1]) < 3) ? p[3] : '', dock: p }); }); });
      if (s === 'z' && D()) {
        const d = D();
        if (is('q')) { const S = stops(); svg += way(S.map(p => [p.x, p.y])); S.forEach((p, i) => P.push({ x: p.x, y: p.y, k: 'qp', n: i + 1, t: `${p.name}, ${p.q.length} ${p.q.length === 1 ? 'quest' : 'quests'}`, stop: p })); }
        for (const k of ['h', 'o', 'c']) if (is(k)) svg += FA.dotsSvg(dots(kinds(k)).filter(x => !hid(k).has(x.g[0])).map(x => ({ c: x.c, p: x.g[2] })));
        if (is('m') && mob) { const g = d.mob.find(x => x[0] === mob); if (g) svg += FA.dotsSvg([{ c: COLOR[0], p: g[6], r: 8 }]); }
        if (is('r')) { svg += FA.dotsSvg([{ c: '#ffffff', p: d.rare.flatMap(r => r[4].slice(1)), r: 5 }]); d.rare.forEach((r, i) => r[4][0] && P.push({ x: r[4][0][0], y: r[4][0][1], k: `rare ${FA.store.get('rares', []).includes(r[5]) ? 'dim' : ''}`, n: r[1] || '?', t: r[0], rare: r })); }
        if (is('f')) d.svc.filter(v => 'fibs'.includes(v[4]) && (v[4] !== 'f' || !flySide(v[1]) || flySide(v[1]) === m.side)).forEach(v => P.push({ x: v[2], y: v[3], icon: v[4] === 'f' && m.side === 'H' ? 'ability_mount_wyvern_01' : SV[v[4]], t: `${v[0]}, ${v[1]}`, who: v }));
        if (is('t')) { const l = people(), use = role ? l.filter(x => x[0] === role) : l.some(x => x[2]) ? l.filter(x => x[2]) : l.length < 13 ? l : []; use.flatMap(x => x[1]).forEach(v => P.push({ x: v[2], y: v[3], icon: SV[v[4]], t: `${v[0]}, ${v[1]}`, who: v })); }
        if (is('d')) { doors(i => i === z).forEach(x => P.push({ x: x.x, y: x.y, k: 'door now', n: '', lab: doorName(x.d), t: doorName(x.d), d: x })); CITY.filter(c => IN[c] === z).forEach(c => { const [, X, Y] = FA.toCont(c, 50, 50), p = from(z, X, Y); P.push({ x: p[0], y: p[1], k: 'city', icon: CREST[Z[c].s], t: `Open ${Z[c].n}`, zone: c }); }); }
        if (quest) { const q = FA.q(quest), a = q.ar.filter(a => FA.qzones[a[0]] === z); svg += a.map(a => `<circle class="marea" cx="${a[1] * W / 100}" cy="${a[2] * H / 100}" r="${Math.max(17, a[3] * W / 100 + 9)}"/>`).join(''); const seen = new Set(); a.forEach(a => { if (a[4] && !seen.has(a[4])) { seen.add(a[4]); P.push({ x: a[1], y: a[2], k: 'txt', n: '', lab: a[4], t: a[4] }); } }); if (q.en && FA.zof(q.en) === z) P.push({ x: q.en[2], y: q.en[3], k: 'end', n: '?', t: `Hand in to ${q.en[0]}`, who: [q.en[0], 'Hand in here', q.en[2], q.en[3]] }); }
      }
      if (extra && extra.z === z && is('x')) { svg += way(extra.path || []) + (extra.areas || []).map(a => `<circle class="marea" cx="${a[0] * W / 100}" cy="${a[1] * H / 100}" r="${Math.max(17, a[2] * W / 100 + 9)}"/>`).join('') + FA.dotsSvg((extra.dots || []).map((d, i) => ({ ...d, c: d.c || COLOR[i % 12] }))); const seen = new Set(); (extra.areas || []).forEach(a => { if (a[3] && !seen.has(a[3])) { seen.add(a[3]); P.push({ x: a[0], y: a[1], k: 'txt', n: '', lab: a[3], t: a[3] }); } }); (extra.pins || []).forEach(p => P.push({ x: p.x, y: p.y, k: p.k || 'qp', n: p.n, t: p.t, who: [p.t || 'Place', '', p.x, p.y] })); }
      if (is('p')) pinsOf().forEach((p, i) => { const f = s === 'w' ? FA.toWorld(p.z, p.x, p.y) : s === 'c' ? (c => c && c[0] === z ? [c[1], c[2]] : null)(FA.toCont(p.z, p.x, p.y)) : p.z === z ? [p.x, p.y] : null; if (f) P.push({ x: f[0], y: f[1], k: 'own', n: '', lab: s === 'z' ? p.n : '', t: p.n || 'My pin', own: i }); });
      if (mark && mark.z === z) P.push({ x: mark.x, y: mark.y, k: 'mark', n: '', lab: mark.n || '', t: mark.n || 'Here', who: [mark.n || 'This place', '', mark.x, mark.y] });
      pins = P; G.innerHTML = svg; PIN.innerHTML = P.map(pinHtml).join(''); shown = null; if (frame) cancelAnimationFrame(frame); hold(); place();
    };

    // ---------- the little window at a pin ----------
    const pop = (x, y, html, cls = '') => { PIN.querySelector('.mvpop')?.remove(); const d = document.createElement('div'); d.className = `mvpop ${cls}`; d.style.left = `calc(var(--mw)*${x / 100})`; d.style.top = `calc(var(--mh)*${y / 100})`; const px = M.x + x / 100 * W * M.k, py = M.y + y / 100 * H * M.k; d.dataset.v = py > M.h * .52 ? 'up' : 'down'; d.dataset.h = px < 190 ? 'l' : px > M.w - 190 ? 'r' : 'm'; d.innerHTML = `<button type="button" class="mvx" data-m="popx" aria-label="Close">×</button>${html}`; d.style.maxHeight = Math.max(170, (d.dataset.v === 'up' ? py : M.h - py) - 34) + 'px'; PIN.append(d); shown = [x, y]; };
    const qline = q => { const b = FA.qbefore(q, me()).length, z = q.ar.length || q.en && FA.zof(q.en); return `<li><label><input type="checkbox" class="check" data-qd="${q.id}" ${FA.isDone(q.id) ? 'checked' : ''} aria-label="Done"></label><span><a href="quests.html#q${q.id}">${esc(q.n)}</a><small>${[`Level ${q.l || q.r}`, FA.qxp(q, me().lvl) ? `${num(FA.qxp(q, me().lvl))} XP` : '', b ? `after ${b} other${b > 1 ? 's' : ''}` : ''].filter(Boolean).join(', ')}</small></span>${z ? `<button type="button" class="link" data-qw="${q.id}">${quest === q.id ? 'Hide' : 'Where'}</button>` : ''}</li>`; };
    const show = i => {
      const p = pins[i], z = M.at; if (!p) return; const xy = (n, x = p.x, y = p.y) => FA.xy(z, x, y, n);
      if (p.zone) return to(p.zone); if (p.k === 'txt') return;
      if (p.stop) pop(p.x, p.y, `<h4>${esc(p.stop.name)}</h4><p>${xy(p.stop.name)}</p><ul class="mvq">${p.stop.q.map(x => x[0]).sort((a, b) => FA.qxp(b, me().lvl) - FA.qxp(a, me().lvl)).map(qline).join('')}</ul>`, 'wide');
      else if (p.d) pop(p.x, p.y, `<h4>${esc(doorName(p.d.d))}</h4>${p.d.d.map(d => `<p><a href="${d.page}">${esc(d.name)}</a> <small>${d.raid ? 'raid' : `${d.lo}–${d.hi}`}</small></p>`).join('')}<p>${FA.xy(p.d.z, p.d.x, p.d.y, doorName(p.d.d))}${sort() === 'c' ? ` <button type="button" class="link" data-to="${p.d.z}">Open ${Z[p.d.z].n}</button>` : ''}</p>`);
      else if (p.a) pop(p.x, p.y, `<h4>${esc(p.a[0])}</h4><p>Flight master in ${Z[p.z].n}</p><p>${FA.xy(p.z, p.a[1], p.a[2], p.a[0])} <button type="button" class="link" data-to="${p.z}">Open the zone</button></p>`);
      else if (p.dock) { const r = SEA.filter(r => (!r[0] || r[0] === me().side) && r.slice(2).some(a => a[3] === p.dock[3])); pop(p.x, p.y, `<h4>${esc(p.dock[3])}</h4>${r.map(r => { const one = /only/.test(r[1]), o = r[2][3] === p.dock[3] ? r[3] : one ? null : r[2]; return o ? `<p>${r[1].replace(', only in this direction', '')} to <b>${esc(o[3])}</b></p>` : ''; }).join('')}<p><button type="button" class="link" data-to="${p.dock[0]}">Open ${Z[p.dock[0]].n}</button></p>`); }
      else if (p.rare) { const r = p.rare, done = FA.store.get('rares', []).includes(r[5]); pop(p.x, p.y, `<h4>${esc(r[0])}</h4><p>${[`Level ${r[1] || '?'}`, r[2], r[3] ? 'elite' : ''].filter(Boolean).join(', ')}</p><p>${r[4].slice(0, 4).map(a => FA.xy(z, a[0], a[1], r[0])).join(' ')}</p><p><label class="tick"><input type="checkbox" class="check" data-rd="${r[5]}" ${done ? 'checked' : ''}> I killed it</label></p><p><a href="https://www.wowhead.com/forever/npc=${r[5]}">Wowhead</a></p>`); }
      else if (p.own !== undefined) { const o = pinsOf()[p.own]; pop(p.x, p.y, `<h4>${esc(o.n || 'My pin')}</h4><p>${FA.xy(o.z, o.x, o.y, o.n)}</p><p><button type="button" class="link" data-pdel="${p.own}">Take it away</button></p>`); }
      else if (p.who) pop(p.x, p.y, `<h4>${esc(p.who[0])}</h4>${p.who[1] ? `<p>${esc(p.who[1])}</p>` : ''}<p>${xy(p.who[0], p.who[2], p.who[3])}</p>`);
    };
    const here = (x, y) => { const X = x.toFixed(1), Y = y.toFixed(1); pop(x, y, `<h4>${X}, ${Y}</h4><p>${FA.xy(M.at, x, y)} <small>copies it for TomTom</small></p><form class="mvnew"><input name="n" maxlength="40" placeholder="Name of your pin" aria-label="Name of your pin"><button class="go">Pin it</button></form>`); PIN.querySelector('.mvnew').addEventListener('submit', e => { e.preventDefault(); savePins([...pinsOf(), { z: M.at, x: +X, y: +Y, n: e.target.n.value.trim() }]); on.add('p'); draw(); side(); }); };

    // ---------- the list next to the map ----------
    const copyAll = l => FA.copy(l.map(p => `/way #${Z[p[0]].m} ${(+p[1]).toFixed(1)} ${(+p[2]).toFixed(1)}${p[3] ? ` ${p[3]}` : ''}`).join('\n'), `${l.length} places copied. In the game type /ttpaste and paste them there`);
    const tomtom = n => n ? `<p class="mvc"><button type="button" class="link" data-m="tomtom">Copy ${n === 1 ? 'this place' : `these ${n} places`} for TomTom</button></p>` : '';
    const seg = (n, l, v) => `<div class="seg" role="group">${l.map(([k, t]) => `<label><input type="radio" name="${n}" value="${k}" ${k === v ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>`;
    const kindList = k => `<ul class="mvk">${dots(kinds(k)).map(({ g, c }) => `<li><button type="button" data-kind="${k}" data-n="${esc(g[0])}" aria-pressed="${!hid(k).has(g[0])}"><i style="background:${c}"></i><span>${esc(g[0])}</span><em>${[g[3] ? `skill ${g[3]}` : '', `${g[1]}×`].filter(Boolean).join(', ')}</em></button></li>`).join('')}</ul><p class="key">${k === 'c' ? 'Everybody can open them.' : 'At first you see what you can gather at your level.'} <button type="button" class="link" data-kall="${k}">All on or off</button></p>`;
    const BODY = {
      q: () => { const S = stops(), n = S.reduce((a, s) => a + s.q.length, 0); return `${seg('mvq', [['', 'For my level'], ['1', 'All of them']], every ? '1' : '')}${S.length ? `<ol class="mvst">${S.map((s, i) => `<li><button type="button" data-pin="q${i}"><b>${i + 1}</b><span>${esc(s.name)}</span><em>${s.q.length}</em></button></li>`).join('')}</ol><p class="key">${n} quests, about ${num(xpOf(fits(M.at, me(), every), me().lvl))} experience. The line is a short walk to everyone who gives them.</p>${tomtom(S.length)}<p><a class="go" href="route.html#${M.at}">Lead me step by step</a></p>` : `<p>Nothing left here for level ${me().lvl}.</p>`}`; },
      l: () => { const m = me(), l = Object.keys(FA.zshape).filter(z => FA.zrect[z][0] === M.at && Z[z].hi && (!Z[z].s || Z[z].s === m.side)).map(z => [z, fits(z, m)]).filter(x => x[1].length > 1).map(x => [...x, xpOf(x[1], m.lvl)]).sort((a, b) => b[2] - a[2]).slice(0, 8); return l.length ? `<ol class="mvst">${l.map(([z, q, x]) => `<li><button type="button" data-to="${z}" data-hz="${z}"><b>${lv(z)}</b><span>${Z[z].n}<small>${num(x)} experience</small></span><em>${q.length}</em></button></li>`).join('')}</ol><p class="key">The number on the right is how many quests are open for you.</p>` : `<p>Nothing for level ${m.lvl} on this continent.</p>`; },
      d: () => { const l = doors(i => sort() === 'z' ? i === M.at : FA.zrect[i]?.[0] === M.at), m = me(), c = CITY.filter(c => sort() === 'z' ? IN[c] === M.at : FA.zrect[c][0] === M.at).map(c => `<li><button type="button" data-to="${c}">${FA.wow(CREST[Z[c].s], 24)}<span>${Z[c].n}<small>Open the map of the city</small></span></button></li>`).join(''); return l.length || c ? `<ul class="mvst">${l.sort((a, b) => a.d[0].lo - b.d[0].lo).map(d => `<li><button type="button" data-door="${d.z},${d.x},${d.y}" class="${d.d.some(x => x.lo <= m.lvl && x.hi + 1 >= m.lvl) ? 'now' : ''}"><b>${d.d[0].lo}${d.d[d.d.length - 1].hi > d.d[0].lo ? `–${d.d[d.d.length - 1].hi}` : ''}</b><span>${esc(doorName(d.d))}<small>${Z[d.z].n}</small></span></button></li>`).join('')}${c}</ul>` : '<p>No dungeon here.</p>'; },
      f: () => { const l = (D()?.svc || []).filter(v => 'fibs'.includes(v[4]) && (v[4] !== 'f' || !flySide(v[1]) || flySide(v[1]) === me().side)); return l.length ? `<ul class="mvst">${l.map(v => `<li><button type="button" data-xy="${v[2]},${v[3]}">${FA.wow(SV[v[4]], 24)}<span>${esc(v[0])}<small>${esc(v[1])}</small></span></button></li>`).join('')}</ul>${tomtom(l.length)}` : '<p>Nothing for your side in this zone.</p>'; },
      g: () => '<p class="key">Flight masters of your side. You can only fly to places where you have already talked to one.</p>',
      b: () => `<ul class="mvst sea">${SEA.filter(r => !r[0] || r[0] === me().side).map(r => `<li><p><b>${esc(r[2][3])}</b> ${/only/.test(r[1]) ? '→' : '↔'} <b>${esc(r[3][3])}</b><small>${r[1]}</small></p></li>`).join('')}</ul><p class="key">The Skyborne also sail from Zephras Isle to ${me().side === 'A' ? 'Dalaran' : 'Skywatcher Plateau'}. That isle is not on the map of the world.</p>`,
      t: () => { const l = people(); return l.length ? `<ul class="mvst">${l.map(([r, v, mine]) => `<li><button type="button" data-role="${esc(r)}" aria-pressed="${role === r}" class="${mine ? 'now' : ''}"><span>${esc(r)}<small>${v.slice(0, 2).map(x => esc(x[0])).join(', ')}${v.length > 2 ? ` and ${v.length - 2} more` : ''}</small></span><em>${v.length}</em></button></li>`).join('')}</ul>` : '<p>No trainers and no shops here.</p>'; },
      h: () => kinds('h').length ? kindList('h') : '<p>No herbs grow here.</p>', o: () => kinds('o').length ? kindList('o') : '<p>No ore here.</p>', c: () => kinds('c').length ? kindList('c') : '<p>We know no chests here.</p>',
      r: () => { const l = [...D().rare].sort((a, b) => a[1] - b[1]), k = FA.store.get('rares', []); return l.length ? `<ul class="mvst">${l.map(r => `<li><button type="button" data-xy="${r[4][0]?.join() || ''}" class="${k.includes(r[5]) ? 'dim' : ''}"><b>${r[1] || '?'}</b><span>${esc(r[0])}<small>${[r[2], r[3] ? 'elite' : ''].filter(Boolean).join(', ')}</small></span></button></li>`).join('')}</ul>${tomtom(l.length)}<p class="key">Small dots are their other places. They come back after hours.</p>` : '<p>No rare creatures here.</p>'; },
      m: () => `<input type="search" name="mvfind" placeholder="Name or kind, like wolf" aria-label="Find a creature" value="${esc(find)}"><ul class="mvst" id="mvmobs">${mobs()}</ul>`,
      p: () => { const l = pinsOf(); return `${l.length ? `<ul class="mvst">${l.map((p, i) => `<li class="two"><button type="button" data-own="${i}"><span>${esc(p.n || 'My pin')}<small>${Z[p.z].n}, ${p.x}, ${p.y}</small></span></button><button type="button" class="mvdel" data-pdel="${i}" aria-label="Take it away">×</button></li>`).join('')}</ul>${tomtom(l.length)}` : '<p>Click any empty place on the map of a zone to put a pin there.</p>'}<details><summary>Paste /way lines from a guide</summary><textarea name="mvpaste" rows="3" placeholder="/way #1446 51.4 28.0 Bank"></textarea><button type="button" class="go ghost" data-m="paste">Put them on the map</button></details>`; }
    };
    const mobs = () => { const q = find.trim().toLowerCase(), l = (D()?.mob || []).filter(x => !q || `${x[0]} ${x[3]} ${x[8] || ''}`.toLowerCase().includes(q)).sort((a, b) => a[1] - b[1]); return l.slice(0, q ? 60 : 200).map(x => `<li><button type="button" data-mob="${esc(x[0])}" aria-pressed="${mob === x[0]}"><b>${x[1]}${x[2] > x[1] ? `–${x[2]}` : ''}</b><span>${esc(x[0])}<small>${[x[8] || x[3], x[4] ? 'elite' : ''].filter(Boolean).join(', ')}</small></span><em>${x[5]}×</em></button></li>`).join('') || '<li><p>Nothing by that name lives here.</p></li>'; };
    const count = k => { const d = D(); if (sort() !== 'z' || !d) return ''; return { q: () => fits(M.at, me(), every).length, h: () => d.herb.length, o: () => d.ore.length, c: () => d.chest.length, r: () => d.rare.length, m: () => d.mob.length, t: () => d.svc.filter(v => 'tv'.includes(v[4])).length, f: () => d.svc.filter(v => 'fibs'.includes(v[4])).length, d: () => doors(i => i === M.at).length + CITY.filter(c => IN[c] === M.at).length }[k]?.() ?? ''; };
    const side = () => {
      const s = sort(), z = M.at, c = s === 'z' ? FA.zrect[z]?.[0] : z, m = me(), y = SIDE.scrollTop, all = Object.keys(Z);
      const opt = (t, l) => `<optgroup label="${t}">${l.map(i => `<option value="${i}" ${i === z ? 'selected' : ''}>${Z[i].n}${lv(i) ? `, ${lv(i)}` : ''}</option>`).join('')}</optgroup>`, by = k => all.filter(i => Z[i].hi && Z[i].c === k).sort((a, b) => Z[a].n.replace('The ', '').localeCompare(Z[b].n.replace('The ', '')));
      const list = LAY.filter(l => l[3].includes(s) && !(s === 'z' && !D())).filter(l => s !== 'z' || 'qp'.includes(l[0]) || count(l[0]));
      SIDE.innerHTML = `<header><nav class="mvcr" aria-label="Where you are"><button type="button" data-to="world" ${s === 'w' ? 'disabled' : ''}>Azeroth</button>${c && s !== 'w' ? `<button type="button" data-to="${c}" ${s === 'c' ? 'disabled' : ''}>${SHEET[c][0]}</button>` : ''}</nav>
        <select name="mvgo" aria-label="Open a map"><option value="world" ${z === 'world' ? 'selected' : ''}>The whole world</option><option value="K" ${z === 'K' ? 'selected' : ''}>Kalimdor</option><option value="E" ${z === 'E' ? 'selected' : ''}>Eastern Kingdoms</option>${opt('Zones of Kalimdor', by('K'))}${opt('Zones of the Eastern Kingdoms', by('E'))}${opt('Cities and quiet places', all.filter(i => !Z[i].hi))}</select>
        ${s === 'z' ? `<p>${[lv(z) ? `Level ${lv(z)}` : '', { A: 'Alliance', H: 'Horde', '': 'Both sides' }[Z[z].s]].filter(Boolean).join(', ')}. <a href="zones.html#${z}">Everything about it</a></p>` : `<p>You are level <b>${m.lvl}</b>. ${s === 'w' ? 'Click a continent to open it.' : 'Gold zones fit you.'}</p>`}</header>
        ${quest ? `<p class="mvnow"><span>On the map: <a href="quests.html#q${quest}">${esc(FA.q(quest).n)}</a></span><button type="button" class="link" data-m="qx">Hide</button></p>` : ''}${extra && extra.z === z ? `<section class="ly ${is('x') ? 'on' : ''}"><header><label class="tick"><input type="checkbox" class="check" data-lay="x" ${is('x') ? 'checked' : ''}><b>From the page</b></label></header></section>` : ''}
        ${list.map(([k, t, icon]) => { const n = count(k); return `<section class="ly ${is(k) ? 'on' : ''} ${open === k ? 'open' : ''}" data-l="${k}"><header><input type="checkbox" class="check" data-lay="${k}" ${is(k) ? 'checked' : ''} aria-label="Show: ${t}"><button type="button" data-open="${k}" aria-expanded="${open === k}">${FA.wow(icon, 26)}<b>${t}</b>${n !== '' ? `<small>${n}</small>` : ''}</button></header>${open === k ? `<div class="lyb">${BODY[k]()}</div>` : ''}</section>`; }).join('')}
        <p class="key mvhelp">Drag the map, zoom with the wheel. A right click goes out, as in the game.</p>`; SIDE.scrollTop = y;
      const up = $('.mvup'); up.hidden = s === 'w'; up.textContent = `‹ ${(SHEET[upTo()] || [Z[upTo()]?.n])[0]}`;
    };
    const saveOn = () => { if (!extra) FA.store.set('map-on', [...on]); };

    // ---------- going somewhere ----------
    const to = async (z, { quiet = false, back = false } = {}) => {
      if (!SHEET[z] && !Z[z]) z = 'world'; const same = z === M.at; if (!same && !back) was.push(M.at); M.at = z; if (!same) { mob = ''; role = ''; find = ''; if (quest && !quiet) quest = null; NAME.hidden = true; }
      if (Z[z] && !FA.zdb?.[z]) { G.innerHTML = `<image href="img/map/${z}.jpg" width="${W}" height="${H}"/>`; PIN.innerHTML = ''; await FA.load('z-' + z).catch(() => {}); if (M.at !== z) return; }
      const L = LAY.filter(l => l[3].includes(sort())).map(l => l[0]); if (!L.includes(open)) open = sort() === 'z' ? (on.has('q') ? 'q' : '') : sort() === 'c' ? 'l' : 'b';
      if (!same) fit(); draw(); side(); if (!quiet) go?.(z);
    };
    const upTo = () => sort() === 'z' ? IN[M.at] || FA.zrect[M.at]?.[0] || 'world' : 'world', up = () => { if (sort() !== 'w') to(upTo()); };
    const toggle = (k, v) => { on[v ? 'add' : 'delete'](k); saveOn(); draw(); side(); };

    // ---------- mouse, fingers and keys ----------
    const F = new Map(); let gone = 0, last = 0, tick = 0;
    map.addEventListener('pointerdown', e => { if (e.button || e.target.closest('button,a,input,.mvpop')) return; F.set(e.pointerId, [e.clientX, e.clientY]); if (F.size === 1) gone = 0; else gone = 99; try { map.setPointerCapture(e.pointerId); } catch { /* the pointer is gone already */ } });
    map.addEventListener('pointermove', e => {
      const p = F.get(e.pointerId); if (!p) { hover(e); return; } const n = [e.clientX, e.clientY];
      if (F.size === 1) { gone += Math.abs(n[0] - p[0]) + Math.abs(n[1] - p[1]); if (gone > 5) { M.x += n[0] - p[0]; M.y += n[1] - p[1]; map.classList.add('drag'); move(); } } else { const o = [...F.entries()].find(x => x[0] !== e.pointerId)[1], a = Math.hypot(p[0] - o[0], p[1] - o[1]), b = Math.hypot(n[0] - o[0], n[1] - o[1]), r = map.getBoundingClientRect(); M.x += (n[0] - p[0]) / 2; M.y += (n[1] - p[1]) / 2; if (a > 8) zoom(b / a, (n[0] + o[0]) / 2 - r.left, (n[1] + o[1]) / 2 - r.top); }
      F.set(e.pointerId, n);
    });
    const end = e => { const p = F.get(e.pointerId); F.delete(e.pointerId); if (!F.size) map.classList.remove('drag'); if (!p || e.type !== 'pointerup' || gone > 5) return; const t = performance.now(), twice = t - last < 320; last = t; tap(e, twice); };
    map.addEventListener('pointerup', end); map.addEventListener('pointercancel', end);
    const under = e => document.elementsFromPoint(e.clientX, e.clientY).find(n => n.dataset?.zone && map.contains(n))?.dataset.zone;
    const tap = (e, twice) => {
      const [x, y] = spot(e), s = sort(), r = map.getBoundingClientRect(); if (x < 0 || y < 0 || x > 100 || y > 100) return; if (PIN.querySelector('.mvpop')) { PIN.querySelector('.mvpop').remove(); if (s === 'z') return; }
      if (s === 'w') to(x < 45 ? 'K' : 'E'); else if (s === 'c') { const z = under(e); if (z) to(z); } else if (twice) { clearTimeout(tick); zoom(2, e.clientX - r.left, e.clientY - r.top); } else { const n = beside(M.at, x, y), z = M.at; if (n) to(n); else tick = setTimeout(() => M.at === z && here(x, y), 260); }
    };
    const hover = e => { if (e.pointerType !== 'mouse') return; if (e.target.closest('.mvpop,button')) { return; } const [x, y] = spot(e), s = sort(), inside = x >= 0 && y >= 0 && x <= 100 && y <= 100; let t = ''; if (inside) { if (s === 'w') t = x < 45 ? 'Kalimdor' : 'Eastern Kingdoms'; else if (s === 'c') { const z = under(e); if (z) t = `${Z[z].n}${lv(z) ? ` <small>${lv(z)}</small>` : ''}`; } else { const n = beside(M.at, x, y); if (n) t = `Go to ${Z[n].n}${lv(n) ? ` <small>${lv(n)}</small>` : ''}`; } } NAME.hidden = !t; NAME.innerHTML = t; map.classList.toggle('hand', !!t); XY.textContent = inside && s === 'z' ? `${x.toFixed(1)}, ${y.toFixed(1)}` : ''; };
    map.addEventListener('pointerleave', () => { NAME.hidden = true; XY.textContent = ''; });
    map.addEventListener('contextmenu', e => { if (e.target.closest('.mvpop')) return; e.preventDefault(); up(); });
    map.addEventListener('wheel', e => { if (e.target.closest('.mvpop')) return; e.preventDefault(); const r = map.getBoundingClientRect(); zoom(Math.exp(-e.deltaY * (e.deltaMode === 1 ? .05 : .0016)), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
    map.addEventListener('keydown', e => { if (e.target.closest('input,.mvpop')) return; const s = 70, K = { '+': () => zoom(1.4), '=': () => zoom(1.4), '-': () => zoom(1 / 1.4), ArrowLeft: () => { M.x += s; move(); }, ArrowRight: () => { M.x -= s; move(); }, ArrowUp: () => { M.y += s; move(); }, ArrowDown: () => { M.y -= s; move(); }, Backspace: up }[e.key]; if (K) { e.preventDefault(); K(); } });
    new ResizeObserver(() => { const z = M.k / min(), cx = (M.w / 2 - M.x) / M.k, cy = (M.h / 2 - M.y) / M.k; M.w = map.clientWidth || 1; M.h = map.clientHeight || 1; M.k = min() * (isFinite(z) ? Math.max(1, z) : 1); M.x = M.w / 2 - cx * M.k; M.y = M.h / 2 - cy * M.k; hold(); place(); }).observe(map);

    box.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
      if (d.i !== undefined && b.classList.contains('mp')) return show(+d.i);
      if (d.to) return to(d.to); if (d.open) { open = open === d.open ? '' : d.open; if (open && !is(open)) { on.add(open); saveOn(); draw(); } return side(); }
      if (d.pin) { const i = pins.findIndex(p => p.stop && p.n === +d.pin.slice(1) + 1); if (i >= 0) { slide(pins[i].x, pins[i].y, 1.6); setTimeout(() => show(i), 340); } return see(); }
      if (d.xy) { const [x, y] = d.xy.split(',').map(Number), i = pins.findIndex(p => Math.abs(p.x - x) < .06 && Math.abs(p.y - y) < .06 && (p.who || p.rare)); slide(x, y, 1.6); if (i >= 0) setTimeout(() => show(i), 340); return see(); }
      if (d.door) { const [z, x, y] = d.door.split(','); if (sort() === 'c') { const p = FA.toCont(z, +x, +y); slide(p[1], p[2], 2); const i = pins.findIndex(p => p.d && p.d.z === z && p.d.x === +x && p.d.y === +y); if (i >= 0) setTimeout(() => show(i), 340); } else { slide(+x, +y, 1.6); const i = pins.findIndex(p => p.d && p.d.x === +x); if (i >= 0) setTimeout(() => show(i), 340); } return see(); }
      if (d.role) { role = role === d.role ? '' : d.role; if (!is('t')) on.add('t'); draw(); side(); return; }
      if (d.kind) { const h = hid(d.kind); h[h.has(d.n) ? 'delete' : 'add'](d.n); draw(); return side(); } if (d.kall) { const h = hid(d.kall), l = kinds(d.kall); if (h.size) h.clear(); else l.forEach(g => h.add(g[0])); draw(); return side(); }
      if (d.mob) { mob = mob === d.mob ? '' : d.mob; on.add('m'); draw(); side(); return see(); }
      if (d.qw) {
        // where a quest leads: here, or in the zone where its work is
        const id = +d.qw, q = FA.q(id), s = shown; if (quest === id) { quest = null; draw(); return side(); } const zs = [...q.ar.map(a => FA.qzones[a[0]]), q.en ? FA.zof(q.en) : ''].filter(Boolean), z = zs.includes(M.at) ? M.at : zs[0]; if (!z) return FA.notice('Nobody has published the place yet');
        const look = () => { quest = id; draw(); side(); const a = q.ar.filter(a => FA.qzones[a[0]] === z).map(a => [a[1], a[2]]); if (q.en && FA.zof(q.en) === z) a.push([q.en[2], q.en[3]]); if (z === M.at && s && zs.includes(M.at) && a.length) a.push(s); slide(a.reduce((t, p) => t + p[0], 0) / a.length, a.reduce((t, p) => t + p[1], 0) / a.length, 1); see(); };
        if (z === M.at) return look(); FA.notice(`${q.n}: you do this in ${Z[z].n}`); return to(z).then(look);
      }
      if (d.own !== undefined) { const p = pinsOf()[+d.own]; (p.z === M.at ? Promise.resolve() : to(p.z)).then(() => { on.add('p'); draw(); side(); slide(p.x, p.y, 1.6); see(); }); return; }
      if (d.pdel !== undefined) { const l = pinsOf(); l.splice(+d.pdel, 1); savePins(l); draw(); return side(); }
      if (d.m === 'in') zoom(1.5); else if (d.m === 'out') zoom(1 / 1.5); else if (d.m === 'fit') fit(); else if (d.m === 'up') up(); else if (d.m === 'close') close(); else if (d.m === 'popx') b.closest('.mvpop').remove(); else if (d.m === 'qx') { quest = null; draw(); side(); }
      else if (d.m === 'tomtom') { const k = b.closest('.ly').dataset.l, z = M.at; copyAll(k === 'q' ? stops().map(s => [z, s.x, s.y, s.name]) : k === 'r' ? D().rare.filter(r => r[4][0]).map(r => [z, ...r[4][0], r[0]]) : k === 'f' ? pins.filter(p => p.who && p.icon && Object.values(SV).concat('ability_mount_wyvern_01').includes(p.icon) && 'fibs'.includes(p.who[4])).map(p => [z, p.x, p.y, p.who[0]]) : pinsOf().map(p => [p.z, p.x, p.y, p.n])); }
      else if (d.m === 'paste') { const t = box.querySelector('[name=mvpaste]').value, l = []; for (const m of t.matchAll(/\/way\s+(?:#(\d+)|([^\d\n]+?))?\s*(\d{1,2}(?:\.\d+)?)[ ,]+(\d{1,2}(?:\.\d+)?)[ \t]*([^\n]*)/g)) { const z = m[1] ? Object.keys(Z).find(z => Z[z].m === +m[1]) : m[2] ? Object.keys(Z).find(z => Z[z].n.toLowerCase().replace(/^the /, '') === m[2].trim().toLowerCase().replace(/^the /, '')) : Z[M.at] ? M.at : ''; if (z) l.push({ z, x: +m[3], y: +m[4], n: m[5].trim().slice(0, 40) }); } if (l.length) { savePins([...pinsOf(), ...l]); on.add('p'); draw(); side(); } FA.notice(l.length ? `${l.length} ${l.length === 1 ? 'pin' : 'pins'} added` : 'No /way line found in this text'); }
    });
    // on a phone the map is above the list, so bring it back into the window
    const see = () => { const r = map.getBoundingClientRect(); if (r.top < -40) map.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    box.addEventListener('change', e => {
      const t = e.target, d = t.dataset; if (d.lay) return toggle(d.lay, t.checked); if (t.name === 'mvgo') return to(t.value); if (t.name === 'mvq') { every = !!t.value; draw(); return side(); }
      if (d.qd) { FA.setDone(+d.qd, t.checked); t.closest('li').classList.toggle('done', t.checked); document.dispatchEvent(new CustomEvent('fa-done')); return side(); }
      if (d.rd) { const s = new Set(FA.store.get('rares', [])); s[t.checked ? 'add' : 'delete'](+d.rd); FA.store.set('rares', [...s]); draw(); side(); }
    });
    box.addEventListener('input', e => { if (e.target.name === 'mvfind') { find = e.target.value; box.querySelector('#mvmobs').innerHTML = mobs(); } });
    SIDE.addEventListener('pointerover', e => { const b = e.target.closest('[data-hz]'), z = b?.dataset.hz; G.querySelectorAll('.mz.hot').forEach(n => n.classList.remove('hot')); if (z) G.querySelector(`[data-zone="${z}"]`)?.classList.add('hot'); });

    // an address like tanaris, tanaris/51.2,30.4/Name, tanaris/n=Name or tanaris/l=h
    const open2 = async (h, quiet) => { const [z, a, n] = h.split('/').map(x => { try { return decodeURIComponent(x); } catch { return x; } }); mark = null; await to(z || 'world', { quiet: true }); if (!a || !Z[z]) return;
      const c = a.match(/^(\d+(?:\.\d+)?),(\d+(?:\.\d+)?)$/); if (c) { mark = { z, x: +c[1], y: +c[2], n: n || '' }; draw(); slide(mark.x, mark.y, 1.6); return; }
      if (a.startsWith('l=')) { a.slice(2).split('').forEach(k => on.add(k)); open = a[2]; draw(); side(); return; }
      if (a.startsWith('n=')) { const t = a.slice(2), d = D(), s = d.svc.find(v => v[0] === t), r = d.rare.find(v => v[0] === t), m = d.mob.find(v => v[0] === t); if (s) { mark = { z, x: s[2], y: s[3], n: `${s[0]}${s[1] ? `, ${s[1]}` : ''}` }; draw(); slide(s[2], s[3], 1.6); } else if (r) { on.add('r'); open = 'r'; draw(); side(); const i = pins.findIndex(p => p.rare === r); if (i >= 0) { slide(pins[i].x, pins[i].y, 1.4); setTimeout(() => show(i), 340); } } else if (m) { on.add('m'); on.delete('q'); open = 'm'; mob = t; find = t; draw(); side(); } } };
    const best = () => { const m = me(), l = Object.keys(FA.zshape).filter(z => Z[z].hi && (!Z[z].s || Z[z].s === m.side)).map(z => [z, xpOf(fits(z, m), m.lvl)]).sort((a, b) => b[1] - a[1]); return l[0]?.[1] ? l[0][0] : 'world'; };
    M.w = map.clientWidth || 1; M.h = map.clientHeight || 1; M.k = min(); open2(at || (extra ? extra.z : best()));
    return { to: h => open2(h), at: () => M.at, back: () => was.length && to(was.pop(), { back: true }) };
  };

  // ---------- the big map over any page ----------
  FA.mapDialog = (at = '', extra = null) => {
    const d = document.createElement('dialog'), b = document.createElement('div'); d.className = 'mvdlg'; d.append(b); document.body.append(d); d.showModal(); const v = FA.mapView(b, { at: at || (extra ? '' : FA.store.get('map-at', '')), extra, close: () => d.close() });
    d.addEventListener('click', e => { if (e.target === d) d.close(); }); d.addEventListener('close', () => { if (!extra) FA.store.set('map-at', v.at()); d.remove(); }); b.querySelector('.mvmap').focus({ preventScroll: true }); return v;
  };
}
