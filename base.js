// Saved settings and class colour, needed before anything draws.
{
  FA.store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem('fa-' + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('fa-' + k, JSON.stringify(v)); } catch { /* private mode */ } }
  };
  FA.setClass = id => {
    const c = FA.classes.find(x => x.id === id) || FA.classes[1];
    document.documentElement.style.setProperty('--accent', c.color);
    document.body.dataset.cls = c.id;
    return c;
  };

  // Official pictures from Blizzard's press center and news, in img/photo. Take a name out of this list and the page shows our own drawing again.
  FA.photos = new Set('thanes lordaeron excavation dalaran drowned kroldok alcaz blackmaw shaper bfd gnomer smlib stratud stratlive st dmeast dmnorth brd dm scholo downs smgy barrow hyjal onyxia bg-darkspear bg-alterac bg-warsong bg-arathi z-hyjal z-riverglades z-zephras z-shendralas z-mulgore z-ashenvale z-darkshore z-darnassus z-orgrimmar z-tirisfal z-alterac z-wpl z-stranglethorn z-westfall z-barrens z-needles z-ungoro z-stormwind z-dunmorogh z-thunderbluff z-undercity z-ironforge z-elwynn z-azshara z-dustwallow z-felwood z-epl z-silithus z-deadwind ev-darkmoon ev-winterveil ev-hallows ev-midsummer ev-harvest ev-lunar ev-children ev-noble ev-love fishing hardcore campfire skyborne skyart dwarfshaman forsaken argentdawn tips factions treasures quests dungeons zones pvp'.split(' '));
  const ART = 'z-deadwind campfire skyborne skyart dwarfshaman forsaken'.split(' '), SEEN = { stratlive: 'the undead side of the same city', scholo: 'with a boss from an old event', downs: 'with a boss from an old event', smgy: 'with a boss from an old event', brd: 'the Ring of Law' };
  FA.photoBy = id => { id = id.replace('zones/', 'z-'); return FA.photos.has(id) ? `${ART.includes(id) ? 'Art' : 'Screenshot'} © Blizzard Entertainment${SEEN[id] ? `, ${SEEN[id]}` : ''}` : ''; };
  const DRAWN = { factions: 'tips', treasures: 'tips', zones: 'quests' };
  // picture of a place: FA.img('uldaman'), FA.img('zones/tanaris', '-s')
  FA.isPhoto = id => FA.photos.has(id.replace('zones/', 'z-'));
  FA.img = (id, size = '') => FA.isPhoto(id) ? `img/photo/${id.replace('zones/', 'z-')}${size}.webp` : `img/${DRAWN[id] || id}${size}.webp`;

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
