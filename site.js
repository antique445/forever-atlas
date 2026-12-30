// Shared by every page: side rail, sideways strip, dock, class colour, search.
{
  const $ = id => document.getElementById(id);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const ICON = {
    warrior: '<path d="M33 4h11v11L23 36l5 5-4 4-6-6-8 8-6-6 8-8-6-6 4-4 5 5z"/>',
    paladin: '<path d="M10 4h28v5l3 3-3 3v5H28v25h-8V20H10v-5l-3-3 3-3z"/>',
    hunter: '<path d="M11 5c17 3 29 14 32 32M11 5l32 32M5 43l25-25M30 18h-9M30 18v9" fill="none" stroke="currentColor" stroke-width="4.5"/>',
    rogue: '<path d="M24 2l6 9v17h8v6h-9v11H19V34h-9v-6h8V11z"/>',
    priest: '<path d="M24 22v24M11 30h26" stroke="currentColor" stroke-width="6"/><circle cx="24" cy="13" r="8.5" fill="none" stroke="currentColor" stroke-width="5"/>',
    shaman: '<path d="M29 2L9 27h11l-4 19 23-28H27z"/>',
    mage: '<path d="M24 2l5 17 17 5-17 5-5 17-5-17-17-5 17-5z"/>',
    warlock: '<path fill-rule="evenodd" d="M7 4c0 8 3 12 7 13 2-3 6-5 10-5s8 2 10 5c4-1 7-5 7-13 6 9 4 18-3 22v6l-6 4v9H16v-9l-6-4v-6C3 22 1 13 7 4zm11 20a4 4 0 100 8 4 4 0 000-8zm12 0a4 4 0 100 8 4 4 0 000-8z"/>',
    druid: '<ellipse cx="24" cy="33" rx="12" ry="10"/><circle cx="8" cy="22" r="5"/><circle cx="18" cy="11" r="5.5"/><circle cx="31" cy="11" r="5.5"/><circle cx="41" cy="22" r="5"/>'
  };
  FA.icon = id => `<svg class="ico" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">${ICON[id]}</svg>`;

  // ---------- rail ----------
  const here = document.body.dataset.page;
  const NAV = [
    ['map', 'Map', 'index.html#map', 'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15'],
    ['dungeons', 'Dungeons', 'dungeon.html', 'M5 21V10l4-6h6l4 6v11M9 21v-8l3-4 3 4v8M3 21h18'],
    ['quests', 'Quests', 'quests.html', 'M12 3v11.500M12 19.500v.6'],
    ['tips', 'Tips', 'tips.html', 'M12 3c1 4 5 5 5 9.500a5 5 0 01-10 0c0-3 2-4 2-6 1 1 2 2 2 3 1-2 1-4 1-6.500zM5 21l14-2M5 19l14 2'],
    ['classes', 'Classes', 'index.html#classes', 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z'],
    ['raids', 'Raids', 'raids.html', 'M5 19L3 7l5 4 4-7 4 7 5-4-2 12z'],
    ['gear', 'Gear', 'class.html#gear', 'M8 3l4 2 4-2 5 4-3 4v10H6V11L3 7z'],
    ['crafting', 'Crafting', 'crafting.html', 'M3 8h12c3 0 5-1 6-3v4c-1 3-4 4-6 4v3l3 4H7l3-4v-3C6 13 3 11 3 8z'],
    ['pvp', 'PvP', 'pvp.html', 'M4 4l13 13M20 4L7 17M4 14l6 6M20 14l-6 6']
  ];
  $('rail').innerHTML = `<a class="brand" href="index.html" aria-label="Forever Atlas, home"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 1l5 19-5 19-5-19z" fill="var(--accent)"/><path d="M1 20l19-3.500L39 20l-19 3.500z" fill="currentColor"/></svg><span>Forever Atlas</span></a>
    <nav aria-label="Main">${NAV.map(n => `<a href="${n[2] || '#'}" ${n[2] ? '' : `data-soon="The ${n[1]} section"`} ${n[0] && n[0] === here ? 'aria-current="true"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${n[3]}"/></svg>${n[1]}</a>`).join('')}</nav>
    <button type="button" id="seek" aria-expanded="false" aria-controls="finder"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.500 4a6.500 6.500 0 100 13 6.500 6.500 0 000-13zM15.500 15.500L21 21"/></svg>Search</button>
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

  // ---------- the strip: everything moves sideways ----------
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
  dock.innerHTML = `<div class="plan">${panels.map(p => `<button type="button" data-to="${p.id}">${p.dataset.name}</button>`).join('')}<i></i></div>`;
  const tabs = [...dock.querySelectorAll('button')], frame = dock.querySelector('i');
  const toDock = x => {
    for (let i = 0; i < panels.length; i++) {
      const p = panels[i], end = p.offsetLeft + p.offsetWidth;
      if (x <= end || i === panels.length - 1) return tabs[i].offsetLeft + clamp((x - p.offsetLeft) / p.offsetWidth, 0, 1) * tabs[i].offsetWidth;
    }
  };
  const place = () => {
    const a = toDock(strip.scrollLeft), b = toDock(strip.scrollLeft + strip.clientWidth), mid = strip.scrollLeft + strip.clientWidth * .4;
    frame.style.transform = `translateX(${a}px)`; frame.style.width = b - a + 'px';
    panels.forEach((p, i) => {
      const inside = mid >= p.offsetLeft && mid < p.offsetLeft + p.offsetWidth;
      tabs[i].setAttribute('aria-current', inside);
      const link = here === 'map' && document.querySelector(`#rail nav a[href$="#${p.id}"]`);
      if (link) inside ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current');
    });
  };
  FA.layout = () => { panels.forEach((p, i) => { tabs[i].hidden = p.hidden; tabs[i].style.flexGrow = Math.sqrt(p.offsetWidth); }); place(); };
  dock.addEventListener('click', e => { const b = e.target.closest('button'); if (b) FA.goTo(b.dataset.to); });
  strip.addEventListener('scroll', place, { passive: true });
  const watch = new ResizeObserver(FA.layout); watch.observe(strip); panels.forEach(p => watch.observe(p));

  const byHash = smooth => location.hash.length > 1 && FA.goTo(location.hash.slice(1), smooth);
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href*="#"]'); if (!a || a.dataset.soon) return;
    const u = new URL(a.getAttribute('href'), location.href);
    if (u.pathname === location.pathname.replace(/\/$/, '/index.html') && u.hash.length > 1 && FA.goTo(u.hash.slice(1))) { e.preventDefault(); history.replaceState(null, '', u.hash); }
  });
  addEventListener('hashchange', () => byHash());
  addEventListener('load', () => { FA.layout(); byHash(false); });
}
