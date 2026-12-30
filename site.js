// Shared by every page: side rail, sideways strip, dock, class colour, search.
{
  const $ = id => document.getElementById(id);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  // ---------- rail ----------
  const here = document.body.dataset.page;
  const NAV = [
    ['map', 'Home', 'index.html#start', 'inv_misc_map_01'], ['classes', 'Classes', 'class.html', 'inv_misc_head_dragon_01'], 
    ['quests', 'Quests', 'quests.html', 'inv_misc_note_01'], ['dungeons', 'Dungeons', 'dungeon.html', 'inv_misc_key_14'], ['raids', 'Raids', 'raids.html', 'inv_misc_head_dragon_black'],
    ['crafting', 'Crafting', 'crafting.html', 'trade_blacksmithing'], ['pvp', 'PvP', 'pvp.html', 'ability_dualwield'], ['tips', 'Tips', 'tips.html', 'inv_misc_book_09']
  ];
  $('rail').innerHTML = `<a class="brand" href="index.html" aria-label="Forever Atlas, home"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 1l5 19-5 19-5-19z" fill="var(--accent)"/><path d="M1 20l19-3.500L39 20l-19 3.500z" fill="currentColor"/></svg><span>Forever Atlas</span></a>
    <nav aria-label="Main">${NAV.map(n => `<a href="${n[2]}" data-n="${n[0]}" ${n[0] === here ? 'aria-current="true"' : ''}><i>${FA.wow(n[0] === 'classes' ? 'classicon_' + (FA.store.get('hero', {}).cls || 'paladin') : n[3], 44)}</i>${n[1]}</a>`).join('')}</nav>
    <button type="button" id="seek" aria-expanded="false" aria-controls="finder"><i>${FA.wow('inv_misc_spyglass_03', 44)}</i>Search</button>
    <div id="finder" hidden><label for="search">Find a dungeon, class or raid</label><input id="search" type="search" autocomplete="off"><div id="found"></div></div>`;

  const all = [
    ...FA.classes.map(c => ({ n: c.name, s: 'Class', p: `class.html#${c.id}` })),
    ...FA.dungeons.map(d => ({ n: d.name, s: `Dungeon, ${d.lo}–${d.hi}`, p: d.page })),
    ...(FA.quests || []).map(q => ({ n: q.name, s: 'Questline', p: `quests.html#${q.id}` })),
    ...['Alchemy', 'Blacksmithing', 'Engineering', 'Leatherworking', 'Tailoring', 'Enchanting', 'Herbalism', 'Mining', 'Skinning', 'Cooking', 'First Aid', 'Fishing'].map(n => ({ n, s: 'Profession', p: `crafting.html#${n.toLowerCase().replace(' ', '')}` })),
    ...['Warsong Gulch', 'Arathi Basin', 'Darkspear Islands', 'Alterac Valley'].map(n => ({ n, s: 'Battleground', p: 'pvp.html#grounds' })),
    ...[['The Barrow Deeps', 'barrow'], ['Hyjal Summit', 'hyjal'], ["Onyxia's Lair", 'onyxia']].map(([n, id]) => ({ n, s: 'Raid', p: `raids.html#${id}` }))
  ];
  const seek = on => { $('finder').hidden = !on; $('seek').setAttribute('aria-expanded', on); if (on) $('search').focus(); };
  $('seek').addEventListener('click', () => seek($('finder').hidden));
  $('search').addEventListener('input', () => {
    const q = $('search').value.trim().toLowerCase(), hit = q ? all.filter(x => x.n.toLowerCase().includes(q)).slice(0, 7) : [];
    $('found').innerHTML = hit.map(x => `<a href="${x.p || '#'}" ${x.p ? '' : `data-soon="${x.n}"`}>${x.n}<small>${x.s}</small></a>`).join('') || (q ? '<p>Nothing found. Try a dungeon or a class.</p>' : '');
  });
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
    FA.banner = ({ img, over = '', title, html = '', side = '', tint }) => {
      $('top').innerHTML = `<img class="bg" src="img/${img}.webp" alt="" width="1280" height="608" fetchpriority="high">${side}<div class="bin">${over ? `<p class="crumb">${over}</p>` : ''}<h1>${title}</h1>${html}</div>`;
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
