// The way to 60: walks through the quests of every zone in the head and finds a good order of zones for one character. Used by levels.js and plan.js.
// Needs data.js, zones-info.js, atlas.js, db/quests.js, db/dunquests.js and db/pathq.js.
{
  const Z = FA.zinfo, START = ['elwynn', 'dunmorogh', 'teldrassil', 'durotar', 'mulgore', 'tirisfal', 'zephras'];
  // the zone where the work of a quest is: cities send you out, so their quests belong to the zone outside
  const homes = new Map(), home = q => { if (homes.has(q.id)) return homes.get(q.id); const ok = z => z && Z[z] && Z[z].hi > 0, s = q.st.filter(p => p.length > 3).map(FA.zof), w = q.ar.map(a => FA.qzones[a[0]]).find(ok), e = q.en && q.en.length > 3 ? FA.zof(q.en) : ''; const z = s.find(ok) || w || (ok(e) ? e : ''); homes.set(q.id, z); return z; };
  FA.qhome = home;
  // experience for one enemy of this level: the rule of Classic, Forever pays the same for normal enemies
  const mobXp = (L, ml) => { const b = 45 + 5 * L, d = ml - L; return d >= 0 ? b * (1 + .05 * Math.min(4, d)) : d > -(L < 10 ? 5 : L < 20 ? 6 : L < 30 ? 7 : L < 40 ? 8 : 10) ? b * (1 + d * .1) : 0; };
  const LEAD = 2, KEEP = 6, MORE = 1.25; // quests up to two levels above you, until six below, and some enemies stand in the way

  FA.makePath = (m, { from = '', group = false, skip = [], dun = false } = {}) => {
    const no = new Set(skip), done = new Set(), byZ = {}; let L = m.lvl, xp = 0;
    const mine = FA.qall().filter(q => FA.qfits(q, m) && !q.later && !q.race && q.xp > 0 && !FA.isDone(q.id));
    for (const q of mine) { if (FA.qdungeon(q.id)) continue; const z = home(q); if (!z || Z[z].s && Z[z].s !== m.side) continue; if (!group && FA.pathq[q.id] < 0) continue; (byZ[z] ??= []).push(q); }
    const ready = (q, got) => q.ch.every(i => { const b = FA.q(i); return !b || !FA.qfits(b, m) || FA.isDone(i) || got.has(i); });
    const earn = (q, lv) => { const k = Math.abs(FA.pathq[q.id] || 0); return (FA.qxp(q, lv) + k * MORE * mobXp(lv, q.l) * (FA.pathq[q.id] < 0 ? 1.1 : 1) ); };
    // one visit: take everything that fits, level up on the way, look again
    const visit = (z, lv, x, top = 61) => { const got = new Set(done), list = []; let l = lv, have = x, sum = 0; for (let more = true; more && l < 60 && l < top;) { more = false; for (const q of (byZ[z] || []).filter(q => !got.has(q.id) && q.r <= l && q.l <= l + LEAD && q.l >= l - KEEP && ready(q, got)).sort((a, b) => a.l - b.l)) { if (q.l < l - KEEP || l >= 60) continue; const e = earn(q, l); got.add(q.id); list.push(q.id); sum += e; have += e; more = true; while (l < 60 && have >= FA.xpTo[l]) { have -= FA.xpTo[l]; l++; } } } return { z, list, sum, l, x: have, got }; };
    // dungeons: one run each, as soon as you are in the middle of its levels and have some quests for it
    const D = dun ? FA.dungeons.filter(d => d.lo < 60).map(d => ({ d, q: FA.dunList(d.id, m).map(x => x.q).filter(q => !q.later && !q.race && q.xp > 0 && !FA.isDone(q.id) && !no.has(d.id)) })).filter(x => x.q.length > 1) : [], ran = new Set();
    const runs = into => { for (const x of D.filter(x => !ran.has(x.d.id) && L >= x.d.lo + (x.d.hi - x.d.lo) * .35 && L <= x.d.hi).sort((a, b) => a.d.hi - b.d.hi)) { const q = x.q.filter(q => q.r <= L && q.l <= L + 5 && !done.has(q.id)); if (q.length < 2) continue; ran.add(x.d.id); const e = q.reduce((a, b) => a + FA.qxp(b, L), 0) + 70 * 2 * (45 + 5 * L) * 1.4 / 5; into.push({ id: x.d.id, q: q.map(b => b.id), xp: Math.round(e), at: L }); q.forEach(b => done.add(b.id)); xp += e; while (L < 60 && xp >= FA.xpTo[L]) { xp -= FA.xpTo[L]; L++; } } };
    const worth = (r, lv) => FA.levels(r.sum, lv), cont = z => Z[z].c === 'K' ? 'K' : 'E', stops = []; let here = from;
    for (let n = 0; n < 40 && L < 60; n++) {
      const opts = []; for (const z in byZ) { if (no.has(z)) continue; if (L < 10 && START.includes(z) && here && here !== z && START.includes(here) && !stops.some(s => s.z === here && s.to >= 9)) continue; if (!START.includes(z) && Z[z].lo > L + 1) continue;
        const r = visit(z, L, xp); if (r.list.length < 5) continue; const now = worth(r, L), later = visit(z, Math.min(59, L + 5), 0).sum, lose = FA.levels(Math.max(0, r.sum - later), L);
        // what you would lose by coming later counts most, then how much there is, then how far it is
        let v = lose * 1 + Math.min(now, 5) * .55; if (here) { if (here === z) v += .3; else { if (cont(here) !== cont(z)) v -= .9; if ((FA.znear?.[here] || []).includes(z)) v += .35; } } if (now < .8) v -= 1.2; v -= Math.max(0, Z[z].lo - L) * .5; if (stops.some(s => s.z === z)) v -= .5; opts.push([v, z, r, now]); }
      opts.sort((a, b) => b[0] - a[0]); const first = n === 0 && from && opts.find(o => o[1] === from) || opts[0]; if (!first || first[3] < .25) { // nothing fits: one level of something else
        const l = stops[stops.length - 1]; const need = FA.xpTo[L] - xp; if (l && l.gap) { l.to++; l.need += need; } else stops.push({ gap: 1, from: L, to: L + 1, need, dun: [] }); L++; xp = 0; runs(stops[stops.length - 1].dun); stops[stops.length - 1].to = L; continue; }
      const r = first[2]; r.list.forEach(i => done.add(i)); stops.push({ z: first[1], from: L, to: r.l, part: r.l < 60 ? r.x / FA.xpTo[r.l] : 0, fpart: xp / FA.xpTo[L], list: r.list, xp: Math.round(r.sum), dun: [], other: opts.filter(o => o !== first && o[3] > .6).slice(0, 4).map(o => [o[1], o[3]]) }); L = r.l; xp = r.x; here = first[1]; if (L < 60) { const t = stops[stops.length - 1]; runs(t.dun); t.to = L; t.part = L < 60 ? xp / FA.xpTo[L] : 0; }
    }
    return { stops, L, n: stops.reduce((a, s) => a + (s.list ? s.list.length : 0), 0) };
  };
}
