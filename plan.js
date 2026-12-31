// My plan: tell us your class, level, side and professions, and the page says what to do now.
{
  const $ = id => document.getElementById(id), me = () => FA.me(), num = FA.znum, C = FA.coins, Z = FA.zinfo, cap = s => ({ 'beast-mastery': 'Beast Mastery', 'feral-cat': 'Feral cat', 'feral-bear': 'Feral bear' })[s] || s[0].toUpperCase() + s.slice(1);
  let zone = null, dun = null, sel = null, src = '', hide = true, more = false;
  const cname = () => FA.classes.find(c => c.id === me().cls).name, CRAFT = Object.keys(FA.sell);
  const byZone = {}; FA.qall().forEach(q => new Set(q.st.map(FA.zof).filter(Boolean)).forEach(z => (byZone[z] ??= []).push(q)));

  // ---------- who you are ----------
  const top = () => {
    const m = me(), c = FA.classes.find(x => x.id === m.cls); FA.setClass(m.cls);
    FA.banner({ img: `class/${m.cls}-bg`, tint: c.color, side: FA.figure(m.cls), credit: FA.artBy(m.cls), title: `${FA.crest(m.cls, 72)}Level ${m.lvl} ${c.name}`,
      over: `<span class="faces">${FA.classes.map(x => `<button type="button" data-cls="${x.id}" title="${x.name}" ${x.id === m.cls ? 'aria-current="true"' : ''}>${FA.crest(x.id, 44)}<span class="sr">${x.name}</span></button>`).join('')}</span>`,
      html: `<div class="mebox"><span class="stepper"><button type="button" data-step="-1" aria-label="One level down">−</button><label><span class="sr">My level</span><input type="number" name="lvl" min="1" max="60" value="${m.lvl}" inputmode="numeric"></label><button type="button" data-step="1" aria-label="One level up">+</button></span>
        <div class="seg" role="group" aria-label="Faction"><label><input type="radio" name="side" value="A" ${m.side === 'A' ? 'checked' : ''}><span>Alliance</span></label><label><input type="radio" name="side" value="H" ${m.side === 'H' ? 'checked' : ''}><span>Horde</span></label></div>${FA.profBar()}</div>` });
  };

  // ---------- numbers behind the page ----------
  const fits = z => (byZone[z] || []).filter(q => FA.qfits(q, me()) && FA.qgood(q, me().lvl) && !FA.isDone(q.id));
  const sum = l => l.reduce((a, q) => a + FA.qxp(q, me().lvl), 0);
  const zonesNow = () => { const m = me(); return Object.keys(Z).filter(z => Z[z].hi && (!Z[z].s || Z[z].s === m.side)).map(z => [z, fits(z)]).filter(x => x[1].length > 1).map(x => [...x, sum(x[1])]).sort((a, b) => b[2] - a[2]).slice(0, 7); };
  const dunsNow = () => { const m = me(); return FA.dungeons.filter(d => d.lo <= m.lvl && m.lvl <= d.hi + 1).map(d => { const l = FA.dunList(d.id, m).filter(x => !FA.isDone(x.q.id) && x.q.r <= m.lvl + 1); return [d, l, l.reduce((a, x) => a + FA.qxp(x.q, m.lvl), 0)]; }).sort((a, b) => b[2] - a[2]); };
  const KIND = h => /^Quest/.test(h) ? 'q' : /^(Alchemy|Blacksmithing|Engineering|Leatherworking|Tailoring|Enchanting|Jewel)/.test(h) ? 'c' : /World drop/i.test(h) ? 'w' : FA.dungeons.some(d => h.includes(d.name.replace(/^.*: /, '').replace(/^The /, ''))) || /Blackrock Spire|Dire Maul|Stratholme|Scarlet Monastery|Sunken Temple|Scholomance/.test(h) ? 'd' : 'e';
  const spec = () => { const m = me(), l = Object.keys(FA.levelGear).filter(k => k.startsWith(m.cls + '-')), s = `${m.cls}-${FA.store.get('spec-' + m.cls, '')}`; return l.includes(s) ? s : l[0]; };
  const gearNow = () => { const m = me(); return FA.levelGear[spec()].filter(x => x[2] <= m.lvl + 1 && x[3] >= m.lvl && (!x[5] || x[5] === m.side)).map(x => ({ id: x[0], k: x[1], from: x[2], to: x[3], how: x[4], kind: KIND(x[4]), i: FA.lgItems[x[0]] })); };
  const spellRow = L => { const l = FA.classSpells[me().cls][L] || []; return [l, l.filter(s => s[5]).reduce((a, s) => a + s[4], 0)]; };
  const GOALS = { 1: 'Take a gathering profession. It pays from the first hour', 5: 'Crafting professions open', 10: 'Your first talent point, and the second rank of professions', 20: 'Third rank of professions, up to skill 225', 35: 'Last rank of professions, up to skill 300', 40: 'Riding for 100 gold, 90 when Honored. The mount is free', 55: 'The way to Mount Hyjal opens in Everlook', 60: 'Fast riding for 1,000 gold, raids, and the weekly quest in Booty Bay' };

  // ---------- what to do now ----------
  const now = (zs, ds) => {
    const m = me(), cards = [], add = (icon, label, title, text, to, href) => cards.push(`<${href ? `a href="${href}"` : `button type="button" data-to="${to}"`} class="nowcard">${FA.wow(icon, 60)}<span><small>${label}</small><strong>${title}</strong><em>${text}</em></span></${href ? 'a' : 'button'}>`);
    if (zs[0]) { const st = FA.stops(zs[0][1], m.side, zs[0][0])[0]; add('inv_misc_note_01', 'Quests', Z[zs[0][0]].n, `${zs[0][1].length} quests, about ${num(Math.round(zs[0][2] / 100) * 100)} XP.${st ? ` Begin at ${st.name}` : ''}`, 'quests'); }
    if (ds[0]) add('inv_misc_key_14', 'Dungeon', ds[0][0].name, ds[0][1].length ? `Pick up ${ds[0][1].length} ${ds[0][1].length === 1 ? 'quest' : 'quests'} first, worth ${num(ds[0][2])} XP` : `Level ${ds[0][0].lo} to ${ds[0][0].hi}`, 'dungeons');
    const f = FA.farmsFor(m)[0]; if (f) add('inv_misc_coin_01', 'Gold', f[0][0], `${f[1] !== undefined && f[0][1] ? Z[f[0][1]].n : ''}${f[0][10] ? `, about ${f[0][10]}g an hour` : ''}`, 'gold');
    const p = [m.p1, m.p2].find(p => CRAFT.includes(p)), c = p && FA.crafts2sell(p, { skill: FA.skillAt(m.lvl), budget: m.lvl < 60 ? 50 : 0, easy: true })[0]; if (c) add(FA.crafts[p].icon, 'Craft and sell', c[1], `Costs ${C(c[6])}, sells for ${C(c[7])}`, 'gold');
    const wr = p && FA.writsFor(p, m.lvl).filter(x => x[0][10] > 0 && !FA.store.get('writs', []).includes(x[1])); if (wr && wr.length > 2) add('inv_scroll_08', 'Orders', `${wr.length} writs for ${FA.crafts[p].name}`, `Bring small orders to people in the world. All of them pay about ${C(wr.reduce((a, x) => a + x[0][10], 0))}`, 'gold');
    const g = gearNow().filter(x => 'qd'.includes(x.kind)).sort((a, b) => b.i[1] - a.i[1] || b.to - a.to)[0]; if (g) add('inv_chest_chain_05', 'Gear', g.i[0], `${g.how}. Good until ${g.to}`, 'gear');
    const sl = Object.keys(FA.classSpells[m.cls]).map(Number).filter(l => l <= m.lvl).pop(), [ls, cost] = spellRow(sl), w = ls.filter(s => s[5]); if (w.length) add(w[0][2], `Spells of level ${sl}`, w.slice(0, 2).map(s => s[1]).join(', ') + (w.length > 2 ? ` and ${w.length - 2} more` : ''), cost ? `${C(cost)} at your trainer` : 'Free or from talents', 'spells');
    const bg = FA.bags.filter(b => b[4] <= m.lvl && (!b[5] || b[5] === m.side)).sort((a, b) => b[0] - a[0] || b[4] - a[4])[0]; if (bg) add(bg[3], 'Free bag', `${bg[1]}, ${bg[0]} slots`, 'One of the free bags you can get at your level', '', 'treasures.html#bags');
    const n = Object.keys(GOALS).map(Number).find(l => l > m.lvl), nd = FA.dungeons.filter(d => d.lo > m.lvl).sort((a, b) => a.lo - b.lo)[0]; if (m.lvl < 60) add('ability_mount_ridinghorse', 'Next goal', n ? `Level ${n}` : 'Level 60', n ? GOALS[n] : 'Raids', 'ahead');
    $('now').innerHTML = `<h2>Do this now</h2><div class="nowcards">${cards.join('')}</div>${m.p1 || m.p2 ? '' : '<p class="tipbox">Choose your professions at the top. Then we can also tell you what to craft and what to gather.</p>'}`;
  };

  // ---------- quests ----------
  const quests = zs => {
    const m = me(), box = $('quests'); if (!zs.length) { box.innerHTML = `<h2>Quests for level ${m.lvl}</h2><p>You have done everything we know for this level. Go up a level, or look at the <a href="zones.html">zones</a>.</p>`; return; }
    if (!zs.some(z => z[0] === zone)) zone = zs[0][0];
    const all = (byZone[zone] || []).filter(q => FA.qfits(q, m) && FA.qgood(q, m.lvl)), show = hide ? all.filter(q => !FA.isDone(q.id)) : all, ids = new Set(show.map(q => q.id));
    // only the next open quest of every chain; the rest waits behind it
    const open = show.filter(q => FA.isDone(q.id) || !q.ch.some(i => ids.has(i) && !FA.isDone(i))), wait = show.length - open.length;
    box.innerHTML = `<h2>Quests for level ${m.lvl}</h2><div class="picks tabs">${zs.map(([z, l, x]) => `<button type="button" data-zone="${z}" aria-pressed="${z === zone}">${Z[z].n} <small>${l.length}</small></button>`).join('')}</div><div id="qm"></div>`;
    FA.questMap($('qm'), { z: zone, qs: open, side: m.side, L: m.lvl, under: `<p><a class="go" href="route.html#${zone}">Lead me step by step</a></p><p class="key">${show.length} quests, about ${num(sum(show))} experience${FA.levelsText(sum(show), m.lvl) ? `, that is ${FA.levelsText(sum(show), m.lvl)}` : ''}.${wait ? ` ${wait} of them open after you finish the ones in the list.` : ''} Tick a quest when it is done and the next one of its chain shows up.</p><p><label class="tick"><input type="checkbox" class="check" name="hide" ${hide ? 'checked' : ''}> Hide finished quests</label></p><p><a href="zones.html#${zone}">Everything about ${Z[zone].n}</a></p>` });
  };

  // ---------- dungeons ----------
  const dungeons = ds => {
    const m = me(), box = $('dungeons'); if (!ds.length) { const d = FA.dungeons[0]; box.innerHTML = `<h2>Dungeons</h2><p>Your first dungeon opens at level ${Math.min(...FA.dungeons.map(d => d.lo))}. Until then quest in the open world.</p>`; return; }
    if (!ds.some(d => d[0].id === dun)) dun = ds[0][0].id;
    const [d, l, xp] = ds.find(x => x[0].id === dun), w = FA.ways[d.id] || {}, p = (w.d || [])[0], g = FA.dun[d.id];
    box.innerHTML = `<h2>Dungeons for you</h2><div class="dcards few pick">${ds.map(([x, l]) => `<button type="button" class="dcard" data-dun="${x.id}" aria-pressed="${x.id === dun}"><img src="${FA.img(x.id, '-s')}" alt="" width="480" height="288" loading="lazy"><b>${x.lo}–${x.hi}</b><span><strong>${x.name}</strong><small>${l.length ? `${l.length} ${l.length === 1 ? 'quest' : 'quests'} to take` : 'no open quests'}</small></span></button>`).join('')}</div>
      <div class="two gap"><div><h3>${d.name}: how to get in</h3><p>${m.side === 'H' ? w.H || g.way : w.A || g.way}</p>${w.X ? `<p>${w.X}</p>` : ''}${p ? `<p>Way in: <a href="zones.html#${p[0]}">${Z[p[0]].n}</a> ${FA.xy(p[0], p[1], p[2], d.name)}</p>` : ''}</div><aside class="box"><p><b>${FA.dunList(d.id, m).length}</b> quests, together about <b class="gold">${num(FA.dunList(d.id, m).reduce((a, x) => a + FA.qxp(x.q, m.lvl), 0))}</b> experience at level ${m.lvl}.</p><a class="go" href="dungeon.html#${d.id}">Bosses and loot</a></aside></div>
      <h3>Pick up before you go in</h3><p class="key">Sorted by the place where you begin. Some quests are the end of a longer story, so start those early.</p><div class="stops">${FA.dunView(d.id, m)}</div>`;
  };

  // ---------- gold ----------
  const gold = () => {
    const m = me(), F = FA.farmsFor(m).slice(0, 6); if (!F.some(x => x[1] === sel)) sel = F.length ? F[0][1] : null;
    const ps = [m.p1, m.p2].filter(p => CRAFT.includes(p)), sk = FA.skillAt(m.lvl);
    const cr = ps.map(p => { const l = FA.crafts2sell(p, { skill: sk, budget: m.lvl < 60 ? 50 : 0, easy: true }).slice(0, 5), w = FA.writsFor(p, m.lvl).filter(x => x[0][10] > 0 && !FA.store.get('writs', []).includes(x[1])).slice(0, 4), cd = FA.cdRows(p); return `<h3>${FA.wow(FA.crafts[p].icon, 34, 'class="inl"')}${FA.crafts[p].name}: make and sell</h3>${l.length ? FA.craftRows(p, l) : '<p>At your skill no craft brings a sure profit. Sell the raw materials instead.</p>'}${w.length ? `<h4>Orders that pay you</h4><ul class="deals">${w.map(FA.writRow).join('')}</ul>` : ''}${cd ? `<h4>Your cooldown crafts</h4><ul class="cds">${cd}</ul>` : ''}<p><a href="gold.html#${p}">Everything about ${FA.crafts[p].name} and gold</a></p>`; }).join('');
    const gp = [m.p1, m.p2].filter(p => ['herbalism', 'mining', 'skinning'].includes(p)), gt = gp.map(p => { const zs = Object.keys(Z).filter(z => Z[z].hi && Z[z].lo <= m.lvl + 2 && Z[z].hi >= m.lvl - 12 && (!Z[z].s || Z[z].s === m.side)); if (p === 'skinning') return ''; const k = p === 'herbalism' ? 'her' : 'ore', best = zs.map(z => [z, Z[z][k].filter(x => x[2] <= sk && x[2] >= sk - 110).reduce((a, x) => a + x[1], 0)]).filter(x => x[1] > 10).sort((a, b) => b[1] - a[1]).slice(0, 5); return best.length ? `<h3>${FA.wow(FA.crafts[p].icon, 34, 'class="inl"')}${FA.crafts[p].name}: best zones for you</h3><ul class="farmmini">${best.map(([z, n]) => `<li><a href="zones.html#${z}/gather"><strong>${Z[z].n}</strong></a><small>${Z[z][k].filter(x => x[2] <= sk && x[2] >= sk - 110).sort((a, b) => b[1] - a[1]).slice(0, 4).map(x => x[0]).join(', ')}</small><b>${n} spots</b></li>`).join('')}</ul>` : ''; }).join('');
    $('gold').innerHTML = `<h2>Gold at level ${m.lvl}</h2>${F.length ? `<div class="maprow"><div class="stick">${FA.farmMap(sel)}</div><div class="stops">${FA.farmRows(F, sel)}${FA.farmText(sel)}</div></div>` : '<p>Just quest for now. Sell everything you do not need.</p>'}${gt}${cr}<p class="key">Gold an hour and prices are estimates from December 2026. Look at your own Auction House before you spend much. <a href="gold.html">More ways to make gold</a></p>`;
  };

  // ---------- gear ----------
  const gear = () => {
    const m = me(), G = gearNow(), S = { '': 'All', q: 'Quests', d: 'Dungeons', c: 'Crafted', e: 'Rares and elites', w: 'World drops' }, has = Object.keys(S).filter(k => !k || G.some(x => x.kind === k)); if (!has.includes(src)) src = '';
    const order = 'qdcew', l = G.filter(x => !src || x.kind === src).sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind) || b.i[1] - a.i[1] || b.to - a.to), shown = more ? l : l.slice(0, 12), s = spec(), qn = {}; FA.qall().forEach(q => qn[q.n] ??= q.id);
    const W = FA.store.get('worn', null); if (W && !FA.itemdb) FA.load('items').then(gear, () => {}); const by = W && FA.itemdb ? new Map(FA.itemdb.map(r => [r[0], r])) : null, SL = { Head: [1], Neck: [2], Shoulder: [3], Chest: [5], Waist: [6], Legs: [7], Feet: [8], Wrist: [9], Hands: [10], Finger: [11, 12], Ring: [11, 12], Trinket: [13, 14], Back: [15], 'Main Hand': [16], 'One-Hand': [16, 17], 'Two-Hand': [16], 'Off Hand': [17], Shield: [17], 'Held In Off-hand': [17], Ranged: [18], Relic: [18] };
    const now = (id, slot) => { if (!by) return ''; const k = Object.keys(SL).find(k => slot.startsWith(k)), l = (SL[k] || []).map(n => W[n]).filter(Boolean); if (l.includes(id)) return '<p class="have">You wear it</p>'; const x = l.map(n => by.get(n)).filter(Boolean).sort((a, b) => a[4] - b[4])[0]; return x ? `<p class="have">You wear ${x[1]}${x[4] > 1 ? `, level ${x[4]}` : ''}</p>` : k && by ? '<p class="have">You wear nothing there</p>' : ''; };
    const how = h => { const n = (h.match(/^Quest: (.+?)(?: \(level|$)/) || [])[1]; return n && qn[n] ? h.replace(n, `<a href="quests.html#q${qn[n]}">${n}</a>`) : h; };
    $('gear').innerHTML = `<h2>Gear you can get now</h2><div class="filters"><div class="seg" role="group" aria-label="Specialization">${Object.keys(FA.levelGear).filter(k => k.startsWith(m.cls + '-')).map(k => `<label><input type="radio" name="spec" value="${k}" ${k === s ? 'checked' : ''}><span>${cap(k.slice(m.cls.length + 1))}</span></label>`).join('')}</div></div><div class="picks">${has.map(k => `<button type="button" data-src="${k}" aria-pressed="${k === src}">${S[k]}</button>`).join('')}</div>
      ${l.length ? `<ul class="cardflow bare">${shown.map(x => { const [slot, ...st] = x.i[2].split(' · '); return `<li class="rq${x.i[1]}">${FA.star(`i${x.id}`)}<div><a class="${['', 'common', 'uncommon', 'rare', 'epic'][x.i[1]] || ''}" href="https://www.wowhead.com/forever/item=${x.id}">${x.i[0]}</a><p>${slot}</p><p class="st">${st.join('. ')}</p><p class="how">${how(x.how)}</p><p>Good from ${x.from} to ${x.to}</p>${now(x.id, slot)}</div></li>`; }).join('')}</ul>${l.length > 12 ? `<p class="moreline"><button type="button" class="go ghost" data-more>${more ? 'Show fewer' : `Show all ${l.length}`}</button></p>` : ''}` : '<p>Quest rewards are enough at this level.</p>'}<p class="key">Do not pay much for gear before 60. You replace it in a few levels. At 60 use the <a href="class.html#${m.cls}">full gear list of your class</a>.</p>`;
  };

  // ---------- spells and class quests ----------
  const spells = () => {
    const m = me(), S = FA.classSpells[m.cls], lv = Object.keys(S).map(Number), past = lv.filter(l => l <= m.lvl).slice(-1), next = lv.filter(l => l > m.lvl).slice(0, 2);
    const list = L => { const [l, c] = spellRow(L); return `<div><h3>Level ${L}${L <= m.lvl ? ' <small class="key">you can learn it now</small>' : ''}</h3><ul class="spells">${l.map(s => `<li class="${s[5] ? '' : 'skip'}"><a href="https://www.wowhead.com/forever/spell=${s[0]}">${FA.wow(s[2], 42)}<span><strong>${s[1]}</strong><small>${s[3] ? `Rank ${s[3]}, ` : ''}${s[6] === 't' ? 'needs the talent, ' : s[6] === 'q' ? 'from a quest, ' : ''}${s[4] ? C(s[4]) : 'free'}${s[5] ? '' : ', can wait'}</small></span></a></li>`).join('')}</ul><p class="key">Useful ones cost ${c ? C(c) : 'nothing'}.</p></div>`; };
    const cq = FA.qall().filter(q => q.c.length && q.c.includes(m.cls) && FA.qfits(q, m) && q.r >= m.lvl - 11 && q.r <= m.lvl + 5 && !FA.isDone(q.id) && !FA.qbefore(q, m).length).sort((a, b) => a.r - b.r).slice(0, 10);
    $('spells').innerHTML = `<h2>Spells to learn</h2><div class="thirds">${[...past, ...next].map(list).join('')}</div>${cq.length ? `<h2>Class quests around your level</h2><div class="stop"><ul class="qlist">${cq.map(q => { const s = FA.qstart(q, m.side); return FA.qrow(q, { side: m.side, L: m.lvl, where: s ? `From ${FA.at(s)}` : '' }); }).join('')}</ul></div>` : ''}${m.cls === 'hunter' ? `<p class="tipbox">Looking for a new pet? The <a href="class.html#hunter/pets">pet finder</a> shows every beast you can tame at level ${m.lvl}, with a map.</p>` : ''}`;
  };

  // ---------- the next ten levels ----------
  const ahead = () => {
    const m = me(), rows = [];
    for (let L = m.lvl + 1; L <= Math.min(60, m.lvl + 10); L++) {
      const p = []; if (GOALS[L]) p.push(`<b>${GOALS[L]}</b>`);
      const d = FA.dungeons.filter(d => d.lo === L); if (d.length) p.push(`Dungeon: ${d.map(x => `<a href="${x.page}">${x.name}</a>`).join(', ')}`);
      const z = Object.keys(Z).filter(z => Z[z].lo === L && (!Z[z].s || Z[z].s === m.side) && Z[z].hi); if (z.length) p.push(`Zone: ${z.map(x => `<a href="zones.html#${x}">${Z[x].n}</a>`).join(', ')}`);
      const [s, c] = spellRow(L), w = s.filter(x => x[5]); if (w.length) p.push(`Spells: ${w.slice(0, 3).map(x => x[1]).join(', ')}${w.length > 3 ? ` and ${w.length - 3} more` : ''}${c ? `, ${C(c)}` : ''}`);
      const q = FA.qall().filter(q => q.c.length === 1 && q.c[0] === m.cls && FA.qfits(q, m) && q.r === L && !q.ch.length); if (q.length) p.push(`Class quest: ${q.slice(0, 2).map(x => `<a href="quests.html#q${x.id}">${x.n}</a>`).join(', ')}`);
      if (p.length) rows.push(`<li><b>${L}</b><div>${p.map(x => `<p>${x}</p>`).join('')}</div></li>`);
    }
    $('ahead').innerHTML = m.lvl >= 60 ? `<h2>You are 60</h2><div class="even"><div><ul class="ticks"><li>Farm the <a href="class.html#${m.cls}">best gear for your class</a> in dungeons.</li><li>Do the <a href="gold.html#week">weekly dungeon quest</a> in Booty Bay.</li><li>Get your keys and raid quests: <a href="quests.html">questlines</a>.</li></ul></div><div><ul class="ticks"><li>Join a <a href="raids.html">raid</a>: Barrow Deeps, Hyjal Summit or Onyxia.</li><li>Raise <a href="factions.html">reputation</a> for patterns and gear.</li><li>Play <a href="pvp.html">battlegrounds</a> for honor rewards.</li></ul></div></div>` : `<h2>Coming up next</h2><ol class="ahead">${rows.join('')}</ol>`;
  };

  const draw = () => { const zs = zonesNow(), ds = dunsNow(); top(); now(zs, ds); quests(zs); dungeons(ds); gold(); gear(); spells(); ahead(); FA.layout(); document.title = `Plan for a level ${me().lvl} ${cname()}`; };
  const step = d => { FA.setMe({ lvl: Math.min(60, Math.max(1, me().lvl + d)) }); draw(); };
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.step) step(+d.step); else if (d.cls) { FA.setMe({ cls: d.cls }); src = ''; draw(); } else if (d.zone) { zone = d.zone; quests(zonesNow()); } else if (d.dun) { dun = d.dun; dungeons(dunsNow()); } else if (d.farm) { sel = +d.farm; gold(); const r = document.querySelector('#gold .stick').getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * .7) document.querySelector('#gold .stick').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    else if (d.src !== undefined) { src = d.src; more = false; gear(); } else if (d.more !== undefined) { more = !more; gear(); }
  });
  document.addEventListener('change', e => {
    const t = e.target; if (t.name === 'hide') { hide = t.checked; return quests(zonesNow()); }
    if (t.name === 'spec') { const c = me().cls; FA.store.set('spec-' + c, t.value.slice(c.length + 1)); return gear(); }
    if (FA.meRead(e)) draw();
  });
  // a finished quest leaves the list and the next one of its chain comes in
  document.addEventListener('fa-done', () => setTimeout(() => { const y = scrollY, zs = zonesNow(), ds = dunsNow(); now(zs, ds); quests(zs); scrollTo(0, y); }, 450));
  draw();
}
