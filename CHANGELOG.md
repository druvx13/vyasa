# Changelog — Vyāsa UI/UX Reconstruction

## Added
- **Mobile-first responsive design system** in `a/css/vyasaStyle.css` using CSS custom properties for palette, typography scale (`clamp()`), spacing, radii, shadows, and `env(safe-area-inset-*)` padding.
- **Accessibility & keyboard support**:
  - Skip-to-main-content links on `index.htm`, `alphabet.html`, and `keyboards.html`.
  - Proper `<label>` associations for all `<select>`, `<textarea>`, and `<input type="range">` controls.
  - `role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`, `role="tabpanel"`, and Arrow/Home/End keyboard navigation in `a/java/vyasaFunctions.js`.
  - Keyboard-focusable `<button type="button" class="cell-copy-btn">` copy targets with `aria-live="polite"` status announcements (`#copy-status`) and a visual toast (`#copy-toast`) in `alphabet.html` and `a/java/alphabetCopy.js`.
  - `:focus-visible` outlines, minimum `44×44 px` touch targets across interactive controls, and `@media (prefers-reduced-motion: reduce)` support.
- **Progressive enhancement**:
  - Collapsible `<details class="settings-sidebar" open>` configuration panel that works without JavaScript.
  - `<noscript>` fallback notice on `index.htm`.
  - Tab panels (`RomToDev` / `DevtoRom`, `DevKeyboard` / `RomKeyboard`) remain visible in the DOM if JavaScript is disabled and are toggled via the `hidden` attribute when JS loads.
- **Responsive table pair grids** (`.help-table--pairs`) on `keyboards.html` that collapse 10-column and 8-column desktop tables into 2-column grids below `640px`.

## Changed
- Replaced the inaccessible custom `div.select-selected` dropdown overlay in `a/java/selectDropDowns.js` with styled native `<select class="native-select">` controls.
- Replaced hover-only `.tooltip` / `.tooltiptext` spans with readable inline Unicode badges (`.unicode-badge`) and descriptive text so touch and keyboard users can read all notes.
- Updated `<title>`, `<meta name="description">`, and `<meta name="keywords">` on `index.htm` and `alphabet.html` to reflect all five supported schemes (`IAST`, `ISO 15919`, `Harvard-Kyoto`, `ITRANS v5.30`, `Sanskrit 99`).
- Unified the `<footer>` across `index.htm`, `alphabet.html`, and `keyboards.html`, adding the modernized 99-series Unicode and Legacy fonts and `Sanskrit 99` scheme links.
- Loaded all JavaScript files with `defer`.
- Updated `keyboards.html` font note to include Shobhika, Chandas, and the modernized 99-series fonts alongside Siddhanta.

## Fixed
- **Footer contact/source link**: removed `a/java/contact.js` and the email `mailto:` link across all pages, replacing it with a direct link to `https://github.com/druvx13/vyasa`.
- **Infinite recursion bug** in `filterRomanFonts()` (`a/java/selectDropDowns.js` line 219) when selecting `ISO 15919`.
- **Typo** `"Gutterals"` corrected to `"Gutturals"` on `alphabet.html` and `keyboards.html`.
- **Stale placeholder copy** in `a/java/selectDropDowns.js` and `a/java/copyToClipboard.js` aligned with `index.htm` (`Devanāgarī` with diacritics).

## Removed
- Removed parser-blocking `document.write` StatCounter snippets and broken `3485543/0/dfba2080/1/index.htm` (`alt="shopify analytics"`) fallback tags from `index.htm`, `alphabet.html`, and `keyboards.html`.
- Removed unused `.eot` and `.svg` `@font-face` declarations from `a/css/vyasaStyle.css` and added `font-display: swap`.
- Removed leftover debug/mirror files (`ngka_fixed.png`, `ngka_test.png`, `webcopy-origin.txt`) from the site root.
