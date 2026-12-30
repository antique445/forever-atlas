// Tips for World of Warcraft: Forever, checked 30 December 2026.
// tip = [title, text, how it was checked]
{
  const $ = id => document.getElementById(id);
  FA.setClass(FA.store.get('hero', {}).cls || 'paladin');
  const go = (id, t) => `<a href="quests.html#${id}">${t}</a>`;
  const G3 = 'Three guides agree', G2 = 'Two guides agree', G1 = 'One guide', B = 'Blizzard', W = 'Forever data', O = 'Our own advice';

  const ART = {
    level: '<path d="M10 120L48 50l22 34 20-28 40 64z" fill="currentColor" opacity=".3"/><path d="M20 126q40-34 56-8t52-44" fill="none" stroke="currentColor" stroke-width="7" stroke-dasharray="12 9" stroke-linecap="round"/><path d="M118 74V34l24 10-24 10" fill="currentColor"/>',
    camp: '<path d="M75 20c6 22 34 32 34 64 0 20-15 34-34 34S41 104 41 84c0-20 14-26 16-46 10 5 15 14 15 22 7-12 8-26 3-40z" fill="currentColor"/><path d="M22 122l106 14M22 136l106-14" stroke="currentColor" stroke-width="10" stroke-linecap="round"/>',
    quest: '<path d="M62 12h28l-5 78H67z" fill="currentColor"/><circle cx="76" cy="118" r="15" fill="currentColor"/>',
    dungeon: '<path fill-rule="evenodd" d="M14 138V62l36-46h50l36 46v76h-26V74l-22-30H62L40 74v64zM58 138V88l12-16h10l12 16v50z" fill="currentColor"/>',
    travel: '<circle cx="75" cy="75" r="56" fill="none" stroke="currentColor" stroke-width="8"/><path d="M75 10l14 65-14 65-14-65z" fill="currentColor"/><path d="M10 75l65-10 65 10-65 10z" fill="currentColor" opacity=".55"/>',
    gold: '<path d="M52 44h46l-10-26H62z" fill="currentColor"/><path d="M48 50h54c26 24 34 48 24 74-4 10-12 14-22 14H46c-10 0-18-4-22-14-10-26-2-50 24-74z" fill="currentColor"/>',
    sixty: '<path d="M18 124L8 44l36 26 31-50 31 50 36-26-10 80z" fill="currentColor"/>',
    legacy: '<path d="M75 10l52 18v42c0 36-22 58-52 70-30-12-52-34-52-70V28z" fill="none" stroke="currentColor" stroke-width="9"/><path d="M75 40l10 24 26 2-20 17 6 25-22-14-22 14 6-25-20-17 26-2z" fill="currentColor"/>',
    argue: '<path d="M8 28h84v56H48L26 106V84H8z" fill="currentColor"/><path d="M104 56h38v52h-14v20l-20-20H64V96h40z" fill="currentColor" opacity=".55"/>'
  };

  const PAGES = [
    { id: 'level', name: 'Leveling', bg: '#24493d', fg: '#f0ecdc', h: 'Get to 60 sooner', p: 'What really moves the bar, from the first night to the last level.', tips: [
      ['Always log out in an inn or a city', 'You bank 5% of a level every 8 hours, up to one and a half levels. It doubles experience from kills.', G3],
      ['Spend the blue bar on kills', 'Rested experience does nothing for quest hand-ins. While the bar is blue, do kill quests and dungeons, and hand in later.', G2],
      ['Run every dungeon once with all its quests', 'Collect the quests first. A full run with quests beats running the same place again.', G3],
      ['Dungeon enemies pay 50% more now', 'Blizzard raised it in the 8 November hotfix. Older advice to skip dungeons is out of date.', G2],
      ['Get the sleeping bag at 14', `Up to 3% more experience for the whole way. ${go('sleepingbag', 'Open the questline')}`, G3],
      ['Eat before you fight', 'Many cooked meals give 5% more experience from kills for about 15 minutes. You lose the buff when you die.', G2],
      ['Leave gray quests behind', 'More than five levels below you, a quest loses 10 to 20% of its experience for every extra level.', G1],
      ['Change zones before you run dry', 'No single zone fills a whole ten levels. Keep two zones open and move when quests turn orange.', G2],
      ['Go to Riverglades at 35 or 36', 'More than 150 new quests in the stretch where Classic used to run out of them.', B],
      ['Stay alive', 'From level 10 the spirit healer costs you durability and 10 minutes of weakness. Run back to your body.', G2],
      ['Park your alts in an inn', 'They collect rested experience while you play your main.', G1],
      ['Level 25 opens the Legacy tree', 'Your first Legacy point usually comes there. Put early points into Well Rested.', B]
    ] },
    { id: 'camp', name: 'Camping', bg: '#8a4326', fg: '#fff3e2', h: 'Camp like you mean it', p: 'Camps are new in Forever. A minute of sitting is worth an hour of buffs.', tips: [
      ['Learn Cooking first', 'Skill 1 is enough for a Basic Campfire. You need Flint and Tinder and Simple Wood, both sold by vendors.', G2],
      ['Know your slots', 'A basic fire holds 3 camp objects. Journeyman needs Cooking 140 and Star Wood for 5. Expert needs 220 and Thick Logs for 10.', G1],
      ['One object each', 'Every player can place one, once an hour. Four friends with four professions make a real camp.', B],
      ['Sit for one minute', 'That is when the buffs land. The fire burns for about 10 minutes, so sit down first and sort bags after.', B],
      ['Do not double up', 'A camp buff replaces the same buff from a class. If your priest gives stamina, bring something other than a first aid kit.', B],
      ['Camp at the dungeon door', 'Everyone is standing there anyway, and you walk in buffed.', O],
      ['The tent is the best one', 'It gives rested experience, up to 5% of a level, again every hour, and it survives death.', G3],
      ['Two Legacy perks help campers', 'Field Guide shortens the wait for the next object. Permanence makes camp buffs last 50% longer.', B]
    ], tall: ['What each profession brings', [['Leatherworking', 'Tent: rested experience'], ['Blacksmithing', 'Sharpening wheel: strength'], ['Mining', 'Lodestone: attack power'], ['Herbalism', 'Incense: intellect'], ['Alchemy', 'Mana well: mana regeneration'], ['Enchanting', 'Lute: all stats and resistances'], ['Fishing', 'Fish bowl: primary stats'], ['First Aid', 'Kit: stamina'], ['Engineering', 'Later on, a repair vendor']], G1] },
    { id: 'quest', name: 'Questlines', bg: '#d8d0ae', fg: '#0b202b', h: 'How to do long questlines', p: 'Habits that save an evening on every chain in this book.', tips: [
      ['Read the last step first', 'If the end needs a raid key or 20 of something, start on that today.', O],
      ['Buy materials early', `Mooncloth and Arcanite Bars take time to collect, so buy a little every week. ${go('tier05', 'Tier 0.5')} and the ${go('charger', 'Charger')} both want them.`, O],
      ['Talk until the lines repeat', 'Many quests only finish after you click through the whole conversation. Goretooth, Eitrigg, Thrall and Kharan all do this.', G2],
      ['Never sell odd drops', 'Dark Iron Map, titan relic, ogre moulding, a boss head, a torn journal: in Forever these often start a quest.', G1],
      ['Clear the way before an escort', 'Kill everything on the route first. Most escorts start the moment you accept.', G2],
      ['Leave the raid group', 'You get no credit for normal quests while you are in a raid.', G1],
      ['Watch the clock', "Ysida in Stratholme gives you 45 minutes. Emberstrife's disguise lasts 15. Be ready before you start either.", G2],
      ['Keep quest tools in the bank', 'Ghost Revealer, Brazier of Invocation, disguise kits. If a later step needs one, getting it again is a trip.', G1],
      ['Share before you pull', 'Most dungeon quests can be shared. Ask once at the door.', G1],
      ['Do errands in one trip', "Un'Goro and Gadgetzan serve Scholomance, Linken and Shaper's Terrace. Winterspring serves Tier 0.5, Linken and Hyjal.", O],
      ['Elite quests are for groups', 'They pay more, but one failed solo attempt costs more than finding a friend.', G2],
      ['If a guide is from September, be careful', 'It was written during the beta, which stopped at level 30.', G2]
    ] },
    { id: 'dungeon', name: 'Dungeons', bg: '#0a1e29', fg: '#f0ecdc', h: 'Dungeons and keys', p: 'What to carry, who needs it and what to pick up at the door.', tips: [
      ['Kill every boss', 'In Forever each dungeon boss drops at least one rare item. Skipping one skips a blue.', G1],
      ['One key per group is enough', `That holds for the ${go('seal', 'Seal of Ascension')}, the ${go('dalaran', 'Dalaran Sewer Key')} and the ${go('brooch', 'Brooch of the Wardens')}.`, G2],
      ['Bring the key, get the invite', 'Every group needs one holder. Being that person is the easiest way in.', O],
      ['Dire Maul: chase the imp', 'Pusillin in the east wing runs about five times. The Crescent Key is on his body.', G1],
      ['Scarlet Monastery: open the box', "The Scarlet Key is in the strongbox behind Arcanist Doan in the Library. It opens Armory and Cathedral.", G1],
      ["Shaper's Terrace eats 60 crystals", `15 of each color. Keep every one you find in Un'Goro. ${go('shaper', 'All quests')}`, G1],
      ['Alcaz Prison pays 25 gold', `Free the man in the cell every run. ${go('alcaz', 'How to')}`, G1],
      ['Horde and Hall of Thanes', 'The door is next to the king of Ironforge. Take Ruins of Lordaeron or Ragefire Chasm at that level.', G2],
      ['Alliance and Ruins of Lordaeron', 'Captain Truman waits inside the door, so you do not need to visit Undercity for quests.', G1],
      ['Keep bosses above 55 for a daily loop', 'The first kill of each boss every day gives Undermine Reals.', G2]
    ] },
    { id: 'travel', name: 'Travel', bg: '#1d5b6b', fg: '#f4f1e2', h: 'Getting around', p: 'There is no flying in Forever. Good planning is your mount until 40, and after it too.', tips: [
      ['Take every flight point you pass', 'Long routes only work when the stops between are open.', G1],
      ['Set your hearthstone to the quest hub', 'Not to the capital. You leave the capital once and return to the hub ten times.', G1],
      ['First mount at 40', '90 gold for riding. Save another 50 for dual specialization at the same level.', 'Warcraft Wiki'],
      ['Paladins and warlocks ride free', 'Do the class quest at 40. Riding skill is part of the reward.', W],
      ['Epic riding is 900 gold', `At 60. The ${go('charger', 'Charger')} and the ${go('dreadsteed', 'Dreadsteed')} teach it as part of their quest.`, 'Warcraft Wiki'],
      ["Another race's mount needs Exalted", 'Your own race sells to you without any reputation.', 'Warcraft Wiki'],
      ['Hyjal starts in Everlook', `South through Darkwhisper Gorge, on foot. Take the flight point at once. ${go('hyjal', 'The way in')}`, G2],
      ['Boat from Riverglades to Tanaris', 'Powderfuse Port sails to Steamwheedle Port. A shortcut between two zones of the forties.', 'Warcraft Wiki'],
      ['Skyborne airships', 'From Zephras Isle the Alliance flies to Dalaran, the Horde to Mulgore.', 'Warcraft Wiki'],
      ['Frequent Flier', 'This Legacy perk halves flight prices and makes the birds 20% faster.', B]
    ] },
    { id: 'gold', name: 'Gold and bags', bg: '#c9a552', fg: '#1d1608', h: 'Gold and bags', p: 'Space is money. Get the free bags first.', tips: [
      ['Free 6-slot bag', 'Every starting zone has a quest for one.', G1],
      ['Free 12-slot bag at 14', `Halfway through the ${go('sleepingbag', 'sleeping bag chain')}.`, G2],
      ['Free 14-slot bag at 37', `The prize for ${go('cortello', "Cortello's Riddle")}.`, G2],
      ['Free 18-slot bag at 56', `Three mail quests in ${go('hyjal', 'Mount Hyjal')}.`, G1],
      ['Add an authenticator', 'It opens four more slots in your backpack.', G1],
      ['Buy the first bank slot', 'It costs 10 silver. The next ones get expensive.', G1],
      ['Have 140 gold at 40', '90 for riding, 50 for a second specialization.', 'Warcraft Wiki'],
      ['Respec gets cheaper', 'The fee for each specialization drops over time toward 1 gold. Do not respec twice in a week.', 'Warcraft Wiki'],
      ['Sell what others need for chains', 'Thorium Bars, Runecloth, Enchanted Leather, Large Brilliant Shards. Every Tier 0.5 player buys them.', O],
      ['Mail yourself the rest', 'One letter holds 12 items. Unopened mail comes back after 30 days, so a letter is spare bank space.', G1]
    ] },
    { id: 'sixty', name: 'At 60', bg: '#3b2f63', fg: '#f3eefc', h: 'Your first weeks at 60', p: 'An order that avoids doing the same dungeon twice.', tips: [
      ['1. Start at 58', `${go('tier05', 'Tier 0.5')} opens with only your bracers, 15 samples and 20 gold.`, G2],
      ['2. Lower Spire with a list', `The ${go('seal', 'Seal')}, the Horde ${go('onyxia', 'Onyxia chain')} and Ogre Warbeads all need Lower Blackrock Spire.`, G2],
      ['3. Depths with a list', `Marshal Windsor, ${go('kharan', 'Kharan')} and the ${go('shadowforge', 'Shadowforge Key')} fit into one or two Blackrock Depths runs.`, G2],
      ['4. Plaguelands week', `${go('fordring', 'Tirion')}, ${go('darrowshire', 'Pamela')} and the ${go('skeleton', 'Scholomance key')} share the same roads.`, O],
      ['5. Your Drakefire Amulet', "It is not shared between characters. Of the three raids, only Onyxia's Lair needs one.", G3],
      ['6. The Watchers', `Reach Honored before your raid stands at the locked door. ${go('brooch', 'The brooch')}`, G2],
      ['Argent Dawn to Honored', 'You may need it for the Hallowed Brazier in Tier 0.5. Friendly is enough for Charger biscuits.', G2],
      ['Hyjal Summit opens slowly', 'The first boss opens three wings in any order. All three open the last part.', G2],
      ['Spend Reals on the slot you hate', 'Rings and cloaks cost 75, class belts 100, trinkets 125. Only one Undermine trinket can be worn.', G2],
      ['Two raids need no attunement', 'Barrow Deeps and Hyjal Summit let you in at 60.', G3]
    ] },
    { id: 'legacy', name: 'Legacy', bg: '#e9e4d0', fg: '#0b202b', h: 'Legacy points', p: 'Account-wide progress. Every character you play adds to it.', tips: [
      ['How to open it', 'Reach level 25, or 150 in a crafting profession, or explore the whole map. Then press Y.', B],
      ['65 points exist, 16 can be spent', 'So choose. You can earn up to 29 on a single character.', B],
      ['Easy points', '150 skill in a crafting profession, level 25 on a second class, and PvP rank 3.', B],
      ['The long chain counts', `Finishing ${go('tier05', 'Tier 0.5')} gives one point.`, G2],
      ['Best perks while leveling', 'Well Rested for more banked experience, Thrill of Adventure for health and mana after kills.', O],
      ['Best perks at 60', 'Reagent Economy removes vendor reagents. Permanence stretches your buffs by half.', O],
      ['Rewards at 15, 25, 40 and 55', 'A toy rifle, a bear cub, a tabard and a spectral bear mount. Collect them from Innkeeper Wiley in Ratchet.', G2],
      ['Hardcore is separate', 'It opens on 4 February 2027. Points from Hardcore count elsewhere, but not the other way round.', B]
    ] }
  ];

  const ARGUE = [
    ['How many Reals can you carry?', '165, say most guides', '250, says the item itself. The 165 may come from the beta'],
    ['Does a high-level friend cut your experience?', 'Yes, clearly', 'No, only your own level counts'],
    ['Is every cooked meal worth 5%?', 'Almost every one', 'Only some of the new recipes'],
    ['What level is Mount Hyjal?', '55 to 60', '60 only. Quests start at 56, so both are partly right'],
    ['Do you need Argent Dawn for Tier 0.5?', 'Only to buy the Hallowed Brazier', 'Perhaps earlier. Start on it anyway'],
    ['How many bosses has Barrow Deeps?', 'Eight', 'Nine, with the hidden one after Sonya']
  ];

  const card = t => `<article class="tip"><h3>${t[0]}</h3>${t[1]}<small>${t[2]}</small></article>`;
  $('tips').outerHTML = PAGES.map(p => `<section class="tips-in" id="${p.id}" data-name="${p.name}" style="--bg:${p.bg};--fg:${p.fg}"><header><h2>${p.h}</h2><p>${p.p}</p><svg viewBox="0 0 150 150" aria-hidden="true">${ART[p.id]}</svg></header><div class="board">${p.tips.map(card).join('')}${p.tall ? `<article class="tip tall"><h3>${p.tall[0]}</h3><ul>${p.tall[1].map(r => `<li><b>${r[0]}</b><span>${r[1]}</span></li>`).join('')}</ul><small>${p.tall[2]}</small></article>` : ''}</div></section>`).join('') +
    `<section class="tips-in" id="argue" data-name="Open questions" style="--bg:var(--accent);--fg:#0b202b"><header><h2>Where guides disagree</h2><p>We looked, and could not settle these. If you know, trust your own screen.</p><svg viewBox="0 0 150 150" aria-hidden="true">${ART.argue}</svg></header><div class="board">${ARGUE.map(a => `<article class="tip"><h3>${a[0]}</h3><p><b>Some:</b> ${a[1]}.</p><p><b>Others:</b> ${a[2]}.</p></article>`).join('')}</div></section>`;

  // As many rows as fit the height, so the page only ever grows sideways
  const fit = () => {
    const H = document.querySelector('.strip').clientHeight;
    document.querySelectorAll('.board').forEach(b => {
      for (let r = 6; r > 0; r--) { b.style.setProperty('--rows', r); if (b.scrollHeight <= H + 1) break; }
    });
    FA.layout?.();
  };
  FA.fitTips = fit;
}
