// Shared data for the design preview.
// Dungeon levels: Warcraft Wiki (LFG ranges, Dec 2026). Zone levels: checked against two Forever guides, 30 Dec 2026.
window.FA = {
  classes: [
    { id: 'warrior', name: 'Warrior', color: '#c69b6d', specs: ['Arms', 'Fury', 'Protection'] },
    { id: 'paladin', name: 'Paladin', color: '#f48cba', specs: ['Holy', 'Protection', 'Retribution'] },
    { id: 'hunter', name: 'Hunter', color: '#aad372', specs: ['Beast Mastery', 'Marksmanship', 'Survival'] },
    { id: 'rogue', name: 'Rogue', color: '#fff468', specs: ['Assassination', 'Combat', 'Subtlety'] },
    { id: 'priest', name: 'Priest', color: '#f6f5ef', specs: ['Discipline', 'Holy', 'Shadow'] },
    { id: 'shaman', name: 'Shaman', color: '#3d97f5', specs: ['Elemental', 'Enhancement', 'Restoration'] },
    { id: 'mage', name: 'Mage', color: '#3fc7eb', specs: ['Arcane', 'Fire', 'Frost'] },
    { id: 'warlock', name: 'Warlock', color: '#9c9df5', specs: ['Affliction', 'Demonology', 'Destruction'] },
    { id: 'druid', name: 'Druid', color: '#ff8a26', specs: ['Balance', 'Feral cat', 'Feral bear', 'Restoration'] }
  ],

  // at = pin on the map (see places)
  dungeons: [
    { id: 'thanes', name: 'Hall of Thanes', zone: 'Ironforge', lo: 13, hi: 20, isNew: 1, at: 'thanes', page: 'dungeon.html#thanes' },
    { id: 'rfc', name: 'Ragefire Chasm', zone: 'Orgrimmar', lo: 13, hi: 19, at: 'rfc', page: 'dungeon.html#rfc' },
    { id: 'lordaeron', name: 'Ruins of Lordaeron', zone: 'Undercity', lo: 15, hi: 22, isNew: 1, at: 'lordaeron', page: 'dungeon.html#lordaeron' },
    { id: 'wc', name: 'Wailing Caverns', zone: 'The Barrens', lo: 15, hi: 24, at: 'wc', page: 'dungeon.html#wc' },
    { id: 'dm', name: 'The Deadmines', zone: 'Westfall', lo: 17, hi: 26, at: 'dm', page: 'dungeon.html#dm' },
    { id: 'sfk', name: 'Shadowfang Keep', zone: 'Silverpine Forest', lo: 20, hi: 30, at: 'sfk', page: 'dungeon.html#sfk' },
    { id: 'stocks', name: 'The Stockade', zone: 'Stormwind', lo: 24, hi: 32, at: 'stocks', page: 'dungeon.html#stocks' },
    { id: 'bfd', name: 'Blackfathom Deeps', zone: 'Ashenvale', lo: 24, hi: 32, at: 'bfd', page: 'dungeon.html#bfd' },
    { id: 'excavation', name: 'Excavation Site: Wetlands', zone: 'Wetlands', lo: 26, hi: 33, isNew: 1, at: 'excavation', page: 'dungeon.html#excavation' },
    { id: 'dalaran', name: 'City of Dalaran', zone: 'Alterac Mountains', lo: 28, hi: 35, isNew: 1, at: 'dalaran', page: 'dungeon.html#dalaran' },
    { id: 'kraul', name: 'Razorfen Kraul', zone: 'The Barrens', lo: 29, hi: 38, at: 'razorfen', page: 'dungeon.html#kraul' },
    { id: 'gnomer', name: 'Gnomeregan', zone: 'Dun Morogh', lo: 29, hi: 38, at: 'gnomer', page: 'dungeon.html#gnomer' },
    { id: 'smgy', name: 'Scarlet Monastery: Graveyard', zone: 'Tirisfal Glades', lo: 30, hi: 38, at: 'sm', page: 'dungeon.html#smgy' },
    { id: 'smlib', name: 'Scarlet Monastery: Library', zone: 'Tirisfal Glades', lo: 33, hi: 41, at: 'sm', page: 'dungeon.html#smlib' },
    { id: 'drowned', name: 'The Drowned City', zone: 'Stranglethorn Vale', lo: 35, hi: 42, isNew: 1, at: 'drowned', page: 'dungeon.html#drowned' },
    { id: 'smarm', name: 'Scarlet Monastery: Armory', zone: 'Tirisfal Glades', lo: 36, hi: 44, at: 'sm', page: 'dungeon.html#smarm' },
    { id: 'downs', name: 'Razorfen Downs', zone: 'The Barrens', lo: 37, hi: 46, at: 'razorfen', page: 'dungeon.html#downs' },
    { id: 'smcath', name: 'Scarlet Monastery: Cathedral', zone: 'Tirisfal Glades', lo: 38, hi: 46, at: 'sm', page: 'dungeon.html#smcath' },
    { id: 'kroldok', name: "Krol'dok Stronghold", zone: 'Riverglades', lo: 40, hi: 47, isNew: 1, at: 'kroldok', page: 'dungeon.html#kroldok' },
    { id: 'uldaman', name: 'Uldaman', zone: 'Badlands', lo: 41, hi: 51, at: 'uldaman', page: 'dungeon.html#uldaman' },
    { id: 'zf', name: "Zul'Farrak", zone: 'Tanaris', lo: 44, hi: 54, at: 'zf', page: 'dungeon.html#zf' },
    { id: 'mara', name: 'Maraudon', zone: 'Desolace', lo: 46, hi: 55, at: 'mara', page: 'dungeon.html#mara' },
    { id: 'alcaz', name: 'Alcaz Prison', zone: 'Dustwallow Marsh', lo: 48, hi: 55, isNew: 1, at: 'alcaz', page: 'dungeon.html#alcaz' },
    { id: 'st', name: 'Sunken Temple', zone: 'Swamp of Sorrows', lo: 50, hi: 60, at: 'st', page: 'dungeon.html#st' },
    { id: 'brd', name: 'Blackrock Depths', zone: 'Blackrock Mountain', lo: 52, hi: 60, at: 'brm', page: 'dungeon.html#brd' },
    { id: 'dmeast', name: 'Dire Maul: Warpwood Quarter', zone: 'Feralas', lo: 54, hi: 60, at: 'diremaul', page: 'dungeon.html#dmeast' },
    { id: 'blackmaw', name: 'Blackmaw Hold', zone: 'Azshara', lo: 55, hi: 60, isNew: 1, at: 'blackmaw', page: 'dungeon.html#blackmaw' },
    { id: 'lbrs', name: 'Lower Blackrock Spire', zone: 'Blackrock Mountain', lo: 55, hi: 60, at: 'brm', page: 'dungeon.html#lbrs' },
    { id: 'dmwest', name: 'Dire Maul: Capital Gardens', zone: 'Feralas', lo: 56, hi: 60, at: 'diremaul', page: 'dungeon.html#dmwest' },
    { id: 'dmnorth', name: 'Dire Maul: Gordok Commons', zone: 'Feralas', lo: 56, hi: 60, at: 'diremaul', page: 'dungeon.html#dmnorth' },
    { id: 'shaper', name: "Shaper's Terrace", zone: "Un'Goro Crater", lo: 58, hi: 60, isNew: 1, at: 'shaper', page: 'dungeon.html#shaper' },
    { id: 'stratlive', name: 'Stratholme: Main Gate', zone: 'Eastern Plaguelands', lo: 58, hi: 60, at: 'strat', page: 'dungeon.html#stratlive' },
    { id: 'stratud', name: 'Stratholme: Service Gate', zone: 'Eastern Plaguelands', lo: 58, hi: 60, at: 'strat', page: 'dungeon.html#stratud' },
    { id: 'scholo', name: 'Scholomance', zone: 'Western Plaguelands', lo: 58, hi: 60, at: 'scholo', page: 'dungeon.html#scholo' },
    { id: 'ubrs', name: 'Upper Blackrock Spire', zone: 'Blackrock Mountain', lo: 59, hi: 60, at: 'brm', page: 'dungeon.html#ubrs' }
  ],

  // [x, y, label side, label]
  places: {
    rfc: [328, 306, 'r', 'Ragefire Chasm'], wc: [262, 362, 'r', 'Wailing Caverns'], bfd: [176, 250, 'l', 'Blackfathom Deeps'],
    razorfen: [274, 420, 'r', 'Razorfen'], mara: [136, 384, 'l', 'Maraudon'], zf: [322, 536, 'r', "Zul'Farrak"],
    diremaul: [184, 470, 'l', 'Dire Maul'], alcaz: [384, 414, 'r', 'Alcaz Prison'], blackmaw: [372, 206, 'r', 'Blackmaw Hold'],
    shaper: [254, 566, 'l', "Shaper's Terrace"],
    thanes: [948, 346, 'r', 'Hall of Thanes'], gnomer: [906, 356, 'l', 'Gnomeregan'], dm: [872, 542, 'l', 'The Deadmines'],
    sfk: [872, 224, 'l', 'Shadowfang Keep'], stocks: [900, 474, 'l', 'The Stockade'], sm: [962, 112, 'r', 'Scarlet Monastery'],
    lordaeron: [908, 138, 'l', 'Ruins of Lordaeron'], uldaman: [1004, 388, 'r', 'Uldaman'], excavation: [992, 316, 'r', 'Excavation Site'],
    dalaran: [934, 204, 'r', 'City of Dalaran'], drowned: [900, 592, 'l', 'The Drowned City'], kroldok: [1062, 442, 'r', "Krol'dok"],
    st: [1034, 512, 'r', 'Sunken Temple'], brm: [954, 426, 'l', 'Blackrock Mountain'], strat: [1040, 108, 'r', 'Stratholme'],
    scholo: [1000, 176, 'r', 'Scholomance']
  },

  // name, x, y, level range, faction ('' = both), terrain, land
  zones: [
    ['Teldrassil', 150, 82, 1, 10, 'A', 'forest', 'T'],
    ['Darkshore', 200, 172, 10, 20, 'A', 'forest', 'K'], ['Moonglade', 252, 134, 0, 0, '', 'forest', 'K'],
    ['Winterspring', 312, 140, 53, 60, '', 'snow', 'K'], ['Felwood', 238, 200, 48, 55, '', 'forest', 'K'],
    ['Mount Hyjal', 300, 204, 55, 60, '', 'peak', 'K'], ['Azshara', 376, 236, 45, 55, '', 'plain', 'K'],
    ['Ashenvale', 224, 262, 18, 30, '', 'forest', 'K'], ['Stonetalon Mountains', 184, 316, 15, 27, '', 'peak', 'K'],
    ['The Barrens', 268, 372, 10, 25, 'H', 'plain', 'K'], ['Durotar', 336, 338, 1, 10, 'H', 'dune', 'K'],
    ['Mulgore', 218, 404, 1, 10, 'H', 'plain', 'K'], ['Desolace', 152, 390, 30, 40, '', 'dune', 'K'],
    ["Shen'dralas", 196, 440, 35, 45, '', 'forest', 'K'], ['Dustwallow Marsh', 332, 438, 35, 45, '', 'marsh', 'K'],
    ['Thousand Needles', 278, 488, 25, 35, '', 'peak', 'K'], ['Feralas', 166, 492, 40, 50, '', 'forest', 'K'],
    ['Tanaris', 326, 566, 40, 50, '', 'dune', 'K'], ["Un'Goro Crater", 252, 562, 48, 55, '', 'forest', 'K'],
    ['Silithus', 188, 580, 55, 60, '', 'dune', 'K'],
    ['Tirisfal Glades', 912, 128, 1, 10, 'H', 'forest', 'E'], ['Silverpine Forest', 868, 206, 10, 20, 'H', 'forest', 'E'],
    ['Western Plaguelands', 986, 146, 51, 58, '', 'marsh', 'E'], ['Eastern Plaguelands', 1048, 130, 53, 60, '', 'marsh', 'E'],
    ['Alterac Mountains', 938, 196, 30, 40, '', 'snow', 'E'], ['Hillsbrad Foothills', 926, 240, 20, 30, '', 'plain', 'E'],
    ['The Hinterlands', 1030, 214, 40, 50, '', 'forest', 'E'], ['Arathi Highlands', 992, 262, 30, 40, '', 'plain', 'E'],
    ['Wetlands', 976, 316, 20, 30, '', 'marsh', 'E'], ['Dun Morogh', 924, 364, 1, 10, 'A', 'snow', 'E'],
    ['Loch Modan', 1008, 358, 10, 20, 'A', 'plain', 'E'], ['Searing Gorge', 940, 410, 43, 50, '', 'ash', 'E'],
    ['Badlands', 1012, 408, 35, 45, '', 'dune', 'E'], ['Burning Steppes', 974, 444, 50, 58, '', 'ash', 'E'],
    ['Riverglades', 1062, 442, 35, 45, '', 'plain', 'E'], ['Redridge Mountains', 1006, 482, 15, 25, 'A', 'peak', 'E'],
    ['Elwynn Forest', 926, 482, 1, 10, 'A', 'forest', 'E'], ['Westfall', 880, 532, 10, 20, 'A', 'plain', 'E'],
    ['Duskwood', 948, 530, 18, 30, 'A', 'forest', 'E'], ['Deadwind Pass', 994, 528, 55, 60, '', 'ash', 'E'],
    ['Swamp of Sorrows', 1032, 520, 35, 45, '', 'marsh', 'E'], ['Blasted Lands', 1024, 576, 45, 55, '', 'ash', 'E'],
    ['Stranglethorn Vale', 944, 600, 30, 45, '', 'forest', 'E']
  ]
};
