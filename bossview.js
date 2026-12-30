// Bosses one at a time: names on the left, what to do in the middle, drops on the right. Used by dungeons and raids.
{
  const Q = ['poor', 'common', 'uncommon', 'rare', 'epic', 'legendary'];
  const WEAR = { warrior: ['Mail', 'Plate'], paladin: ['Mail', 'Plate'], hunter: ['Leather', 'Mail'], shaman: ['Leather', 'Mail'], rogue: ['Leather'], druid: ['Leather'], priest: ['Cloth'], mage: ['Cloth'], warlock: ['Cloth'] };
  const pic = (n, s) => `<img src="https://wow.zamimg.com/images/wow/icons/large/${n}.jpg" width="${s}" height="${s}" alt="" loading="lazy">`;
  FA.em = t => t.replace(/\*([^*]+)\*/g, '<b class="ab">$1</b>');

  // list: [{ n: name, tag, body: html, drops: [ids] }], items: id => [name, quality, icon, level, stats, effect, weapon, slot, material]
  FA.bossView = ({ el, title, list, items, extra, art, level = 'level' }) => {
    let at = 0, filter = FA.store.get('loot', '');
    const cls = FA.store.get('hero', {}).cls || 'paladin', name = FA.classes.find(c => c.id === cls).name;
    const fits = o => !filter || (filter === 'me' ? WEAR[cls].includes(o[8]) || (!o[8] || o[8] === 'Shield') : filter === 'w' ? !!o[6] : /^(Ring|Neck|Trinket|Back)/.test(o[7]));
    const drops = b => (b.drops || []).map(id => [id, items[id]]).filter(x => x[1]);
    const card = ([id, o]) => { const [n, q, ic, lvl, st, fx, wp, slot, mat] = o; return `<li class="rq${q}">${pic(ic, 46)}<div><a class="${Q[q]}" href="https://www.wowhead.com/forever/item=${id}">${n}</a><p>${[slot, mat && mat.toLowerCase(), lvl && slot !== 'Recipe' ? `${level} ${lvl}` : ''].filter(Boolean).join(', ')}</p>${wp || st ? `<p class="st">${[wp, st].filter(Boolean).join(', ')}</p>` : ''}${fx ? `<p class="fx">${fx.replace(/^Equip: /, '')}</p>` : ''}${extra ? extra(o) : ''}</div></li>`; };
    const draw = () => {
      const b = list[at], all = drops(b), show = all.filter(x => fits(x[1])).sort((x, y) => y[1][1] - x[1][1]);
      const keep = el.querySelector('.blist ol')?.scrollTop || 0;
      el.innerHTML = `<div class="blist"><svg viewBox="${art[0]}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${art[1]}</svg><h2>${title}</h2><ol>${list.map((x, i) => `<li><button type="button" data-i="${i}" ${i === at ? 'aria-current="true"' : ''}><b>${x.num ?? i + 1}</b><span>${x.n}</span>${x.tag ? `<em>${x.tag}</em>` : ''}</button></li>`).join('')}</ol></div>
        <div class="bmain"><header><button type="button" class="step" data-go="-1" aria-label="Previous boss" ${at ? '' : 'disabled'}>‹</button><span>${b.num !== '' ? `Boss ${at + 1} of ${list.filter(x => x.num !== '').length}` : 'Other loot'}</span><button type="button" class="step" data-go="1" aria-label="Next boss" ${at < list.length - 1 ? '' : 'disabled'}>›</button></header>
          <h2>${b.n}</h2>${b.body}</div>
        <div class="bdrops"><header><h2>Drops</h2>${all.length ? `<div class="seg" role="group" aria-label="Show drops">${[['', 'All'], ['me', `Fits a ${name.toLowerCase()}`], ['w', 'Weapons'], ['j', 'Jewelry']].map(([v, t]) => `<label><input type="radio" name="loot" value="${v}" ${v === filter ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>` : ''}</header>
          ${show.length ? `<ul class="dgrid">${show.map(card).join('')}</ul>` : `<p class="key">${all.length ? 'Nothing here with this filter.' : 'No drops are listed for this one.'}</p>`}</div>`;
      el.querySelector('.blist ol').scrollTop = keep;
    };
    el.onclick = e => { const b = e.target.closest('[data-i]'), g = e.target.closest('[data-go]'); if (!b && !g) return; at = b ? +b.dataset.i : at + +g.dataset.go; draw(); FA.layout(); if (b) { const m = el.querySelector('.bmain').getBoundingClientRect(), v = FA.strip.getBoundingClientRect(); if (m.right > v.right + 60) FA.move(FA.strip.scrollLeft + m.left - v.left); } };
    el.onchange = e => { if (e.target.name === 'loot') { filter = e.target.value; FA.store.set('loot', filter); draw(); FA.layout(); } else if (e.target.name === 'role') draw(); };
    draw();
    return { draw, show: i => { at = i; draw(); } };
  };
}
