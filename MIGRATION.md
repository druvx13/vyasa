# Migration Guide — Vyāsa UI/UX Reconstruction

## Structural & CSS Changes
- All pages now use a single sticky `<nav class="top-toolbar" aria-label="Primary">`, `<header class="app-header">`, `<main id="main-content" class="page-main">`, and `<footer class="FOOTER">`.
- `div.BOX` and `div#container` wrappers have been replaced by `<main id="main-content" class="page-main">` and CSS Grid layout (`.app-workspace`).
- Desktop-first media queries in `a/css/vyasaStyle.css` have been replaced with mobile-first rules (`base < 640px`, `@media (min-width: 640px)`, `@media (min-width: 900px)`).

## Form & Dropdown Controls
- `div.custom-select` wrappers and `.select-selected` / `.select-items` generated DOM overlays have been removed.
- Native `<select class="native-select">` elements (`#SelectTranSchemeRom`, `#SelectRomFont`, `#SelectSansFont`) are now styled directly and paired with `<label class="field-label" for="...">`.
- The dummy `<option value="LABEL">` entries have been removed; `IAST`, `URW Palladio ITU`, and `Sanskrit 2003` are selected by default.

## Tab & Table Markup
- Tab buttons now use `role="tab"`, `aria-selected`, `aria-controls`, and `tabindex`. Tab panels use `role="tabpanel"` and `aria-labelledby` and are hidden via the HTML `hidden` attribute rather than inline `style.display`.
- On `alphabet.html`, clickable `<td>` cells now contain `<button type="button" class="cell-copy-btn">` elements. `a/java/alphabetCopy.js` listens on `.cell-copy-btn` instead of `td`.
- On `keyboards.html`, multi-pair vowel and consonant tables include the `.help-table--pairs` class so they collapse into 2-column grids below `640px`.

## Compatibility
- All core transliteration and export IDs (`#romin`, `#devout`, `#devin`, `#romout`, `#SelectTranSchemeRom`, `#SelectRomFont`, `#SelectSansFont`, `#roman-size`, `#dev-size`, `#roman-val`, `#dev-val`, `#copy-dev-btn`, `#clear-dev-btn`, `#copy-rom-btn`, `#clear-rom-btn`) are unchanged, so `sanskrit99.js`, `toDevanagari.js`, `toRoman.js`, `fontSize.js`, and `downloadOutput.js` operate with zero breaking changes.
