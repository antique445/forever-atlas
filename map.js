// Home: the map of your level and the level picker.
{
  const { dungeons, classes } = FA, Z = FA.zinfo, $ = id => document.getElementById(id);

  // ---------- both continents, the real maps ----------
  $('chart').innerHTML = FA.twoMaps({ over: FA.twoDoors(), label: 'Map of Azeroth with zones and dungeons for the chosen level' });
  const fits = (z, m) => Z[z].hi && Z[z].lo <= m.lvl && m.lvl <= Z[z].hi && (!Z[z].s || Z[z].s === m.side);
  const world = m => {
    const L = m.lvl, near = x => Math.abs((x.lo + x.hi) / 2 - L), zs = Object.keys(Z).filter(z => fits(z, m)).sort((a, b) => near(Z[a]) - near(Z[b])), ds = dungeons.filter(d => d.lo <= L && L <= d.hi).sort((a, b) => near(a) - near(b)).slice(0, 5);
    document.querySelectorAll('#chart .mz,#chart .mzn').forEach(n => n.classList.toggle('on', zs.includes(n.dataset.zone)));
    document.querySelectorAll('#chart .mdoor').forEach(n => n.classList.toggle('on', n.dataset.lv.split(',').some(r => { const [a, b] = r.split('-').map(Number); return a <= L && L <= b; })));
    $('wlist').innerHTML = `<h3>Zones</h3><ul>${zs.slice(0, 7).map(z => `<li><button type="button" data-w="${z}">${Z[z].n}<small>${Z[z].lo}–${Z[z].hi}</small></button></li>`).join('')}</ul>${ds.length ? `<h3>Dungeons</h3><ul>${ds.map(d => `<li><a href="${d.page}">${d.name}<small>${d.lo}–${d.hi}</small></a></li>`).join('')}</ul>` : ''}`;
  };
  document.querySelector('[data-map]').addEventListener('click', e => { if (e.ctrlKey || e.metaKey) return; e.preventDefault(); FA.openMap(); });
  $('map').addEventListener('click', e => { const z = e.target.closest('[data-w]')?.dataset.w || e.target.closest('.mz')?.dataset.zone; if (z) FA.openMap(z); else if (e.target.closest('#wbig')) FA.openMap('world'); });
  $('wlist').addEventListener('pointerover', e => { const z = e.target.closest('[data-w]')?.dataset.w; document.querySelectorAll('#chart .mz').forEach(n => n.classList.toggle('hot', n.dataset.zone === z)); });
  $('wlist').addEventListener('pointerleave', () => document.querySelectorAll('#chart .hot').forEach(n => n.classList.remove('hot')));

  // ---------- picker ----------
  const saved = FA.store.get('hero', {});
  const me = { cls: saved.cls || 'paladin', side: saved.side || 'A', lvl: saved.lvl || 28 };
  $('cls').innerHTML = classes.map(c => `<label style="--c:${c.color}" title="${c.name}"><input type="radio" name="cls" id="c-${c.id}" value="${c.id}" ${c.id === me.cls ? 'checked' : ''}><span>${FA.crest(c.id, 46)}<b>${c.name}</b></span></label>`).join('');
  $(me.side === 'A' ? 'side-a' : 'side-h').checked = true;
  $('lvl').value = me.lvl;

  const draw = () => {
    FA.setClass(me.cls);
    const L = me.lvl;
    world(me);
    $('lvl').style.setProperty('--p', (L - 1) / 59 * 100 + '%');
    document.querySelectorAll('.lvl').forEach(e => e.textContent = L);
    FA.store.set('hero', { ...FA.store.get('hero', {}), ...me }); FA.stage(me); FA.today(me); FA.road(me); FA.you();
  };
  const set = n => { me.lvl = Math.min(60, Math.max(1, n)); $('lvl').value = me.lvl; draw(); };
  $('lvl').addEventListener('input', e => set(+e.target.value));
  $('less').addEventListener('click', () => set(me.lvl - 1));
  $('more').addEventListener('click', () => set(me.lvl + 1));
  $('cls').addEventListener('change', e => { me.cls = e.target.value; FA.store.set('spec', me.cls); draw(); });
  document.querySelectorAll('[name=side]').forEach(r => r.addEventListener('change', () => { me.side = r.value; draw(); }));
  draw();
}
