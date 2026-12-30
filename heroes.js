// Hand-drawn heroes, one for each class, standing in their own land.
// Only the left half of a figure is drawn; the right half is its mirror in shadow, so light always comes from the left.
{
  const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
  const L = (d, c, w = 4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;

  // ---------- body parts, left half, feet at 0, up is negative ----------
  const legs = c => P('M-8-20L-10-290-98-290-94-150-86-20z', c.cloth) + P('M-14-104L-88-112-98-20-122 0H-12z', c.plate) + P('M-14-104L-88-112-91-90-14-82z', c.trim) + P('M-10-160L-54-196-100-164-94-112-14-104z', c.plate2) + L('M-54-196L-54-112', c.dark, 4)
    + P('M0-300L-94-300-124-196-76-168-46-226-46-150 0-128z', c.tab) + P('M0-300L-94-300-124-196-76-168-46-226-40-300z', c.plate) + L('M-94-262L-52-262', c.trim, 6);
  const robe = c => P('M0 0H-132Q-96-150-84-300H0z', c.cloth) + P('M0 0H-52Q-34-150-30-300H0z', c.tab) + P('M-132 0Q-128-20-122-40L0-30V0z', c.trim) + L('M-52-34Q-40-160-32-296', c.trim, 6) + L('M-96-46Q-80-150-70-280', c.dark, 4);
  const torso = c => P('M0-290H-84L-108-430-74-494H0z', c.plate) + P('M0-468L-64-474-92-416-48-366 0-380z', c.plate2) + L('M0-380L-48-366-92-416', c.dark, 4) + P('M0-324H-88L-84-282H0z', c.dark) + P('M0-336L-30-326-30-280 0-268z', c.trim);
  const pad = c => ({
    plate: P('M-56-494Q-84-566-160-552-226-536-218-440L-178-414Q-130-444-78-444z', c.plate2) + P('M-218-440L-178-414Q-130-444-78-444L-72-468Q-140-470-212-468z', c.trim) + P('M-120-546L-150-618-168-540zM-176-540L-226-592-206-506z', c.trim),
    round: P('M-54-496Q-90-574-170-548-232-516-206-428-160-452-80-446z', c.plate2) + P('M-206-428Q-160-452-80-446L-74-466Q-150-476-214-456z', c.trim) + `<circle cx="-146" cy="-506" r="18" fill="${c.trim}"/>`,
    leaf: P('M-54-494Q-100-560-206-556-190-520-222-486-188-478-196-434-140-456-78-444z', c.plate2) + L('M-66-478Q-120-520-190-536M-74-462Q-130-484-198-478', c.trim, 6),
    fur: P('M-52-496Q-80-556-122-540-150-572-168-526-206-532-198-490-228-466-200-446-196-416-166-430-140-414-122-438L-78-444z', c.plate2) + P('M-60-488Q-90-526-130-516-160-520-176-484L-150-452-82-452z', c.trim),
    leather: P('M-56-492Q-92-544-152-530-190-514-186-440L-150-424-80-446z', c.plate2) + P('M-186-440L-150-424-80-446-78-466-150-452-190-466z', c.trim) + L('M-86-506L-150-504M-84-488L-168-484', c.dark, 4),
    cloth: P('M-52-496Q-120-530-226-538L-190-476-176-430-80-448z', c.plate2) + P('M-226-538L-190-476-176-430-160-438-176-484z', c.trim),
    skull: P('M-54-494Q-86-566-150-556-214-540-206-470L-190-430-120-436-78-448z', c.plate2) + P('M-190-520l26-8 6 26-26 6zM-140-526l24-2 0 24-22 4z', c.dark) + P('M-196-452l10 26 12-26 12 28 12-28 12 24 10-26z', c.plate2) + P('M-166-554Q-208-590-198-640-168-606-134-560zM-208-500Q-256-520-262-566-232-536-196-528z', c.trim)
  })[c.pad];
  // arms: planted on a weapon, held low, or raised to cast
  const arm = c => ({
    plant: P('M-88-470L-146-446-184-330-150-286-28-300V-354L-118-352-96-416z', c.cloth) + P('M-190-344L-158-282-40-292V-362L-92-372z', c.plate2) + P('M-158-282L-190-344-168-352-138-292z', c.trim) + P('M4-376L-40-372-46-294 4-288z', c.glove) + L('M-42-350H0M-44-324H0', c.dark, 4),
    low: P('M-88-470L-150-450-206-330-168-306-104-400z', c.cloth) + P('M-164-384L-232-288-204-256-158-276-122-352z', c.plate2) + P('M-232-288L-204-256-190-266-216-306z', c.trim) + P('M-240-286L-206-250-222-214-262-222-270-262z', c.glove),
    cast: P('M-88-470L-148-440-214-404-226-448-152-484z', c.cloth) + P('M-150-486L-236-456-270-516-236-540-200-508z', c.plate2) + P('M-236-456L-270-516-256-528-222-464z', c.trim) + P('M-272-528L-238-544-226-592-246-612-278-600-292-560z', c.glove)
  })[c.arm];
  const face = c => P('M0-604Q-44-604-44-556L-38-516-16-490H0z', c.skin) + P('M-8-546H-32V-538L-8-534z', c.eye) + P('M0-542L-9-518H0z', '#000', 'opacity=".32"');
  const head = c => ({
    helm: P('M0-622Q-54-618-56-556L-50-506-22-478H0z', c.plate2) + P('M0-560H-40L-34-528-10-520V-478H0z', c.dark) + P('M-12-552H-36L-32-538-12-536z', c.eye) + P('M0-640L-14-626V-566H0z', c.trim) + P('M-52-586Q-104-590-112-660-74-622-38-614z', c.trim),
    crown: P('M0-622Q-54-618-56-556L-50-506-22-478H0z', c.plate2) + P('M0-560H-38L-34-530-10-524V-478H0z', c.dark) + P('M-12-552H-34L-30-540-12-538z', c.eye) + P('M0-664L-16-610H0zM-26-644L-40-600-14-608zM-54-620L-58-576-38-594z', c.trim) + P('M0-606H-54L-56-586H0z', c.trim),
    hood: face(c) + P('M0-640Q-78-630-78-540L-70-478-30-468Q-44-500-44-546-38-586 0-592z', c.plate2) + L('M0-592Q-38-586-44-546-44-500-30-470', c.trim, 7),
    mask: face(c) + P('M0-524L-42-534-36-508-14-480H0z', c.cloth) + P('M0-636Q-74-630-74-540L-66-476-30-466Q-46-506-46-556L0-574z', c.plate2) + L('M0-574L-46-556Q-46-506-32-468', c.trim, 6),
    mane: P('M0-634Q-72-640-82-560-104-500-78-440L-40-474 0-468z', c.hair) + face(c) + P('M0-618Q-52-620-50-556L-30-588 0-596z', c.hair) + P('M0-520L-28-516-24-470 0-440z', c.beard || c.skin),
    wolf: face(c) + P('M0-650Q-52-656-70-590L-88-480-56-452-46-560-24-584H0z', c.plate2) + P('M-28-644L-62-694-70-616z', c.plate2) + P('M-40-644L-58-672-62-626z', c.dark) + P('M-10-618l-22-4 6 14z', c.eye) + P('M-44-566l6 22 8-24 8 20 8-24z', '#fff'),
    antler: P('M0-634Q-72-640-80-560-96-500-70-446L-40-474 0-468z', c.hair) + face(c) + P('M0-618Q-52-620-50-556L-30-590 0-596z', c.hair) + P('M0-520L-26-516-20-478 0-456z', c.beard) + L('M-26-620Q-60-660-104-670-150-690-160-752M-84-668Q-92-716-72-764M-128-684Q-168-690-198-672', c.trim, 13),
    horned: face(c) + P('M0-644Q-80-634-80-540L-72-474-30-464Q-46-500-46-548-40-590 0-598z', c.plate2) + L('M0-598Q-40-590-46-548-46-500-32-466', c.trim, 7) + P('M-44-624Q-120-628-138-704-150-740-128-776-122-706-34-658z', c.trim),
    hat: P('M0-600Q-58-600-62-540L-74-452-40-440 0-470z', c.hair) + face(c) + P('M0-560L-34-566-36-552 0-550z', c.hair) + P('M0-518L-34-522-32-460-14-412 0-396z', c.hair) + P('M0-592L-120-576Q-88-622-48-626L-14-760 10-800 0-592z', c.plate2) + P('M0-616L-50-626-54-598 0-592z', c.trim),
    halo: P('M0-630Q-66-634-70-560-84-500-64-440L-34-470 0-468z', c.hair) + face(c) + P('M0-616Q-52-620-50-552L-34-584 0-598z', c.hair) + P('M0-606L-52-598-50-584 0-592z', c.trim) + P('M0-628L-12-606 0-588z', c.trim)
  })[c.head];
  const cape = c => c.cape ? P('M0-480L-96-470Q-150-250-190-10L-150-26-120-4-80-24-40-4 0-20z', c.cape) + L('M-110-440Q-140-240-150-60M-76-440Q-90-240-92-60', c.dark, 4) : '';

  const half = c => cape(c) + (c.legs === 'robe' ? robe(c) : legs(c)) + torso(c) + (c.arm === 'plant' ? '' : arm(c)) + pad(c) + head(c);
  // the mirror: same drawing, darker
  const body = (c, f = 'brightness(.66) saturate(1.15)') => { const h = half(c); return `<g>${h}</g><g transform="scale(-1 1)" style="filter:${c.shade || f}">${c.right ? half(c.right) : h}</g>`; };
  const hands = c => c.arm === 'plant' ? `<g>${arm(c)}</g><g transform="scale(-1 1)" style="filter:brightness(.7)">${arm(c)}</g>` : '';

  // ---------- weapons and magic ----------
  const flame = (x, y, s, a, b, c) => `<g transform="translate(${x} ${y}) scale(${s})">${P('M0-150C18-112 60-92 52-40 46-8 22 4 0 4S-46-8-52-40C-58-78-28-88-24-120-12-108-8-96-8-84 4-100 6-126 0-150z', a)}${P('M2-98C14-74 36-62 30-30 26-8 14 0 0 0S-26-8-30-30C-32-52-14-60-12-80-4-70-2-60-2-52 4-64 6-82 2-98z', b)}${P('M0-50C6-38 18-32 14-16 12-4 6 0 0 0S-12-4-14-16 -4-36 0-50z', c)}</g>`;
  const orb = (x, y, r, a, b, c) => `<circle cx="${x}" cy="${y}" r="${r * 1.9}" fill="${a}" opacity=".22"/><circle cx="${x}" cy="${y}" r="${r * 1.35}" fill="${a}" opacity=".35"/><circle cx="${x}" cy="${y}" r="${r}" fill="${b}"/><circle cx="${x - r * .28}" cy="${y - r * .3}" r="${r * .45}" fill="${c}"/>`;
  const shard = (x, y, s, a, b, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${P('M0-70L-24-10 0 60 24-10z', a)}${P('M0-70L24-10 0 60z', b)}${P('M0-70L-24-10 0-22z', '#fff', 'opacity=".55"')}</g>`;
  const sword = P('M-24-330L-24 30 0 74V-330z', '#dfe6ea') + P('M24-330L24 30 0 74V-330z', '#8f9ea8') + L('M0-320V40', '#5f6f7a', 5) + P('M-96-352L-84-318H84L96-352 60-346H-60z', '#e0a64a') + P('M0-352H60L96-352 84-318H0z', '#9c6526') + P('M-13-452H13V-346H-13z', '#4a2618') + `<circle cx="0" cy="-466" r="22" fill="#e0a64a"/><circle cx="-6" cy="-472" r="9" fill="#ffe2a0"/>`;
  const hammer = P('M-13-410H13V-40H-13z', '#6b3b2a') + P('M-13-96H13V-70H-13z', '#f2c35a') + `<g transform="translate(0 -10)">${P('M-108-64H0V74H-108L-124 50V-40z', '#f4efe2')}${P('M0-64H108L124-40V50L108 74H0z', '#b9a990')}${P('M-108-64H108L90-84H-90z', '#fffaf0')}${P('M-34-84H34V74H-34z', '#f2c35a')}${P('M4-84H34V74H4z', '#b57a2c')}${P('M0-46L-18 4 0 48 18 4z', '#ff8dc4')}</g><circle cx="0" cy="-420" r="20" fill="#f2c35a"/>`;
  const dagger = (x, r) => `<g transform="translate(${x} -236) rotate(${r})">${P('M-13 26L-13 128 0 196V26z', '#e8ecf0')}${P('M13 26L13 128 0 196V26z', '#8b95a2')}${P('M-34 14H34V30H-34z', '#e9d85a')}${P('M-8-34H8V16H-8z', '#2a2433')}</g>`;

  // ---------- land ----------
  const G = (id, stops, a = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${id}" ${a}>${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const pine = (x, y, s, a, b) => `<g transform="translate(${x} ${y}) scale(${s})">${P('M0-300L-70-170H-40L-100-60H-10V0H10V-60H100L40-170H70z', a)}${P('M0-300L70-170H40L100-60H0z', b)}</g>`;
  const banner = (x, y, s, a, b) => `<g transform="translate(${x} ${y}) scale(${s})">${P('M-5-330H5V0H-5z', '#2a1210')}${P('M5-322H92L78-236 96-150 48-176 5-140z', a)}${P('M50-322H92L78-236 96-150 48-176z', b)}</g>`;
  const wolf = `${P('M-150 0L-138-86Q-150-150-112-172L-132-216-88-188-46-204-36-166-6-150-12-126-54-118-34-60-30 0H-56L-66-52-96-60-108 0z', '#d9d3c2')}${P('M-112-172Q-70-180-54-118L-34-60-30 0H-56L-66-52-96-60-84-120z', '#8d9484')}${P('M-60-168l14 4-8 9z', '#1c2a1d')}${P('M-138-86Q-190-90-196-140-170-110-134-118z', '#8d9484')}`;
  const bear = P('M-190 0L-186-90Q-200-190-110-206-60-214-20-190L10-216 26-186Q66-178 70-140L104-120 98-96 52-86 40-60 34 0H-14L-22-50-90-56-104 0z', '#241106');
  const cat = P('M-120 0L-110-70Q-124-130-60-138L20-136 38-172 52-146 76-168 82-134 96-112 74-96 50-92 56 0H26L14-56-50-62-66 0zM-112-120Q-170-130-168-190-146-150-104-140z', '#241106');

  const ART = {
    warrior: {
      c: { legs: 'plate', arm: 'plant', pad: 'plate', head: 'helm', cloth: '#5b2a20', plate: '#8e8f96', plate2: '#c3c3c6', trim: '#d8953f', dark: '#33211f', tab: '#b0261f', glove: '#7a4a32', eye: '#ffd98a', cape: '#8c1c18' },
      ground: '#4a120f', front: () => `<g transform="translate(0 -50) scale(.8)">${sword}</g>`
    },
    paladin: {
      c: { legs: 'plate', arm: 'plant', pad: 'round', head: 'crown', cloth: '#7a3a5e', plate: '#d9cdb8', plate2: '#fbf3df', trim: '#eeb340', dark: '#5a3247', tab: '#e2609c', glove: '#eeb340', eye: '#fff6c8', cape: '#d64a8c' },
      ground: '#571a3e', front: () => `<g transform="translate(0 -56) scale(.88)">${hammer}</g>`
    },
    hunter: {
      c: { legs: 'plate', arm: 'low', pad: 'fur', head: 'wolf', cloth: '#4d5a2c', plate: '#7a5a34', plate2: '#b4a07c', trim: '#e6d9ae', dark: '#2b2413', tab: '#59772f', glove: '#59401f', skin: '#d79a6c', eye: '#2b2413', cape: '#3e5a2a' },
      ground: '#153a24', beside: () => `<g transform="translate(300 0) scale(1.12)">${wolf}</g>`, front: () => `<g transform="translate(-262 -250)">${L('M20-260Q-90-140-86 0T20 260', '#7a4a22', 17)}${L('M20-260Q-78-140-74 0', '#c98a48', 6)}${L('M20-260L20 260', '#f6f1d8', 3)}${P('M-86-26h18V26h-18z', '#e6d9ae')}</g>`
    },
    rogue: {
      c: { legs: 'plate', arm: 'low', pad: 'leather', head: 'mask', cloth: '#2f2a3c', plate: '#443c55', plate2: '#5e5474', trim: '#e9d85a', dark: '#17131f', tab: '#7a1f35', glove: '#17131f', skin: '#c99a78', eye: '#fff06a', cape: '#7a1f35' },
      ground: '#121020', front: () => dagger(-242, 14) + `<g style="filter:brightness(.8)">${dagger(242, -14)}</g>`
    },
    priest: {
      c: { legs: 'robe', arm: 'cast', pad: 'cloth', head: 'halo', cloth: '#f7f3e8', plate: '#efe6cf', plate2: '#fffdf4', trim: '#e6b24a', dark: '#b79a63', tab: '#ffe3a0', glove: '#f0c79a', skin: '#f0c79a', eye: '#4a6aa8', hair: '#f0d48a',
        right: { legs: 'robe', arm: 'cast', pad: 'cloth', head: 'halo', cloth: '#3c2560', plate: '#4a2f74', plate2: '#6b479c', trim: '#c08cff', dark: '#1f1238', tab: '#27153f', glove: '#8d6fd0', skin: '#8d6fd0', eye: '#f0c8ff', hair: '#22123a' } }, shade: 'none',
      ground: '#c9b98f', ground2: '#160b2c', front: () => orb(-262, -662, 34, '#ffe9a0', '#fff6cf', '#fff') + orb(262, -662, 34, '#a56cff', '#7a3fd6', '#f0c8ff')
    },
    shaman: {
      c: { legs: 'plate', arm: 'cast', pad: 'fur', head: 'mane', cloth: '#1c4a7a', plate: '#2f6aa0', plate2: '#5f97bf', trim: '#e8d9b0', dark: '#0f2747', tab: '#b5642c', glove: '#4f8f5a', skin: '#6fae6a', eye: '#d8f6ff', hair: '#20202c', beard: '#20202c', cape: '#174271' },
      ground: '#0c2448', beside: () => [[-300, '#e0563a', '#ffcf6a'], [300, '#3aa0d8', '#d8f6ff']].map(([x, a, b], i) => `<g transform="translate(${x} 6)" ${i ? 'style="filter:brightness(.82)"' : ''}>${P('M-40 0L-46-90H46L40 0z', '#7a4f2c')}${P('M-52-90L-46-176H46L52-90z', a)}${P('M-24-150h16v18h-16zM8-150h16v18H8zM-24-118H24l-8 16h-32z', b)}${P('M-46-176L-96-214-60-222-34-240 0-226 34-240 60-222 96-214 46-176z', '#9c6a3c')}${P('M-24-60H24V-30H-24z', '#a9753f')}</g>`).join(''),
      front: () => flame(-258, -606, .8, '#e8552e', '#ff9a45', '#ffe2a0') + `${orb(258, -650, 30, '#8fe6ff', '#c9f6ff', '#fff')}${L('M258-650L226-712 262-722 236-782M258-650L306-700 292-734 334-776M258-650L322-630', '#fff7b0', 7)}`
    },
    mage: {
      c: { legs: 'robe', arm: 'cast', pad: 'cloth', head: 'hat', cloth: '#2a56b0', plate: '#3a6fd0', plate2: '#4d8be8', trim: '#ffd66a', dark: '#152f6b', tab: '#7fe0f5', glove: '#f0c79a', skin: '#f0c79a', eye: '#1c4f9c', hair: '#eef4fa' },
      ground: '#5fb8d2', beside: () => shard(-320, -120, 1.5, '#8ff0ff', '#3fa8dc', -8) + shard(-262, -30, 1, '#8ff0ff', '#3fa8dc', 12) + shard(322, -110, 1.4, '#8ff0ff', '#3a8cc8', 10) + shard(268, -24, .9, '#8ff0ff', '#3a8cc8', -12),
      front: () => shard(-262, -684, .95, '#c9fbff', '#54c4ee', 0) + orb(262, -664, 34, '#ff9ae0', '#f06ad0', '#ffe0f8') + `<g fill="none" stroke="#ffd9f4" stroke-width="5"><ellipse cx="262" cy="-664" rx="70" ry="20" transform="rotate(-24 262 -664)"/></g>`
    },
    warlock: {
      c: { legs: 'robe', arm: 'cast', pad: 'skull', head: 'horned', cloth: '#3b2360', plate: '#4c2f78', plate2: '#6d4b9c', trim: '#d9c9a6', dark: '#160b26', tab: '#1f1236', glove: '#a896c0', skin: '#8f86a0', eye: '#b8ff4a' },
      ground: '#160b26', front: () => flame(-258, -606, .95, '#4fae1c', '#9cf03a', '#f0ffb0') + flame(258, -606, .95, '#4fae1c', '#9cf03a', '#f0ffb0')
    },
    druid: {
      c: { legs: 'robe', arm: 'low', pad: 'leaf', head: 'antler', cloth: '#5e3a1c', plate: '#7a4c22', plate2: '#5f9a3c', trim: '#f0d9a0', dark: '#34200e', tab: '#3f7a34', glove: '#c98a5c', skin: '#c98a5c', eye: '#fff0a0', hair: '#e8e0d0', beard: '#e8e0d0' },
      ground: '#4e2006', beside: () => `<g transform="translate(-300 4) scale(1.15)">${bear}<circle cx="38" cy="-142" r="6" fill="#ffc04d"/></g><g transform="translate(296 4) scale(-1.1 1.1)">${cat}<circle cx="66" cy="-122" r="5" fill="#ffc04d"/></g>`,
      front: () => `<g transform="translate(-252 -240)">${L('M0 240Q10 60 0-60T4-300', '#6b4220', 18)}${L('M-4 230Q4 60-6-60T-2-290', '#a8703a', 6)}${L('M4-300Q-60-330-50-390-10-430 40-396 66-350 24-330', '#6b4220', 14)}${orb(4, -366, 20, '#c9f06a', '#e8ff9a', '#fff')}</g>`
    }
  };

  let n = 0;
  // the hero alone, for the character window
  FA.hero = id => { const a = ART[id]; return `<g filter="url(#paint)">${a.back ? a.back() : ''}${body({ ...a.c, shade: a.shade })}${a.front ? a.front() : ''}${hands(a.c)}</g>`; };
  // light from the upper left, folds and a little grain, so the figures belong in the painted places
  document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="paint" x="-15%" y="-10%" width="130%" height="120%" color-interpolation-filters="sRGB">
    <feColorMatrix in="SourceGraphic" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .30 .45 .15 .35 0" result="lum"/><feGaussianBlur in="lum" stdDeviation="7" result="soft"/>
    <feDiffuseLighting in="soft" surfaceScale="26" diffuseConstant="1.22" lighting-color="#fff4e2" result="lit"><feDistantLight azimuth="232" elevation="54"/></feDiffuseLighting>
    <feTurbulence type="fractalNoise" baseFrequency=".022 .011" numOctaves="4" seed="4" result="n"/><feColorMatrix in="n" values=".9 0 0 0 .5  .9 0 0 0 .5  .9 0 0 0 .5  0 0 0 0 1" result="grain"/>
    <feBlend in="SourceGraphic" in2="lit" mode="multiply" result="a"/><feBlend in="a" in2="grain" mode="multiply" result="b"/>
    <feGaussianBlur in="SourceAlpha" stdDeviation="5" result="edge"/><feOffset in="edge" dx="7" dy="9" result="off"/><feComposite in="SourceAlpha" in2="off" operator="out" result="rim"/><feFlood flood-color="#fff3d0" flood-opacity=".5"/><feComposite in2="rim" operator="in" result="glow"/>
    <feMerge result="all"><feMergeNode in="b"/><feMergeNode in="glow"/></feMerge><feComposite in="all" in2="SourceAlpha" operator="in"/></filter></svg>`);
  // the hero with their animals, stones or totems
  FA.party = id => `<ellipse cx="10" cy="4" rx="240" ry="24" fill="#000" opacity=".4"/><g filter="url(#paint)">${ART[id].beside ? ART[id].beside() : ''}</g>${FA.hero(id)}`;
}
