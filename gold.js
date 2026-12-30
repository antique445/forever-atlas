// Gold: where to farm, what to craft and sell, orders for crafters, prices of raw goods and the weekly jobs.
{
  const $ = id => document.getElementById(id), me = () => FA.me(), C = FA.coins, CR = Object.keys(FA.sell), ORD = ['alchemy', 'blacksmithing', 'engineering', 'leatherworking', 'tailoring'];
  const name = p => FA.crafts[p].name, ic = (p, s) => FA.wow(FA.crafts[p].icon, s);
  FA.setClass(me().cls);
  const mine = l => [me().p1, me().p2].find(p => l.includes(p));
  let kind = '', all = false, sel = null, prof = mine(CR) || FA.store.get('gold-prof', 'leatherworking'), sort = 'profit', budget = me().lvl < 40 ? 20 : me().lvl < 60 ? 50 : 0, easy = false, full = false, ord = mine(ORD) || 'leatherworking', ordAll = false, good = 'herb';

  // ---------- where to farm ----------
  const farm = () => {
    const m = me(), L = FA.farmsFor(m, kind, all); if (!L.some(x => x[1] === sel)) sel = L.length ? L[0][1] : null;
    const kinds = Object.keys(FA.farmKinds).filter(k => FA.farmsFor(m, k, all).length);
    $('farm').innerHTML = `<h2>Where to farm</h2><div class="filters">${FA.meBar()}${FA.clsBar()}${FA.profBar()}<label class="tick"><input type="checkbox" class="check" name="allfarms" ${all ? 'checked' : ''}> Every spot in the game</label></div>
      <div class="picks"><button type="button" data-kind="" aria-pressed="${!kind}">All</button>${kinds.map(k => `<button type="button" data-kind="${k}" aria-pressed="${k === kind}">${FA.farmKinds[k]}</button>`).join('')}</div>
      ${L.length ? `<div class="maprow"><div class="stick">${FA.farmMap(sel)}${FA.farmText(sel)}</div><div class="stops">${FA.farmRows(L, sel)}<p class="key">Gold an hour is an estimate from Forever Stacks for an average player. Your gear, your realm and other players change it a lot.</p></div></div>` : '<p>No spot in our list fits. Try another kind, or show every spot in the game.</p>'}`;
  };

  // ---------- craft and sell ----------
  const craft = () => {
    const m = me(), cap = Math.min(FA.skillAt(m.lvl), +FA.store.get('gold-skill', 0) || 300), L = FA.crafts2sell(prof, { skill: cap, budget, easy, sort }), cd = FA.cdRows(prof);
    $('craft').innerHTML = `<h2>Craft and sell</h2><div class="picks profs">${CR.map(p => `<button type="button" data-prof="${p}" aria-pressed="${p === prof}">${ic(p, 28)}${name(p)}</button>`).join('')}</div>
      <div class="filters"><label class="lvlbox">My skill <input type="number" name="skill" min="1" max="300" step="5" value="${cap}"></label><label class="lvlbox">I can spend <select name="budget">${[[0, 'any amount'], [5, 'up to 5 gold'], [20, 'up to 20 gold'], [50, 'up to 50 gold'], [150, 'up to 150 gold']].map(([v, t]) => `<option value="${v}" ${v === budget ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
        <label class="lvlbox">Sort by <select name="sort">${[['profit', 'most profit'], ['back', 'best return'], ['listed', 'most traded']].map(([v, t]) => `<option value="${v}" ${v === sort ? 'selected' : ''}>${t}</option>`).join('')}</select></label><label class="tick"><input type="checkbox" class="check" name="easy" ${easy ? 'checked' : ''}> Only recipes I can simply buy or learn</label></div>
      ${L.length ? FA.craftRows(prof, full ? L : L.slice(0, 12)) : `<p>Nothing in ${name(prof)} makes gold with this choice. Low skill crafts mostly lose money, so sell the raw materials or do an order from the next chapter.</p>`}${L.length > 12 ? `<p class="moreline"><button type="button" class="go ghost" data-full>${full ? 'Show fewer' : `Show all ${L.length}`}</button></p>` : ''}
      <p class="key">Read on 23 December 2026 from US PvE realms. These are asking prices, so check your own Auction House first. Click a line for the materials and a small calculator.</p>
      ${cd ? `<h3>Do not forget your cooldown</h3><p class="key">These crafts wait before you can do them again, so make one every time you log in.</p><ul class="cds">${cd}</ul>` : ''}
      <p><a href="crafting.html#${prof}">Level ${name(prof)} from 1 to 300</a></p>`;
  };

  // ---------- orders ----------
  const writs = () => {
    const m = me(), L = FA.writsFor(ord, m.lvl), plus = L.filter(x => x[0][10] > 0), l = ordAll ? L : plus, d = new Set(FA.store.get('writs', []));
    $('writs').innerHTML = `<h2>Orders for crafters</h2><div class="two"><div><p class="lead">A Craftsman's Writ is a small order. You buy the writ, make the item and bring it to one person somewhere in the world. They pay you and you get reputation.</p>
        <ul class="ticks"><li>Everyone can do every writ once, even without the profession. Buying the item is fine too.</li><li>Levels: Journeyman from 10, Expert from 20, Artisan from 35.</li><li>Writs come from the Auction House or from the trade hub of your side.</li></ul></div>
        <aside class="box"><h3>Trade hub</h3>${m.side === 'A' ? `<p>Azeroth Commerce Authority, Three Corners in <a href="zones.html#redridge">Redridge Mountains</a> ${FA.xy('redridge', 9.7, 70.9, 'Marcy Baker')}</p>` : `<p>Durotar Supply and Logistics, next to the Crossroads in <a href="zones.html#barrens">The Barrens</a> ${FA.xy('barrens', 50, 29.2, 'Dokimi')}</p>`}<p class="key">Waylaid Crates go to the same place. They pay in Merchant's Favor, which buys recipes. See the <a href="factions.html">Factions page</a>.</p></aside></div>
      <div class="picks profs">${ORD.map(p => `<button type="button" data-ord="${p}" aria-pressed="${p === ord}">${ic(p, 28)}${name(p)}</button>`).join('')}</div>
      <div class="filters"><p><b>${plus.length}</b> of ${L.length} writs earn gold at level ${m.lvl}, together about <b class="gold">${C(plus.filter(x => !d.has(x[1])).reduce((a, x) => a + x[0][10], 0))}</b>.</p><label class="tick"><input type="checkbox" class="check" name="ordall" ${ordAll ? 'checked' : ''}> Also those that cost gold</label></div>
      ${l.length ? `<ul class="deals">${l.map(FA.writRow).join('')}</ul>` : '<p>Writs start at level 10.</p>'}<p class="key">The pay is random. "In the end" counts three quarters of the highest pay and buying the item at the Auction House. If you make it from your own materials, more stays with you.</p>`;
  };

  // ---------- raw goods ----------
  const KINDS = { herb: 'Herbs', ore: 'Ore and gems', skin: 'Leather and hides', cloth: 'Cloth', fish: 'Fish' };
  const spots = (k, n) => Object.entries(FA.zinfo).flatMap(([id, z]) => z[k].filter(x => x[0] === n).map(x => [id, x[1], x[2]])).sort((a, b) => b[1] - a[1]);
  const CLOTH = [['Linen Cloth', 2589, '5 to 20', '10 to 15'], ['Wool Cloth', 2592, '16 to 30', '20 to 25'], ['Silk Cloth', 4306, '28 to 40', '35 to 40'], ['Mageweave Cloth', 4338, '38 to 50', '45 to 50'], ['Runecloth', 14047, '50 and more', '55 to 60']];
  const raw = () => {
    const link = l => l.slice(0, 4).map(([id, n]) => `<a href="zones.html#${id}/gather">${FA.zinfo[id].n}</a> <span class="key">(${n})</span>`).join(', '), tbl = (h, b) => `<div class="scrollx"><table><thead><tr>${h.map((x, i) => `<th ${i === 1 ? '' : ''}>${x}</th>`).join('')}</tr></thead><tbody>${b}</tbody></table></div>`;
    const V = {
      herb: () => { const g = FA.gather.herbalism.map(x => [x, spots('her', x[1])]).filter(x => x[1].length || x[0][5].length); return tbl(['Herb', 'Skill', 'Auction', 'Most of it grows in'], g.map(([x, s]) => `<tr><td>${FA.itemLink(x[0], x[1], x[2])}</td><td>${s[0] ? s[0][2] : ''}</td><td><b class="gold">${x[3] ? C(x[3]) : ''}</b></td><td>${link(s) || x[5].join(', ')}</td></tr>`).join('')) + '<p class="key">The number after a zone is how many places it can grow at. Click a zone to see all of them on its map.</p>'; },
      ore: () => { const g = FA.gather.mining, V2 = { 'Copper Ore': 'Copper Vein', 'Tin Ore': 'Tin Vein', 'Silver Ore': 'Silver Vein', 'Iron Ore': 'Iron Deposit', 'Gold Ore': 'Gold Vein', 'Mithril Ore': 'Mithril Deposit', 'Truesilver Ore': 'Truesilver Deposit', 'Thorium Ore': 'Rich Thorium Vein', 'Dark Iron Ore': 'Dark Iron Deposit' }; return tbl(['Ore, bar or stone', 'Skill', 'Auction', 'Where'], g.filter(x => x[3]).map(x => { const s = V2[x[1]] ? spots('ore', V2[x[1]]) : []; return `<tr><td>${FA.itemLink(x[0], x[1], x[2])}</td><td>${s[0] ? s[0][2] : ''}</td><td><b class="gold">${C(x[3])}</b></td><td>${link(s) || x[5].join(', ')}</td></tr>`; }).join('')) + '<p class="key">Compare the bar with its ore before you smelt. Sometimes the ore is worth more.</p>'; },
      skin: () => { const F = Object.fromEntries(FA.gather.skinning.map(x => [x[1], x])); return tbl(['Leather or hide', 'Creatures', 'Auction', 'Vendor'], FA.skins.filter(x => x[3] || x[4] > 900).map(x => `<tr><td>${FA.itemLink(F[x[0]]?.[0], x[0], F[x[0]]?.[2] || 1)}</td><td>Level ${x[1]}${x[2] > x[1] ? ` to ${x[2]}` : ''}</td><td><b class="gold">${x[3] ? C(x[3]) : 'none for sale'}</b></td><td>${C(x[4])}</td></tr>`).join('')) + `<p class="key">You can skin a creature when your skill is five times its level. Spots for skinners: ${FA.farms.map((f, i) => [f, i]).filter(x => x[0][4] === 'skin' && x[0][3] >= me().lvl - 8 && x[0][2] <= me().lvl + 2).slice(0, 5).map(([f, i]) => `<a href="#farms-${i}">${f[0]}</a>`).join(', ') || 'see the list above'}.</p>`; },
      cloth: () => tbl(['Cloth', 'Dropped by level', 'Best level', 'Good spots'], CLOTH.map(x => `<tr><td>${FA.itemLink(x[1], x[0])}</td><td>${x[2]}</td><td>${x[3]}</td><td>${FA.farms.map((f, i) => [f, i]).filter(([f]) => f[9].some(l => l[1] === x[1]) && f[4] !== 'dungeon').slice(0, 4).map(([f, i]) => `<a href="#farms-${i}">${f[0]}</a>`).join(', ')}</td></tr>`).join('')) + '<p class="key">Humanoids, some undead and demons drop cloth. Anyone can farm it, no profession needed. Pick places full of fighters, because casters slow you down.</p>',
      fish: () => tbl(['Fish or find', 'Auction', 'Vendor', 'Where'], FA.gather.fishing.filter(x => x[3] && x[3] < 2e6).map(x => `<tr><td>${FA.itemLink(x[0], x[1], x[2])}</td><td><b class="gold">${C(x[3])}</b></td><td>${x[4] ? C(x[4]) : ''}</td><td>${x[5].map(n => { const id = Object.keys(FA.zinfo).find(i => FA.zinfo[i].n === n); return id ? `<a href="zones.html#${id}">${n}</a>` : n; }).join(', ')}</td></tr>`).join('')) + '<p class="key">Prices of rare catches come from one or two sellers, so take them as a wish, not a fact.</p>'
    };
    $('raw').innerHTML = `<h2>Prices of raw goods</h2><div class="picks">${Object.entries(KINDS).map(([k, n]) => `<button type="button" data-good="${k}" aria-pressed="${k === good}">${n}</button>`).join('')}</div>${V[good]()}`;
  };

  // ---------- every week ----------
  const d = (id, n) => `<a href="dungeon.html#${id}">${n}</a>`;
  const WEEK = [['Plague Records', ['Headmaster\'s Records', 'Darkmaster Gandling', d('scholo', 'Scholomance')], ['Grain Shipment Orders', 'Baron Rivendare', d('stratud', 'Stratholme, undead side')], ['Dathrohan\'s Correspondence', 'Grand Crusader Dathrohan', d('stratlive', 'Stratholme, live side')]],
    ['Blackrock Legal Records', ['Nefarian\'s Remit', 'General Drakkisath', d('ubrs', 'Upper Blackrock Spire')], ['Overseer\'s License', 'Overlord Wyrmthalak', d('lbrs', 'Lower Blackrock Spire')], ['Bronzebeard Wedding Contract', 'Emperor Thaurissan', d('brd', 'Blackrock Depths')]],
    ['Ancient Elven Curiosities', ['Felvine Seed', 'Alzzin the Wildshaper', d('dmeast', 'Dire Maul East')], ['Ancient Memento', 'Prince Tortheldrin', d('dmwest', 'Dire Maul West')], ['Earthstone Diamond Pinky Ring', 'King Gordok', d('dmnorth', 'Dire Maul North')]],
    ['Titan Relics', ['Ysera\'s Tear', 'Shade of Eranikus', d('st', 'Sunken Temple')], ['Mark of Xavius', 'Varrox Bleakhoof', d('blackmaw', 'Blackmaw Hold')], ['Freya\'s Sigil', 'Nanaya', d('shaper', 'Shaper\'s Terrace')]]];
  $('week').innerHTML = `<h2>Every week at 60</h2><div class="maprow"><div class="stick">${FA.zmap({ z: 'stranglethorn', pins: [{ x: 28.4, y: 75.8, n: '!', k: 'start', t: 'Pix Xizzix' }] })}</div><div><p class="lead">Pix Xizzix in Booty Bay ${FA.xy('stranglethorn', 28.4, 75.8, 'Pix Xizzix')} offers one dungeon quest each week. It pays an Undermine Satchel.</p>
      <ul class="ticks"><li>Inside is a treasure for the vendor worth 10, 20, 40 or 100 gold, and some materials.</li><li>Take the quest before the first dungeon. The three items drop only while you have it.</li><li>You can share it with your group.</li><li>Hand it in before the weekly reset: Tuesday in the US, Wednesday in Europe. After that it disappears.</li></ul></div></div>
    <h3>The four versions</h3><p class="key">Nobody knows the order. On the week of 23 December 2026 it was Plague Records.</p><div class="scrollx"><table><thead><tr><th>Quest</th><th>Bosses</th></tr></thead><tbody>${WEEK.map(w => `<tr><td><b>${w[0]}</b></td><td>${w.slice(1).map(x => `<p>${x[0]} from <b>${x[1]}</b>, ${x[2]}</p>`).join('')}</td></tr>`).join('')}</tbody></table></div>`;

  // ---------- keep your gold ----------
  $('rules').innerHTML = `<h2>Keep more of your gold</h2><div class="even"><div><h3>What costs you money</h3><table class="plain"><tbody><tr><th>Riding at 40</th><td>100 gold, or 90 when you are Honored with your city. The mount itself is free.</td></tr><tr><th>Riding at 60</th><td>1,000 gold, or 900 when Honored. The fast mount is free too.</td></tr><tr><th>Paladin, warlock</th><td>Your first riding comes from a short class quest.</td></tr><tr><th>Spells to 40</th><td>Buying only what you use saves about 30 gold. <a href="class.html#${me().cls}">Your class page</a> marks the useful ones.</td></tr></tbody></table></div>
    <div><h3>Selling</h3><ul class="ticks"><li>The Auction House keeps 5% of the price. The neutral one in goblin towns keeps 15%.</li><li>You get the deposit back when the item sells.</li><li>Sell herbs, ore, leather and cloth to players, not to a vendor.</li><li>Grey items go to the vendor. Quest items that other people need sell very well, for example feathers from Feralas or pearls from Stranglethorn.</li><li>You can enter five dungeons an hour. Plan your runs with that in mind.</li></ul></div></div>`;

  const draw = () => { farm(); craft(); writs(); raw(); FA.layout(); };
  $('farm').addEventListener('click', e => { const k = e.target.closest('[data-kind]'), f = e.target.closest('[data-farm]'); if (k) { kind = k.dataset.kind; sel = null; farm(); } if (f) { sel = +f.dataset.farm; farm(); const r = document.querySelector('#farm .stick').getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * .7) document.querySelector('#farm .stick').scrollIntoView({ behavior: 'smooth', block: 'start' }); } });
  $('craft').addEventListener('click', e => { const p = e.target.closest('[data-prof][aria-pressed]'); if (p) { prof = p.dataset.prof; full = false; FA.store.set('gold-prof', prof); craft(); } if (e.target.closest('[data-full]')) { full = !full; craft(); } });
  $('writs').addEventListener('click', e => { const p = e.target.closest('[data-ord]'); if (p) { ord = p.dataset.ord; writs(); } });
  $('raw').addEventListener('click', e => { const p = e.target.closest('[data-good]'); if (p) { good = p.dataset.good; raw(); } });
  document.addEventListener('change', e => {
    const t = e.target, n = t.name;
    if (n === 'allfarms') { all = t.checked; farm(); } else if (n === 'skill') { FA.store.set('gold-skill', Math.min(300, Math.max(1, +t.value || 300))); craft(); } else if (n === 'budget') { budget = +t.value; craft(); } else if (n === 'sort') { sort = t.value; craft(); } else if (n === 'easy') { easy = t.checked; craft(); } else if (n === 'ordall') { ordAll = t.checked; writs(); }
    else if (FA.meRead(e)) { if (n === 'p1' || n === 'p2') { prof = mine(CR) || prof; ord = mine(ORD) || ord; } if (n === 'lvl') FA.store.set('gold-skill', 0); draw(); }
  });
  const route = () => { const h = location.hash.slice(1), f = h.match(/^farms-(\d+)$/); if (f && FA.farms[+f[1]]) { sel = +f[1]; if (!FA.farmsFor(me(), kind).some(x => x[1] === sel)) { all = true; kind = ''; } farm(); setTimeout(() => FA.goTo('farm', false)); } else if (CR.includes(h)) { prof = h; craft(); setTimeout(() => FA.goTo('craft', false)); } };
  FA.banner({ img: 'crafting', tint: '#e0b040', title: 'Gold', html: '<p class="lead">Where to farm at your level, what to craft and sell, and who pays for it.</p>' });
  draw(); route(); addEventListener('hashchange', route);
}
