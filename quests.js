// Questline page: a plain list of every questline, then the chosen one with its plan, route map and steps.
{
  const $ = id => document.getElementById(id), esc = s => s.replace(/"/g, '&quot;');
  const hero = FA.store.get('hero', {});
  let side = hero.side || 'A', group = FA.store.get('q-group', ''), cur = null;
  FA.setClass(hero.cls || 'paladin');

  const pick = (v, s = side) => v && typeof v === 'object' && !Array.isArray(v) ? v[s] : v;
  const stepsOf = q => q.steps || q[side];
  const key = q => `trail-${q.id}${q.steps ? '' : '-' + side}`;
  const doneOf = q => new Set(FA.store.get(key(q), []));
  const count = q => { const d = doneOf(q); return stepsOf(q).filter(s => d.has(s[0])).length; };
  const sides = q => q.side === 'A' ? 'Alliance' : q.side === 'H' ? 'Horde' : 'Both factions';

  // ---------- list of all questlines ----------
  const ROW = 66;
  const list = () => {
    const rows = Math.max(3, Math.floor(($('list').clientHeight - $('bar').offsetHeight - 16) / ROW));
    const cells = Object.entries(FA.groups).filter(([g]) => !group || g === group).flatMap(([g, [label]]) => {
      const l = FA.quests.filter(q => q.g === g && (!q.side || q.side === side)).sort((a, b) => pick(a.lvl) - pick(b.lvl));
      return [`<h3 class="gh">${label}<small>${l.length}</small></h3>`, ...l.map(q => {
        const all = stepsOf(q).length, c = count(q), dun = stepsOf(q).filter(s => /Dungeon|Raid/.test(s[3])).length;
        return `<button type="button" class="ql ${q === cur ? 'on' : ''}" data-id="${q.id}"><b>${pick(q.lvl)}</b><span><strong>${q.name}</strong><small><em class="${q.reward[1]}">${q.reward[0]}</em></small></span><i>${c ? `${c} of ${all}` : `${all} steps`}<br>${dun ? `${dun} in dungeons` : 'No dungeon'}</i><u style="width:${c / all * 100}%"></u></button>`;
      })];
    });
    $('rows').style.gridTemplateRows = `repeat(${rows},${ROW}px)`;
    // never leave a group heading alone at the foot of a column
    let n = 0; $('rows').innerHTML = cells.map(c => { let fill = ''; if (c.startsWith('<h3') && n % rows === rows - 1) { fill = '<span></span>'; n++; } n++; return fill + c; }).join('');
  };

  // ---------- where each step happens ----------
  const CITY = { "Morgan's Vigil": 'Burning Steppes', 'Flame Crest': 'Burning Steppes', Lakeshire: 'Redridge Mountains', Redridge: 'Redridge Mountains', Stormwind: 'Elwynn Forest', Cathedral: 'Elwynn Forest', 'Dwarven District': 'Elwynn Forest', 'Lord Grayson': 'Elwynn Forest', Ironforge: 'Dun Morogh', Darnassus: 'Teldrassil', Orgrimmar: 'Durotar', Grommash: 'Durotar', 'Thunder Bluff': 'Mulgore', 'Skywatcher Plateau': 'Mulgore', Undercity: 'Tirisfal Glades', Bulwark: 'Tirisfal Glades', Brill: 'Tirisfal Glades', 'Bandarion Keep': 'Tirisfal Glades', 'Danitha Morr': 'Tirisfal Glades', 'Chillwind Camp': 'Western Plaguelands', Arbington: 'Western Plaguelands', Dithers: 'Tirisfal Glades', Andorhal: 'Western Plaguelands', 'Sorrow Hill': 'Western Plaguelands', Hearthglen: 'Western Plaguelands', "Uther's Tomb": 'Western Plaguelands', 'Caer Darrow': 'Western Plaguelands', Northdale: 'Eastern Plaguelands', Undercroft: 'Eastern Plaguelands', Darrowshire: 'Eastern Plaguelands', "Light's Hope": 'Eastern Plaguelands', Tirion: 'Eastern Plaguelands', Plaguelands: 'Eastern Plaguelands', Gadgetzan: 'Tanaris', 'Caverns of Time': 'Tanaris', Mux: 'Tanaris', 'Grim Batol': 'Wetlands', Menethil: 'Wetlands', Deathstalker: 'Wetlands', "Marshal's Refuge": "Un'Goro Crater", 'Fire Plume': "Un'Goro Crater", "Un'Goro": "Un'Goro Crater", Everlook: 'Winterspring', Darkwhisper: 'Winterspring', Mazthoril: 'Winterspring', "Kel'Theril": 'Winterspring', Keeneye: 'Winterspring', Theramore: 'Dustwallow Marsh', 'Alcaz Island': 'Dustwallow Marsh', Emberstrife: 'Dustwallow Marsh', 'Sentry Point': 'Dustwallow Marsh', 'Booty Bay': 'Stranglethorn Vale', "Grom'gol": 'Stranglethorn Vale', "Kin'weelay": 'Stranglethorn Vale', "Aggro'gosh": 'Stranglethorn Vale', 'Rebel Camp': 'Stranglethorn Vale', 'Vile Reef': 'Stranglethorn Vale', Kargath: 'Badlands', 'Tarren Mill': 'Hillsbrad Foothills', Southshore: 'Hillsbrad Foothills', Hillsbrad: 'Hillsbrad Foothills', Dalaran: 'Alterac Mountains', Modera: 'Alterac Mountains', Crossroads: 'The Barrens', Barrens: 'The Barrens', Ratchet: 'The Barrens', Stonetalon: 'Stonetalon Mountains', 'The same camp': 'Stonetalon Mountains', 'Sentinel Hill': 'Westfall', Moonbrook: 'Westfall', Farholde: 'Riverglades', "Rog'mar": 'Riverglades', Sunnyglade: 'Riverglades', "Twilight's Shroud": 'Riverglades', Ursolan: 'Azshara', Eldarath: 'Azshara', 'Summit of Eternity': 'Mount Hyjal', Sebelia: 'Mount Hyjal', 'Tainted Foothills': 'Mount Hyjal', Elderwild: 'Mount Hyjal', Nordrassil: 'Mount Hyjal', 'Thisalee Crow': 'Mount Hyjal', 'Barrow Deeps': 'Mount Hyjal', Hammerfall: 'Arathi Highlands', Sepulcher: 'Silverpine Forest', "Deliana": 'Dun Morogh', Mokvar: 'Durotar', Gorzeeki: 'Burning Steppes', "Mor'zul": 'Burning Steppes', Bodley: 'Burning Steppes', Rexxar: 'Desolace', 'Loremaster Dibbs': 'Hillsbrad Foothills' };
  const DUN = { 'Blackrock Depths': 'brm', Spire: 'brm', 'Blackrock Mountain': 'brm', 'Ring of Law': 'brm', Kharan: 'brm', Omokk: 'brm', Voone: 'brm', Wyrmthalak: 'brm', Fineous: 'brm', Loregrain: 'brm', Stratholme: 'strat', 'Scarlet Bastion': 'strat', Anthion: 'strat', Scholomance: 'scholo', 'Dire Maul': 'diremaul', Falrin: 'diremaul', Deadmines: 'dm', 'Wailing Caverns': 'wc', 'Blackmaw Hold': 'blackmaw' };
  const HOME = { ruins: 'lordaeron', excavation: 'excavation', dalaran: 'dalaran', drowned: 'drowned', kroldok: 'kroldok', alcaz: 'alcaz', blackmaw: 'blackmaw', shaper: 'shaper' };
  const spot = (q, s) => {
    const seek = t => {
      const z = FA.zones.find(z => t.includes(z[0])); if (z) return [z[1], z[2], z[0]];
      const c = Object.keys(CITY).find(c => t.includes(c)); if (c) { const w = FA.zones.find(z => z[0] === CITY[c]); return [w[1], w[2], w[0]]; }
    };
    const d = Object.keys(DUN).find(d => s[1].includes(d)); if (d) { const p = FA.places[DUN[d]]; return [p[0], p[1], p[3]]; }
    const z = seek(s[1]); if (z) return z;
    if (/Dungeon|Raid/.test(s[3]) && HOME[q.id]) { const p = FA.places[HOME[q.id]]; return [p[0], p[1], p[3]]; }
    return null;
  };
  const span = a => { const o = []; a.forEach(n => { const l = o[o.length - 1]; if (l && n === l[1] + 1) l[1] = n; else o.push([n, n]); }); return o.map(([x, y]) => x === y ? x : `${x}–${y}`).join(', '); };
  const GUIDE = { onyxia: 'ubrs', seal: 'lbrs', skeleton: 'scholo', shadowforge: 'brd', defias: 'dm', fang: 'wc', ruins: 'lordaeron', excavation: 'excavation', dalaran: 'dalaran', drowned: 'drowned', kroldok: 'kroldok', alcaz: 'alcaz', blackmaw: 'blackmaw', shaper: 'shaper' };
  const route = q => {
    const stops = [], path = []; let last = null;
    stepsOf(q).forEach((s, i) => { const p = spot(q, s) || last; if (!p) return; let t = stops.find(o => o.n === p[2]); if (!t) stops.push(t = { x: p[0], y: p[1], n: p[2], i: [] }); t.i.push(i + 1); if (path[path.length - 1] !== t) path.push(t); last = p; });
    if (!stops.length) return '';
    // zoom to the part of the world the questline uses
    let x0 = Math.min(...stops.map(s => s.x)) - 90, x1 = Math.max(...stops.map(s => s.x)) + 90, y0 = Math.min(...stops.map(s => s.y)) - 60, y1 = Math.max(...stops.map(s => s.y)) + 60;
    const w = Math.max(x1 - x0, 330), h = Math.max(y1 - y0, 250); const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, u = Math.max(w / 560, h / 430);
    const { coast, allLand, cells } = FA.map;
    return `<svg class="route" viewBox="${(cx - w / 2).toFixed(0)} ${(cy - h / 2).toFixed(0)} ${w.toFixed(0)} ${h.toFixed(0)}" style="--u:${u.toFixed(3)}" role="img" aria-label="Map of the places in this questline">
      <defs>${Object.entries(coast).map(([k, d]) => `<clipPath id="land${k}"><path d="${d}"/></clipPath>`).join('')}</defs>
      <path d="${allLand}" fill="none" stroke="#1f5062" stroke-width="16" stroke-linejoin="round"/><path d="${allLand}" fill="#8d9a80"/><g class="mute">${cells}</g><path d="${allLand}" fill="none" stroke="#0a1e29" stroke-width="1.400"/>
      <path d="${path.map((p, i) => (i ? 'L' : 'M') + p.x + ' ' + p.y).join('')}" class="way"/>
      ${stops.map(s => { const t = span(s.i), r = t.length > 2 ? 9 + t.length * 3.400 : 13; return `<g transform="translate(${s.x} ${s.y}) scale(${u.toFixed(3)})"><rect x="${-r}" y="-13" width="${2 * r}" height="26" rx="13"/><text y="5.500">${t}</text><text class="zn" y="31">${s.n}</text></g>`; }).join('')}</svg>`;
  };

  // ---------- the chosen questline ----------
  const xy = t => t.replace(/(\d{1,2}(?:\.\d)?), (\d{1,2}(?:\.\d)?)(?![\d.]*%)/g, '<button type="button" class="xy" data-xy="$1 $2" title="Copy as /way for TomTom">$1, $2</button>');
  const plan = q => {
    const r = q.reward;
    $('plan').innerHTML = `<div><h1>${q.name}</h1><p>${q.why}</p>
        <table class="plain"><tbody><tr><th scope="row">From level</th><td><b>${pick(q.lvl)}</b></td></tr><tr><th scope="row">For</th><td>${sides(q)}</td></tr><tr><th scope="row">Takes</th><td>${pick(q.time)}</td></tr><tr><th scope="row">Group</th><td>${q.group}</td></tr><tr><th scope="row">Reward</th><td><b class="${r[1]}">${r[0]}</b><br>${r[2]}</td></tr></tbody></table>
        ${GUIDE[q.id] ? `<p>Bosses and loot: <a href="dungeon.html#${GUIDE[q.id]}">${FA.dungeons.find(d => d.id === GUIDE[q.id]).name}</a></p>` : ''}<h2>Before you go</h2><ul class="marks">${q.need.map(x => `<li>${xy(x)}</li>`).join('')}</ul></div>
      <div><h2>What goes wrong</h2><ul class="marks">${pick(q.tips).map(t => `<li>${t}</li>`).join('')}</ul>
        <h2>How sure we are</h2><p class="key">${q.check}</p><p>${pick(q.src).map(s => `<a href="${s[1]}">${s[0]}</a>`).join(', ')}</p></div>
      <div class="mapbox"><h2>The route</h2><p class="key">Numbers are the steps. Places are approximate.</p>${route(q)}</div>`;
  };

  const steps = q => {
    const l = stepsOf(q), d = doneOf(q);
    $('steps').innerHTML = `<div class="stephead"><h2>${q.name}: ${l.length} steps</h2><p><b id="walked"></b><button type="button" id="again">Clear</button></p><p class="key">Click a number to tick it off, or a coordinate to copy it.</p></div>
      <ol class="steplist">${l.map((s, i) => `<li><input class="mark" type="checkbox" id="s${i}" data-n="${i + 1}" value="${esc(s[0])}" ${d.has(s[0]) ? 'checked' : ''} aria-label="Done: ${esc(s[0])}"><div><h3>${s[0]}${s[3] ? ` <em class="${s[3].toLowerCase()}">${s[3]}</em>` : ''}</h3><p class="at">${xy(s[1])}</p><p>${xy(s[2])}</p></div></li>`).join('')}</ol>`;
    walked(q); flow();
  };
  const walked = q => { $('walked').textContent = `${count(q)} of ${stepsOf(q).length} done`; };
  // The step list fills the height, then continues in the next column
  const flow = () => { const l = document.querySelector('.steplist'); if (!l) return; l.style.width = ''; l.style.width = l.scrollWidth + 'px'; };

  const open = (id, go) => {
    const q = FA.quests.find(x => x.id === id); if (!q) return false;
    if (q.side && q.side !== side) { side = q.side; $('side-' + side.toLowerCase()).checked = true; }
    cur = q; FA.store.set('quest', id); list(); plan(q); steps(q);
    document.title = `${q.name}, questline guide`;
    if (go !== undefined && location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
    requestAnimationFrame(FA.layout); if (go) FA.goTo(go);
    return true;
  };

  $(side === 'H' ? 'side-h' : 'side-a').checked = true;
  document.querySelectorAll('[name=side]').forEach(r => r.addEventListener('change', () => {
    side = r.value; FA.store.set('hero', { ...FA.store.get('hero', {}), side });
    open(cur.side && cur.side !== side ? FA.quests.find(q => !q.side).id : cur.id);
  }));
  document.querySelectorAll('[name=group]').forEach(r => { r.checked = r.value === group; r.addEventListener('change', () => { group = r.value; FA.store.set('q-group', group); list(); requestAnimationFrame(FA.layout); }); });
  $('rows').addEventListener('click', e => { const b = e.target.closest('.ql'); if (b) open(b.dataset.id, 'plan'); });
  $('steps').addEventListener('change', e => { const d = doneOf(cur); d[e.target.checked ? 'add' : 'delete'](e.target.value); FA.store.set(key(cur), [...d]); walked(cur); list(); });
  $('steps').addEventListener('click', e => { if (e.target.id === 'again') { FA.store.set(key(cur), []); steps(cur); list(); } });
  document.addEventListener('click', e => {
    const b = e.target.closest('.xy'); if (!b) return;
    const t = '/way ' + b.dataset.xy; navigator.clipboard?.writeText(t).then(() => FA.notice(`Copied ${t}`), () => FA.notice(t));
  });

  // ---------- class quests ----------
  $('cq').innerHTML = FA.classes.map(c => `<section style="--c:${c.color}"><h3>${FA.icon(c.id)}${c.name}</h3><ol>${FA.classQuests[c.id].map(q => `<li><b>${q[0]}</b><strong>${q[1]}</strong><span>${q[2]}</span></li>`).join('')}</ol></section>`).join('');

  const hash = () => location.hash.slice(1), known = () => FA.quests.some(q => q.id === hash());
  open(hash()) || open(FA.store.get('quest', 'sleepingbag')) || open('sleepingbag');
  addEventListener('hashchange', () => known() && open(hash(), 'plan'));
  addEventListener('load', () => { if (known()) FA.goTo('plan', false); });
  document.fonts?.ready.then(() => { list(); flow(); FA.layout(); });
  let last = FA.strip.clientHeight;
  const size = new ResizeObserver(() => { if (FA.strip.clientHeight !== last) { last = FA.strip.clientHeight; list(); flow(); } });
  size.observe(FA.strip);
}
