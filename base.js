// Saved settings and class colour, needed before anything draws.
{
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem('fa-' + k)) ?? d; } catch { return d; } }, write = (k, v) => { try { localStorage.setItem('fa-' + k, JSON.stringify(v)); } catch { /* private mode */ } };
  // a link like plan.html?for=hunter-51-A opens the page for that character. If you have your own, it stays as it is
  const m = (new URLSearchParams(location.search).get('for') || '').match(/^([a-z]+)-(\d{1,2})-([AH])$/), g = m && FA.classes.some(c => c.id === m[1]) ? { cls: m[1], lvl: Math.min(60, Math.max(1, +m[2])), side: m[3] } : null, own = read('hero', null);
  FA.guest = g && own && (own.cls !== g.cls || own.lvl !== g.lvl || own.side !== g.side) ? g : null; if (g && !own) write('hero', g);
  // turn counts the changes, so long lists are read only once
  FA.store = { turn: 0, get: (k, d) => k === 'hero' && FA.guest ? FA.guest : read(k, d), set: (k, v) => { FA.store.turn++; if (k === 'hero' && FA.guest) FA.guest = v; else write(k, v); } }; window.addEventListener?.('storage', () => FA.store.turn++);
  FA.setClass = id => {
    const c = FA.classes.find(x => x.id === id) || FA.classes[1];
    document.documentElement.style.setProperty('--accent', c.color);
    document.body.dataset.cls = c.id;
    return c;
  };

  FA.PROFS = { alchemy: 'Alchemy', blacksmithing: 'Blacksmithing', enchanting: 'Enchanting', engineering: 'Engineering', herbalism: 'Herbalism', leatherworking: 'Leatherworking', mining: 'Mining', skinning: 'Skinning', tailoring: 'Tailoring' };

  // Official pictures from Blizzard's press center and news, in img/photo. Take a name out of this list and the page shows the real map of a zone or our own drawing of a dungeon.
  FA.photos = new Set('thanes lordaeron excavation dalaran drowned kroldok alcaz blackmaw shaper bfd gnomer smlib stratud stratlive st dmeast dmnorth brd dm scholo downs smgy barrow hyjal onyxia bg-darkspear bg-alterac bg-warsong bg-arathi z-hyjal z-riverglades z-zephras z-shendralas z-mulgore z-ashenvale z-darkshore z-darnassus z-orgrimmar z-tirisfal z-alterac z-wpl z-stranglethorn z-westfall z-barrens z-needles z-ungoro z-stormwind z-dunmorogh z-thunderbluff z-undercity z-ironforge z-elwynn z-azshara z-dustwallow z-felwood z-epl z-silithus z-deadwind ev-darkmoon ev-winterveil ev-hallows ev-midsummer ev-harvest ev-lunar ev-children ev-noble ev-love fishing hardcore campfire skyborne skyart dwarfshaman forsaken argentdawn tips factions treasures quests dungeons zones pvp'.split(' '));
  const ART = 'z-deadwind campfire skyborne skyart dwarfshaman forsaken'.split(' '), SEEN = { stratlive: 'the undead side of the same city', scholo: 'with a boss from an old event', downs: 'with a boss from an old event', smgy: 'with a boss from an old event', brd: 'the Ring of Law' };
  FA.photoBy = id => { id = id.replace('zones/', 'z-'); return !FA.photos.has(id) && id.startsWith('z-') ? 'Map © Blizzard Entertainment' : FA.photos.has(id) ? `${ART.includes(id) ? 'Art' : 'Screenshot'} © Blizzard Entertainment${SEEN[id] ? `, ${SEEN[id]}` : ''}` : ''; };
  const DRAWN = { factions: 'tips', treasures: 'tips', zones: 'quests' };
  // picture of a place: FA.img('uldaman'), FA.img('zones/tanaris', '-s') is a photo or the real map, FA.img('zones/tanaris', '-map') always the map
  FA.isPhoto = id => FA.photos.has(id.replace('zones/', 'z-'));
  FA.img = (id, size = '') => size.startsWith('-map') || id.startsWith('zones/') && !FA.isPhoto(id) ? (/-s$/.test(size) ? `img/map/s/${id.slice(6)}.webp` : `img/map/${id.slice(6)}.jpg`) : FA.isPhoto(id) ? `img/photo/${id.replace('zones/', 'z-')}${size}.webp` : `img/${DRAWN[id] || id}${size}.webp`;

  // paintings of the nine classes from worldofwarcraft.blizzard.com, in img/class: the figure, its scene (-bg) and the emblem (-crest)
  FA.faceAt = { warrior: 50, paladin: 62, hunter: 56, rogue: 47, priest: 44, shaman: 60, mage: 55, warlock: 62, druid: 59 }; // where the face is, percent from the left
  FA.figure = (cls, size = '') => `<img class="fig" src="img/class/${cls}${size}.webp" alt="">`;
  FA.artBy = cls => `Art © Blizzard Entertainment${{ rogue: '. A worgen, which nobody can play in Forever', mage: '. A blood elf, which nobody can play in Forever' }[cls] || ''}`;

  // a file from db/ once, when somebody needs it
  const files = {}; FA.load = f => files[f] ??= new Promise((ok, no) => { const s = document.createElement('script'); s.src = `db/${f}.js`; s.onload = ok; s.onerror = no; document.head.append(s); });

  // real icons from the game; crest is the icon of a class
  FA.wow = (name, size, x = '') => `<img src="https://wow.zamimg.com/images/wow/icons/large/${name}.jpg" width="${size}" height="${size}" alt="" ${x}>`;
  FA.crest = (id, size) => FA.wow('classicon_' + id, size, 'class="crest"');
}
