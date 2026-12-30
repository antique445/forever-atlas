// Hand-drawn SVG art: world tree, raid gates, dungeon bosses. Light always comes from the left.
{
  const tree = (x, y, s = 1) => {
    const leaf = [[-150, -330, 78], [130, -350, 84], [-70, -400, 96], [70, -430, 100], [-190, -390, 60], [195, -400, 62], [0, -490, 92], [-110, -470, 70], [115, -500, 66]];
    return `<g transform="translate(${x} ${y}) scale(${s})">
      ${leaf.map(l => `<circle cx="${l[0] + 10}" cy="${l[1] + 16}" r="${l[2]}" fill="#143f50"/>`).join('')}
      <path d="M-120 0C-58-20-44-120-48-230L-128-330-104-348-36-285-22-390H14L22-290 100-366 120-346 48-230C44-120 60-20 128 0z" fill="#8a7a74"/>
      <path d="M8 0L14-390 22-290 100-366 120-346 48-230C44-120 60-20 128 0z" fill="#554a52"/>
      <path d="M-30-20C-14-90-22-180-14-270M20-10C10-90 26-160 20-250" stroke="#3f3640" stroke-width="4" fill="none"/>
      ${leaf.map((l, i) => `<circle cx="${l[0]}" cy="${l[1]}" r="${l[2] * .86}" fill="${i % 2 ? '#2f7b86' : '#27697a'}"/><circle cx="${l[0] - l[2] * .22}" cy="${l[1] - l[2] * .24}" r="${l[2] * .52}" fill="${i % 2 ? '#58aaa8' : '#47959a'}"/>`).join('')}
      ${[[-160, -350], [-60, -430], [40, -400], [90, -480], [160, -380], [-10, -530], [-120, -490], [130, -330]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#e6f7d8"/>`).join('')}</g>`;
  };
  FA.tree = tree;

  const open = (w, t) => `M${180 - w} 700V${t + w * 1.1}Q${180 - w} ${t} 180 ${t}Q${180 + w} ${t} ${180 + w} ${t + w * 1.1}V700`;
  const dig = (list, colors, edge) => list.map(([w, t], i) => `<path fill-rule="evenodd" d="M-300-60H660V760H-300z${open(w, t)}z" fill="${colors[i]}"/><path d="${open(w, t)}" fill="none" stroke="${edge[i]}" stroke-width="${3 + i}"/>`).join('');
  FA.raidArt = {
    barrow: `<rect width="360" height="640" fill="#d9efb2"/><circle cx="180" cy="250" r="60" fill="#fbffe6"/><ellipse cx="180" cy="420" rx="120" ry="26" fill="#8fc7a0"/>
      ${dig([[58, 170], [84, 128], [116, 84], [154, 34], [206, -40]], ['#6f9a7c', '#4b6f72', '#344d63', '#252f4d', '#181b35'], ['#d9efb2', '#8fc7a0', '#5f8f8f', '#46617e', '#333c62'])}
      <g fill="none" stroke-linecap="round"><path d="M40-10C60 90 20 150 52 240M96-10C80 60 124 110 104 180M262-10C290 80 240 120 262 210M330-10C300 100 344 170 312 280" stroke="#100f24" stroke-width="15"/><path d="M34-10C54 90 14 150 46 240M90-10C74 60 118 110 98 180M256-10C284 80 234 120 256 210M324-10C294 100 338 170 306 280" stroke="#4b4a78" stroke-width="4"/></g>`,
    hyjal: `<defs><linearGradient id="nite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c2038"/><stop offset="1" stop-color="#3c7f92"/></linearGradient></defs><rect width="360" height="640" fill="url(#nite)"/>
      <circle cx="180" cy="190" r="128" fill="#e9f3dc"/><circle cx="180" cy="190" r="160" fill="#e9f3dc" opacity=".14"/>
      ${[[30, 60], [70, 130], [320, 90], [290, 40], [24, 220], [338, 230], [110, 30]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="2.500" fill="#fff"/>`).join('')}
      <path d="M-20 520L60 400 110 440 180 350 262 450 310 410 380 500V660H-20z" fill="#2a5d72"/><path d="M180 350L262 450 310 410 380 500V660H200z" fill="#1c4759"/>
      ${tree(180, 440, .56)}<path d="M-20 470Q90 420 180 432T380 470V660H-20z" fill="#123647"/>`,
    onyxia: `<defs><radialGradient id="lair" cx=".22" cy=".45" r=".8"><stop offset="0" stop-color="#ffd48a"/><stop offset=".3" stop-color="#f0713e"/><stop offset="1" stop-color="#4a1420"/></radialGradient></defs><rect width="360" height="640" fill="url(#lair)"/>
      <path d="M-10-10H370V120L330 60 306 150 270 40 236 96 200 20 160 80 130 10 96 110 60 30 30 90-10 40z" fill="#2a0d18"/>
      <path d="M52 268C10 290-40 330-60 420-10 380 10 400 6 440 30 380 70 350 92 300z" fill="#ffe9b0"/><path d="M58 272C30 290 0 330-20 400 20 360 60 330 92 296z" fill="#fff"/>
      <path d="M380 660V300C354 235 304 190 252 178L344 92 230 138 266 54 190 136C150 138 120 163 96 198L38 230 28 258 52 270 122 262 104 288 62 300 80 324 142 324C182 332 198 374 188 432 176 502 130 560 108 660z" fill="#1c1019"/>
      <path d="M190 136C150 138 120 163 96 198L38 230 28 258M252 178L344 92M190 136L266 54M142 324C182 332 198 374 188 432 176 502 130 560 108 660" fill="none" stroke="#ff9a55" stroke-width="4"/>
      <path d="M140 186l38 6-14 14-22-4z" fill="#ffd48a"/><path d="M50 269l8 18 6-19zM74 267l8 18 6-20zM98 264l7 16 6-17zM74 301l6-15 7 13z" fill="#f0ecdc"/>
      <path d="M210 250l40-22M214 300l52-26M212 350l60-28M206 410l66-28M196 470l70-28" stroke="#4a2430" stroke-width="7"/>`
  };

  // ---------- dungeon bosses ----------
  const fire = (s, a, b, c) => `<g transform="scale(${s})"><path d="M0-300C34-232 112-196 98-84 90-20 42 0 0 0S-90-20-98-84C-106-154-52-172-46-236-22-218-16-192-14-170 8-200 12-258 0-300z" fill="${a}"/><path d="M4-200C24-152 72-134 62-62 56-16 28 0 0 0S-54-16-60-60C-64-104-30-118-26-160-12-146-8-130-8-118 6-138 10-172 4-200z" fill="${b}"/><path d="M0-110C12-84 38-74 32-36 28-10 14 0 0 0S-28-10-32-34C-34-58-14-68-12-90-4-82 0-90 0-110z" fill="${c}"/></g>`;
  const dwarf = c => `<path d="M-52-40H-6V0H-66V-14z" fill="${c.boot}"/><path d="M52-40H6V0H66V-14z" fill="${c.boot2}"/>
    <path d="M-60-36L-72-128Q-76-166-44-176L-20-184H20L44-176Q76-166 72-128L60-36z" fill="${c.body}"/><path d="M18-184L44-176Q76-166 72-128L60-36H24z" fill="${c.body2}"/>
    <path d="M-62-62H62V-44H-60z" fill="${c.trim}"/><path d="M-14-66H14V-40H-14z" fill="${c.eye}"/>
    ${c.hammer}
    <path d="M-70-156Q-96-150-100-120L-92-72-64-66-58-120z" fill="${c.arm}"/><path d="M70-156Q96-150 100-120L92-72 64-66 58-120z" fill="${c.arm2}"/>
    <path d="M-104-166Q-84-196-46-178L-52-140-100-134z" fill="${c.trim}"/><path d="M104-166Q84-196 46-178L52-140 100-134z" fill="${c.trim2}"/>
    <path d="M-30-210Q-30-246 0-246T30-210V-184H-30z" fill="${c.skin}"/><path d="M-20-206H-6V-199H-20zM6-206H20V-199H6z" fill="${c.eye}"/>
    <path d="M-34-214Q-34-254 0-254T34-214L30-210H-30z" fill="${c.trim}"/><path d="M0-254Q34-254 34-214L30-210H0z" fill="${c.trim2}"/><path d="M-34-222L-58-256-30-240zM34-222L58-256 30-240z" fill="${c.horn}"/>
    <path d="M-30-194H30L36-150 20-104 0-74-20-104-36-150z" fill="${c.beard}"/><path d="M0-194H30L36-150 20-104 0-74z" fill="${c.beard2}"/><path d="M-14-186L-18-130-8-96M14-186L18-130 8-96M0-176V-90" stroke="${c.body}" stroke-width="3" fill="none"/>`;
  const maul = (a, b, t) => `<g transform="translate(96 -60) rotate(8)"><path d="M-5-170H5V62H-5z" fill="#2b2329"/><path d="M-46-226H46V-166H-46z" fill="${a}"/><path d="M-46-226H46L38-240H-38z" fill="${t}"/><path d="M14-226H46V-166H14z" fill="${b}"/></g>`;
  const FIG = {
    faldrim: ['#6fe0c8', '#0f4a4c', `<g opacity=".93">${dwarf({ boot: '#2c6a6c', boot2: '#1f4f54', body: '#3b8483', body2: '#296468', trim: '#8fd8c6', trim2: '#5aa79d', skin: '#9fe3d2', eye: '#f4fff6', horn: '#c9f3e4', beard: '#d5f7ea', beard2: '#9cd6c8', arm: '#5fb3a8', arm2: '#3f8b86', hammer: maul('#5aa79d', '#3a7a78', '#b6eedd') })}</g>`],
    magmatus: ['#ffb15c', '#6b2420', `${fire(1.02, '#e8552e', '#ff9a45', '#ffe2a0')}<path d="M-52-150l36 14-34 12zM52-150l-36 14 34 12z" fill="#2a0f14"/><path d="M-34-96Q0-76 34-96L22-74H-22z" fill="#2a0f14"/>
      <path d="M-138-190l44-26 22 34-20 34-44-2z" fill="#4a2a30"/><path d="M-138-190l44-26 4 30z" fill="#7a4a44"/><path d="M138-190l-44-26-22 34 20 34 44-2z" fill="#3a1f27"/><path d="M-150-110l40-16 24 28-14 34-44-4z" fill="#4a2a30"/><path d="M-150-110l40-16 2 26z" fill="#7a4a44"/><path d="M150-110l-40-16-24 28 14 34 44-4z" fill="#3a1f27"/>
      <path d="M-122-184l20 12-8 16M-130-96l22 8-4 14M122-184l-20 12 8 16M130-96l-22 8 4 14" stroke="#ff9a45" stroke-width="4" fill="none"/>`],
    plunder: ['#a7d4cf', '#1e4650', `<g transform="scale(.9)"><path d="M-70-92H-12V0H-84z" fill="#5d7f88"/><path d="M70-92H12V0H84z" fill="#3e5d68"/><path d="M-92-232L-60-262H60L92-232 70-88H-70z" fill="#7f9ea4"/><path d="M10-262H60L92-232 70-88H10z" fill="#547680"/>
      <path d="M-156-246L-92-266-78-206-104-180-160-196z" fill="#9dbabb"/><path d="M156-246L92-266 78-206 104-180 160-196z" fill="#4c6d78"/><path d="M-160-172L-104-168-98-104H-164z" fill="#6f919a"/><path d="M160-172L104-168 98-104H164z" fill="#3b5a66"/><path d="M-174-98H-92L-96-44H-166z" fill="#8fafb2"/><path d="M174-98H92L96-44H166z" fill="#456571"/>
      <path d="M-34-300H34V-256H-34z" fill="#8fafb2"/><path d="M6-300H34V-256H6z" fill="#5d7f88"/><path d="M-22-284H-6V-274H-22zM6-284H22V-274H6z" fill="#e8fff6"/>
      <path d="M0-222L26-186 0-150-26-186z" fill="#7fe8d2"/><path d="M0-222L26-186 0-150z" fill="#4fbfae"/><path d="M-60-130H60M-54-112H54M-140-140H-116M-150-72H-116" stroke="#2f4e59" stroke-width="5"/></g>`],
    durgen: ['#ff8a4a', '#4a1a1c', dwarf({ boot: '#2b2329', boot2: '#1d181d', body: '#4a3a42', body2: '#322830', trim: '#b9683f', trim2: '#7f4430', skin: '#7b7480', eye: '#ffdf8a', horn: '#d8c6a8', beard: '#e8662f', beard2: '#b3431f', arm: '#6f6874', arm2: '#4c4652', hammer: maul('#5d5660', '#3a343d', '#ff9a55') })]
  };
  FA.niche = id => {
    const [glow, dark, fig] = FIG[id];
    const hall = (w, t, f) => `M${180 - w} ${f}V${t + w * .55}L${180 - w * .5} ${t}H${180 + w * .5}L${180 + w} ${t + w * .55}V${f}`;
    return `<svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><radialGradient id="g-${id}"><stop offset="0" stop-color="${glow}"/><stop offset="1" stop-color="${dark}"/></radialGradient></defs>
      <rect y="-300" width="360" height="940" fill="${dark}"/><circle cx="180" cy="350" r="230" fill="url(#g-${id})"/>
      ${[[132, 122, 560, '#1f3d4a'], [160, 78, 584, '#142f3b'], [192, 20, 612, '#0c222d']].map(([w, t, f, c], i) => `<path fill-rule="evenodd" d="M-60-300H420V760H-60z${hall(w, t, f)}z" fill="${c}"/><path d="${hall(w, t, f)}z" fill="none" stroke="${glow}" stroke-opacity="${.75 - i * .25}" stroke-width="${3 + i}"/>`).join('')}
      <ellipse cx="180" cy="562" rx="150" ry="16" fill="#06131a" opacity=".6"/><g transform="translate(180 562) scale(1.1)">${fig}</g></svg>`;
  };
}
