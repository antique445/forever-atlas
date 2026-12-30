// Dungeon page: a gallery of all 35 dungeons, then the chosen one with its bosses, loot and quests.
{
  const $ = id => document.getElementById(id), D = FA.dungeons;
  const hero = () => FA.store.get('hero', {});
  let cur = null, age = '', side = hero().side || 'A';
  FA.setClass(hero().cls || 'paladin');
  // the light of each place colours its page
  const TINT = { rfc: '#e8703a', thanes: '#d8a050', dm: '#d08a40', lordaeron: '#5fb88a', wc: '#7ab850', sfk: '#6a8ad8', stocks: '#7a98c8', bfd: '#3ab0b8', excavation: '#a0a850', dalaran: '#a870e0', kraul: '#c07a40', gnomer: '#80c850', smgy: '#c87a70', downs: '#90a850', smlib: '#c05a48', uldaman: '#c89a50', smarm: '#c04a40', drowned: '#4a90d0', smcath: '#d0a060', kroldok: '#c08048', zf: '#dca048', mara: '#b068d8', alcaz: '#5a9a9a', st: '#88b850', brd: '#d8602c', lbrs: '#d07838', ubrs: '#d8502c', dmeast: '#88a848', dmwest: '#4a98d8', dmnorth: '#d09840', blackmaw: '#6a90c8', shaper: '#4aa870', stratlive: '#d85a30', stratud: '#78b850', scholo: '#8a70d0' };
  const TAG = { R: 'Rare', S: 'Event', O: 'Optional', Q: 'Quest boss' };
  const level = () => Math.min(60, Math.max(10, +$('lvl').value || 28));
  const specOf = i => { const s = FA.lootSpecs[i], c = FA.classes.find(c => s.startsWith(c.id + '-')); return [s.slice(c.id.length + 1).replace(/-/g, ' ').replace(/^./, x => x.toUpperCase()), c, s]; };

  // ---------- all dungeons, from the lowest level up ----------
  const PART = [['Your first dungeons', 0, 23], ['The middle levels', 23, 40], ['Getting close to 60', 40, 54], ['For level 60', 54, 99]];
  const list = () => {
    const L = level(), show = D.filter(d => age === 'new' ? d.isNew : age === 'fit' ? d.lo <= L && L <= d.hi : true);
    const card = d => `<a class="dcard ${d.lo <= L && L <= d.hi ? 'fit' : ''}" href="#${d.id}"><img src="img/${d.id}-s.webp" alt="" width="480" height="288" loading="lazy"><b>${d.lo}–${d.hi}</b>${d.isNew ? '<em>New</em>' : ''}<span><strong>${d.name}</strong><small>${d.zone}</small></span></a>`;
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
      <aside class="box"><h3>Way in</h3><p>${g.way}</p>
        ${best.length ? `<h3>Best loot for</h3><ul class="chips">${best.map(([i]) => { const [s, k, id] = specOf(i); return `<li><a href="class.html#${id}">${FA.crest(k.id, 36)}<span>${s} ${k.name}</span></a></li>`; }).join('')}</ul>` : ''}
        <h3>Quests</h3><p>${g.q.length} to pick up. <button type="button" class="link" data-to="quests">See them</button></p>${line ? `<a class="go" href="quests.html#${line.id}">Open the questline</a>` : ''}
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

  // ---------- quests ----------
  const quests = d => {
    const g = FA.dun[d.id], X = FA.dunQuests[d.id] || {}, l = g.q.filter(q => !q[1] || q[1] === side), other = g.q.length - l.length;
    const xp = l.reduce((a, q) => a + (X[q[0]] ? X[q[0]][0][1] : 0), 0);
    const card = q => { const x = X[q[0]]; return `<li><b>${q[2] || '?'}</b><div><strong>${x ? `<a href="https://www.wowhead.com/forever/quest=${x[0][0]}">${q[0]}</a>` : q[0]}</strong><p>${q[4]}</p><p class="src">${q[3]}${x && x[0][1] ? `. ${x[0][1].toLocaleString('en-US')} XP` : ''}</p></div></li>`; };
    $('quests').innerHTML = `<h2>Pick these up first</h2><div class="filters"><div class="seg" role="group" aria-label="Faction"><label><input type="radio" name="side" value="A" ${side === 'A' ? 'checked' : ''}><span>Alliance</span></label><label><input type="radio" name="side" value="H" ${side === 'H' ? 'checked' : ''}><span>Horde</span></label></div>
      <p>${l.length} ${l.length === 1 ? 'quest' : 'quests'} for you${xp ? `, together about <b>${xp.toLocaleString('en-US')}</b> experience` : ''}.${other ? ` ${other} more for the other side.` : ''}</p></div><ul class="qcards">${l.map(card).join('')}</ul><p class="key">The big number is the lowest level you can take it at.</p>`;
  };

  const open = id => {
    const d = D.find(x => x.id === id); if (!d) return false;
    cur = d; FA.store.set('dungeon', id); FA.face('one'); plan(d); bosses(d); quests(d); FA.layout();
    document.title = `${d.name}, dungeon guide`;
    return true;
  };

  $('lvl').value = hero().lvl || 28;
  $('lvl').addEventListener('input', () => { FA.store.set('hero', { ...hero(), lvl: level() }); list(); });
  document.querySelectorAll('[name=age]').forEach(r => r.addEventListener('change', () => { age = r.value; list(); }));
  $('quests').addEventListener('change', e => { side = e.target.value; FA.store.set('hero', { ...hero(), side }); quests(cur); });
  const route = () => { open(location.hash.slice(1)) || gallery(); scrollTo(0, 0); };
  route(); addEventListener('hashchange', route);
}
