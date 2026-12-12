# My List for You — Haz para Yexi

Interactive web app styled with **Hazzard Dark Dev** (`#0A0A0C` Obsidian Black, `#141418` Charcoal Surface, `#E11D48` Editorial Crimson) connected live to the Google Sheet **`My List for you`** (`1TJKDmE4-wOOZg6iteGfNxm44IBIewPz1fG2WnefqGCY`).

## Features
- **Live Google Sheets Database:** Reads all 10 category tabs directly from Google Sheets via GViz JSONP (works on GitHub Pages, Netlify, or opening `index.html` locally).
- **Index Dashboard:** Quick navigation cards with live record counts and total `S-Tier` stats.
- **Instant Search, Tier Filters & Sorting:** Filter by `S-Tier`, `Top Pick`, `General`, or `New`, search across English / Spanish / Japanese titles and notes, and click any column header to sort.
- **`❤️ Para Yexi` Special Page:** Crisp 8-bit SVG Heart & Kingdom Key Keyblade with Haz's message and interactive floating pixel hearts.

## Requirement for Live Sync
Make sure the Google Sheet (`My List for you`) is shared as **Anyone with the link → Viewer** (read-only) so the browser can fetch the live data without requiring login.
