// Step by step: one stop at a time, for a phone next to the keyboard or a second screen.
{
  const $ = id => document.getElementById(id), Z = FA.zinfo, me = () => FA.me(), num = FA.znum, esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'), who = () => { const m = me(); return `${m.cls}-${m.lvl}-${m.side}`; };
  FA.setClass(me().cls); let R = null, extra = null, lock = null; const set = FA.store.get('route-set', { big: false, copy: false, wake: false }), keep = () => FA.store.set('route', R), keepSet = () => FA.store.set('route-set', set);

  // ---------- which zone ----------
  const byZone = {}; FA.qall().forEach(q => new Set(q.st.map(FA.zof).filter(Boolean)).forEach(z => (byZone[z] ??= []).push(q)));
  const open = z => (byZone[z] || []).filter(q => FA.qfits(q, me()) && FA.qgood(q, me().lvl) && !FA.isDone(q.id));
  const best = () => { const m = me(); return Object.keys(Z).filter(z => Z[z].hi && (!Z[z].s || Z[z].s === m.side)).map(z => { const l = open(z); return [z, l.length, l.reduce((a, q) => a + FA.qxp(q, m.lvl), 0)]; }).filter(x => x[1] > 3).sort((a, b) => b[2] - a[2]).slice(0, 6); };
  const make = (z, skip = []) => { const r = FA.makeRoute(z, me(), skip); extra = r.out; R = { z, who: who(), at: 0, skip, tick: [], steps: r.steps, n: r.n, xp: r.xp, way: r.way, got: 0 }; keep(); };

  // ---------- distance and direction ----------
  const WIND = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
  const from = i => { for (let k = i - 1; k >= 0; k--) return R.steps[k]; return null; };
  const travel = (a, b) => { const p = FA.spotYards(a.z, a.x, a.y), q = FA.spotYards(b.z, b.x, b.y), dx = q[0] - p[0], dy = q[1] - p[1], yd = Math.hypot(dx, dy), deg = (Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360, L = me().lvl, s = yd && yd / (L >= 40 ? 11.2 : 7); return { yd, deg, w: WIND[Math.round(deg / 45) % 8], t: s ? s < 50 ? `${Math.max(5, Math.round(s / 5) * 5)} seconds` : `${Math.round(s / 30) / 2} minutes`.replace(/^1 minutes/, '1 minute') : '', how: L >= 40 ? 'on a mount' : 'on foot' }; };

  // ---------- top line ----------
  const bar = () => {
    const l = best(), z = R?.z; $('rtbar').innerHTML = `<label class="lvlbox"><span class="sr">Zone</span><select name="rz">${z && !l.some(x => x[0] === z) ? `<option value="${z}" selected>${Z[z].n}</option>` : ''}<optgroup label="Best for you now">${l.map(x => `<option value="${x[0]}" ${x[0] === z ? 'selected' : ''}>${Z[x[0]].n}, ${x[1]} quests</option>`).join('')}</optgroup><optgroup label="All zones">${Object.keys(Z).filter(i => Z[i].hi && !l.some(x => x[0] === i) && i !== z).sort((a, b) => Z[a].lo - Z[b].lo || Z[a].n.localeCompare(Z[b].n)).map(i => `<option value="${i}">${Z[i].n}, ${Z[i].lo}–${Z[i].hi}</option>`).join('')}</optgroup></select></label>
      <button type="button" class="link rtopt" data-opt>Options</button><div class="rtset ${opt ? 'on' : ''}">${[['big', 'Big letters'], ['copy', 'Copy /way by itself'], ...('wakeLock' in navigator ? [['wake', 'Screen stays on']] : [])].map(([k, t]) => `<label class="tick"><input type="checkbox" class="check" name="set" value="${k}" ${set[k] ? 'checked' : ''}> ${t}</label>`).join('')}${document.fullscreenEnabled ? '<button type="button" class="link" data-full>Full screen</button>' : ''}</div>`;
    document.body.classList.toggle('rtbig', set.big);
  };

  // ---------- the stop you are going to ----------
  const key = e => e.join('.'), on = e => R.tick.includes(key(e)) || e[0] === 'h' && FA.isDone(e[1]), cache = {}, Q = id => cache[id] ??= { q: FA.q(id), ...FA.routeQuest(FA.q(id), R.z) };
  const row = e => { const x = Q(e[1]), q = x.q, L = me().lvl, w = e[0] === 'd' ? x.w[e[2]] : null, spot = e[0] === 't' ? x.s : e[0] === 'h' ? x.e : null, name = e[0] === 't' ? x.sn : x.en;
    const text = e[0] === 'd' ? `<strong>${esc(w?.t || `Work for ${q.n}`)}</strong><small>${w?.h ? `${esc(w.h)}. ` : ''}For <a href="quests.html#q${q.id}">${esc(q.n)}</a></small>` : `<strong><a href="quests.html#q${q.id}">${esc(q.n)}</a></strong><small>${e[0] === 't' ? 'from' : 'to'} ${esc(name)}${e[0] === 'h' && FA.qxp(q, L) ? `, ${num(FA.qxp(q, L))} XP` : ''}${e[0] === 'h' && q.it.length ? `, <b class="${['', 'common', 'uncommon', 'rare', 'epic'][Math.max(...q.it.map(i => i[2]))] || ''}">item</b>` : ''}</small>`;
    return `<li class="${on(e) ? 'done' : ''}"><label><input type="checkbox" class="check" data-ev="${key(e)}" ${on(e) ? 'checked' : ''}><span class="sr">Done</span></label><span>${text}</span>${spot ? FA.xy(spot[2], spot[3], spot[4], name) : ''}${e[0] === 't' ? `<button type="button" class="rtno" data-skip="${q.id}" title="I do not want this quest" aria-label="Skip ${esc(q.n)}">×</button>` : ''}</li>`; };
  const map = i => {
    const s = R.steps[i], z = s.z, p0 = from(i), p = p0 && p0.z === z ? p0 : null, pins = [], areas = [], X = v => (v * 10.02).toFixed(1), Y = v => (v * 6.68).toFixed(1), line = l => l.map((a, k) => `${k ? 'L' : 'M'}${X(a.x)} ${Y(a.y)}`).join('');
    s.ev.forEach(e => { const x = Q(e[1]); if (e[0] === 'd') (x.w[e[2]]?.p || []).filter(a => a[2] === z).forEach(a => areas.push([a[3], a[4], a[6], x.w[e[2]].n.join(', ')])); else { const c = e[0] === 't' ? x.s : x.e; if (c && c[2] === z && !pins.some(o => Math.hypot(o.x - c[3], o.y - c[4]) < 1.6)) pins.push({ x: c[3], y: c[4], n: e[0] === 't' ? '!' : '?', k: e[0] === 't' ? 'start' : 'end', t: e[0] === 't' ? x.sn : x.en }); } });
    const rest = []; for (let k = i; k < Math.min(R.steps.length, i + 4) && R.steps[k].z === z; k++) rest.push(R.steps[k]); extraMap = { z, pins: [...pins.length ? pins : [{ x: s.x, y: s.y, n: i + 1, t: s.name }]], areas: areas.map(a => [a[0], a[1], a[2], a[3]]) };
    return `<figure class="zmap rtmap" data-rt><div class="zpic"><img src="${FA.img('zones/' + z, '-map')}" alt="Map of ${esc(Z[z].n)}" width="1002" height="668"><svg viewBox="0 0 1002 668" aria-hidden="true">${rest.length > 1 ? `<path class="mway0" d="${line(rest)}" style="opacity:.25"/><path class="mway" d="${line(rest)}" style="opacity:.7"/>` : ''}${p ? `<path class="mgo0" d="${line([p, s])}"/><path class="mgo" d="${line([p, s])}"/>` : ''}${areas.map(a => `<circle class="marea" cx="${X(a[0])}" cy="${Y(a[1])}" r="${Math.max(18, a[2] * 10.02 + 9).toFixed(0)}"/>`).join('')}</svg>
      ${p ? `<span class="rtwas" style="left:${p.x}%;top:${p.y}%"></span>` : ''}${rest.slice(1).map((r, k) => `<span class="rtnext" style="left:${r.x}%;top:${r.y}%">${i + k + 2}</span>`).join('')}<span class="rthere" style="left:${s.x}%;top:${s.y}%"><b>${i + 1}</b></span></div><figcaption><b>${Z[z].n}</b><span class="zxy"></span><small>Map © Blizzard Entertainment</small><button type="button" class="link" data-large>Large map</button></figcaption></figure>`; };
  let extraMap = null, opt = false;
  const draw = () => {
    bar(); const box = $('rtmain'); if (!R) { box.innerHTML = '<p>Choose a zone.</p>'; return; } const m = me(), old = R.who !== who();
    if (!R.steps.length) { box.innerHTML = `<div class="rtcard"><h2>Nothing left in ${Z[R.z].n}</h2><p>${(l => l.length ? `No quest here fits level ${m.lvl} yet. The first ones open for you at level <b>${Math.min(...l)}</b>.` : `You have done every quest here that fits level ${m.lvl}, or its place is not known.`)((byZone[R.z] || []).filter(q => FA.qfits(q, m) && !FA.isDone(q.id) && !q.later && !q.race).map(q => Math.max(q.r, q.l - 3)).filter(l => l > m.lvl))} Pick another zone above.</p></div>`; return more(); }
    if (R.at >= R.steps.length) { const l = best().filter(x => x[0] !== R.z).slice(0, 3); box.innerHTML = `<div class="rtcard end"><h2>${Z[R.z].n} is done</h2><p>${R.n} quests, about ${num(R.xp)} experience.</p>${l.length ? `<h3>Where to go now</h3><div class="picks">${l.map(x => `<button type="button" data-z="${x[0]}">${Z[x[0]].n} <small>${x[1]} quests</small></button>`).join('')}</div>` : ''}<p><button type="button" class="go ghost" data-new>Look for more in ${Z[R.z].n}</button></p></div>`; return more(); }
    const i = R.at, s = R.steps[i], p = from(i), t = p && travel(p, s), group = { h: 'Hand in', t: 'Take', d: 'Do this' }, ph = new Map();
    // rounds: what you hand in here can need the work of the same stop, and it can open the next quest
    s.ev.forEach(e => { const k = key(e), id = e[1], mine = s.ev.filter(o => o !== e && o[1] === id && ph.has(key(o))).map(o => ph.get(key(o))), after = e[0] === 't' ? s.ev.filter(o => o[0] === 'h' && ph.has(key(o)) && FA.q(id).ch.includes(o[1])).map(o => ph.get(key(o))) : []; ph.set(k, e[0] === 'h' && mine.length ? Math.max(...mine) + 1 : Math.max(0, ...mine, ...after)); });
    const lists = [...new Set(ph.values())].sort((a, b) => a - b).flatMap(n => ['h', 't', 'd'].map(k => [k, s.ev.filter(e => e[0] === k && ph.get(key(e)) === n)])).filter(x => x[1].length), got = R.steps.slice(0, i).flatMap(x => x.ev).filter(e => e[0] === 'h').reduce((a, e) => a + FA.qxp(FA.q(e[1]), m.lvl), 0), lv = FA.levels(R.xp, m.lvl);
    box.innerHTML = `<div class="rtgrid"><div class="rtleft">${map(i)}</div><section class="rtcard" aria-live="polite">${old ? `<p class="mvnow"><span>You are level ${m.lvl} now.</span><button type="button" class="link" data-new>Make a new way</button></p>` : ''}
      <div class="rtprog"><span>Stop ${i + 1} of ${R.steps.length}</span><i><u style="width:${(i / R.steps.length * 100).toFixed(1)}%"></u></i><span>${num(got)} of ${num(R.xp)} XP</span></div>
      <header>${t ? `<svg class="rtarrow" viewBox="0 0 40 40" aria-hidden="true" style="--d:${t.deg.toFixed(0)}deg"><path d="M20 5 31 33 20 27 9 33z"/></svg>` : ''}<div><h2>${esc(s.name)}</h2><p>${t ? `${t.yd ? `${num(Math.round(t.yd / 10) * 10)} yards ` : ''}${t.w}${s.z !== p.z ? `, in <b>${Z[s.z].n}</b>` : ''}${s.by && !s.name.includes(s.by) ? `, near ${esc(s.by)}` : ''}${t.t ? `. About ${t.t} ${t.how}` : ''}` : `Start here${s.by && !s.name.includes(s.by) ? `, near ${esc(s.by)}` : ''}`}</p></div>${FA.xy(s.z, s.x, s.y, s.name)}</header>
      ${lists.map(([k, l]) => `<h3 class="k${k}">${group[k]}</h3><ul class="rtlist">${l.map(row).join('')}</ul>`).join('')}
      <footer><button type="button" class="go ghost" data-go="-1" ${i ? '' : 'disabled'}>Back</button><button type="button" class="go" data-go="1">${i === R.steps.length - 1 ? 'Done, finish' : 'Done, next stop'}</button></footer>
      ${i ? '' : `<p class="key">${R.n} quests in ${R.steps.length} stops, about ${num(R.xp)} experience${lv ? `, worth ${lv < 1 ? `${Math.round(lv * 100)}% of a level` : `${lv.toFixed(1)} levels`} at ${m.lvl}` : ''}. Creatures on the way come on top.</p>`}</section></div>`; more();
  };

  // ---------- everything under it ----------
  const more = () => {
    const x = extra, li = (t, l, h) => l.length ? `<section><h3>${t}</h3><p class="key">${h}</p><ul>${l.map(q => { const zs = [...new Set(q.ar.map(a => FA.qzones[a[0]]).concat(q.en ? FA.zof(q.en) : '').filter(z => z && z !== R.z))]; return `<li><a href="quests.html#q${q.id}">${esc(q.n)}</a>${zs.length ? ` <small>${zs.slice(0, 2).map(z => Z[z].n).join(', ')}</small>` : ''}</li>`; }).join('')}</ul></section>` : '';
    $('rtmore').innerHTML = `${R.steps.length ? `<details ${innerWidth > 900 ? 'open' : ''}><summary>The whole way</summary><ol class="rtall">${R.steps.map((s, i) => { const c = k => s.ev.filter(e => e[0] === k).length; return `<li><button type="button" data-at="${i}" ${i === R.at ? 'aria-current="step"' : ''} class="${i < R.at ? 'done' : ''}"><b>${i + 1}</b><span>${esc(s.name)}<small>${[s.z !== R.z ? Z[s.z].n : '', c('h') ? `hand in ${c('h')}` : '', c('t') ? `take ${c('t')}` : '', c('d') ? `do ${c('d')}` : ''].filter(Boolean).join(', ')}</small></span></button></li>`; }).join('')}</ol><p class="rtend"><button type="button" class="link" data-tomtom>Copy all stops for TomTom</button><button type="button" class="link" data-phone>Copy the link for my phone</button><button type="button" class="link" data-new>Make a new way</button></p></details>` : ''}
      ${x && (x.far.length + x.lost.length + x.dun.length + x.shut.length + x.race.length) ? `<details><summary>Quests that are not in this way</summary><div class="rtout">${li('They lead to another zone', x.far, 'Take them along when you leave.')}${li('For a dungeon', x.dun, 'Take them before you go in.')}${li('We do not know the place', x.lost, 'Nobody has published where you do them.')}${li('They need something else first', x.shut, 'An earlier quest from another zone, or one you skipped.')}${li('Only for one race', x.race, 'Take them if they are yours.')}</div></details>` : ''}`;
  };

  // ---------- moving on ----------
  const way = () => { const s = R.steps[R.at]; if (s && set.copy) { const t = `/way #${Z[s.z].m} ${s.x.toFixed(1)} ${s.y.toFixed(1)} ${s.name}`; FA.copy(t, 'The way to the next stop is copied'); } };
  const top = () => { const r = $('rtmain').getBoundingClientRect(); if (r.top < 0) scrollTo({ top: Math.max(0, scrollY + r.top - 80) }); };
  const go = d => {
    if (d > 0) { const s = R.steps[R.at]; s.ev.forEach(e => { if (e[0] === 'h') FA.setDone(e[1], true); if (!R.tick.includes(key(e))) R.tick.push(key(e)); }); } R.at = Math.max(0, Math.min(R.steps.length, R.at + d));
    // stops where everything is already done elsewhere are jumped over
    while (d > 0 && R.at < R.steps.length && R.steps[R.at].ev.every(on)) R.at++; keep(); draw(); if (d > 0) way(); top();
  };
  const skip = id => { const gone = new Set([id]); FA.qall().forEach(q => { if (q.ch.includes(id)) gone.add(q.id); }); const cur = R.steps[R.at]; R.steps.forEach(s => s.ev = s.ev.filter(e => !gone.has(e[1]))); R.steps = R.steps.filter(s => s.ev.length); const i = R.steps.indexOf(cur); R.at = i >= 0 ? i : Math.min(R.at, R.steps.length); R.skip = [...new Set([...R.skip, id])]; const use = new Set(R.steps.flatMap(s => s.ev.map(e => e[1]))); R.n = use.size; R.xp = [...use].reduce((a, i) => a + FA.qxp(FA.q(i), me().lvl), 0); keep(); draw(); FA.notice(`${FA.q(id).n} is out of the way`); };
  const wake = async () => { try { if (set.wake && !lock) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => lock = null); } if (!set.wake && lock) { await lock.release(); lock = null; } } catch { /* the browser said no */ } };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });

  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !b.closest('.rt')) return; const d = b.dataset;
    if (d.opt !== undefined) { opt = !opt; bar(); } else if (d.go) go(+d.go); else if (d.at !== undefined) { R.at = +d.at; keep(); draw(); top(); } else if (d.skip) skip(+d.skip); else if (d.new !== undefined) { make(R.z); draw(); top(); } else if (d.z) { location.hash = d.z; }
    else if (d.large !== undefined) FA.openMap(extraMap.z, extraMap); else if (d.full !== undefined) document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
    else if (d.tomtom !== undefined) FA.copy(R.steps.slice(R.at).map((s, i) => `/way #${Z[s.z].m} ${s.x.toFixed(1)} ${s.y.toFixed(1)} ${R.at + i + 1}. ${s.name}`).join('\n'), 'Copied. In the game type /ttpaste and paste the stops there');
    else if (d.phone !== undefined) { const u = new URL(location.href), m = me(), done = [...new Set(R.steps.flatMap(s => s.ev.map(e => e[1])).concat(FA.store.get('done', []).filter(id => (byZone[R.z] || []).some(q => q.id === id))))].filter(FA.isDone); u.search = ''; u.searchParams.set('for', `${m.cls}-${m.lvl}-${m.side}`); u.hash = `${R.z}${done.length ? `/d=${done.map(i => i.toString(36)).join('.')}` : ''}`; FA.copy(u.href, 'Link copied. Send it to your phone, it opens this zone for the same character'); }
  });
  document.addEventListener('change', e => { const t = e.target; if (t.name === 'rz') location.hash = t.value; if (t.name === 'set') { set[t.value] = t.checked; keepSet(); if (t.value === 'wake') wake(); if (t.value === 'copy') way(); document.body.classList.toggle('rtbig', set.big); } if (t.dataset.ev) { const k = t.dataset.ev, a = k.split('.'); if (a[0] === 'h') FA.setDone(+a[1], t.checked); R.tick = R.tick.filter(x => x !== k); if (t.checked) R.tick.push(k); keep(); t.closest('li').classList.toggle('done', t.checked); if (t.checked && R.steps[R.at].ev.every(on)) setTimeout(() => go(1), 350); } });
  document.addEventListener('keydown', e => { if (e.target.closest?.('input:not([type=checkbox]),select,dialog') || document.querySelector('dialog[open]') || e.ctrlKey || e.altKey) return; if (e.key === 'ArrowRight' && R && R.at < R.steps.length) go(1); if (e.key === 'ArrowLeft' && R) go(-1); });
  document.addEventListener('fullscreenchange', () => { document.body.classList.toggle('rtfull', !!document.fullscreenElement); });

  const start = () => {
    const [z0, d] = location.hash.slice(1).split('/'), saved = FA.store.get('route', null); if (d?.startsWith('d=')) d.slice(2).split('.').forEach(i => FA.setDone(parseInt(i, 36), true));
    const z = Z[z0]?.hi ? z0 : saved && saved.steps?.length && saved.at < saved.steps.length ? saved.z : best()[0]?.[0] || 'elwynn';
    if (saved && saved.z === z && saved.steps?.every(s => s.z) && !FA.guest && !d) { R = saved; extra = FA.makeRoute(z, me(), R.skip).out; } else make(z); document.title = `Step by step: ${Z[z].n}`; draw(); wake();
  };
  start(); addEventListener('hashchange', start);
}
