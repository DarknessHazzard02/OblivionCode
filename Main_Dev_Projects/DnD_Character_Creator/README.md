# D&D Character Creator

Step-by-step level 1 character creator for D&D 5e, built for a *Dragon of Icespire Peak* table. Players pick race, class, ability scores, background, skills, spells and starting equipment. The sheet fills itself in as they choose (AC, HP, attacks, saves, skills, spells) and says what is still missing.

- Spanish / English toggle; the choice is saved in the browser.
- Hovering a race, class or background card shows a short description.
- "I already know how to play" mode hides the explanations for experienced players.
- Martial weapon lists are trimmed to the ones that suit the race, with an option to see them all.
- Colors follow the adventure's cover: slate blue, snow and the red D&D stripe.

## Files

| File | Language | Purpose |
|---|---|---|
| `index.html` | HTML, CSS, JavaScript | The whole app in one file: rules data, UI, sheet, registry |

## How to run

Open `index.html` in a browser. No server needed.

- Progress is saved in the browser's `localStorage`.
- **Table registry** (players save their sheet so the DM can see every sheet) only works when the page runs as a published Claude artifact, because it uses that platform's shared storage. Anywhere else the page says so, and players use **Copy code** / **Load code** to send their sheet to the DM.

## Notes

- Fonts load from Google Fonts. Without internet the page still works, using system fonts.
- Rules content is based on the System Reference Document 5.1 by Wizards of the Coast, under CC-BY-4.0. Dungeons & Dragons is a trademark of Wizards of the Coast; this tool is unofficial and uses no book art.
- No data files: everything is hard-coded rules text.

---

*Made by: Hazzard*
