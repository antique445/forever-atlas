// The road from level 1 to 60: one long landscape. Left is level 1, right is level 60.
{
  const { dungeons, zones, classes } = FA, $ = id => document.getElementById(id);
  const LW = 74, X = L => 30 + (L - 1) * LW;

  // ---------- one landscape for every ten levels, each fading into the next ----------
  $('land').innerHTML = ['z-elwynn', 'z-westfall', 'z-ashenvale', 'z-stranglethorn', 'z-ungoro', 'z-epl'].map((n, i) => `<img src="img/photo/${n}.webp" alt="" loading="lazy" style="left:${i ? X(i * 10 + 1) - 190 : 0}px;width:${LW * 10 + (i ? 190 : 30)}px;z-index:${i}">`).join('') + `<img src="img/photo/z-hyjal.webp" alt="" loading="lazy" style="left:${X(61) - 190}px;right:0;width:800px;z-index:6">`;

  // ---------- the gate of every dungeon stands where you can first enter it ----------
  const ends = [];
  $('signs').innerHTML = dungeons.map(d => {
    let row = ends.findIndex(e => e <= d.lo); if (row < 0) row = ends.length;
    ends[row] = d.lo + 2.4;
    return `<a class="gatepost" data-lo="${d.lo}" data-hi="${d.hi}" style="--lo:${d.lo};--row:${row}" href="${d.page}"><img src="${FA.img(d.id, '-s')}" alt="" loading="lazy"><b>${d.lo}</b><strong>${d.name.replace(/^.*Monastery: /, 'SM ').replace(/^Dire Maul: (\w+).*/, 'DM $1').replace(/^Stratholme: /, 'Strat ').replace('Blackrock Spire', 'Spire').replace('Excavation Site: ', 'Excavation ')}</strong></a>`;
  }).join('');
  $('road').style.setProperty('--rows', ends.length);

  FA.road = me => {
    $('you').style.setProperty('--at', me.lvl);
    document.querySelectorAll('.gatepost').forEach(s => s.classList.toggle('on', s.dataset.lo <= me.lvl && me.lvl <= s.dataset.hi));
    const goal = { 1: 'Pick two professions', 11: 'First dungeons. Sleeping bag at 14', 21: 'Class quests at 20', 31: 'First mount at 40', 41: 'Keys for later dungeons', 51: 'Epic mount and raids at 60' };
    $('soils').innerHTML = [1, 11, 21, 31, 41, 51].map(t => `<div class="soil" style="--lo:${t}"><b>${t}</b><span>${goal[t]}</span></div>`).join('');
  };
  const jump = () => FA.move($('road').offsetLeft + X(+$('lvl').value) - FA.strip.clientWidth / 2);
  document.querySelectorAll('.jump').forEach(b => b.addEventListener('click', jump));

  // ---------- raids, classes, countdown ----------
  $('wall').innerHTML = classes.map(c => `<a href="class.html#${c.id}" style="--c:${c.color};--fx:-${FA.faceAt[c.id]}%"><img src="img/class/${c.id}-bg.webp" alt="" loading="lazy">${FA.figure(c.id)}<div><img class="emblem" src="img/class/${c.id}-crest.webp" alt=""><strong>${c.name}</strong>${c.specs.map(s => `<span>${s}</span>`).join('')}</div></a>`).join('');
  const now = new Date(), days = Math.round((new Date(2027, 1, 4) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
  $('days').textContent = days > 1 ? `${days} days to go` : days === 1 ? 'Tomorrow' : days === 0 ? 'Today' : 'Live now';
}
