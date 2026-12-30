// Professions: an overview, then one profession with its path to 300, shopping list and the gear worth crafting.
{
  const $ = id => document.getElementById(id), P = FA.crafts;
  const hero = () => FA.store.get('hero', {}), cls = hero().cls || 'paladin';
  FA.setClass(cls);
  let cur = null, side = hero().side || 'A';
  const Q = ['poor', 'common', 'uncommon', 'rare', 'epic', 'legendary'];
  const ic = (n, s) => `<img src="https://wow.zamimg.com/images/wow/icons/large/${n}.jpg" width="${s}" height="${s}" alt="" loading="lazy">`;
  const wh = id => `https://www.wowhead.com/forever/item=${id}`;
  const mat = id => { const [n, q, i] = FA.mats[id]; return { n, q: Q[q], i }; };
  const link = (id, s = 24) => { const m = mat(id); return `<a class="mt ${m.q}" href="${wh(id)}">${ic(m.i, s)}${m.n}</a>`; };
  const num = n => n.toLocaleString('en-US');
  const guide = id => FA.profs[P[id].key || id] || {};

  // ---------- overview ----------
  const all = () => {
    $('all').innerHTML = `<div class="wide"><h1>Professions</h1><p class="key">Two main ones for each character, plus Cooking, First Aid and Fishing.</p>
        <div class="crafts">${Object.entries(P).map(([id, p]) => `<button type="button" data-id="${id}" class="${id === cur ? 'on' : ''}">${ic(p.icon, 44)}<span><strong>${p.name}</strong><small>${p.makes}</small></span></button>`).join('')}</div></div>
      <div><h2>How skill works</h2><table><thead><tr><th>Rank</th><th>Skill</th><th>From skill</th><th>Your level</th></tr></thead><tbody><tr><td>Apprentice</td><td>1 to 75</td><td></td><td>1 or 5</td></tr><tr><td>Journeyman</td><td>75 to 150</td><td>50</td><td>10</td></tr><tr><td>Expert</td><td>150 to 225</td><td>125</td><td>20</td></tr><tr><td>Artisan</td><td>225 to 300</td><td>200</td><td>35</td></tr></tbody></table>
        <p class="key">Gathering can start at level 1, crafting at level 5. Cooking, First Aid and Fishing need 225 for Artisan.</p>
        <h2>Cheaper leveling</h2><ul class="marks"><li>Orange recipes always give a point, yellow often, green rarely, grey never.</li><li>Legacy talent <b>Working Overtime</b> gives more points from green recipes. Take it before you level a crafting profession.</li><li><b>Bartering</b> lowers vendor prices, and <b>Dedicated Study</b> gives one free point a day.</li><li>Learn the next rank before you hit the cap, or the crafts are wasted.</li></ul></div>
      <div class="wide2"><h2>What each one adds to a camp</h2><p class="key">Every player can place one object. Camp buffs do not stack with the class buff they copy.</p><table><thead><tr><th>Profession</th><th>Skill 20, 140 and 300</th><th>Buff</th></tr></thead><tbody>${Object.values(P).map(p => `<tr><td><b>${p.name}</b></td><td>${p.camp.join(', ')}</td><td>${p.buff}</td></tr>`).join('')}</tbody></table></div>`;
  };

  // ---------- one profession ----------
  const over = p => {
    const g = guide(cur), rows = (g.tr || {})[side] || [], hi = rows.filter(r => /Expert|Artisan/.test(r[1])), lo = rows.filter(r => !/Expert|Artisan/.test(r[1]));
    const row = r => `<tr><td><b>${r[0]}</b>${r[1] ? `<br><span class="key">${r[1]}</span>` : ''}</td><td>${r.slice(2, -1).join(', ')}</td><td><button type="button" class="xy" data-xy="${r[r.length - 1].replace(', ', ' ')}" title="Copy as /way for TomTom">${r[r.length - 1]}</button></td></tr>`;
    const per = Math.max(5, Math.floor((FA.strip.clientHeight - 190) / 56));
    const table = (t, l) => { let h = ''; for (let i = 0; i < l.length; i += per) h += `<div><h2>${i ? '&nbsp;' : t}</h2><table><tbody>${l.slice(i, i + per).map(row).join('')}</tbody></table></div>`; return h; };
    const seg = `<fieldset class="seg"><legend class="sr">Faction</legend><label><input type="radio" name="side" value="A" ${side === 'A' ? 'checked' : ''}><span>Alliance</span></label><label><input type="radio" name="side" value="H" ${side === 'H' ? 'checked' : ''}><span>Horde</span></label></fieldset>`;
    $('over').innerHTML = `<div><h1>${p.name}</h1><table class="plain"><tbody><tr><th scope="row">Type</th><td>${p.type}</td></tr><tr><th scope="row">Makes</th><td>${p.makes}</td></tr><tr><th scope="row">Goes well with</th><td><a href="#${p.pair}">${P[p.pair].name}</a></td></tr><tr><th scope="row">Best for</th><td>${p.good}</td></tr><tr><th scope="row">Camp buff</th><td>${p.buff}</td></tr></tbody></table>
        ${p.gates ? `<h2>Two gates</h2><ul class="marks">${p.gates.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}</div>
      <div><h2>Good to know</h2><ul class="marks">${p.tips.map(x => `<li>${x}</li>`).join('')}</ul></div>
      ${rows.length ? `<div><h2>Trainers</h2>${seg}${hi.length ? `<table><tbody>${hi.map(row).join('')}</tbody></table>` : ''}<p class="key">${hi.length ? 'Any city trainer teaches the first two ranks.' : 'Any of them teaches the first two ranks.'} Ask a guard for the way.</p></div>${table('More trainers', lo)}` : ''}`;
  };

  // ---------- the path ----------
  const path = p => {
    const g = guide(cur), done = new Set(FA.store.get('craft-' + cur, []));
    const li = (i, from, to, h, body) => `<li><input class="mark" type="checkbox" value="${from}-${to}" data-n="${to}" ${done.has(`${from}-${to}`) ? 'checked' : ''} aria-label="Reached ${to}"><div><h3>${h}</h3>${body}</div></li>`;
    let rows = [], note = 'The number in the circle is the skill you reach. Tick it when you are there.';
    if (g.steps && g.steps.length) rows = g.steps.map((s, i) => {
      if (s[0] === '#') return `<li class="rank">${s[1]}</li>`;
      const mats = s[3].map(([id, n]) => `<li>${num(n)} ${link(id, 22)}</li>`).join('');
      if (s[0] === '+') return `<li class="prep"><p>First craft or buy ${num(s[1])} ${link(s[2])}</p>${mats ? `<ul class="mats">${mats}</ul>` : ''}</li>`;
      if (s[0] === '=') return `<li class="prep"><p>At ${s[1]} make one ${link(s[2])}</p>${mats ? `<ul class="mats">${mats}</ul>` : ''}</li>`;
      return li(i, s[0], s[1], `${s[0]} to ${s[1]}: ${s[2] ? link(s[2], 28) : s[4]}`, mats ? `<ul class="mats">${mats}</ul>` : '');
    });
    else if (p.path) { rows = p.path.map((s, i) => li(i, s[0], s[1], `${s[0]} to ${s[1]}: ${s[2]}`, `<p>Make about ${s[3]}.</p>`)); if (p.path2) rows.push('<li class="rank">Or with healing potions</li>', ...p.path2.map((s, i) => li(i, s[0], s[1], `${s[0]} to ${s[1]}: ${s[2]}`, `<p>Make about ${s[3]}.</p>`))); }
    else rows = p.zones.map((s, i) => li(i, s[0], s[1], `${s[0]} to ${s[1]}: ${s[2]}`, `<p>${s[3]}</p>`));
    $('path').innerHTML = `<div class="stephead"><h2>${p.name}: 1 to 300</h2><p class="key">${note}</p></div><ol class="steplist crafting">${rows.join('')}</ol>`;
  };

  // ---------- shopping list ----------
  const shop = p => {
    const g = guide(cur), s = g.shop; $('shop').hidden = !s; if (!s) return;
    const per = Math.max(6, Math.floor((FA.strip.clientHeight - 150) / 37));
    const list = (t, l) => { let h = ''; for (let i = 0; i < l.length; i += per) h += `<div><h2>${i ? '&nbsp;' : t}</h2><ul class="buy">${l.slice(i, i + per).map(([id, n]) => `<li><b>${num(n)}</b>${link(id, 26)}</li>`).join('')}</ul></div>`; return h; };
    const rec = [...s.rv.map(i => [i, 'vendor']), ...s.ra.map(i => [i, 'auction house'])];
    $('shop').innerHTML = `${rec.length ? `<div><h1>Shopping list</h1><p class="key">Everything for ${p.name} from 1 to 300, with average luck.</p><h2>Recipes you need</h2><ul class="buy rec">${rec.map(([i, w]) => `<li>${link(i, 26)}<span class="key">${w}</span></li>`).join('')}</ul></div>` : ''}${list('From the auction house or your bags', s.a)}${list('From vendors', s.v)}`;
  };

  // ---------- gear worth crafting ----------
  const spec = i => { const s = FA.profSpecs[i], c = FA.classes.find(c => s.startsWith(c.id + '-')); return `<a href="class.html#${s}" style="--c:${c.color}">${s.slice(c.id.length + 1).replace(/-/g, ' ').replace(/^./, x => x.toUpperCase())} ${c.name}</a>`; };
  const made = p => {
    const l = FA.profGear[cur]; $('made').hidden = !l; if (!l) return;
    $('made-h').innerHTML = `<h2>${p.name}: gear to craft</h2><p class="key">Every item here is in the top five of at least one spec before raids. Make it for yourself or sell it.</p>`;
    $('lootlist').innerHTML = `<ul>${l.map(([id, n, q, i, lvl, st, fx, wp, sl, sd, w]) => `<li class="lr">${ic(i, 38)}<div><a class="${Q[q]}" href="${wh(id)}">${n}</a><p>${sl}, level ${lvl}${sd ? `, ${sd === 'A' ? 'Alliance' : 'Horde'} only` : ''}</p><p class="st">${[wp, st].filter(Boolean).join('. ')}</p>${fx ? `<p class="fx">${fx}</p>` : ''}<p class="wanted">${w[0][1] ? 'Good for ' : 'Best for '}${w.filter(x => w[0][1] || !x[1]).slice(0, 3).map(x => spec(x[0])).join(', ')}${w.length > 3 ? ` and ${w.length - 3} more` : ''}</p></div></li>`).join('')}</ul>`;
  };

  $('conslist').innerHTML = FA.consumables.map(([n, l]) => `<h3 class="lh">${n}</h3><ul>${l.map(([id, nm, e]) => `<li>${id ? link(id, 24) : `<b>${nm}</b>`}<span>${e}</span></li>`).join('')}</ul>`).join('');

  const flow = () => document.querySelectorAll('.steplist,#lootlist,#conslist').forEach(l => { l.style.width = ''; if (l.offsetParent) l.style.width = l.scrollWidth + 'px'; });
  const open = (id, go) => {
    if (!P[id]) return false;
    cur = id; const p = P[id]; FA.store.set('craft', id); all(); over(p); path(p); shop(p); made(p); flow();
    document.title = `${p.name}, profession guide`;
    if (go && location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
    requestAnimationFrame(FA.layout); if (go) FA.goTo(go);
    return true;
  };
  $('all').addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) open(b.dataset.id, 'over'); });
  $('over').addEventListener('change', e => { if (e.target.name === 'side') { side = e.target.value; FA.store.set('hero', { ...hero(), side }); over(P[cur]); requestAnimationFrame(FA.layout); } });
  $('path').addEventListener('change', () => FA.store.set('craft-' + cur, [...$('path').querySelectorAll(':checked')].map(x => x.value)));
  document.addEventListener('click', e => { const b = e.target.closest('.xy'); if (!b) return; const t = '/way ' + b.dataset.xy; navigator.clipboard?.writeText(t).then(() => FA.notice(`Copied ${t}`), () => FA.notice(t)); });

  const hash = () => location.hash.slice(1);
  open(hash()) || open(FA.store.get('craft', 'tailoring')) || open('tailoring');
  addEventListener('hashchange', () => P[hash()] && open(hash(), 'over'));
  addEventListener('load', () => { if (P[hash()]) FA.goTo('over', false); });
  document.fonts?.ready.then(() => { flow(); FA.layout(); });
  let last = FA.strip.clientHeight;
  new ResizeObserver(() => { if (FA.strip.clientHeight !== last) { last = FA.strip.clientHeight; over(P[cur]); shop(P[cur]); flow(); FA.layout(); } }).observe(FA.strip);
}
