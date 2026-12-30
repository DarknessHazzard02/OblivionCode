# D&D Character Creator

Step-by-step character creator for D&D 5e, levels 1 to 6, built for a *Dragon of Icespire Peak* table. Players pick race, class, ability scores, background, skills, spells and starting equipment. The sheet fills itself in as they choose (AC, HP, attacks, saves, skills, spells) and says what is still missing.

- Spanish / English toggle; the choice is saved in the browser.
- Hovering a race, class or background card shows a short description.
- "I already know how to play" mode hides the explanations for experienced players.
- Martial weapon lists are trimmed to the ones that suit the race, with an option to see them all.
- Colors follow the adventure's cover: slate blue, snow and the red D&D stripe.

## Leveling up (step 8)

The adventure runs from level 1 to 6. In step 8 the player picks the character's level; the sheet recalculates everything:

- Hit points per level, using the average or a rolled hit die (the rolls are saved). Dwarf and draconic sorcerer bonuses included.
- Proficiency bonus (+3 from level 5), and with it attacks, saves, skills, spell DC and spell attack.
- Class and subclass features for every level, from the SRD subclass of each class (Berserker, Lore, Life, Land, Champion, Open Hand, Devotion, Hunter, Thief, Draconic, Fiend, Evocation). Features that grow get updated text: rage uses, sneak attack, Bardic Inspiration die, martial arts die, Lay on Hands pool, breath weapon damage.
- Ability score improvements at level 4 (and 6 for fighters), capped at 20. Feats are not in the SRD.
- Choices each level asks for: fighting style for paladins and rangers, bard and rogue expertise, druid circle terrain, Hunter's Prey, warlock invocations and pact boon, sorcerer metamagic, second favored enemy and terrain.
- Spell slots, cantrips known, and spells known or prepared per level, with level 2 and 3 spells to pick in step 5. Domain, oath and circle spells are always prepared. Bards get Magical Secrets at level 6; Pact of the Tome adds three cantrips.
- Applied automatically: Jack of All Trades, Aura of Protection, Unarmored Movement, Fast Movement, Extra Attack.

## Play mode (players)

"Modo partida" in the header (or "Jugar con esta ficha" on the sheet) turns the sheet into a table-side tracker:

