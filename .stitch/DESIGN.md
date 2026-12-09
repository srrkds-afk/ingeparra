# INGEPARRA S.A.S. — Editorial Design System (Kobu Discipline × INGEPARRA Palette)

## Aesthetic Direction
Architectural editorial monograph inspired by Kobu's disciplined restraint, re-engineered around the authentic institutional palette sampled from the official **INGEPARRA S.A.S.** emblem (`BROCHURE INGEPARRA S.A.S.ACTUALIZADO 22 DE OCT 2020.pdf`).
- Private engineering & construction company presentation — zero public-procurement search bars, zero contract prices/SMMLV figures, zero RUP codes. Every project is showcased transparently as real executed work.
- Real civil engineering, construction, and field supervision photography acts as the primary expressive visual plane — unfiltered, sharp-edged (`0px` radius), zero gradients, zero drop shadows.
- Structure comes exclusively from `1px` architectural hairlines, generous whitespace, and a clean humanist sans-serif pairing (`Jost` + `Plus Jakarta Sans`).
- Supports both **Light (Warm Parchment × Deep Petrol)** and **Dark (Midnight Petrol × Warm Parchment)** via native CSS `color-scheme: light dark` and `light-dark()`.

## Color Tokens

### Brand Source Palette (Sampled from Official Logo)
- `--brand-petrol-deep`: `#042A37` (Deep Petrol Ink — primary light-mode typography & hairlines)
- `--brand-petrol`: `#016685` (Official Logo Gear Petrol Blue)
- `--brand-petrol-mid`: `#014B63` (Mid Petrol structural accent)
- `--brand-amber`: `#FEB801` (Official Logo Construction Gold/Amber — reserved strictly for micro-indicators such as project discipline badge dots & active hairline cues)
- `--brand-amber-deep`: `#945D00` (WCAG AA gold for light-mode text accents)
- `--brand-terracotta`: `#D19358` (Official Logo Architectural Tower Terracotta)
- `--brand-earth`: `#5F3600` (Official Logo Earth Brown)

### Semantic Surfaces & Ink (`light-dark()`)
- `--bg-canvas`: `light-dark(#F7F4EE, #071921)` (Warm architectural parchment / Midnight petrol)
- `--bg-surface`: `light-dark(#FFFFFF, #0D2530)` (Gallery white / Elevated petrol surface for project badges & mobile dialog)
- `--ink-primary`: `light-dark(#042A37, #F5F2EC)`
- `--ink-secondary`: `light-dark(#2B4650, #C6D4D9)`
- `--ink-muted`: `light-dark(#536C76, #8EA5AE)`
- `--accent-petrol`: `light-dark(#016685, #4BBAD8)`
- `--accent-amber`: `light-dark(#945D00, #FEB801)`
- `--accent-terracotta`: `light-dark(#965B26, #D19358)`
- `--border-hairline`: `light-dark(rgba(4, 42, 55, 0.22), rgba(245, 242, 236, 0.16))`
- `--border-strong`: `light-dark(#042A37, rgba(245, 242, 236, 0.42))`

## Typography
- **Editorial Display (`--font-display`):** `'Jost', 'Gill Sans', 'Gill Sans MT', ui-sans-serif, system-ui, sans-serif` — weights `400`, `500` for headings, brand wordmark, and key figures.
- **Clean UI & Editorial Sans (`--font-sans`):** `'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif` — weights `400`, `500`, `600` for body copy, navigation, badges, and metadata labels (`letter-spacing: 0.12em–0.14em` on uppercase labels, `font-variant-numeric: tabular-nums`). Zero monospace/robotic fonts.

## Navigation & Information Architecture (Current Scope — Multi-Page Same-Tab)
- **Top Navbar:** Exclusively `Inicio` (`/`), `Nosotros` (`/nosotros`), and `Experiencias` (`/experiencias`) on the left with build-time `aria-current="page"` (petrol color + `#FEB801` active underline), centered official emblem + `INGEPARRA` wordmark, and theme toggle on the right. Zero search inputs, zero `target="_blank"`, and native CSS `@view-transition { navigation: auto; }` for smooth same-tab transitions.
- **Page 1 (`/` — Inicio, modular section flow):**
  - Section 1 (`#inicio`): Full-width diffused aerial Parque Claret banner (`hero-claret-banner.webp` with subtle blur and `in oklab` deep petrol scrim, zero buttons/chips) + attached 4-column hairline KPI strip (`160+` proyectos ejecutados, `20+` años de experiencia, `54` contratos de interventoría, `2018` constituida en Cúcuta).
  - Section 2 (`#empresa`): Brief corporate introduction to INGEPARRA S.A.S., technical leadership, Cúcuta headquarters, and quiet editorial link to `/nosotros`.
  - Section 3 (`#especialidades`): Balanced 2 + 3 hairline architectural mosaic grid (`54`, `31`, `22`, `18`, `15` proyectos por especialidad: interventoría, edificaciones, vías, mitigación y escenarios deportivos) + editorial link to `/experiencias`.
  - Closing band (`ClosingBand.astro`): Full legal name (`Interventorías, Asesorías, Consultorías, Servicios y Construcciones Parra S.A.S.`), address, email, navigation, back-to-top button, and monumental `INGEPARRA` wordmark.
- **Page 2 (`/nosotros` — Nosotros):** Dedicated page featuring asymmetric editorial monograph with real team & concrete-pouring photography, Misión, Visión (Industria 4.0 & SST), Propuesta de Valor, Política de Calidad, 5 Valores, 3 Áreas de Especialidad, and Dirección Técnica.
- **Page 3 (`/experiencias` — Experiencias):** Dedicated page featuring discipline tags (`Todos`, `Interventoría`, `Construcción`, `Edificaciones`, `Mitigación y Protección`) placed exclusively inside the projects view; asymmetric photographic showcase of all 13 real pictured brochure works + full hairline ledger of all 25 additional executed projects.
- **Closing Band:** Minimal Kobu hairline footer with giant edge-to-edge `INGEPARRA` display wordmark, Cúcuta address, email, and back-to-top anchor.

## Shapes, Elevation & Bans
- **Radii:** `0px` for images, cards, buttons, and containers; `5px` exclusively for floating corner badges and discipline tags (`--radius-badge: 5px`).
- **Elevation:** Zero `box-shadow`, zero `backdrop-filter` gradients on photography, zero colored filled CTA buttons.
- **Content Rule:** Never display contract prices, SMMLV values, RUP codes, or government-style search inputs.
- **Banned:** Pure `#000000`, robotic monospace labels, neon gradients, symmetric SaaS cards, emojis, fabricated statistics or testimonials.
