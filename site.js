// Shared by every page: the menu of both looks, your character, search, keys, chapters.
{
  const $ = id => document.getElementById(id);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const calm = document.documentElement.dataset.look !== 'stone', hero = () => ({ cls: 'paladin', side: 'A', lvl: 28, ...FA.store.get('hero', {}) });
  const HUB = ['factions', 'treasures', 'tips', 'races', 'legacy', 'calendar', 'hardcore', 'start', 'changes'], page = document.body.dataset.page, here = HUB.includes(page) ? 'guides' : page === 'route' || page === 'mylist' ? 'plan' : page;
  const POPS = `<div id="finder" class="pop" hidden><label for="search">Find a quest, item, person, creature, zone or anything else</label><input id="search" type="search" autocomplete="off" spellcheck="false" placeholder="Try: Rugged Leather, Linken, Tanaris"><div id="found"></div></div><div id="mebox" class="pop" hidden></div>`;
  const items = [], shut = but => items.forEach(m => { const g = m.querySelector('.mega'); if (g && m !== but && !g.hidden) { g.hidden = true; m.querySelector('button').setAttribute('aria-expanded', 'false'); } });
  const pop = (id, btn, on) => { $(id).hidden = !on; $(btn).setAttribute('aria-expanded', on); };

  // ---------- the stone look: pictures on the left side ----------
  const rail = () => {
    const NAV = [
      ['map', 'Home', 'index.html#start', 'inv_misc_rune_01'], ['plan', 'My plan', 'plan.html', 'inv_scroll_03'], ['world', 'Map', 'map.html', 'inv_misc_map_01'], ['classes', 'Classes', 'class.html', 'inv_misc_head_dragon_01'],
      ['quests', 'Quests', 'quests.html', 'inv_misc_note_01'], ['zones', 'Zones', 'zones.html', 'ability_tracking'], ['dungeons', 'Dungeons', 'dungeon.html', 'inv_misc_key_14'], ['raids', 'Raids', 'raids.html', 'inv_misc_head_dragon_black'],
      ['crafting', 'Crafting', 'crafting.html', 'trade_blacksmithing'], ['gold', 'Gold', 'gold.html', 'inv_misc_coin_01'], ['items', 'Items', 'items.html', 'inv_chest_plate16'], ['pvp', 'PvP', 'pvp.html', 'ability_dualwield'], ['guides', 'Guides', 'guides.html', 'inv_misc_book_09']
    ];
    $('rail').innerHTML = `<a class="brand" href="index.html" aria-label="Forever Atlas, home"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 1l5 19-5 19-5-19z" fill="var(--accent)"/><path d="M1 20l19-3.500L39 20l-19 3.500z" fill="currentColor"/></svg><span>Forever Atlas</span></a>
      <nav aria-label="Main">${NAV.map(n => `<a href="${n[2]}" data-n="${n[0]}" ${n[0] === here ? 'aria-current="true"' : ''}><i>${FA.wow(n[0] === 'classes' ? 'classicon_' + hero().cls : n[3], 44)}</i>${n[1]}</a>`).join('')}</nav>
      <button type="button" id="mebtn" aria-expanded="false" aria-controls="mebox" title="Your character"></button><button type="button" id="seek" aria-expanded="false" aria-controls="finder"><i>${FA.wow('inv_misc_spyglass_03', 44)}</i>Search</button>${POPS}`;
    const n = $('rail').querySelector('nav'), a = n.querySelector('[aria-current]'); if (a && n.scrollWidth > n.clientWidth) n.scrollLeft = a.offsetLeft - n.clientWidth / 2 + a.offsetWidth / 2;
    FA.you = () => { const h = hero(); $('mebtn').innerHTML = `<i>${FA.wow('classicon_' + h.cls, 44)}</i>Level ${h.lvl}`; const c = document.querySelector('#rail [data-n=classes] img'); if (c) c.src = `https://wow.zamimg.com/images/wow/icons/large/classicon_${h.cls}.jpg`; };
  };

  // ---------- the calm look: a bar on top with menus that open ----------
  const bar = () => {
    const ZL = [["elwynn","Elwynn Forest",1,10,"A"],["dunmorogh","Dun Morogh",1,10,"A"],["teldrassil","Teldrassil",1,10,"A"],["durotar","Durotar",1,10,"H"],["mulgore","Mulgore",1,10,"H"],["tirisfal","Tirisfal Glades",1,10,"H"],["zephras","Zephras Isle",1,12,""],["westfall","Westfall",10,20,"A"],["lochmodan","Loch Modan",10,20,"A"],["darkshore","Darkshore",10,20,"A"],["silverpine","Silverpine Forest",10,20,"H"],["barrens","The Barrens",10,25,"H"],["redridge","Redridge Mountains",15,25,"A"],["stonetalon","Stonetalon Mountains",15,27,""],["ashenvale","Ashenvale",18,30,""],["duskwood","Duskwood",18,30,"A"],["hillsbrad","Hillsbrad Foothills",20,30,""],["wetlands","Wetlands",20,30,""],["needles","Thousand Needles",25,35,""],["alterac","Alterac Mountains",30,40,""],["arathi","Arathi Highlands",30,40,""],["desolace","Desolace",30,40,""],["stranglethorn","Stranglethorn Vale",30,45,""],["dustwallow","Dustwallow Marsh",35,45,""],["badlands","Badlands",35,45,""],["swamp","Swamp of Sorrows",35,45,""],["riverglades","Riverglades",35,45,""],["shendralas","Shen'dralas",35,45,""],["feralas","Feralas",40,50,""],["hinterlands","The Hinterlands",40,50,""],["tanaris","Tanaris",40,50,""],["searing","Searing Gorge",43,50,""],["azshara","Azshara",45,55,""],["blasted","Blasted Lands",45,55,""],["felwood","Felwood",48,55,""],["ungoro","Un'Goro Crater",48,55,""],["steppes","Burning Steppes",50,58,""],["wpl","Western Plaguelands",51,58,""],["epl","Eastern Plaguelands",53,60,""],["winterspring","Winterspring",53,60,""],["silithus","Silithus",55,60,""],["hyjal","Mount Hyjal",55,60,""],["moonglade","Moonglade",0,0,""],["deadwind","Deadwind Pass",55,60,""],["stormwind","Stormwind City",0,0,"A"],["ironforge","Ironforge",0,0,"A"],["darnassus","Darnassus",0,0,"A"],["orgrimmar","Orgrimmar",0,0,"H"],["thunderbluff","Thunder Bluff",0,0,"H"],["undercity","Undercity",0,0,"H"]], QL = [["onyxia","Onyxia, Drakefire Amulet","inv_jewelry_talisman_11","48"],["brooch","Brooch of the Wardens, Barrow Deeps","item_icecrownnecklaced","60"],["seal","Seal of Ascension, Upper Spire","inv_jewelry_ring_01","57"],["skeleton","Skeleton Key, Scholomance","inv_misc_key_11","55"],["shadowforge","Shadowforge Key, Blackrock Depths","inv_misc_key_08","48"],["tier05","Tier 0.5 armor","inv_helmet_06","58"],["charger","Summon Charger","ability_mount_charger","60"],["dreadsteed","Dreadsteed of Xoroth","ability_mount_dreadsteed","58"],["linken","Linken's Sword","inv_weapon_shortblade_10","47"],["fordring","Tirion Fordring","inv_jewelry_talisman_07","56"],["hyjal","Mount Hyjal","inv_letter_15","56"],["defias","The Defias Brotherhood","inv_chest_leather_03","14"],["cortello","Cortello's Riddle","inv_misc_bag_10","37"],["sleepingbag","Cozy Sleeping Bag","inv_fabric_linen_01","14"]], PR = [["alchemy","Alchemy","Potions, elixirs, flasks, dyes"],["blacksmithing","Blacksmithing","Weapons, mail and plate armor, sharpening stones, keys"],["engineering","Engineering","Bombs, goggles, gadgets, trinkets, ammunition"],["leatherworking","Leatherworking","Leather and mail armor, armor kits"],["tailoring","Tailoring","Cloth armor, bags"],["enchanting","Enchanting","Enchants, wands, oils, relics"],["herbalism","Herbalism","Herbs, seeds"],["mining","Mining","Ore, bars, stone, gems"],["skinning","Skinning","Leather, hides, scales"],["cooking","Cooking","Food, campfires"],["firstaid","First Aid","Bandages, healing potions"],["fishing","Fishing","Fish, trunks, herbs from the water"]], PI = { alchemy: 'trade_alchemy', blacksmithing: 'trade_blacksmithing', engineering: 'trade_engineering', leatherworking: 'inv_misc_armorkit_17', tailoring: 'trade_tailoring', enchanting: 'trade_engraving', herbalism: 'spell_nature_naturetouchgrow', mining: 'trade_mining', skinning: 'inv_misc_pelt_wolf_01', cooking: 'inv_misc_food_15', firstaid: 'spell_holy_sealofsacrifice', fishing: 'trade_fishing' };
    const row = (p, i, n, d = '', r = '') => `<a class="mrow" href="${p}">${i ? FA.wow(i, 34) : ''}<span><b>${n}</b>${d ? `<small>${d}</small>` : ''}</span>${r ? `<em>${r}</em>` : ''}</a>`, col = (t, l, c = '') => `<section class="${c}"><h3>${t}</h3>${l.join('')}</section>`, thin = (p, n, r) => `<a class="mthin" href="${p}"><span>${n}</span><em>${r}</em></a>`;
    const slug = (c, x) => `${c}-${x === 'Feral' ? 'feral-cat' : x.toLowerCase().replace(/ /g, '-')}`, lv = d => d.lo === d.hi ? d.lo : `${d.lo}–${d.hi}`;
    const MENU = {
      plan: () => `${col(`Level ${hero().lvl}`, [row('plan.html', 'inv_scroll_03', 'My plan', 'Quests, best gear, talents, food and gold for now'), row('levels.html', 'spell_holy_blessingofstrength', 'Your way to 60', 'Which zone and dungeon comes next'), row('route.html', 'inv_misc_map_01', 'Step by step', 'One stop at a time, for a phone or a second screen'), row('mylist.html', 'inv_misc_bag_08', 'My list', 'Items you want and one shopping list')])}${col('Again and again', [row('calendar.html#todo', 'inv_misc_note_01', 'Weekly and daily list', `New week in ${FA.left(FA.reset(7))}`), row('calendar.html', 'inv_misc_ticket_tarot_madness', 'Calendar', 'What runs now and what comes next'), row('gold.html', 'inv_misc_coin_01', 'Make gold', 'Where to farm and what to craft')])}${col('Your character', [`<button type="button" class="mrow" data-gameread>${FA.wow('inv_gizmo_02', 34)}<span><b>Read it from the game</b><small>Level, finished quests and gear</small></span></button>`, row(`class.html#${hero().cls}`, `classicon_${hero().cls}`, 'My class guide', 'Best gear, talents and keys'), row('legacy.html', 'inv_misc_coin_01', 'Legacy points', 'Plan 16 points')])}`,
      classes: () => `<div class="mcls">${FA.classes.map(c => `<div style="--c:${c.color}"><a href="class.html#${c.id}">${FA.wow('classicon_' + c.id, 42)}<b>${c.name}</b></a><p>${c.specs.map(x => `<a href="class.html#${slug(c.id, x)}">${x}</a>`).join('')}</p></div>`).join('')}</div>${col('Your character', [row('races.html', 'inv_misc_head_human_01', 'Races and mounts', 'Best race for every class'), row('legacy.html', 'inv_misc_coin_01', 'Legacy points', 'Plan 16 points, tick 65 challenges'), row('quests.html#mycq', 'inv_misc_note_02', 'Class quests', 'What your trainer wants'), row('changes.html', 'inv_scroll_08', 'Changes', 'What Blizzard changed')], 'mside')}`,
      quests: () => `${col('Keys, epics and sets', QL.slice(0, 7).map(q => row(`quests.html#${q[0]}`, q[2], q[1], '', q[3])))}${col('Stories worth your time', QL.slice(7).map(q => row(`quests.html#${q[0]}`, q[2], q[1], '', q[3])))}${col('Find', [row('quests.html#find', 'inv_misc_spyglass_03', 'Any of 4,548 quests', 'By name, person, zone or reward'), row('plan.html', 'inv_scroll_03', 'Quests for my level', 'On the map, in a good order'), row('quests.html#mycq', 'inv_misc_note_02', 'Class quests', 'All of them, from level 1 to 60')], 'mside')}`,
      zones: () => `${[['Level 1 to 20', 1, 14], ['Level 15 to 40', 15, 34], ['Level 35 to 50', 35, 47], ['Level 48 to 60', 48, 60]].map(([t, x, y]) => col(t, ZL.filter(z => z[3] && z[2] >= x && z[2] <= y).map(z => thin(`zones.html#${z[0]}`, z[1], `${z[2]}–${z[3]}`)))).join('')}${col('Everywhere', [row('zones.html#rares', 'inv_misc_head_dragon_01', 'Rare creatures', '409 of them, with loot'), row('travel.html', 'ability_mount_gryphon_01', 'Travel planner', 'The fastest way, with time and price'), row('travel.html#boats', 'inv_misc_map_01', 'Boats and portals', 'Where they leave')], 'mside')}`,
      dungeons: () => `${[['Level 10 to 35', 0, 29], ['Level 30 to 50', 30, 43], ['Level 44 to 60', 44, 60]].map(([t, x, y]) => col(t, FA.dungeons.filter(d => d.lo >= x && d.lo <= y).map(d => thin(d.page, d.name.replace('Scarlet Monastery: ', 'Scarlet '), lv(d))))).join('')}${col('Raids', [['barrow', 'The Barrow Deeps', '10 players'], ['hyjal', 'Hyjal Summit', '20 players'], ['onyxia', "Onyxia's Lair", '40 players']].map(r => `<a class="mpic" href="raids.html#${r[0]}"><img src="${FA.img(r[0], '-s')}" alt="" loading="lazy"><span><b>${r[1]}</b><small>${r[2]}</small></span></a>`), 'mside')}`,
      crafting: () => `${[[0, 4], [4, 8], [8, 12]].map(([x, y], i) => col(['Make things', 'Make and gather', 'Everybody can'][i], PR.slice(x, y).map(p => row(`crafting.html#${p[0]}`, PI[p[0]], p[1], p[2])))).join('')}${col('Earn with it', [row('gold.html#craft', 'inv_misc_coin_02', 'Craft and sell', 'What leaves the most gold'), row('gold.html#writs', 'inv_scroll_05', "Craftsman's Writs", 'Orders with reputation'), row('items.html', 'inv_misc_bag_10', 'Materials', 'Where every one comes from')], 'mside')}`,
      guides: () => `${col('This week', [row('calendar.html', 'inv_misc_ticket_tarot_madness', 'Calendar', 'Events, daily and weekly list'), row('changes.html', 'inv_scroll_08', 'Changes', 'Hotfixes in short words'), row('tips.html', 'inv_misc_lantern_01', 'Tips', 'Small things that save hours')])}${col('Start well', [row('start.html', 'inv_misc_book_09', 'First steps', 'Settings, keys, macros, words'), row('races.html', 'inv_misc_head_human_01', 'Races and mounts', 'Which one and how to ride'), row('legacy.html', 'inv_misc_coin_01', 'Legacy points', 'Plan 16 points')])}${col('The world', [row('factions.html', 'inv_misc_tabardpvp_01', 'Factions', '51 reputations and rewards'), row('treasures.html', 'inv_misc_bag_07', 'Treasures', 'Free bags, books, secrets'), row('camping.html', 'spell_fire_fire', 'Camping', 'Bonuses for an hour, and who brings what'), row('hardcore.html', 'inv_misc_bone_humanskull_01', 'Hardcore', 'Rules and ways out')])}<a class="mpic tall mside" href="guides.html"><img src="${FA.img('campfire', '-s')}" alt="" loading="lazy"><span><b>All guides</b><small>On one page</small></span></a>`
    };
    const NAV = [['plan', 'My plan', 'plan.html'], ['world', 'Map', 'map.html'], ['classes', 'Classes', 'class.html'], ['quests', 'Quests', 'quests.html'], ['zones', 'Zones', 'zones.html'], ['dungeons', 'Dungeons', 'dungeon.html'], ['raids', 'Raids', 'raids.html'], ['crafting', 'Crafting', 'crafting.html'], ['gold', 'Gold', 'gold.html'], ['items', 'Items', 'items.html'], ['pvp', 'PvP', 'pvp.html'], ['guides', 'Guides', 'guides.html']];
    const down = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.500 4.500 6 8l3.500-3.500"/></svg>';
    $('rail').innerHTML = `<a class="brand" href="index.html" aria-label="Forever Atlas, home"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17.500" fill="none" stroke="currentColor" stroke-width="1.500" opacity=".5"/><path d="M20 2l4.200 18L20 38l-4.200-18z" fill="var(--gold)"/><path d="M2 20l18-3 18 3-18 3z" fill="currentColor"/></svg><span>Forever Atlas</span></a>
      <nav id="menu" aria-label="Main">${NAV.map(n => `<div class="mi" data-n="${n[0]}"><a href="${n[2]}" ${n[0] === here ? 'aria-current="true"' : ''}>${n[1]}</a>${MENU[n[0]] ? `<button type="button" aria-expanded="false" aria-label="Open the ${n[1]} menu">${down}</button><div class="mega" hidden></div>` : ''}</div>`).join('')}</nav>
      <div class="tools"><button type="button" id="seek" aria-expanded="false" aria-controls="finder" title="Search, key /"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.500" cy="8.500" r="5.500"/><path d="m13 13 4.500 4.500"/></svg><span>Search</span><kbd>/</kbd></button><button type="button" id="mebtn" aria-expanded="false" aria-controls="mebox" title="Your character, key C"></button><button type="button" id="burger" aria-expanded="false" aria-controls="menu" aria-label="Menu"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 5.500h16M2 10h16M2 14.500h16"/></svg></button></div>${POPS}`;
    FA.you = () => { const h = hero(), c = FA.classes.find(c => c.id === h.cls); $('mebtn').innerHTML = `${FA.wow('classicon_' + h.cls, 30)}<span>${c.name} <b>${h.lvl}</b></span>${down}`; $('mebtn').style.setProperty('--c', c.color); };
    // menus open when the mouse rests on them, with a click on the arrow or from the keyboard
    let wait = 0; items.push(...document.querySelectorAll('.mi'));
    const open = m => { const g = m.querySelector('.mega'); shut(m); if (!g) return; if (!g.innerHTML) g.innerHTML = `<div class="mgrid m-${m.dataset.n}">${MENU[m.dataset.n]()}</div>`; g.hidden = false; m.querySelector('button').setAttribute('aria-expanded', 'true'); };
    items.forEach(m => { m.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse' || innerWidth < 1120) return; clearTimeout(wait); wait = setTimeout(() => { seek(false); open(m); }, document.querySelector('.mega:not([hidden])') ? 60 : 160); }); m.querySelector('button')?.addEventListener('click', () => m.querySelector('.mega').hidden ? open(m) : shut()); });
    $('rail').addEventListener('pointerleave', () => { clearTimeout(wait); wait = setTimeout(() => shut(), 260); }); $('rail').addEventListener('pointerenter', () => clearTimeout(wait));
    $('burger').addEventListener('click', () => { const on = !document.body.classList.contains('menu'); document.body.classList.toggle('menu', on); $('burger').setAttribute('aria-expanded', on); });
    document.addEventListener('click', e => { if (!e.target.closest('.mi')) shut(); });
    $('menu').addEventListener('click', e => { if (e.target.closest('[data-gameread]')) { shut(); document.body.classList.remove('menu'); FA.load('../import').then(() => FA.import()); } if (e.target.closest('a')) { shut(); document.body.classList.remove('menu'); } });
  };
  (calm ? bar : rail)(); FA.you();

  // ---------- resets: every day at 15:00 UTC in the US and 04:00 UTC in Europe, every week on Tuesday or Wednesday ----------
  FA.region = () => FA.store.get('region', /^America/.test(Intl.DateTimeFormat().resolvedOptions().timeZone || '') ? 'US' : 'EU');
  FA.reset = days => { const [wd, h] = FA.region() === 'US' ? [2, 15] : [3, 4], n = new Date(), r = new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate(), h)); if (r <= n) r.setUTCDate(r.getUTCDate() + 1); if (days === 7) while (r.getUTCDay() !== wd) r.setUTCDate(r.getUTCDate() + 1); return r; };
  FA.left = t => { const m = Math.max(0, Math.round((t - Date.now()) / 6e4)), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60); return d ? `${d} d ${h} h` : h ? `${h} h ${m % 60} min` : `${m} min`; };

  // ---------- your character: every page follows it ----------
  let dirty = false;
  const me = () => {
    const h = hero(), n = FA.store.get('done', []).length, w = Object.keys(FA.store.get('list', {})).length, sel = k => `<select name="${k}" aria-label="${k === 'p1' ? 'First' : 'Second'} profession"><option value="">${k === 'p1' ? 'First profession' : 'Second profession'}</option>${Object.entries(FA.PROFS).map(([i, n]) => `<option value="${i}" ${h[k] === i ? 'selected' : ''}>${n}</option>`).join('')}</select>`;
    const link = (href, icon, t, s) => `<a href="${href}">${FA.wow(icon, 34)}<span><b>${t}</b><small>${s}</small></span></a>`, seg = (name, label, l, on) => `<div class="seg" role="group" aria-label="${label}">${l.map(([v, n]) => `<label><input type="radio" name="${name}" value="${v}" ${v === on ? 'checked' : ''}><span>${n}</span></label>`).join('')}</div>`;
    $('mebox').innerHTML = `<b>Your character</b><div class="yc">${FA.classes.map(c => `<button type="button" data-yc="${c.id}" aria-pressed="${c.id === h.cls}" title="${c.name}">${FA.wow('classicon_' + c.id, 44)}<span class="sr">${c.name}</span></button>`).join('')}</div>
      <div class="yl"><label>Level <input type="number" min="1" max="60" value="${h.lvl}" name="yl" inputmode="numeric"></label>${seg('ys', 'Side', [['A', 'Alliance'], ['H', 'Horde']], h.side)}</div><div class="yp">${sel('p1')}${sel('p2')}</div><button type="button" class="go" data-ydone>Done</button>
      <div class="ygo">${link('route.html', 'inv_misc_map_01', 'Step by step', 'One stop at a time, for a phone or a second screen')}${link('mylist.html', 'inv_misc_bag_08', 'My list', w ? `${w} ${w === 1 ? 'thing' : 'things'} you want` : 'Items and materials you want')}<button type="button" data-yopen="import">${FA.wow('inv_gizmo_02', 34)}<span><b>Read it from the game</b><small>${n ? `${n.toLocaleString('en-US')} quests are marked as done` : 'Level, finished quests and gear in one copy'}</small></span></button></div>
      <p class="yt">New day in <b>${FA.left(FA.reset(1))}</b>, new week in <b>${FA.left(FA.reset(7))}</b></p>
      <div class="ys"><span>Region ${seg('yr', 'Region', [['EU', 'Europe'], ['US', 'America']], FA.region())}</span><span>Look ${seg('yk', 'Look of the site', [['calm', 'Calm'], ['stone', 'Stone']], calm ? 'calm' : 'stone')}</span></div>
      <p class="yk"><button type="button" class="link" data-yshare>Copy a link with my character</button><button type="button" class="link" data-ykeys>Keys</button></p>`;
  };
  const put = o => { FA.store.set('hero', { ...FA.store.get('hero', {}), ...o }); dirty = true; FA.you(); };
  const char = on => { if (on) me(); pop('mebox', 'mebtn', on); if (!on && dirty) location.reload(); };
  FA.look = l => { try { localStorage.setItem('fa-look', l); } catch { /* private mode */ } const u = new URL(location.href); u.searchParams.delete('look'); location.href === u.href ? location.reload() : location.replace(u.href); };
  // copies a text; the old way is for browsers that have no clipboard on this address
  const copy = async (t, say) => { let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;top:0;opacity:0'; (document.querySelector('dialog[open]') || document.body).append(a); a.select(); try { ok = document.execCommand('copy'); } catch { /* not possible */ } a.remove(); } FA.notice(ok ? say : t.length < 160 ? t : 'Your browser does not let this page copy'); return ok; };
  FA.copy = copy;
  $('mebtn').addEventListener('click', () => { seek(false); shut(); char($('mebox').hidden); });
  $('mebox').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.yc) { put({ cls: d.yc }); me(); } else if (d.yopen) { pop('mebox', 'mebtn', false); FA.load('../' + d.yopen).then(() => FA[d.yopen]()); } else if (d.ykeys !== undefined) { pop('mebox', 'mebtn', false); keys(); }
    else if (d.yshare !== undefined) { const h = hero(), u = new URL(location.href); u.searchParams.delete('look'); u.searchParams.set('for', `${h.cls}-${h.lvl}-${h.side}`); copy(u.href, 'Link copied. It opens this page for your class, level and side'); } else if (d.ydone !== undefined) char(false);
  });
  $('mebox').addEventListener('change', e => { const t = e.target; if (t.name === 'yl') put({ lvl: clamp(Math.round(+t.value) || 1, 1, 60) }); if (t.name === 'ys') put({ side: t.value }); if (t.name === 'p1' || t.name === 'p2') put({ [t.name]: t.value }); if (t.name === 'yr') { FA.store.set('region', t.value); dirty = true; me(); } if (t.name === 'yk') FA.look(t.value); });
  document.addEventListener('click', e => { if (!$('mebox').hidden && !e.composedPath().some(n => n.id === 'mebox' || n.id === 'mebtn')) char(false); });
  // somebody sent you a link for their character
  if (FA.guest) { const h = hero(), c = FA.classes.find(c => c.id === h.cls), d = document.createElement('div'); d.className = 'guest'; d.innerHTML = `<p>${FA.wow('classicon_' + h.cls, 30)}<span>This link shows the page for a level ${h.lvl} ${h.side === 'A' ? 'Alliance' : 'Horde'} ${c.name.toLowerCase()}.</span></p><button type="button" class="go">Back to my character</button>`; d.querySelector('button').addEventListener('click', () => { const u = new URL(location.href); u.searchParams.delete('for'); location.replace(u.href); }); document.body.append(d); }

  // ---------- a star puts things on My list: i and the number of an item, c and profession and recipe ----------
  FA.list = () => FA.store.get('list', {});
  FA.star = (k, t = '') => { const on = k in FA.list(); return `<button type="button" class="star" data-star="${k.replace(/"/g, '&quot;')}" aria-pressed="${on}" title="${on ? 'It is on my list' : 'Put it on my list'}"><i aria-hidden="true">${on ? '★' : '☆'}</i>${t ? `<span>${t}</span>` : '<span class="sr">My list</span>'}</button>`; };
  document.addEventListener('click', e => { const b = e.target.closest('[data-star]'); if (!b) return; e.preventDefault(); e.stopPropagation(); const l = FA.list(), k = b.dataset.star, on = !(k in l); if (on) l[k] = 1; else delete l[k]; FA.store.set('list', l); document.querySelectorAll('[data-star]').forEach(n => { if (n.dataset.star === k) { n.setAttribute('aria-pressed', on); n.querySelector('i').textContent = on ? '★' : '☆'; } }); FA.notice(on ? 'It is on your list now. The key B opens the list' : 'Taken off your list'); document.dispatchEvent(new CustomEvent('fa-list')); });

  // ---------- keys, the same as in the game ----------
  const KEYS = [['/', 'Search'], ['M', 'Map of the world'], ['C', 'Your character'], ['L', 'My plan, like the quest log'], ['B', 'My list, like the bags'], ['N', 'Talents and gear of your class'], ['Esc', 'Close what is open']];
  const keys = () => { const d = document.createElement('dialog'); d.className = 'keysdlg'; d.innerHTML = `<h2>Keys on this site</h2><p>They are the same as in the game.</p><ul>${KEYS.map(k => `<li><kbd>${k[0]}</kbd>${k[1]}</li>`).join('')}</ul><button type="button" class="go">Close</button>`; document.body.append(d); d.showModal(); d.addEventListener('click', e => { if (e.target === d || e.target.closest('button')) d.close(); }); d.addEventListener('close', () => d.remove()); };
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { shut(); if (!$('mebox').hidden) char(false); if (!$('finder').hidden) { seek(false); $('seek').focus(); } return; }
    if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.target.closest?.('input,textarea,select,[contenteditable]')) return;
    const dlg = document.querySelector('dialog[open]'), k = e.key.toLowerCase(); if (dlg && !(k === 'm' && dlg.classList.contains('mvdlg'))) return;
    if (k === '/') { e.preventDefault(); shut(); char(false); seek(true); } else if (k === 'm') { e.preventDefault(); dlg ? dlg.close() : here === 'world' ? 0 : FA.openMap(); } else if (k === 'c') { shut(); seek(false); char($('mebox').hidden); } else if (k === 'l') location.href = 'plan.html'; else if (k === 'b') location.href = 'mylist.html'; else if (k === 'n') location.href = `class.html#${hero().cls}`; else if (k === '?') keys();
  });

  // ---------- the big map, from every page ----------
  // files that are not on this page come in one after the other: [file, what it brings]
  FA.need = async l => { for (const [f, k] of l) if (!FA[k]) await FA.load(f); };
  FA.openMap = async (at, more) => { try { await FA.need([['../zones-info', 'zinfo'], ['zmap', 'zrect'], ['quests', 'qdb'], ['ways', 'ways'], ['../atlas', 'zmap'], ['../maps', 'mapDialog']]); FA.mapDialog(at, more); } catch { location.href = `map.html${at ? '#' + at : ''}`; } };

  // ---------- search ----------
  const all = [
    ...FA.classes.map(c => ({ n: c.name, s: 'Class', p: `class.html#${c.id}` })),
    ...FA.dungeons.map(d => ({ n: d.name, s: `Dungeon, ${d.lo}–${d.hi}`, p: d.page })),
    ...(FA.quests || []).map(q => ({ n: q.name, s: 'Questline', p: `quests.html#${q.id}` })),
    ...['Alchemy', 'Blacksmithing', 'Engineering', 'Leatherworking', 'Tailoring', 'Enchanting', 'Herbalism', 'Mining', 'Skinning', 'Cooking', 'First Aid', 'Fishing'].map(n => ({ n, s: 'Profession', p: `crafting.html#${n.toLowerCase().replace(' ', '')}` })),
    ...['Warsong Gulch', 'Arathi Basin', 'Darkspear Islands', 'Alterac Valley'].map(n => ({ n, s: 'Battleground', p: 'pvp.html#grounds' })),
    ...[['The Barrow Deeps', 'barrow'], ['Hyjal Summit', 'hyjal'], ["Onyxia's Lair", 'onyxia']].map(([n, id]) => ({ n, s: 'Raid', p: `raids.html#${id}` })),
    ...[['My plan', 'What to do at your level', 'plan.html'], ['Your way to 60', 'Leveling path: which zone comes next', 'levels.html'], ['Camping', 'Campfire, tent and bonuses', 'camping.html'], ['Enchants for my level', 'My plan', 'plan.html#enchants'], ['Pet training points', 'My plan', 'plan.html#pet'], ['Demon skills, grimoires', 'My plan', 'plan.html#pet'], ['Travel planner', 'Flights, boats and portals', 'travel.html'], ['Flight points', 'Travel', 'travel.html#points'], ['Food, potions and arrows for my level', 'My plan', 'plan.html#bags'], ['What you should have', 'My plan', 'plan.html#have'], ['Best gear for my level', 'My plan', 'plan.html#best'], ['Talents for my level', 'My plan', 'plan.html#fight'], ['Where to farm gold', 'Gold', 'gold.html#farm'], ['Craft and sell', 'Gold', 'gold.html#craft'], ["Craftsman's Writs", 'Gold', 'gold.html#writs'], ['Prices of herbs, ore, leather and cloth', 'Gold', 'gold.html#raw'], ['Weekly quest, Pix Xizzix', 'Gold', 'gold.html#week'], ['Library books', 'Treasures', 'treasures.html#books'], ['Free bags', 'Treasures', 'treasures.html#bags'], ['Undermine Reals', 'Treasures', 'treasures.html#reals'], ["Night Watchman's Torch", 'Treasures', 'treasures.html#torch'], ['Cozy Sleeping Bag', 'Questline', 'quests.html#sleepingbag'], ['Malignant Root', 'Treasures', 'treasures.html#root'], ['Mooncloth and moonwells', 'Treasures', 'treasures.html#mooncloth'], ['Fishing contest', 'Treasures', 'treasures.html#fishing'], ...FA.classes.map(c => [`${c.name} changes`, 'Hotfixes', `changes.html#${c.id}`]), ['Races', 'Guide', 'races.html'], ['Mounts', 'Guide', 'races.html#mounts'], ['Legacy points', 'Guide', 'legacy.html'], ['Legacy challenges', 'Guide', 'legacy.html#todo'], ['Calendar', 'Guide', 'calendar.html'], ['Weekly checklist', 'Calendar', 'calendar.html#todo'], ['Darkmoon Faire', 'Event', 'calendar.html#darkmoon'], ['Feast of Winter Veil', 'Event', 'calendar.html#winterveil'], ['Lunar Festival', 'Event', 'calendar.html#lunar'], ['Battleground weeks', 'Event', 'calendar.html#bg'], ['Hardcore rules', 'Guide', 'hardcore.html'], ['First steps', 'Guide', 'start.html'], ['Macros', 'First steps', 'start.html#macros'], ['Settings and keys', 'First steps', 'start.html#settings'], ['Glossary, words of players', 'First steps', 'start.html#words'], ['Changes and hotfixes', 'Guide', 'changes.html'], ['Rare creatures', 'Zones', 'zones.html#rares'], ['Item finder', 'Items', 'items.html'], ['All guides', 'Menu', 'guides.html'], ['Pet finder', 'Hunter', 'class.html#hunter/pets'], ['Boats, zeppelins and flights', 'Travel', 'zones.html#travel'], ['Riding trainers', 'Class page', `class.html#${FA.store.get('hero', {}).cls || 'paladin'}/train`], ['Weapon trainers', 'Class page', `class.html#${FA.store.get('hero', {}).cls || 'paladin'}/train`]].map(([n, s, p]) => ({ n, s, p }))
  ];
  // zones, factions, quests, items, people and creatures come in when somebody opens the search
  const flat = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’`.,:;!?()"]/g, '').replace(/[-–]/g, ' ').replace(/\s+/g, ' ').trim();
  const KIND = ['Pages', 'Places', 'Items', 'Quests', 'People and creatures'], WEIGHT = [0, .1, .45, .5, .6];
  all.forEach(x => x.k = /^(Zone|Dungeon|Raid|Battleground)/.test(x.s) ? 1 : 0);
  let more, ready = false; const fill = () => more ??= Promise.all([FA.zinfo || FA.load('../zones-info'), FA.reps || FA.load('reps'), FA.qdb || FA.load('quests'), FA.inames || FA.load('itemnames'), FA.npcs || FA.load('npcs')]).then(() => {
    const Z = FA.zinfo; all.push(...Object.entries(Z).map(([id, z]) => ({ k: 1, n: z.n, s: z.hi ? `Zone, ${z.lo}–${z.hi}` : 'Zone map', p: `zones.html#${id}` })), ...Object.entries(Z).flatMap(([id, z]) => z.p.map(p => ({ k: 1, n: p[0], s: `${p[4] === 't' ? 'Town' : p[4] === 'c' ? 'Camp' : 'Place'} in ${z.n}`, p: `map.html#${id}/${p[1]},${p[2]}/${encodeURIComponent(p[0])}` }))), ...FA.reps.map(x => ({ k: 0, n: x.n, s: 'Faction', p: `factions.html#${x.id}` })), ...FA.qdb.map(q => ({ k: 3, n: q[1], s: `Quest${q[2] ? `, level ${q[2]}` : ''}${q[4] === 'A' ? ', Alliance' : q[4] === 'H' ? ', Horde' : ''}`, p: `quests.html#q${q[0]}` })), ...FA.inames.map(x => ({ k: 2, n: x[1], s: 'Item', p: `items.html#i${x[0]}` })));
    for (const z in FA.npcs) { const N = FA.npcs[z], put = (l, w) => l.forEach(x => { const [n, r] = Array.isArray(x) ? x : [x]; all.push({ k: 4, n, s: `${r || w} in ${Z[z].n}`, p: `map.html#${z}/n=${encodeURIComponent(n)}` }); }); put(N.s, 'Person'); put(N.m, 'Creature'); put(N.r, 'Rare creature'); }
    ready = true; find();
  }).catch(() => {});
  const seek = on => { if ($('finder').hidden === !on) return; pop('finder', 'seek', on); if (on) { $('search').focus(); $('search').select(); fill(); find(); } };
  $('seek').addEventListener('click', () => { shut(); if (!$('mebox').hidden) char(false); seek($('finder').hidden); });
  // how close a name is to what you wrote: 0 is the same, 9 is nothing
  const near = (f, q, w) => f === q ? 0 : f.startsWith(q + ' ') ? .5 : f.startsWith(q) ? 1 : f.includes(' ' + q) ? 2 : f.includes(q) ? 3 : w.length > 1 && w.every(t => f.includes(t)) ? 4 : 9;
  // one or two wrong letters
  const typo = (a, b, max) => { if (Math.abs(a.length - b.length) > max) return 9; let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const c = [i]; let lo = i; for (let j = 1; j <= b.length; j++) { c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); lo = Math.min(lo, c[j]); } if (lo > max) return 9; p = c; } return p[b.length]; };
  let sel = 0;
  const line = (x, q) => { const i = q ? x.n.toLowerCase().indexOf(q) : -1; return `<a href="${x.p}" data-hit="${x.s.replace(/"/g, '&quot;')}"><span>${i < 0 ? x.n : `${x.n.slice(0, i)}<mark>${x.n.slice(i, i + q.length)}</mark>${x.n.slice(i + q.length)}`}</span><small>${x.s}</small></a>`; };
  const find = () => {
    const raw = $('search').value.trim(), q = flat(raw), box = $('found'); sel = 0;
    if (!q) { const r = FA.store.get('recent', []); box.innerHTML = `${r.length ? `<h3>You opened</h3>${r.map(x => line(x)).join('')}` : ''}<h3>Good to know</h3>${[{ n: 'Map of the world', s: 'Quests, herbs, people and your own pins', p: 'map.html' }, { n: 'Step by step', s: 'Quests of your level, one stop at a time', p: 'route.html' }, { n: 'My list', s: 'Items and materials you want', p: 'mylist.html' }].map(x => line(x)).join('')}`; return; }
    // a place like "Tanaris 51.4 28" or a copied /way line
    const c = raw.match(/^(?:\/way\s+)?#?(.*?)[\s,]+(\d{1,2}(?:[.,]\d+)?)[\s,;/]+(\d{1,2}(?:[.,]\d+)?)(?:\s+(.*))?$/); let top = '';
    if (c && FA.zinfo) { const t = flat(c[1]), z = Object.keys(FA.zinfo).find(z => String(FA.zinfo[z].m) === c[1]) || t.length > 2 && Object.keys(FA.zinfo).sort((a, b) => near(flat(FA.zinfo[a].n), t, t.split(' ')) - near(flat(FA.zinfo[b].n), t, t.split(' ')))[0]; if (z && (String(FA.zinfo[z].m) === c[1] || near(flat(FA.zinfo[z].n), t, t.split(' ')) < 9)) { const x = c[2].replace(',', '.'), y = c[3].replace(',', '.'); top = `<h3>Place</h3>${line({ n: `${x}, ${y} in ${FA.zinfo[z].n}`, s: 'Show it on the map', p: `map.html#${z}/${x},${y}${c[4] ? `/${encodeURIComponent(c[4])}` : ''}` })}`; } }
    const w = q.split(' '); let l = []; for (const x of all) { let n = near(x.f ??= flat(x.n), q, w); /* people by what they do and where: auctioneer stormwind */ if (n > 8 && x.k === 4 && q.length > 3 && w.every(t => (x.g ??= `${x.f} ${flat(x.s)}`).includes(t))) n = 5; if (n < 9) l.push([n + WEIGHT[x.k] + x.f.length / 400, x]); }
    let guess = false; if (l.length < 2 && q.length > 3) { const max = q.length > 7 ? 2 : 1; for (const x of all) { const t = x.f.split(' '); let d = typo(q, x.f.slice(0, q.length + max), max); if (w.length === 1) for (const y of t) d = Math.min(d, typo(q, y, max)); else if (d > max) d = w.reduce((a, v) => a + Math.min(...t.map(y => typo(v, y, 1))), 0) <= max ? max : 9; if (d <= max && !l.some(y => y[1] === x)) { l.push([6 + d + WEIGHT[x.k] + x.f.length / 400, x]); guess = true; } } }
    l.sort((a, b) => a[0] - b[0]); const by = new Map(); l.forEach(([, x]) => { if (!by.has(x.k)) by.set(x.k, []); by.get(x.k).push(x); });
    const many = by.size < 2 ? 12 : by.size < 3 ? 7 : 4, MORE = { 2: 'items.html#find=', 3: 'quests.html#find=' };
    box.innerHTML = top + (guess ? '<p class="key">Nothing is called exactly that. Did you mean:</p>' : '') + [...by].map(([k, v]) => `<h3>${KIND[k]}</h3>${v.slice(0, many).map(x => line(x, raw.toLowerCase())).join('')}${v.length > many && MORE[k] && !guess ? `<a class="all" href="${MORE[k]}${encodeURIComponent(raw)}"><span>All ${v.length} ${KIND[k].toLowerCase()}</span></a>` : ''}`).join('') || (top ? '' : ready ? '<p>Nothing found. Try a shorter word.</p>' : '<p>Loading…</p>');
    if (top || l.length) mark(0);
  };
  const hits = () => [...$('found').querySelectorAll('a')], mark = i => { const h = hits(); if (!h.length) return; sel = (i + h.length) % h.length; h.forEach((a, n) => a.classList.toggle('sel', n === sel)); h[sel].scrollIntoView({ block: 'nearest' }); };
  $('search').addEventListener('input', find);
  $('search').addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); mark(hits().some(a => a.classList.contains('sel')) ? sel + (e.key === 'ArrowDown' ? 1 : -1) : 0); } if (e.key === 'Enter') { e.preventDefault(); (hits()[sel] || hits()[0])?.click(); } });
  $('found').addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; if (a.dataset.hit && !a.classList.contains('all')) { const x = { n: a.firstChild.textContent, s: a.dataset.hit, p: a.getAttribute('href') }; FA.store.set('recent', [x, ...FA.store.get('recent', []).filter(r => r.p !== x.p)].slice(0, 5)); } seek(false); });
  document.addEventListener('click', e => { if (!$('finder').hidden && !e.composedPath().some(n => n.id === 'finder' || n.id === 'seek')) seek(false); });

  // ---------- notice for pages that do not exist yet ----------
  const note = document.createElement('div');
  note.className = 'note'; note.setAttribute('role', 'status'); document.body.append(note);
  let timer;
  FA.notice = t => { (document.querySelector('dialog[open]') || document.body).append(note); note.textContent = t; note.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => note.classList.remove('on'), 2600); };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-soon]'); if (!b) return;
    e.preventDefault(); FA.notice(`${b.dataset.soon} is not written yet.`);
  });

  // ---------- guide pages: a normal page with chapters under the picture ----------
  const flow = () => {
    const main = document.querySelector('.flow'), dock = $('dock'), panels = [...main.querySelectorAll(':scope > [data-name]')];
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    dock.innerHTML = panels.map(p => `<button type="button" data-to="${p.id}">${p.dataset.name}</button>`).join('');
    const tabs = [...dock.children], seen = p => p.offsetParent !== null;
    const mark = () => {
      let at = null; const line = innerHeight * .38;
      panels.forEach(p => { if (seen(p) && (!at || p.getBoundingClientRect().top <= line)) at = p; });
      tabs.forEach((t, i) => { const on = panels[i] === at; if (on === (t.getAttribute('aria-current') === 'true')) return; t.setAttribute('aria-current', on); if (on && dock.scrollWidth > dock.clientWidth) dock.scrollTo({ left: t.offsetLeft - dock.clientWidth / 2 + t.offsetWidth / 2 }); });
    };
    FA.layout = () => { panels.forEach((p, i) => tabs[i].hidden = !seen(p)); dock.hidden = tabs.filter(t => !t.hidden).length < 3; mark(); };
    FA.goTo = (id, smooth = true) => { const el = $(id); if (!el || !main.contains(el) || !seen(el)) return false; el.scrollIntoView({ behavior: smooth && !calm ? 'smooth' : 'auto', block: 'start' }); return true; };
    // the picture on top: name of the scene, small line above the title, title, and whatever goes below it
    FA.banner = ({ img, over = '', title, html = '', side = '', tint, credit = FA.photoBy(img) }) => {
      $('top').innerHTML = `<img class="bg ${FA.isPhoto(img) ? 'photo' : ''}" src="${FA.img(img)}" alt="" width="1600" height="900" fetchpriority="high">${credit ? `<small class="credit">${credit}</small>` : ''}${side}<div class="bin">${over ? `<p class="crumb">${over}</p>` : ''}<h1>${title}</h1>${html}</div>`;
      if (tint) document.body.style.setProperty('--t', tint);
    };
    // one page, two faces: the list of everything, or the one you opened
    FA.face = v => { document.body.dataset.face = v; FA.layout(); };
    dock.addEventListener('click', e => { const b = e.target.closest('button'); if (b) FA.goTo(b.dataset.to); });
    document.addEventListener('click', e => { const b = e.target.closest('main [data-to]'); if (b && !dock.contains(b)) FA.goTo(b.dataset.to); });
    addEventListener('scroll', mark, { passive: true }); addEventListener('resize', FA.layout);
  };

  // ---------- home: a strip that moves sideways ----------
  const sideways = () => {
    const strip = document.querySelector('.strip'), dock = $('dock');
    const panels = [...strip.querySelectorAll(':scope > [data-name]')];
    const calm = matchMedia('(prefers-reduced-motion:reduce)');
    let goal = null, raf = 0;
    const step = () => {
      const d = goal - strip.scrollLeft;
      if (Math.abs(d) < 1.5) { strip.scrollLeft = goal; goal = null; raf = 0; return; }
      strip.scrollLeft += Math.sign(d) * Math.max(1, Math.abs(d) * .17);
      raf = requestAnimationFrame(step);
    };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; goal = null; };
    const move = (x, smooth = true) => {
      x = clamp(x, 0, strip.scrollWidth - strip.clientWidth);
      if (!smooth || calm.matches) { stop(); strip.scrollLeft = x; return; }
      goal = x; if (!raf) raf = requestAnimationFrame(step);
    };
    FA.move = move; FA.strip = strip;
    FA.goTo = (id, smooth) => {
      const el = $(id); if (!el || !strip.contains(el)) return false;
      move(el.getBoundingClientRect().left - strip.getBoundingClientRect().left + strip.scrollLeft, smooth);
      return true;
    };

    strip.addEventListener('wheel', e => {
      if (e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      for (let n = e.target; n && n !== strip; n = n.parentElement) {
        const room = n.scrollHeight - n.clientHeight;
        if (room > 1 && /auto|scroll/.test(getComputedStyle(n).overflowY) && (e.deltaY < 0 ? n.scrollTop > 0 : n.scrollTop < room - 1)) return;
      }
      e.preventDefault();
      move((goal ?? strip.scrollLeft) + e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? strip.clientWidth : 1.6));
    }, { passive: false });

    document.addEventListener('keydown', e => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input,textarea,select')) return;
      const far = strip.clientWidth * .6, base = goal ?? strip.scrollLeft;
      const to = { ArrowRight: base + far, ArrowLeft: base - far, PageDown: base + far * 1.5, PageUp: base - far * 1.5, Home: 0, End: strip.scrollWidth }[e.key];
      if (to !== undefined) { e.preventDefault(); move(to); }
    });

    // Drag the picture panels like a paper map
    let grab = null;
    strip.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button || !e.target.closest('.pan') || e.target.closest('a,button,input,label')) return;
      stop(); grab = [e.clientX, strip.scrollLeft]; strip.setPointerCapture(e.pointerId); strip.classList.add('grabbed');
    });
    strip.addEventListener('pointermove', e => { if (grab) strip.scrollLeft = grab[1] - (e.clientX - grab[0]); });
    for (const t of ['pointerup', 'pointercancel']) strip.addEventListener(t, () => { grab = null; strip.classList.remove('grabbed'); });

    // Dock: a small plan of the whole strip with a window showing where you are
    dock.innerHTML = `<div class="plan">${panels.map(p => `<button type="button" data-to="${p.id}">${p.dataset.name}</button>`).join('')}<u></u><i></i></div>`;
    const tabs = [...dock.querySelectorAll('button')], frame = dock.querySelector('.plan > i'), fill = dock.querySelector('u');
    const toDock = x => {
      for (let i = 0; i < panels.length; i++) {
        const p = panels[i], end = p.offsetLeft + p.offsetWidth;
        if (x <= end || i === panels.length - 1) return tabs[i].offsetLeft + clamp((x - p.offsetLeft) / p.offsetWidth, 0, 1) * tabs[i].offsetWidth;
      }
    };
    const place = () => {
      const a = toDock(strip.scrollLeft), b = toDock(strip.scrollLeft + strip.clientWidth), mid = strip.scrollLeft + strip.clientWidth * .4;
      frame.style.transform = `translateX(${a}px)`; frame.style.width = b - a + 'px'; fill.style.width = b + 'px'; if (dock.scrollWidth > dock.clientWidth) dock.scrollLeft = (a + b - dock.clientWidth) / 2;
      panels.forEach((p, i) => {
        const inside = mid >= p.offsetLeft && mid < p.offsetLeft + p.offsetWidth;
        tabs[i].setAttribute('aria-current', inside);
      });
    };
    FA.layout = () => { panels.forEach((p, i) => { tabs[i].hidden = p.hidden; tabs[i].style.flexGrow = Math.sqrt(p.offsetWidth); }); place(); };
    dock.addEventListener('click', e => { const b = e.target.closest('button'); if (b) FA.goTo(b.dataset.to); });
    strip.addEventListener('scroll', place, { passive: true });
    const watch = new ResizeObserver(FA.layout); watch.observe(strip); panels.forEach(p => watch.observe(p));

  };

  // whose pictures these are, and the two looks
  document.querySelector('footer.about')?.insertAdjacentHTML('beforeend', `<p>Maps, icons and other pictures from the game are © Blizzard Entertainment. The map files come through <a href="https://www.foreverwiki.net/map/">Forever Wiki</a>, and we show them as they are. Game screenshots and paintings of classes and races: <a href="https://blizzard.gamespress.com/">Blizzard Press Center</a>, <a href="https://news.blizzard.com/en-us/world-of-warcraft">Blizzard News</a> and <a href="https://worldofwarcraft.blizzard.com/en-us/game/classes">worldofwarcraft.blizzard.com</a>, only made smaller. All rights reserved. World of Warcraft, Warcraft and Blizzard Entertainment are trademarks or registered trademarks of Blizzard Entertainment, Inc. in the U.S. and other countries. This site is free, without ads, and only for fans. A few scenes are our own drawings.</p><p><button type="button" class="link" data-switch>${calm ? 'Show this site in the stone look' : 'Show this site in the calm look'}</button></p>`);
  document.addEventListener('click', e => { if (e.target.closest('[data-switch]')) FA.look(calm ? 'stone' : 'calm'); });

  page === 'map' ? sideways() : page === 'world' || page === 'route' ? FA.layout = () => {} : flow();
  const byHash = smooth => location.hash.length > 1 && FA.goTo?.(location.hash.slice(1), smooth);
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href*="#"]'); if (!a || a.dataset.soon) return;
    const u = new URL(a.getAttribute('href'), location.href);
    if (u.pathname === location.pathname.replace(/\/$/, '/index.html') && u.hash.length > 1 && FA.goTo?.(u.hash.slice(1))) { e.preventDefault(); history.replaceState(null, '', u.hash); }
  });
  addEventListener('hashchange', () => byHash());
  addEventListener('load', () => { FA.layout(); byHash(false); });
}
