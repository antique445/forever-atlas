// PvP page: ranks with a small calculator, battlegrounds, prices, reputation gear and races.
{
  const $ = id => document.getElementById(id), num = n => n.toLocaleString('en-US');
  const hero = () => FA.store.get('hero', {}); FA.setClass(hero().cls || 'paladin');
  let side = hero().side || 'A', shopAt = 0, repAt = 0;
  const picks = (l, at, k) => `<div class="picks" role="group">${l.map((n, i) => `<button type="button" data-${k}="${i}" aria-pressed="${i === at}">${n}</button>`).join('')}</div>`;
  const Q = ['poor', 'common', 'uncommon', 'rare', 'epic', 'legendary'];
  const ic = (n, s = 38) => `<img src="https://wow.zamimg.com/images/wow/icons/large/${n}.jpg" width="${s}" height="${s}" alt="" loading="lazy">`;
  const wh = id => `https://www.wowhead.com/forever/item=${id}`;
  const xy = t => t.replace(/(\d{1,2}\.\d), (\d{1,2}\.\d)/g, '<button type="button" class="xy" data-xy="$1 $2" title="Copy as /way for TomTom">$1, $2</button>');

  // rank: [Alliance title, Horde title, points, what it opens]
  const RANKS = [['Private', 'Scout', 750, 'Tabard'], ['Corporal', 'Grunt', 900, 'Trinket that frees you from stuns and slows'], ['Sergeant', 'Sergeant', 1050, 'Rare cloak'], ['Master Sergeant', 'Senior Sergeant', 1200, 'Rare necklace'], ['Sergeant Major', 'First Sergeant', 1350, 'Combat potions'], ['Knight', 'Stone Guard', 1500, 'Second tabard'], ['Knight-Lieutenant', 'Blood Guard', 1650, 'Battle standard'], ['Knight-Captain', 'Legionnaire', 1800, 'Epic wrists and belt'], ['Knight-Champion', 'Centurion', 1950, 'Epic boots'], ['Lieutenant Commander', 'Champion', 2100, 'Epic gloves'], ['Commander', 'Lieutenant General', 2350, 'War mounts, 100 gold'], ['Marshal', 'General', 2500, 'Epic legs and shoulders'], ['Field Marshal', 'Warlord', 2650, 'Epic chest and helm'], ['Grand Marshal', 'High Warlord', 3000, 'Epic weapons']];
  const total = n => RANKS.slice(0, n).reduce((a, r) => a + r[2], 0);
  const SET = [['Chest', 9350, 15, 'Arathi Basin'], ['Helm', 9000, 15, 'Alterac Valley'], ['Legs', 9000, 15, 'Warsong Gulch'], ['Gloves', 7500, 15, 'Warsong Gulch'], ['Boots', 7500, 10, 'Alterac Valley'], ['Shoulders', 6350, 10, 'Arathi Basin'], ['Belt', 6000, 10, 'Arathi Basin'], ['Wrists', 4500, 10, 'Warsong Gulch']];
  const BG = [
    { n: 'Warsong Gulch', lvl: 10, size: '10 against 10', win: 'Bring the enemy flag home 3 times', tips: ['Send the flag with a fast class: druid, paladin or rogue. Tauren and Skyborne run well too.', 'A flag carrier cannot stay invisible.', 'Use the walls and tunnels to break line of sight.'], A: ['Silverwing Sentinels', 'Illyana Moonblaze, Silverwing Grove, Ashenvale 61.6, 83.8'], H: ['Warsong Outriders', "Kelm Hargunth, Mor'shan Base Camp, The Barrens 46.7, 8.4"] },
    { n: 'Arathi Basin', lvl: 20, size: '15 against 15', win: '2,000 points from up to 5 bases', tips: ['Three bases win. Take them and hold, do not chase the other two.', 'Defenders get honor over time, so guarding a base is not wasted.', 'Rogues and druids are the best guards: enemies do not see them.'], A: ['The League of Arathor', 'Samuel Hawke, Refuge Pointe, Arathi 46.0, 45.6'], H: ['The Defilers', 'Rutherford Twing, Hammerfall, Arathi 73.6, 29.8'] },
    { n: 'Darkspear Islands', lvl: 30, size: '15 against 15', win: 'Points from 4 bases and a flag in the middle', tips: ['New in Forever. It plays like Eye of the Storm.', 'Make three groups: two for the side bases, one for the middle.', 'Stay out of the water. Sharks kill in seconds.', 'If you hold all four bases, the enemy starts far away.'], A: ['Theramore Expeditionary Force', 'Bryanna Embreeze, Northwatch Hold, The Barrens 63.5, 58.8'], H: ['Darkspear Raiders', 'Creeg Bothunk, The Merchant Coast, The Barrens 65.1, 34.5'] },
    { n: 'Alterac Valley', lvl: 50, size: '40 against 40', win: 'Kill the enemy commander', tips: ['The old 1.12 version. Only the commander ends the match.', 'Fights in the middle do not win. Take towers, hold them until they burn, then go for the boss.', 'Bring a real tank and healers for the last fight.', 'Quests in your base give extra rewards.'], A: ['Stormpike Guard', 'Thanthaldis Snowgleam, Alterac Mountains 39.6, 81.6'], H: ['Frostwolf Clan', 'Jekyll Flandring, Alterac Mountains 62.8, 59.6'] }
  ];
  const WEEK = ['Duels', 'Warsong Gulch', 'Warsong Gulch', 'Arathi Basin', 'Arathi Basin', 'Darkspear Islands', 'Darkspear Islands', 'Gurubashi Arena', 'Alterac Valley', 'Gadgetzan'];
  const CITY = { A: ['Stormwind Keep 80.9, 38.2', 'Ironforge, Military Ward 69.8, 90.7', "Darnassus, Warrior's Terrace 57.8, 37.2", 'Dalaran, The Underbelly 17.4, 68.8'], H: ['Orgrimmar, Valley of Honor 78.8, 28.8', 'Undercity, Royal Quarter 56.9, 89.9', "Thunder Bluff, Hunter's Rise 57.0, 66.5", 'Dalaran, The Underbelly 17.4, 68.8'] };
  const RACES = [
    ['S', 'Human', 'A', 'Will to Survive', 'Breaks stuns like a second trinket. Also 1% crit and 10% spirit.'], ['S', 'Night Elf', 'A', 'Shadowmeld', 'Drops you from combat and cancels spells on you. Also 2% speed and a 10% crit cooldown.'], ['S', 'Gnome', 'A', 'Escape Artist', 'Removes roots and slows, then 3 seconds of immunity. Great with Engineering.'],
    ['S', 'Orc', 'H', 'Blood Fury', '10% attack and spell power for a short time. Hardiness shortens stuns.'], ['S', 'Troll', 'H', 'Regeneration', 'Health comes back in combat too, plus a big channelled heal and Berserking.'], ['A', 'Undead', 'H', 'Will of the Forsaken', 'Breaks fear, charm and sleep. Cannibalize heals in a fight.'],
    ['B', 'Skyborne', '', 'Skysight', 'Up to 30% speed for 15 seconds.'], ['B', 'Tauren', 'H', 'War Stomp', 'Stuns up to 5 enemies for 2 seconds. Runs very fast over distance and has 5% more health.'], ['C', 'Dwarf', 'A', 'Stoneform', 'Removes bleeds, poison and disease. Dwarf priests get two strong extra spells.']
  ];

  const calc = () => {
    const a = +$('from').value, b = Math.max(a + 1, +$('to').value), w = +$('rate').value, pts = total(b) - total(a), per = 100 * w + 25 * (1 - w);
    $('to').value = b;
    $('sum').innerHTML = `<b>${num(pts)}</b> rank points<br><b>${num(Math.ceil(pts / per))}</b> battlegrounds at this win rate`;
  };
  const marksOf = k => SET.filter(s => s[3] === k).reduce((a, s) => a + s[2], 0);
  const opt = (a, b, sel) => RANKS.map((r, i) => i + 1).concat(0).sort((x, y) => x - y).filter(i => i >= a && i <= b).map(i => `<option value="${i}" ${i === sel ? 'selected' : ''}>${i ? `Rank ${i}` : 'No rank'}</option>`).join('');

  const draw = () => {
    document.body.dataset.side = side;
    const f = side === 'A' ? 0 : 1, me = side === 'A' ? 'a' : 'h';
    $('start').innerHTML = `<div class="scenic"><svg viewBox="0 0 900 900" preserveAspectRatio="xMidYMax slice" role="img" aria-label="An Alliance paladin and a Horde shaman face each other">${FA.duel()}</svg><p class="cap"><strong>PvP</strong>Ranks, battlegrounds and rewards</p></div><div><h1>PvP</h1><p>Two separate things: <b>rank points</b> open the shop, <b>honor</b> pays for the goods.</p>
        <table><thead><tr><th>You do</th><th class="n">Rank points</th><th>Honor</th></tr></thead><tbody><tr><td>Win any battleground</td><td class="n">100</td><td>yes, and marks</td></tr><tr><td>Lose one</td><td class="n">25</td><td>from your kills</td></tr><tr><td>Weekly quest</td><td class="n">500</td><td>300</td></tr><tr><td>Kill players outside</td><td class="n">0</td><td>yes, if they are not grey</td></tr><tr><td>Gurubashi Arena event</td><td class="n">yes</td><td></td></tr></tbody></table>
        <p class="key">You can hold 25,000 honor at most. There is a cap on rank points that rises every week.</p></div>
      <div><h2>How many games is it?</h2><div class="calc"><label>I have<select id="from">${opt(0, 13, 0)}</select></label><label>I want<select id="to">${opt(1, 14, 8)}</select></label><label>I win<select id="rate"><option value=".35">about a third</option><option value=".5" selected>half of them</option><option value=".65">two thirds</option><option value="1">all of them</option></select></label></div><p id="sum" class="big"></p>
        <h2>Start here</h2><ul class="marks"><li>The rare set needs no rank, only level 55. Buy it first: together ${num(SET.reduce((a, s) => a + s[1], 0))} honor.</li><li>Rank 2 opens the trinket that frees you from stuns. It is the best first goal.</li><li>You can queue from a city and then go anywhere while you wait.</li><li>Seasons reset the rank, so Rank 14 comes back as a goal in every season.</li></ul></div>
      <div><h2>Weekly quests</h2><p class="key">${xy('Wizzik Dustfizz in Gadgetzan, from level 60. You can start late and still do them all.')}</p><table><tbody>${WEEK.map((w, i) => `<tr><td>Week ${i + 1}</td><td><b>${w}</b></td><td>${i < 3 ? '300 honor, 500 points' : 'not known yet'}</td></tr>`).join('')}</tbody></table></div>`;
    ['from', 'to', 'rate'].forEach(i => $(i).addEventListener('change', calc)); calc();

    $('ranks').innerHTML = `<div class="wide"><h2>14 ranks</h2><p class="key">24,750 rank points for all of them, or 248 wins.</p><table class="rk"><thead><tr><th>Rank</th><th>Title</th><th class="n">Points</th><th class="n">Together</th><th>Opens</th></tr></thead><tbody>${RANKS.map((r, i) => `<tr><td><b>${i + 1}</b></td><td>${r[f]}</td><td class="n">${num(r[2])}</td><td class="n">${num(total(i + 1))}</td><td>${r[3]}</td></tr>`).join('')}</tbody></table></div>
      <div><h2>The rare set</h2><p class="key">Level 55, no rank. Stats depend on your class.</p><table><thead><tr><th>Piece</th><th class="n">Honor</th><th>Marks</th></tr></thead><tbody>${SET.map(s => `<tr><td><b>${s[0]}</b></td><td class="n">${num(s[1])}</td><td>${s[2]} ${s[3]}</td></tr>`).join('')}</tbody><tfoot><tr><td><b>All 8</b></td><td class="n"><b>${num(SET.reduce((a, s) => a + s[1], 0))}</b></td><td>${['Warsong Gulch', 'Arathi Basin', 'Alterac Valley'].map(k => `${marksOf(k)} ${k}`).join(', ')}</td></tr></tfoot></table><p class="key">At ranks 8 to 13 you buy seals that turn these pieces into the epic set.</p></div>
      <div><h2>Where the shops are</h2><ul class="marks"><li>${xy(side === 'A' ? "<b>Stormwind, Champion's Hall</b>, Old Town 76.0, 66.2" : '<b>Orgrimmar, Hall of Legends</b> 40.6, 68.5')}</li><li>${xy('<b>Dalaran, The Underbelly</b>, Alterac Mountains 16.1, 70.6')}</li></ul><h2>Queue in a city</h2><ul class="marks">${CITY[side].map(c => `<li>${xy(c)}</li>`).join('')}</ul></div>`;

    $('grounds').innerHTML = BG.map(b => `<div><h2>${b.n}</h2><table class="plain"><tbody><tr><th scope="row">From level</th><td><b>${b.lvl}</b></td></tr><tr><th scope="row">Players</th><td>${b.size}</td></tr><tr><th scope="row">You win by</th><td>${b.win}</td></tr><tr><th scope="row">Reputation</th><td>${b[side][0]}</td></tr><tr><th scope="row">Vendor</th><td>${xy(b[side][1])}</td></tr></tbody></table><ul class="marks">${b.tips.map(t => `<li>${t}</li>`).join('')}</ul></div>`).join('') + `<div><h2>Level brackets</h2><p>10 to 19, 20 to 29, 30 to 39, 40 to 49, 50 to 59, and 60 alone. Alterac Valley mixes 51 to 60.</p><h2>In every battleground</h2><ul class="marks"><li>Marks can be traded for honor at the ${side === 'A' ? 'Brigadier Generals' : 'Warbringers'} in the city.</li><li>A loss still gives 25 points. Finishing beats leaving.</li><li>Living Action Potion: 5 seconds of immunity to stuns and slows.</li></ul></div>`;

    const price = o => [`rank ${o.r}`, o.p ? `${num(o.p)} honor` : '', o.g ? o.g.toLowerCase() : '', o.m ? `${o.m} ${o.k} marks` : ''].filter(Boolean).join(', ');
    const groups = [['Accessories and supplies', FA.pvpShop.filter(o => o.r < 8)], ['Seals for the epic set', FA.pvpShop.filter(o => /Seal$/.test(o.a[1]))], ['War mounts', FA.pvpShop.filter(o => o.r === 11)], ['Rank 14, two hands', FA.pvpShop.filter(o => o.r === 14 && o.m === 20)], ['Rank 14, one hand and ranged', FA.pvpShop.filter(o => o.r === 14 && o.m < 20 && o.a[4])], ['Rank 14, off hand', FA.pvpShop.filter(o => o.r === 14 && !o.a[4])]];
    $('shoplist').innerHTML = picks(groups.map(g => g[0]), shopAt, 'shop') + groups.slice(shopAt, shopAt + 1).map(([, l]) => `<ul class="cardflow">${l.map(o => { const [id, nm, q, i, wp, st, fx, sl] = o[me]; return `<li class="rq${q}">${ic(i, 46)}<div><a class="${Q[q]}" href="${wh(id)}">${nm}</a><p>${[sl, price(o)].filter(Boolean).join(', ')}</p>${wp || st ? `<p class="st">${[wp, st].filter(Boolean).join('. ')}</p>` : ''}${fx && o.r !== 11 ? `<p class="fx">${fx}</p>` : ''}</div></li>`; }).join('')}</ul>`).join('');

    const spec = i => { const s = FA.pvpSpecs[i], c = FA.classes.find(c => s.startsWith(c.id + '-')); return `<a href="class.html#${s}" style="--c:${c.color}">${s.slice(c.id.length + 1).replace(/-/g, ' ').replace(/^./, x => x.toUpperCase())} ${c.name}</a>`; };
    const mine = BG.map(b => b[side][0]);
    $('replist').innerHTML = picks(mine, repAt, 'rep') + mine.slice(repAt, repAt + 1).map(m => { const l = FA.pvpRep.filter(r => r[9].startsWith(m) && (!r[10] || r[10] === side)); return l.length ? `<ul class="cardflow">${l.map(([id, n, q, i, lvl, st, fx, wp, sl, src, sd, w]) => `<li class="rq${q}">${ic(i, 46)}<div><a class="${Q[q]}" href="${wh(id)}">${n}</a><p>${sl}, level ${lvl}, ${src.split(', ')[1]}</p>${wp || st ? `<p class="st">${[wp, st].filter(Boolean).join('. ')}</p>` : ''}${fx ? `<p class="fx">${fx}</p>` : ''}<p class="wanted">${w[0][1] ? 'Good for ' : 'Best for '}${w.filter(x => w[0][1] || !x[1]).slice(0, 3).map(x => spec(x[0])).join(', ')}${w.length > 3 ? ` and ${w.length - 3} more` : ''}</p></div></li>`).join('')}</ul>` : ''; }).join('');

    $('races').innerHTML = `<div class="wide"><h2>Races in PvP</h2><p class="key">One guide's rating. A race you like beats a better racial, so read it as a hint.</p><table><thead><tr><th>Tier</th><th>Race</th><th>Strongest racial</th><th>Why</th></tr></thead><tbody>${RACES.map(r => `<tr class="${r[2] && r[2] !== side ? 'off' : ''}"><td><b class="tier">${r[0]}</b></td><td><b>${r[1]}</b></td><td>${r[3]}</td><td>${r[4]}</td></tr>`).join('')}</tbody></table></div>`;
    flow();
  };
  const flow = () => document.querySelectorAll('.cardflow').forEach(l => { l.style.width = ''; l.style.width = l.scrollWidth + 'px'; });
  document.addEventListener('click', e => { const b = e.target.closest('.picks button'); if (!b) return; if (b.dataset.shop) shopAt = +b.dataset.shop; else if (b.dataset.rep) repAt = +b.dataset.rep; else return; draw(); requestAnimationFrame(FA.layout); });

  $(side === 'H' ? 'side-h' : 'side-a').checked = true;
  document.querySelectorAll('[name=side]').forEach(r => r.addEventListener('change', () => { side = r.value; FA.store.set('hero', { ...hero(), side }); draw(); requestAnimationFrame(FA.layout); }));
  document.addEventListener('click', e => { const b = e.target.closest('.xy'); if (!b) return; const t = '/way ' + b.dataset.xy; navigator.clipboard?.writeText(t).then(() => FA.notice(`Copied ${t}`), () => FA.notice(t)); });
  draw();
  document.fonts?.ready.then(() => { flow(); FA.layout(); });
  let last = FA.strip.clientHeight;
  new ResizeObserver(() => { if (FA.strip.clientHeight !== last) { last = FA.strip.clientHeight; flow(); FA.layout(); } }).observe(FA.strip);
}
