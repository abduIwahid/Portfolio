# Session 53 — CV footnote readable (2026-12-26)

- **Problem:** note under CV sheet ("This page is the readable version…") was 11px muted, left-aligned in an 880px box with -42px top margin — dim and clipped-looking under the full-width sheet (Wadi circled it).
- **Fix:** appended `.cv-footnote` override in `app/globals.css` — centred, max-width 760px, 15px/1.65, colour `color-mix(in srgb, var(--foreground) 80%, transparent)`, margin 30px top / 76px bottom (clear space above footer), Contact link accent-text semibold underlined, arrow icon inline. Print already hides the footnote.
- **Evidence:** `npm run build` pass; headless dark 1440 — footnote 340–1100, centre 720 exact, 15px, align centre, overflow 0, page errors 0. Screenshot v25-cv-footnote-dark-1440.png.
- **Status:** Verified locally, push pending (parent pushes).
