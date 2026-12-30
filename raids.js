// Raid page: three raids, bosses one at a time with advice for your role, loot and Tier 1 sets.
{
  const $ = id => document.getElementById(id), R = FA.raids;
  const hero = () => FA.store.get('hero', {}); let cls = hero().cls || 'paladin'; FA.setClass(cls);
  let cur = null, role = FA.store.get('role', ''), view = null;
  const Q = ['poor', 'common', 'uncommon', 'rare', 'epic', 'legendary'];
  const ROLES = [['Tank', 'tank', 'Tank'], ['Healer', 'heal', 'Healer'], ['Damage', 'dps', 'Damage']];
  const xy = t => t.replace(/(\d{1,2}\.\d), (\d{1,2}\.\d)/g, '<button type="button" class="xy" data-xy="$1 $2" title="Copy as /way for TomTom">$1, $2</button>');

  const TINT = { barrow: '#4ab090', hyjal: '#5a9ab8', onyxia: '#e0602c' };
  const gates = () => {
    cur = null; document.title = 'Raid guides'; FA.face('list'); tier();
    FA.banner({ img: 'hyjal', tint: '#5a9ab8', title: 'Raids', html: '<p class="lead">Three raids at level 60. Bosses, your job in each fight, loot and Tier 1.</p>' });
    $('all').innerHTML = `<div class="raidgates">${R.map(x => `<a class="dcard" href="#${x.id}"><img src="img/${x.id}.webp" alt="" width="1600" height="760"><b>${x.size} players</b><span><strong>${x.name}</strong><small>${x.b.length} ${x.b.length > 1 ? 'bosses' : 'boss'}. ${x.where}</small></span></a>`).join('')}</div>`;
  };
  const know = r => {
    const line = FA.quests.find(q => q.id === r.line);
    FA.banner({ img: r.id, tint: TINT[r.id], over: '<a href="raids.html">All raids</a>', title: r.name, html: `<dl class="facts"><div><dt>Players</dt><dd>${r.size}</dd></div><div><dt>Bosses</dt><dd>${r.b.length}</dd></div><div><dt>Where</dt><dd>${r.where}</dd></div></dl>` });
    $('know').innerHTML = `<div class="two"><div><h2>Know before you go</h2><ul class="ticks">${r.know.map(k => `<li>${xy(k)}</li>`).join('')}</ul></div>
      <aside class="box"><h3>The key</h3><p>${r.gate}</p>${line ? `<a class="go" href="quests.html#${line.id}">Open the questline</a>` : ''}</aside></div>`;
  };

  const way = r => {
    const w = FA.ways[r.id], s = hero().side || 'A', z = {}; w.d.forEach(p => (z[p[0]] ??= []).push(p));
    $('way').innerHTML = `<h2>How to get there</h2><div class="even"><div>${Object.entries(z).slice(0, 1).map(([id, l]) => FA.zmap({ z: id, pins: l.map(p => ({ x: p[1], y: p[2], n: '★', k: 'door', t: p[3] })) })).join('')}</div><div>${Object.entries(z).slice(1, 2).map(([id, l]) => FA.zmap({ z: id, pins: l.map(p => ({ x: p[1], y: p[2], n: '★', k: 'door', t: p[3] })) })).join('')}<ol class="stairs"><li>${w[s]}</li><li>${w.X}</li></ol><p class="doors">${w.d.map(p => `<span>${p[3]}, <a href="zones.html#${p[0]}">${FA.zinfo[p[0]].n}</a> ${FA.xy(p[0], p[1], p[2], r.name)}</span>`).join('')}</p></div></div>`;
  };
  const bosses = r => {
    const lines = l => `<ul class="todo">${l.map(x => `<li>${FA.em(x)}</li>`).join('')}</ul>`;
    view = FA.bossView({
      el: $('bosses'), title: r.name, items: FA.raidItems, level: 'item level', art: r.id,
      list: [...r.b.map(b => ({
        n: b.n, drops: FA.raidLoot[b.n],
        get body() {
          const mine = ROLES.find(x => x[0] === role);
          return `<p class="meta"><span class="dif" role="img" aria-label="Difficulty ${b.diff} of 5">${'<i class="f"></i>'.repeat(b.diff)}${'<i></i>'.repeat(5 - b.diff)}</span>${b.set[0]} ${b.set[0] > 1 ? 'tanks' : 'tank'}, ${b.set[1]} healers, ${b.set[2]} damage${b.len ? `. ${b.len}` : ''}</p>
            <p class="idea">${FA.em(b.idea)}</p>
            <div class="seg roles" role="group" aria-label="Your role">${[['', 'Everyone'], ...ROLES.map(x => [x[0], x[2]])].map(([v, t]) => `<label><input type="radio" name="role" value="${v}" ${v === role ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>
            ${mine && b[mine[1]] ? `<section class="mine"><h4>${mine[2]}: your job</h4>${lines(b[mine[1]])}</section><h4>Everyone</h4>` : mine ? `<p class="key">Nothing special for ${mine[2].toLowerCase()} here.</p>` : ''}${lines(b.all)}`;
        }
      })), ...(r.id === 'hyjal' ? [{ n: 'From trash', num: '', drops: FA.raidLoot['Raid Trash'], body: '<p>Any enemy between the bosses can drop these.</p>' }] : [])]
    });
  };

  const tier = () => {
    const sets = FA.tierSets.filter(s => s.c === cls), c = FA.classes.find(x => x.id === cls);
    const token = { hunter: 'Warden', mage: 'Warden', druid: 'Warden', warrior: 'Harbinger', shaman: 'Harbinger', warlock: 'Harbinger', paladin: 'Sentinel', rogue: 'Sentinel', priest: 'Sentinel' }, mates = Object.keys(token).filter(k => token[k] === token[cls] && k !== cls);
    const row = id => { const [n, q, i, il, st, fx, wp, slot] = FA.raidItems[id]; return `<li class="rq${q}"><img src="https://wow.zamimg.com/images/wow/icons/large/${i}.jpg" width="42" height="42" alt="" loading="lazy"><div><a class="${Q[q]}" href="https://www.wowhead.com/forever/item=${id}">${n}</a><p class="st">${st}</p></div></li>`; };
    $('tier').innerHTML = `<h2>Tier 1</h2><div class="filters"><label class="lvlbox">Class <select id="tcls">${FA.classes.map(x => `<option value="${x.id}" ${x.id === cls ? 'selected' : ''}>${x.name}</option>`).join('')}</select></label></div>
      <div class="even"><div><ol class="stairs"><li><b>A boss drops a token.</b> Yours say ${token[cls]}. ${mates.map(m => FA.classes.find(x => x.id === m).name + 's').join(' and ')} want them too.</li><li><b>Take it to Loren Ravenlock</b> at the tower on Mount Hyjal.</li><li><b>Do his dungeon quest.</b> Then the token becomes your piece.</li></ol></div>
        <div class="scrollx"><table><thead><tr><th>Piece</th><th>Token from</th><th>Quest in</th></tr></thead><tbody>${FA.tierSteps.map(t => `<tr><td><b>${t[0]}</b></td><td>${t[1]}</td><td><a href="dungeon.html#${t[4]}">${t[3]}</a></td></tr>`).join('')}</tbody></table></div></div>
      <div class="sets">${sets.map(s => `<div class="box"><h3>${s.s ? s.s.replace(' - ', ' ').replace('&amp;', '&') : c.name}</h3><p class="key">${s.n}</p><ul class="spoils">${s.p.map(p => row(p[0])).join('')}</ul><h4>Set bonuses</h4><ul class="bonus">${s.b.map(b => `<li><b>${b[0]}</b>${b[1]}</li>`).join('')}</ul></div>`).join('')}</div>
      <h3>Crafted pieces</h3><ul class="ticks"><li>Shoulders, gloves, legs and boots can be crafted, bought and sold.</li><li>You can wear one crafted piece, or two with the Rousing Seed Pod.</li><li>Rhylin Stonehorn at the Summit of Eternity sells the Seed Pod at Revered with the Guardians of Hyjal.</li><li>Bonuses end at 5 pieces, so one slot is free.</li></ul>`;
  };

  const open = id => {
    const r = R.find(x => x.id === id); if (!r) return false;
    cur = r; FA.store.set('raid', id); FA.face('one'); know(r); way(r); bosses(r); tier(); FA.layout();
    document.title = `${r.name}, raid guide`;
    return true;
  };
  // remember the role before the boss view draws itself again
  $('bosses').addEventListener('change', e => { if (e.target.name === 'role') { role = e.target.value; FA.store.set('role', role); } }, true);
  $('tier').addEventListener('change', e => { if (e.target.id !== 'tcls') return; cls = e.target.value; FA.store.set('hero', { ...hero(), cls }); FA.setClass(cls); tier(); });
  document.addEventListener('click', e => { const b = e.target.closest('.xy[data-xy]'); if (!b) return; const t = '/way ' + b.dataset.xy; navigator.clipboard?.writeText(t).then(() => FA.notice(`Copied ${t}`), () => FA.notice(t)); });

  const route = () => { open(location.hash.slice(1)) || gates(); scrollTo(0, 0); };
  route(); addEventListener('hashchange', route);
}
