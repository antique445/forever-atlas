// Treasures: books with a map and a checklist, free bags, hidden things and the currency of level 60.
{
  const $ = id => document.getElementById(id), Q = ['poor', 'common', 'uncommon', 'rare', 'epic'], Z = FA.zinfo; FA.setClass(FA.me().cls);
  const have = () => new Set(FA.store.get('books', [])); let zone = null, group = '', cur = FA.secrets[0][0];
  const link = (id, n, q) => id ? `<a class="${Q[q]}" href="https://www.wowhead.com/forever/item=${id}">${n}</a>` : `<b>${n}</b>`;
  // {zone x y name}, {q123 text} and {i123 text} in the texts
  const put = t => t.replace(/\{(\w+) ([^}]+)\}/g, (_, k, r) => { if (/^q\d+$/.test(k)) return `<a href="quests.html#${k}">${r}</a>`; const [x, y, ...n] = r.split(' '); return `${/start$|^Moonwell$|camp$|Echo$|^Oasis$|Scar$|Guard$|^Alliance|^Horde/.test(n.join(' ')) ? '' : `<b>${n.join(' ')}</b> `}${FA.xy(k, +x, +y, n.join(' '))}`; });
  const pins = l => { const by = {}; l.join(' ').replace(/\{([a-z]+) ([\d.]+) ([\d.]+) ([^}]+)\}/g, (_, z, x, y, n) => { (by[z] ??= []).push([+x, +y, n]); return ''; }); return by; };
  const maps = (l, big) => Object.entries(pins(l)).map(([z, p]) => FA.zmap({ z, small: !big, pins: p.map((a, i) => ({ x: a[0], y: a[1], n: p.length > 1 ? i + 1 : '★', t: a[2] })) })).join('');

  // ---------- books ----------
  const books = () => {
    const d = have(), n = d.size, L = FA.me().lvl, by = {}; FA.books.forEach((b, i) => (by[b[1]] ??= []).push([b, i])); const zs = Object.keys(by).sort((a, b) => by[a][0][0][5] - by[b][0][0][5]); if (!by[zone]) zone = zs.find(z => by[z].some(([, i]) => !d.has(i)) && by[z][0][0][5] <= L) || zs[0];
    const side = FA.me().side, hand = side === 'H' ? ['undercity', 74, 32.5, 'Owen Thadd', 'the Magic Quarter of Undercity'] : ['stormwind', 49, 86.3, 'Garion Wendell', 'the Mage Tower in Stormwind'];
    $('books').innerHTML = `<h2>${FA.books.length} library books</h2><div class="two"><div><p class="lead">Books lie around the whole world. Click one, keep it in your bags and bring it to the library. You get experience, some silver and three rewards.</p>
        <p class="progress"><b>${n} of ${FA.books.length}</b> found<i><u style="width:${n / FA.books.length * 100}%"></u>${FA.bookPrizes.map(p => `<s style="left:${p[0] / FA.books.length * 100}%"></s>`).join('')}</i></p>
        <div class="prizes">${FA.bookPrizes.map(p => `<div class="${n >= p[0] ? 'got' : ''}"><h3>${p[0]} books${p[1] > 1 ? `, level ${p[1]}` : ''}</h3>${p[2].map(i => `<p>${link(i[0], i[1], i[2])}<small>${i[3]}</small></p>`).join('')}</div>`).join('')}</div></div>
      <aside class="box"><h3>Where to bring them</h3><p>${hand[3]} in ${hand[4]} ${FA.xy(hand[0], hand[1], hand[2], hand[3])}</p><h3>Careful</h3><p>Do not delete a book. You cannot pick it up again.</p><p>Mages learn Study with the first one and make scrolls from then on.</p></aside></div>
      <div class="maprow gap"><div class="stick">${FA.zmap({ z: zone, pins: by[zone].map(([b, i], k) => ({ x: b[2], y: b[3], n: k + 1, t: b[0], k: d.has(i) ? 'end' : '' })) })}<p class="key">Click a zone to see its books on the map.</p></div>
      <div class="stops"><ul class="dotlist one people books">${zs.map(z => `<li><button type="button" class="pt" data-bz="${z}" aria-pressed="${z === zone}"><strong>${Z[z].n}</strong><small>${Z[z].hi ? `${Z[z].lo}–${Z[z].hi}` : 'city'}</small></button>${by[z].map(([b, i], k) => `<div class="book ${d.has(i) ? 'done' : ''}"><input class="check" type="checkbox" name="book" value="${i}" ${d.has(i) ? 'checked' : ''} aria-label="Found: ${b[0].replace(/"/g, '&quot;')}"><div><b>${z === zone && by[z].length > 1 ? `${k + 1}. ` : ''}${b[0]}</b><span>${b[4]}.</span></div>${FA.xy(b[1], b[2], b[3], b[0])}</div>`).join('')}</li>`).join('')}</ul></div></div>`;
  };

  // ---------- bags ----------
  const bags = () => {
    const s = FA.me().side, L = FA.me().lvl;
    $('bags').innerHTML = `<h2>Free bags</h2><p class="lead">More room means more loot to sell. These bags cost nothing but a little time.</p><ul class="cardflow bagsl">${FA.bags.filter(b => !b[5] || b[5] === s).map(b => `<li class="rq${b[0] > 18 ? 3 : 1}">${FA.wow(b[3], 50, 'loading="lazy"')}<div><a class="common" href="https://www.wowhead.com/forever/item=${b[2]}">${b[1]}</a><p class="st"><b>${b[0]} slots</b>, from level ${b[4]}${b[4] > L ? '' : ', you can get it now'}</p><p>${put(b[6])}</p></div></li>`).join('')}</ul>
      <div class="even gap"><div><h3>Your first bag</h3><p class="key">Every race gets 6 slots from a quest near the start.</p><ul class="farmmini">${FA.firstBags.map(([r, q]) => { const x = FA.q(q), p = x && x.st[0]; return `<li><a href="quests.html#q${q}"><strong>${x ? x.n : 'Quest'}</strong></a><small>${r}</small><b>${p && FA.zof(p) ? FA.xy(FA.zof(p), p[2], p[3], p[0]) : ''}</b></li>`; }).join('')}</ul></div>
      <div><h3>Cheap bags to buy</h3><div class="scrollx"><table><tbody><tr><th>8 slots</th><td>Red Linen Bag</td><td>about 5 silver</td></tr><tr><th>10 slots</th><td>Red Woolen Bag</td><td>about 20 silver</td></tr><tr><th>12 slots</th><td>Green Silk Pack</td><td>about 60 silver</td></tr><tr><th>14 slots</th><td>Red Mageweave Bag</td><td>about 2 gold 30 silver</td></tr></tbody></table></div><ul class="ticks gap"><li>There is a new extra slot only for a reagent bag. Tailors and leatherworkers make them.</li><li>Warlocks can put their soul bag into the reagent slot. Hunters cannot put a quiver there.</li><li>A tailor can sell Red Linen Bags from skill 70. Low characters always need them.</li></ul></div></div>`;
  };

  // ---------- hidden things ----------
  const secrets = () => {
    const G = ['', 'Useful', 'Class', 'Fun'], N = { '': 'All', Useful: 'Useful', Class: 'For one class or profession', Fun: 'Just for fun' }, l = FA.secrets.filter(s => !group || s[9] === group); if (!l.some(s => s[0] === cur)) cur = l[0][0]; const s = l.find(x => x[0] === cur), m = maps(s[8]);
    $('secrets').innerHTML = `<h2>Hidden things worth finding</h2><div class="picks">${G.map(g => `<button type="button" data-sg="${g}" aria-pressed="${g === group}">${N[g]}</button>`).join('')}</div><div class="maprow secret"><div class="stops"><ul class="dotlist one slist">${l.map(x => `<li><button type="button" data-sec="${x[0]}" aria-pressed="${x[0] === cur}">${FA.wow(x[4], 44, 'loading="lazy"')}<span><strong>${x[1]}</strong><small>${x[5]}${x[6] > 1 ? `, from level ${x[6]}` : ''}</small></span></button></li>`).join('')}</ul></div>
      <div class="box sbox" id="sbox"><div class="prize">${FA.wow(s[4], 64)}<div><b class="${Q[s[3]]}">${s[2] ? link(s[2], s[1], s[3]) : s[1]}</b><p>${s[7]}</p></div></div><ol class="stairs">${s[8].map(t => `<li>${put(t)}</li>`).join('')}</ol>${m ? `<div class="smaps">${m}</div>` : ''}</div></div>`;
  };

  // ---------- reals ----------
  $('reals').innerHTML = `<h2>Undermine Reals at 60</h2><div class="two"><div><p class="lead">Bosses in level 60 dungeons drop Tarnished Undermine Reals. Pix Xizzix in Booty Bay ${FA.xy('stranglethorn', 28.4, 75.8, 'Pix Xizzix')} trades them for strong gear.</p><div class="scrollx"><table><thead><tr><th>Dungeon</th><th>One full run</th><th>About an hour</th></tr></thead><tbody>${FA.reals.map(r => { const d = FA.dungeons.find(x => x.id === r[0]); return `<tr><td><a href="${d.page}">${d.name}</a></td><td>${r[1]}</td><td><b class="gold">${r[2]}</b></td></tr>`; }).join('')}</tbody></table></div><p class="key">An average group of level 60 players. Numbers from Method, Blackrock Depths is not counted yet.</p></div>
    <aside class="box"><h3>What it costs</h3><ul class="buy">${[[50, 'Idol, libram or totem'], [75, 'Cloak'], [75, 'Ring'], [100, 'Belt for your class'], [125, 'Trinket']].map(x => `<li><b>${x[0]}</b>${x[1]}</li>`).join('')}</ul><h3>Good to know</h3><p>You can carry 165 at most, so spend them in time.</p><p>Wear one Undermine trinket, or two different Undermine rings.</p></aside></div>`;

  const step = (id, f) => { const y = scrollY; f(); scrollTo(0, y); FA.layout(); };
  document.addEventListener('change', e => { if (e.target.name === 'book') { const d = have(), v = +e.target.value; d[e.target.checked ? 'add' : 'delete'](v); FA.store.set('books', [...d]); step('books', books); } });
  document.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.bz) { zone = d.bz; step('books', books); const r = document.querySelector('#books .stick').getBoundingClientRect(); if (r.bottom < 80 || r.top > innerHeight * .8) document.querySelector('#books .stick').scrollIntoView({ behavior: 'smooth', block: 'start' }); } else if (d.sg !== undefined) { group = d.sg; secrets(); } else if (d.sec) { cur = d.sec; step('secrets', secrets); const r = $('sbox').getBoundingClientRect(); if (r.top > innerHeight * .7 || r.top < 0) $('sbox').scrollIntoView({ behavior: 'smooth', block: 'start' }); } });
  FA.banner({ img: 'treasures', tint: '#a878d0', title: 'Treasures', html: '<p class="lead">Books, free bags, hidden items and small wonders of Forever, each with its place on the map.</p>' });
  books(); bags(); secrets();
  const route = () => { const h = location.hash.slice(1); if (FA.secrets.some(s => s[0] === h)) { cur = h; group = ''; secrets(); setTimeout(() => FA.goTo('secrets', false), 60); } }; route(); addEventListener('hashchange', route);
}
