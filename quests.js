// Questline page: a shelf of books. Opening one lays its steps out as a trail to the right.
{
  const $ = id => document.getElementById(id), esc = s => s.replace(/"/g, '&quot;');
  const hero = FA.store.get('hero', {});
  let side = hero.side || 'A', cur = null;
  FA.setClass(hero.cls || 'paladin');

  const pick = (v, s = side) => v && typeof v === 'object' && !Array.isArray(v) ? v[s] : v;
  const stepsOf = q => q.steps || q[side];
  const key = q => `trail-${q.id}${q.steps ? '' : '-' + side}`;
  const doneOf = q => new Set(FA.store.get(key(q), []));
  const count = q => { const d = doneOf(q); return stepsOf(q).filter(s => d.has(s[0])).length; };
  const sides = q => q.side === 'A' ? 'Alliance' : q.side === 'H' ? 'Horde' : 'Both sides';
  const wobble = n => { const s = Math.sin(n * 91.7) * 9973; return s - Math.floor(s); };

  // ---------- shelf ----------
  const shelf = () => {
    let n = 0;
    $('cases').innerHTML = Object.entries(FA.groups).map(([g, [label, color]]) => {
      const list = FA.quests.filter(q => q.g === g && (!q.side || q.side === side));
      return `<section class="case" style="--b:${color}"><div class="books">${list.map(q => {
        const all = stepsOf(q).length, c = count(q); n++;
        return `<article class="book ${q === cur ? 'open' : ''}" data-id="${q.id}" style="--t:${(84 + wobble(n) * 16).toFixed(0)}%;--m:${(wobble(n + 40) * 26 - 13).toFixed(0)}%">
          <button type="button" class="spine" aria-expanded="${q === cur}"><b>${pick(q.lvl)}</b><span>${q.name}</span><i style="--d:${c / all}"></i></button>
          <div class="cover"><h3>${q.name}</h3><p>${q.why}</p><dl><dt>From level</dt><dd>${pick(q.lvl)}</dd><dt>For</dt><dd>${sides(q)}</dd><dt>Stops</dt><dd>${c ? `${c} of ${all} done` : all}</dd></dl><button type="button" class="go" data-walk>Open the trail</button></div></article>`;
      }).join('')}</div><h2>${label}</h2></section>`;
    }).join('');
  };

  // ---------- the open questline ----------
  const plan = q => {
    const r = q.reward;
    $('plan').innerHTML = `<div><h1>${q.name}</h1><p class="lead">${q.why}</p>
        <dl class="bits"><div><dt>From level</dt><dd>${pick(q.lvl)}</dd></div><div><dt>Takes</dt><dd>${pick(q.time)}</dd></div><div><dt>Company</dt><dd>${q.group}</dd></div></dl></div>
      <div><h2>Pack first</h2><ul class="pack">${q.need.map(x => `<li>${x}</li>`).join('')}</ul>
        <h2>What you get</h2><p class="prize"><strong class="${r[1]}">${r[0]}</strong>${r[2]}</p>
        <button type="button" class="go" data-to-trail>Start walking</button></div>`;
  };

  const trail = (q, rows = FA.strip.clientHeight < 1040 ? 2 : 3) => {
    const list = stepsOf(q), done = doneOf(q);
    const cell = i => { const c = Math.floor(i / rows), k = i % rows; return `grid-column:${c + 1};grid-row:${c % 2 ? rows - k : k + 1}`; };
    $('trail').innerHTML = `<div class="mast"><h2>${q.name}</h2><p><b id="walked"></b><button type="button" id="again">Clear ticks</button></p></div>
      <div class="stops" style="--rows:${rows}"><svg aria-hidden="true"></svg>${list.map((s, i) => `<div class="stop" style="${cell(i)}"><div class="way"><input class="mark" type="checkbox" id="s${i}" data-n="${i + 1}" value="${esc(s[0])}" ${done.has(s[0]) ? 'checked' : ''} aria-label="Done: ${esc(s[0])}">${s[3] ? `<em class="${s[3].toLowerCase()}">${s[3]}</em>` : ''}</div><label for="s${i}"><strong>${s[0]}</strong><small>${s[1]}</small><p>${s[2]}</p></label></div>`).join('')}
      <div class="stop end" style="${cell(list.length)}"><div class="way"><span class="cross"></span></div><label><strong>${q.reward[0]}</strong><p>${q.reward[2]}</p></label></div></div>`;
    // Long texts on a low screen: use fewer rows and grow sideways instead
    if (rows > 1 && $('trail').scrollHeight > $('trail').clientHeight + 1) return trail(q, rows - 1);
    walked(q); route();
  };
  const walked = q => { $('walked').textContent = `${count(q)} of ${stepsOf(q).length} stops done`; };

  // Dashed route through the markers, over faint map contours
  const route = () => {
    const box = document.querySelector('.stops'); if (!box) return;
    const svg = box.querySelector('svg'), b = box.getBoundingClientRect(), w = box.scrollWidth, h = box.scrollHeight;
    const pts = [...box.querySelectorAll('.way>:first-child')].map(m => { const r = m.getBoundingClientRect(); return [r.left - b.left + r.width / 2, r.top - b.top + r.height / 2]; });
    const line = pts.slice(1).map((p, i) => { const a = pts[i], v = Math.abs(p[0] - a[0]) < 4, bend = (i % 2 ? 1 : -1) * 16; return v ? `C${a[0] + bend} ${a[1] + 40} ${p[0] - bend} ${p[1] - 40} ${p[0]} ${p[1]}` : `C${a[0] + 90} ${a[1] + bend} ${p[0] - 90} ${p[1] - bend} ${p[0]} ${p[1]}`; }).join('');
    let hills = '';
    for (let k = 0; k < 9; k++) { const y = h * (k + .5) / 9; let d = ''; for (let x = -40; x <= w + 40; x += 40) d += `${d ? 'L' : 'M'}${x} ${(y + Math.sin(x / 190 + k * 1.7) * 26 + Math.sin(x / 83 + k) * 11).toFixed(1)}`; hills += d; }
    svg.setAttribute('width', w); svg.setAttribute('height', h);
    svg.innerHTML = `<path d="${hills}" fill="none" stroke="#a89f78" stroke-opacity=".38" stroke-width="1.500"/><path d="M${pts[0]}${line}" fill="none" stroke="#b4543f" stroke-width="5" stroke-dasharray="14 11" stroke-linecap="round"/>`;
  };

  const watch = q => {
    $('watch').innerHTML = `<h2>Before it goes wrong</h2><ol>${pick(q.tips).map(t => `<li>${t}</li>`).join('')}</ol><div class="proof"><h3>How sure we are</h3><p>${q.check}</p><p>${pick(q.src).map(s => `<a href="${s[1]}">${s[0]}</a>`).join(', ')}</p></div>`;
  };

  const open = (id, go) => {
    const q = FA.quests.find(x => x.id === id); if (!q) return false;
    if (q.side && q.side !== side) { side = q.side; $('side-' + side.toLowerCase()).checked = true; }
    cur = q; shelf(); plan(q); trail(q); watch(q);
    document.title = `${q.name}, questline guide`;
    if (location.hash !== '#' + id && go !== undefined) history.replaceState(null, '', '#' + id);
    requestAnimationFrame(FA.layout);
    if (go) FA.goTo(go);
    return true;
  };

  $(side === 'H' ? 'side-h' : 'side-a').checked = true;
  document.querySelectorAll('[name=side]').forEach(r => r.addEventListener('change', () => {
    side = r.value; FA.store.set('hero', { ...FA.store.get('hero', {}), side });
    open(cur.side && cur.side !== side ? FA.quests.find(q => !q.side || q.side === side).id : cur.id);
  }));
  $('cases').addEventListener('click', e => {
    const b = e.target.closest('.book'); if (!b) return;
    if (e.target.closest('[data-walk]')) return FA.goTo('plan');
    open(b.dataset.id, null); $('cases').querySelector('.book.open .spine').focus({ preventScroll: true });
    // keep the opened cover fully in view
    const s = FA.strip.getBoundingClientRect(), r = $('cases').querySelector('.book.open').getBoundingClientRect(), right = r.left + 340 - s.right + 24;
    if (right > 0) FA.move(FA.strip.scrollLeft + right); else if (r.left < s.left) FA.move(FA.strip.scrollLeft + r.left - s.left - 24);
  });
  $('plan').addEventListener('click', e => { if (e.target.closest('[data-to-trail]')) FA.goTo('trail'); });
  $('trail').addEventListener('change', e => { const d = doneOf(cur); d[e.target.checked ? 'add' : 'delete'](e.target.value); FA.store.set(key(cur), [...d]); walked(cur); });
  $('trail').addEventListener('click', e => { if (e.target.id === 'again') { FA.store.set(key(cur), []); trail(cur); } });

  // ---------- class quests ----------
  $('cq').innerHTML = FA.classes.map(c => `<section style="--c:${c.color}"><h3>${FA.icon(c.id)}${c.name}</h3><ol>${FA.classQuests[c.id].map(q => `<li><b>${q[0]}</b><strong>${q[1]}</strong><span>${q[2]}</span></li>`).join('')}</ol></section>`).join('');

  const hash = () => location.hash.slice(1);
  open(hash()) || open('sleepingbag');
  addEventListener('hashchange', () => FA.quests.some(q => q.id === hash()) && open(hash(), 'plan'));
  addEventListener('load', () => { if (FA.quests.some(q => q.id === hash())) FA.goTo('plan', false); route(); });
  document.fonts?.ready.then(() => trail(cur));
  let last = FA.strip.clientHeight;
  const size = new ResizeObserver(() => { if (FA.strip.clientHeight !== last) { last = FA.strip.clientHeight; trail(cur); } else route(); });
  size.observe(FA.strip);
}
