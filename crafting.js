// Professions: an overview, then one profession with its path to 300, shopping list and the gear worth crafting.
{
  const $ = id => document.getElementById(id), P = FA.crafts;
  const hero = () => FA.store.get('hero', {}), cls = hero().cls || 'paladin';
  FA.setClass(cls);
  let cur = null, side = hero().side || 'A', rank = 0;
  const Q = ['poor', 'common', 'uncommon', 'rare', 'epic', 'legendary'];
  const ic = (n, s) => `<img src="https://wow.zamimg.com/images/wow/icons/large/${n}.jpg" width="${s}" height="${s}" alt="" loading="lazy">`;
  const wh = id => `https://www.wowhead.com/forever/item=${id}`;
  const mat = id => { const [n, q, i] = FA.mats[id]; return { n, q: Q[q], i }; };
  const link = (id, s = 24) => { const m = mat(id); return `<a class="mt ${m.q}" href="${wh(id)}">${ic(m.i, s)}${m.n}</a>`; };
  const num = n => n.toLocaleString('en-US');
  const guide = id => FA.profs[P[id].key || id] || {};

  // ---------- overview ----------
  const all = () => {
    $('all').innerHTML = `<div class="scenic"><svg viewBox="0 0 900 900" preserveAspectRatio="xMidYMax slice" role="img" aria-label="A workshop with an anvil">${FA.workshop()}</svg><p class="cap"><strong>Crafting</strong>Twelve professions, 1 to 300</p></div><div class="wcraft"><h1>Professions</h1><p class="key">Two main ones for each character, plus Cooking, First Aid and Fishing.</p>
        <div class="crafts">${Object.entries(P).map(([id, p]) => `<button type="button" data-id="${id}" class="${id === cur ? 'on' : ''}">${ic(p.icon, 44)}<span><strong>${p.name}</strong><small>${p.makes}</small></span></button>`).join('')}</div></div>
      <div class="w1 swap"><h2>How skill works</h2><table><thead><tr><th>Rank</th><th>Skill</th><th>From skill</th><th>Your level</th></tr></thead><tbody><tr><td>Apprentice</td><td>1 to 75</td><td></td><td>1 or 5</td></tr><tr><td>Journeyman</td><td>75 to 150</td><td>50</td><td>10</td></tr><tr><td>Expert</td><td>150 to 225</td><td>125</td><td>20</td></tr><tr><td>Artisan</td><td>225 to 300</td><td>200</td><td>35</td></tr></tbody></table>
        <p class="key">Gathering can start at level 1, crafting at level 5. Cooking, First Aid and Fishing need 225 for Artisan.</p>
        <h2>Cheaper leveling</h2><ul class="marks"><li>Orange recipes always give a point, yellow often, green rarely, grey never.</li><li>Legacy talent <b>Working Overtime</b> gives more points from green recipes. Take it before you level a crafting profession.</li><li><b>Bartering</b> lowers vendor prices, and <b>Dedicated Study</b> gives one free point a day.</li><li>Learn the next rank before you hit the cap, or the crafts are wasted.</li></ul></div>
      <div class="wcamp"><h2>What each one adds to a camp</h2><p class="key">Every player can place one object. Camp buffs do not stack with the class buff they copy.</p><table><thead><tr><th>Profession</th><th>Skill 20, 140 and 300</th><th>Buff</th></tr></thead><tbody>${Object.values(P).map(p => `<tr><td><b>${p.name}</b></td><td>${p.camp.join(', ')}</td><td>${p.buff}</td></tr>`).join('')}</tbody></table></div>`;
  };

  // ---------- one profession ----------
  const over = p => {
    const g = guide(cur), rows = (g.tr || {})[side] || [], hi = rows.filter(r => /Expert|Artisan/.test(r[1])), lo = rows.filter(r => !/Expert|Artisan/.test(r[1]));
    const row = r => `<tr><td><b>${r[0]}</b>${r[1] ? `<br><span class="key">${r[1]}</span>` : ''}</td><td>${r.slice(2, -1).join(', ')}</td><td><button type="button" class="xy" data-xy="${r[r.length - 1].replace(', ', ' ')}" title="Copy as /way for TomTom">${r[r.length - 1]}</button></td></tr>`;
    const per = Math.max(5, Math.floor((FA.strip.clientHeight - 190) / 56));
    const table = (t, l) => { let h = ''; for (let i = 0; i < l.length; i += per) h += `<div class="w1"><h2>${i ? '&nbsp;' : t}</h2><table><tbody>${l.slice(i, i + per).map(row).join('')}</tbody></table></div>`; return h; };
    const seg = `<fieldset class="seg"><legend class="sr">Faction</legend><label><input type="radio" name="side" value="A" ${side === 'A' ? 'checked' : ''}><span>Alliance</span></label><label><input type="radio" name="side" value="H" ${side === 'H' ? 'checked' : ''}><span>Horde</span></label></fieldset>`;
    $('over').innerHTML = `<div class="w1"><p class="bigicon">${ic(p.icon, 84)}</p><h1>${p.name}</h1><table class="plain"><tbody><tr><th scope="row">Type</th><td>${p.type}</td></tr><tr><th scope="row">Makes</th><td>${p.makes}</td></tr><tr><th scope="row">Goes well with</th><td><a href="#${p.pair}">${P[p.pair].name}</a></td></tr><tr><th scope="row">Best for</th><td>${p.good}</td></tr><tr><th scope="row">Camp buff</th><td>${p.buff}</td></tr></tbody></table>
        ${p.gates ? `<h2>Two gates</h2><ul class="marks">${p.gates.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}</div>
      <div class="w2 bring"><h2>Good to know</h2><ul>${p.tips.map(x => `<li>${x}</li>`).join('')}</ul></div>
      ${rows.length ? `<div class="w1"><h2>Trainers</h2>${seg}${hi.length ? `<table><tbody>${hi.map(row).join('')}</tbody></table>` : ''}<p class="key">${hi.length ? 'Any city trainer teaches the first two ranks.' : 'Any of them teaches the first two ranks.'} Ask a guard for the way.</p></div>${table('More trainers', lo)}` : ''}`;
  };

  // ---------- the path, one rank at a time ----------
  const RANK = ['Apprentice', 'Journeyman', 'Expert', 'Artisan'], CAP = [75, 150, 225, 300];
  const path = p => {
    const g = guide(cur), done = new Set(FA.store.get('craft-' + cur, []));
    const card = (from, to, head, mats) => `<li class="${done.has(`${from}-${to}`) ? 'done' : ''}"><div class="to"><span>${to}</span><small>from ${from}</small><input class="check" type="checkbox" value="${from}-${to}" ${done.has(`${from}-${to}`) ? 'checked' : ''} aria-label="Reached ${to}"></div><div class="makes">${head}</div>${mats || ''}</li>`;
    const mats = l => l.length ? `<ul class="mats">${l.map(([id, n]) => `<li>${num(n)} ${link(id, 22)}</li>`).join('')}</ul>` : '';
    // tabs: rank name and its cards
    let tabs = [];
    if (g.steps && g.steps.length) g.steps.forEach(s => {
      if (s[0] === '#') return tabs.push([s[1], []]);
      const t = tabs[tabs.length - 1][1];
      if (s[0] === '+') t.push(`<li class="prepare"><div class="makes">First craft or buy ${num(s[1])} ${link(s[2], 40)}</div>${mats(s[3])}</li>`);
      else if (s[0] === '=') t.push(`<li class="prepare"><div class="makes">At ${s[1]} make one ${link(s[2], 40)}</div>${mats(s[3])}</li>`);
      else t.push(card(s[0], s[1], s[2] ? link(s[2], 64) : s[4], mats(s[3])));
    });
    else if (p.path) { const cut = l => l.map(s => card(s[0], s[1], s[2], `<p>Make about <b>${s[3]}</b></p>`)); tabs = p.path2 ? [['Bandages', cut(p.path)], ['Healing potions', cut(p.path2)]] : [['The path', cut(p.path)]]; }
    else tabs = [['Where to go', p.zones.map(s => card(s[0], s[1], s[2], `<p>${s[3]}</p>`))]];
    if (rank >= tabs.length) rank = 0;
    const teach = RANK.indexOf(tabs[rank][0]);
    $('path').innerHTML = `<header><h2>1 to 300</h2>${tabs.length > 1 ? `<div class="seg" role="group" aria-label="Part">${tabs.map((t, i) => `<label><input type="radio" name="rank" value="${i}" ${i === rank ? 'checked' : ''}><span>${t[0]}</span></label>`).join('')}</div>` : ''}<p>${teach > 0 ? `First learn ${RANK[teach]} from a trainer. It takes you to ${CAP[teach]}.` : 'The big number is the skill you reach. Tick it when you are there.'}</p></header><ol class="stepsrow">${tabs[rank][1].join('')}</ol>`;
  };

  // ---------- shopping list ----------
  const shop = p => {
    const g = guide(cur), s = g.shop; $('shop').hidden = !s; if (!s) return;
    const per = Math.max(6, Math.floor((FA.strip.clientHeight - 150) / 37));
    const list = (t, l) => { let h = ''; for (let i = 0; i < l.length; i += per) h += `<div class="w2"><h2>${i ? '&nbsp;' : t}</h2><ul class="buy">${l.slice(i, i + per).map(([id, n]) => `<li><b>${num(n)}</b>${link(id, 26)}</li>`).join('')}</ul></div>`; return h; };
    const rec = [...s.rv.map(i => [i, 'vendor']), ...s.ra.map(i => [i, 'auction house'])];
    $('shop').innerHTML = `${rec.length ? `<div class="w1"><h1>Shopping list</h1><p class="key">Everything for ${p.name} from 1 to 300, with average luck.</p><h2>Recipes you need</h2><ul class="buy rec">${rec.map(([i, w]) => `<li>${link(i, 26)}<span class="key">${w}</span></li>`).join('')}</ul></div>` : ''}${list('From the auction house or your bags', s.a)}${list('From vendors', s.v)}`;
  };

  // ---------- gear worth crafting ----------
  const spec = i => { const s = FA.profSpecs[i], c = FA.classes.find(c => s.startsWith(c.id + '-')); return `<a href="class.html#${s}" style="--c:${c.color}">${s.slice(c.id.length + 1).replace(/-/g, ' ').replace(/^./, x => x.toUpperCase())} ${c.name}</a>`; };
  const made = p => {
    const l = FA.profGear[cur]; $('made').hidden = !l; if (!l) return;
    $('made-h').innerHTML = `<h2>${p.name}: gear to craft</h2><p class="key">Every item here is in the top five of at least one spec before raids. Make it for yourself or sell it.</p>`;
    $('lootlist').innerHTML = `<ul class="cardflow">${l.map(([id, n, q, i, lvl, st, fx, wp, sl, sd, w]) => `<li class="rq${q}">${ic(i, 46)}<div><a class="${Q[q]}" href="${wh(id)}">${n}</a><p>${sl}, level ${lvl}${sd ? `, ${sd === 'A' ? 'Alliance' : 'Horde'} only` : ''}</p><p class="st">${[wp, st].filter(Boolean).join('. ')}</p>${fx ? `<p class="fx">${fx}</p>` : ''}<p class="wanted">${w[0][1] ? 'Good for ' : 'Best for '}${w.filter(x => w[0][1] || !x[1]).slice(0, 3).map(x => spec(x[0])).join(', ')}${w.length > 3 ? ` and ${w.length - 3} more` : ''}</p></div></li>`).join('')}</ul>`;
  };

let consAt = 0;
  const cons = () => {
    $('conslist').innerHTML = `<div class="picks" role="group" aria-label="Kind">${FA.consumables.map(([n], i) => `<button type="button" data-cons="${i}" aria-pressed="${i === consAt}">${n.replace(' Weapon', '')}</button>`).join('')}</div>
      <ul class="cardflow small">${FA.consumables[consAt][1].map(([id, nm, e]) => `<li>${id ? `<a href="${wh(id)}">${ic(mat(id).i, 44)}</a>` : '<i class="blank" style="width:44px;height:44px"></i>'}<div>${id ? `<a class="${mat(id).q}" href="${wh(id)}">${mat(id).n}</a>` : `<b>${nm}</b>`}<p>${e}</p></div></li>`).join('')}</ul>`;
    flow();
  };

  const flow = () => document.querySelectorAll('.cardflow').forEach(l => { l.style.width = ''; if (l.offsetParent) l.style.width = l.scrollWidth + 'px'; });
  cons();
  $('conslist').addEventListener('click', e => { const b = e.target.closest('[data-cons]'); if (b) { consAt = +b.dataset.cons; cons(); requestAnimationFrame(FA.layout); } });
  const open = (id, go) => {
    if (!P[id]) return false;
    if (id !== cur) rank = 0; cur = id; const p = P[id]; FA.store.set('craft', id); all(); over(p); path(p); shop(p); made(p); flow();
    document.title = `${p.name}, profession guide`;
    if (go && location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
    requestAnimationFrame(FA.layout); if (go) FA.goTo(go);
    return true;
  };
  $('all').addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) open(b.dataset.id, 'over'); });
  $('over').addEventListener('change', e => { if (e.target.name === 'side') { side = e.target.value; FA.store.set('hero', { ...hero(), side }); over(P[cur]); requestAnimationFrame(FA.layout); } });
  $('path').addEventListener('change', e => {
    if (e.target.name === 'rank') rank = +e.target.value;
    else { const d = new Set(FA.store.get('craft-' + cur, [])); d[e.target.checked ? 'add' : 'delete'](e.target.value); FA.store.set('craft-' + cur, [...d]); }
    path(P[cur]); requestAnimationFrame(FA.layout);
  });
  document.addEventListener('click', e => { const b = e.target.closest('.xy'); if (!b) return; const t = '/way ' + b.dataset.xy; navigator.clipboard?.writeText(t).then(() => FA.notice(`Copied ${t}`), () => FA.notice(t)); });

  const hash = () => location.hash.slice(1);
  open(hash()) || open(FA.store.get('craft', 'tailoring')) || open('tailoring');
  addEventListener('hashchange', () => P[hash()] && open(hash(), 'over'));
  addEventListener('load', () => { if (P[hash()]) FA.goTo('over', false); });
  document.fonts?.ready.then(() => { flow(); FA.layout(); });
  let last = FA.strip.clientHeight;
  new ResizeObserver(() => { if (FA.strip.clientHeight !== last) { last = FA.strip.clientHeight; over(P[cur]); shop(P[cur]); flow(); FA.layout(); } }).observe(FA.strip);
}
