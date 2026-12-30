// Quests: find any quest, walk a questline one step at a time, or open one quest with its map and chain.
{
  const $ = id => document.getElementById(id), esc = s => s.replace(/"/g, '&quot;');
  const hero = FA.store.get('hero', {}); FA.setClass(hero.cls || 'paladin');
  let side = hero.side || 'A', cur = null, at = 0;

  const pick = (v, s = side) => v && typeof v === 'object' && !Array.isArray(v) ? v[s] : v;
  const stepsOf = q => q.steps || q[side];
  const key = q => `trail-${q.id}${q.steps ? '' : '-' + side}`;
  const doneOf = q => new Set(FA.store.get(key(q), []));
  const count = q => { const d = doneOf(q); return stepsOf(q).filter(s => d.has(s[0])).length; };
  const PIC = FA.questPic;
  const pic = (id, s) => `<img src="https://wow.zamimg.com/images/wow/icons/large/${PIC[id] || 'inv_misc_note_01'}.jpg" width="${s}" height="${s}" alt="" loading="lazy">`;

  // ---------- all questlines, one box for each kind ----------
  const list = () => {
    $('groups').innerHTML = Object.entries(FA.groups).map(([g, [label, color]]) => {
      const l = FA.quests.filter(q => q.g === g && (!q.side || q.side === side)).sort((a, b) => pick(a.lvl) - pick(b.lvl));
      return `<section class="qgroup" style="--g:${color}"><h2>${label}</h2>${l.map(q => {
        const all = stepsOf(q).length, c = count(q);
        return `<a href="#${q.id}">${pic(q.id, 52)}<span><strong>${q.name}</strong><small>From level ${pick(q.lvl)}${c ? `, ${c} of ${all} done` : ''}</small></span>${c ? `<u style="width:${c / all * 100}%"></u>` : ''}</a>`;
      }).join('')}</section>`;
    }).join('');
  };
  const shelf = () => {
    cur = null; document.title = 'Quest guides'; FA.face('list'); list(); find(); classq();
    FA.banner({ img: 'quests', tint: '#c8a040', title: 'Quests', html: `<p class="lead">${FA.znum(FA.qdb.length)} quests with their places on the map, and ${FA.quests.length} long questlines step by step.</p>` });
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

  // ---------- the exact place of a step, from the quest database ----------
  const ALIAS = { diplomat: { Start: 1274, 'Jorgen and Elling Trias': 1241, 'Watcher Backus': 1243, 'The Defias Docket': 1244, 'Dashel Stonefist': 1246, Mikhail: 1248, 'Tapoke Jahn': 1250, 'Commander Samaul': 1264, 'Sentry Point': 1265, 'Private Hendel': 1324, 'Jaina Proudmoore': 1267 }, cortello: { 'A Soggy Scroll': 625, 'A Musty Scroll': 626 }, darrowshire: { 'Uncle Carlin and Brother Carlin': 5241 }, blackmaw: { 'Missing Scouts, Thinning Their Forces': 86792 } };
  const WORD = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6 }, base = n => n.toLowerCase().replace(/\(.*?\)/g, '').replace(/,? (part )?(\d+|one|two|three|four|five|six)( to \d+)?$/, '').replace(/[^a-z0-9]/g, ''), part = n => { const m = n.toLowerCase().match(/,? (?:part )?(\d+|one|two|three|four|five|six)(?: to \d+)?$/); return m ? WORD[m[1]] || +m[1] : 1; };
  const names = {}; FA.qall().forEach(x => (names[base(x.n)] ??= []).push(x));
  const known = (q, s) => { const a = ALIAS[q.id]?.[s[0]]; if (a) return FA.q(a); const l = (names[base(s[0])] || []).filter(x => !x.d || x.d === side); return l.find(x => part(x.n) === part(s[0])) || l[0] || null; };
  const TOWN = { Stormwind: 'stormwind', Ironforge: 'ironforge', Darnassus: 'darnassus', Orgrimmar: 'orgrimmar', 'Thunder Bluff': 'thunderbluff', Undercity: 'undercity' };
  const zoneMaps = (q, s) => {
    const k = known(q, s); if (k) { const m = FA.qmaps(k, side); if (m.length) return { k, html: m.slice(0, 2).map(x => FA.zmap(x)).join('') }; }
    const p = (s[1] + ' ' + s[2]).match(/(\d{1,2}(?:\.\d)?), (\d{1,2}(?:\.\d)?)(?![\d.]*%)/), t = Object.keys(TOWN).find(t => s[1].includes(t)), w = spot(q, s), z = t ? TOWN[t] : w && Object.keys(FA.zinfo).find(i => FA.zinfo[i].n === w[2]);
    return { k, html: p && z ? FA.zmap({ z, pins: [{ x: +p[1], y: +p[2], n: at + 1, k: 'start', t: s[0] }] }) : '' };
  };

  // ---------- the chosen questline ----------
  const xy = t => t.replace(/(\d{1,2}(?:\.\d)?), (\d{1,2}(?:\.\d)?)(?![\d.]*%)/g, '<button type="button" class="xy" data-xy="$1 $2" title="Copy as /way for TomTom">$1, $2</button>');
  const plan = q => {
    const r = q.reward, dun = GUIDE[q.id] && FA.dungeons.find(d => d.id === GUIDE[q.id]);
    FA.banner({ img: dun ? dun.id : 'quests', tint: '#c8a040', over: '<a href="quests.html">All questlines</a>', title: q.name, html: `<p class="lead">${q.why}</p><dl class="facts"><div><dt>From level</dt><dd>${pick(q.lvl)}</dd></div><div><dt>Steps</dt><dd>${stepsOf(q).length}</dd></div><div><dt>Time</dt><dd>${pick(q.time)}</dd></div><div><dt>Players</dt><dd>${q.group}</dd></div></dl>` });
    $('plan').innerHTML = `<div class="two"><div><h2>Bring with you</h2><ul class="ticks">${q.need.map(x => `<li>${xy(x)}</li>`).join('')}</ul>
        <h2>Watch out</h2><ul class="danger">${pick(q.tips).map(t => `<li>${t}</li>`).join('')}</ul></div>
      <aside class="box"><h3>You get</h3><div class="prize">${pic(q.id, 64)}<div><b class="${r[1]}">${r[0]}</b><p>${r[2]}</p></div></div>
        <p><button type="button" class="go" id="start" data-to="steps">${count(q) ? 'Continue' : 'Start'} step by step</button></p>${dun ? `<p><a href="dungeon.html#${dun.id}">${dun.name} guide</a></p>` : ''}
        <h3>How sure we are</h3><p class="key">${q.check}</p><p class="key">${pick(q.src).map(s => `<a href="${s[1]}">${s[0]}</a>`).join(', ')}</p></aside></div>`;
  };

  // ---------- one step at a time ----------
  const lines = t => t.split(/(?<=[a-z0-9)][.!?]) (?=[A-Z"])/);
  const steps = q => {
    const l = stepsOf(q), d = doneOf(q), s = l[at], last = at === l.length - 1, ok = d.has(s[0]), zm = zoneMaps(q, s), kq = zm.k;
    $('steps').innerHTML = `<h2>Step by step</h2><div class="walkin ${zm.html ? 'mapped' : ''}"><div class="now"><nav class="dots" aria-label="Steps">${l.map((x, i) => `<button type="button" data-at="${i}" class="${d.has(x[0]) ? 'done' : ''}" ${i === at ? 'aria-current="step"' : ''} title="${esc(x[0])}">${i + 1}</button>`).join('')}</nav>
        <article><p class="kindof">Step ${at + 1} of ${l.length}${s[3] ? `<em class="${s[3].toLowerCase()}">${s[3]}</em>` : ''}</p><h3>${s[0]}</h3>
          <p class="where"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 017 7c0 5-7 13-7 13S5 14 5 9a7 7 0 017-7zm0 4a3 3 0 100 6 3 3 0 000-6z"/></svg><span>${xy(s[1])}</span></p>
          <ul class="todo">${lines(s[2]).map(x => `<li>${xy(x)}</li>`).join('')}</ul>${kq ? `<p class="fromdb">${kq.xp ? `${FA.znum(kq.xp)} XP. ` : ''}${kq.it.length ? `Reward: ${kq.it.slice(0, 3).map(i => `<a href="https://www.wowhead.com/forever/item=${i[0]}">${i[1]}</a>`).join(', ')}. ` : ''}<a href="#q${kq.id}">Open this quest</a></p>` : ''}</article>
        <footer><button type="button" class="go ghost" data-go="-1" ${at ? '' : 'disabled'}>Back</button><button type="button" class="go" data-done>${ok ? (last ? 'All done' : 'Next step') : last ? 'Done, finish' : 'Done, next step'}</button></footer></div>
      ${zm.html ? `<div class="sidemaps">${zm.html}</div>` : '<div id="map"></div>'}
      <div class="whole"><div><h3>The whole way</h3><p><b>${count(q)} of ${l.length}</b> done ${count(q) ? '<button type="button" class="link" id="again">Start over</button>' : ''}</p>
        <ol>${l.map((x, i) => `<li class="${d.has(x[0]) ? 'done' : ''}"><button type="button" data-at="${i}" ${i === at ? 'aria-current="step"' : ''}><b>${i + 1}</b><span>${x[0]}</span>${x[3] ? `<em class="${x[3].toLowerCase()}">${x[3]}</em>` : ''}</button></li>`).join('')}</ol></div>${zm.html ? '<div id="map" class="low"></div>' : ''}</div></div>`;
    $('map').innerHTML = route(q);
  };
  const go = i => { at = Math.max(0, Math.min(stepsOf(cur).length - 1, i)); steps(cur); const n = document.querySelector('.now'), y = n.getBoundingClientRect().top; if (y < 0 || y > innerHeight * .6) n.scrollIntoView({ block: 'start' }); };
  const first = q => { const d = doneOf(q), i = stepsOf(q).findIndex(s => !d.has(s[0])); return i < 0 ? 0 : i; };

  const open = id => {
    const q = FA.quests.find(x => x.id === id); if (!q) return false;
    if (q.side && q.side !== side) { side = q.side; $('side-' + side.toLowerCase()).checked = true; }
    cur = q; at = first(q); FA.store.set('quest', id); FA.face('one'); plan(q); steps(q); FA.layout();
    document.title = `${q.name}, questline guide`;
    return true;
  };

  $(side === 'H' ? 'side-h' : 'side-a').checked = true;
  document.querySelectorAll('[name=side]').forEach(r => r.addEventListener('change', () => {
    side = r.value; FA.store.set('hero', { ...FA.store.get('hero', {}), side });
    list(); find(); classq();
  }));
  $('steps').addEventListener('click', e => {
    const a = e.target.closest('[data-at]'), g = e.target.closest('[data-go]');
    if (a) return go(+a.dataset.at);
    if (g) return go(at - 1);
    if (e.target.closest('[data-done]')) { const d = doneOf(cur); d.add(stepsOf(cur)[at][0]); FA.store.set(key(cur), [...d]); go(at + 1); document.querySelector('[data-done]').focus({ preventScroll: true }); }
    if (e.target.id === 'again') { FA.store.set(key(cur), []); go(0); }
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('.xy[data-xy]'); if (!b) return;
    const t = '/way ' + b.dataset.xy; navigator.clipboard?.writeText(t).then(() => FA.notice(`Copied ${t}`), () => FA.notice(t));
  });

  // ---------- find any quest ----------
  let F = { t: '', z: '', fit: false, item: false, n: 25 };
  const ZN = Object.entries(FA.zinfo).sort((a, b) => a[1].n.localeCompare(b[1].n));
  const find = () => {
    $('find').innerHTML = `<h2>Find a quest</h2><div class="filters"><label class="lvlbox wide"><span class="sr">Name of the quest or of a person</span><input type="search" name="qt" placeholder="Quest, person or reward" value="${esc(F.t)}" autocomplete="off"></label><label class="lvlbox">Starts in <select name="qz"><option value="">any zone</option>${ZN.map(([i, z]) => `<option value="${i}" ${i === F.z ? 'selected' : ''}>${z.n}</option>`).join('')}</select></label>${FA.meBar()}${FA.clsBar()}<label class="tick"><input type="checkbox" class="check" name="qf" ${F.fit ? 'checked' : ''}> Fits my level</label><label class="tick"><input type="checkbox" class="check" name="qi" ${F.item ? 'checked' : ''}> Gives an item</label></div><div id="hits"></div>`; hits();
  };
  const hits = () => {
    const m = FA.me(), t = F.t.trim().toLowerCase(), any = t || F.z || F.fit || F.item, sc = q => q.n.toLowerCase().startsWith(t) ? 0 : q.n.toLowerCase().includes(t) ? 1 : 2;
    let l = FA.qall().filter(q => FA.qfits(q, m) && (!F.z || q.st.some(p => FA.zof(p) === F.z)) && (!F.fit && any || FA.qgood(q, m.lvl)) && (!F.item || q.it.length) && (!t || q.n.toLowerCase().includes(t) || t.length > 2 && (q.st.some(p => p[0].toLowerCase().includes(t)) || q.en && q.en[0].toLowerCase().includes(t) || q.it.some(i => i[1].toLowerCase().includes(t)))));
    l = l.sort((a, b) => t ? sc(a) - sc(b) || a.l - b.l : Math.abs(a.l - m.lvl) - Math.abs(b.l - m.lvl) || b.xp - a.xp);
    $('hits').innerHTML = `<p>${any ? `<b>${FA.znum(l.length)}</b> ${l.length === 1 ? 'quest' : 'quests'} found for your side and class.` : `Quests for level ${m.lvl}. Write a name to search in all of them.`}</p>${l.length ? `<div class="stop"><ul class="qlist">${l.slice(0, any ? F.n : 8).map(q => { const p = FA.qstart(q, m.side); return FA.qrow(q, { side: m.side, L: m.lvl, where: p ? `From ${FA.at(p)}` : '' }); }).join('')}</ul></div>` : ''}${any && l.length > F.n ? '<p class="moreline"><button type="button" class="go ghost" data-moreq>Show more</button></p>' : ''}`;
  };

  // ---------- one quest ----------
  const one = id => {
    const q = FA.q(id); if (!q) return false; cur = null; const m = FA.me(); if (q.d && q.d !== m.side) m.side = q.d;
    const p = FA.qstart(q, m.side), z = p && FA.zof(p), d = FA.qdungeon(q.id), nx = []; let f = q; while (f && nx.length < 14) { f = f.nx.map(FA.q).filter(x => x && !nx.includes(x) && x !== q && (!x.d || x.d === m.side))[0]; if (f) nx.push(f); }
    const chain = [...FA.qchain(q, m.side), q, ...nx], near = z && p.length > 3 ? FA.qall().filter(x => x !== q && FA.qfits(x, m) && Math.abs(x.l - q.l) < 7 && !chain.includes(x) && x.st.some(s => FA.zof(s) === z && Math.hypot(s[2] - p[2], (s[3] - p[3]) / 1.5) < 4)).slice(0, 14) : [];
    FA.face('quest'); document.title = `${q.n}, quest`;
    FA.banner({ img: d ? d : z ? `zones/${z}` : 'quests', tint: '#c8a040', over: `<a href="quests.html">All quests</a>`, title: q.n, html: `<dl class="facts">${[['Level', q.l || q.r || ''], ['Needs level', q.r], ['Side', q.d === 'A' ? 'Alliance' : q.d === 'H' ? 'Horde' : 'Both'], ['Experience', q.xp ? FA.znum(q.xp) : ''], ['Money', q.g ? FA.coins(q.g) : ''], ['Class', q.c.map(c => FA.classes.find(x => x.id === c).name).join(', ')], ['Race', q.race]].filter(x => x[1]).map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>` });
    $('quest').innerHTML = `<h2>What to do</h2><p><label class="tick"><input type="checkbox" class="check" name="qdone" value="${q.id}" ${FA.isDone(q.id) ? 'checked' : ''}> I have finished this quest</label></p>${FA.qview(q, { side: m.side, big: true })}<p class="links">${d ? `<a href="dungeon.html#${d}">${FA.dungeons.find(x => x.id === d).name} guide</a>` : ''}${z ? `<a href="zones.html#${z}">All quests in ${FA.zinfo[z].n}</a>` : ''}<a href="https://www.wowhead.com/forever/quest=${q.id}">Read it on Wowhead</a></p>`;
    $('chain').classList.toggle('none', chain.length < 2); $('chain').innerHTML = `<h2>The whole story</h2><p class="key">${chain.length} quests in this order. Tick them as you go.</p><div class="stop"><ul class="qlist">${chain.map(x => { const s = FA.qstart(x, m.side); return FA.qrow(x, { side: m.side, where: s ? `From ${FA.at(s)}` : '' }).replace('class="qr ', `class="qr ${x === q ? 'here ' : ''}`); }).join('')}</ul></div>`;
    $('near').classList.toggle('none', !near.length); $('near').innerHTML = `<h2>Take these too</h2><p class="key">They start at the same place and have a similar level.</p><div class="stop"><ul class="qlist">${near.map(x => { const s = x.st.find(s => FA.zof(s) === z); return FA.qrow(x, { side: m.side, where: `From ${FA.at(s)}` }); }).join('')}</ul></div>`;
    FA.layout(); return true;
  };

  // ---------- class quests ----------
  const classq = () => {
    const m = FA.me(), l = FA.qall().filter(q => q.c.length && q.c.includes(m.cls) && FA.qfits(q, m)).sort((a, b) => a.r - b.r || a.ch.length - b.ch.length), g = [['Level 1 to 19', 0, 20], ['Level 20 to 39', 20, 40], ['Level 40 to 59', 40, 60], ['Level 60', 60, 99]];
    $('mycq').innerHTML = `<h2>${FA.crest(m.cls, 40)}All ${FA.classes.find(c => c.id === m.cls).name} quests</h2><div class="filters">${FA.clsBar()}</div>${g.map(([t, a, b]) => { const x = l.filter(q => q.r >= a && q.r < b); return x.length ? `<details ${m.lvl >= a && m.lvl < b ? 'open' : ''}><summary>${t} <small>${x.length} ${x.length === 1 ? 'quest' : 'quests'}</small></summary><div class="stop"><ul class="qlist">${x.map(q => { const s = FA.qstart(q, m.side); return FA.qrow(q, { side: m.side, note: `from level ${q.r}`, where: s ? `From ${FA.at(s)}` : '' }); }).join('')}</ul></div></details>` : ''; }).join('')}`;
  };
  $('cq').innerHTML = FA.classes.map(c => `<section style="--c:${c.color}"><header style="background-image:url(img/${c.id}-s.webp)"><svg viewBox="-210 -720 420 330" aria-hidden="true">${FA.hero(c.id)}</svg><h3>${FA.crest(c.id, 44)}${c.name}</h3></header><ol>${FA.classQuests[c.id].map(q => `<li><b>${q[0]}</b><div><strong>${q[1]}</strong><p>${q[2]}</p></div></li>`).join('')}</ol></section>`).join('');

  const route2 = () => { const h = location.hash.slice(1), n = h.match(/^q(\d+)$/); (n ? one(+n[1]) : open(h)) || shelf(); if (!$(h) || document.body.dataset.face !== 'list') scrollTo(0, 0); };
  let wait; $('find').addEventListener('input', e => { if (e.target.name !== 'qt') return; F.t = e.target.value; F.n = 25; clearTimeout(wait); wait = setTimeout(hits, 160); });
  document.addEventListener('click', e => { if (e.target.closest('[data-moreq]')) { F.n += 40; hits(); } });
  document.addEventListener('change', e => { const t = e.target; if (t.name === 'qdone') FA.setDone(+t.value, t.checked); else if (t.name === 'qz') { F.z = t.value; F.n = 25; hits(); } else if (t.name === 'qf') { F.fit = t.checked; hits(); } else if (t.name === 'qi') { F.item = t.checked; hits(); } else if (document.body.dataset.face === 'list' && t.closest('#find,#mycq') && FA.meRead(e)) { side = FA.me().side; $(side === 'H' ? 'side-h' : 'side-a').checked = true; list(); find(); classq(); } });
  route2(); addEventListener('hashchange', route2);
  let wide = innerWidth; addEventListener('resize', () => { if (cur && innerWidth !== wide) { wide = innerWidth; $('map').innerHTML = route(cur); } });
}
