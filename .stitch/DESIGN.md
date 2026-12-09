# INGEPARRA S.A.S. — Editorial Design System (Kobu Discipline × INGEPARRA Palette)

## Aesthetic Direction
Architectural editorial gazette inspired by Kobu's disciplined restraint, re-engineered around the authentic institutional palette sampled from the official **INGEPARRA S.A.S.** emblem (`BROCHURE INGEPARRA S.A.S.ACTUALIZADO 22 DE OCT 2020.pdf`).
- Real civil engineering & supervision photography acts as the primary expressive visual plane — unfiltered, sharp-edged (`0px` radius), zero gradients, zero drop shadows.
- Structure comes exclusively from `1px` architectural hairlines, generous whitespace, and a strict two-family typographic contrast: humanist sans (`Jost` / `Gill Sans`) paired with wide-tracked uppercase monospace (`Fira Mono`).
- Supports both **Light (Warm Parchment × Deep Petrol)** and **Dark (Midnight Petrol × Warm Parchment)** via native CSS `color-scheme: light dark` and `light-dark()`.

## Color Tokens

### Brand Source Palette (Sampled from Official Logo)
- `--brand-petrol-deep`: `#042A37` (Deep Petrol Ink — primary light-mode typography & hairlines)
- `--brand-petrol`: `#016685` (Official Logo Gear Petrol Blue)
- `--brand-petrol-mid`: `#014B63` (Mid Petrol structural accent)
- `--brand-amber`: `#FEB801` (Official Logo Construction Gold/Amber — reserved strictly for micro-indicators such as featured badge dot & active hairline cues)
- `--brand-amber-deep`: `#9A6300` (WCAG AA gold for light-mode text accents)
- `--brand-terracotta`: `#D19358` (Official Logo Architectural Tower Terracotta)
- `--brand-earth`: `#5F3600` (Official Logo Earth Brown)

### Semantic Surfaces & Ink (`light-dark()`)
- `--bg-canvas`: `light-dark(#F7F4EE, #071921)` (Warm architectural parchment / Midnight petrol)
- `--bg-surface`: `light-dark(#FFFFFF, #0D2530)` (Gallery white / Elevated petrol surface for badges & modal dialog)
- `--ink-primary`: `light-dark(#042A37, #F5F2EC)` (13.8:1 light / 15.1:1 dark)
- `--ink-secondary`: `light-dark(#2B4650, #C6D4D9)` (8.9:1 light / 11.1:1 dark)
- `--ink-muted`: `light-dark(#566F79, #8EA5AE)` (4.9:1 light / 6.4:1 dark)
- `--accent-primary`: `light-dark(#016685, #4BBAD8)`
- `--accent-warm`: `light-dark(#9A6300, #FEB801)`
- `--accent-terracotta`: `light-dark(#9A5F2A, #D19358)`
- `--border-hairline`: `light-dark(rgba(4, 42, 55, 0.22), rgba(245, 242, 236, 0.16))`
- `--border-strong`: `light-dark(#042A37, rgba(245, 242, 236, 0.34))`

## Typography
- **Editorial Sans (`--font-sans`):** `'Jost', 'Gill Sans', 'Gill Sans MT', ui-sans-serif, system-ui, sans-serif` — weights `400`, `500` only (never shouting with 700/800/900).
- **Museum-Tag Monospace (`--font-mono`):** `'Fira Mono', ui-monospace, SFMono-Regular, Menlo, monospace` — weights `400`, `500`, uppercase, `letter-spacing: 0.167em` (`11px–12px`) and `0.183em` (`10px` badges), `font-feature-settings: "tnum" on`.

## Shapes, Elevation & Bans
- **Radii:** `0px` for images, cards, buttons, and containers; `5px` exclusively for floating corner badges (`--radius-badge: 5px`).
- **Elevation:** Zero `box-shadow`, zero `backdrop-filter` gradients on photography, zero colored filled CTA buttons.
- **Motion:** Pure native CSS transitions (`transform`, `opacity`), strictly respecting `@media (prefers-reduced-motion: reduce)`.
- **Banned:** Pure `#000000`, neon gradients, symmetric 3-card feature grids, emojis, fabricated statistics or testimonials.
