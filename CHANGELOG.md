# CHIROMANTIA — changelog
## 2.7.1 — 2026-12-27

- Două file deschise: fila veche preia starea salvată în cealaltă și nu mai șterge profilurile
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.7.0 — 2026-12-26

- Data „actualizat” din subsol fusese înlocuită cu numărul de versiune la lansarea de azi: corectată la 26.12.2026.
- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.
- fff-kit 1.8.3 (sursa din hub, reinjectată): modulul bundle — copiile de siguranță salvate sub un slug cu majuscule (18–23 decembrie 2026) sunt recunoscute și aduse la slugul curent, fără suprascriere.
- Copia pentru descărcare `chiromantia.html` rămăsese la 2.6.3 (kit 1.8.1, bara veche): este din nou identică cu `index.html`; cheia de cache din `sw.js` acoperă ambele pagini (`tools/sync-copie.py`, chemat de `package.py`); `src/` are versiunea 2.7.0 și bara v2.


## 2.6.5 — 2026-12-13

- Reparat: scriptul principal era blocat de propriul CSP (hash SHA-256 rămas în urmă după relicențierea Apache-2.0), iar aplicația nu mai pornea; hash-ul a fost recalculat.
- SEO: `canonical`, Open Graph, Twitter Card, JSON-LD `WebApplication`, `robots.txt` și `sitemap.xml`, `meta referrer`; descrierea paginii este acum în română și nu mai anunță licența veche.

## 2.6.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.6.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)
- Copia pentru descărcare `chiromantia.html` (o precachează și `sw.js`) rămăsese la versiunea 2.5, cu modulele de kit core, store, dialog, label, bundle, fără cele adăugate între timp în `index.html` (exit, view, a11y, share, ux); acum este identică cu `index.html`, deci primește aceleași corecturi și aceleași teste

## 2.6.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.6.1 — 2026-11-15

- New: social-sharing buttons (vertical, on the left edge; no external scripts, plain links opened only on click); the magnifier zoom and “fit screen” bar returns to the right edge, vertically centred; fixed overlapping layout at high zoom (panels sized in vh/vw no longer overflow the screen).

## 2.6.0 — 2026-11-15

- New: accessibility on every screen — the “Aa” button (text size, high contrast, no animations, readable text, underlined links, read aloud), a “Back to top” arrow and “Skip to content”; the window always fits the screen; the magnifier zoom and “fit screen” controls now sit on the left edge (fff-kit 1.6.0).

## 2.5.7 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 1.1 (it.1)
- Build pipeline (src/js, src/css, src/data → dist/chiromantia.html), validators, Playwright smoke test.
- Content audit: hedged "in tradition" wording; 68 ro/en fixes; 224 fixes across fr/it/es/pt/de/hu; ro "Munți".
- Hand drawing: fate line under Saturn, heart line below mounts, equal index/ring, shorter thumb.
- A11y: focus kept across re-render, live region, roving tabindex + arrow keys, aria-pressed/current, visible focus, 44 px targets, contrast of controls, reduced motion, print in dark theme.
- Nav wraps (no horizontal scroll); selection persisted; saved state validated; CSP meta.
## 1.2 (it.2)
- 7 minor lines (Girdle of Venus, intuition, bracelets, relationship, Ring of Solomon, travel, Mars line) in 8 languages; optional "Minor lines" layer, auto-enabled when selected.

## 1.3
- It.4: 7 extended hand types (d'Arpentigny-style), proportions calculator (length/width/middle finger), "use in guided reading"; numeric input state validated; INP registry for input events.
- Modules split: fingers, derm, measurements, science (activate when data files exist).

## 1.4
- It.3: "Fingers & nails" tab (fingertips, nails, joints, gaps, phalanges, thumb) with SVG icons.
- It.5: Measurements tab – 2D:4D ratio with single-population reference (Xi et al. 2014) and z-score; method notes.
- It.6: Fingerprints & creases tab with pattern icons, facts, Sydney/simian crease notes and a local tally vs. typical ranges.
- It.7: Science & critical thinking tab – evidence levels 0–3, Barnum/Forer demo, cold-reading techniques.

## 2.0 (iterations 8–20)
- Guided reading v2: two hands with comparison, 3 extra lines, 7 mounts, saved profiles (max 12), JSON export/import.
- Life-line timeline (folk belief, with scientific caveat); photo annotation (local only, PNG export, draw mode); quiz (40 questions); glossary (45 terms); global search; hash deep links.
- Ethics/limits and credits in About; badges, sticky top bar, pill nav; forced-colors support; contrast fixes for dark theme.
- Security: prototype-safe lookups, validated storage/import, megapixel cap; PWA (manifest + service worker over http(s)), LICENSE MIT, 8 READMEs.
- Audits: content (facts, calculator thresholds recalibrated to 1.25 / 0.80), i18n (80 fixes, PT-PT, du/vous), code/a11y.
- 2.0.1: line hit-areas narrowed + nearest-line picking (72/72 clicks correct), theme-aware evidence-level colors, fingerprint reference ranges aligned with text, source included in package.
- 2.1: photo tab: local alignment template (hand outline + lines) with keyboard-accessible sliders (move, size, rotation, opacity, mirror), camera capture button; sticky canvas on mobile. No automatic detection.

## 2.2
- New tabs: Beginner (5-step guide, default for new users), Flashcards (Leitner spaced repetition over entries, signs, glossary), Map game (tap the named line/mount/finger, with a keyboard/screen-reader list alternative), Cheat sheet (printable).
- Study progress per entry; read aloud (browser speech synthesis); measurement log with means and sparkline; reader: profile notes, two-profile comparison, save reading as PNG image.
- Accessibility: text size (100/115/130 %), high-contrast mode, collapsible mobile menu.

## 2.3
- Measure from photo (card-calibrated, keyboard-operable crosshair), measurement-uncertainty simulation (calculator and 2D:4D), blind test (Barnum self-experiment), procedural fingerprint trainer, testable predictions with due-date banner, printable 1:1 worksheet, "listen to the map" (WebAudio) with spoken-style description, share link + QR (qrcode-generator, MIT), cold-reading simulator, history of chirology.

## 2.4
- Fix: calibrated-photo points were misplaced on portrait images (letterbox); plausibility limits on measured lengths.
- Fix: `esc()` now escapes quotes (attribute injection in predictions).
- Shared links no longer silently overwrite your own reading (backup profile created; hashchange handled).
- Cold-reading simulator shuffles options; fingerprint "loop" generator redrawn; focus moved to result after answers; audio stops on tab change.
- History/science data corrections (Cummins–Midlo 1943, Richards et al. 2021, Forer 4.26 consistent, wording on India/China sources).
- Translation fixes (hu, pt, de, "listen to the map"), full 8-language `shareNote`; README feature lists in 8 languages.
- New texts: sim purpose note, blind-test sample caveat, photo perspective warning, local-file share notice (shLocal), prediction limit (pdFull); shared links hidden on file://.
- Cold-reading simulator: fr/pt now use the formal register consistently with the UI; history dates language-neutral.

## 2.5
- Aligned with fff-kit: transparency label (#app-version), strict CSP with script hashes, app.json, application-version/last-updated meta.
- A11y (axe 0 violations, 8 scenarios): HC button accessible name contains its visible text; badges inside a labelled region.
- tests/suite.test.mjs runs validate.py and the standalone Playwright tests.
