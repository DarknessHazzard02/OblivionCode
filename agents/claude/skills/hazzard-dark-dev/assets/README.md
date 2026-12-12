# Hazzard Dark Dev — Portfolio & BI Design System

Complete dark-mode design kit built around **Obsidian Black (`#0A0A0C`)**, **Charcoal Surface (`#141418`)**, and **Editorial Crimson (`#E11D48`)** with **Space Grotesk**, **Inter**, and **JetBrains Mono**.

## Included Files

| File | Purpose |
|---|---|
| `preview.html` | Interactive standalone HTML preview (open directly in any browser; includes live red shade switcher, click-to-copy swatches, typography scale, UI cards, Power BI preview, and copyable code tabs) |
| `hazzard-dark-dev-pbi-theme.json` | Ready-to-import Power BI Desktop dark-mode custom JSON theme |
| `tokens.css` | CSS Custom Properties (`:root` variables, fluid typography scale, dark-mode optical base) |
| `tailwind-v4-globals.css` | Tailwind CSS v4 `@theme` configuration |
| `tailwind-v3.config.js` | Tailwind CSS v3 `tailwind.config.js` theme extension |

## How to Import the Power BI Theme

1. Open your report in **Power BI Desktop**.
2. Go to the **View** tab in the top ribbon.
3. Expand the **Themes** gallery dropdown and select **Browse for themes**.
4. Choose `hazzard-dark-dev-pbi-theme.json`.
5. *(Optional)* The JSON uses `Segoe UI`, `Segoe UI Semibold`, and `DIN` by default so reports render reliably across Power BI Desktop and Power BI Service without broken font fallbacks. If all viewers have `Space Grotesk` or `Inter` installed locally, you can replace `fontFace` / `fontFamily` values in the JSON.

## Core Palette Quick Reference

- **Canvas:** `#0A0A0C`
- **Surface:** `#141418` (Hover: `#1C1C22`)
- **Borders:** `#26262E` (Strong: `#3F3F46`)
- **Primary Accent:** `#E11D48` (Hover: `#BE123C`, Readable Text Tint: `#FB7185`)
- **Text:** `#F4F4F5` (Primary), `#A1A1AA` (Secondary), `#71717A` (Muted)
- **Data Viz Series (Power BI):** `#E11D48`, `#38BDF8`, `#F59E0B`, `#10B981`, `#FB7185`, `#A78BFA`, `#A1A1AA`, `#9F1239`
