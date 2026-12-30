// Home: the character screen and the plan for the chosen level.
{
  const $ = id => document.getElementById(id), { zones, dungeons, classes } = FA;
  let shown = '';
  FA.stage = me => {
    const c = classes.find(x => x.id === me.cls);
    if (shown !== me.cls) {
      shown = me.cls; const s = FA.heroStage(me.cls);
      $('stage').style.background = s.ground;
      $('stage').innerHTML = `<svg class="land" viewBox="0 0 900 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s.land}</svg><svg class="fig" viewBox="40 0 820 900" preserveAspectRatio="xMidYMax meet" role="img" aria-label="${c.name}">${s.figure}</svg>`;
      document.querySelector('#rail [data-n=classes] img').src = `https://wow.zamimg.com/images/wow/icons/large/classicon_${me.cls}.jpg`;
    }
    $('who').innerHTML = `<b style="color:${c.color}">${c.name}</b>`;
  };

  // a small picture of a zone by its kind of land
  const LAND = { forest: ['#8fd0a0', '#3f8f56', '#2c6b40'], snow: ['#bfe3f2', '#e9f3f6', '#b9d2dc'], peak: ['#c9d6b0', '#a08a72', '#7c6a58'], dune: ['#ffe0a0', '#e3b566', '#c08f42'], marsh: ['#a8c0a0', '#5f7a62', '#465d4b'], plain: ['#cfe8b0', '#b9b45c', '#8f8b40'], ash: ['#f0a06a', '#6b4444', '#4a2e34'] };
  const postcard = (kind, i) => { const [sky, near, dark] = LAND[kind] || LAND.plain, g = FA.map.GLYPH[kind]; return `<svg viewBox="0 0 220 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="220" height="120" fill="${sky}"/><circle cx="${60 + i * 37}" cy="34" r="17" fill="#fff8d0"/><path d="M0 76L40 46 78 72 120 38 170 74 220 50V120H0z" fill="${dark}" opacity=".6"/><path d="M0 86Q110 66 220 88V120H0z" fill="${near}"/>${[[34, 96], [80, 88], [128, 100], [176, 90], [104, 112], [200, 110]].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(2.700)">${g}</g>`).join('')}</svg>`; };

  FA.today = me => {
    const L = me.lvl, c = classes.find(x => x.id === me.cls), pick = v => v && typeof v === 'object' ? v[me.side] : v;
    const mid = z => Math.abs((z[3] + z[4]) / 2 - L);
    const zs = zones.filter(z => z[3] && z[3] <= L && L <= z[4] && (!z[5] || z[5] === me.side)).sort((a, b) => mid(a) - mid(b)).slice(0, 3);
    let ds = dungeons.filter(d => d.lo <= L && L <= d.hi).sort((a, b) => Math.abs((a.lo + a.hi) / 2 - L) - Math.abs((b.lo + b.hi) / 2 - L)).slice(0, 4); const soon = !ds.length; if (soon) ds = dungeons.slice(0, 2);
    const qs = FA.quests.filter(q => (!q.side || q.side === me.side)).map(q => [q, +pick(q.lvl)]).sort((a, b) => (a[1] > L) - (b[1] > L) || Math.abs(a[1] - L) - Math.abs(b[1] - L)).slice(0, 4);
    $('today').innerHTML = `<div class="tzones"><h2>Quest here</h2>${zs.map((z, i) => `<figure class="frame">${postcard(z[6], i)}<figcaption>${z[0]}<small>${z[3]} to ${z[4]}</small></figcaption></figure>`).join('')}</div>
      <div class="tgates"><h2>${soon ? 'Your first dungeons' : 'Dungeons for you'}</h2><div>${ds.map(d => `<a class="frame" href="${d.page}"><svg viewBox="0 120 700 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${FA.gate(d.id)}</svg><span>${d.name}<small>${d.lo} to ${d.hi}</small></span></a>`).join('')}</div></div>
      <div class="tlog"><h2>Quest log</h2><ul>${qs.map(([q, l]) => `<li><a href="quests.html#${q.id}">${FA.wow(FA.questPic[q.id], 58)}<span>${q.name}<small>${l > L ? `Opens at level ${l}` : `From level ${l}`}</small></span></a></li>`).join('')}</ul></div>
      <div class="tclass"><h2>${FA.crest(c.id, 52)}${c.name}</h2><a class="go" href="class.html#${c.id}">Open my guide</a><svg viewBox="-280 -800 560 640" aria-hidden="true">${FA.hero(c.id)}</svg></div>`;
  };
}
