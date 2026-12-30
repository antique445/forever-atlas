// Raid page: three raids, bosses one at a time with advice for your role, loot and Tier 1 sets.
{
  const $ = id => document.getElementById(id), R = FA.raids;
  const hero = () => FA.store.get('hero', {}); let cls = hero().cls || 'paladin'; FA.setClass(cls);
  let cur = null, role = FA.store.get('role', ''), view = null;
  const Q = ['poor', 'common', 'uncommon', 'rare', 'epic', 'legendary'];
  const ROLES = [['Tank', 'tank', 'Tank'], ['Healer', 'heal', 'Healer'], ['Damage', 'dps', 'Damage']];
  const xy = t => t.replace(/(\d{1,2}\.\d), (\d{1,2}\.\d)/g, '<button type="button" class="xy" data-xy="$1 $2" title="Copy as /way for TomTom">$1, $2</button>');

  const all = r => {
    $('all').innerHTML = `<div class="raidgates">${R.map(x => `<button type="button" data-id="${x.id}" class="${x === r ? 'on' : ''}"><svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${FA.raidArt[x.id]}</svg><span><b>${x.size}</b><strong>${x.name}</strong><small>${x.size} players, ${x.b.length} ${x.b.length > 1 ? 'bosses' : 'boss'}</small></span></button>`).join('')}</div>`;
  };
  const know = r => {
    const line = FA.quests.find(q => q.id === r.line);
    $('know').innerHTML = `<div class="w1"><h1>${r.name}</h1><dl class="big3"><div><dt>Players</dt><dd>${r.size}</dd></div><div><dt>Bosses</dt><dd>${r.b.length}</dd></div><div class="w"><dt>Where</dt><dd>${r.where}</dd></div></dl><p class="tipbox"><b>Way in.</b> ${r.gate}</p>
        <p class="jumps"><button type="button" class="go" data-to="bosses">Bosses and loot</button>${line ? `<a class="go ghost" href="quests.html#${line.id}">Questline</a>` : ''}</p></div>
      <div class="w3 bring"><h2>Know before you go</h2><ul>${r.know.map(k => `<li>${xy(k)}</li>`).join('')}</ul></div>`;
  };

  const bosses = r => {
    const lines = l => `<ul class="todo">${l.map(x => `<li>${FA.em(x)}</li>`).join('')}</ul>`;
    view = FA.bossView({
      el: $('bosses'), title: r.name, items: FA.raidItems, level: 'item level', art: ['0 120 360 170', FA.raidArt[r.id]],
      list: [...r.b.map(b => ({
        n: b.n, drops: FA.raidLoot[b.n],
        get body() {
          const mine = ROLES.find(x => x[0] === role);
          return `<p class="meta"><span class="dif" role="img" aria-label="Difficulty ${b.diff} of 5">${'<i class="f"></i>'.repeat(b.diff)}${'<i></i>'.repeat(5 - b.diff)}</span>${b.set[0]} ${b.set[0] > 1 ? 'tanks' : 'tank'}, ${b.set[1]} healers, ${b.set[2]} damage${b.len ? `. ${b.len}` : ''}</p>
            <p class="idea">${FA.em(b.idea)}</p>
            <div class="seg roles" role="group" aria-label="Your role">${[['', 'Everyone'], ...ROLES.map(x => [x[0], x[2]])].map(([v, t]) => `<label><input type="radio" name="role" value="${v}" ${v === role ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>
            ${mine && b[mine[1]] ? `<section class="mine"><h3>${mine[2]}: your job</h3>${lines(b[mine[1]])}</section><h3>Everyone</h3>` : mine ? `<p class="key">Nothing special for ${mine[2].toLowerCase()} here.</p>` : ''}${lines(b.all)}`;
        }
      })), ...(r.id === 'hyjal' ? [{ n: 'From trash', num: '', drops: FA.raidLoot['Raid Trash'], body: '<p>Any enemy between the bosses can drop these.</p>' }] : [])]
    });
  };

  const tier = () => {
    const sets = FA.tierSets.filter(s => s.c === cls), c = FA.classes.find(x => x.id === cls);
    const token = { hunter: 'Warden', mage: 'Warden', druid: 'Warden', warrior: 'Harbinger', shaman: 'Harbinger', warlock: 'Harbinger', paladin: 'Sentinel', rogue: 'Sentinel', priest: 'Sentinel' }, mates = Object.keys(token).filter(k => token[k] === token[cls] && k !== cls);
    const row = id => { const [n, q, i, il, st, fx, wp, slot] = FA.raidItems[id]; return `<li class="rq${q}"><img src="https://wow.zamimg.com/images/wow/icons/large/${i}.jpg" width="42" height="42" alt="" loading="lazy"><div><a class="${Q[q]}" href="https://www.wowhead.com/forever/item=${id}">${n}</a><p class="st">${st}</p></div></li>`; };
    $('tier').innerHTML = `<div class="w1"><h2>Tier 1</h2><label class="lvlbox">Class <select id="tcls">${FA.classes.map(x => `<option value="${x.id}" ${x.id === cls ? 'selected' : ''}>${x.name}</option>`).join('')}</select></label>
        <ol class="stairs2 how3"><li><b>A boss drops a token.</b> Yours say ${token[cls]}. ${mates.map(m => FA.classes.find(x => x.id === m).name + 's').join(' and ')} want them too.</li><li><b>Take it to Loren Ravenlock</b> at the tower on Mount Hyjal.</li><li><b>Do his dungeon quest.</b> Then the token becomes your piece.</li></ol>
        <table><thead><tr><th>Piece</th><th>Token from</th><th>Quest in</th></tr></thead><tbody>${FA.tierSteps.map(t => `<tr><td><b>${t[0]}</b></td><td>${t[1]}</td><td><a href="dungeon.html#${t[4]}">${t[3]}</a></td></tr>`).join('')}</tbody></table></div>
      ${sets.map((s, i) => `<div class="w2 ${i % 2 ? '' : 'swap'}"><h2>${s.s ? s.s.replace(' - ', ' ').replace('&amp;', '&') : c.name}</h2><p class="key">${s.n}</p><ul class="spoils">${s.p.map(p => row(p[0])).join('')}</ul><h3>Set bonuses</h3><ul class="bonus">${s.b.map(b => `<li><b>${b[0]}</b>${b[1]}</li>`).join('')}</ul></div>`).join('')}
      <div class="w2 bring"><h2>Crafted pieces</h2><ul><li>Shoulders, gloves, legs and boots can be crafted, bought and sold.</li><li>You can wear one crafted piece, or two with the Rousing Seed Pod.</li><li>Rhylin Stonehorn at the Summit of Eternity sells the Seed Pod at Revered with the Guardians of Hyjal.</li><li>Bonuses end at 5 pieces, so one slot is free.</li></ul></div>`;
  };

  const open = (id, go) => {
    const r = R.find(x => x.id === id); if (!r) return false;
    cur = r; FA.store.set('raid', id); all(r); know(r); bosses(r); tier();
    document.title = `${r.name}, raid guide`;
    if (go && location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
    requestAnimationFrame(FA.layout); if (go) FA.goTo(go);
    return true;
  };
  $('all').addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) open(b.dataset.id, 'know'); });
  $('know').addEventListener('click', e => { const b = e.target.closest('[data-to]'); if (b) FA.goTo(b.dataset.to); });
  // remember the role before the boss view draws itself again
  $('bosses').addEventListener('change', e => { if (e.target.name === 'role') { role = e.target.value; FA.store.set('role', role); } }, true);
  $('tier').addEventListener('change', e => { if (e.target.id !== 'tcls') return; cls = e.target.value; FA.store.set('hero', { ...hero(), cls }); FA.setClass(cls); tier(); requestAnimationFrame(FA.layout); });
  document.addEventListener('click', e => { const b = e.target.closest('.xy'); if (!b) return; const t = '/way ' + b.dataset.xy; navigator.clipboard?.writeText(t).then(() => FA.notice(`Copied ${t}`), () => FA.notice(t)); });

  const hash = () => location.hash.slice(1), known = () => R.some(r => r.id === hash());
  open(hash()) || open(FA.store.get('raid', 'hyjal')) || open('hyjal');
  addEventListener('hashchange', () => known() && open(hash(), 'know'));
  addEventListener('load', () => { if (known()) FA.goTo('know', false); });
}
