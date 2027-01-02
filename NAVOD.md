# Návod: spustenie a aktualizácia webu

## 1. Spustenie na tvojom PC

Dvakrát klikni na `start.cmd`. Web sa otvorí na adrese http://localhost:4173. Vypneš ho zatvorením čierneho okna.

Bez servera to ide tiež: dvakrát klikni na `index.html`.

## 2. Prvé nahratie na GitHub (robí sa raz)

1. Prihlás sa na https://github.com a otvor https://github.com/new.
2. Názov repozitára: `forever-atlas`. Nič nezaškrtávaj (žiadne README ani .gitignore) a klikni **Create repository**.
3. Nastav, pod akým menom sa budú ukladať zmeny. Svoju skrytú adresu nájdeš na https://github.com/settings/emails (končí na `users.noreply.github.com`). Použi ju, aby tvoj skutočný e-mail nebol verejný.

   ```powershell
   cd C:\WoWko\design
   git config user.name "TVOJE_MENO"
   git config user.email "TVOJA_SKRYTA_ADRESA"
   git commit --amend --reset-author --no-edit
   ```

4. Pripoj repozitár a nahraj ho. `TVOJ_UCET` nahraď menom svojho účtu.

   ```powershell
   git remote add origin https://github.com/TVOJ_UCET/forever-atlas.git
   git push -u origin main
   ```

   Pri prvom nahratí sa otvorí okno na prihlásenie do GitHubu. Prihlás sa v prehliadači a hotovo.

## 3. Každá ďalšia zmena

Uprav súbory, ulož ich a dvakrát klikni na `update.cmd`. Napíš, čo si zmenil, a stlač Enter.

To isté ručne:

```powershell
cd C:\WoWko\design
git add -A
git commit -m "Pridal som nove rady"
git pull --rebase
git push
```

## 4. Web na internete zadarmo (GitHub Pages)

1. V repozitári otvor **Settings**, potom **Pages**.
2. Pri **Source** vyber **Deploy from a branch**, vetvu **main** a priečinok **/ (root)**. Klikni **Save**.
3. O chvíľu bude web na `https://TVOJ_UCET.github.io/forever-atlas/`.

Potom stačí `update.cmd` a zmeny sa na webe objavia samy, zvyčajne do pár minút. Na bezplatnom účte musí byť repozitár verejný.

## 5. Čo sa kde upravuje

| Chcem zmeniť | Súbor |
|---|---|
| Rady | `tips.js` |
| Ktorý vzhľad uvidí nový návštevník (`calm` alebo `stone`) | `look.js`, slovo `FIRST` |
| Skutočné mapy a ich ovládanie, lode, vrstvy | `maps.js`, obrázky v `img/map` |
| Krok za krokom: ako sa počíta trasa | `routing.js`, stránka je `route.js` |
| Môj zoznam a nákup surovín | `mylist.js` |
| Načítanie postavy z hry | `import.js` |
| Questlinky, kroky, odmeny | `quests-data.js` |
| Dungeony, zóny, ich levely | `data.js` |
| Bossovia, rady a questy v dungeonoch | `dungeon-data.js` |
| Loot z dungeonov so statmi | `loot-data.js` |
| Raidy: taktiky na bossov | `raid-data.js` |
| Raidy: loot a sety Tier 1 | `raid-loot.js` |
| Profesie: rady a zóny | `craft-info.js` |
| Profesie: kroky, materiály, tréneri, elixíry | `prof-data.js` |
| PvP: ranky, battlegroundy, rasy | `pvp.js` |
| PvP: ceny a staty odmien | `pvp-data.js` |
| Ako hrať každú classu (rotácia, rady, rasy) | `know-data.js` |
| Gear, staty, talenty, enchanty | `gear-data.js` |
| Môj plán: čo robiť na tvojom leveli | `plan.js` |
| Môj plán: najlepší gear, talenty, ako bojovať | `planx.js`, výpočet gearu `gearing.js`, boj `fight-data.js` |
| Môj plán: jedlo, potiony, šípy, jedy, tašky | `supply.js`, ceny v `db/supplies.js` |
| Môj plán: zoznam, čo už máš mať | `check.js` |
| Ako spraviť quest (krátke rady) | `db/qnotes.js`, kroky oddeľuje znak `\|` |
| Detail questu: vzdialenosti, nepriatelia, najlepšia odmena | `questmore.js` |
| Cestovný plánovač: lety, lode, portály | `travel.js`, lety v `db/flights.js` |
| Cesta na level 60 (poradie zón a dungeonov) | `path.js` počíta, `levels.js` kreslí, zabití v `db/pathq.js` |
| Loot z dungeonu, ktorý ti pomôže | `dungear.js` |
| Enchanty, armor kity, mená zelených vecí | `enchants.js`, recepty v `db/recipes.js` |
| Schopnosti petov a démonov | `petview.js`, dáta v `db/petskills.js` |
| Veci, ktoré si nechať na questy | `keep.js` |
| Camping | `camping.html`, `camping.js` |
| Malá mapa v návodoch, detail questu (spoločné pre všetky stránky) | `atlas.js` |
| Popis zón, názvy miest na mapách, ako sa tam dostať | `zones-info.js` |
| Stránka zón: čo sa ukazuje na mape, lode a zeppeliny | `zones.js` |
| Zlato: farmenie, výroba, zákazky, týždenná úloha | `gold.js` a `market.js` |
| Frakcie a prečo sa ich oplatí robiť | `factions.js` |
| Knihy, tašky zadarmo, skryté veci | `treasure-data.js` |
| Kúzla, zvieratá pre huntera, tréneri na stránke triedy | `class-more.js` |
| Hľadač vecí a surovín | `items.js`, dáta v `db/items.js` |
| Zoznam receptov v profesiách | `recview.js`, dáta v `db/recipes.js` |
| Vzácne potvory | `zones.js`, dáta v `db/rares.js` |
| Rasy, ich schopnosti a mounty | `races-data.js` |
| Legacy body: vetvy a výzvy | `legacy.js` |
| Kalendár: dátumy udalostí a čo na nich robiť | `calendar-data.js` |
| Hardcore | `hardcore.js` |
| Prvý večer, nastavenia, makrá, slovník | `start.js` |
| Čo Blizzard zmenil | `changes-data.js` |
| Prehľad všetkých návodov | `guides.js` |
| Questy, ktoré čakajú na neotvorený raid | `atlas.js`, zoznam `LATER` |
| Veľké dáta: questy, ceny, farmy, reputácie, súradnice | priečinok `db` |
| Kamenný vzhľad guidov (dungeony, questy, triedy...) | `guide.css` |
| Farba svetla pre jednotlivé dungeony | `dungeon.js`, zoznam `TINT` |
| Obrázky tried a rás (maľby od Blizzardu) | priečinok `img/class` |
| Obrázky miest | priečinok `img`, vyrábajú sa v `art-src` |
| Úvod: výber postavy a plán pre level | `home.js` |
| Kamenný vzhľad: menu, tlačidlá, písmo a úvodná stránka | `style.css` |
| Pokojný vzhľad | `look/calm-layer.css`, potom `node look/calm.mjs` (`update.cmd` to spraví sám) |
| Časti spoločné pre oba vzhľady (mapa, krok za krokom, zoznam) | `extra.css` |
| Menu v oboch vzhľadoch | `site.js`, zoznamy `NAV` a `MENU` |

