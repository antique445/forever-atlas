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
| Vzhľad všetkých guidov (dungeony, questy, triedy...) | `guide.css` |
| Farba svetla pre jednotlivé dungeony | `dungeon.js`, zoznam `TINT` |
| Obrázky hrdinov (9 tried) | `heroes.js` |
| Obrázky miest | priečinok `img`, vyrábajú sa v `art-src` |
| Úvod: výber postavy a plán pre level | `home.js` |
| Menu, tlačidlá, písmo a úvodná stránka | `style.css` |
| Ikonky v menu | `site.js`, zoznam `NAV` |

**Nová rada** je jeden riadok v `tips.js`, v zozname `tips` pri správnej téme:

```js
['Title of the tip', 'One or two sentences.', 'One guide'],
```

**Vlastný obrázok dungeonu**, napríklad tvoj screenshot z hry: ulož ho do priečinka `img` pod rovnakým menom, aké tam už je. Veľký je `ubrs.webp` (1600 × 760), malý pre zoznam je `ubrs-s.webp` (480 × 288).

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
