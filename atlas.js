// Quests, zone maps and pins, shared by every guide page. Needs data.js, zones-info.js and base.js; quests need db/quests.js.
{
  const CL = ['warrior', 'paladin', 'hunter', 'rogue', 'priest', 'shaman', 'mage', 'warlock', 'druid'], Q = ['poor', 'common', 'uncommon', 'rare', 'epic', 'legendary'];
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  FA.zone = id => FA.zinfo[id]; FA.znum = n => n.toLocaleString('en-US');
  FA.coins = c => { c = Math.round(c); const g = Math.floor(c / 1e4), s = Math.floor(c % 1e4 / 100); return g >= 10 ? `${FA.znum(Math.round(c / 1e4))}g` : g ? `${g}g${s ? ` ${s}s` : ''}` : s ? `${s}s` : `${c % 100}c`; };
  FA.me = () => ({ cls: 'paladin', side: 'A', lvl: 28, p1: '', p2: '', ...FA.store.get('hero', {}) });
  FA.setMe = o => FA.store.set('hero', { ...FA.store.get('hero', {}), ...o });

  // ---------- quests ----------
  // Quests that need a raid or a boss which Forever has not opened. When one opens, take its line out and the quests join the plan.
  const LATER = {
    'Molten Core': [6822, 6823, 6824, 7486, 7604, 7621, 7622, 7632, 7633, 7634, 7635, 7636, 7785, 7786, 7787, 7848],
    'Blackwing Lair': [7761, 7781, 7782, 7783, 7784, 8301, 8303, 8305, 8519, 8555, 8575, 8576, 8577, 8578, 8584, 8585, 8586, 8587, 8597, 8598, 8606, 8620, 8728, 8729, 8733, 8734, 8735, 8736, 8741, 8742, 8743, 8745],
    "the raids of Ahn'Qiraj": [8747, 8748, 8749, 8750, 8751, 8752, 8753, 8754, 8755, 8756, 8757, 8758, 8759, 8760, 8761, 9023],
    Naxxramas: [9121, 9122, 9123, 9250, 9251, 9257, 9269, 9270, 9271],
    'the green dragons in the open world': [8446, 8447]
  }, later = {}; for (const k in LATER) LATER[k].forEach(i => later[i] = k);
  let map; const all = () => map ??= new Map(FA.qdb.map(r => [r[0], { id: r[0], n: r[1], l: r[2] || r[3] || 0, r: r[3] || 0, d: r[4] || '', c: (r[5] || []).map(i => CL[i]), race: r[6] || '', st: r[7] || [], do: r[8] || [], en: r[9] || 0, xp: r[10] || 0, g: r[11] || 0, it: r[12] || [], rep: r[13] || [], pre: r[14] || [], ch: r[15] || [], nx: r[16] || [], pl: FA.qplaces[r[17] || 0] || '', ar: r[18] || [], seen: !!r[19], later: later[r[0]] || '' }]));
  FA.q = id => all().get(id); FA.qall = () => [...all().values()];
  FA.qfits = (q, m) => (!q.d || q.d === m.side) && (!q.c.length || q.c.includes(m.cls));
  // from three levels above you to seven below, where a quest still pays more than half of its experience
  FA.qgood = (q, L) => !q.later && q.r <= L && (!q.l || q.l <= L + 3 && q.l >= L - 7);
  // earlier quests of the chain, without those that only the other side gets
  FA.qchain = (q, side = FA.me().side) => q.ch.map(FA.q).filter(x => x && (!x.d || x.d === (q.d || side)));
  // earlier quests of the chain that are still open
  FA.qbefore = (q, m) => q.ch.map(FA.q).filter(x => x && FA.qfits(x, m) && !FA.isDone(x.id));
  const dun = {}; FA.qdungeon = id => { if (!FA.dunq) return ''; if (!dun.ok) { dun.ok = 1; Object.entries(FA.dunq).forEach(([d, l]) => l.forEach(x => dun[x[0]] ??= d)); } return dun[id] || ''; };
  // experience goes down when a quest is far below you
  FA.qxp = (q, L) => { if (q.later) return 0; const d = L - q.l; return Math.round(q.xp * (d <= 5 ? 1 : d === 6 ? .8 : d === 7 ? .6 : d === 8 ? .4 : d === 9 ? .2 : .1)); };
  // experience from one level to the next, the same as in Classic: Warcraft Tavern, Forever guide, December 2026
  FA.xpTo = [0, 400, 900, 1400, 2100, 2800, 3600, 4500, 5400, 6500, 7600, 8800, 10100, 11400, 12900, 14400, 16000, 17700, 19400, 21300, 23200, 25200, 27300, 29400, 31700, 34000, 36400, 38900, 41400, 44300, 47400, 50800, 54500, 58600, 62800, 67100, 71600, 76100, 80800, 85700, 90700, 95800, 101000, 106300, 111800, 117500, 123200, 129100, 135100, 141200, 147500, 153900, 160400, 167100, 173900, 180800, 187900, 195000, 202300, 209800];
  // how many levels some experience is worth, from the start of your level
  FA.levels = (xp, L) => { let n = 0; while (L < 60 && xp > 0) { const need = FA.xpTo[L]; if (xp < need) return n + xp / need; xp -= need; n++; L++; } return n; };
  FA.levelsText = (xp, L) => { const n = FA.levels(xp, L); return L >= 60 || !n ? '' : n < 1 ? `${Math.max(1, Math.round(n * 100))}% of a level` : `${n.toFixed(1)} levels`; };
  const zid = p => typeof p[1] === 'number' ? FA.qzones[p[1]] : '';
  FA.qstart = (q, side) => { const s = q.st.filter(p => p.length > 3); return s.find(p => FA.zinfo[zid(p)].s === side) || s.find(p => !FA.zinfo[zid(p)].s) || s[0] || q.st[0] || null; };
  FA.zof = zid;
  let dset, dturn = -1; const done = () => { if (dturn !== FA.store.turn) { dset = new Set(FA.store.get('done', [])); dturn = FA.store.turn; } return dset; }; FA.isDone = id => done().has(id);
  FA.setDone = (id, on) => { const d = done(); d[on ? 'add' : 'delete'](id); FA.store.set('done', [...d]); };

  // ---------- coordinates you can copy ----------
  FA.xy = (z, x, y, name = '') => `<button type="button" class="xy" data-way="#${FA.zinfo[z].m} ${(+x).toFixed(1)} ${(+y).toFixed(1)}${name ? ' ' + esc(name) : ''}" title="Copy as /way for TomTom">${(+x).toFixed(1)}, ${(+y).toFixed(1)}</button>`;
  FA.at = (p, link = true) => { const z = zid(p); if (!z) return p[1] ? `<b>${esc(p[0])}</b>, ${esc(p[1])}` : `<b>${esc(p[0])}</b>`; return `<b>${esc(p[0])}</b> in ${link ? `<a href="zones.html#${z}">${FA.zinfo[z].n}</a>` : FA.zinfo[z].n} ${FA.xy(z, p[2], p[3], p[0])}`; };
  document.addEventListener('click', e => { const b = e.target.closest('.xy[data-way]'); if (!b) return; e.preventDefault(); const t = '/way ' + b.dataset.way; FA.copy(t, `Copied ${t}`); });

  // ---------- the map of a zone: the real one from the game, with our pins on top ----------
  // pins: {x, y, n, t, k, i}; areas: [x, y, r, text]; dots: {c, p: [[x, y]], r}
  FA.DOTS = ['#e8362b', '#2f86ff', '#17a34a', '#c22fd0', '#ff8a1f', '#0fb5c9', '#7a4be8', '#ffe14d', '#ffffff', '#1f2328', '#9be22d', '#ff7fb8']; const maps = [];
  // points are lines without a length, so they stay the same size on every map
  FA.dotsSvg = l => l.filter(d => d.p.length).map(d => { const p = d.p.map(([x, y]) => `M${(x * 10.02).toFixed(1)} ${(y * 6.68).toFixed(1)}h.01`).join(''), r = (d.r || 7) * 1.55; return `<path class="mdot" d="${p}" stroke="${d.c === '#ffffff' || d.c === '#ffe14d' ? '#1a0f06' : '#fff'}" stroke-width="${r + 4}"/><path class="mdot" d="${p}" stroke="${d.c}" stroke-width="${r}"/>`; }).join('');
  FA.zmap = ({ z, pins = [], areas = [], dots = [], path = [], small = false, note = '' }) => {
    const Z = FA.zinfo[z], X = x => (x * 10.02).toFixed(1), Y = y => (y * 6.68).toFixed(1), id = maps.push({ z, pins, areas, dots, path }) - 1;
    // places of creatures that lie close together share one label
    const what = []; areas.filter(a => a[3]).forEach(a => { const g = what.find(g => Math.abs(g.x - a[0]) < 20 && Math.abs(g.y - a[1]) < 14); if (g) { if (!g.t.includes(a[3]) && g.t.length < 3) g.t.push(a[3]); } else what.push({ x: a[0], y: a[1], t: [a[3]] }); });
    const line = path.length > 2 ? path.map((p, i) => `${i ? 'L' : 'M'}${X(p[0])} ${Y(p[1])}`).join('') : '';
    return `<figure class="zmap ${small ? 'small' : ''}" data-z="${z}" data-m="${id}"><div class="zpic"><img loading="lazy" src="${FA.img('zones/' + z, small ? '-map-s' : '-map')}" srcset="${FA.img('zones/' + z, '-map-s')} 600w, ${FA.img('zones/' + z, '-map')} 1002w" sizes="auto, ${small ? 420 : 680}px" alt="Map of ${esc(Z.n)}" width="1002" height="668">
      <svg viewBox="0 0 1002 668" aria-hidden="true">${line ? `<path class="mway0" d="${line}"/><path class="mway" d="${line}"/>` : ''}${areas.map(a => `<circle class="marea" cx="${X(a[0])}" cy="${Y(a[1])}" r="${Math.max(18, a[2] * 10.02 + 9).toFixed(0)}"/>`).join('')}${FA.dotsSvg(dots)}</svg>
      ${what.map(g => `<span class="zwhat" style="left:${Math.min(86, Math.max(14, g.x))}%;top:${g.y}%${g.y < 24 ? ';--wy:20px' : ''}">${g.t.map(esc).join('<br>')}</span>`).join('')}${pins.map(p => `<button type="button" class="zpin ${p.k || ''}" style="left:${p.x}%;top:${p.y}%" ${p.i !== undefined ? `data-i="${p.i}"` : ''} title="${esc(p.t || '')}${p.t ? ', ' : ''}${(+p.x).toFixed(1)}, ${(+p.y).toFixed(1)}"><b>${p.n ?? ''}</b></button>`).join('')}</div>
      <figcaption><b>${Z.n}</b><span class="zxy"></span>${note ? `<span>${note}</span>` : ''}<small>${small ? '© Blizzard' : 'Map © Blizzard Entertainment'}</small><button type="button" class="link zbig">Large map</button></figcaption></figure>`;
  };
  document.addEventListener('pointermove', e => { const p = e.target.closest?.('.zpic'); if (!p) return; const r = p.getBoundingClientRect(), o = p.parentElement.querySelector('.zxy'); if (o) o.textContent = `${((e.clientX - r.left) / r.width * 100).toFixed(1)}, ${((e.clientY - r.top) / r.height * 100).toFixed(1)}`; });
  // the large one can zoom and has everything else of the zone as well
  document.addEventListener('click', e => { const b = e.target.closest('.zbig,.zpic'); if (!b || e.target.closest('.zpin')) return; const m = maps[+b.closest('.zmap')?.dataset.m]; if (m) FA.openMap(m.z, m.pins.length || m.areas.length || m.dots.length ? m : null); });

  // ---------- one quest: before, steps, reward and maps ----------
  const from = (n, t) => { const i = n.replace(/^Collect \d* ?/, ''), m = t.match(/^(?:Found in|From) (.+?)((?:, \d+%)?)( and (\d+) more)?$/); if (!m) return esc(t); return m[1] === i ? `Lies on the ground${m[4] ? `, or drops from ${m[4]} kinds of creatures` : ''}` : esc(t).replace(/ and (\d+) more$/, ' and $1 others'); };
  const item = i => `<li><a class="${Q[i[2]] || ''}" href="https://www.wowhead.com/forever/item=${i[0]}">${esc(i[1])}</a>${i[4] ? ` ×${i[4]}` : ''}</li>`;
  FA.qfacts = q => [q.l ? `Level ${q.l}${q.r && q.r < q.l ? `, from ${q.r}` : ''}` : q.r ? `From level ${q.r}` : '', q.d === 'A' ? 'Alliance' : q.d === 'H' ? 'Horde' : '', q.c.map(c => FA.classes.find(x => x.id === c).name).join(', '), q.race, q.xp ? `${FA.znum(q.xp)} XP` : '', q.g ? FA.coins(q.g) : ''].filter(Boolean).join(' · ');
  FA.qmaps = (q, side) => {
    const s = FA.qstart(q, side), by = {}, put = (z, o) => { (by[z] ??= { pins: [], areas: [] })[o.r ? 'areas' : 'pins'].push(o.r ? [o.x, o.y, o.r, o.t] : o); };
    if (s && zid(s)) put(zid(s), { x: s[2], y: s[3], n: '!', t: s[0], k: 'start' });
    q.ar.forEach(a => put(FA.qzones[a[0]], { x: a[1], y: a[2], r: a[3], t: a[4] }));
    if (q.en && zid(q.en) && !(s && zid(s) === zid(q.en) && Math.hypot(s[2] - q.en[2], s[3] - q.en[3]) < 1.2)) put(zid(q.en), { x: q.en[2], y: q.en[3], n: '?', t: q.en[0], k: 'end' });
    for (const m of Object.values(by)) { const seen = new Set(); m.areas.forEach(a => { if (seen.has(a[3])) a[3] = ''; seen.add(a[3]); }); }
    return Object.entries(by).map(([z, m]) => ({ z, ...m }));
  };
  // how to do a quest, our own notes from db/qnotes.js: {q12} is a link to a quest, {zone x y name} a place, ~ a step we only know from Classic
  FA.howto = id => { let n = FA.qnotes?.[id]; if (typeof n === 'number') n = FA.qnotes[n]; if (!n) return ''; const old = n[0] === '^', l = (old ? n.slice(1) : n).split('|'), line = t => esc(t.replace(/^~ ?/, '')).replace(/\{q(\d+)\}/g, (_, i) => { const o = FA.q(+i); return o ? `<a href="quests.html#q${i}">${esc(o.n)}</a>` : 'an earlier quest'; }).replace(/\{([a-z]+) ([\d.]+) ([\d.]+) ([^}]+)\}/g, (_, z, x, y, w) => FA.xy(z, x, y, w.replace(/&quot;/g, ''))) + (t[0] === '~' && !old ? ' <i class="cls">Classic</i>' : '');
    return (l.length > 1 ? `<ol>${l.map(t => `<li>${line(t)}</li>`).join('')}</ol>` : `<p>${line(l[0])}</p>`) + (old ? '<small>An old quest, described the way it works in Classic.</small>' : l.some(t => t[0] === '~') ? '<small>Steps marked Classic are not confirmed in Forever yet.</small>' : ''); };
  // the details of an opened quest come in a moment later
  let lt; const details = () => { clearTimeout(lt); lt = setTimeout(() => { if (document.querySelector('.qx:not([data-on])')) FA.need([['zmap', 'zrect'], ['npcs', 'npcs'], ['qnotes', 'qnotes'], ['ways', 'ways'], ['../questmore', 'questMore']]).then(() => document.querySelectorAll('.qx:not([data-on])').forEach(e => FA.questMore(e)), () => {}); }, 30); };
  FA.qview = (q, { side = FA.me().side, head = false, big = false } = {}) => { details();
    const s = FA.qstart(q, side), more = q.st.filter(p => p !== s && p.length > 3 && zid(p) !== (s && zid(s))), before = FA.qchain(q, side), nx = q.nx.map(FA.q).filter(x => x && (!x.d || x.d === side))[0], maps = FA.qmaps(q, side);
    const first = before[0], bs = first && FA.qstart(first, side), choose = q.it.filter(i => i[3] === 'c'), sure = q.it.filter(i => i[3] !== 'c');
    return `<div class="qv">${head ? `<p class="qvf">${FA.qfacts(q)}</p>` : ''}${q.later ? `<p class="warn">You cannot finish this yet. It needs ${q.later}, and Forever has not opened that so far.</p>` : ''}<div class="qvt">
      ${before.length ? `<div class="qvb"><b>${before.length === 1 ? 'One quest comes' : `${before.length} quests come`} before this</b><ol>${before.slice(0, 6).map(b => { const p = FA.qstart(b, side); return `<li class="${FA.isDone(b.id) ? 'done' : ''}"><a href="quests.html#q${b.id}">${esc(b.n)}</a>${p ? ` <small>${esc(p[0])}${zid(p) ? `, ${FA.zinfo[zid(p)].n}` : ''}</small>` : ''}</li>`; }).join('')}</ol>${before.length > 6 ? `<p><a href="quests.html#q${q.id}">${before.length - 6} more in the whole story</a></p>` : ''}${bs && zid(bs) ? `<p>Start with ${FA.at(bs)}</p>` : ''}</div>` : ''}
      <ol class="qsteps">${s ? `<li class="a" data-do="start">Pick it up from ${FA.at(s)}${more.length ? `<small>Also from ${more.map(p => FA.at(p)).join('; ')}</small>` : ''}</li>` : ''}
        ${q.do.map((d, i) => `<li data-do="${i}">${d[2] ? `<a href="https://www.wowhead.com/forever/item=${d[2]}">${esc(d[0])}</a>` : esc(d[0])}${d[1] ? `<small>${from(d[0], d[1])}</small>` : ''}</li>`).join('')}
        ${q.en ? `<li class="z" data-do="end">Hand it in to ${FA.at(q.en)}</li>` : ''}</ol>
      ${choose.length ? `<div class="qvr"><b>Choose one</b><ul>${choose.map(item).join('')}</ul></div>` : ''}${sure.length ? `<div class="qvr"><b>${sure.some(i => i[3] === '?') ? 'Rewards' : 'You get'}</b><ul>${sure.map(item).join('')}</ul></div>` : ''}
      ${q.rep.length ? `<p class="key">${q.rep.map(r => `${r[1] > 0 ? '+' : ''}${r[1]} ${esc(r[0])}`).join(', ')}</p>` : ''}${nx ? `<p>Next: <a href="quests.html#q${nx.id}">${esc(nx.n)}</a></p>` : ''}<div class="qx" data-qx="${q.id}" data-side="${side}"></div></div>
      <div class="qvm">${maps.slice(0, 3).map(m => FA.zmap({ ...m, small: !big })).join('') || '<p class="key">Nobody has published the exact place yet.</p>'}</div></div>`;
  };
  // a line in a list; the details open under it
  FA.qrow = (q, { side, note = '', L = 0, no = '', where = '' } = {}) => { const ok = FA.isDone(q.id), xp = q.later ? 0 : L ? FA.qxp(q, L) : q.xp, bf = FA.qchain(q, side).length; return `<li class="qr ${ok ? 'done' : ''}" data-q="${q.id}"><input class="check" type="checkbox" value="${q.id}" ${ok ? 'checked' : ''} aria-label="Done: ${esc(q.n)}"><button type="button" class="qopen" aria-expanded="false"><b class="ql">${q.l || q.r || '•'}</b><span><strong>${esc(q.n)}</strong><small>${[q.later ? `<i class="notyet">not possible yet, needs ${q.later}</i>` : '', q.c.length ? FA.classes.find(x => x.id === q.c[0]).name + ' only' : '', q.race ? q.race + ' only' : '', FA.qdungeon(q.id) ? 'Dungeon' : '', bf ? `after ${bf} other${bf > 1 ? 's' : ''}` : '', L && q.r > L ? `from level ${q.r}` : '', note].filter(Boolean).join(', ')}</small></span><em>${xp ? FA.znum(xp) + ' XP' : ''}${q.it.length ? `<i title="Gives an item" class="${Q[Math.max(...q.it.map(i => i[2]))]}">◆</i>` : ''}</em></button>${where ? `<p class="qwhere">${no ? `<b class="pn">${no}</b>` : ''}${where}</p>` : ''}</li>`; };
  document.addEventListener('click', e => { const b = e.target.closest('.qopen'); if (!b) return; const li = b.closest('.qr'), on = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', on); li.querySelector('.qv')?.remove(); if (on) li.insertAdjacentHTML('beforeend', FA.qview(FA.q(+li.dataset.q), { head: true })); });
  document.addEventListener('change', e => { const c = e.target.closest('.qr > .check'); if (!c) return; FA.setDone(+c.value, c.checked); c.closest('.qr').classList.toggle('done', c.checked); document.dispatchEvent(new CustomEvent('fa-done')); });

  // people standing together become one stop on the map
  const walk = g => { if (g.length < 3) return g; const D = (a, b) => Math.hypot(a.x - b.x, (a.y - b.y) / 1.5), left = g.slice(1), r = [g[0]]; while (left.length) { let k = 0; left.forEach((h, i) => { if (D(r[r.length - 1], h) < D(r[r.length - 1], left[k])) k = i; }); r.push(...left.splice(k, 1)); }
    for (let n = 0, better = true; better && n < 40; n++) { better = false; for (let i = 1; i < r.length - 1; i++) for (let k = i + 1; k < r.length; k++) { const a = D(r[i - 1], r[i]) + (r[k + 1] ? D(r[k], r[k + 1]) : 0), b = D(r[i - 1], r[k]) + (r[k + 1] ? D(r[i], r[k + 1]) : 0); if (b < a - .01) { r.splice(i, k - i + 1, ...r.slice(i, k + 1).reverse()); better = true; } } } return r; };
  FA.stops = (qs, side, z) => { const g = []; for (const q of qs) { const s = q.st.find(p => p.length > 3 && zid(p) === z) || FA.qstart(q, side); if (!s || zid(s) !== z) continue; let h = g.find(x => Math.hypot(x.x - s[2], (x.y - s[3]) / 1.5) < 4.2); if (!h) g.push(h = { x: s[2], y: s[3], q: [], who: new Set(), n: 0 }); h.q.push([q, s]); h.who.add(s[0]); h.x = (h.x * h.n + s[2]) / (h.n + 1); h.y = (h.y * h.n + s[3]) / (h.n + 1); h.n++; } g.forEach(h => { const p = FA.zinfo[z].p.map(p => [p, Math.hypot(p[1] - h.x, (p[2] - h.y) / 1.5)]).sort((a, b) => a[1] - b[1])[0]; h.name = p && p[1] < 5.5 ? p[0][0] : [...h.who].slice(0, 2).join(' and '); h.x = +h.x.toFixed(1); h.y = +h.y.toFixed(1); }); return walk(g.sort((a, b) => b.q.length - a.q.length)); };

  // the map of one zone on the left, the stops with their quests on the right
  FA.questMap = (el, { z, qs, side, L, over = '', under = '' }) => {
    const S = FA.stops(qs, side, z), used = new Set(S.flatMap(s => s.q.map(x => x[0].id))), loose = qs.filter(q => !used.has(q.id));
    el.innerHTML = `<div class="maprow"><div class="stick">${over}${FA.zmap({ z, path: S.map(s => [s.x, s.y]), pins: S.map((s, i) => ({ x: s.x, y: s.y, n: i + 1, i, t: s.name })) })}${S.length > 2 ? '<p class="key">The line is a short walk through all givers. Start at 1, where the most quests are.</p>' : ''}${under}</div>
      <div class="stops half">${S.map((s, i) => `<section class="stop" data-i="${i}"><header><b>${i + 1}</b><h3>${s.name}</h3><small>${s.q.length} ${s.q.length === 1 ? 'quest' : 'quests'}</small>${FA.xy(z, s.x, s.y, s.name)}</header><ul class="qlist">${s.q.sort((a, b) => b[0].l - a[0].l || b[0].xp - a[0].xp).map(([q]) => FA.qrow(q, { side, L })).join('')}</ul></section>`).join('')}
      ${loose.length ? `<section class="stop"><header><h3>Without a fixed place</h3><small>From an item, or the place is not known yet</small></header><ul class="qlist">${loose.map(q => FA.qrow(q, { side, L })).join('')}</ul></section>` : ''}${S.length || loose.length ? '' : '<p>No quests here for this choice.</p>'}</div></div>`;
  };
  // a pin and its box belong together
  const light = (root, i, on) => root.querySelectorAll(`[data-i="${i}"]`).forEach(n => n.classList.toggle('on', on));
  for (const [t, on] of [['mouseover', true], ['mouseout', false]]) document.addEventListener(t, e => { const n = e.target.closest?.('.maprow [data-i]'); if (n) light(n.closest('.maprow'), n.dataset.i, on); });
  document.addEventListener('click', e => { const p = e.target.closest('.zpin[data-i]'); if (!p) return; const r = p.closest('.maprow'), n = r && r.querySelector(`:not(.zpin)[data-i="${p.dataset.i}"]`); if (!n) return; n.scrollIntoView({ behavior: 'smooth', block: 'start' }); n.classList.add('hit'); setTimeout(() => n.classList.remove('hit'), 1600); });

  // people in several zones: pick a zone on the right, see them on its map. people: [name, zone, x, y, what]
  const CITY = ['stormwind', 'ironforge', 'darnassus', 'orgrimmar', 'thunderbluff', 'undercity'];
  FA.peopleMap = (people, sel = 0, attr = 'tz') => {
    const by = {}; people.forEach(t => (by[t[1]] ??= []).push(t)); const zs = Object.keys(by).sort((a, b) => CITY.includes(b) - CITY.includes(a) || by[b].length - by[a].length || FA.zinfo[a].lo - FA.zinfo[b].lo), z = zs[sel] || zs[0]; if (!z) return '<p>We know nobody for your side.</p>';
    return `<div class="maprow"><div class="stick">${FA.zmap({ z, pins: by[z].map((t, i) => ({ x: t[2], y: t[3], n: i + 1, i, t: t[0] })) })}<p class="key">Click a zone to see its people on the map.</p></div><div class="stops"><ul class="dotlist one people">${zs.map((k, i) => `<li><button type="button" class="pt" data-${attr}="${i}" aria-pressed="${k === z}"><strong>${FA.zinfo[k].n}</strong></button>${by[k].map((t, n) => `<p><span>${k === z ? `${n + 1}. ` : ''}${t[0]}${t[4] ? `, ${t[4]}` : ''}</span> ${FA.xy(k, t[2], t[3], t[0])}</p>`).join('')}</li>`).join('')}</ul></div></div>`;
  };

  // everything to pick up before a dungeon, sorted by the place where you have to start
  FA.dunList = (id, m) => (FA.dunq[id] || []).map(([i, share, note]) => ({ q: FA.q(i), share, note })).filter(x => x.q && FA.qfits(x.q, m));
  FA.dunView = (id, m) => {
    const tag = FA.qdungeon; FA.qdungeon = () => ''; try { return dunView(id, m); } finally { FA.qdungeon = tag; }
  };
  const dunView = (id, m) => {
    const g = {}; FA.dunList(id, m).forEach(x => { const b = FA.qbefore(x.q, m), f = b[0] || x.q, s = FA.qstart(f, m.side); x.b = b; x.f = f; x.s = s; (g[s && zid(s) || ''] ??= []).push(x); });
    return Object.entries(g).sort((a, b) => !a[0] - !b[0] || b[1].length - a[1].length).map(([z, l]) => {
      const pins = []; l.forEach(x => { if (!z) return; let p = pins.find(p => Math.hypot(p.x - x.s[2], (p.y - x.s[3]) / 1.5) < 2.4); if (!p) pins.push(p = { x: x.s[2], y: x.s[3], n: pins.length + 1, i: pins.length, t: x.s[0] }); x.no = p.n; });
      const w = x => x.s && z ? `${x.f === x.q ? 'From' : `Begin with <a href="quests.html#q${x.f.id}">${esc(x.f.n)}</a> from`} <strong>${esc(x.s[0])}</strong> ${FA.xy(z, x.s[2], x.s[3], x.s[0])}` : x.s && x.s[1] ? `From <strong>${esc(x.s[0])}</strong>, ${esc(x.s[1])}` : 'Starts from an item or inside the dungeon';
      return `<section class="stop pickup"><header><h3>${z ? `<a href="zones.html#${z}">${FA.zinfo[z].n}</a>` : 'On the way'}</h3><small>${l.length} ${l.length === 1 ? 'quest' : 'quests'}${z ? '' : ', from items or without a known place'}</small></header><div class="pu maprow"><ul class="qlist half">${l.sort((a, b) => (a.no || 0) - (b.no || 0) || a.q.r - b.q.r).map(x => FA.qrow(x.q, { side: m.side, L: m.lvl, note: x.share ? 'can be shared' : '', no: x.no, where: `${x.note ? `<span class="qnote">${x.note}.</span> ` : ''}${w(x)}` })).join('')}</ul>${z ? FA.zmap({ z, pins, small: true }) : ''}</div></section>`;
    }).join('') || '<p>We know no quests for your side here.</p>';
  };

  // small line where you set who you are: level, side and what you want
  FA.meBar = (extra = '') => { const m = FA.me(); return `<label class="lvlbox">My level <input type="number" name="lvl" min="1" max="60" value="${m.lvl}" inputmode="numeric"></label><div class="seg" role="group" aria-label="Faction"><label><input type="radio" name="side" value="A" ${m.side === 'A' ? 'checked' : ''}><span>Alliance</span></label><label><input type="radio" name="side" value="H" ${m.side === 'H' ? 'checked' : ''}><span>Horde</span></label></div>${extra}`; };
  FA.meRead = e => { const t = e.target; if (t.name === 'lvl') { FA.setMe({ lvl: Math.min(60, Math.max(1, +t.value || 1)) }); return true; } if (t.name === 'side') { FA.setMe({ side: t.value }); return true; } if (t.name === 'p1' || t.name === 'p2') { FA.setMe({ [t.name]: t.value }); return true; } if (t.name === 'mycls') { FA.setMe({ cls: t.value }); FA.setClass(t.value); return true; } return false; };
  FA.profBar = () => { const m = FA.me(), sel = k => `<select name="${k}" aria-label="${k === 'p1' ? 'First' : 'Second'} profession"><option value="">${k === 'p1' ? 'First profession' : 'Second profession'}</option>${Object.entries(FA.PROFS).map(([i, n]) => `<option value="${i}" ${m[k] === i ? 'selected' : ''}>${n}</option>`).join('')}</select>`; return `<span class="lvlbox pp">${sel('p1')}${sel('p2')}</span>`; };
  FA.clsBar = () => { const m = FA.me(); return `<label class="lvlbox">Class <select name="mycls">${FA.classes.map(c => `<option value="${c.id}" ${m.cls === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}</select></label>`; };
}
