# Vyāsa Sanskrit Tools

Vyāsa is a static, browser-based collection of Sanskrit transliteration,
Devanāgarī reference, and keyboard resources. Its main converter runs entirely
in the browser: it does not send entered text to an application server. The
repository also includes a separate Sanskrit 99 legacy-font converter,
web-font files, OpenType feature source, and Keyman keyboard packages.

## Contents

- [Pages and features](#pages-and-features)
- [Repository map](#repository-map)
- [Main converter](#main-converter)
- [Sanskrit 99 legacy conversion](#sanskrit-99-legacy-conversion)
- [Font assets](#font-assets)
- [Keyman keyboards](#keyman-keyboards)
- [Run and deploy](#run-and-deploy)
- [Implementation notes and limitations](#implementation-notes-and-limitations)
- [Maintenance guide](#maintenance-guide)

## Pages and features

| Page | Purpose |
| --- | --- |
| `index.htm` | Two-way Roman transliteration / Unicode Devanāgarī converter. |
| `alphabet.html` | Click-to-copy reference table for Devanāgarī, IAST, ISO 15919, Harvard-Kyoto, ITRANS, Sanskrit 99, punctuation, and Vedic marks. |
| `keyboards.html` | In-page reference tables and downloads for the Devanāgarī and Roman IAST Keyman keyboards. |
| `sanskrit99-converter.html` | Standalone converter between Unicode input and Sanskrit 99 legacy text, with byte-oriented output options and font previews. It is not linked in the shared navigation. |

The primary pages share the stylesheet and navigation. The standalone
Sanskrit 99 converter has its own inline styles and conversion code and can be
used independently.

## Repository map

```text
.
├── index.htm                    Main two-way converter
├── alphabet.html                Transliteration alphabet and copy table
├── keyboards.html               Keyman setup and key reference tables
├── sanskrit99-converter.html    Standalone legacy encoding converter
├── script.js                    Minified Umami analytics client
├── webcopy-origin.txt           URLs and original filenames from the site copy
├── 3485543/                     Local StatCounter no-script tracking image
├── a/
│   ├── css/vyasaStyle.css       Shared layout, styling, and @font-face rules
│   ├── fonts/                   Fonts used by the shared pages
│   ├── img/fava.png             Site favicon
│   ├── java/                    Browser-side converter and page helpers
│   └── kmp/                     Keyman packages and their help documents
├── legacy/                      Sanskrit 99 family legacy font files
└── unicode/                     Sanskrit 99 family Unicode fonts and .fea source
```

### Browser-side JavaScript

Files under `a/java/` are classic scripts loaded directly by the HTML pages;
there is no module bundler or package manager.

| File | Responsibility |
| --- | --- |
| `toDevanagari.js` | Roman transliteration or Sanskrit 99 input to Unicode Devanāgarī. |
| `toRoman.js` | Unicode Devanāgarī to the selected Roman scheme or Sanskrit 99 text. |
| `sanskrit99.js` | Shared page API for Devanāgarī ↔ Sanskrit 99 legacy conversion. Exposes `window.Sanskrit99`. |
| `selectDropDowns.js` | Custom select UI, font selection, scheme-dependent font filtering, and live recomputation. |
| `vyasaFunctions.js` | Shared tab switching and Unicode string helper functions. |
| `copyToClipboard.js` | Main converter copy and clear actions. |
| `fontSize.js` | Applies the two converter font-size sliders through CSS custom properties. |
| `alphabetCopy.js` | Copies the clicked alphabet-table cell, respecting special `data-copy` values. |
| `audioPlay.js` | Older click-to-copy / audio handler; not loaded by the current pages. Its expected audio files and mode controls are not present in the tracked tree. |
| `contact.js` | Constructs the email link target on the main converter page. |

## Main converter

`index.htm` loads `a/css/vyasaStyle.css` and, in order, the shared page helpers,
font-size code, Sanskrit 99 engine, both conversion functions, select logic,
copy/clear controls, and contact-link code. The page has two tabs:

1. **Roman to Devanāgarī** reads `#romin` and updates `#devout`.
2. **Devanāgarī to Roman** reads `#devin` and updates `#romout`.

The selected Roman scheme is shared by both directions:

- **IAST**: Unicode Roman letters and diacritics.
- **ISO 15919**: includes ISO forms such as `ē`, `ō`, `ṁ`, and combining
  under-ring forms for vocalic `r` and `l`.
- **Harvard-Kyoto**: case-sensitive ASCII conventions, including capital
  letters for aspirates/retroflexes and marks.
- **ITRANS (v5.30)**: ASCII conventions including multi-character tokens and
  `.h` as an explicit virāma in Roman-to-Devanāgarī conversion.
- **Sanskrit 99 (Legacy 8-bit)**: maps to/from the legacy font encoding rather
  than ordinary Unicode Roman transliteration.

For the first four schemes, Roman-to-Devanāgarī conversion normalizes the
input to NFC, matches longer transliteration tokens before shorter ones, adds
dependent vowel marks after consonants, and adds virāma when a consonant is
not followed by a recognized vowel. Unknown characters are preserved, and
ASCII digits are converted to Devanāgarī digits. IAST and ISO matching is
case-insensitive; Harvard-Kyoto and ITRANS preserve meaningful case
distinctions. The Roman-to-Devanāgarī code protects `##...##` spans while
processing schemes that use `#` in their notation.

Devanāgarī-to-Roman conversion applies the selected scheme to consonants,
independent vowels, dependent vowel signs, punctuation, digits, Vedic marks,
and supported nukta letters. It supplies the inherent `a` after a consonant
unless a virāma or dependent vowel sign follows. Sanskrit 99 output is kept as
legacy text; the page renders its marked Latin/punctuation spans in a Roman
font and copies the original raw output.

The sidebar selects Roman and Devanāgarī fonts independently and provides
font-size sliders. The Roman font options are filtered for encoding
compatibility: legacy Sanskrit 99 fonts are offered only for Sanskrit 99,
while the Roman URW Palladio ITU and Shobhika options are hidden for ISO
15919. ISO selects Siddhanta as the Roman font. Output is recalculated when
the scheme or relevant font selection changes.

### Conversion logic locations

- Scheme tables and scan/transliteration logic: `a/java/toDevanagari.js`
  and `a/java/toRoman.js`.
- The legacy encoding tables, consonant clusters, ligatures, matras, and
  reverse tokenizer: `a/java/sanskrit99.js`.
- The user-visible mapping reference: `alphabet.html`.

The reference alphabet is an editorial aid as well as an interactive table:
cells with special glyphs may specify an explicit `data-copy` value so the
copied character is not confused with its tooltip or rendered form.

## Sanskrit 99 legacy conversion

`sanskrit99-converter.html` is a self-contained tool with inline CSS and a
large inline JavaScript implementation. It does not import the main converter
scripts. Its default direction accepts Unicode Devanāgarī, IAST, or ITRANS /
ITX and produces Sanskrit 99 legacy text. The reverse direction decodes legacy
text as Unicode Devanāgarī and shows a derived IAST reading.

The tool provides:

- Auto-detection or explicit Devanāgarī, IAST, and ITRANS / ITX input modes.
- Sanskrit 99 text, hexadecimal bytes, decimal byte codes, or HTML entity
  output.
- Unicode and legacy previews, rendered using the Sanskrit 99, Ancient
  Sanskrit 99, Gudakesa 99, and Santipur 99 font faces.
- Copy and clear actions, input examples, a byte/character count, and ASCII /
  extended-byte statistics.

The legacy encoding is represented in browser strings through a Windows-1252
code-point-to-character mapping. Sanskrit 99 is not Unicode text: its
punctuation and higher byte values are reinterpreted by the matching legacy
font. The converter uses `##...##` delimiters to keep Roman text and
punctuation readable in mixed legacy output. Do not remove or normalize these
delimiters without changing the paired display and copy behavior.

The main page and this standalone page contain separate implementations of
the Sanskrit 99 conversions. Changes to the encoding map or cluster behavior
should be checked in both places so their results remain aligned.

## Font assets

The shared page declares its web fonts in `a/css/vyasaStyle.css`.

### General Sanskrit and transliteration fonts

`a/fonts/` includes local formats (`TTF`, `WOFF`, `WOFF2`, and, for some
families, EOT/SVG):

- Sanskrit 2003
- URW Palladio ITU
- Siddhanta
- Shobhika
- Chandas

Their roles are distinct: several are Devanāgarī text fonts, URW Palladio ITU
is used for Roman transliteration, and Siddhanta / Chandas support additional
transliteration or Vedic marks that some fonts do not contain. The UI filters
some combinations, but actual glyph coverage remains font-specific.

### Sanskrit 99 font families

The Sanskrit 99 family has four designs: Sanskrit 99, Ancient Sanskrit 99,
Gudakesa 99, and Santipur 99. `a/fonts/` contains web-ready legacy and Unicode
variants used by the site. The parallel top-level directories provide the
corresponding distributable/build assets:

- `legacy/`: TTF, WOFF, and WOFF2 legacy-encoding fonts.
- `unicode/`: TTF, WOFF, and WOFF2 Unicode fonts plus one `.fea` OpenType
  feature source per family.

The `.fea` sources describe Devanāgarī shaping, including glyph classes,
conjunct substitutions, reph/rakar behavior, mark attachment, and positioning.
They are source materials, not a configured font-build pipeline: no font build
script or build configuration is included.

Use the **legacy** variant only with Sanskrit 99 encoded text. Use the
**Unicode** variant for ordinary Devanāgarī Unicode. Substituting one for the
other will not make the encodings interchangeable.

## Keyman keyboards

`keyboards.html` documents phonetic Harvard-Kyoto-based keyboards by
Sārthaka (Anselm Schoen) and links to the downloadable packages:

- `a/kmp/sanskrit_devanagari_hk.kmp`: Devanāgarī input, with included
  Sanskrit 2003 and Siddhanta fonts.
- `a/kmp/sanskrit_iast_transliteration_hk.kmp`: Roman IAST input, with an
  included URW Palladio ITU font.

Both `.kmp` files are Keyman package archives. Each includes a compiled
`.kmx` keyboard, package metadata, and bundled help material. The corresponding
human-readable help pages are also present as
`a/kmp/sanskrit_devanagari_hk_help.htm` and
`a/kmp/sanskrit_iast_transliteration_hk_help.htm`; these are lengthy original
keyboard help documents, not application pages.

The in-page tables provide common vowel, consonant, punctuation, and Vedic
mark sequences. The linked help documents are the authoritative fuller
reference for special sequences. Keyman Desktop is required to install and use
the keyboard packages; the web pages themselves do not implement a keyboard
input method.

## Run and deploy

There is no build step, server-side application, package manifest, or automated
test suite in this repository. Serve the repository root as static files, for
example:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. Serving from the repository root preserves
the relative asset paths. A static host can deploy the files unchanged; it
must preserve the directory structure and serve font and keyboard package
files as static assets.

The conversion itself is local. The main pages also load third-party analytics:
`script.js` is the Umami client and each main page includes a StatCounter
snippet (with a local no-script tracking image under `3485543/`). The
standalone legacy converter does not include those analytics snippets.

Clipboard access uses the browser Clipboard API and generally requires HTTPS
or a localhost secure context, plus user interaction. If copy actions do not
work when opening a page directly from disk, serve it locally as above.

## Implementation notes and limitations

- Text is processed client-side. There is no API, persistence layer, account
  system, or server-side conversion.
- The scheme converters are deterministic character/token mappers, not
  linguistic Sanskrit analysis. Ambiguous source spellings cannot always be
  distinguished, and round trips between schemes may not reproduce the
  original spelling or Unicode normalization.
- Font glyph support is not uniform. ISO forms, Vedic accents, and legacy
  glyphs may need Siddhanta, Chandas, URW Palladio ITU, or the matching
  Sanskrit 99 font, as noted by the UI.
- `a/java/audioPlay.js` is currently unwired. It expects both an
  `app-mode` radio control and audio files below `a/audio/`; neither is
  included in the repository.
- `a/java/selectDropDowns.js` currently calls `filterRomanFonts()` again at
  the end of `filterRomanFonts()`. Since the function is called when the Roman
  scheme changes, that path recurses rather than completing a single filtering
  pass. Treat scheme-change font filtering as a known issue until this
  recursion is corrected.
- Analytics require network access to third-party services. The converter
  remains usable without analytics connectivity.

## Maintenance guide

- For main-site conversion changes, update the appropriate scheme tables and
  test both directions using `index.htm`.
- Keep the main site's Sanskrit 99 engine and the standalone converter's
  duplicated encoding tables in sync when changing legacy mappings.
- If changing mapping values or special glyphs, update `alphabet.html` and
  the keyboard tables/help as appropriate; those references are maintained as
  page content rather than generated from the conversion tables.
- If adding or renaming font files, update the matching `@font-face` entries
  in `a/css/vyasaStyle.css`, the font dropdowns in `index.htm`, and the maps
  and compatibility filtering in `a/java/selectDropDowns.js`. Preserve
  `legacy/` and `unicode/` distinctions.
- If changing Keyman behavior, update the package and its in-page reference
  together; the compiled `.kmx` cannot be regenerated from a source project
  included here.
- Check cross-browser rendering for combining marks and Vedic accents, both
  conversion directions, copy behavior over HTTPS/localhost, responsive
  layouts, and direct static deployment after changes.
