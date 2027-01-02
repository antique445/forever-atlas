// Dungeon page: a gallery of all 35 dungeons, then the chosen one with its bosses, loot and quests.
{
  const $ = id => document.getElementById(id), D = FA.dungeons;
  const hero = () => FA.store.get('hero', {});
  let cur = null, age = '', side = hero().side || 'A';
  FA.setClass(hero().cls || 'paladin');
  // the light of each place colours its page
  const TINT = { rfc: '#e8703a', thanes: '#6a8ab8', dm: '#d08a40', lordaeron: '#5fb88a', wc: '#7ab850', sfk: '#6a8ad8', stocks: '#7a98c8', bfd: '#5a80d8', excavation: '#8a88c8', dalaran: '#b088d0', kraul: '#c07a40', gnomer: '#50a898', smgy: '#c87a70', downs: '#90a850', smlib: '#c05a48', uldaman: '#c89a50', smarm: '#c04a40', drowned: '#5ab0b0', smcath: '#d0a060', kroldok: '#8aa0b8', zf: '#dca048', mara: '#b068d8', alcaz: '#90a850', st: '#88b850', brd: '#d8602c', lbrs: '#d07838', ubrs: '#d8502c', dmeast: '#88a848', dmwest: '#4a98d8', dmnorth: '#d09840', blackmaw: '#4aa0b0', shaper: '#6ab060', stratlive: '#d85a30', stratud: '#78b850', scholo: '#8a70d0' };
  const TAG = { R: 'Rare', S: 'Event', O: 'Optional', Q: 'Quest boss' };
  const level = () => Math.min(60, Math.max(10, +$('lvl').value || 28));
  const specOf = i => { const s = FA.lootSpecs[i], c = FA.classes.find(c => s.startsWith(c.id + '-')); return [s.slice(c.id.length + 1).replace(/-/g, ' ').replace(/^./, x => x.toUpperCase()), c, s]; };

  // ---------- all dungeons, from the lowest level up ----------
  const PART = [['Your first dungeons', 0, 23], ['The middle levels', 23, 40], ['Getting close to 60', 40, 54], ['For level 60', 54, 99]];
  const list = () => {
    const L = level(), show = D.filter(d => age === 'new' ? d.isNew : age === 'fit' ? d.lo <= L && L <= d.hi : true);
    const card = d => `<a class="dcard ${d.lo <= L && L <= d.hi ? 'fit' : ''}" href="#${d.id}"><img src="${FA.img(d.id, '-s')}" alt="" width="480" height="288" loading="lazy"><b>${d.lo}–${d.hi}</b>${d.isNew ? '<em>New</em>' : ''}<span><strong>${d.name}</strong><small>${d.zone}</small></span></a>`;
    $('rows').innerHTML = PART.map(([t, a, b]) => { const l = show.filter(d => d.lo >= a && d.lo < b); return l.length ? `<h2>${t}</h2><div class="dcards">${l.map(card).join('')}</div>` : ''; }).join('') || '<p>No dungeon for this level.</p>';
  };
  const gallery = () => {
    cur = null; document.title = 'Dungeon guides'; list(); FA.face('list');
    FA.banner({ img: 'dungeons', title: 'Dungeons', html: `<p class="lead">${D.length} dungeons with every boss, all loot and the quests to pick up first.</p>`, tint: '#6a8fd0' });
  };

  // ---------- the chosen dungeon ----------
  const plan = d => {
    const g = FA.dun[d.id], line = g.line && FA.quests.find(q => q.id === g.line), n = {};
    Object.values(FA.loot[d.id] || {}).flat().forEach(id => FA.drops[id][9].forEach(([s, r]) => { if (r < 3) n[s] = (n[s] || 0) + 1; }));
    const best = Object.entries(n).sort((a, b) => b[1] - a[1]).slice(0, 6);
    FA.banner({ img: d.id, tint: TINT[d.id], over: '<a href="dungeon.html">All dungeons</a>', title: d.name, html: `<dl class="facts"><div><dt>Level</dt><dd>${d.lo}–${d.hi}</dd></div><div><dt>Bosses</dt><dd>${g.b.length}</dd></div>${g.t ? `<div><dt>Time</dt><dd>${g.t}</dd></div>` : ''}<div><dt>Zone</dt><dd>${d.zone}</dd></div></dl>` });
    $('plan').innerHTML = `<div class="two"><div><h2>Know before you go</h2><ul class="ticks">${g.know.map(x => `<li>${FA.em(x)}</li>`).join('')}</ul>
        ${g.trash.length ? `<h2>Dangerous on the way</h2><ul class="danger">${g.trash.map(x => `<li><strong>${x[0]}</strong>${FA.em(x[1])}</li>`).join('')}</ul>` : ''}</div>
      <aside class="box">${best.length ? `<h3>Best loot for</h3><ul class="chips">${best.map(([i]) => { const [s, k, id] = specOf(i); return `<li><a href="class.html#${id}">${FA.crest(k.id, 36)}<span>${s} ${k.name}</span></a></li>`; }).join('')}</ul>` : ''}
        <h3>Quests</h3><p>${FA.dunList(d.id, FA.me()).length} for you to pick up. <button type="button" class="link" data-to="quests">See them</button></p>${line ? `<a class="go" href="quests.html#${line.id}">Open the questline</a>` : ''}
        ${g.old ? '<p class="warn">Tactics here still come from Classic guides. Bosses in Forever can differ.</p>' : ''}</aside></div>`;
  };

  const wanted = o => { const l = o[9]; if (!l.length) return ''; const first = l[0][1] === 0, use = l.filter(x => !first || x[1] === 0); return `<p class="wanted">${first ? 'Best for' : 'Good for'} ${use.slice(0, 2).map(x => { const [s, c] = specOf(x[0]); return `<span style="--c:${c.color}">${s} ${c.name}</span>`; }).join(', ')}${l.length > 2 ? ` +${l.length - 2}` : ''}</p>`; };
  const bosses = d => {
    const g = FA.dun[d.id], L = FA.loot[d.id] || {}, split = t => t.split(/(?<=[a-z*)][.!?]) (?=[A-Z"*])/);
    FA.bossView({
      el: $('bosses'), title: d.name, items: FA.drops, extra: wanted, art: d.id,
      list: [...g.b.map(b => ({ n: b[0], tag: TAG[b[2]], drops: L[b[0]], body: `<ul class="todo">${split(b[1]).map(x => `<li>${FA.em(x)}</li>`).join('')}</ul>` })),
        ...Object.keys(L).filter(k => k[0] === '*').map(k => ({ n: k.slice(1), num: '', drops: L[k], body: '<p>These do not belong to one boss.</p>' }))]
    });
  };

  // ---------- a message for the chat ----------
  const SHORT = { rfc: 'RFC', wc: 'WC', dm: 'Deadmines', sfk: 'SFK', stocks: 'Stockade', bfd: 'BFD', kraul: 'RFK', gnomer: 'Gnomer', smgy: 'SM Graveyard', smlib: 'SM Library', smarm: 'SM Armory', smcath: 'SM Cathedral', downs: 'RFD', uldaman: 'Uldaman', zf: 'ZF', mara: 'Maraudon', st: 'Sunken Temple', brd: 'BRD', dmeast: 'DM East', dmwest: 'DM West', dmnorth: 'DM North', lbrs: 'LBRS', ubrs: 'UBRS', stratlive: 'Strat Live', stratud: 'Strat UD', scholo: 'Scholo' };
  const TANK = ['warrior', 'paladin', 'druid'], HEAL = ['priest', 'paladin', 'shaman', 'druid'], G = { mode: 'g', role: '', need: ['tank', 'healer'], q: true };
  const chat = d => { const m = { ...FA.me(), side }, c = FA.classes.find(c => c.id === m.cls).name.toLowerCase(), n = FA.dunList(d.id, m).filter(x => !FA.isDone(x.q.id)).length, s = SHORT[d.id] || d.name, role = G.role || 'dps', and = l => l.length < 3 ? l.join(' and ') : `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}`; return G.mode === 'g' ? `LFG ${s}, ${m.lvl} ${c} ${role}${G.q && n ? ', doing the quests' : ''}` : `LFM ${s}, need ${and(G.need) || 'one more'}${G.q && n ? `, quest run (${n} ${n === 1 ? 'quest' : 'quests'})` : ''}`; };
  const group = d => { const m = FA.me(), roles = ['dps', ...(TANK.includes(m.cls) ? ['tank'] : []), ...(HEAL.includes(m.cls) ? ['healer'] : [])], seg = (n, l, v) => `<div class="seg" role="group">${l.map(([k, t]) => `<label><input type="radio" name="${n}" value="${k}" ${k === v ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>`; if (!roles.includes(G.role)) G.role = roles[0];
    $('lfg').innerHTML = `<h3>Find a group</h3><div class="filters">${seg('gm', [['g', 'I look for a group'], ['m', 'We look for people']], G.mode)}${G.mode === 'g' ? seg('gr', roles.map(r => [r, { dps: 'Damage', tank: 'Tank', healer: 'Healer' }[r]]), G.role) : ['tank', 'healer', 'dps'].map(r => `<label class="tick"><input type="checkbox" class="check" name="gn" value="${r}" ${G.need.includes(r) ? 'checked' : ''}> ${{ dps: 'Damage', tank: 'Tank', healer: 'Healer' }[r]}</label>`).join('')}<label class="tick"><input type="checkbox" class="check" name="gq" ${G.q ? 'checked' : ''}> With quests</label></div><p class="lfgt"><b>${chat(d)}</b><button type="button" class="go" data-lfg>Copy</button></p>`; };
  $('way').addEventListener('change', e => { const t = e.target; if (t.name === 'gm') G.mode = t.value; else if (t.name === 'gr') G.role = t.value; else if (t.name === 'gq') G.q = t.checked; else if (t.name === 'gn') G.need = ['tank', 'healer', 'dps'].filter(r => r === t.value ? t.checked : G.need.includes(r)); else return; group(cur); });
  $('way').addEventListener('click', e => { if (e.target.closest('[data-lfg]')) FA.copy(chat(cur), 'Copied. Paste it into the chat of the game'); });
  // interactive models of the inside on another fan site
  const IN3D = { thanes: 'hall-of-thanes', rfc: 'ragefire-chasm', lordaeron: 'ruins-of-lordaeron', wc: 'wailing-caverns', dm: 'deadmines', sfk: 'shadowfang-keep', stocks: 'stormwind-stockade', bfd: 'blackfathom-deeps', excavation: 'excavation-site-wetlands', dalaran: 'city-of-dalaran', kraul: 'razorfen-kraul', gnomer: 'gnomeregan', smgy: 'scarlet-monastery-graveyard', smlib: 'scarlet-monastery-library', smarm: 'scarlet-monastery-armory', smcath: 'scarlet-monastery-cathedral', drowned: 'drowned-city', downs: 'razorfen-downs', kroldok: 'kroldok-stronghold', uldaman: 'uldaman', zf: 'zulfarrak', mara: 'maraudon', alcaz: 'alcaz-prison', st: 'sunken-temple', brd: 'blackrock-depths', dmeast: 'dire-maul-east', dmwest: 'dire-maul-west', dmnorth: 'dire-maul-north', blackmaw: 'blackmaw-hold', lbrs: 'lower-blackrock-spire', ubrs: 'upper-blackrock-spire', shaper: 'shapers-terrace', stratlive: 'stratholme', stratud: 'stratholme', scholo: 'scholomance' };

  // ---------- the way there ----------
  const way = d => {
    const g = FA.dun[d.id], w = FA.ways[d.id] || {}, z = {}; (w.d || []).forEach(p => (z[p[0]] ??= []).push(p)); const mine = side === 'H' ? 'H' : 'A', other = mine === 'A' ? 'H' : 'A', N = { A: 'Alliance', H: 'Horde' };
    $('way').innerHTML = `<h2>How to get there</h2><div class="maprow"><div class="stick">${Object.entries(z).map(([id, l]) => FA.zmap({ z: id, pins: l.map((p, i) => ({ x: p[1], y: p[2], n: l.length > 1 ? i + 1 : '★', k: 'door', t: p[3] || d.name })) })).join('')}</div>
      <div><ol class="stairs">${w[mine] ? `<li><b>${N[mine]}.</b> ${w[mine]}</li>` : ''}<li>${w.X || g.way}</li></ol><p><a href="travel.html#~${encodeURIComponent(d.name)}">Plan the way there</a></p>${(w.d || []).length ? `<p class="doors">${w.d.map((p, i) => `<span>${w.d.length > 1 ? `${i + 1}. ` : ''}${p[3] || 'Way in'} ${FA.xy(p[0], p[1], p[2], d.name)}</span>`).join('')}</p>` : ''}${w[other] ? `<p class="key"><b>${N[other]}:</b> ${w[other]}</p>` : ''}${IN3D[d.id] ? `<p>Lost inside? <a href="https://foreverwow.gg/dungeon-map/${IN3D[d.id]}/" target="_blank" rel="noopener">Look at the dungeon in 3D</a> on ForeverWoW, another fan site.</p>` : ''}<div id="lfg" class="box"></div></div></div>`; group(d);
  };

  // ---------- quests ----------
  const quests = d => {
    const m = { ...FA.me(), side }, l = FA.dunList(d.id, m), xp = l.reduce((a, x) => a + (FA.isDone(x.q.id) ? 0 : FA.qxp(x.q, m.lvl)), 0), n = l.filter(x => FA.isDone(x.q.id)).length;
    $('quests').innerHTML = `<h2>Pick these up first</h2><div class="filters">${FA.meBar(FA.clsBar())}</div><p class="lead">${l.length} ${l.length === 1 ? 'quest' : 'quests'} for you${xp ? `, together about <b>${FA.znum(xp)}</b> experience at level ${m.lvl}` : ''}.${n ? ` ${n} done.` : ''}</p><p class="key">Sorted by the place where you begin. Click a quest for its steps, reward and map. Long stories start early, so begin those first.</p><div class="stops">${FA.dunView(d.id, m)}</div>`;
  };

  // ---------- what this character wants from here ----------
  const forme = d => { const el = $('forme'); if (!FA.bestGear) el.innerHTML = '<h2>Loot for you</h2><p>Loading…</p>'; FA.lootReady().then(() => { if (cur !== d) return; el.innerHTML = FA.lootView(d, { ...FA.me(), side }); FA.layout(); }, () => { el.innerHTML = ''; }); };
  $('forme').addEventListener('change', e => { if (e.target.name === 'lspec') { FA.store.set('spec-' + FA.me().cls, e.target.value); forme(cur); } });

  const open = id => {
    const d = D.find(x => x.id === id); if (!d) return false;
    cur = d; FA.store.set('dungeon', id); FA.face('one'); plan(d); way(d); bosses(d); forme(d); quests(d); FA.layout();
    document.title = `${d.name}, dungeon guide`;
    return true;
  };

  $('lvl').value = hero().lvl || 28;
  $('lvl').addEventListener('input', () => { FA.store.set('hero', { ...hero(), lvl: level() }); list(); });
  document.querySelectorAll('[name=age]').forEach(r => r.addEventListener('change', () => { age = r.value; list(); }));
  $('quests').addEventListener('change', e => { if (!FA.meRead(e)) return; side = FA.me().side; $('lvl').value = FA.me().lvl; plan(cur); way(cur); forme(cur); quests(cur); });
  document.addEventListener('fa-done', () => { if (cur) setTimeout(() => { const y = scrollY; quests(cur); scrollTo(0, y); }, 450); });
  const route = () => { const [id, part] = location.hash.slice(1).split('/'); open(id) || gallery(); scrollTo(0, 0); if (part === 'loot') { let n = 0; const go = () => { FA.goTo('forme', false); if (n++ < 8) setTimeout(go, 150); }; go(); } };
  route(); addEventListener('hashchange', route);
}