- **Hit points:** damage (temporary HP absorb first), healing, temporary HP, death saves at 0 HP, massive-damage death.
- **Concentration:** pick the spell; damage asks for a CON save at DC max(10, half the damage).
- **Resources:** spell slots (pact slots back on a short rest), class and race features with uses, hit dice. Short and long rest buttons recover what each rest gives back.
- **Dice:** tap any check, save, skill, initiative or attack to roll d20 + modifier. Advantage/disadvantage applies to the next roll; conditions and exhaustion apply it automatically. Crits double the damage dice; halfling Lucky rerolls 1s.
- **Spells:** each known spell has a button per slot level. Casting spends the slot, marks concentration and rolls attack, damage or healing (cantrips scale at level 5; higher slots add dice where the SRD says so). Shows the save DC for save spells.
- **Pouch:** gold to receive or pay (starts with the sheet's gold) and consumables with counters; a potion of healing has a "Drink" button that rolls 2d4+2 and heals you.
- State lives in the browser under `creador-pj-juego` and resets when the character's class or name changes. The sheet code also carries it (`juego`: HP, slots, uses, hit dice, conditions, gold, items), so copying the code is a full backup; loading it restores the game too.

## Cloud table (shared database) & backups

In step 9 (**Save for the DM**), players can save and load characters using a shared **Table Code** (`4–32` characters) backed by **Netlify Functions + Netlify Blobs** (site-scoped, no accounts or logins required):

- **Public list view:** Anyone with the Table Code can click **View table list** to see which characters are saved in that table (name, class, level, player, last updated).
- **Numeric code (PIN) protection:** Loading a character's sheet, saving, deleting, downloading/restoring a table backup, or syncing the DM group requires the table's **4–8 digit numeric code** (verified server-side as a SHA-256 hash). The first save on a new table sets its numeric code.
- **Database backups (`.json`):** Download the entire table's characters as one `.json` file (`dnd-table-<code>-<date>.json`) and restore it later (Merge or Replace), or download/load an individual character `.json` file.
- **Offline-first:** `localStorage` remains the instant local cache; `sw.js` bypasses `/.netlify/functions/*` so offline mode still works cleanly.

## Several characters on one device

The header has a **Character** list: up to 6 characters per browser (a shared laptop, or a player with two characters). "+ New character" starts a blank one and keeps the rest; "Remove this one" asks twice. Each keeps its own sheet and game state (`creador-pj-lista`, active one in `creador-pj-activo`). Loading a sheet code replaces the current character.

Only SRD rules: no book or adventure text is included.

## DM tools (`mesa/`)

Linked from the creator's header. Four tabs, in order:

1. **Group**: one row per player character (name, level, initiative bonus, AC, max HP, passive Perception, XP). Use **Cloud table → Sync party** (with the Table Code + numeric code) to pull or update the entire group in one click, or paste `PJ1:` sheet codes manually. Includes **Download / Restore table backup (`.json`)**. When a player's XP reaches the next level, the page says so.
2. **Encounter**: pick SRD monsters (CR 0 to 6, with their attacks), and see base XP, the group-size multiplier, adjusted XP, the difficulty (easy, medium, hard, deadly) against the group's XP thresholds, the XP each player earns and how much of the adventuring day it uses. Encounters can be saved and loaded. **Your own monsters**: a form (name, type, CR up to 10, AC, HP, hit dice, initiative, attacks as `Name | bonus | damage`, notes) for anything not on the list; they are saved in the browser and show up marked "custom".
3. **Combat**: initiative tracker. Monsters roll their own initiative and get average or rolled HP; players type their roll. It tracks turns and rounds, damage, healing and temporary HP, conditions with a duration in rounds (they end at the end of that creature's turn), concentration saves, death saves, and a log. Ending a combat can add the XP to the players (option). Each monster attack has a **Roll** button: d20 + bonus (natural 20 doubles the damage dice, natural 1 misses), the damage with its type, and the monster's own conditions applied (poisoned, frightened, blinded, prone, restrained give disadvantage; invisible gives advantage). A one-shot advantage/disadvantage selector covers the rest. Shortcut: N = next turn, P = previous.
4. **Campaign**: session journal; quests with XP, gold and loot; completing one splits the XP among the group and puts the gold and items in the group treasure (with a history). **Backup**: download everything as a JSON file and load it on another device (it asks before replacing).

5. **Improvise**: random encounter for the group at the difficulty you pick (from the SRD list plus your monsters), quick NPC (name, ancestry, job, trait, want, secret), loot by CR band (can go straight to the treasure), weather with its effect, and names. Tables are written for this page.

**Player screen** (`mesa/pantalla.html`, button in the Combat tab): a second window with the turn order, round, conditions, players' HP and how hurt monsters look (no monster HP), plus active quests and the group treasure. It updates itself when the DM changes something.

Every quest, monster and note is text the DM types; the page ships no adventure content.

Beginners get explanations (glossary, how a turn works, what each condition does); the "I know how to run games" button hides them. Same language and expert-mode setting as the creator.

## Files

| File | Language | Purpose |
|---|---|---|
| `index.html` | HTML, CSS, JavaScript | The character creator in one file: rules data (levels 1 to 6), UI, sheet, export |
| `mesa/index.html` | HTML, CSS, JavaScript | DM tools: group, encounters, combat, campaign, improvising |
| `mesa/pantalla.html` | HTML, CSS, JavaScript | Player screen that reads the DM's saved state |
| `netlify/functions/characters.mjs` | JavaScript (ESM) | Serverless API using site-scoped Netlify Blobs: public list by Table Code; PIN-protected load, save, delete, DM sync, and bulk backup/restore |
| `package.json` | JSON | Minimal manifest for `@netlify/blobs` |
| `sw.js` | JavaScript | Service worker: pages network-first with offline fallback, icons and fonts cached, API routes bypassed |
| `manifest.webmanifest`, `icons/` | JSON, PNG | Installable app (generated icons) |
| `docs/Guia_de_uso.pdf`, `docs/User_guide.pdf` | PDF | User guide for players and DM (Spanish / English); the header link picks the one for the current language |
| `netlify.toml` | TOML | Publish settings, functions directory and security headers; `sw.js` is never cached |

## How to run

Open `index.html` in a browser. Offline mode and installing need it served over http(s) (Netlify, or any local server).

- **Install:** on Android/desktop Chrome or Edge, the "Instalar como app" button (or the browser menu). On iPhone: Share → Add to Home Screen. After the first visit everything works without internet.

- Progress is saved in the browser's `localStorage`.
- Players send their sheet to the DM as a PDF, an image or a sheet code (**Copy code** / **Load code**).

## Notes

- Fonts load from Google Fonts and are cached by the service worker after the first visit.
- Rules content is based on the System Reference Document 5.1 by Wizards of the Coast, under CC-BY-4.0. Dungeons & Dragons is a trademark of Wizards of the Coast; this tool is unofficial and uses no book art.
- No data files: everything is hard-coded rules text. Monster statistics and conditions are summarized from the SRD 5.1; no adventure content is included.

---

*Made by: Hazzard*
