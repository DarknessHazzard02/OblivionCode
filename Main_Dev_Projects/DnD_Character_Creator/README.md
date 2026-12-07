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

## DM tools (`mesa/`)

Linked from the creator's header. Three tabs, in order:

1. **Group**: one row per player character (name, level, initiative bonus, AC, max HP).
2. **Encounter**: pick SRD monsters (CR 0 to 6, with their attacks), and see base XP, the group-size multiplier, adjusted XP, the difficulty (easy, medium, hard, deadly) against the group's XP thresholds, the XP each player earns and how much of the adventuring day it uses. Encounters can be saved and loaded.
3. **Combat**: initiative tracker. Monsters roll their own initiative and get average or rolled HP; players type their roll. It tracks turns and rounds, damage, healing and temporary HP, conditions with a duration in rounds (they end at the end of that creature's turn), concentration saves, death saves, and a log. Shortcut: N = next turn, P = previous.

Beginners get explanations (glossary, how a turn works, what each condition does); the "I know how to run games" button hides them. Same language and expert-mode setting as the creator.

## Files

| File | Language | Purpose |
|---|---|---|
| `index.html` | HTML, CSS, JavaScript | The character creator in one file: rules data (levels 1 to 6), UI, sheet, export |
| `mesa/index.html` | HTML, CSS, JavaScript | DM tools: group, encounter difficulty and initiative tracker |

## How to run

Open `index.html` in a browser. No server needed.

- Progress is saved in the browser's `localStorage`.
- Players send their sheet to the DM as a PDF, an image or a sheet code (**Copy code** / **Load code**).

## Notes

- Fonts load from Google Fonts. Without internet the page still works, using system fonts.
- Rules content is based on the System Reference Document 5.1 by Wizards of the Coast, under CC-BY-4.0. Dungeons & Dragons is a trademark of Wizards of the Coast; this tool is unofficial and uses no book art.
- No data files: everything is hard-coded rules text. Monster statistics and conditions are summarized from the SRD 5.1; no adventure content is included.

---

*Made by: Hazzard*
