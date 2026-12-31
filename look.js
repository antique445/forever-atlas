// Two looks of the same site: "calm" (quiet, thin lines, menus on top) and "stone" (heavy frames, icons on the left).
// The button is under "Your character". A link with ?look=stone or ?look=calm works too. This file runs before anything is drawn.
{
  const H = document.documentElement, home = document.currentScript.dataset.css === 'home', FIRST = 'calm';
  let l; try { const q = new URLSearchParams(location.search).get('look'); if (q === 'calm' || q === 'stone') localStorage.setItem('fa-look', q); l = localStorage.getItem('fa-look'); } catch { /* private mode */ }
  l = l === 'stone' || l === 'calm' ? l : FIRST; H.dataset.look = l;
  const css = f => `<link rel="stylesheet" href="${f}">`, G = 'https://fonts.googleapis.com/css2?family=';
  document.write(l === 'stone'
    ? css(G + 'Fira+Sans:ital,wght@0,400;0,500;0,700;1,500&family=Skranji:wght@400;700&display=swap') + css('style.css') + (home ? '' : css('guide.css'))
    : css(G + 'Instrument+Sans:ital,wdth,wght@0,75..100,400..700;1,75..100,400..700&display=swap') + css(home ? 'calm-home.css' : 'calm.css'));
  document.write(css('extra.css') + (location.protocol === 'file:' ? '' : '<link rel="manifest" href="site.webmanifest">') + '<link rel="apple-touch-icon" href="img/icon-180.png"><meta name="theme-color" content="#0f1114">');
}
