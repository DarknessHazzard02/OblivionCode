---
name: hazzard-dark-dev
description: >-
  Sistema de diseño oficial de Haz (Hazzard Dark Dev): paleta Obsidian Black
  (#0A0A0C), Charcoal Surface (#141418) y Editorial Crimson (#E11D48), tipografías
  Space Grotesk / Inter / JetBrains Mono, tema JSON de Power BI Desktop, tokens CSS
  y presets de Tailwind v3/v4. Úsala SIEMPRE que se cree o estilice un portafolio,
  app web, UI de datos o reporte de Power BI con el estilo personal de Haz.
---

# Hazzard Dark Dev — Design System

Kit oficial de diseño oscuro de Haz (`Obsidian Black` + `Editorial Crimson`). Los archivos fuente viven en `assets/` (y en `agents/_comun/plantillas/tablero/hazzard-dark-dev-design-system/` dentro de `OblivionCode`).

## Paleta y Tipografía

- **Canvas / Superficies:** `--bg-canvas: #0A0A0C`, `--bg-surface: #141418`, `--bg-surface-hover: #1C1C22`
- **Bordes:** `--border-subtle: #26262E`, `--border-strong: #3F3F46`
- **Acento primario:** `--accent-primary: #E11D48` (Hover `#BE123C`, texto legible `#FB7185`)
- **Texto:** `#F4F4F5` (primario), `#A1A1AA` (secundario), `#71717A` (muted)
- **Series de visualización (Power BI / charts):** `#E11D48`, `#38BDF8`, `#F59E0B`, `#10B981`, `#FB7185`, `#A78BFA`, `#A1A1AA`, `#9F1239`
- **Tipografías:** `Space Grotesk` (display), `Inter` (UI/body), `JetBrains Mono` (código/datos); en Power BI usar `Segoe UI` / `DIN` para compatibilidad en Desktop y Service.

## Assets incluidos

| Archivo | Uso |
|---|---|
| `assets/tokens.css` | CSS Custom Properties (`:root`) y escala tipográfica |
| `assets/tailwind-v4-globals.css` | Configuración `@theme` para Tailwind v4 |
| `assets/tailwind-v3.config.js` | Extensión de tema para Tailwind v3 |
| `assets/hazzard-dark-dev-pbi-theme.json` | Tema JSON importable en Power BI Desktop (`View -> Themes -> Browse for themes`) |
| `assets/preview.html` | Vista previa interactiva con selector de tonos rojos y swatches copiables |

## Regla de precedencia

- En **tableros analíticos HTML/JS del portal de Haz**, `tablero-estandar` (y `tablero-celular`) siguen mandando en arquitectura, cross-filter, estado degradado y layout.
- En **portafolios, apps web, UI general y Power BI**, usa estos tokens y el JSON de Power BI directamente (puedes combinarlo con `ui-ux-pro-max` o `taste-skill` respetando esta paleta).
