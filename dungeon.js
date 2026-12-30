// Dungeon page: a gallery of all 35 dungeons, then the chosen one with its bosses, loot and quests.
{
  const $ = id => document.getElementById(id), D = FA.dungeons;
  const hero = () => FA.store.get('hero', {});
  let cur = null, age = '', side = hero().side || 'A';
  FA.setClass(hero().cls || 'paladin');
  const TAG = { R: 'Rare', S: 'Event', O: 'Optional', Q: 'Quest boss' };
  const level = () => Math.min(60, Math.max(10, +$('lvl').value || 28));
  const specOf = i => { const s = FA.lootSpecs[i], c = FA.classes.find(c => s.startsWith(c.id + '-')); return [s.slice(c.id.length + 1).replace(/-/g, ' ').replace(/^./, x => x.toUpperCase()), c, s]; };

  // ---------- gallery ----------
  const list = () => {
    const L = level(), rows = Math.max(2, Math.round((FA.strip.clientHeight - 100) / 236));
    $('rows').style.gridTemplateRows = `repeat(${rows},minmax(0,1fr))`;
    $('rows').innerHTML = D.filter(d => age === 'new' ? d.isNew : age === 'fit' ? d.lo <= L && L <= d.hi : true).map(d => `<button type="button" data-id="${d.id}" class="${d === cur ? 'on' : ''} ${d.lo <= L && L <= d.hi ? 'fit' : ''}"><svg viewBox="0 0 700 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${FA.gate(d.id)}</svg><b>${d.lo}–${d.hi}</b>${d.isNew ? '<em>New</em>' : ''}<strong>${d.name.replace('Scarlet Monastery', 'SM')}</strong></button>`).join('') || '<p>No dungeon for this level.</p>';
  };

  // ---------- the chosen dungeon ----------
  const plan = d => {
    const g = FA.dun[d.id], line = g.line && FA.quests.find(q => q.id === g.line), n = {};
    Object.values(FA.loot[d.id] || {}).flat().forEach(id => FA.drops[id][9].forEach(([s, r]) => { if (r < 3) n[s] = (n[s] || 0) + 1; }));
    const best = Object.entries(n).sort((a, b) => b[1] - a[1]).slice(0, 5), rare = g.b.filter(b => b[2] === 'R').length;
    $('plan').innerHTML = `<div class="scenic gate"><svg viewBox="0 0 700 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="The entrance">${FA.gate(d.id)}</svg><p class="cap"><strong>${d.name}</strong>Level ${d.lo} to ${d.hi}</p></div>
      <div class="intro"><h1>${d.name}</h1><dl class="big3"><div><dt>Level</dt><dd>${d.lo}–${d.hi}</dd></div><div><dt>Bosses</dt><dd>${g.b.length}</dd></div>${g.t ? `<div class="w"><dt>Time</dt><dd>${g.t}</dd></div>` : ''}<div class="w"><dt>Zone</dt><dd>${d.zone}</dd></div></dl>
        <p class="where"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 017 7c0 5-7 13-7 13S5 14 5 9a7 7 0 017-7zm0 4a3 3 0 100 6 3 3 0 000-6z"/></svg><span>${g.way}</span></p>
        ${best.length ? `<div><h3>Best loot for</h3><p class="chips">${best.map(([i, c]) => { const [s, k, id] = specOf(i); return `<a href="class.html#${id}" style="--c:${k.color}"><svg viewBox="-125 -690 250 250" aria-hidden="true">${FA.hero(k.id)}</svg>${s} ${k.name}</a>`; }).join('')}</p></div>` : ''}
        <p class="jumps"><button type="button" class="go" data-to="bosses">Bosses and loot</button><button type="button" class="go ghost" data-to="quests">${g.q.length} quests</button>${line ? `<a class="go ghost" href="quests.html#${line.id}">Questline</a>` : ''}</p>
        ${g.old ? '<p class="warn">Tactics here still come from Classic guides. Bosses in Forever can differ.</p>' : ''}</div>
      <div class="bring"><h2>Know before you go</h2><ul>${g.know.map(x => `<li>${FA.em(x)}</li>`).join('')}</ul>${d.id === 'thanes' ? '<p><a href="hall-of-thanes.html">Walk through this dungeon in pictures</a></p>' : ''}</div>
      ${g.trash.length ? `<div class="care"><h2>Dangerous on the way</h2><ul>${g.trash.map(x => `<li><strong>${x[0]}</strong>${FA.em(x[1])}</li>`).join('')}</ul></div>` : ''}`;
  };

  const wanted = o => { const l = o[9]; if (!l.length) return ''; const first = l[0][1] === 0, use = l.filter(x => !first || x[1] === 0); return `<p class="wanted">${first ? 'Best for' : 'Good for'} ${use.slice(0, 2).map(x => { const [s, c] = specOf(x[0]); return `<span style="--c:${c.color}">${s} ${c.name}</span>`; }).join(', ')}${l.length > 2 ? ` +${l.length - 2}` : ''}</p>`; };
  const bosses = d => {
    const g = FA.dun[d.id], L = FA.loot[d.id] || {}, split = t => t.split(/(?<=[a-z*)][.!?]) (?=[A-Z"*])/);
    FA.bossView({
      el: $('bosses'), title: d.name, items: FA.drops, extra: wanted, art: ['0 300 700 330', FA.gate(d.id)],
      list: [...g.b.map(b => ({ n: b[0], tag: TAG[b[2]], drops: L[b[0]], body: `<ul class="todo">${split(b[1]).map(x => `<li>${FA.em(x)}</li>`).join('')}</ul>` })),
        ...Object.keys(L).filter(k => k[0] === '*').map(k => ({ n: k.slice(1), num: '', drops: L[k], body: '<p>These do not belong to one boss.</p>' }))]
    });
  };

  // ---------- quests ----------
  const quests = d => {
    const g = FA.dun[d.id], X = FA.dunQuests[d.id] || {}, l = g.q.filter(q => !q[1] || q[1] === side), other = g.q.length - l.length;
    const xp = l.reduce((a, q) => a + (X[q[0]] ? X[q[0]][0][1] : 0), 0), per = Math.max(3, Math.floor((FA.strip.clientHeight - 60) / 108));
    const card = q => { const x = X[q[0]]; return `<li><b>${q[2] || '?'}</b><div><strong>${x ? `<a href="https://www.wowhead.com/forever/quest=${x[0][0]}">${q[0]}</a>` : q[0]}</strong><p>${q[4]}</p><p class="src">${q[3]}${x && x[0][1] ? `. ${x[0][1].toLocaleString('en-US')} XP` : ''}</p></div></li>`; };
    let h = ''; for (let i = 0; i < l.length; i += per) h += `<div class="w2 qcards"><ul>${l.slice(i, i + per).map(card).join('')}</ul></div>`;
    $('quests').innerHTML = `<div class="w2 qhead"><h2>Pick these up first</h2><div class="seg" role="group" aria-label="Faction"><label><input type="radio" name="side" value="A" ${side === 'A' ? 'checked' : ''}><span>Alliance</span></label><label><input type="radio" name="side" value="H" ${side === 'H' ? 'checked' : ''}><span>Horde</span></label></div>
      <p class="how">${l.length} ${l.length === 1 ? 'quest' : 'quests'} for you${xp ? `, together about <b>${xp.toLocaleString('en-US')}</b> experience` : ''}.${other ? ` ${other} more for the other side.` : ''}</p><p class="key">The big number is the lowest level you can take it at.</p></div>${h}`;
  };

  const open = (id, go) => {
    const d = D.find(x => x.id === id); if (!d) return false;
    cur = d; FA.store.set('dungeon', id); list(); plan(d); bosses(d); quests(d);
    document.title = `${d.name}, dungeon guide`;
    if (go && location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
    requestAnimationFrame(FA.layout); if (go) FA.goTo(go);
    return true;
  };

  $('lvl').value = hero().lvl || 28;
  $('lvl').addEventListener('input', () => { FA.store.set('hero', { ...hero(), lvl: level() }); list(); FA.layout(); });
  document.querySelectorAll('[name=age]').forEach(r => r.addEventListener('change', () => { age = r.value; list(); requestAnimationFrame(FA.layout); }));
  $('rows').addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) open(b.dataset.id, 'plan'); });
  $('plan').addEventListener('click', e => { const b = e.target.closest('[data-to]'); if (b) FA.goTo(b.dataset.to); });
  $('quests').addEventListener('change', e => { side = e.target.value; FA.store.set('hero', { ...hero(), side }); quests(cur); requestAnimationFrame(FA.layout); });

  const hash = () => location.hash.slice(1), known = () => D.some(d => d.id === hash());
  open(hash()) || open(FA.store.get('dungeon', 'dm')) || open('dm');
  addEventListener('hashchange', () => known() && open(hash(), 'plan'));
  addEventListener('load', () => { if (known()) FA.goTo('plan', false); });
  let last = FA.strip.clientHeight;
  new ResizeObserver(() => { if (FA.strip.clientHeight !== last) { last = FA.strip.clientHeight; list(); quests(cur); FA.layout(); } }).observe(FA.strip);
}
