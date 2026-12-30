// Dungeon page: a list of all 35 dungeons, then the chosen one with its plan, bosses, loot and quests.
{
  const $ = id => document.getElementById(id), D = FA.dungeons;
  const hero = () => FA.store.get('hero', {});
  let cur = null, age = '', lf = '';
  const cls = hero().cls || 'paladin'; FA.setClass(cls);
  const em = t => t.replace(/\*([^*]+)\*/g, '<b class="ab">$1</b>');
  const Q = ['poor', 'common', 'uncommon', 'rare', 'epic', 'legendary'];
  const TAG = { R: 'Rare', S: 'Event', O: 'Optional', Q: 'Quest boss' };
  const icon = n => `https://wow.zamimg.com/images/wow/icons/large/${n}.jpg`;
  const wh = (t, id) => `https://www.wowhead.com/forever/${t}=${id}`;
  const level = () => Math.min(60, Math.max(10, +$('lvl').value || 28));
  const specName = i => { const s = FA.lootSpecs[i], c = FA.classes.find(c => s.startsWith(c.id + '-')); return [s.slice(c.id.length + 1).replace(/-/g, ' ').replace(/^./, x => x.toUpperCase()), c, s]; };

  // ---------- list ----------
  const ROW = 58;
  const list = () => {
    const rows = Math.max(3, Math.floor(($('list').clientHeight - $('bar').offsetHeight - 16) / ROW)), L = level();
    const l = D.filter(d => age === 'new' ? d.isNew : age === 'fit' ? d.lo <= L && L <= d.hi : true);
    $('rows').style.gridTemplateRows = `repeat(${rows},${ROW}px)`;
    $('rows').innerHTML = l.map(d => {
      const g = FA.dun[d.id], fit = d.lo <= L && L <= d.hi;
      return `<button type="button" class="ql dl ${d === cur ? 'on' : ''}" data-id="${d.id}"><b class="${fit ? 'fit' : ''}">${d.lo}–${d.hi}</b><span><strong>${d.name}</strong><small>${d.zone}</small></span><i>${d.isNew ? '<em>New</em><br>' : ''}${g.b.length} ${g.b.length > 1 ? 'bosses' : 'boss'}</i></button>`;
    }).join('') || '<p class="key">No dungeon for this level.</p>';
  };

  // ---------- plan ----------
  const map = d => {
    const p = FA.places[d.at], { coast, allLand, cells } = FA.map, w = 420, h = 250;
    return `<svg class="route" viewBox="${p[0] - w / 2} ${p[1] - h / 2} ${w} ${h}" style="--u:.75" role="img" aria-label="Map with the entrance in ${d.zone}"><defs>${Object.entries(coast).map(([k, c]) => `<clipPath id="land${k}"><path d="${c}"/></clipPath>`).join('')}</defs>
      <path d="${allLand}" fill="none" stroke="#1f5062" stroke-width="16" stroke-linejoin="round"/><path d="${allLand}" fill="#8d9a80"/><g class="mute">${cells}</g><path d="${allLand}" fill="none" stroke="#0a1e29" stroke-width="1.400"/>
      <g transform="translate(${p[0]} ${p[1]}) scale(.8)"><circle r="11" fill="var(--accent)" stroke="#0a1e29" stroke-width="3"/><text class="zn" y="34">${d.name}</text></g></svg>`;
  };
  const top = d => {
    const n = {}; Object.values(FA.loot[d.id] || {}).flat().forEach(id => FA.drops[id][9].forEach(([s, r]) => { if (r < 3) n[s] = (n[s] || 0) + 1; }));
    return Object.entries(n).sort((a, b) => b[1] - a[1]).slice(0, 8);
  };
  const plan = d => {
    const g = FA.dun[d.id], my = hero().side || 'A', xp = g.q.reduce((a, q) => a + (q[1] && q[1] !== my ? 0 : ((FA.dunQuests[d.id] || {})[q[0]] || [[0, 0]])[0][1]), 0), t = top(d);
    const line = g.line && FA.quests.find(q => q.id === g.line);
    $('plan').innerHTML = `<div><h1>${d.name}</h1><p>${g.way}</p>
        <table class="plain"><tbody><tr><th scope="row">Level</th><td><b>${d.lo} to ${d.hi}</b></td></tr><tr><th scope="row">Zone</th><td>${d.zone}</td></tr>${g.t ? `<tr><th scope="row">Takes</th><td>${g.t}</td></tr>` : ''}<tr><th scope="row">Bosses</th><td>${g.b.length}${g.b.some(b => b[2] === 'R') ? `, ${g.b.filter(b => b[2] === 'R').length} of them rare` : ''}</td></tr><tr><th scope="row">Quests</th><td>${g.q.length}${xp ? `, together about ${xp.toLocaleString('en-US')} experience for ${my === 'H' ? 'Horde' : 'Alliance'}` : ''}</td></tr></tbody></table>
        ${line ? `<p>Step by step: <a href="quests.html#${line.id}">${line.name}</a></p>` : ''}${d.id === 'thanes' ? '<p>There is also an <a href="hall-of-thanes.html">illustrated walk through this dungeon</a>.</p>' : ''}
        ${g.old ? '<p class="warn">Tactics for this dungeon still come from Classic guides. Bosses in Forever can differ.</p>' : ''}</div>
      <div><h2>Know before you go</h2><ul class="marks">${g.know.map(x => `<li>${em(x)}</li>`).join('')}</ul>
        ${t.length ? `<h2>Best loot for</h2><p class="key">Items in the top three of a spec before raids.</p><ul class="wants">${t.map(([i, n]) => { const [s, c, id] = specName(i); return `<li><a href="class.html#${id}" style="--c:${c.color}">${s} ${c.name}</a> <b>${n}</b></li>`; }).join('')}</ul>` : ''}</div>
      ${g.trash.length ? `<div><h2>Between the bosses</h2><ul class="marks">${g.trash.map(x => `<li><b>${x[0]}</b><br>${em(x[1])}</li>`).join('')}</ul></div>` : ''}
      <div class="mapbox"><h2>Where it is</h2><p class="key">${d.zone}</p>${map(d)}</div>`;
  };

  // ---------- bosses ----------
  const bosses = d => {
    const g = FA.dun[d.id], L = FA.loot[d.id] || {};
    $('bosses').innerHTML = `<div class="stephead"><h2>${d.name}: ${g.b.length} ${g.b.length > 1 ? 'bosses' : 'boss'}</h2><p class="key">Abilities to watch are in colour. Tick a boss when it is dead.</p></div>
      <ol class="steplist">${g.b.map((b, i) => {
        const best = (L[b[0]] || []).filter(id => FA.drops[id][9].some(x => x[1] < 3)).slice(0, 3);
        return `<li><input class="mark" type="checkbox" id="b${i}" data-n="${i + 1}" aria-label="Dead: ${b[0]}"><div><h3>${b[0]}${b[2] ? ` <em>${TAG[b[2]]}</em>` : ''}</h3><p>${em(b[1])}</p>${best.length ? `<p class="best">${best.map(id => `<a class="${Q[FA.drops[id][1]]}" href="${wh('item', id)}"><img src="${icon(FA.drops[id][2])}" width="22" height="22" alt="" loading="lazy">${FA.drops[id][0]}</a>`).join('')}</p>` : ''}</div></li>`;
      }).join('')}</ol>`;
  };

  // ---------- loot ----------
  const fits = o => !lf || (lf === 'me' ? o[9].some(x => FA.lootSpecs[x[0]].startsWith(cls + '-')) : lf === 'w' ? !!o[6] : o[8] === lf);
  const want = o => {
    const l = lf === 'me' ? o[9].filter(x => FA.lootSpecs[x[0]].startsWith(cls + '-')) : o[9];
    if (!l.length) return '';
    return `<p class="wanted">${l[0][1] === 0 ? 'Best for ' : 'Good for '}${l.filter(x => l[0][1] ? 1 : x[1] === 0).slice(0, 3).map(x => { const [s, c] = specName(x[0]); return `<span style="--c:${c.color}">${s} ${c.name}</span>`; }).join(', ')}${l.length > 3 ? ` and ${l.length - 3} more` : ''}</p>`;
  };
  const row = id => {
    const o = FA.drops[id], [n, q, ic, lvl, st, fx, wp, slot, mat] = o;
    return `<li class="lr"><img src="${icon(ic)}" width="38" height="38" alt="" loading="lazy"><div><a class="${Q[q]}" href="${wh('item', id)}">${n}</a><p>${[[slot, mat && mat !== 'Shield' ? mat.toLowerCase() : mat === 'Shield' ? 'shield' : ''].filter(Boolean).join(', '), lvl ? `level ${lvl}` : ''].filter(Boolean).join(', ')}</p>${wp || st ? `<p class="st">${[wp, st].filter(Boolean).join('. ')}</p>` : ''}${fx ? `<p class="fx">${fx}</p>` : ''}${want(o)}</div></li>`;
  };
  const loot = d => {
    const g = FA.dun[d.id], L = FA.loot[d.id] || {}, names = [...g.b.map(b => b[0]), ...Object.keys(L).filter(k => k[0] === '*')];
    const h = names.map((n, i) => { const l = (L[n] || []).filter(id => fits(FA.drops[id])).sort((a, b) => FA.drops[b][1] - FA.drops[a][1] || FA.drops[b][9].length - FA.drops[a][9].length); return l.length ? `<h3 class="lh">${n[0] === '*' ? n.slice(1) : `<b>${i + 1}</b>${n}`}</h3><ul>${l.map(row).join('')}</ul>` : ''; }).join('');
    $('loot-h').textContent = `${d.name}: loot`;
    $('lootlist').innerHTML = h || `<p class="key">Nothing here matches this filter.</p>`;
    flow();
  };

  // ---------- quests ----------
  const quests = d => {
    const g = FA.dun[d.id], X = FA.dunQuests[d.id] || {}, side = { A: 'Alliance', H: 'Horde', '': 'Both' };
    const me = hero().side || 'A', l = [...g.q].sort((a, b) => (a[1] && a[1] !== me) - (b[1] && b[1] !== me));
    const tr = q => { const x = X[q[0]]; return `<tr class="${q[1] && q[1] !== me ? 'off' : ''}"><td>${q[2] || ''}</td><td><b>${x ? `<a href="${wh('quest', x[0][0])}">${q[0]}</a>` : q[0]}</b><br><span class="s${q[1]}">${side[q[1]]}</span><span class="from">${q[3]}</span></td><td>${q[3]}</td><td>${q[4]}</td><td class="n">${x && x[0][1] ? x[0][1].toLocaleString('en-US') : ''}</td></tr>`; };
    const hasXp = l.some(q => X[q[0]] && X[q[0]][0][1]);
    const per = Math.max(4, Math.floor((FA.strip.clientHeight - 190) / 64)); let h = '';
    for (let i = 0; i < l.length; i += per) h += `<div class="qt">${i ? '<h2>&nbsp;</h2><p class="key">&nbsp;</p>' : `<h2>Quests to collect first</h2><p class="key">Level is the lowest one you can take it at. ${me === 'H' ? 'Alliance' : 'Horde'} quests are at the end.</p>`}<table><thead><tr><th>Lvl</th><th>Quest</th><th>From</th><th>Do</th>${hasXp ? '<th class="n">XP</th>' : ''}</tr></thead><tbody>${l.slice(i, i + per).map(tr).join('')}</tbody></table></div>`;
    $('quests').innerHTML = h;
  };

  const flow = () => document.querySelectorAll('.steplist,#lootlist').forEach(l => { l.style.width = ''; l.style.width = l.scrollWidth + 'px'; });
  const open = (id, go) => {
    const d = D.find(x => x.id === id); if (!d) return false;
    cur = d; FA.store.set('dungeon', id); list(); plan(d); bosses(d); loot(d); quests(d); flow();
    document.title = `${d.name}, dungeon guide`;
    if (go && location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
    requestAnimationFrame(FA.layout); if (go) FA.goTo(go);
    return true;
  };

  $('lvl').value = hero().lvl || 28; $('lf-cls').textContent = FA.classes.find(c => c.id === cls).name;
  $('lvl').addEventListener('input', () => { FA.store.set('hero', { ...hero(), lvl: level() }); list(); FA.layout(); });
  document.querySelectorAll('[name=age]').forEach(r => r.addEventListener('change', () => { age = r.value; list(); requestAnimationFrame(FA.layout); }));
  document.querySelectorAll('[name=lf]').forEach(r => r.addEventListener('change', () => { lf = r.value; loot(cur); requestAnimationFrame(FA.layout); }));
  $('rows').addEventListener('click', e => { const b = e.target.closest('.ql'); if (b) open(b.dataset.id, 'plan'); });

  const hash = () => location.hash.slice(1), known = () => D.some(d => d.id === hash());
  open(hash()) || open(FA.store.get('dungeon', 'dm')) || open('dm');
  addEventListener('hashchange', () => known() && open(hash(), 'plan'));
  addEventListener('load', () => { if (known()) FA.goTo('plan', false); });
  document.fonts?.ready.then(() => { list(); flow(); FA.layout(); });
  let last = FA.strip.clientHeight;
  new ResizeObserver(() => { if (FA.strip.clientHeight !== last) { last = FA.strip.clientHeight; list(); quests(cur); flow(); FA.layout(); } }).observe(FA.strip);
}
