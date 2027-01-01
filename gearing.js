// The best gear for one character: every slot, every item this site knows, sorted by what its stats are worth for the specialization. Needs db/items.js, db/weights.js, db/quests.js, atlas.js and itemview.js.
{
  const CL = ['warrior', 'paladin', 'hunter', 'rogue', 'priest', 'shaman', 'mage', 'warlock', 'druid'], HEAL = ['paladin-holy', 'priest-discipline', 'priest-holy', 'shaman-restoration', 'druid-restoration'], TANK = ['warrior-protection', 'paladin-protection', 'druid-feral-bear'], CAST = ['priest-shadow', 'shaman-elemental', 'mage-arcane', 'mage-fire', 'mage-frost', 'warlock-affliction', 'warlock-demonology', 'warlock-destruction', 'druid-balance'];
  FA.SPECS = { warrior: ['arms', 'fury', 'protection'], paladin: ['retribution', 'protection', 'holy'], hunter: ['beast-mastery', 'marksmanship', 'survival'], rogue: ['combat', 'assassination', 'subtlety'], priest: ['shadow', 'holy', 'discipline'], shaman: ['enhancement', 'elemental', 'restoration'], mage: ['frost', 'fire', 'arcane'], warlock: ['affliction', 'demonology', 'destruction'], druid: ['feral-cat', 'feral-bear', 'balance', 'restoration'] };
  FA.specName = s => ({ 'beast-mastery': 'Beast Mastery', 'feral-cat': 'Feral, cat', 'feral-bear': 'Feral, bear' })[s] || s[0].toUpperCase() + s.slice(1);
  FA.mySpec = cls => { const s = FA.store.get('spec-' + cls, ''); return FA.SPECS[cls].includes(s) ? s : FA.SPECS[cls][0]; };

  // weights of this level: far from 60 health, mana and spirit keep you going, and spell damage is still rare on gear
  FA.worth = (spec, L) => { const w = { ...FA.weights[spec] }, t = L >= 60 ? 0 : L >= 50 ? .6 : 1, up = (k, v) => w[k] = Math.max(w[k] || 0, (w[k] || 0) + (v - (w[k] || 0)) * t), cls = spec.split('-')[0];
    if (TANK.includes(spec)) { up(0, spec === 'druid-feral-bear' ? .55 : .5); up(1, .4); up(5, .25); if (spec === 'paladin-protection') { up(3, .35); w[6] = .55; } } else if (HEAL.includes(spec)) { up(2, .35); up(3, 1.2); up(4, .9); up(6, .9); } else if (CAST.includes(spec)) { up(2, .55); up(3, .95); up(4, { priest: .8, mage: .55, warlock: .25, shaman: .35, druid: .4 }[cls] || .3); } else { up(2, .75); up(4, .25); if ('paladin hunter shaman'.includes(cls)) up(3, .45); }
    if (L < 60) for (const k of [8, 18]) w[k] = (w[k] || 0) * .5; return w; };
  // what a point of damage per second is worth: main hand, off hand, ranged slot
  const DPS = { warrior: [14, 7, 0], paladin: [14, 0, 0], hunter: [0, 0, 14], rogue: [14, 7, 0], shaman: [14, 0, 0], priest: [0, 0, 2.2], mage: [0, 0, 2.2], warlock: [0, 0, 2.2], druid: [0, 0, 0] };
  const dpsOf = (spec, L) => { const c = spec.split('-')[0], d = [...DPS[c]]; if (HEAL.includes(spec) || spec === 'shaman-elemental') d[0] = 0; if (TANK.includes(spec)) { d[0] = spec === 'paladin-protection' ? 1.2 : 4; d[1] = 0; } if (spec === 'hunter-survival') d[0] = 3; if ('priest mage warlock'.includes(c)) d[2] = L < 30 ? 3 : L < 45 ? 1.6 : L < 60 ? .7 : .2; return d; };
  // how a specialization fights: one weapon in two hands, two weapons, weapon and shield, or a caster with whatever is best
  const STYLE = { 'warrior-arms': '2', 'warrior-fury': 'd', 'warrior-protection': 's', 'paladin-holy': 'h', 'paladin-protection': 's', 'paladin-retribution': '2', 'hunter-beast-mastery': 'a', 'hunter-marksmanship': 'a', 'hunter-survival': 'a', 'rogue-assassination': 'k', 'rogue-combat': 'd', 'rogue-subtlety': 'k', 'shaman-enhancement': '2', 'shaman-elemental': 'h', 'shaman-restoration': 'h', 'druid-feral-cat': 'f', 'druid-feral-bear': 'f' };
  FA.gearStyle = (spec, L) => { const s = STYLE[spec] || 'c'; return spec === 'warrior-fury' && L < 20 ? '2' : spec === 'rogue-subtlety' && L < 58 ? 'd' : s; };
  // effects without a number still count a little, so they stay in sight
  const extra = (r, L) => !r[8] ? 0 : /chance|extra attack|when struck/i.test(r[8]) ? (r[9] ? 9 + L / 3 : 5 + L / 8) : /^Use:|\. ?Use:/.test(r[8]) ? 3 + L / 12 : 2;
  FA.score = (r, w) => { let v = 0; const a = r[7]; if (a) for (let i = 0; i < a.length; i += 2) v += (w[a[i]] || 0) * a[i + 1]; return v; };

  // ---------- can this character get it now? ----------
  const RAID = 'r', D = {}; const dun = id => D[id] ??= FA.dungeons.find(d => d.id === id);
  // kinds: q quest, d dungeon, s shop, c crafted, a auction house or luck, m one creature, f faction, p honor, r raid
  FA.getNow = (r, m, early = 0) => { const out = [], L = m.lvl + early, soon = (r[4] > 1 ? r[4] : r[14] - 5) > L; for (const w of r[12]) { if (soon && w[0] !== 'q') continue; switch (w[0]) {
    case 'q': { const q = FA.q(w[1]); if (q && !q.later && FA.qfits(q, m) && q.r <= L && (!q.l || q.l <= L + 3)) out.push(['q', w, q]); break; }
    case 'd': { const d = dun(w[1]); if (d && d.lo <= L) out.push(['d', w, d]); break; }
    case 'c': if (r[11] !== 1 || m.p1 === w[1] || m.p2 === w[1]) out.push(['c', w]); break;
    case 's': out.push(['s', w]); break; case 'm': if ((w[6] || r[4]) <= L + 2) out.push(['m', w]); break;
    case 'f': if (L >= 40 || r[4] >= 40) out.push(['f', w]); break; case 'p': if (!w[3] || w[3] === m.side) out.push(['p', w]); break; case RAID: if (L >= 60) out.push(['r', w]); break;
    case 't': if (!/raid that is not open/.test(w[1])) out.push(['a', w]); break; } }
    return out; };

  // what one item is worth for this character, 0 when they cannot use it
  FA.itemValue = (r, m, spec = `${m.cls}-${FA.mySpec(m.cls)}`) => { const T = FA.itemTools(), L = Math.max(m.lvl, r[4]), st = FA.gearStyle(spec, L), d = dpsOf(spec, L); if (r[5] < 0 || r[5] > 18 || !T.wears(r, { ...m, lvl: L })) return 0; const w = r[9] ? r[9][0] : 0, s = r[5], two = s === 12, hand = s === 13 || s === 14, off = s === 15; if (two && 'sdk'.includes(st) || hand && '2f'.includes(st) || off && '2fdka'.includes(st) || off && r[6] === 5 && !'sh'.includes(st)) return 0; return FA.score(r, FA.worth(spec, L)) + extra(r, L) * .5 + w * (two || hand ? d[0] : s === 16 || s === 18 ? d[2] : 0); };

  // ---------- all slots ----------
  const SLOT = [['Head', [0]], ['Neck', [1]], ['Shoulder', [2]], ['Back', [3]], ['Chest', [4]], ['Wrist', [5]], ['Hands', [6]], ['Waist', [7]], ['Legs', [8]], ['Feet', [9]], ['Ring', [10], 2], ['Trinket', [11], 2]];
  FA.bestGear = (m, spec = `${m.cls}-${FA.mySpec(m.cls)}`, { kinds = null, n = 14, early = 0 } = {}) => {
    const T = FA.itemTools(), L = m.lvl, w = FA.worth(spec, L), dps = dpsOf(spec, L), st = FA.gearStyle(spec, L), c = CL.indexOf(m.cls), pick = new Map(FA.levelGear?.[spec]?.filter(x => x[2] <= L + 1 && x[3] >= L).map(x => [x[0], x]) || []), top = { warrior: 4, paladin: 4, hunter: 3, shaman: 3, rogue: 2, druid: 2 }[m.cls] || 1, arm = top > 2 && L < 40 ? top - 1 : top;
    // one point of the main stat, to put effects on the same scale as stats
    const unit = CAST.includes(spec) || HEAL.includes(spec) ? .5 : TANK.includes(spec) ? .5 : 1, all = []; for (const r of T.DB) { if (r[5] < 0 || r[5] > 18 || r[2] < 1 || r[4] > L || r[10] && !r[10].includes(c) || !T.wears(r, m)) continue; const how = FA.getNow(r, m, early); if (!how.length) continue; const use = kinds ? how.filter(h => kinds.includes(h[0])) : how; if (!use.length) continue; all.push({ r, how: use, s: FA.score(r, w) + extra(r, L) * unit, pick: pick.has(r[0]) }); }
    const by = i => all.filter(x => i.includes(x.r[5])), sort = l => l.filter(x => x.v > 0).map(x => ({ ...x, v: x.pick ? x.v * 1.05 : x.v })).sort((a, b) => b.v - a.v || b.r[2] - a.r[2] || b.r[14] - a.r[14]), out = [], put = (name, l, k = 1) => out.push({ n: name, k, l: sort(l).slice(0, n) });
    for (const [n, i, k] of SLOT) put(n, by(i).map(x => ({ ...x, v: x.s + (n === 'Trinket' && x.r[8] ? (4 + L / 6) * unit : 0) })).filter(x => ![0, 2, 4, 5, 6, 7, 8, 9].includes(i[0]) || x.r[6] === arm || x.r[6] <= arm), k);
    const W = x => x.r[9] ? x.r[9][0] : 0, two = by([12]).map(x => ({ ...x, v: x.s + W(x) * dps[0] })), knife = x => st !== 'k' || x.r[6] === 9, main = by([13, 14]).filter(knife).map(x => ({ ...x, v: x.s + W(x) * dps[0] })), off = by(st === 'd' || st === 'k' ? [14, 15] : [15]).filter(x => x.r[6] !== 5 || 'sh'.includes(st)).filter(x => !(st === 'd' || st === 'k') || W(x)).filter(knife).map(x => ({ ...x, v: x.s + W(x) * dps[1] + (st === 's' && x.r[6] === 5 ? 6 : 0) }));
    if ('2f'.includes(st)) put('Weapon', two); else if (st === 's') { put('Main hand', main); put('Shield', off.filter(x => x.r[6] === 5)); } else if ('dk'.includes(st)) { put('Main hand', main); put('Off hand', off); } else { const a = sort(two)[0], b = sort(main)[0], d = sort(off)[0], pair = (b?.v || 0) + (d?.v || 0); if (a && a.v >= pair) put('Weapon', two); else { put('Main hand', main); if (d) put('Off hand', off); if (a) put('Or a staff or two-hander', two); } }
    put({ hunter: 'Ranged', warrior: 'Ranged', rogue: 'Ranged', priest: 'Wand', mage: 'Wand', warlock: 'Wand' }[m.cls] || 'Relic', by([16, 17, 18]).map(x => ({ ...x, v: x.s + W(x) * dps[2] + (x.r[5] === 17 ? 2 + x.r[14] / 20 : 0) + (m.cls === 'warrior' || m.cls === 'rogue' ? W(x) * .1 : 0) })));
    return { spec, slots: out.filter(x => x.l.length), w };
  };
}
