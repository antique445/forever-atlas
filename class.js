// One page for all nine classes and 28 specializations. The address says which: class.html#warrior-fury
{
  const $ = id => document.getElementById(id);
  const SPECS = Object.keys(FA.know).flatMap(c => Object.keys(FA.know[c].specs).map(s => `${c}-${s}`));
  const LABEL = { 'beast-mastery': 'Beast Mastery', 'feral-cat': 'Feral cat', 'feral-bear': 'Feral bear' };
  const cap = s => LABEL[s] || s[0].toUpperCase() + s.slice(1);
  const PANELS = ['over', 'gear', 'play', 'prepare', 'talents', 'farm', 'level', 'about'];
  const Q = ['', '', 'uncommon', 'rare', 'epic'];
  const FACE = { 'warrior-arms': 'ability_warrior_savageblow', 'warrior-fury': 'ability_warrior_innerrage', 'warrior-protection': 'ability_warrior_defensivestance', 'paladin-holy': 'spell_holy_holybolt', 'paladin-protection': 'spell_holy_devotionaura', 'paladin-retribution': 'spell_holy_auraoflight', 'hunter-beast-mastery': 'ability_hunter_beasttaming', 'hunter-marksmanship': 'ability_marksmanship', 'hunter-survival': 'ability_hunter_swiftstrike', 'rogue-assassination': 'ability_rogue_eviscerate', 'rogue-combat': 'ability_backstab', 'rogue-subtlety': 'ability_stealth', 'priest-discipline': 'spell_holy_powerwordshield', 'priest-holy': 'spell_holy_flashheal', 'priest-shadow': 'spell_shadow_shadowwordpain', 'shaman-elemental': 'spell_nature_lightning', 'shaman-enhancement': 'spell_nature_lightningshield', 'shaman-restoration': 'spell_nature_magicimmunity', 'mage-arcane': 'spell_holy_magicalsentry', 'mage-fire': 'spell_fire_firebolt02', 'mage-frost': 'spell_frost_frostbolt02', 'warlock-affliction': 'spell_shadow_deathcoil', 'warlock-demonology': 'spell_shadow_metamorphosis', 'warlock-destruction': 'spell_shadow_rainoffire', 'druid-balance': 'spell_nature_starfall', 'druid-feral-cat': 'ability_druid_catform', 'druid-feral-bear': 'ability_racial_bearform', 'druid-restoration': 'spell_nature_healingtouch' };
  const icon = n => `https://wow.zamimg.com/images/wow/icons/large/${n}.jpg`;
  const pic = (n, s) => `<img src="${icon(n)}" alt="" width="${s}" height="${s}" loading="lazy">`;
  const wh = id => `https://www.wowhead.com/forever/item=${id}`;
  let spec = null, kind = FA.store.get('gear-kind', ''), side = FA.store.get('hero', {}).side || 'A', slot = 'Head', mode = 0, place = 0;
  if (kind === 'w') kind = '';

  const item = id => { const [n, q, ic, lvl, st, fx, wp, src, k, sd, ch, mat] = FA.items[id]; return { id, n, q, ic, lvl, st, fx, wp, src, k, sd, ch, mat }; };
  const own = () => new Set(FA.store.get('own-' + spec, []));
  const mineOnly = i => !i.sd || i.sd === side;
  const slotList = s => (FA.gear[spec][s] || []).map(x => ({ ...item(x[0]), lists: x[1], first: x[2] })).filter(i => (!kind || i.k === kind) && mineOnly(i));
  const table = rows => `<table class="plain"><tbody>${rows.map(r => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</tbody></table>`;

  // ---------- first look: the hero in their land ----------
  const over = (cls, s, k) => {
    const c = FA.classes.find(x => x.id === cls);
    $('over').innerHTML = `<div class="scenic"><svg viewBox="0 0 900 900" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${c.name}">${FA.heroScene(cls)}</svg><p class="cap"><strong>${c.name}</strong>${cap(s)}. The guide is to the right.</p></div>
      <div class="intro"><nav class="faces" aria-label="Class">${FA.classes.map(x => `<a href="#${x.id}" title="${x.name}" style="--c:${x.color}" ${x.id === cls ? 'aria-current="true"' : ''}><svg viewBox="-125 -690 250 250" aria-hidden="true">${FA.hero(x.id)}</svg><span class="sr">${x.name}</span></a>`).join('')}</nav>
        <h1>${c.name}</h1>
        <nav class="speccards" aria-label="Specialization">${Object.entries(FA.know[cls].specs).map(([x, y]) => `<a href="#${cls}-${x}" ${x === s ? 'aria-current="true"' : ''}>${pic(FACE[`${cls}-${x}`], 56)}<strong>${cap(x)}</strong><small>${y.role}</small></a>`).join('')}</nav>
        <p class="how">${k.how}</p>
        <div class="gb"><ul class="yes">${k.good.map(x => `<li>${x}</li>`).join('')}</ul><ul class="no">${k.bad.map(x => `<li>${x}</li>`).join('')}</ul></div>
        <p class="jumps"><a class="go" href="#gear">See the gear</a><a class="go ghost" href="#play">What to press</a></p></div>`;
  };

  // ---------- gear: the character window from the game ----------
  const LEFT = ['Head', 'Neck', 'Shoulder', 'Back', 'Chest', 'Wrist', 'Hands'], RIGHT = ['Waist', 'Legs', 'Feet', 'Ring', 'Ring', 'Trinket', 'Trinket'], ARMS = ['Two-hand', 'Main hand', 'Off hand', 'Ranged', 'Relic'];
  const doll = () => {
    const seen = {}, mine = own(), cls = spec.split('-')[0];
    const cell = s => {
      if (!FA.gear[spec][s]) return '';
      const n = seen[s] = (seen[s] ?? -1) + 1, i = slotList(s)[n];
      return `<button type="button" class="cell ${i ? 'rq' + i.q : 'empty'} ${s === slot && !n ? 'on' : ''}" data-slot="${s}">${i ? pic(i.ic, 52) : '<i></i>'}<span><small>${s}</small><b class="${i ? Q[i.q] : ''}">${i ? i.n : 'Nothing here'}</b></span>${i && mine.has(i.id) ? '<em title="You have it">✓</em>' : ''}</button>`;
    };
    const best = Object.keys(FA.gear[spec]).map(s => slotList(s)[0]).filter(Boolean), have = best.filter(i => mine.has(i.id)).length;
    $('doll').innerHTML = `<div class="cells">${LEFT.map(cell).join('')}</div>
      <figure><svg viewBox="-290 -800 580 850" role="img" aria-label="Your character"><ellipse cx="0" cy="6" rx="240" ry="34" fill="#000" opacity=".25"/>${FA.hero(cls)}</svg><figcaption><b>${have} of ${best.length}</b> best items<i><u style="width:${have / best.length * 100}%"></u></i></figcaption></figure>
      <div class="cells rightside">${RIGHT.map(cell).join('')}</div><div class="arms">${ARMS.map(cell).join('')}</div>`;
  };
  const picked = () => {
    const b = FA.build[spec], L = slotList(slot), mine = own(), en = b.en[slot] || (/Two-hand|Main hand/.test(slot) ? b.en.Weapon : '');
    const row = (i, n) => `<li class="${n ? '' : 'top'} rq${i.q}">${pic(i.ic, n ? 42 : 64)}<div><a href="${wh(i.id)}" class="${Q[i.q]}">${i.n}</a><p class="st">${[i.wp, i.st].filter(Boolean).join(', ')}</p>${i.fx && !n ? `<p class="fx">${i.fx.replace(/^Equip: /, '')}</p>` : ''}<p class="src">${i.src}${i.ch ? `, ${i.ch}%` : ''}${i.sd ? `. ${i.sd === 'A' ? 'Alliance' : 'Horde'} only` : ''}</p></div>
      <label title="I have this"><input class="check" type="checkbox" value="${i.id}" ${mine.has(i.id) ? 'checked' : ''}><span class="sr">I have ${i.n}</span></label></li>`;
    $('picked').innerHTML = `<header><h2>${slot}</h2>${en ? `<p>Enchant: <b>${en}</b></p>` : ''}</header>${L.length ? `<ol>${row(L[0], 0)}</ol>${L[1] ? `<h3>Also good</h3><ol class="rest">${L.slice(1, 6).map((i, n) => row(i, n + 1)).join('')}</ol>` : ''}` : '<p class="key">Nothing for this filter. Try All.</p>'}`;
  };
  const gear = () => { if (!FA.gear[spec][slot]) slot = 'Head'; doll(); picked(); };

  // ---------- how to play ----------
  // Spell icon and Wowhead tooltip, found by name; combined names use their first known part
  const find = n => { const l = n.toLowerCase(); if (FA.spells[l]) return FA.spells[l]; for (const p of l.split(/ with | and | or |, /)) if (FA.spells[p.trim()]) return FA.spells[p.trim()]; };
  const blank = s => `<i class="blank" style="width:${s}px;height:${s}px"></i>`;
  const spellPic = (n, s) => { const f = find(n); return f ? `<a href="https://www.wowhead.com/forever/spell=${f[0]}" aria-label="${n}">${pic(f[1], s)}</a>` : pic(FACE[spec], s); };
  const spell = (n, size, other) => { const s = find(n) || find(n.replace(/^(Improved|Greater|Master of) /, '')); if (!s && other) return `<span class="sp">${pic(other, size).replace('<img', '<img class="dull"')}${n}</span>`; return s ? `<a class="sp" href="https://www.wowhead.com/forever/spell=${s[0]}">${pic(s[1], size)}${n}</a>` : `<span class="sp">${blank(size)}${n}</span>`; };
  const play = k => {
    const tabs = [['One enemy', k.prio], ...(k.aoe ? [['Groups', k.aoe]] : []), ...(k.open ? [['Before the pull', k.open]] : [])];
    if (mode >= tabs.length) mode = 0;
    const [name, rows] = tabs[mode];
    $('play').innerHTML = `<div class="press"><header><h2>What to press</h2>${tabs.length > 1 ? `<div class="seg" role="group" aria-label="Situation">${tabs.map((t, i) => `<label><input type="radio" name="mode" value="${i}" ${i === mode ? 'checked' : ''}><span>${t[0]}</span></label>`).join('')}</div>` : ''}</header>
        <p>${name === 'Before the pull' ? 'Do this in order, then start.' : 'Start at number 1. Use the first one that is ready, then look again.'}</p>
        <ol class="bar ${name === 'Before the pull' ? 'words' : ''}">${rows.map((r, i) => typeof r === 'string' ? `<li><b class="no">${i + 1}</b><div><p>${r}</p></div></li>` : `<li><b class="no">${i + 1}</b>${spellPic(r[0], 88)}<div><strong>${r[0]}</strong><p>${r[1]}</p></div></li>`).join('')}</ol></div>
      <div class="oops"><h2>Do not do this</h2><ul>${k.tips.map(x => `<li>${x}</li>`).join('')}</ul><svg viewBox="-250 -800 500 520" aria-hidden="true">${FA.hero(spec.split('-')[0])}</svg></div>`;
  };

  // ---------- stats, enchants, consumables ----------
  const prepare = (k, b) => {
    const top = b.ep.length ? Math.max(...b.ep.map(e => e[1])) : 0;
    $('prepare').innerHTML = `<div class="w1"><h2>Stats to look for</h2><ol class="chain">${k.stats.map(x => `<li>${x}</li>`).join('')}</ol>
        ${b.ep.length ? `<h3>What each stat is worth</h3><table class="ep"><tbody>${b.ep.slice(0, 7).map(e => `<tr><th scope="row">${e[0]}</th><td><i style="width:${Math.max(2, e[1] / top * 100)}%"></i></td><td>${e[1]}</td><td>per ${e[2] || 'point'}</td></tr>`).join('')}</tbody></table>` : ''}
        ${b.cap ? `<p class="tipbox">Hit cap: ${b.cap.replace(/^(\d+% hit).*from talents, so about (\d+%).*$/, '$1, about $2 of it from gear')}.</p>` : ''}</div>
      <div class="w2"><h2>Enchants</h2>${table(Object.entries(b.en))}</div>
      <div class="w2"><h2>Take with you</h2>${table(k.use)}</div>`;
  };

  // A talent whose own picture we do not know gets the picture of its tree
  const treeIcon = t => { const cls = spec.split('-')[0], k = Object.keys(FACE).find(x => x === `${cls}-${t.toLowerCase().replace(/ /g, '-')}`) || Object.keys(FACE).find(x => x.startsWith(`${cls}-${t.toLowerCase().split(' ')[0]}`)); return FACE[k] || FACE[spec]; };
  const talents = b => {
    $('talents').innerHTML = `<div class="wtal"><h2>Talents ${b.split || ''}</h2><p class="key">${b.tal.length ? 'A safe build for level 60.' : 'We have no point-by-point build we trust for this healer yet. Go deep into the healing tree and take every mana talent.'}</p>
      <div class="trees">${b.tal.map(t => `<section><h3>${t[0]}<b>${t[1]}</b></h3><ul>${t[2].split(', ').map(x => { const m = x.match(/^(.+) (\d)\/(\d)$/); return m ? `<li>${spell(m[1], 34, treeIcon(t[0]))}<b>${m[2]}/${m[3]}</b></li>` : ''; }).join('')}</ul></section>`).join('')}</div></div>`;
  };

  // ---------- where to farm: pick a place, see its items ----------
  const RE = /(Blackrock Spire|Blackrock Depths|Dire Maul|Stratholme|Scholomance|Blackmaw Hold|Shaper's Terrace|Alcaz Prison|Maraudon|Sunken Temple|Zul'Farrak|Uldaman|Krol'dok Stronghold)/;
  const farm = () => {
    const by = {}, other = { c: ['Crafted', []], v: ['Vendors', []], q: ['Quests', []], w: ['World drops', []] };
    for (const [s, l] of Object.entries(FA.gear[spec])) l.map(x => item(x[0])).filter(mineOnly).slice(0, 3).forEach((i, n) => {
      const d = i.k === 'd' && i.src.match(RE); if (d) (by[d[1]] ??= []).push([s, i, n]); else if (other[i.k]) other[i.k][1].push([s, i, n]);
    });
    const D = [...Object.entries(by).sort((a, b) => b[1].length - a[1].length), ...Object.values(other).filter(x => x[1].length)], most = Math.max(...D.map(d => d[1].length));
    if (place >= D.length) place = 0;
    const [name, list] = D[place], dun = FA.dungeons.find(d => d.name === name || d.name.startsWith(name + ':')) || { 'Blackrock Spire': { id: 'lbrs' } }[name];
    $('farm').innerHTML = `<div class="w1"><h2>Where your upgrades are</h2><p class="key">Counts every item in your top three. Pick a place.</p><ul class="placelist">${D.map(([n, l], i) => `<li><button type="button" data-place="${i}" aria-pressed="${i === place}"><span>${n}</span><i><u style="width:${l.length / most * 100}%"></u></i><b>${l.length}</b></button></li>`).join('')}</ul></div>
      <div class="w3"><h2>${name}</h2>${dun ? `<p><a href="dungeon.html#${dun.id}">Open the dungeon guide</a></p>` : ''}<ul class="spoils">${list.sort((a, b) => a[2] - b[2]).map(([s, i, n]) => `<li>${pic(i.ic, 44)}<div><a href="${wh(i.id)}" class="${Q[i.q]}">${i.n}</a><p>${s}, ${['best', 'second', 'third'][n]}${dun ? `. ${i.src.replace(/, [^,]+$/, '')}` : i.k !== 'w' ? `. ${i.src.replace(/^(Vendor|Quest): /, '')}` : ''}</p></div></li>`).join('')}</ul></div>`;
  };

  // ---------- leveling: a road with stops ----------
  const level = (cls, k) => {
    const l = k.level, qs = FA.classQuests[cls] || [];
    $('level').innerHTML = `<div class="trackp"><h2>Leveling</h2><p class="how"><b>${l.spec}.</b> ${l.why}</p><ol class="track">${l.steps.map(s => `<li><b>${s[0]}</b>${spellPic(s[1], 56)}<strong>${s[1]}</strong><p>${s[2]}</p></li>`).join('')}</ol>
        <h3>Talents in this order</h3><ol class="stairs2">${l.order.map(x => `<li>${x}</li>`).join('')}</ol></div>
      <div class="w2 swap"><h2>Class quests</h2><ul class="cqlist">${qs.map(q => `<li><b>${q[0]}</b><div><strong>${q[1]}</strong><p>${q[2]}</p></div></li>`).join('')}</ul></div>
      <div class="w2"><h2>Race</h2><ul class="cqlist race">${k.races.map(r => `<li><div><strong>${r[0]}</strong><p>${r[1]}</p></div></li>`).join('')}</ul></div>
      <div class="w2 swap"><h2>Professions</h2><p>${k.prof}</p><p><a href="crafting.html">All professions</a></p></div>`;
  };

  const open = (id, go) => {
    if (FA.know[id]) id = `${id}-${FA.store.get('spec-' + id, Object.keys(FA.know[id].specs)[0])}`;
    if (!SPECS.includes(id)) return false;
    if (id !== spec) { mode = 0; place = 0; }
    spec = id; const cls = id.split('-')[0], s = id.slice(cls.length + 1), k = FA.know[cls], b = FA.build[id];
    FA.store.set('spec-' + cls, s); FA.store.set('spec', id); FA.setClass(cls);
    document.title = `${cap(s)} ${FA.classes.find(x => x.id === cls).name} guide`;
    over(cls, s, k.specs[s]); gear(); play(k.specs[s]); prepare(k.specs[s], b); talents(b); farm(); level(cls, k);
    $('upd').textContent = k.specs[s].upd;
    requestAnimationFrame(FA.layout); if (go) FA.goTo(go, false);
    return true;
  };

  $(side === 'H' ? 'side-h' : 'side-a').checked = true;
  document.querySelectorAll('[name=side]').forEach(r => r.addEventListener('change', () => { side = r.value; FA.store.set('hero', { ...FA.store.get('hero', {}), side }); open(spec); }));
  document.querySelectorAll('[name=kind]').forEach(r => { r.checked = r.value === kind; r.addEventListener('change', () => { kind = r.value; FA.store.set('gear-kind', kind); gear(); }); });
  $('doll').addEventListener('click', e => {
    const b = e.target.closest('[data-slot]'); if (!b) return; slot = b.dataset.slot; gear();
    const p = $('picked').getBoundingClientRect(), v = FA.strip.getBoundingClientRect(); if (p.right > v.right + 40) FA.goTo('picked');
  });
  $('picked').addEventListener('change', e => { const o = own(), v = +e.target.value; o[e.target.checked ? 'add' : 'delete'](v); FA.store.set('own-' + spec, [...o]); doll(); });
  $('play').addEventListener('change', e => { if (e.target.name !== 'mode') return; mode = +e.target.value; play(FA.know[spec.split('-')[0]].specs[spec.slice(spec.indexOf('-') + 1)]); requestAnimationFrame(FA.layout); });
  $('farm').addEventListener('click', e => { const b = e.target.closest('[data-place]'); if (!b) return; place = +b.dataset.place; farm(); const p = document.querySelector('#farm .w3').getBoundingClientRect(); if (p.right > FA.strip.getBoundingClientRect().right + 40) FA.move(FA.strip.scrollLeft + p.left - FA.strip.getBoundingClientRect().left - 20); });
  $('over').addEventListener('click', e => { const a = e.target.closest('.faces a,.speccards a'); if (!a) return; e.preventDefault(); const id = a.hash.slice(1); open(id); history.replaceState(null, '', '#' + spec); });

  const h = () => location.hash.slice(1), last = FA.store.get('spec', FA.store.get('hero', {}).cls || 'paladin-retribution');
  open(h()) || open(last) || open('paladin-retribution');
  addEventListener('hashchange', () => PANELS.includes(h()) || open(h(), 'over'));
}
