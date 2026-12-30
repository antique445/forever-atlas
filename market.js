// Gold: farming spots, crafts worth selling and orders for crafters. Shared by Gold, My plan and Crafting. Needs atlas.js, craft-info.js, db/farms.js, db/money.js, db/writs.js.
{
  const Q = ['poor', 'common', 'uncommon', 'rare', 'epic', 'legendary'], C = c => FA.coins(c);
  FA.itemLink = (id, n, q = 1) => id ? `<a class="${Q[q]}" href="https://www.wowhead.com/forever/item=${id}">${n}</a>` : `<b>${n}</b>`;
  FA.skillAt = L => L >= 35 ? 300 : L >= 20 ? 225 : L >= 10 ? 150 : 75;
  FA.farmKinds = { mob: 'Creatures', skin: 'Skinning', herb: 'Herbs', mine: 'Ore', chest: 'Chests', dungeon: 'Dungeons', fish: 'Fishing' };
  const profOf = f => ({ skin: 'skinning', herb: 'herbalism', mine: 'mining', fish: 'fishing' })[f[4]] || '';

  // ---------- farming spots: [title, zone, from, to, kind, needs, classes, creatures, area, loot, gold an hour, advice, points] ----------
  // creatures up to one level above you and not so far below that they are not worth it; spots that need a skill you do not have are left out
  FA.farmsFor = (m, kind = '', all = false) => FA.farms.map((f, i) => [f, i]).filter(([f]) => {
    const p = profOf(f); if (kind && f[4] !== kind) return false; if (all) return true;
    if (!kind && p && p !== 'fishing' && f[5] && (m.p1 || m.p2) && ![m.p1, m.p2].includes(p)) return false;
    if (/Pick Pocket/.test(f[5]) && m.cls !== 'rogue') return false;
    if (f[1] && FA.zinfo[f[1]].s && FA.zinfo[f[1]].s !== m.side && m.lvl < 45) return false;
    return f[4] === 'dungeon' ? f[2] <= m.lvl && m.lvl <= f[3] : f[2] <= m.lvl + 1 && f[3] >= m.lvl - (m.lvl >= 55 ? 12 : 7);
  }).sort((a, b) => (b[0][10] || 0) - (a[0][10] || 0));
  FA.farmMap = i => { const f = FA.farms[i], pts = f[12] || []; return f[1] ? FA.zmap({ z: f[1], areas: !pts.length && f[8] && f[8].length ? [[f[8][0], f[8][1], f[8][2], '']] : [], dots: [{ c: '#ffd24a', p: pts, r: 8 }] }) : ''; };
  FA.farmText = i => {
    const f = FA.farms[i]; return `<div class="box farmbox"><h3>${f[0]}</h3><p class="meta">${[f[1] ? `<span><a href="zones.html#${f[1]}">${FA.zinfo[f[1]].n}</a></span>` : '', `<span>Level ${f[2]}${f[3] > f[2] ? ` to ${f[3]}` : ''}</span>`, f[5] ? `<span>Needs ${f[5]}</span>` : '', f[8] && f[8].length && f[1] ? FA.xy(f[1], f[8][0], f[8][1], f[0]) : ''].join('')}</p>
      ${f[10] ? `<p class="gph"><b>~${f[10]}g</b> an hour</p>` : ''}<p>${f[11]}</p>
      ${f[9].length ? `<h4>What to sell</h4><p class="wares">${f[9].map(l => FA.itemLink(l[1], l[0], l[2])).join(' ')}</p>` : ''}
      ${f[7].length ? `<h4>What to look for</h4><p>${f[7].slice(0, 8).join(', ')}${f[7].length > 8 ? ` and ${f[7].length - 8} more` : ''}.</p>` : ''}
      ${f[6].length ? `<h4>Easiest for</h4><p class="fc">${f[6].map(c => `<span>${FA.crest(c, 28)}${FA.classes.find(x => x.id === c).name}</span>`).join('')}</p>` : ''}</div>`;
  };
  FA.farmRows = (l, sel) => `<ul class="dotlist one farms">${l.map(([f, i]) => `<li><button type="button" data-farm="${i}" aria-pressed="${i === sel}"><b>${f[2]}${f[3] > f[2] ? `–${f[3]}` : ''}</b><span><strong>${f[0]}</strong><small>${[f[1] ? FA.zinfo[f[1]].n : '', FA.farmKinds[f[4]], f[5]].filter(Boolean).join(', ')}</small></span><em class="gold">${f[10] ? `~${f[10]}g/h` : ''}</em></button></li>`).join('')}</ul>`;

  // ---------- crafts: [item, name, quality, skill, learn, materials, cost, sells, profit, listed, makes] ----------
  const LEARN = { Merchant: 'recipe from a vendor', Trainer: 'from a trainer', Drop: 'recipe drops', Quest: 'recipe from a quest', Recipe: 'recipe needed', Known: 'you start with it' };
  FA.crafts2sell = (p, { skill = 300, budget = 0, easy = false, sort = 'profit' } = {}) => FA.sell[p].filter(r => r[3] <= skill && (!budget || r[6] <= budget * 1e4) && (!easy || /Merchant|Trainer|Quest|Known/.test(r[4]))).sort((a, b) => sort === 'back' ? b[8] / b[6] - a[8] / a[6] : sort === 'listed' ? b[9] - a[9] : b[8] - a[8]);
  FA.craftRow = r => `<li class="deal"><button type="button" class="dopen" aria-expanded="false"><span><strong class="${Q[r[2]]}">${r[1]}${r[10] > 1 ? ` ×${r[10]}` : ''}</strong><small>${r[3] ? `Skill ${r[3]}, ` : ''}${LEARN[r[4]] || r[4]}</small></span><em><small>Costs</small>${C(r[6])}</em><em><small>Sells for</small>${C(r[7])}</em><b><small>You keep</small>+${C(r[8])}</b></button></li>`;
  // where a material comes from, when we know it
  const whence = n => { const k = FA.skins.find(x => x[0] === n); if (k) return `skin creatures of level ${k[1]}${k[2] > k[1] ? ` to ${k[2]}` : ''}`; const h = Object.entries(FA.zinfo).flatMap(([id, z]) => z.her.filter(x => x[0] === n).map(x => [id, x[1]])).sort((a, b) => b[1] - a[1])[0]; if (h) return `most of it grows in <a href="zones.html#${h[0]}/gather">${FA.zinfo[h[0]].n}</a>`; for (const p of ['mining', 'skinning', 'herbalism']) { const g = FA.gather[p].find(x => x[1] === n && x[5].length); if (g) return g[5].slice(0, 2).join(', '); } return { 'Fel Hide': 'stags and bears of Mount Hyjal', 'Fel Leather': 'beasts of Mount Hyjal' }[n] || ''; };
  const money = v => (v / 1e4).toFixed(v < 1e4 ? 3 : 2).replace(/\.?0+$/, '');
  const more = r => `<div class="dmore"><div><h4>Materials</h4><ul class="matl">${r[5].map(m => `<li><b>${m[2]}×</b><span>${FA.itemLink(m[0], m[1])}${whence(m[1]) ? `<small>${whence(m[1])}</small>` : ''}</span></li>`).join('')}</ul><p>${FA.itemLink(r[0], 'Look at the item', r[2])}. ${r[9]} ${r[9] === 1 ? 'was' : 'were'} for sale that day${r[9] < 6 ? ', so few people trade it. Sell one before you make a second' : ''}.</p></div>
    <form class="calc" onsubmit="return false"><h4>With your prices</h4><label>Materials, gold <input type="number" step="any" min="0" name="cost" value="${money(r[6])}"></label><label>Sells for, gold <input type="number" step="any" min="0" name="sell" value="${money(r[7])}"></label><p>You keep <b>${C(r[8])}</b> after the 5% cut.</p></form></div>`;
  document.addEventListener('click', e => { const b = e.target.closest('.dopen'); if (!b) return; const li = b.parentElement, on = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', on); li.querySelector('.dmore')?.remove(); if (!on) return; const k = li.dataset; li.insertAdjacentHTML('beforeend', k.writ ? FA.writMore(FA.writs[+k.writ]) : more(FA.sell[k.prof].find(r => r[0] === +k.item && r[1] === k.name))); });
  document.addEventListener('input', e => { const f = e.target.closest('.dmore .calc'); if (!f) return; const v = Math.round((+f.sell.value * .95 - +f.cost.value) * 1e4); f.querySelector('p').innerHTML = `You ${v < 0 ? 'lose' : 'keep'} <b class="${v < 0 ? 'bad' : ''}">${C(Math.abs(v))}</b> after the 5% cut.`; });
  FA.craftRows = (p, l) => `<ul class="deals">${l.map(r => FA.craftRow(r).replace('<li class="deal">', `<li class="deal" data-prof="${p}" data-item="${r[0]}" data-name="${r[1].replace(/"/g, '&quot;')}">`)).join('')}</ul>`;
  FA.cdRows = p => (FA.cooldowns[p] || []).filter(r => r[6] > 0).map(r => `<li><b>+${C(r[6])}</b><div><strong>${r[0]}</strong><small>once every ${r[2]}. From ${r[3].map(m => `${m[2]} ${m[1]}`).join(' and ')}. Costs ${C(r[4])}, sells for ${C(r[5])}</small></div></li>`).join('');

  // ---------- orders for crafters: [item, profession, tier, zone, customer, x, y, writ price, item price, reputation, left after the pay] ----------
  const TIER = [['Journeyman', 10], ['Expert', 20], ['Artisan', 35]];
  FA.writTier = TIER;
  FA.writsFor = (p, L) => FA.writs.map((w, i) => [w, i]).filter(([w]) => (!p || w[1] === p) && TIER[w[2]][1] <= L).sort((a, b) => b[0][10] - a[0][10]);
  const wdone = () => new Set(FA.store.get('writs', []));
  FA.writRow = ([w, i]) => `<li class="deal ${wdone().has(i) ? 'done' : ''}" data-writ="${i}"><button type="button" class="dopen" aria-expanded="false"><span><strong>${w[0]}</strong><small>${w[4]}, ${FA.zinfo[w[3]].n}</small></span><em><small>Writ + item</small>${C(w[7] + w[8])}</em><em><small>Reputation</small>+${w[9]}</em><b class="${w[10] < 0 ? 'bad' : ''}"><small>In the end</small>${w[10] < 0 ? '−' : '+'}${C(Math.abs(w[10]))}</b></button></li>`;
  FA.writMore = w => `<div class="dmore half"><div><p><b>${w[4]}</b> in <a href="zones.html#${w[3]}">${FA.zinfo[w[3]].n}</a> ${FA.xy(w[3], w[5], w[6], w[4])} wants one <b>${w[0]}</b>.</p><p>Buy the writ for about ${C(w[7])}. The item costs about ${C(w[8])} at the Auction House, less when you make it yourself.</p><label class="tick"><input type="checkbox" class="check" name="writ" value="${FA.writs.indexOf(w)}" ${wdone().has(FA.writs.indexOf(w)) ? 'checked' : ''}> Delivered</label></div>${FA.zmap({ z: w[3], pins: [{ x: w[5], y: w[6], n: '!', k: 'start', t: w[4] }], small: true })}</div>`;
  document.addEventListener('change', e => { if (e.target.name !== 'writ') return; const d = wdone(), v = +e.target.value; d[e.target.checked ? 'add' : 'delete'](v); FA.store.set('writs', [...d]); e.target.closest('.deal').classList.toggle('done', e.target.checked); });

  // ---------- herbs and ore: pick one, see the best zones and every spot ----------
  FA.nodes = k => { const o = {}; Object.entries(FA.zinfo).forEach(([z, i]) => i[k].forEach(x => { const n = o[x[0]] ??= { n: x[0], s: x[2], z: [] }; n.z.push([z, x[1]]); })); return Object.values(o).map(n => ({ ...n, z: n.z.sort((a, b) => b[1] - a[1]) })).sort((a, b) => a.s - b.s || a.n.localeCompare(b.n)); };
  FA.nodeFinder = async (el, k, st) => {
    const L = FA.nodes(k), n = L.find(x => x.n === st.n) || [...L].reverse().find(x => x.s <= st.skill - 30) || L[0], zs = n.z.slice(0, 12), z = zs.find(x => x[0] === st.z)?.[0] || zs[0][0]; st.n = n.n; st.z = z;
    await FA.load('z-' + z); if (st.n !== n.n || st.z !== z) return; const d = (FA.zdb[z][k === 'her' ? 'herb' : 'ore'].find(x => x[0] === n.n) || [])[2] || [];
    el.innerHTML = `<div class="picks">${L.map(x => `<button type="button" data-node="${x.n}" aria-pressed="${x === n}">${x.n.replace(/ (Vein|Deposit)$/, '')} <small>${x.s}</small></button>`).join('')}</div><div class="maprow"><div class="stick">${FA.zmap({ z, dots: [{ c: '#ffd24a', p: d, r: 9 }] })}<p class="key">${d.length} places for ${n.n} in ${FA.zinfo[z].n}. Ride in a circle, they come back after a while.</p></div><div class="stops"><h3>Best zones for ${n.n}</h3><ul class="dotlist one">${zs.map(x => `<li><button type="button" data-nodez="${x[0]}" aria-pressed="${x[0] === z}"><b>${x[1]}</b><span><strong>${FA.zinfo[x[0]].n}</strong><small>${FA.zinfo[x[0]].hi ? `Level ${FA.zinfo[x[0]].lo} to ${FA.zinfo[x[0]].hi}` : ''}</small></span></button></li>`).join('')}</ul></div></div>`;
  };
}
