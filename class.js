// One page for all nine classes and 28 specializations. The address says which: class.html#warrior-fury
{
  const $ = id => document.getElementById(id);
  const SPECS = Object.keys(FA.know).flatMap(c => Object.keys(FA.know[c].specs).map(s => `${c}-${s}`));
  const LABEL = { 'beast-mastery': 'Beast Mastery', 'feral-cat': 'Feral, cat', 'feral-bear': 'Feral, bear' };
  const cap = s => LABEL[s] || s[0].toUpperCase() + s.slice(1);
  const PANELS = ['over', 'gear', 'play', 'talents', 'farm', 'level', 'about'];
  const Q = ['', '', 'uncommon', 'rare', 'epic'];
  const icon = n => `https://wow.zamimg.com/images/wow/icons/large/${n}.jpg`;
  const wh = id => `https://www.wowhead.com/forever/item=${id}`;
  let spec = null, kind = FA.store.get('gear-kind', ''), side = FA.store.get('hero', {}).side || 'A';

  const item = id => { const [n, q, ic, lvl, st, fx, wp, src, k, sd, ch, mat] = FA.items[id]; return { id, n, q, ic, lvl, st, fx, wp, src, k, sd, ch, mat }; };
  const own = () => new Set(FA.store.get('own-' + spec, []));
  const table = (rows, cls = '') => `<table class="${cls}"><tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table>`;
  const seen = i => (!kind || i.k === kind) && (!i.sd || i.sd === side);

  // ---------- overview ----------
  const over = (cls, s, k, b) => {
    const c = FA.classes.find(x => x.id === cls), best = Object.entries(FA.gear[spec]);
    const top = b.ep.length ? Math.max(...b.ep.map(e => e[1])) : 0;
    $('over').innerHTML = `
      <div class="who"><nav class="nine" aria-label="Class">${FA.classes.map(x => `<a href="#${x.id}" title="${x.name}" style="--c:${x.color}" ${x.id === cls ? 'aria-current="true"' : ''}>${FA.icon(x.id)}<span class="sr">${x.name}</span></a>`).join('')}</nav>
        <h1>${cap(s)} ${c.name}</h1><nav class="seg specs" aria-label="Specialization">${Object.keys(FA.know[cls].specs).map(x => `<a href="#${cls}-${x}" ${x === s ? 'aria-current="true"' : ''}><span>${cap(x)}</span></a>`).join('')}</nav>
        <p class="role">${k.role}</p><p>${k.how}</p>
        <div class="gb"><div><h3>Good at</h3><ul>${k.good.map(x => `<li>${x}</li>`).join('')}</ul></div><div><h3>Weak at</h3><ul>${k.bad.map(x => `<li>${x}</li>`).join('')}</ul></div></div></div>
      <div><h2>Best set at a glance</h2><p class="key">Before raids. Details and other good items are in the next panel.</p>
        <table class="set"><tbody>${best.map(([slot, l]) => { const list = l.filter(x => !FA.items[x[0]][9] || FA.items[x[0]][9] === side); const two = /Ring|Trinket/.test(slot); return list.slice(0, two ? 2 : 1).map(x => { const i = item(x[0]); return `<tr><th scope="row">${slot}</th><td><a href="${wh(i.id)}" class="${Q[i.q]}"><img src="${icon(i.ic)}" alt="" width="24" height="24" loading="lazy">${i.n}</a></td><td>${i.src}</td></tr>`; }).join(''); }).join('')}</tbody></table></div>
      <div><h2>Stats</h2><p class="key">Order from the class guide${b.cap ? `. Hit cap: ${b.cap.replace(/^(\d+% hit).*from talents, so about (\d+%).*$/, '$1, about $2 of it from gear')}` : ''}.</p>
        <ol class="order">${k.stats.map(x => `<li>${x}</li>`).join('')}</ol>
        ${b.ep.length ? `<h3>What each stat is worth</h3><table class="ep"><tbody>${b.ep.map(e => `<tr><th scope="row">${e[0]}</th><td><i style="width:${Math.max(2, e[1] / top * 100)}%"></i></td><td>${e[1]}</td><td>per ${e[2] || 'point'}${e[3] ? `, up to ${e[3]}` : ''}</td></tr>`).join('')}</tbody></table><p class="key small">From the stat model of WoW Forever BiS List. Compare a new item by adding these up.</p>` : ''}</div>`;
  };

  // ---------- gear: best and everything else worth wearing ----------
  const gear = b => {
    const mine = own(), slots = Object.entries(FA.gear[spec]);
    $('slots').innerHTML = slots.map(([slot, list]) => {
      const L = list.map(x => ({ ...item(x[0]), lists: x[1], first: x[2] })).filter(seen);
      const en = b.en[slot] || (/Two-hand|Main hand/.test(slot) ? b.en.Weapon : '');
      return `<section class="slotcol"><header><h3>${slot}</h3>${en ? `<p>Enchant: ${en}</p>` : ''}</header>${L.map((i, n) => `<article class="it ${n ? '' : 'top'} ${mine.has(i.id) ? 'mine' : ''}">
        <label title="I have this"><input class="check" type="checkbox" value="${i.id}" id="${slot.replace(/\W/g, '')}-${i.id}" ${mine.has(i.id) ? 'checked' : ''}><span class="sr">I have ${i.n}</span></label>
        <a href="${wh(i.id)}"><img src="${icon(i.ic)}" alt="" width="${n ? 34 : 46}" height="${n ? 34 : 46}" loading="lazy"></a>
        <div><a href="${wh(i.id)}" class="${Q[i.q]}">${i.n}</a><p>${[i.wp, i.st].filter(Boolean).join(', ')}</p>${i.fx ? `<p class="fx">${i.fx.replace(/^Equip: /, '')}</p>` : ''}
        <p class="src">${i.src}${i.ch ? `, ${i.ch}%` : ''}${i.lvl && i.lvl < 55 ? `. From level ${i.lvl}` : ''}${i.sd ? `. ${i.sd === 'A' ? 'Alliance' : 'Horde'} only` : ''}</p>
        <p class="vote">${i.lists} of 3 lists${i.first ? `, first in ${i.first}` : ''}</p></div></article>`).join('') || '<p class="none">Nothing with this filter.</p>'}</section>`;
    }).join('');
    const bestIds = slots.map(([, l]) => l[0][0]);
    $('have').textContent = `${bestIds.filter(i => mine.has(i)).length} of ${bestIds.length} best items`;
    trim();
  };

  // Show as many items as the window is tall; the rest open with one click
  const trim = () => document.querySelectorAll('.slotcol').forEach(c => {
    c.querySelector('.more')?.remove(); c.classList.remove('all');
    const its = [...c.querySelectorAll('.it')]; its.forEach(i => i.hidden = false);
    let hid = 0; while (c.scrollHeight > c.clientHeight + 1 && hid < its.length - 1) { its[its.length - 1 - hid].hidden = true; hid++; if (hid === 1) { const b = document.createElement('button'); b.className = 'more'; b.type = 'button'; c.append(b); } }
    if (hid) c.querySelector('.more').textContent = `Show ${hid} more`;
  });

  // ---------- how to play ----------
  // Spell icon and Wowhead tooltip, found by name; combined names use their first known part
  const find = n => { const l = n.toLowerCase(); if (FA.spells[l]) return FA.spells[l]; for (const p of l.split(/ with | and | or |, /)) if (FA.spells[p.trim()]) return FA.spells[p.trim()]; };
  const spell = (n, size) => { const s = find(n); return s ? `<a class="sp" href="https://www.wowhead.com/forever/spell=${s[0]}"><img src="${icon(s[1])}" alt="" width="${size}" height="${size}" loading="lazy">${n}</a>` : `<span class="sp"><i style="width:${size}px"></i>${n}</span>`; };
  const list = rows => `<table class="prio-t big"><tbody>${rows.map((r, i) => `<tr><td>${i + 1}</td><th scope="row">${spell(r[0], 38)}</th><td>${r[1]}</td></tr>`).join('')}</tbody></table>`;
  const play = k => {
    $('play').innerHTML = `<div><h2>What to press</h2><p class="key">Go down the list and use the first thing that is ready.</p>${list(k.prio)}</div>
      ${k.open || k.aoe ? `<div>${k.open ? `<h2>Before the pull</h2><ol class="order">${k.open.map(x => `<li>${x}</li>`).join('')}</ol>` : ''}${k.aoe ? `<h2>Groups of enemies</h2>${list(k.aoe)}` : ''}</div>` : ''}
      <div><h2>What people get wrong</h2><ul class="marks">${k.tips.map(x => `<li>${x}</li>`).join('')}</ul><h2>Consumables</h2>${table(k.use, 'plain')}</div>`;
  };

  // ---------- talents, enchants ----------
  const talents = b => {
    $('talents').innerHTML = `<div><h2>Talents ${b.split || ''}</h2><p class="key">${b.tal.length ? 'The level 60 build behind the stat numbers. Use it as a safe start.' : 'We have no point-by-point build we trust for this healer yet. Go deep into the healing tree and take every mana talent.'}</p>
        <div class="trees">${b.tal.map(t => `<section><h3>${t[0]} <b>${t[1]}</b></h3><ul>${t[2].split(', ').map(x => { const m = x.match(/^(.+) (\d)\/(\d)$/); return m ? `<li>${spell(m[1], 24)}<b>${m[2]}/${m[3]}</b></li>` : ''; }).join('')}</ul></section>`).join('')}</div></div>
      <div><h2>Enchants</h2>${table(Object.entries(b.en).map(([s, e]) => [s, e]), 'plain')}</div>`;
  };

  // ---------- where to farm ----------
  const RE = /(Blackrock Spire|Blackrock Depths|Dire Maul|Stratholme|Scholomance|Blackmaw Hold|Shaper's Terrace|Alcaz Prison|Maraudon|Sunken Temple|Zul'Farrak|Uldaman|Krol'dok Stronghold)/;
  const farm = () => {
    const by = {}, other = { c: [], q: [], v: [], w: [] };
    for (const [slot, l] of Object.entries(FA.gear[spec])) l.map(x => item(x[0])).filter(i => !i.sd || i.sd === side).slice(0, 3).forEach((i, n) => {
      const d = i.k === 'd' && i.src.match(RE); if (d) (by[d[1]] ??= []).push([slot, i, n]); else if (other[i.k]) other[i.k].push([slot, i, n]);
    });
    // Long lists continue in a second column instead of growing down
    const per = Math.max(4, Math.floor((FA.strip.clientHeight - 130) / 50));
    const cols = (n, l) => { l.sort((a, b) => a[2] - b[2]); let h = ''; for (let i = 0; i < l.length; i += per) h += `<div><h3>${n}${i ? ', more' : ''}</h3><ul class="loot">${li(l.slice(i, i + per))}</ul></div>`; return h; };
    const D = Object.entries(by).sort((a, b) => b[1].length - a[1].length), most = D.length ? D[0][1].length : 1;
    const li = l => l.map(([slot, i, n]) => `<li><a href="${wh(i.id)}" class="${Q[i.q]}">${i.n}</a> <span>${slot}, ${['best', 'second', 'third'][n]}</span></li>`).join('');
    // Dungeon names lead to their page; the big ones open at their first part
    const go = n => { const d = FA.dungeons.find(d => d.name === n || d.name.startsWith(n + ':')) || { 'Blackrock Spire': { id: 'lbrs' } }[n]; return d ? `<a href="dungeon.html#${d.id}">${n}</a>` : n; };
    $('farm').innerHTML = `<div class="lead2"><h2>Where your upgrades are</h2><p class="key">Every item in your top three, counted by place. Start with the longest bar.</p><table class="ep places"><tbody>${D.map(([n, l]) => `<tr><th scope="row">${go(n)}</th><td><i style="width:${l.length / most * 100}%"></i></td><td>${l.length}</td></tr>`).join('')}</tbody></table></div>
      ${[...D, ['Crafted', other.c], ['Vendors and reputations', other.v], ['Quests', other.q], ['World drops', other.w]].map(([n, l]) => cols(n, l)).join('')}`;
  };

  // ---------- leveling ----------
  const level = (cls, k) => {
    const l = k.level, qs = FA.classQuests[cls] || [];
    $('level').innerHTML = `<div><h2>Leveling: ${l.spec}</h2><p>${l.why}</p><h3>Talents in this order</h3><ol class="order">${l.order.map(x => `<li>${x}</li>`).join('')}</ol></div>
      <div><h2>Levels that matter</h2><table class="prio-t"><tbody>${l.steps.map(s => `<tr><td>${s[0]}</td><th scope="row">${spell(s[1], 28)}</th><td>${s[2]}</td></tr>`).join('')}</tbody></table></div>
      <div><h2>Class quests</h2><table class="prio-t"><tbody>${qs.map(q => `<tr><td>${q[0]}</td><th scope="row">${q[1]}</th><td>${q[2]}</td></tr>`).join('')}</tbody></table></div>
      <div><h2>Race</h2>${table(k.races, 'plain')}<h2>Professions</h2><p>${k.prof}</p></div>`;
  };

  const open = (id, go) => {
    if (FA.know[id]) id = `${id}-${FA.store.get('spec-' + id, Object.keys(FA.know[id].specs)[0])}`;
    if (!SPECS.includes(id)) return false;
    spec = id; const cls = id.split('-')[0], s = id.slice(cls.length + 1), k = FA.know[cls], b = FA.build[id];
    FA.store.set('spec-' + cls, s); FA.store.set('spec', id); FA.setClass(cls);
    document.title = `${cap(s)} ${FA.classes.find(x => x.id === cls).name} guide`;
    over(cls, s, k.specs[s], b); gear(b); play(k.specs[s]); talents(b); farm(); level(cls, k);
    $('upd').textContent = k.specs[s].upd;
    requestAnimationFrame(FA.layout); if (go) FA.goTo(go, false);
    return true;
  };

  $(side === 'H' ? 'side-h' : 'side-a').checked = true;
  document.querySelectorAll('[name=side]').forEach(r => r.addEventListener('change', () => { side = r.value; FA.store.set('hero', { ...FA.store.get('hero', {}), side }); open(spec); }));
  document.querySelectorAll('[name=kind]').forEach(r => { r.checked = r.value === kind; r.addEventListener('change', () => { kind = r.value; FA.store.set('gear-kind', kind); gear(FA.build[spec]); requestAnimationFrame(FA.layout); }); });
  $('slots').addEventListener('click', e => { const b = e.target.closest('.more'); if (!b) return; const c = b.parentNode; c.classList.add('all'); c.querySelectorAll('.it').forEach(i => i.hidden = false); b.remove(); });
  let tall = 0; const size = new ResizeObserver(() => { if (FA.strip.clientHeight !== tall) { tall = FA.strip.clientHeight; trim(); farm(); } }); size.observe(FA.strip); document.fonts?.ready.then(trim);
  $('slots').addEventListener('change', e => { const o = own(), v = +e.target.value; o[e.target.checked ? 'add' : 'delete'](v); FA.store.set('own-' + spec, [...o]); e.target.closest('.it').classList.toggle('mine', e.target.checked); const ids = Object.values(FA.gear[spec]).map(l => l[0][0]); $('have').textContent = `${ids.filter(i => o.has(i)).length} of ${ids.length} best items`; });
  $('over').addEventListener('click', e => { const a = e.target.closest('.nine a,.specs a'); if (!a) return; e.preventDefault(); const id = a.hash.slice(1); open(id); history.replaceState(null, '', '#' + spec); });

  const h = () => location.hash.slice(1), last = FA.store.get('spec', FA.store.get('hero', {}).cls || 'paladin-retribution');
  open(h()) || open(last) || open('paladin-retribution');
  addEventListener('hashchange', () => PANELS.includes(h()) || open(h(), 'over'));
}
