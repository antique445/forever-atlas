// Shared by every page: side rail, sideways strip, dock, class colour, search.
{
  const $ = id => document.getElementById(id);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  // ---------- rail ----------
  const HUB = ['factions', 'treasures', 'tips', 'races', 'legacy', 'calendar', 'hardcore', 'start', 'changes'], here = HUB.includes(document.body.dataset.page) ? 'guides' : document.body.dataset.page;
  const NAV = [
    ['map', 'Home', 'index.html#start', 'inv_misc_rune_01'], ['plan', 'My plan', 'plan.html', 'inv_scroll_03'], ['classes', 'Classes', 'class.html', 'inv_misc_head_dragon_01'],
    ['quests', 'Quests', 'quests.html', 'inv_misc_note_01'], ['zones', 'Zones', 'zones.html', 'inv_misc_map_01'], ['dungeons', 'Dungeons', 'dungeon.html', 'inv_misc_key_14'], ['raids', 'Raids', 'raids.html', 'inv_misc_head_dragon_black'],
    ['crafting', 'Crafting', 'crafting.html', 'trade_blacksmithing'], ['gold', 'Gold', 'gold.html', 'inv_misc_coin_01'], ['items', 'Items', 'items.html', 'inv_chest_plate16'], ['pvp', 'PvP', 'pvp.html', 'ability_dualwield'], ['guides', 'Guides', 'guides.html', 'inv_misc_book_09']
  ];
  $('rail').innerHTML = `<a class="brand" href="index.html" aria-label="Forever Atlas, home"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 1l5 19-5 19-5-19z" fill="var(--accent)"/><path d="M1 20l19-3.500L39 20l-19 3.500z" fill="currentColor"/></svg><span>Forever Atlas</span></a>
    <nav aria-label="Main">${NAV.map(n => `<a href="${n[2]}" data-n="${n[0]}" ${n[0] === here ? 'aria-current="true"' : ''}><i>${FA.wow(n[0] === 'classes' ? 'classicon_' + (FA.store.get('hero', {}).cls || 'paladin') : n[3], 44)}</i>${n[1]}</a>`).join('')}</nav>
    <button type="button" id="seek" aria-expanded="false" aria-controls="finder"><i>${FA.wow('inv_misc_spyglass_03', 44)}</i>Search</button>
    <div id="finder" hidden><label for="search">Find a quest, item, zone, dungeon or anything else</label><input id="search" type="search" autocomplete="off"><div id="found"></div></div>`;

  { const n = $('rail').querySelector('nav'), a = n.querySelector('[aria-current]'); if (a && n.scrollWidth > n.clientWidth) n.scrollLeft = a.offsetLeft - n.clientWidth / 2 + a.offsetWidth / 2; }

  const all = [
    ...FA.classes.map(c => ({ n: c.name, s: 'Class', p: `class.html#${c.id}` })),
    ...FA.dungeons.map(d => ({ n: d.name, s: `Dungeon, ${d.lo}–${d.hi}`, p: d.page })),
    ...(FA.quests || []).map(q => ({ n: q.name, s: 'Questline', p: `quests.html#${q.id}` })),
    ...['Alchemy', 'Blacksmithing', 'Engineering', 'Leatherworking', 'Tailoring', 'Enchanting', 'Herbalism', 'Mining', 'Skinning', 'Cooking', 'First Aid', 'Fishing'].map(n => ({ n, s: 'Profession', p: `crafting.html#${n.toLowerCase().replace(' ', '')}` })),
    ...['Warsong Gulch', 'Arathi Basin', 'Darkspear Islands', 'Alterac Valley'].map(n => ({ n, s: 'Battleground', p: 'pvp.html#grounds' })),
    ...[['The Barrow Deeps', 'barrow'], ['Hyjal Summit', 'hyjal'], ["Onyxia's Lair", 'onyxia']].map(([n, id]) => ({ n, s: 'Raid', p: `raids.html#${id}` })),
    ...[['My plan', 'What to do at your level', 'plan.html'], ['Where to farm gold', 'Gold', 'gold.html#farm'], ['Craft and sell', 'Gold', 'gold.html#craft'], ["Craftsman's Writs", 'Gold', 'gold.html#writs'], ['Prices of herbs, ore, leather and cloth', 'Gold', 'gold.html#raw'], ['Weekly quest, Pix Xizzix', 'Gold', 'gold.html#week'], ['Library books', 'Treasures', 'treasures.html#books'], ['Free bags', 'Treasures', 'treasures.html#bags'], ['Undermine Reals', 'Treasures', 'treasures.html#reals'], ["Night Watchman's Torch", 'Treasures', 'treasures.html#torch'], ['Cozy Sleeping Bag', 'Questline', 'quests.html#sleepingbag'], ['Malignant Root', 'Treasures', 'treasures.html#root'], ['Mooncloth and moonwells', 'Treasures', 'treasures.html#mooncloth'], ['Fishing contest', 'Treasures', 'treasures.html#fishing'], ...FA.classes.map(c => [`${c.name} changes`, 'Hotfixes', `changes.html#${c.id}`]), ['Races', 'Guide', 'races.html'], ['Mounts', 'Guide', 'races.html#mounts'], ['Legacy points', 'Guide', 'legacy.html'], ['Legacy challenges', 'Guide', 'legacy.html#todo'], ['Calendar', 'Guide', 'calendar.html'], ['Weekly checklist', 'Calendar', 'calendar.html#todo'], ['Darkmoon Faire', 'Event', 'calendar.html#darkmoon'], ['Feast of Winter Veil', 'Event', 'calendar.html#winterveil'], ['Lunar Festival', 'Event', 'calendar.html#lunar'], ['Battleground weeks', 'Event', 'calendar.html#bg'], ['Hardcore rules', 'Guide', 'hardcore.html'], ['First steps', 'Guide', 'start.html'], ['Macros', 'First steps', 'start.html#macros'], ['Settings and keys', 'First steps', 'start.html#settings'], ['Glossary, words of players', 'First steps', 'start.html#words'], ['Changes and hotfixes', 'Guide', 'changes.html'], ['Rare creatures', 'Zones', 'zones.html#rares'], ['Item finder', 'Items', 'items.html'], ['All guides', 'Menu', 'guides.html'], ['Pet finder', 'Hunter', 'class.html#hunter/pets'], ['Boats, zeppelins and flights', 'Travel', 'zones.html#travel'], ['Riding trainers', 'Class page', `class.html#${FA.store.get('hero', {}).cls || 'paladin'}/train`], ['Weapon trainers', 'Class page', `class.html#${FA.store.get('hero', {}).cls || 'paladin'}/train`]].map(([n, s, p]) => ({ n, s, p }))
  ];
  // zones, factions and all quests come in when somebody opens the search
  let more; const fill = () => more ??= Promise.all([FA.zinfo || FA.load('../zones-info'), FA.reps || FA.load('reps'), FA.qdb || FA.load('quests'), FA.inames || FA.load('itemnames')]).then(() => {
    all.push(...Object.entries(FA.zinfo).map(([id, z]) => ({ n: z.n, s: z.hi ? `Zone, ${z.lo}–${z.hi}` : 'Zone map', p: `zones.html#${id}` })), ...FA.reps.map(x => ({ n: x.n, s: 'Faction', p: `factions.html#${x.id}` })), ...FA.qdb.map(q => ({ n: q[1], s: `Quest${q[2] ? `, level ${q[2]}` : ''}${q[4] === 'A' ? ', Alliance' : q[4] === 'H' ? ', Horde' : ''}`, p: `quests.html#q${q[0]}`, q: 1 })), ...FA.inames.map(x => ({ n: x[1], s: 'Item', p: `items.html#i${x[0]}`, q: 2 })));
    find();
  }).catch(() => {});
  const seek = on => { $('finder').hidden = !on; $('seek').setAttribute('aria-expanded', on); if (on) { $('search').focus(); fill(); } };
  $('seek').addEventListener('click', () => seek($('finder').hidden));
  const find = () => {
    const q = $('search').value.trim().toLowerCase(), rank = x => (x.q || 0) * 2 + (x.n.toLowerCase().startsWith(q) ? 0 : 1), hit = q ? all.filter(x => x.n.toLowerCase().includes(q)).sort((a, b) => rank(a) - rank(b)).slice(0, 9) : [];
    $('found').innerHTML = hit.map(x => `<a href="${x.p || '#'}" ${x.p ? '' : `data-soon="${x.n}"`}>${x.n}<small>${x.s}</small></a>`).join('') || (q ? '<p>Nothing found. Try a shorter word.</p>' : '');
  };
  $('search').addEventListener('input', find);
  $('search').addEventListener('keydown', e => { if (e.key === 'Enter') $('found').querySelector('a')?.click(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('finder').hidden) { seek(false); $('seek').focus(); } });
  document.addEventListener('click', e => { if (!e.target.closest('#rail')) seek(false); });

  // ---------- notice for pages that do not exist yet ----------
  const note = document.createElement('div');
  note.className = 'note'; note.setAttribute('role', 'status'); document.body.append(note);
  let timer;
  FA.notice = t => { note.textContent = t; note.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => note.classList.remove('on'), 2600); };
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

  // whose pictures these are
  document.querySelector('footer.about')?.insertAdjacentHTML('beforeend', '<p>Game screenshots and paintings of classes and races: <a href="https://blizzard.gamespress.com/">Blizzard Press Center</a>, <a href="https://news.blizzard.com/en-us/world-of-warcraft">Blizzard News</a> and <a href="https://worldofwarcraft.blizzard.com/en-us/game/classes">worldofwarcraft.blizzard.com</a>, only made smaller. © Blizzard Entertainment, Inc. All rights reserved. World of Warcraft, Warcraft and Blizzard Entertainment are trademarks or registered trademarks of Blizzard Entertainment, Inc. in the U.S. and other countries. The other scenes and all maps are our own drawings.</p>');

  here === 'map' ? sideways() : flow();
  const byHash = smooth => location.hash.length > 1 && FA.goTo(location.hash.slice(1), smooth);
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href*="#"]'); if (!a || a.dataset.soon) return;
    const u = new URL(a.getAttribute('href'), location.href);
    if (u.pathname === location.pathname.replace(/\/$/, '/index.html') && u.hash.length > 1 && FA.goTo(u.hash.slice(1))) { e.preventDefault(); history.replaceState(null, '', u.hash); }
  });
  addEventListener('hashchange', () => byHash());
  addEventListener('load', () => { FA.layout(); byHash(false); });
}