**Nová rada** je jeden riadok v `tips.js`, v zozname `tips` pri správnej téme:

```js
['Title of the tip', 'One or two sentences.', 'One guide'],
```

**Nová skrytá vec** alebo taška je jeden riadok v `treasure-data.js`. Miesto napíš takto a samo sa ukáže na mape aj ako tlačidlo na kopírovanie:

```
{duskwood 18.1 55.2 Night Watch Guard}
```

Prvé slovo je zóna (rovnaké meno ako obrázok v `img/map`), potom dve čísla a meno.

**Nová zmena od Blizzardu** je jeden riadok v `changes-data.js`: dátum, trieda (alebo iná téma) a krátka veta.

**Keď Blizzard otvorí nový raid** (napríklad Molten Core), vymaž jeho riadok zo zoznamu `LATER` v `atlas.js`. Jeho questy sa hneď ukážu v pláne. Veci z neho treba znova vygenerovať, na to mi napíš.

**Ceny v zlate** sú z 23. decembra 2026 (`db/money.js`), ceny surovín z 31. decembra 2026 (`db/items.js`). Keď chceš novšie, napíš mi a obnovím ich.

**Skutočné fotky z hry** sú v `img/photo` a zoznam je v `base.js` pri `FA.photos`. Keď z neho meno vymažeš, stránka ukáže pôvodnú kresbu. Fotky aj mapy (`img/map`) patria Blizzardu. Smú sa ukazovať len na nekomerčnom webe pre fanúšikov, preto na webe nesmú byť reklamy ani predaj a obrázky sa nemajú prekresľovať.

**Vlastný screenshot** ulož do `img/photo` ako `ubrs.webp` (1600 × 900) a malý ako `ubrs-s.webp` (480 × 270) a pridaj `ubrs` do `FA.photos`. Zóna má pred menom `z-`, napríklad `z-tanaris`. Ak ti to nejde zmenšiť, daj mi obrázok a spravím to.

**Úprava 3D scény:** v `art-src/scenes.mjs` zmeň farbu alebo číslo a spusti `node art-src/render.mjs ubrs`. Potrebuješ na to Chrome.

**Nový krok questlinky** je jeden riadok v `quests-data.js`. Posledná hodnota môže byť `Dungeon`, `Group`, `Raid`, `Optional` alebo prázdna:

```js
['Quest name', 'Who and where, 45.3, 69.2', 'What to do.', 'Group'],
```

Ak text obsahuje apostrof, daj ho do dvojitých úvodzoviek: `"Onyxia's Lair"`. Nezabudni na čiarku na konci riadka.

## 6. Na inom počítači

Nainštaluj [Git](https://git-scm.com) a [Node.js](https://nodejs.org), potom:

```powershell
git clone https://github.com/TVOJ_UCET/forever-atlas.git
```

## 7. Keď sa niečo pokazí

- **Stránka je prázdna alebo jej časť chýba:** v poslednom upravenom súbore chýba čiarka alebo úvodzovka.
- **Chcem zahodiť zmeny, ktoré som ešte neposlal:** `git restore .` Pozor, neuložené úpravy sa stratia.
- **Chcem vrátiť poslednú odoslanú zmenu:** `git revert HEAD`, potom `git push`.
- **`git pull` hlási konflikt:** napíš mi a vyriešime to. `git rebase --abort` ťa vráti do stavu pred tým.
