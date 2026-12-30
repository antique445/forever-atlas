# Forever Atlas

Fan-made guides for World of Warcraft: Forever. A static site with no build step: plain HTML, CSS and JavaScript.

**Run it:** double-click `start.cmd`, or open `index.html` in a browser.

**Pages:** `index.html` (character screen, map, road 1 to 60; moves sideways), `plan.html` (what to do at your level: quests, dungeons, gold, gear, spells), `class.html` (28 specializations, spells, pet finder, trainers), `quests.html` (search in 4,604 quests, 27 questlines step by step), `zones.html` (50 zone maps with quests, herbs, ore, creatures, trainers; a list of 409 rare creatures with their loot), `dungeon.html` (35 dungeons: way in, bosses, loot, quests with places), `raids.html`, `crafting.html` (12 professions, 2,172 recipes), `gold.html` (farming spots, crafts to sell, writs, prices), `factions.html` (51 reputations), `treasures.html` (library books, free bags, hidden things), `pvp.html`, `tips.html`, `items.html` (7,400 items and materials with every known way to get them), `guides.html` (all guides on one page), `races.html` (races and mounts), `legacy.html` (planner for the 16 Legacy points, 65 challenges), `calendar.html` (events, daily and weekly list), `hardcore.html`, `start.html` (first evening, settings, macros, words), `changes.html` (what Blizzard changed since the launch).

**Data:** `db/` holds facts about the game (quest places, levels, rewards, prices). Main source: Forever Wiki, which builds on QuestieDB and CMaNGOS. Every page names its sources at the bottom. Texts are written in our own words.

**Pictures:** `img/photo/` holds official screenshots from the [Blizzard Press Center](https://blizzard.gamespress.com/) and [Blizzard News](https://news.blizzard.com/en-us/world-of-warcraft), `img/class/` holds the paintings of classes and races from [worldofwarcraft.blizzard.com](https://worldofwarcraft.blizzard.com/en-us/game/classes). They are only made smaller. © Blizzard Entertainment, Inc. All rights reserved. They are used on this non-commercial fan site only and are not free to reuse. To stop using one, take its name out of `FA.photos` in `base.js`. Every other place in `img/` is our own 3D scene, rendered from the shaders in `art-src/` with `node art-src/render.mjs [name]` (needs Chrome). The zone maps in `img/zones/` are our own drawings too: coordinates are exact, coasts and hills are only close to the real ones.

**Update GitHub:** double-click `update.cmd`. Full instructions in Slovak: [NAVOD.md](NAVOD.md).

Quests and items that need a raid which Forever has not opened (Molten Core and later) are marked in `atlas.js` (`LATER`) and left out of plans and lists. Quest names, item stats and level ranges were checked on 30 and 31 December 2026. Each questline and tip states how it was checked.

Forever Atlas is a fan site and is not affiliated with Blizzard Entertainment. World of Warcraft is a trademark of Blizzard Entertainment.
