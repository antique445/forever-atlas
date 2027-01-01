// Works out a way through the quests of a zone: what to take, what to do and what to hand in at every stop. It may cross into a neighbour zone when the work or the person is there. Needs atlas.js, maps.js and db/zmap.js. Used by route.js.
{
  const NEAR = 170, REACH = 130, CARRY = 20;
  // a spot in yards on its continent, so zones fit together: [x, y, zone, x %, y %, radius, radius %]
  const at = (z, x, y, r = 0) => { const p = FA.toCont(z, x, y); if (!p) return [x * 55.6, y * 37.1, z, x, y, r * 55.6, r]; /* Zephras Isle, a map of its own */ const c = FA.zcont[p[0]], w = (FA.zrect[z][3] - FA.zrect[z][1]) / 100 * c[0]; return [p[1] / 100 * c[0], p[2] / 100 * c[1], z, x, y, r * w / 100, r]; };
  FA.spotYards = at;
  const D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

  // the work of a quest inside these zones: [{t: text, h: where from, n: names, p: [spots]}], or null when it leads somewhere else
  const work = (q, zs) => {
    const all = q.ar.map(a => ({ z: FA.qzones[a[0]], n: a[4], p: a })), here = all.filter(a => zs.includes(a.z)), names = [...new Set(all.map(a => a.n))], used = new Set(), out = [], P = l => l.map(a => at(a.z, a.p[1], a.p[2], a.p[3])), N = l => [...new Set(l.map(a => a.n))].filter(Boolean);
    if (!q.do.length) return here.length ? [{ t: '', h: '', p: P(here), n: N(here) }] : [];
    // "Bring the letter to ..." is only a way to the next person
    if (!q.ar.length) return q.do.every(d => /^(Bring|Deliver|Take|Speak|Talk|Report|Return|Go|Give|Carry|Find|Meet|Seek)\b/i.test(d[0]) && !d[2]) ? [] : null;
    for (const d of q.do) { const mine = names.filter(n => d[0].includes(n) || (d[1] || '').includes(n)), l = here.filter(a => mine.includes(a.n)); if (mine.length && !l.length) return null; mine.forEach(n => used.add(n)); out.push({ t: d[0], h: d[1] || '', n: N(l), p: P(l) }); }
    // texts without a known name share the places that are left over
    const rest = here.filter(a => !used.has(a.n)), open = out.filter(o => !o.p.length); if (open.length && !here.length) return null; open.forEach(o => { const l = rest.length ? rest : here; o.p = P(l); o.n = N(l); });
    return out;
  };
  const zonesOf = z => [z, ...(FA.znear[z] || [])], start = (q, z) => q.st.find(p => p.length > 3 && FA.zof(p) === z) || q.st.find(p => p.length > 3 && zonesOf(z).includes(FA.zof(p)));
  const spot = p => at(FA.zof(p), p[2], p[3]);

  // a quest of a saved way: who gives it, who takes it back and its work
  FA.routeQuest = (q, z) => { const s = start(q, z), e = q.en && zonesOf(z).includes(FA.zof(q.en)) ? q.en : null; return { s: s ? spot(s) : null, sn: s ? s[0] : '', e: e ? spot(e) : null, en: q.en ? q.en[0] : '', w: work(q, zonesOf(z)) || [] }; };

  // z: the zone, m: your character, skip: quests you do not want
  FA.makeRoute = (z, m, skip = []) => {
    const no = new Set(skip), Q = new Map(), out = { far: [], lost: [], dun: [], shut: [], race: [] }, zs = zonesOf(z), home = q => q.st.some(p => p.length > 3 && FA.zof(p) === z);
    const add = (q, chain) => {
      if (Q.has(q.id)) return Q.get(q.id); const s = start(q, z); Q.set(q.id, null); if (!s || !FA.qfits(q, m) || q.later || no.has(q.id) || q.r > m.lvl + 1 || q.l && q.l > m.lvl + 4) return null;
      const put = k => { if (!chain) out[k].push(q); return null; }; if (q.race) return put('race'); if (FA.qdungeon(q.id)) return put('dun');
      const w = work(q, zs), end = q.en && zs.includes(FA.zof(q.en)) ? q.en : null; if (!w) return put(q.ar.length ? 'far' : 'lost'); if (!end && !w.length) return put('far');
      for (const b of FA.qbefore(q, m)) { const x = add(b, true); if (!x || !x.e) return put('shut'); }
      const x = { q, s: spot(s), sn: s[0], e: end ? spot(end) : null, en: q.en ? q.en[0] : '', w, need: FA.qbefore(q, m).map(b => b.id) }; Q.set(q.id, x); return x;
    };
    const ok = q => FA.qfits(q, m) && FA.qgood(q, m.lvl) && !FA.isDone(q.id) && !no.has(q.id); FA.qall().filter(q => home(q) && ok(q)).forEach(q => add(q));
    // what opens behind these quests, even when the next person stands across the border
    for (let more = true, n = 0; more && n < 12; n++) { more = false; for (const x of [...Q.values()]) if (x) for (const i of x.q.nx) { const q = FA.q(i); if (q && !Q.has(i) && ok(q) && start(q, z) && add(q, true)) more = true; } }
    const L = [...Q.values()].filter(Boolean); if (!L.length) return { steps: [], out, xp: 0, n: 0, way: 0 };

    // walk it once with some habits: how much a new quest, a hand in and a place with many things pull
    const walk = (pos, pick, hand, crowd) => {
      const S = new Map(L.map(x => [x.q.id, { x, a: 0, d: x.w.map(() => false) }])), steps = []; let way = 0;
      const given = id => (S.get(id) || {}).a === 2, free = s => !s.a && s.x.need.every(given), full = s => s.a === 1 && s.d.every(Boolean), log = () => { let n = 0; for (const s of S.values()) if (s.a === 1) n++; return n; };
      for (let n = 0; n < 260; n++) {
        // everything that is possible right here, until nothing new opens
        const ev = []; for (let more = true; more;) { more = false; for (const s of S.values()) { const x = s.x;
          if (full(s) && x.e && D(pos, x.e) <= NEAR) { s.a = 2; ev.push(['h', x.q.id]); more = true; } else if (free(s) && D(pos, x.s) <= NEAR && log() < CARRY) { s.a = 1; ev.push(['t', x.q.id]); more = true; }
          if (s.a === 1) x.w.forEach((o, i) => { if (!s.d[i] && o.p.some(a => D(pos, a) <= Math.max(REACH, a[5] * .75))) { s.d[i] = true; ev.push(['d', x.q.id, i]); more = true; } }); } }
        if (ev.length) steps.push({ p: pos, ev });
        const T = [], room = log() < CARRY; for (const s of S.values()) { const x = s.x; if (free(s) && room) T.push([x.s, pick]); if (full(s) && x.e) T.push([x.e, hand]); if (s.a === 1) x.w.forEach((o, i) => { if (s.d[i]) return; let b = null, bd = 1e9; for (const a of o.p) { const d = D(pos, a); if (d < bd) { b = a; bd = d; } } if (b) T.push([b, 1]); }); }
        if (!T.length) break; let best = null; for (const [p, k] of T) { const d = D(pos, p); let c = 0; for (const [o] of T) if (D(o, p) <= NEAR) c++; const v = (d + 60) / (k * (1 + crowd * (c - 1))); if (!best || v < best[1]) best = [p, v, d]; }
        way += best[2]; pos = best[0];
      }
      let done = 0; for (const s of S.values()) if (s.a === 2 || s.a === 1 && s.d.every(Boolean) && !s.x.e) done++; return { steps, way, done };
    };
    const hubs = FA.stops(L.filter(x => !x.need.length && x.s[2] === z).map(x => x.q), m.side, z).sort((a, b) => b.q.length - a.q.length).slice(0, 3); let best = null;
    for (const h of hubs) for (const pick of [.8, 1.2, 1.8]) for (const hand of [.35, .6, .9]) for (const crowd of [0, .15, .35]) { const r = walk(at(z, h.x, h.y), pick, hand, crowd); if (!best || r.done > best.done || r.done === best.done && r.way + r.steps.length * 40 < best.way + best.steps.length * 40) best = r; }
    if (!best) return { steps: [], out, xp: 0, n: 0, way: 0 };

    // names for the stops
    const steps = best.steps.map(({ p, ev }) => {
      const people = ev.filter(e => e[0] !== 'd'), work = ev.filter(e => e[0] === 'd').map(e => Q.get(e[1]).w[e[2]]), near = (FA.zinfo[p[2]].p || []).map(a => [a, D(at(p[2], a[1], a[2]), p)]).sort((a, b) => a[1] - b[1])[0];
      const who = [...new Set(people.map(e => e[0] === 't' ? Q.get(e[1]).sn : Q.get(e[1]).en))], names = [...new Set(work.flatMap(o => o.n))];
      return { z: p[2], x: p[3], y: p[4], ev, name: people.length ? near && near[1] < 330 ? near[0][0] : who.slice(0, 2).join(' and ') : names.slice(0, 2).join(' and ') || (near && near[1] < 500 ? near[0][0] : 'The next place'), by: near && near[1] < 500 ? near[0][0] : '' };
    });
    const use = new Set(best.steps.flatMap(s => s.ev.map(e => e[1]))); return { steps, out, n: use.size, xp: [...use].reduce((a, id) => a + FA.qxp(FA.q(id), m.lvl), 0), way: best.way };
  };
}
