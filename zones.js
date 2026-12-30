// Zones: a gallery of all maps, then one zone with quests, herbs, ore, creatures, rares and people on its map.
{
  const $ = id => document.getElementById(id), Z = FA.zinfo, IDS = Object.keys(Z), num = FA.znum;
  FA.setClass(FA.me().cls);
  let cur = null, tab = 'quests', fit = FA.store.get('zone-fit', 'fit'), hide = false, only = FA.store.get('zone-only', 'all'), off = new Set(), kind = '', pick = null, who = '', far = [];
  const CITY = IDS.filter(i => !Z[i].hi && i !== 'moonglade');
  const byZone = {}; FA.qall().forEach(q => { const seen = new Set(q.st.map(FA.zof).filter(Boolean)); if (!seen.size && q.pl) { const z = IDS.find(i => Z[i].n === q.pl); if (z) seen.add(z); } seen.forEach(z => (byZone[z] ??= []).push(q)); });
  const good = FA.qgood;
  const mine = z => (byZone[z] || []).filter(q => FA.qfits(q, FA.me()));

  // ---------- all zones ----------
  const PART = [['Level 1 to 20', z => z.hi && z.lo < 12], ['Level 15 to 40', z => z.lo >= 12 && z.lo < 35], ['Level 35 to 50', z => z.lo >= 35 && z.lo < 45], ['Level 45 to 60', z => z.lo >= 45], ['Cities and quiet places', z => !z.hi]];
  const list = () => {
    const m = FA.me(), card = id => { const z = Z[id], n = mine(id).filter(q => good(q, m.lvl) && !FA.isDone(q.id)).length, ok = z.lo <= m.lvl && m.lvl <= z.hi; return `<a class="dcard map ${ok ? 'fit' : ''}" href="#${id}"><img src="${FA.img('zones/' + id, '-s')}" alt="" width="450" height="300" loading="lazy">${z.hi ? `<b>${z.lo}–${z.hi}</b>` : ''}${['zephras', 'riverglades', 'shendralas', 'hyjal'].includes(id) ? '<em>New</em>' : ''}<span><strong>${z.n}</strong><small>${n ? `${n} ${n === 1 ? 'quest' : 'quests'} for you` : z.s === 'A' ? 'Alliance' : z.s === 'H' ? 'Horde' : 'Both sides'}</small></span></a>`; };
    const best = IDS.filter(i => Z[i].hi && (!Z[i].s || Z[i].s === m.side)).map(i => [i, mine(i).filter(q => good(q, m.lvl) && !FA.isDone(q.id))]).filter(x => x[1].length > 2).sort((a, b) => b[1].reduce((s, q) => s + FA.qxp(q, m.lvl), 0) - a[1].reduce((s, q) => s + FA.qxp(q, m.lvl), 0)).slice(0, 4).map(x => x[0]);
    $('rows').innerHTML = `${best.length ? `<h2>Most to do at level ${m.lvl}</h2><div class="dcards">${best.map(card).join('')}</div>` : ''}${PART.map(([t, f]) => `<h2>${t}</h2><div class="dcards">${IDS.filter(i => f(Z[i]) && (!Z[i].s || only !== 'mine' || Z[i].s === m.side)).sort((a, b) => Z[a].lo - Z[b].lo || Z[a].hi - Z[b].hi).map(card).join('')}</div>`).join('')}`;
  };
  const gallery = () => {
    cur = null; document.title = 'Zone maps'; $('bar').innerHTML = FA.meBar(`<label class="tick"><input type="checkbox" class="check" name="only" ${only === 'mine' ? 'checked' : ''}> Hide zones of the other side</label>`); list(); travel(); rares(); FA.face('list');
    FA.banner({ img: 'zones', tint: '#7aa8d0', title: 'Zones', html: `<p class="lead">${IDS.length} maps with every quest, herb, vein, rare and trainer at its exact place.</p>` });
  };

  // ---------- travel ----------
  const travel = () => {
    const s = FA.me().side, A = (id, t) => `<a href="zones.html#${id}">${t}</a>`;
    const SEA = { A: [['Stormwind Harbor and Auberdine', 'Boat both ways. The harbor is new in Forever.'], ['Auberdine, Menethil, Southshore, back to Auberdine', 'One boat in a circle, only in this direction.'], ['Menethil Harbor and Theramore', 'Boat both ways.'], ["Rut'theran Village and Auberdine", 'Boat both ways. A portal takes you up to Darnassus.'], ['Feathermoon Stronghold and the Forgotten Coast', 'Boat both ways in Feralas.'], ['Stormwind and Ironforge', 'The Deeprun Tram under the mountains.'], ['Zephras Isle and Dalaran', 'Ship for the Skyborne. In Dalaran they have their own portal to Stormwind.']], H: [['Orgrimmar and Undercity', 'Zeppelin both ways. The towers are in front of both cities.'], ["Undercity and Grom'gol", 'Zeppelin both ways, straight to Stranglethorn.'], ["Orgrimmar and Grom'gol", 'Zeppelin both ways, straight to Stranglethorn.'], ['Zephras Isle and Skywatcher Plateau', 'Ship for the Skyborne. It lands between Mulgore and Desolace.']], N: [['Ratchet and Booty Bay', 'Goblin boat for both sides.'], ['Steamwheedle Port and Powderfuse Port', 'New boat from Tanaris to the Riverglades, for both sides.']] };
    const fl = IDS.flatMap(i => Z[i].f.filter(f => f[3] === s || f[3] === 'N').map(f => [i, f])).sort((a, b) => Z[a[0]].c.localeCompare(Z[b[0]].c) || Z[a[0]].n.localeCompare(Z[b[0]].n)), tbl = c => `<div><h3>${c === 'E' ? 'Eastern Kingdoms' : 'Kalimdor'}</h3><div class="scrollx"><table><tbody>${fl.filter(x => Z[x[0]].c === c).map(([i, f]) => `<tr><td>${A(i, Z[i].n)}</td><td>${f[0]}</td><td>${FA.xy(i, f[1], f[2], f[0])}</td></tr>`).join('')}</tbody></table></div></div>`;
    $('travel').innerHTML = `<h2>Boats, zeppelins and the tram</h2><div class="even"><div><h3>${s === 'A' ? 'For the Alliance' : 'For the Horde'}</h3><ul class="routes">${SEA[s].map(x => `<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join('')}</ul></div><div><h3>For everyone</h3><ul class="routes">${SEA.N.map(x => `<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join('')}</ul><ul class="ticks gap"><li>The guard next to a boat or a zeppelin tells you where it goes.</li><li>Nobody can fly on a mount in Forever. Flight masters and ships are the fast ways.</li><li>Talk to every flight master you pass. You can only fly to places you have visited.</li></ul></div></div><h2>Flight masters of the ${s === 'A' ? 'Alliance' : 'Horde'}</h2><div class="even">${tbl('E')}${tbl('K')}</div>`;
  };

  // ---------- every rare in one list ----------
  const RF = { near: true, z: '', loot: false, tame: false, t: '', sel: 0, n: 40 };
  const rares = () => { const el = $('rares'); if (!FA.rares) { el.innerHTML = '<h2>Rare creatures</h2><p>Loading…</p>'; return FA.load('rares').then(rares, () => { el.innerHTML = ''; }); }
    const m = FA.me(), tame = new Set(FA.pets.map(p => p[7])), dead = new Set(FA.store.get('rares', [])), L = FA.rares.map((r, i) => [r, i]).filter(([r]) => (!RF.near || Math.abs((r[1] || 60) - m.lvl) <= 5) && (!RF.z || r[4] === RF.z) && (!RF.loot || r[8].length) && (!RF.tame || tame.has(r[6])) && (!RF.t || r[0].toLowerCase().includes(RF.t.toLowerCase()))); if (!L.some(x => x[1] === RF.sel)) RF.sel = L[0]?.[1]; const s = FA.rares[RF.sel], it = r => r[8].map(([i, p]) => `<a class="${['poor', 'common', 'uncommon', 'rare', 'epic'][FA.rareItems[i][1]]}" href="items.html#i${i}">${FA.rareItems[i][0]}</a>${p ? ` ${p}%` : ''}`).join(', ');
    const zs = [...new Set(FA.rares.map(r => r[4]))].sort((a, b) => Z[a].n.localeCompare(Z[b].n));
    el.innerHTML = `<h2>${FA.rares.length} rare creatures</h2><p>They have a silver dragon around the picture, come back after some hours and drop better things. Forever gave many of them new loot.</p><div class="filters">${FA.meBar()}<label class="tick"><input type="checkbox" class="check" name="rnear" ${RF.near ? 'checked' : ''}> Only close to my level</label><label class="tick"><input type="checkbox" class="check" name="rloot" ${RF.loot ? 'checked' : ''}> With named loot</label><label class="tick"><input type="checkbox" class="check" name="rtame" ${RF.tame ? 'checked' : ''}> Hunters can tame it</label><label class="lvlbox">Zone <select name="rz"><option value="">all</option>${zs.map(z => `<option value="${z}" ${z === RF.z ? 'selected' : ''}>${Z[z].n}</option>`).join('')}</select></label></div>${s && L.length ? `<div class="maprow"><div class="stick">${FA.zmap({ z: s[4], pins: s[5].slice(0, 1).map(p => ({ x: p[0], y: p[1], n: '★', t: s[0] })), dots: [{ c: '#ffd24a', p: s[5], r: 9 }] })}<p class="key"><b>${s[0]}</b> in <a href="#${s[4]}/rare">${Z[s[4]].n}</a>. ${s[5].length > 1 ? 'The dots are its other known places. ' : ''}<a href="https://www.wowhead.com/forever/npc=${s[6]}">Wowhead</a></p></div><div class="stops"><ul class="dotlist one rares rlist2">${L.slice(0, RF.n).map(([r, i]) => `<li class="${dead.has(r[6]) ? 'dead' : ''}"><input class="check" type="checkbox" name="rdead" value="${r[6]}" ${dead.has(r[6]) ? 'checked' : ''} aria-label="Killed ${r[0].replace(/"/g, '')}"><button type="button" class="pt" data-rare="${i}" aria-pressed="${i === RF.sel}"><b>${r[1] || '?'}</b><span><strong>${r[0]}</strong><small>${[Z[r[4]].n, r[3] ? 'elite' : '', tame.has(r[6]) ? `tameable${r[7] ? ` ${r[7].toLowerCase()}` : ''}` : ''].filter(Boolean).join(', ')}</small></span></button>${r[8].length ? `<p>${it(r)}</p>` : ''}</li>`).join('')}</ul>${L.length > RF.n ? '<p class="moreline"><button type="button" class="go ghost" data-rmore>Show more</button></p>' : ''}</div></div>` : '<p>No rare fits. Take a tick away.</p>'}`; FA.layout(); };
  $('rares').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const y = scrollY; if (b.dataset.rare) { RF.sel = +b.dataset.rare; rares(); scrollTo(0, y); const r = document.querySelector('#rares .stick').getBoundingClientRect(); if (r.bottom < 90) document.querySelector('#rares .stick').scrollIntoView({ behavior: 'smooth', block: 'start' }); } else if (b.dataset.rmore !== undefined) { RF.n += 60; rares(); scrollTo(0, y); } });

  // ---------- one zone ----------
  const LOOK = { snow: '#9ac0e8', E: '#8ab070', K: '#d0a050' };
  const TINT = { westfall: '#d8b050', barrens: '#d89850', durotar: '#d8703a', tanaris: '#e0b060', silithus: '#d8a048', badlands: '#c87a40', needles: '#d08848', winterspring: '#8ab8e8', dunmorogh: '#9ac0e0', alterac: '#b898b8', hyjal: '#9a9ae0', tirisfal: '#80b870', shendralas: '#5aa8a8', mulgore: '#d0a070', darnassus: '#9080e0', orgrimmar: '#e08a50', stormwind: '#6aa8d8', silverpine: '#7a98b8', duskwood: '#7a88c0', felwood: '#a0c040', epl: '#c88a40', wpl: '#c8a050', searing: '#e0702a', steppes: '#e06030', blasted: '#d85a38', azshara: '#d88a48', ashenvale: '#4a98c8', teldrassil: '#a080e0', darkshore: '#c89090', stranglethorn: '#50b060', ungoro: '#70b848', feralas: '#60a850', zephras: '#60b8d8', dustwallow: '#80a070', swamp: '#80a070', deadwind: '#9088a8', redridge: '#d07a48' };
  const DOT = ['#ffd24a', '#5fd0ff', '#ff7ad0', '#8cff7a', '#ff9a3c', '#c79bff', '#ffffff', '#ff5a5a', '#58f0c8', '#e8e06a', '#b8d4ff', '#ffb0a0'];
  const doors = id => FA.dungeons.concat([{ id: 'barrow', name: 'Barrow Deeps', raid: 1 }, { id: 'hyjal', name: 'Hyjal Summit', raid: 1 }, { id: 'onyxia', name: "Onyxia's Lair", raid: 1 }]).flatMap(d => { const w = (FA.ways[d.id] || {}).d || [], p = w.find(p => p[0] === id); return p ? [[d, p]] : []; });
  const db = () => FA.zdb[cur];
  const btn = (k, t, n) => `<button type="button" data-tab="${k}" aria-pressed="${tab === k}">${t}${n ? ` <small>${n}</small>` : ''}</button>`;

  const draw = () => {
    const z = Z[cur], D = db(), m = FA.me(), all = mine(cur), fits = all.filter(q => good(q, m.lvl)); far = doors(cur);
    const G = [...D.herb.map(x => ['herb', ...x]), ...D.ore.map(x => ['ore', ...x]), ...D.chest.map(x => ['chest', ...x])], S = D.svc;
    $('explore').innerHTML = `<h2>${z.hi ? 'What do you want to find?' : 'Find your way'}</h2><div class="picks tabs" role="group" aria-label="Show on the map">${btn('quests', 'Quests', all.length)}${G.length ? btn('gather', 'Herbs, ore, chests', G.length) : ''}${D.mob.length ? btn('mob', 'Creatures', D.mob.length) : ''}${D.rare.length ? btn('rare', 'Rares', D.rare.length) : ''}${S.length ? btn('svc', 'Trainers and shops', S.length) : ''}</div><div id="view"></div>`;
    if (tab === 'gather' && !G.length || tab === 'mob' && !D.mob.length || tab === 'rare' && !D.rare.length || tab === 'svc' && !S.length) { tab = 'quests'; return draw(); }
    ({ quests: () => {
      const show = fit === 'fit' && fits.length ? fits : all, qs = show.filter(q => !hide || !FA.isDone(q.id)), xp = qs.reduce((a, q) => a + (FA.isDone(q.id) ? 0 : FA.qxp(q, m.lvl)), 0);
      FA.questMap($('view'), { z: cur, qs, side: m.side, L: m.lvl, over: `<div class="filters">${FA.meBar(`<div class="seg" role="group" aria-label="Which quests"><label><input type="radio" name="fit" value="fit" ${show === fits ? 'checked' : ''}><span>For my level</span></label><label><input type="radio" name="fit" value="all" ${show === fits ? '' : 'checked'}><span>All</span></label></div><label class="tick"><input type="checkbox" class="check" name="hide" ${hide ? 'checked' : ''}> Hide done</label>`)}</div>`,
        under: `<p class="key">${fit === 'fit' && !fits.length && all.length ? `Nothing here fits level ${m.lvl}, so you see all of them. ` : ''}${qs.length} quests, about ${num(xp)} experience${m.lvl < 60 ? ` at level ${m.lvl}` : ''}. Open a quest to see its steps, map and reward. The box on the left marks it as done.</p>` });
    }, gather: () => {
      const col = (i) => DOT[i % DOT.length], price = n => { const g = [...FA.gather.herbalism, ...FA.gather.mining].find(x => x[1] === n || x[1] === n.replace(/ Vein| Deposit|Small |Rich /g, '') + ' Ore'); return g && g[3] ? FA.coins(g[3]) : ''; };
      const row = (g, i) => `<li><button type="button" data-dot="${i}" aria-pressed="${!off.has(i)}"><i style="background:${col(i)}"></i><span><strong>${g[1]}</strong><small>${g[2]} ${g[2] === 1 ? 'spot' : 'spots'}</small></span><em>${g[4] ? `Skill ${g[4]}` : ''}</em><em>${price(g[1])}</em></button></li>`;
      const block = (k, t, note) => { const l = G.map((g, i) => [g, i]).filter(x => x[0][0] === k); return l.length ? `<section class="stop"><header><h3>${t}</h3><small>${note}</small></header><ul class="dotlist">${l.map(x => row(...x)).join('')}</ul></section>` : ''; };
      $('view').innerHTML = `<div class="maprow"><div class="stick">${FA.zmap({ z: cur, dots: G.map((g, i) => ({ c: col(i), p: off.has(i) ? [] : g[3], r: 7 })), names: true })}<p class="key">Every dot is a place where it can appear. Click a name to hide or show it. <button type="button" class="link" data-all="0">Hide all</button> <button type="button" class="link" data-all="1">Show all</button></p></div><div class="stops">${block('herb', 'Herbs', 'Skill needed, auction price each')}${block('ore', 'Ore', 'Skill needed, auction price each')}${block('chest', 'Chests', 'Open to everyone')}</div></div>`;
    }, mob: () => {
      const kinds = [...new Set(D.mob.map(x => x[3]).filter(Boolean))].sort((a, b) => D.mob.filter(x => x[3] === b).length - D.mob.filter(x => x[3] === a).length); if (!kinds.includes(kind)) kind = kinds.includes('Beast') ? 'Beast' : kinds[0];
      const L = D.mob.map((x, i) => [x, i]).filter(x => x[0][3] === kind).sort((a, b) => b[0][5] - a[0][5]); if (!L.some(x => x[1] === pick)) pick = L[0][1];
      const x = D.mob[pick], what = { Beast: 'Skinners take their leather. Hunters can tame many of them.', Humanoid: 'They drop cloth and coins.', Elemental: 'They drop the elements that crafters buy.', Undead: 'They drop cloth and coins.', Demon: 'Warlocks and priests can control them.', Dragonkin: 'Skinners take scales from them.' }[kind] || '';
      $('view').innerHTML = `<div class="maprow"><div class="stick">${FA.zmap({ z: cur, dots: [{ c: '#ffd24a', p: x[6], r: 9 }] })}<p class="key"><b>${x[0]}</b>, level ${x[1]}${x[2] > x[1] ? ` to ${x[2]}` : ''}. ${x[6].length < x[5] ? `The dots mark ${x[6].length} of its ${x[5]} places` : `It has ${x[5]} places`}. <a href="https://www.wowhead.com/forever/npc=${x[7]}">What it drops</a></p></div>
        <div class="stops"><div class="filters"><div class="picks">${kinds.map(k => `<button type="button" data-kind="${k}" aria-pressed="${k === kind}">${k}s</button>`).join('')}</div></div>${what ? `<p>${what}</p>` : ''}<ul class="dotlist one">${L.map(([x, i]) => `<li><button type="button" data-mob="${i}" aria-pressed="${i === pick}"><b>${x[1]}${x[2] > x[1] ? `–${x[2]}` : ''}</b><span><strong>${x[0]}</strong><small>${[x[8], x[4] ? 'elite' : ''].filter(Boolean).join(', ')}</small></span><em>${x[5]}×</em></button></li>`).join('')}</ul></div></div>`;
    }, rare: () => {
      const R = [...D.rare].sort((a, b) => a[1] - b[1]), tame = new Set(FA.pets.map(p => p[7]));
      $('view').innerHTML = `<div class="maprow"><div class="stick">${FA.zmap({ z: cur, pins: R.flatMap((r, i) => r[4].slice(0, 1).map(p => ({ x: p[0], y: p[1], n: i + 1, i, t: r[0] }))), dots: [{ c: '#ffd24a', p: R.flatMap(r => r[4]), r: 6 }] })}<p class="key">Rares come back after hours, not minutes. The number is the usual place, dots are the others.</p></div>
        <div class="stops"><ul class="dotlist one rares">${R.map((r, i) => `<li data-i="${i}"><b class="no">${i + 1}</b><span><strong><a href="https://www.wowhead.com/forever/npc=${r[5]}">${r[0]}</a></strong><small>${[`Level ${r[1]}`, r[2], r[3] ? 'elite' : '', tame.has(r[5]) ? 'hunters can tame it' : ''].filter(Boolean).join(', ')}</small></span><em>${r[4].slice(0, 2).map(p => FA.xy(cur, p[0], p[1], r[0])).join(' ')}</em></li>`).join('')}</ul></div></div>`;
    }, svc: () => {
      const K = { f: 'Flight master', i: 'Inn', b: 'Bank', s: 'Stable', t: 'Trainers', v: 'Shops' }, keys = Object.keys(K).filter(k => S.some(s => s[4] === k)); if (!keys.includes(who)) who = keys.includes('t') ? 't' : keys[0];
      const me = FA.classes.find(c => c.id === m.cls).name, by = {}; S.filter(s => s[4] === who).forEach(s => (by[s[1] || K[who]] ??= []).push(s));
      const isMe = t => t.includes(me) || (m.p1 && t.toLowerCase().includes(m.p1.slice(0, 6))) || (m.p2 && t.toLowerCase().includes(m.p2.slice(0, 6))), G = Object.entries(by).sort((a, b) => isMe(b[0]) - isMe(a[0]) || a[0].localeCompare(b[0]));
      const few = G.length <= 12, sel = few ? null : Math.min(pick ?? 0, G.length - 1), pins = G.flatMap(([t, l], i) => few || i === sel ? l.map((s, k) => ({ x: s[2], y: s[3], n: few ? i + 1 : k + 1, i, t: `${s[0]}, ${t}`, k: isMe(t) ? 'start' : '' })) : []);
      $('view').innerHTML = `<div class="maprow"><div class="stick">${FA.zmap({ z: cur, pins })}<p class="key">${few ? 'Numbers on the map belong to the list.' : `You see: <b>${G[sel][0]}</b>. Click another line to see it on the map.`}</p></div>
        <div class="stops"><div class="picks">${keys.map(k => `<button type="button" data-who="${k}" aria-pressed="${k === who}">${K[k]}</button>`).join('')}</div><ul class="dotlist one people">${G.map(([t, l], i) => `<li data-i="${i}" class="${isMe(t) ? 'mine' : ''}">${few ? `<div class="pt"><b class="no">${i + 1}</b><strong>${t}</strong></div>` : `<button type="button" class="pt" data-mob="${i}" aria-pressed="${i === sel}"><strong>${t}</strong></button>`}${l.map(s => `<p>${s[0]} ${FA.xy(cur, s[2], s[3], s[0])}</p>`).join('')}</li>`).join('')}</ul></div></div>`;
    } })[tab]();
  };

  const info = () => {
    const z = Z[cur], m = FA.me(), D = doors(cur), F = FA.farms.filter(f => f[1] === cur), way = m.side === 'H' ? z.h : z.a, fl = z.f.filter(f => f[3] === 'N' || f[3] === m.side);
    const next = IDS.filter(i => i !== cur && Z[i].hi && z.hi && Z[i].lo > z.lo && Z[i].lo <= z.hi && (!Z[i].s || Z[i].s === m.side)).sort((a, b) => Z[a].lo - Z[b].lo).slice(0, 3);
    $('info').innerHTML = `<div class="two"><div><h2>${z.n} in short</h2><p class="lead">${z.b}</p>
        ${D.length ? `<h3>Dungeons and raids here</h3><div class="dcards few">${D.map(([d, p]) => `<div><a class="dcard" href="${d.raid ? `raids.html#${d.id}` : d.page}"><img src="${FA.img(d.id, '-s')}" alt="" width="480" height="288" loading="lazy">${d.lo ? `<b>${d.lo}–${d.hi}</b>` : ''}<span><strong>${d.name}</strong></span></a><p>Way in ${FA.xy(cur, p[1], p[2], d.name)}</p></div>`).join('')}</div>` : ''}
        ${F.length ? `<h3>Good for gold</h3><ul class="farmmini">${F.map(f => `<li><a href="gold.html#farms-${FA.farms.indexOf(f)}"><strong>${f[0]}</strong></a><small>Level ${f[2]} to ${f[3]}${f[5] ? `, ${f[5]}` : ''}</small><b>${f[10] ? `~${f[10]}g an hour` : ''}</b></li>`).join('')}</ul>` : ''}</div>
      <aside class="box"><h3>How to get there</h3><p>${way || 'Not a place for your side.'}</p>${fl.length ? `<h3>Flight master</h3>${fl.map(f => `<p>${f[0]} ${FA.xy(cur, f[1], f[2], f[0])}</p>`).join('')}` : z.hi ? '<h3>Flight master</h3><p>None for your side.</p>' : ''}${z.inn.length ? `<h3>Inn</h3><p>${z.inn.slice(0, 3).map(i => FA.xy(cur, i[0], i[1], 'Inn')).join(' ')}</p>` : ''}${next.length ? `<h3>Where to go after</h3><ul class="ticks">${next.map(i => `<li><a href="#${i}">${Z[i].n}</a>, ${Z[i].lo}–${Z[i].hi}</li>`).join('')}</ul>` : ''}</aside></div>`;
  };

  const open = async h => {
    const [id, t] = h.split('/'); if (!Z[id]) return false;
    if (id !== cur) { off = new Set(); pick = null; } cur = id; if (t) tab = t; const z = Z[id], m = FA.me();
    FA.face('one'); document.title = `${z.n} map: quests, herbs, ore and rares`;
    FA.banner({ img: `zones/${id}`, tint: TINT[id] || LOOK[z.c], over: '<a href="zones.html">All zones</a>', title: z.n, html: `<dl class="facts">${z.hi ? `<div><dt>Level</dt><dd>${z.lo}–${z.hi}</dd></div>` : ''}<div><dt>Side</dt><dd>${z.s === 'A' ? 'Alliance' : z.s === 'H' ? 'Horde' : 'Both'}</dd></div><div><dt>Quests for you</dt><dd>${mine(id).length}</dd></div><div><dt>Continent</dt><dd>${z.c === 'E' ? 'Eastern Kingdoms' : 'Kalimdor'}</dd></div></dl>` });
    $('explore').innerHTML = '<p>Loading the map</p>'; info(); FA.layout();
    await FA.load('z-' + id); if (cur === id) { draw(); FA.layout(); } return true;
  };

  document.addEventListener('change', e => {
    const n = e.target.name, one = document.body.dataset.face === 'one';
    if (n === 'only') { only = e.target.checked ? 'mine' : 'all'; FA.store.set('zone-only', only); return list(); }
    if (/^r(near|loot|tame|z)$/.test(n)) { if (n === 'rz') { RF.z = e.target.value; if (RF.z) RF.near = false; } else RF[n.slice(1)] = e.target.checked; RF.n = 40; const y = scrollY; rares(); return scrollTo(0, y); }
    if (n === 'rdead') { const d = new Set(FA.store.get('rares', [])), v = +e.target.value; d[e.target.checked ? 'add' : 'delete'](v); FA.store.set('rares', [...d]); return e.target.closest('li').classList.toggle('dead', e.target.checked); }
    if (n === 'fit') { fit = e.target.value; FA.store.set('zone-fit', fit); return draw(); }
    if (n === 'hide') { hide = e.target.checked; return draw(); }
    if (FA.meRead(e)) one ? (draw(), info()) : (list(), travel(), rares());
  });
  $('explore').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.tab) { tab = d.tab; pick = null; draw(); } else if (d.dot) { off[off.has(+d.dot) ? 'delete' : 'add'](+d.dot); draw(); } else if (d.all) { const n = db().herb.length + db().ore.length + db().chest.length; off = new Set(+d.all ? [] : [...Array(n).keys()]); draw(); }
    else if (d.kind) { kind = d.kind; pick = null; draw(); } else if (d.mob) { pick = +d.mob; draw(); } else if (d.who) { who = d.who; pick = null; draw(); }
  });
  const route = async () => { const h = decodeURIComponent(location.hash.slice(1)); if (!Z[h.split('/')[0]]) { gallery(); if (h !== 'travel' && h !== 'rares') scrollTo(0, 0); else { let n = 0; const go = () => { FA.goTo(h, false); if (n++ < 6) setTimeout(go, 150); }; go(); } } else { open(h); scrollTo(0, 0); } };
  route(); addEventListener('hashchange', route);
}
