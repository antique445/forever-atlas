// Home: the character screen and the plan for the chosen level.
{
  const $ = id => document.getElementById(id), { zones, dungeons, classes } = FA;
  let shown = '';
  document.querySelectorAll('[data-pic]').forEach(i => i.src = FA.img(i.dataset.pic)); $('next').style.setProperty('--news', `url(${FA.img('zones/alterac')})`);
  FA.stage = me => {
    const c = classes.find(x => x.id === me.cls);
    if (shown !== me.cls) {
      shown = me.cls;
      $('stage').innerHTML = `<img class="land" src="img/${me.cls}.webp" alt=""><svg class="fig" viewBox="-440 -800 880 850" preserveAspectRatio="xMidYMax meet" role="img" aria-label="${c.name}">${FA.party(me.cls)}</svg>`;
      document.querySelector('#rail [data-n=classes] img').src = `https://wow.zamimg.com/images/wow/icons/large/classicon_${me.cls}.jpg`;
    }
    $('who').innerHTML = `<b style="color:${c.color}">${c.name}</b>`;
  };

  FA.today = me => {
    const L = me.lvl, c = classes.find(x => x.id === me.cls), pick = v => v && typeof v === 'object' ? v[me.side] : v;
    const mid = z => Math.abs((z[3] + z[4]) / 2 - L);
    const zs = zones.filter(z => z[3] && z[3] <= L && L <= z[4] && (!z[5] || z[5] === me.side)).sort((a, b) => mid(a) - mid(b)).slice(0, 3);
    let ds = dungeons.filter(d => d.lo <= L && L <= d.hi).sort((a, b) => Math.abs((a.lo + a.hi) / 2 - L) - Math.abs((b.lo + b.hi) / 2 - L)).slice(0, 4); const soon = !ds.length; if (soon) ds = dungeons.slice(0, 2);
    const qs = FA.quests.filter(q => (!q.side || q.side === me.side)).map(q => [q, +pick(q.lvl)]).sort((a, b) => (a[1] > L) - (b[1] > L) || Math.abs(a[1] - L) - Math.abs(b[1] - L)).slice(0, 4);
    $('today').style.setProperty('--scene', `url(img/${me.cls}.webp)`);
    $('today').innerHTML = `<div class="tzones"><h2>Quest here</h2>${zs.map(z => [z, Object.keys(FA.zinfo).find(i => FA.zinfo[i].n === z[0])]).map(([z, id]) => `<a class="frame" href="zones.html#${id}"><img src="${FA.img('zones/' + id, '-s')}" alt=""><span>${z[0]}<small>${z[3]} to ${z[4]}</small></span></a>`).join('')}</div>
      <div class="tgates"><h2>${soon ? 'Your first dungeons' : 'Dungeons for you'}</h2><div>${ds.map(d => `<a class="frame" href="${d.page}"><img src="${FA.img(d.id, '-s')}" alt=""><span>${d.name}<small>${d.lo} to ${d.hi}</small></span></a>`).join('')}</div></div>
      <div class="tlog"><h2>Quest log</h2><ul>${qs.map(([q, l]) => `<li><a href="quests.html#${q.id}">${FA.wow(FA.questPic[q.id], 58)}<span>${q.name}<small>${l > L ? `Opens at level ${l}` : `From level ${l}`}</small></span></a></li>`).join('')}</ul></div>
      <div class="tclass"><h2>${FA.crest(c.id, 52)}${c.name}</h2><a class="go" href="plan.html">My plan for level ${L}</a><a class="go" href="class.html#${c.id}">My class guide</a><a class="go" href="gold.html">Make gold</a><svg viewBox="-280 -820 560 660" aria-hidden="true">${FA.hero(c.id)}</svg></div>`;
  };
}
