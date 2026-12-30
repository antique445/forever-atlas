// Raid page: three raids, tactics by role, loot and Tier 1 sets.
{
  const $ = id => document.getElementById(id), R = FA.raids;
  const hero = () => FA.store.get('hero', {}); let cls = hero().cls || 'paladin'; FA.setClass(cls);
  let cur = null, lf = '', role = FA.store.get('role', '');
  const Q = ['poor', 'common', 'uncommon', 'rare', 'epic', 'legendary'];
  const em = t => t.replace(/\*([^*]+)\*/g, '<b class="ab">$1</b>');
  const ic = (n, s = 38) => `<img src="https://wow.zamimg.com/images/wow/icons/large/${n}.jpg" width="${s}" height="${s}" alt="" loading="lazy">`;
  const wh = id => `https://www.wowhead.com/forever/item=${id}`;
  const loot = b => FA.raidLoot[b.n] || [];
  const ROLES = [['all', 'Everyone', ''], ['tank', 'Tanks', 'Tank'], ['heal', 'Healers', 'Healer'], ['dps', 'Damage', 'Damage']];
  const xy = t => t.replace(/(\d{1,2}\.\d), (\d{1,2}\.\d)/g, '<button type="button" class="xy" data-xy="$1 $2" title="Copy as /way for TomTom">$1, $2</button>');

  const all = r => {
    const line = FA.quests.find(q => q.id === r.line);
    $('all').innerHTML = `<div><h1>Raids</h1><p class="key">Three raids are open since 9 December 2026. Pick one.</p><div class="crafts one">${R.map(x => `<button type="button" data-id="${x.id}" class="${x === r ? 'on' : ''}"><b class="size">${x.size}</b><span><strong>${x.name}</strong><small>${x.size} players, ${x.b.length} ${x.b.length > 1 ? 'bosses' : 'boss'}</small></span></button>`).join('')}</div>
        <h2>${r.name}</h2><table class="plain"><tbody><tr><th scope="row">Where</th><td>${r.where}</td></tr><tr><th scope="row">Way in</th><td>${r.gate}</td></tr>${line ? `<tr><th scope="row">Questline</th><td><a href="quests.html#${line.id}">${line.name}</a></td></tr>` : ''}</tbody></table></div>
      <div><h2>Know before you go</h2><ul class="marks">${r.know.map(k => `<li>${xy(k)}</li>`).join('')}</ul></div>
      <div class="wide2"><h2>Bosses at a glance</h2><p class="key">Click a name to jump to the tactics. Difficulty is Method's rating.</p><table><thead><tr><th>Boss</th><th>Difficulty</th><th>Time</th><th>Tanks, healers, damage</th></tr></thead><tbody>${r.b.map((b, i) => `<tr><td><button type="button" class="jump" data-b="${i}">${i + 1}. ${b.n}</button></td><td><span class="dif" role="img" aria-label="${b.diff} of 5">${'<i class="f"></i>'.repeat(b.diff)}${'<i></i>'.repeat(5 - b.diff)}</span></td><td>${b.len || ''}</td><td>${b.set.join(', ')}</td></tr>`).join('')}</tbody></table></div>`;
  };

  const bosses = r => {
    $('bossbar').innerHTML = `<h2>${r.name}</h2><fieldset class="seg"><legend class="sr">Your role</legend>${ROLES.map(([k, n, v]) => `<label><input type="radio" name="role" value="${v}" ${v === role ? 'checked' : ''}><span>${n}</span></label>`).join('')}</fieldset><p class="key">Pick a role to make its lines stand out.</p>`;
    $('bosslist').innerHTML = r.b.map((b, i) => {
      const top = loot(b).filter(id => FA.raidItems[id][1] >= 4 && FA.raidItems[id][7] !== 'Recipe').length;
      return `<div class="rb" id="rb${i}"><h3><b>${i + 1}</b>${b.n}</h3><p class="key">${b.set[0]} ${b.set[0] > 1 ? 'tanks' : 'tank'}, ${b.set[1]} healers, ${b.set[2]} damage${b.len ? `. ${b.len.replace(/^./, c => c.toUpperCase())}` : ''}</p><p class="idea">${em(b.idea)}</p>
        ${ROLES.filter(([k]) => b[k]).map(([k, n, v]) => `<section class="ro ${role && v === role ? 'me' : ''} ${role && v && v !== role ? 'dim' : ''}"><h4>${n}</h4><ul>${b[k].map(x => `<li>${em(x)}</li>`).join('')}</ul></section>`).join('')}
        ${loot(b).length ? `<button type="button" class="more" data-loot="${i}">${loot(b).length} drops${top ? `, ${top} epic` : ''}</button>` : ''}</div>`;
    }).join('');
  };

  const fits = o => !lf || (lf === 'w' ? !!o[6] : lf === 'j' ? /^(Ring|Neck|Trinket|Back|Relic|Off hand item)/.test(o[7]) : o[8] === lf);
  const row = id => { const [n, q, i, il, st, fx, wp, slot, mat] = FA.raidItems[id]; return `<li class="lr">${ic(i)}<div><a class="${Q[q]}" href="${wh(id)}">${n}</a><p>${[slot, mat && mat.toLowerCase(), il && slot !== 'Recipe' ? `item level ${il}` : ''].filter(Boolean).join(', ')}</p>${wp || st ? `<p class="st">${[wp, st].filter(Boolean).join('. ')}</p>` : ''}${fx ? `<p class="fx">${fx}</p>` : ''}</div></li>`; };
  const drops = r => {
    const names = [...r.b.map(b => b.n), ...(r.id === 'hyjal' ? ['Raid Trash'] : [])];
    $('loot-h').textContent = `${r.name}: loot`;
    $('lootlist').innerHTML = names.map((n, i) => { const l = (FA.raidLoot[n] || []).filter(id => fits(FA.raidItems[id])).sort((a, b) => FA.raidItems[b][1] - FA.raidItems[a][1]); return l.length ? `<h3 class="lh" id="l${i}">${n === 'Raid Trash' ? 'From trash' : `<b>${i + 1}</b>${n}`}</h3><ul>${l.map(row).join('')}</ul>` : ''; }).join('') || '<p class="key">Nothing here matches this filter.</p>';
    flow();
  };

  const tier = () => {
    const sets = FA.tierSets.filter(s => s.c === cls), c = FA.classes.find(x => x.id === cls);
    const token = { hunter: 'Warden', mage: 'Warden', druid: 'Warden', warrior: 'Harbinger', shaman: 'Harbinger', warlock: 'Harbinger', paladin: 'Sentinel', rogue: 'Sentinel', priest: 'Sentinel' }, mates = Object.keys(token).filter(k => token[k] === token[cls] && k !== cls);
    $('tier').innerHTML = `<div><h2>Tier 1</h2><p>Bosses drop a corrupted token, not the piece. Take it to Loren Ravenlock at the tower on Mount Hyjal. He gives you a quest in a dungeon, and that turns it into your piece.</p>
        <label class="lvlbox">Class <select id="tcls">${FA.classes.map(x => `<option value="${x.id}" ${x.id === cls ? 'selected' : ''}>${x.name}</option>`).join('')}</select></label>
        <p>Your tokens say <b>${token[cls]}</b>. You share them with ${mates.map(m => FA.classes.find(x => x.id === m).name.toLowerCase() + 's').join(' and ')}.</p>
        <table><thead><tr><th>Piece</th><th>Token from</th><th>Quest in</th></tr></thead><tbody>${FA.tierSteps.map(t => `<tr><td><b>${t[0]}</b></td><td>${t[1]}</td><td><a href="dungeon.html#${t[4]}">${t[3]}</a><br><span class="key">${t[2]}</span></td></tr>`).join('')}</tbody></table></div>
      ${sets.map(s => `<div><h2>${s.s ? s.s.replace(' - ', ' ').replace('&amp;', '&') : c.name}</h2><p class="key">${s.n}</p><ul>${s.p.map(p => row(p[0])).join('')}</ul></div><div><h2>Set bonuses</h2><p class="key">${s.s || c.name}</p><table><tbody>${s.b.map(b => `<tr><td><b>${b[0]}</b></td><td>${b[1]}</td></tr>`).join('')}</tbody></table></div>`).join('')}
      <div><h2>Crafted pieces</h2><ul class="marks"><li>Tailors, leatherworkers and blacksmiths can make shoulders, gloves, legs and boots of Tier 1. They can be bought and sold.</li><li>You can wear one crafted piece. With the Rousing Seed Pod you can wear two.</li><li>The Seed Pod is sold by Rhylin Stonehorn at the Summit of Eternity when you are Revered with the Guardians of Hyjal.</li><li>The bonuses end at 5 pieces, so the sixth slot is free for something better.</li></ul></div>`;
  };

  const flow = () => { const l = $('lootlist'); l.style.width = ''; l.style.width = l.scrollWidth + 'px'; };
  const open = (id, go) => {
    const r = R.find(x => x.id === id); if (!r) return false;
    cur = r; FA.store.set('raid', id); all(r); bosses(r); drops(r); tier();
    document.title = `${r.name}, raid guide`;
    if (go && location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
    requestAnimationFrame(FA.layout); if (go) FA.goTo(go);
    return true;
  };
  $('all').addEventListener('click', e => { const b = e.target.closest('[data-id]'), j = e.target.closest('[data-b]'); if (b) open(b.dataset.id); else if (j) FA.goTo('rb' + j.dataset.b); });
  $('bosses').addEventListener('click', e => { const b = e.target.closest('[data-loot]'); if (!b) return; lf = ''; $('lf-all').checked = true; drops(cur); FA.goTo('l' + b.dataset.loot); });
  $('bosses').addEventListener('change', e => { role = e.target.value; FA.store.set('role', role); bosses(cur); });
  document.querySelectorAll('[name=lf]').forEach(r => r.addEventListener('change', () => { lf = r.value; drops(cur); requestAnimationFrame(FA.layout); }));
  $('tier').addEventListener('change', e => { if (e.target.id !== 'tcls') return; cls = e.target.value; FA.store.set('hero', { ...hero(), cls }); FA.setClass(cls); tier(); requestAnimationFrame(FA.layout); });
  document.addEventListener('click', e => { const b = e.target.closest('.xy'); if (!b) return; const t = '/way ' + b.dataset.xy; navigator.clipboard?.writeText(t).then(() => FA.notice(`Copied ${t}`), () => FA.notice(t)); });

  const hash = () => location.hash.slice(1), known = () => R.some(r => r.id === hash());
  open(hash()) || open(FA.store.get('raid', 'hyjal')) || open('hyjal');
  addEventListener('hashchange', () => known() && open(hash(), 'all'));
  document.fonts?.ready.then(() => { flow(); FA.layout(); });
  let last = FA.strip.clientHeight;
  new ResizeObserver(() => { if (FA.strip.clientHeight !== last) { last = FA.strip.clientHeight; flow(); FA.layout(); } }).observe(FA.strip);
}
