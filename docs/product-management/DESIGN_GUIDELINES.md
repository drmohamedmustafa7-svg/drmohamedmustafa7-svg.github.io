# Design Guidelines & Modular Boundaries

## Core Philosophy

Every product in the DMM Software Ecosystem has a **distinct visual personality** tailored to its purpose, while sharing a minimal, reliable infrastructure shell.

### Shared Shell Contract (`shared/`)
Only genuinely ecosystem-wide primitives live in `shared/`:
- `shared/tokens.css` — CSS reset, Google Fonts (`Cairo`, `Inter`, `JetBrains Mono`), shared header/nav bar, global footer, toast notification, lightbox viewer, and accessible focus styles.
- `shared/shell.js` — Reads `PRODUCT_REGISTRY.json` to render the top navigation dynamically (marking the active route), persists AR/EN (`rtl`/`ltr`) language preference in `localStorage("dmm_lang")`, wires clipboard copy buttons, toast feedback, and screenshot lightbox.
- `shared/data-loader.js` — Pure read-only fetchers for `PRODUCT_REGISTRY.json`, `product.json`, and `releases.json`, plus bilingual label resolution (`t(obj, lang)`), safe DOM helpers, and URL/size formatting.

Shared CSS exposes neutral structural variables (`--shell-bg`, `--shell-surface`, `--shell-ink`, `--shell-muted`, `--shell-border`, `--shell-accent`) so **every product page overrides them cleanly with its own theme** without fighting inherited styles or forcing identical layouts.

### Current Visual Identities

| Page | Theme Direction | Background | Primary / Secondary | Layout Personality |
|------|-----------------|------------|---------------------|--------------------|
| Homepage (`index.html`) | Swiss Software Studio (Light) | `#F6F7F9` | `#1D4ED8` Cobalt | Editorial studio hero, dynamic product directory, standards strip |
| `pdf-planet` | Editorial Document Atelier (Light Paper) | `#FAF8F4` | `#047857` Forest Emerald / `#C2410C` Terracotta | Paper-sheet hero, offline engine spec card, capability matrix |
| `space-browser` | Deep-Space Precision (Dark Navy) | `#07111D` | `#38BDF8` Sky Cyan / `#14B8A6` Shield Teal | Asymmetric split hero, platform-versioned download cards |
| `star-player` | Cinema Dark Room (Obsidian) | `#0E1014` | `#E5A93B` Cinema Gold / `#D94848` Crimson | Widescreen theatre hero, dual gallery, keyboard shortcuts grid |
| `magic-download-manager` | Industrial Velocity (Dark Graphite) | `#0B1215` | `#10B981` Emerald / `#F59E0B` Amber | Telemetry hero, 3-edition comparison cards, speed workflow |

### Bilingual & Accessibility Rules
- Default language: Arabic (`lang="ar"`, `dir="rtl"`).
- Toggle language: English (`lang="en"`, `dir="ltr"`), saved in `localStorage("dmm_lang")`.
- Never mix hardcoded text counts into headings.
- Use logical CSS properties (`margin-inline`, `padding-inline`, `text-align: start`) so RTL and LTR render identically well.
- Maintain responsive integrity from `390px` mobile screens through `1440px+` desktops with zero horizontal overflow.
- Never replace missing screenshots with unrelated stock photos.
