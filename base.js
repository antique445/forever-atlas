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

  // real icons from the game; crest is the icon of a class
  FA.wow = (name, size, x = '') => `<img src="https://wow.zamimg.com/images/wow/icons/large/${name}.jpg" width="${size}" height="${size}" alt="" ${x}>`;
  FA.crest = (id, size) => FA.wow('classicon_' + id, size, 'class="crest"');
}
