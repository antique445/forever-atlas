// The road from level 1 to 60: one long landscape. Left is level 1, right is level 60.
{
  const { dungeons, zones, classes } = FA, $ = id => document.getElementById(id);
  const LW = 74, W = LW * 60 + 640, G = 322, X = L => 30 + (L - 1) * LW;
  const rnd = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const at = (L, stops) => { let i = 1; while (i < stops.length - 1 && stops[i][0] < L) i++; const [a, b] = [stops[i - 1], stops[i]], t = Math.min(1, Math.max(0, (L - a[0]) / (b[0] - a[0]))); return a[1] + (b[1] - a[1]) * t; };

  // ---------- land ----------
  const HIGH = [[1, 34], [8, 50], [12, 150], [15, 140], [19, 34], [27, 46], [30, 128], [33, 120], [37, 46], [43, 30], [50, 34], [53, 120], [57, 130], [61, 90], [70, 110]];
  const JAG = [[1, 8], [10, 30], [15, 30], [18, 6], [28, 20], [33, 26], [37, 10], [44, 4], [50, 6], [54, 34], [60, 26], [70, 18]];
  const ridge = (base, k, seed) => {
    let d = `M0 ${G + 10}`;
    for (let x = 0; x <= W; x += 22) {
      const L = 1 + (x - 30) / LW, wave = Math.sin(x / 210 + seed) * .5 + Math.sin(x / 97 + seed * 2.3) * .5;
      d += `L${x} ${(base - at(L, HIGH) * k * (1 + wave * .35) - (rnd(x + seed) - .5) * at(L, JAG) * k * 1.6).toFixed(1)}`;
    }
    return d + `L${W} ${G + 10}z`;
  };
  const MARK = [1, 13, 19, 25, 31, 39, 47, 54, 60, 68];
  const grad = (id, colors) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" x2="${W}">${colors.map((c, i) => `<stop offset="${(X(MARK[i]) / W).toFixed(3)}" stop-color="${c}"/>`).join('')}</linearGradient>`;

  // ---------- things standing on it ----------
  const put = (L, s, art, dy = 0) => `<g transform="translate(${X(L).toFixed(0)} ${G + 2 + dy}) scale(${s})">${art}</g>`;
  const pine = '<path d="M-3-14H3V0H-3z" fill="#3a2f2a"/><path d="M0-92L18-52H9L24-28H12L30-6H-30L-12-28H-24L-9-52H-18z" fill="#3d6f5c"/><path d="M0-92L18-52H9L24-28H12L30-6H0z" fill="#26503f"/>';
  const bare = '<path d="M-5 0L-3-44-26-70-22-74-2-56-4-96H2L4-60 24-86 28-82 6-42 7 0z" fill="#1c333b"/><path d="M-3-44L-26-70-22-74z" fill="#3f6068"/>';
  const palm = '<path d="M-5 0Q2-50 10-86L16-84Q8-44 5 0z" fill="#6b5238"/><path d="M13-86Q-20-108-42-78-16-92 13-84-14-78-26-50 0-74 13-82 20-60 14-40 32-64 15-84 40-86 58-60 50-100 14-88 26-112 50-112 24-126 13-86z" fill="#1f6b52"/>';
  const cactus = '<path d="M-6 0V-62Q-6-70 0-70T6-62V-34H16V-48Q16-54 20-54T24-48V-26H6V0zM-6-22H-24V-42Q-24-48-20-48T-16-42V-30H-6z" fill="#4d7a4e"/><path d="M0-70Q6-70 6-62V-34H16V-48Q16-54 20-54T24-48V-26H6V0H0z" fill="#33593c"/>';
  const spike = '<path d="M-18 0L-4-78 14 0z" fill="#6b4a4a"/><path d="M-4-78L14 0H-2z" fill="#2b1a22"/>';
  const mill = '<path d="M-24 0L-16-96H16L24 0z" fill="#e6ddbf"/><path d="M0-96H16L24 0H4z" fill="#b5a981"/><path d="M-20-96L0-120 20-96z" fill="#8a4a3c"/><path d="M-7 0V-26H7V0z" fill="#4a3a30"/><g transform="translate(0 -92) rotate(20)" fill="#f0ecdc" stroke="#6b5238" stroke-width="2"><path d="M-6-6H6L9-66H-9zM6-6V6L66 9V-9zM6 6H-6L-9 66H9zM-6 6V-6L-66-9V9z"/></g>';
  const gate = '<path d="M-120 0L-70-150-20-196 40-180 96-120 130 0z" fill="#8fa3a6"/><path d="M-20-196L40-180 96-120 130 0H10z" fill="#5f7880"/><path d="M-70-150L-20-196 40-180 20-160-6-172-34-146z" fill="#f4f5ec"/><path d="M-52 0V-74L-26-104H26L52-74V0z" fill="#2b3f49"/><path d="M-38 0V-68L-19-90H19L38-68V0z" fill="#ff9a55"/><path d="M-20 0V-50L-9-64H9L20-50V0z" fill="#ffe2a0"/>';
  const keep = '<path d="M-90 0V-90H-60V-130H-30V-80H6V-176H46V-70H84V0z" fill="#3d5a66"/><path d="M26-176H46V-70H84V0H26zM-44-130H-30V0H-44z" fill="#263e49"/><path d="M-66-130L-45-172-24-130zM0-176L26-232 52-176z" fill="#1d3039"/><path d="M-52-108H-38V-88H-52zM18-150H32V-126H18zM-6-44H10V-20H-6z" fill="#ffd48a"/>';
  const spires = '<ellipse cx="0" cy="-90" rx="150" ry="120" fill="#c9a6f0" opacity=".45"/><path d="M-96 0V-84H-70V-120H-50V-70H-22V-150H22V-60H46V-126H66V-90H96V0z" fill="#d9d0e6"/><path d="M4-150H22V-60H46V-126H66V-90H96V0H4z" fill="#a79bc4"/><path d="M-76-120L-60-168-44-120zM-28-150L0-228 28-150zM40-126L56-172 72-126zM-102-84L-84-112-64-84z" fill="#6d4fa3"/><path d="M-6-128H6V-104H-6zM-66-104H-56V-86H-66zM52-108H60V-92H52z" fill="#5b3f8f"/>';
  const steps = '<path d="M-130 0H130V-34H-130zM-100-34H100V-68H-100zM-70-68H70V-102H-70zM-42-102H42V-144H-42z" fill="#8fa07a"/><path d="M20 0H130V-34H20zM20-34H100V-68H20zM20-68H70V-102H20zM20-102H42V-144H20z" fill="#5c7258"/><path d="M-20 0L-12-102H12L20 0z" fill="#b8c29a"/><path d="M-12-102H12V-130H-12z" fill="#1f3a34"/><path d="M-52-144H52L36-162H-36z" fill="#c05a45"/>';
  const temple = '<circle cx="-150" cy="-190" r="62" fill="#fff1c4"/><path d="M-150 0L-96-60H-70L-40-104H-20V-134H20V-104H40L70-60H96L150 0z" fill="#e6bd78"/><path d="M4-134H20V-104H40L70-60H96L150 0H4z" fill="#b98749"/><path d="M-14 0V-54H14V0z" fill="#5b3a26"/><path d="M-30-134H30L20-150H-20z" fill="#3f8a86"/>';
  const volcano = '<path d="M-250 0L-84-214-40-196 0-212 56-200 90-216 260 0z" fill="#5d3a40"/><path d="M0-212L56-200 90-216 260 0H30z" fill="#341f29"/><path d="M-84-214L-40-196 0-212 56-200 90-216 70-184 40-190 34-130 14-186-16-180-26-96-46-180z" fill="#ff7b3d"/><path d="M-40-196L0-212 20-206 4-186-20-184z" fill="#ffe2a0"/><g fill="#4a2f38" opacity=".7"><circle cx="0" cy="-262" r="34"/><circle cx="44" cy="-300" r="46"/><circle cx="106" cy="-330" r="36"/></g>';
  const BIOME = [[1, 11, pine], [16.5, 20, pine], [21, 29, bare], [34, 43.5, palm], [44, 51, cactus], [51.500, 60, spike]];
  const plants = BIOME.flatMap(([a, b, art], k) => Array.from({ length: Math.round((b - a) * 2.1) }, (_, i) => { const L = a + (i + rnd(i + k * 50)) / 2.1; return put(L, .55 + rnd(i * 3 + k) * .65, art, 2); })).join('');

  $('land').setAttribute('viewBox', `0 0 ${W} 440`);
  $('land').innerHTML = `<defs>${grad('far', ['#8fb8a8', '#9fb3b4', '#c5bd86', '#7e9ba1', '#8c88ad', '#6ba38c', '#dcb176', '#8a4a4a', '#2f6a7d', '#1f5265'])}${grad('mid', ['#5f9079', '#6f878a', '#a3a05e', '#4c6b73', '#676488', '#3f7f68', '#c4925a', '#5c3038', '#1f5062', '#173f50'])}${grad('soil', ['#24493d', '#2e464e', '#565a2e', '#1f3a43', '#3a3c5c', '#13443a', '#744f24', '#2c1b23', '#0e2b39', '#0b202b'])}</defs>
    <path d="${ridge(G - 40, 1, 3)}" fill="url(#far)"/>${put(54.500, 1.250, volcano, -4)}
    <path d="${ridge(G - 6, .42, 9)}" fill="url(#mid)"/>
    ${put(13.500, 1.150, gate)}${put(18.500, 1, mill)}${put(24, 1, keep)}${put(31.300, 1.1, spires)}${put(38.800, 1, steps)}${put(47.500, 1.100, temple)}
    ${plants}<circle cx="${X(60) + 330}" cy="${G - 330}" r="210" fill="#e9f3dc" opacity=".9"/>${FA.tree(X(60) + 350, G + 6, 1.02)}
    <rect y="${G}" width="${W}" height="140" fill="url(#soil)"/><path d="M0 ${G}H${W}" stroke="#0b202b" stroke-width="4"/>
    <path d="${Array.from({ length: 60 }, (_, i) => `M${X(i + 1)} ${G}v${i % 10 ? 7 : 0}`).join('')}" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>`;

  // ---------- the gate of every dungeon stands where you can first enter it ----------
  const ends = [];
  $('signs').innerHTML = dungeons.map(d => {
    let row = ends.findIndex(e => e <= d.lo); if (row < 0) row = ends.length;
    ends[row] = d.lo + 2.4;
    return `<a class="gatepost" data-lo="${d.lo}" data-hi="${d.hi}" style="--lo:${d.lo};--row:${row}" href="${d.page}"><svg viewBox="0 230 700 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${FA.gate(d.id)}</svg><b>${d.lo}</b><strong>${d.name.replace(/^.*Monastery: /, 'SM ').replace(/^Dire Maul: (\w+).*/, 'DM $1').replace(/^Stratholme: /, 'Strat ').replace('Blackrock Spire', 'Spire').replace('Excavation Site: ', 'Excavation ')}</strong></a>`;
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
  document.querySelectorAll('[data-raid]').forEach(s => s.innerHTML = FA.raidArt[s.dataset.raid]);
  $('wall').innerHTML = classes.map(c => `<a href="class.html#${c.id}" style="--c:${c.color}"><svg viewBox="0 0 900 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${FA.heroScene(c.id)}</svg><div>${FA.crest(c.id, 60)}<strong>${c.name}</strong>${c.specs.map(s => `<span>${s}</span>`).join('')}</div></a>`).join('');
  const now = new Date(), days = Math.round((new Date(2027, 1, 4) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
  $('days').textContent = days > 1 ? `${days} days to go` : days === 1 ? 'Tomorrow' : days === 0 ? 'Today' : 'Live now';
}
