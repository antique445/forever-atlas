// Questline page: pick a questline, read what it is, then walk it one step at a time.
{
  const $ = id => document.getElementById(id), esc = s => s.replace(/"/g, '&quot;');
  const hero = FA.store.get('hero', {});
  let side = hero.side || 'A', cur = null, at = 0;

  const pick = (v, s = side) => v && typeof v === 'object' && !Array.isArray(v) ? v[s] : v;
  const stepsOf = q => q.steps || q[side];
  const key = q => `trail-${q.id}${q.steps ? '' : '-' + side}`;
  const doneOf = q => new Set(FA.store.get(key(q), []));
  const count = q => { const d = doneOf(q); return stepsOf(q).filter(s => d.has(s[0])).length; };
  const PIC = { onyxia: 'inv_jewelry_talisman_11', seal: 'inv_jewelry_ring_01', skeleton: 'inv_misc_key_11', shadowforge: 'inv_misc_key_08', brooch: 'item_icecrownnecklaced', tier05: 'inv_helmet_06', fordring: 'inv_jewelry_talisman_07', kharan: 'inv_jewelry_ring_05', linken: 'inv_weapon_shortblade_10', hyjal: 'inv_letter_15', darrowshire: 'inv_misc_book_04', barov: 'inv_misc_bell_01', sleepingbag: 'inv_fabric_linen_01', defias: 'inv_chest_leather_03', fang: 'inv_weapon_glave_01', cortello: 'inv_misc_bag_10', diplomat: 'inv_jewelry_ring_15', charger: 'ability_mount_charger', dreadsteed: 'ability_mount_dreadsteed', ruins: 'inv_misc_bone_humanskull_01', excavation: 'inv_misc_monsterclaw_04', dalaran: 'inv_misc_key_14', drowned: 'inv_misc_gem_pearl_04', kroldok: 'inv_misc_key_03', alcaz: 'inv_box_01', blackmaw: 'inv_jewelry_ring_03', shaper: 'inv_misc_eye_01' };
  const pic = (id, s) => `<img src="https://wow.zamimg.com/images/wow/icons/large/${PIC[id] || 'inv_misc_note_01'}.jpg" width="${s}" height="${s}" alt="" loading="lazy">`;

  // ---------- all questlines, one column for each kind ----------
  const list = () => {
    $('groups').innerHTML = Object.entries(FA.groups).map(([g, [label, color]]) => {
      const l = FA.quests.filter(q => q.g === g && (!q.side || q.side === side)).sort((a, b) => pick(a.lvl) - pick(b.lvl));
      return `<div class="qgroup" style="--g:${color}"><h2>${label}</h2>${l.map(q => {
        const all = stepsOf(q).length, c = count(q);
        return `<button type="button" data-id="${q.id}" class="${q === cur ? 'on' : ''}">${pic(q.id, 48)}<span><strong>${q.name}</strong><small>From level ${pick(q.lvl)}${c ? `, ${c} of ${all} done` : ''}</small></span>${c ? `<u style="width:${c / all * 100}%"></u>` : ''}</button>`;
      }).join('')}</div>`;
    }).join('');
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
  const GUIDE = { onyxia: 'ubrs', seal: 'lbrs', skeleton: 'scholo', shadowforge: 'brd', defias: 'dm', fang: 'wc', ruins: 'lordaeron', excavation: 'excavation', dalaran: 'dalaran', drowned: 'drowned', kroldok: 'kroldok', alcaz: 'alcaz', blackmaw: 'blackmaw', shaper: 'shaper' };
  const placesOf = q => { let last = null; return stepsOf(q).map(s => last = spot(q, s) || last); };
  // Close to the place of this step, with the whole world in the corner
  const route = q => {
    const P = placesOf(q), here = P[at] || P.find(Boolean); if (!here) return '';
    const path = []; P.forEach(p => { if (p && (!path.length || path[path.length - 1][2] !== p[2])) path.push(p); });
    const stops = [...new Map(P.filter(Boolean).map(p => [p[2], p])).values()], names = new Set(stops.map(p => p[2]));
    const box = $('map').getBoundingClientRect(), W = Math.max(280, box.width), H = Math.max(240, box.height);
    const w = Math.max(250, 250 * W / H), h = w * H / W, x = here[0] - w / 2, y = here[1] - h * .46, u = w / W, { coast, allLand, cells } = FA.map;
    const line = path.map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1]).join('');
    const boxes = [];
    const free = (px, py, text, size, dy) => { const hw = text.length * size * .3 + 6, X = (px - x) / u, Y = (py - y) / u + dy, b = [X - hw, Y - size, X + hw, Y + 5]; if (b[0] < 4 || b[2] > W - 4 || b[1] < 4 || b[3] > H - 4 || boxes.some(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1])) return false; boxes.push(b); return true; };
    free(here[0], here[1], here[2], 20, 62); boxes.push([W / 2 - 36, H * .46 - 36, W / 2 + 36, H * .46 + 36], [W * .52, H - W * .3, W, H]);
    const named = new Set(stops.filter(p => p[2] !== here[2] && free(p[0], p[1], p[2], 15, 29)).map(p => p[2]));
    const near = FA.zones.filter(z => !names.has(z[0]) && free(z[1], z[2], z[0], 14, 0));
    const land = `<path d="${allLand}" fill="none" stroke="#1f6478" stroke-width="18" stroke-linejoin="round"/><path d="${allLand}" fill="#8d9a80"/>`;
    return `<svg viewBox="${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" style="--u:${u.toFixed(3)}" role="img" aria-label="Map. This step is in ${here[2]}.">
      <defs>${Object.entries(coast).map(([k, d]) => `<clipPath id="land${k}"><path d="${d}"/></clipPath>`).join('')}</defs>${land}<g class="cells">${cells}</g><path d="${allLand}" fill="none" stroke="#0a1e29" stroke-width="1.500"/>
      <path d="${line}" class="way"/>${near.map(z => `<g transform="translate(${z[1]} ${z[2]}) scale(${u.toFixed(3)})"><text class="zfar" text-anchor="middle">${z[0]}</text></g>`).join('')}
      ${stops.filter(p => p[2] !== here[2]).map(p => `<g class="stop" transform="translate(${p[0]} ${p[1]}) scale(${u.toFixed(3)})"><circle class="dot" r="9"/>${named.has(p[2]) ? `<text class="zn" y="29">${p[2]}</text>` : ''}</g>`).join('')}
      <g class="stop now" transform="translate(${here[0]} ${here[1]}) scale(${u.toFixed(3)})"><circle class="ring" r="36"/><circle class="dot" r="22"/><text y="8">${at + 1}</text><text class="zn" y="62">${here[2]}</text></g></svg>
      <svg class="mini" viewBox="40 46 1130 630" aria-hidden="true">${land}<path d="${line}" fill="none" stroke="#fff" stroke-width="7" opacity=".7"/><circle cx="${here[0]}" cy="${here[1]}" r="34" fill="#d3331b" stroke="#fff" stroke-width="10"/></svg>`;
  };

  // ---------- the chosen questline ----------
  const xy = t => t.replace(/(\d{1,2}(?:\.\d)?), (\d{1,2}(?:\.\d)?)(?![\d.]*%)/g, '<button type="button" class="xy" data-xy="$1 $2" title="Copy as /way for TomTom">$1, $2</button>');
  const plan = q => {
    const r = q.reward, dun = GUIDE[q.id] && FA.dungeons.find(d => d.id === GUIDE[q.id]);
    $('plan').innerHTML = `<div class="what"><h1>${q.name}</h1><p class="how">${q.why}</p>
        <div class="prize">${pic(q.id, 84)}<div><small>You get</small><b class="${r[1]}">${r[0]}</b><p>${r[2]}</p></div></div>
        <dl class="big3"><div><dt>From level</dt><dd>${pick(q.lvl)}</dd></div><div><dt>Steps</dt><dd>${stepsOf(q).length}</dd></div><div class="w"><dt>Time</dt><dd>${pick(q.time)}</dd></div><div class="w"><dt>Players</dt><dd>${q.group}</dd></div></dl>
        <p class="jumps"><button type="button" class="go" id="start">${count(q) ? 'Continue' : 'Start'} step by step</button>${dun ? `<a class="go ghost" href="dungeon.html#${dun.id}">${dun.name}</a>` : ''}</p></div>
      <div class="bring"><h2>Before you go</h2><ul>${q.need.map(x => `<li>${xy(x)}</li>`).join('')}</ul></div>
      <div class="care"><h2>Watch out</h2><ul>${pick(q.tips).map(t => `<li>${t}</li>`).join('')}</ul><details><summary>How sure we are</summary><p>${q.check}</p><p>${pick(q.src).map(s => `<a href="${s[1]}">${s[0]}</a>`).join(', ')}</p></details></div>`;
  };

  // ---------- one step at a time ----------
  const lines = t => t.split(/(?<=[a-z0-9)][.!?]) (?=[A-Z"])/);
  const steps = q => {
    const l = stepsOf(q), d = doneOf(q), s = l[at], last = at === l.length - 1, ok = d.has(s[0]);
    $('steps').innerHTML = `<div class="now"><nav class="dots" aria-label="Steps">${l.map((x, i) => `<button type="button" data-at="${i}" class="${d.has(x[0]) ? 'done' : ''}" ${i === at ? 'aria-current="step"' : ''} title="${esc(x[0])}">${i + 1}</button>`).join('')}</nav>
        <article><p class="kindof">Step ${at + 1} of ${l.length}${s[3] ? `<em class="${s[3].toLowerCase()}">${s[3]}</em>` : ''}</p><h2>${s[0]}</h2>
          <p class="where"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 017 7c0 5-7 13-7 13S5 14 5 9a7 7 0 017-7zm0 4a3 3 0 100 6 3 3 0 000-6z"/></svg><span>${xy(s[1])}</span></p>
          <ul class="todo">${lines(s[2]).map(x => `<li>${xy(x)}</li>`).join('')}</ul></article>
        <footer><button type="button" class="go ghost" data-go="-1" ${at ? '' : 'disabled'}>Back</button><button type="button" class="go" data-done>${ok ? (last ? 'All done' : 'Next step') : last ? 'Done, finish' : 'Done, next step'}</button></footer></div>
      <div id="map"></div>
      <div class="whole"><h2>The whole way</h2><p><b>${count(q)} of ${l.length}</b> done ${count(q) ? '<button type="button" class="link" id="again">Start over</button>' : ''}</p>
        <ol>${l.map((x, i) => `<li class="${d.has(x[0]) ? 'done' : ''}"><button type="button" data-at="${i}" ${i === at ? 'aria-current="step"' : ''}><b>${i + 1}</b><span>${x[0]}</span>${x[3] ? `<em class="${x[3].toLowerCase()}">${x[3]}</em>` : ''}</button></li>`).join('')}</ol></div>`;
    $('map').innerHTML = route(q);
  };
  const go = i => { const keep = document.querySelector('.whole ol')?.scrollTop; at = Math.max(0, Math.min(stepsOf(cur).length - 1, i)); steps(cur); const o = document.querySelector('.whole ol'); if (o) o.scrollTop = keep || 0; };
  const first = q => { const d = doneOf(q), i = stepsOf(q).findIndex(s => !d.has(s[0])); return i < 0 ? 0 : i; };

  const open = (id, to) => {
    const q = FA.quests.find(x => x.id === id); if (!q) return false;
    if (q.side && q.side !== side) { side = q.side; $('side-' + side.toLowerCase()).checked = true; }
    cur = q; at = first(q); FA.store.set('quest', id); list(); plan(q); steps(q);
    document.title = `${q.name}, questline guide`;
    if (to !== undefined && location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
    requestAnimationFrame(FA.layout); if (to) FA.goTo(to);
    return true;
  };

  $(side === 'H' ? 'side-h' : 'side-a').checked = true;
  document.querySelectorAll('[name=side]').forEach(r => r.addEventListener('change', () => {
    side = r.value; FA.store.set('hero', { ...FA.store.get('hero', {}), side });
    open(cur.side && cur.side !== side ? FA.quests.find(q => !q.side).id : cur.id);
  }));
  $('groups').addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) open(b.dataset.id, 'plan'); });
  $('plan').addEventListener('click', e => { if (e.target.id === 'start') FA.goTo('steps'); });
  $('steps').addEventListener('click', e => {
    const a = e.target.closest('[data-at]'), g = e.target.closest('[data-go]');
    if (a) return go(+a.dataset.at);
    if (g) return go(at - 1);
    if (e.target.closest('[data-done]')) { const d = doneOf(cur); d.add(stepsOf(cur)[at][0]); FA.store.set(key(cur), [...d]); go(at + 1); list(); document.querySelector('[data-done]').focus(); }
    if (e.target.id === 'again') { FA.store.set(key(cur), []); go(0); list(); }
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('.xy'); if (!b) return;
    const t = '/way ' + b.dataset.xy; navigator.clipboard?.writeText(t).then(() => FA.notice(`Copied ${t}`), () => FA.notice(t));
  });

  // ---------- class quests ----------
  $('cq').innerHTML = FA.classes.map(c => `<section style="--c:${c.color}"><svg viewBox="-170 -720 340 300" aria-hidden="true">${FA.hero(c.id)}</svg><h3>${c.name}</h3><ol>${FA.classQuests[c.id].map(q => `<li><b>${q[0]}</b><strong>${q[1]}</strong><span>${q[2]}</span></li>`).join('')}</ol></section>`).join('');

  const hash = () => location.hash.slice(1), known = () => FA.quests.some(q => q.id === hash());
  open(hash()) || open(FA.store.get('quest', 'sleepingbag')) || open('sleepingbag');
  addEventListener('hashchange', () => known() && open(hash(), 'plan'));
  addEventListener('load', () => { if (known()) FA.goTo('plan', false); });
  let last = FA.strip.clientHeight + FA.strip.clientWidth;
  const size = new ResizeObserver(() => { const n = FA.strip.clientHeight + FA.strip.clientWidth; if (n !== last) { last = n; steps(cur); FA.layout(); } });
  size.observe(FA.strip);
}
