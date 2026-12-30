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

  // Official screenshots from Blizzard's press center, in img/photo. Take a name out of this list and the page shows our own drawing again.
  FA.photos = new Set('thanes lordaeron excavation dalaran drowned kroldok alcaz blackmaw shaper bfd gnomer smlib stratud barrow hyjal onyxia bg-darkspear bg-alterac bg-warsong z-hyjal z-riverglades z-zephras z-shendralas z-mulgore z-ashenvale z-darkshore z-darnassus z-orgrimmar z-tirisfal z-alterac z-wpl z-stranglethorn z-westfall z-barrens z-needles z-ungoro z-stormwind z-dunmorogh tips factions treasures quests dungeons zones pvp'.split(' '));
  const DRAWN = { factions: 'tips', treasures: 'tips', zones: 'quests' };
  // picture of a place: FA.img('uldaman'), FA.img('zones/tanaris', '-s')
  FA.isPhoto = id => FA.photos.has(id.replace('zones/', 'z-'));
  FA.img = (id, size = '') => FA.isPhoto(id) ? `img/photo/${id.replace('zones/', 'z-')}${size}.webp` : `img/${DRAWN[id] || id}${size}.webp`;

  // a file from db/ once, when somebody needs it
  const files = {}; FA.load = f => files[f] ??= new Promise((ok, no) => { const s = document.createElement('script'); s.src = `db/${f}.js`; s.onload = ok; s.onerror = no; document.head.append(s); });

  // real icons from the game; crest is the icon of a class
  FA.wow = (name, size, x = '') => `<img src="https://wow.zamimg.com/images/wow/icons/large/${name}.jpg" width="${size}" height="${size}" alt="" ${x}>`;
  FA.crest = (id, size) => FA.wow('classicon_' + id, size, 'class="crest"');
}
