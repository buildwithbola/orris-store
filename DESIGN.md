# ORRIS Design System Specification

Fine eau de parfum, try-first discovery vials, and quiet home scent composed between Paris and Grasse.

## 1. Visual World & Palette (Light-Only, Solid Flat Surfaces)
- **Fine Cotton** (`#FAF7F2`): Primary canvas, header, footer, sharp floating preview cards.
- **Raw Vellum** (`#EFEAE1`): Alternating editorial bands, image backdrops, subtle wells.
- **Aged Limestone** (`#E4DDD0`): Selected quiet fills, subtle hover states.
- **Hairline Rule** (`#D6CEBF`): Single `1px` borders and horizontal row dividers.
- **Orris Brass** (`#9A6B38`): Light-surface accent text and thin wordmark hairline (`#CFA168` inside deep pine).
- **Vetiver Pine** (`#18241E`): Primary buttons, bag pill, favicon ground, dark contrast moments.
- **Charcoal Ink** (`#1B1A17`): Primary display and reading ink.
- **Muted Umber** (`#635D55`): Secondary heading lines, descriptions, metadata.
- Zero gradients, zero glows, zero drop shadows, zero pulsing dots, zero dark mode toggle.

## 2. Typography (Self-Hosted `@fontsource`)
- **Display & Headings:** `EB Garamond` (`400`, `500`, `400 italic`, `500 italic`)
- **Body, UI & Tabular Specs:** `Archivo` (`400`, `500`, `600`, `tabular-nums` on prices, sizes, and hours)
- Two-tone heading pattern: first line in `#1B1A17`, second line in `#635D55`.
- Strict plain-English restraint: zero em dashes, zero `uppercase` classes, zero middot/pipe separators, zero eyebrow clutter, zero zero-padded numbering (`01`, `02`).

## 3. Wordmark & Favicon
- Pure wide-tracked `EB Garamond` **`O R R I S`** wordmark (`tracking-[0.28em]`, no clipart icon).
- Standalone `src/app/icon.svg`: sharp `0px` Vetiver Pine (`#18241E`) square housing a fine `#FAF7F2` serif `O` ring and subtle `#CFA168` inner brass arc.

## 4. Geometry & Rhythm
- Strict `0px` architectural corners (`rounded-none`) across buttons, photos, cards, inputs, drawers, and modals.
- Consistent `4:5` portrait photography framing on products, sticky evolution stage, and discovery split.
- Open hairline alternation instead of card-box soup; mobile `2`-column shop grids and `44px+` tap ergonomics.

## 5. Motion Signature
- **Splash (`OrrisPreloader.tsx`):** SSR-immediate CSS `@keyframes` Paper Veil Lift (`O R R I S` wordmark settles gently, `1px` Orris Brass rule expands from center above spaced `Paris` and `Grasse` origins, then one Fine Cotton curtain lifts vertically away). Zero progress bars or counters.
- **Headings (`TextMotion.tsx`):** Smooth baseline word reveal firing after splash completes (`prefers-reduced-motion` instant path).
