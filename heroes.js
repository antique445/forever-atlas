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
      land: u => `<defs>${G(u + 's', [[0, '#7d1f1a'], [.55, '#e0622c'], [1, '#ffc065']])}</defs><rect width="900" height="900" fill="url(#${u}s)"/><circle cx="450" cy="430" r="236" fill="#ffd98a"/><circle cx="450" cy="430" r="300" fill="#ffd98a" opacity=".25"/>
        ${P('M-20 640L90 470 160 540 250 420 330 560 430 500 560 590 660 440 740 540 830 460 930 620V900H-20z', '#a53a24')}${P('M-20 700Q200 600 450 660T930 640V900H-20z', '#6f1f19')}
        ${banner(110, 720, 1, '#d93a28', '#8f1c18')}${banner(700, 700, .9, '#d93a28', '#8f1c18')}${L('M210 760L170 560M250 770L276 590M640 770L668 580M800 760L776 600', '#2a0f0e', 9)}${P('M170 560l-16 6 8-44 18 36zM276 590l-14-4 20-42 4 44zM668 580l-14-4 20-42 4 44z', '#d8c9b8')}`,
      ground: '#4a120f', front: () => `<g transform="translate(0 -50) scale(.8)">${sword}</g>`
    },
    paladin: {
      c: { legs: 'plate', arm: 'plant', pad: 'round', head: 'crown', cloth: '#7a3a5e', plate: '#d9cdb8', plate2: '#fbf3df', trim: '#eeb340', dark: '#5a3247', tab: '#e2609c', glove: '#eeb340', eye: '#fff6c8', cape: '#d64a8c' },
      land: u => `<defs>${G(u + 's', [[0, '#5e1f49'], [.6, '#c9588f'], [1, '#ffcf9c']])}</defs><rect width="900" height="900" fill="url(#${u}s)"/>
        <g opacity=".5">${[-64, -40, -18, 0, 18, 40, 64].map(a => `<path d="M450 330L410-420H490z" fill="#ffe9b8" transform="rotate(${a} 450 330)" opacity=".5"/>`).join('')}</g>
        ${[[60, 250], [220, 150], [680, 150], [840, 250]].map(([x, t]) => P(`M${x - 52} 780V${t + 110}Q${x - 52} ${t + 30} ${x} ${t - 30} ${x + 52} ${t + 30} ${x + 52} ${t + 110}V780z`, '#8d2f63') + P(`M${x - 34} 780V${t + 116}Q${x - 34} ${t + 54} ${x} ${t + 14} ${x + 34} ${t + 54} ${x + 34} ${t + 116}V780z`, '#ffd99a') + L(`M${x} ${t + 14}V780M${x - 34} ${t + 220}H${x + 34}M${x - 34} ${t + 360}H${x + 34}`, '#8d2f63', 8)).join('')}
        <circle cx="450" cy="318" r="176" fill="#fff1c9"/><circle cx="450" cy="318" r="214" fill="none" stroke="#fff1c9" stroke-width="10" opacity=".7"/>`,
      ground: '#571a3e', front: () => `<g transform="translate(0 -56) scale(.88)">${hammer}</g>`
    },
    hunter: {
      c: { legs: 'plate', arm: 'low', pad: 'fur', head: 'wolf', cloth: '#4d5a2c', plate: '#7a5a34', plate2: '#b4a07c', trim: '#e6d9ae', dark: '#2b2413', tab: '#59772f', glove: '#59401f', skin: '#d79a6c', eye: '#2b2413', cape: '#3e5a2a' },
      land: u => `<defs>${G(u + 's', [[0, '#1f5a4a'], [.6, '#8fbf5a'], [1, '#f0eaa0']])}</defs><rect width="900" height="900" fill="url(#${u}s)"/><circle cx="600" cy="300" r="120" fill="#fbf6c4"/><circle cx="600" cy="300" r="170" fill="#fbf6c4" opacity=".25"/>
        ${P('M-20 560L140 340 260 480 380 380 540 560 700 420 930 580V900H-20z', '#5d9a62')}${[[60, 1.1], [190, .9], [300, .75], [610, .8], [720, 1], [860, 1.2]].map(([x, s]) => pine(x, 720, s, '#2f6f4a', '#245a3e')).join('')}${[[-10, 1.7], [900, 1.75]].map(([x, s]) => pine(x, 860, s, '#174a35', '#103a2a')).join('')}`,
      ground: '#153a24', beside: () => `<g transform="translate(300 0) scale(1.12)">${wolf}</g>`, front: () => `<g transform="translate(-262 -250)">${L('M20-260Q-90-140-86 0T20 260', '#7a4a22', 17)}${L('M20-260Q-78-140-74 0', '#c98a48', 6)}${L('M20-260L20 260', '#f6f1d8', 3)}${P('M-86-26h18V26h-18z', '#e6d9ae')}</g>`
    },
    rogue: {
      c: { legs: 'plate', arm: 'low', pad: 'leather', head: 'mask', cloth: '#2f2a3c', plate: '#443c55', plate2: '#5e5474', trim: '#e9d85a', dark: '#17131f', tab: '#7a1f35', glove: '#17131f', skin: '#c99a78', eye: '#fff06a', cape: '#7a1f35' },
      land: u => `<defs>${G(u + 's', [[0, '#1b1a30'], [1, '#565a8c']])}</defs><rect width="900" height="900" fill="url(#${u}s)"/><circle cx="450" cy="300" r="214" fill="#fff3a0"/><circle cx="378" cy="250" r="34" fill="#ecd976"/><circle cx="520" cy="372" r="46" fill="#ecd976"/><circle cx="526" cy="220" r="20" fill="#ecd976"/>
        ${[[60, 90], [160, 200], [760, 110], [840, 260], [690, 60], [230, 60]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#fff"/>`).join('')}
        ${P('M-20 900V520L60 440 140 520V600H210V470L280 390 350 470V640H560V500L640 410 720 500V580H770V460L850 380 930 460V900z', '#2f2f52')}${P('M170 560h20v28h-20zM262 500h20v28h-20zM620 520h20v28h-20zM668 600h20v28h-20zM836 480h20v28h-20zM50 560h20v28h-20z', '#ffd24a')}
        ${P('M-20 900V700L160 620 340 720H600L760 610 930 700V900z', '#1b1830')}`,
      ground: '#121020', front: () => dagger(-242, 14) + `<g style="filter:brightness(.8)">${dagger(242, -14)}</g>`
    },
    priest: {
      c: { legs: 'robe', arm: 'cast', pad: 'cloth', head: 'halo', cloth: '#f7f3e8', plate: '#efe6cf', plate2: '#fffdf4', trim: '#e6b24a', dark: '#b79a63', tab: '#ffe3a0', glove: '#f0c79a', skin: '#f0c79a', eye: '#4a6aa8', hair: '#f0d48a',
        right: { legs: 'robe', arm: 'cast', pad: 'cloth', head: 'halo', cloth: '#3c2560', plate: '#4a2f74', plate2: '#6b479c', trim: '#c08cff', dark: '#1f1238', tab: '#27153f', glove: '#8d6fd0', skin: '#8d6fd0', eye: '#f0c8ff', hair: '#22123a' } }, shade: 'none',
      land: u => `<defs>${G(u + 'a', [[0, '#8ec5e8'], [1, '#fff2cf']])}${G(u + 'b', [[0, '#170d2e'], [1, '#5a3292']])}</defs><rect width="450" height="900" fill="url(#${u}a)"/><rect x="450" width="450" height="900" fill="url(#${u}b)"/>
        <path d="M450 90A230 230 0 00450 550z" fill="#fffbe6"/><path d="M450 90A230 230 0 01450 550z" fill="#2a1650"/><path d="M450 54A266 266 0 00450 586" fill="none" stroke="#fffbe6" stroke-width="8"/><path d="M450 54A266 266 0 01450 586" fill="none" stroke="#a56cff" stroke-width="8"/>
        ${[-80, -62, -44, -26].map(a => `<path d="M450 320L440-300H460z" fill="#fff" opacity=".45" transform="rotate(${a} 450 320)"/>`).join('')}
        ${P('M-20 760V470L40 380 100 470V560H170V430L230 340 290 430V600H450V900H-20z', '#dcd2b8')}${P('M450 900V600H610V430L670 340 730 430V560H800V470L860 380 920 470V900z', '#241243')}${P('M216 440h28v60h-28zM28 480h24v50h-24z', '#fff6d0')}${P('M656 440h28v60h-28zM848 480h24v50h-24z', '#c08cff')}
        ${L('M620 220Q700 180 760 230M640 300Q740 260 830 320', '#a56cff', 6)}`,
      ground: '#c9b98f', ground2: '#160b2c', front: () => orb(-262, -662, 34, '#ffe9a0', '#fff6cf', '#fff') + orb(262, -662, 34, '#a56cff', '#7a3fd6', '#f0c8ff')
    },
    shaman: {
      c: { legs: 'plate', arm: 'cast', pad: 'fur', head: 'mane', cloth: '#1c4a7a', plate: '#2f6aa0', plate2: '#5f97bf', trim: '#e8d9b0', dark: '#0f2747', tab: '#b5642c', glove: '#4f8f5a', skin: '#6fae6a', eye: '#d8f6ff', hair: '#20202c', beard: '#20202c', cape: '#174271' },
      land: u => `<defs>${G(u + 's', [[0, '#0b1f4a'], [.7, '#2f6fb8'], [1, '#9adcf2']])}</defs><rect width="900" height="900" fill="url(#${u}s)"/>
        ${P('M-20-20H920V120Q840 190 740 140 640 210 540 150 440 220 330 150 230 210 130 140 50 190-20 130z', '#0a1836')}${P('M-20-20H920V60Q820 120 700 80 560 130 430 80 280 130 150 76 60 110-20 70z', '#152c5c')}
        ${P('M170 130L110 330H168L96 560 262 280H196L252 130z', '#fff7b0')}${P('M742 130L700 290H748L690 480 832 250H776L816 130z', '#fff7b0')}
        ${P('M-20 660L120 480 220 580 340 440 470 600 600 470 730 590 840 500 930 620V900H-20z', '#1f4f8c')}${P('M-20 740Q260 660 460 710T930 700V900H-20z', '#123462')}`,
      ground: '#0c2448', beside: () => [[-300, '#e0563a', '#ffcf6a'], [300, '#3aa0d8', '#d8f6ff']].map(([x, a, b], i) => `<g transform="translate(${x} 6)" ${i ? 'style="filter:brightness(.82)"' : ''}>${P('M-40 0L-46-90H46L40 0z', '#7a4f2c')}${P('M-52-90L-46-176H46L52-90z', a)}${P('M-24-150h16v18h-16zM8-150h16v18H8zM-24-118H24l-8 16h-32z', b)}${P('M-46-176L-96-214-60-222-34-240 0-226 34-240 60-222 96-214 46-176z', '#9c6a3c')}${P('M-24-60H24V-30H-24z', '#a9753f')}</g>`).join(''),
      front: () => flame(-258, -606, .8, '#e8552e', '#ff9a45', '#ffe2a0') + `${orb(258, -650, 30, '#8fe6ff', '#c9f6ff', '#fff')}${L('M258-650L226-712 262-722 236-782M258-650L306-700 292-734 334-776M258-650L322-630', '#fff7b0', 7)}`
    },
    mage: {
      c: { legs: 'robe', arm: 'cast', pad: 'cloth', head: 'hat', cloth: '#2a56b0', plate: '#3a6fd0', plate2: '#4d8be8', trim: '#ffd66a', dark: '#152f6b', tab: '#7fe0f5', glove: '#f0c79a', skin: '#f0c79a', eye: '#1c4f9c', hair: '#eef4fa' },
      land: u => `<defs>${G(u + 's', [[0, '#17407e'], [.55, '#36a5cf'], [1, '#d6fbff']])}</defs><rect width="900" height="900" fill="url(#${u}s)"/><circle cx="450" cy="330" r="210" fill="#e4fdff" opacity=".9"/><circle cx="450" cy="330" r="252" fill="none" stroke="#ffd66a" stroke-width="5" opacity=".9"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<g transform="rotate(${a} 450 330)">${P('M450 60L464 78 450 96 436 78z', '#ffd66a')}</g>`).join('')}
        ${P('M90 900V420L70 400V360H190V400L170 420V900z', '#3f6fae')}${P('M60 360L130 200 200 360z', '#6b4fc0')}${P('M130 200L200 360H130z', '#4a3596')}${P('M116 450h28v60h-28zM116 600h28v60h-28z', '#fff1b0')}
        ${P('M730 900V500L714 484V450H806V484L790 500V900z', '#3f6fae')}${P('M700 450L760 320 820 450z', '#6b4fc0')}${P('M760 320L820 450H760z', '#4a3596')}${P('M748 530h24v50h-24z', '#fff1b0')}
        ${P('M-20 780L90 680 170 740 300 650 430 760 580 670 700 750 800 680 930 770V900H-20z', '#a8e8f4')}`,
      ground: '#5fb8d2', beside: () => shard(-320, -120, 1.5, '#8ff0ff', '#3fa8dc', -8) + shard(-262, -30, 1, '#8ff0ff', '#3fa8dc', 12) + shard(322, -110, 1.4, '#8ff0ff', '#3a8cc8', 10) + shard(268, -24, .9, '#8ff0ff', '#3a8cc8', -12),
      front: () => shard(-262, -684, .95, '#c9fbff', '#54c4ee', 0) + orb(262, -664, 34, '#ff9ae0', '#f06ad0', '#ffe0f8') + `<g fill="none" stroke="#ffd9f4" stroke-width="5"><ellipse cx="262" cy="-664" rx="70" ry="20" transform="rotate(-24 262 -664)"/></g>`
    },
    warlock: {
      c: { legs: 'robe', arm: 'cast', pad: 'skull', head: 'horned', cloth: '#3b2360', plate: '#4c2f78', plate2: '#6d4b9c', trim: '#d9c9a6', dark: '#160b26', tab: '#1f1236', glove: '#a896c0', skin: '#8f86a0', eye: '#b8ff4a' },
      land: u => `<defs>${G(u + 's', [[0, '#150a28'], [.6, '#3f2a78'], [1, '#7fc93a']])}</defs><rect width="900" height="900" fill="url(#${u}s)"/>
        <ellipse cx="450" cy="380" rx="236" ry="290" fill="#9cf03a"/><ellipse cx="450" cy="380" rx="196" ry="250" fill="#d9ff7a"/><ellipse cx="450" cy="380" rx="150" ry="200" fill="#f6ffc0"/>
        ${P('M190 900V360L150 240 214 300Q220 90 420 20L400 70Q280 130 270 330V900z', '#1f1238')}${P('M710 900V360L750 240 686 300Q680 90 480 20L500 70Q620 130 630 330V900z', '#170c2c')}${P('M226 420l-34-20 30-10zM230 540l-40-20 36-14zM674 420l34-20-30-10zM670 540l40-20-36-14z', '#6d4b9c')}
        ${P('M-20 760L60 560 100 700 150 620 200 780zM930 760L850 540 800 700 760 610 700 780z', '#241343')}`,
      ground: '#160b26', front: () => flame(-258, -606, .95, '#4fae1c', '#9cf03a', '#f0ffb0') + flame(258, -606, .95, '#4fae1c', '#9cf03a', '#f0ffb0')
    },
    druid: {
      c: { legs: 'robe', arm: 'low', pad: 'leaf', head: 'antler', cloth: '#5e3a1c', plate: '#7a4c22', plate2: '#5f9a3c', trim: '#f0d9a0', dark: '#34200e', tab: '#3f7a34', glove: '#c98a5c', skin: '#c98a5c', eye: '#fff0a0', hair: '#e8e0d0', beard: '#e8e0d0' },
      land: u => `<defs>${G(u + 's', [[0, '#7a2a0c'], [.6, '#f08a2a'], [1, '#ffe08a']])}</defs><rect width="900" height="900" fill="url(#${u}s)"/><circle cx="450" cy="300" r="200" fill="#fff0b8"/><circle cx="450" cy="300" r="250" fill="#fff0b8" opacity=".25"/>
        ${P('M-30 900V-20H110Q90 200 120 420 140 640 190 900zM930 900V-20H790Q812 220 780 440 760 660 710 900z', '#4a1f0a')}${L('M100 330Q200 300 250 210M800 360Q710 320 660 230M96 180Q150 160 190 90M810 190Q760 160 730 80', '#4a1f0a', 26)}
        ${[[40, 40, 120], [180, 70, 96], [270, 170, 74], [130, 190, 70], [860, 50, 120], [720, 60, 94], [636, 190, 70], [780, 200, 74], [340, 10, 70], [570, 6, 70]].map(([x, y, r]) => `<circle cx="${x + 8}" cy="${y + 12}" r="${r}" fill="#a83c0c"/><circle cx="${x}" cy="${y}" r="${r * .88}" fill="#e0621a"/><circle cx="${x - r * .24}" cy="${y - r * .24}" r="${r * .5}" fill="#ff9a3a"/>`).join('')}
        ${P('M-20 760Q220 660 450 720T930 700V900H-20z', '#8a3a0e')}`,
      ground: '#4e2006', beside: () => `<g transform="translate(-300 4) scale(1.15)">${bear}<circle cx="38" cy="-142" r="6" fill="#ffc04d"/></g><g transform="translate(296 4) scale(-1.1 1.1)">${cat}<circle cx="66" cy="-122" r="5" fill="#ffc04d"/></g>`,
      front: () => `<g transform="translate(-252 -240)">${L('M0 240Q10 60 0-60T4-300', '#6b4220', 18)}${L('M-4 230Q4 60-6-60T-2-290', '#a8703a', 6)}${L('M4-300Q-60-330-50-390-10-430 40-396 66-350 24-330', '#6b4220', 14)}${orb(4, -366, 20, '#c9f06a', '#e8ff9a', '#fff')}</g>`
    }
  };

  let n = 0;
  // the hero alone, for the character window
  FA.hero = id => { const a = ART[id]; return `<g>${a.back ? a.back() : ''}${body({ ...a.c, shade: a.shade })}${a.front ? a.front() : ''}${hands(a.c)}</g>`; };
  FA.heroStage = id => { const a = ART[id]; return { land: a.land('st'), ground: a.ground, figure: `<path d="M-3000 750H-1200Q250 738 450 752T2100 750H4000V2600H-3000z" fill="${a.ground}"/>${a.ground2 ? `<path d="M450 752Q700 764 2100 750H4000V2600H450z" fill="${a.ground2}"/>` : ''}<g transform="translate(450 828)"><ellipse cx="30" cy="2" rx="210" ry="26" fill="#000" opacity=".28"/>${a.beside ? a.beside() : ''}${FA.hero(id)}</g>` }; };
  // the whole picture; x moves the hero, so a page can leave room for text
  FA.heroScene = (id, { x = 450, y = 868, s = 1 } = {}) => {
    const a = ART[id], u = `h${id}${n++}`;
    return `<g>${a.land(u)}</g><g><path d="M-900 ${y - 112}Q${x - 200} ${y - 128} ${x} ${y - 116}T1800 ${y - 118}V1000H-900z" fill="${a.ground}"/>${a.ground2 ? `<path d="M${x} ${y - 118}Q${x + 250} ${y - 106} 1800 ${y - 118}V1000H${x}z" fill="${a.ground2}"/>` : ''}</g>
      <g transform="translate(${x} ${y - 40}) scale(${s})"><ellipse cx="30" cy="2" rx="210" ry="26" fill="#000" opacity=".28"/>${a.beside ? a.beside() : ''}${FA.hero(id)}</g>`;
  };

  // PvP: Alliance and Horde face each other
  FA.duel = () => `<defs>${G('duA', [[0, '#0d2a6a'], [1, '#5f9be8']])}${G('duH', [[0, '#5a0a08'], [1, '#f0703a']])}</defs><path d="M0 0H520L380 900H0z" fill="url(#duA)"/><path d="M520 0H900V900H380z" fill="url(#duH)"/>
    ${P('M-20 640L80 470 170 560 270 440 380 580 430 560 410 900H-20z', '#12337c')}${P('M430 600L560 450 650 540 760 420 920 600V900H390z', '#7a1510')}${banner(66, 690, 1.05, '#3f7be0', '#1f4aa0')}${banner(792, 690, 1.05, '#e03a28', '#8f1c18')}
    <path d="M520 0L470 320 520 330 380 900 450 560 405 550 480 0z" fill="#fff6cf"/>${P('M-20 730Q220 690 420 712L380 920H-20z', '#0a1f52')}${P('M420 712Q660 690 920 736V920H380z', '#430806')}
    <g transform="translate(206 836) scale(.8)">${FA.hero('paladin')}</g><g transform="translate(664 836) scale(.76)">${FA.hero('shaman')}</g>`;

  // Crafting: an anvil between shelves
  FA.workshop = () => {
    const flask = (x, y, a, b) => `<g transform="translate(${x} ${y})">${P('M-9-62H9V-34L30 0H-30L-9-34z', a)}${P('M0-62H9V-34L30 0H0z', b)}${P('M-12-72H12V-60H-12z', '#7a4a22')}</g>`;
    const book = (x, y, h, c) => P(`M${x} ${y}V${y - h}H${x + 22}V${y}z`, c) + P(`M${x} ${y - h + 10}H${x + 22}V${y - h + 18}H${x}z`, '#fff4', '');
    return `<defs>${G('wsA', [[0, '#1b3a44'], [1, '#3f6c78']])}</defs><rect width="900" height="900" fill="url(#wsA)"/>
      ${[0, 1, 2, 3, 4, 5].map(i => P(`M${i * 160 - 20} 0H${i * 160 + 134}V700H${i * 160 - 20}z`, i % 2 ? '#2c5561' : '#264c57')).join('')}
      <path d="M300 700V330Q300 190 450 190T600 330V700z" fill="#122a32"/><path d="M336 700V340Q336 226 450 226T564 340V700z" fill="#ff8a34"/><path d="M372 700V400Q372 300 450 300T528 400V700z" fill="#ffd070"/>${flame(450, 690, 1.7, '#ff6a2a', '#ffb347', '#fff2b0')}
      ${P('M40 300H270V322H40zM40 470H270V492H40zM630 300H860V322H630zM630 470H860V492H630z', '#8a5a30')}${P('M40 322H270V332H40zM40 492H270V502H40zM630 322H860V332H630zM630 492H860V502H630z', '#5a3618')}
      ${flask(84, 300, '#ff7ab8', '#c94a88')}${flask(152, 300, '#7fe0a0', '#3f9c62')}${flask(222, 300, '#7fc8ff', '#3a80c0')}${[[56, 92, '#b8402a'], [82, 108, '#d9a03a'], [108, 84, '#3f7f9c'], [134, 100, '#7a4a9c'], [160, 78, '#c96a3a']].map(b => book(b[0], 470, b[1], b[2])).join('')}${P('M196 470q0-54 34-54t34 54z', '#d8c08a')}
      ${P('M650 300V236H716V300zM736 300V212H790V300zM806 300V250H852V300z', '#b88848')}${P('M683 300V236H716V300zM763 300V212H790V300zM829 300V250H852V300z', '#8a5f2c')}${shard(676, 440, .5, '#8ff0ff', '#3fa8dc')}${shard(730, 432, .62, '#ff9ae0', '#c04aa0')}${shard(790, 440, .5, '#c9f06a', '#7aa82a')}
      ${P('M-20 700H920V920H-20z', '#5a3a22')}${P('M-20 700H920V720H-20z', '#7a5230')}<ellipse cx="450" cy="842" rx="230" ry="26" fill="#000" opacity=".3"/>
      ${P('M330 842L352 770H548L570 842z', '#8a5a30')}${P('M450 770H548L570 842H450z', '#5f3c1c')}${P('M372 770Q410 720 400 690H500Q490 720 528 770z', '#5f6f7a')}${P('M450 690H500Q490 720 528 770H450z', '#3f4c56')}${P('M236 600Q300 650 372 660V694H560V600z', '#93a4b0')}${P('M450 600H620L640 650Q590 694 560 694H450z', '#5f6f7a')}${P('M236 600H640V616H250z', '#c8d4dc')}
      <g transform="translate(520 596) rotate(-34)">${P('M-9-210H9V6H-9z', '#8a5a30')}${P('M-56-34H56V34H-56z', '#46545e')}${P('M-56-34H56V-14H-56z', '#8fa0ac')}</g>${[[430, 560, -30], [470, 548, 10], [404, 580, -60], [500, 566, 40], [450, 520, 0]].map(([x, y, r]) => P('M0-26L7 0 0 10-7 0z', '#ffe08a', `transform="translate(${x} ${y}) rotate(${r})"`)).join('')}`;
  };
}
