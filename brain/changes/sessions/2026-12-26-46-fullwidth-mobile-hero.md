# Session 46 — Full-width sweep + mobile hero stack (2026-12-26)

Owner compared zoom-out: test sections span edge-to-edge, main lower
sections sat in a narrow centre band. Cause: 120rem container cap
(kicks in past ~2000px / zoom-out), 80rem inner caps on statement +
principles, centre-aligned section headings/closing CTA/about.

## Changes (app/globals.css only, appended override blocks)
- `--gutter: clamp(16px, 2.1vw, 48px)` (test 2.5rem at scaled root
  ≈30px@1440, ≈38px@1920); `.container` = 100% − 2×gutter, no cap;
  header bar padding on same gutter.
- Statement/principles inner caps removed, gutter padding; passage
  keeps 26ch readability measure.
- Section headings left title + right intro note; writing rows
  gutter-to-gutter (negative hover margin dropped); stats strip
  full width; fine-print left.
- About block left-aligned (copy 68ch measure), closing CTA left
  copy + right actions, footer rows on gutter, wordmark font cap
  240px → 420px so it stays full width at zoom-out.
- Inner pages: same container; page/case/article headings
  left-aligned like test page-hero; prose caps kept.
- Mobile (≤640px): header compact (bar 56px, menu/toggle 40px
  circles, Hire me 40px, mark 14px); hero is a flow stack
  roles → intro → name (20vw) → portrait → scroll cue, nothing
  absolutely positioned over text (iPhone 8+ overlap fix).

## Evidence
- `npm run build` pass.
- Headless measured, page errors 0, docW = viewport everywhere:
  - 1920 dark: every home section left 40 / right 1880 (statement,
    featured heading+gallery, proof grid, principles, writing
    list+row, stats, closing CTA, footer top/bottom); wordmark
    0–1920; headings left 40.
  - 1440 dark+light: left 30 / right 1410 throughout.
  - 2560 dark (zoom-out): left 48 / right 2512 — no centre band.
  - Inner /projects, /writing, /about @1920: container 40–1880,
    heading left-aligned.
  - Mobile 414×736: header 56px, controls 40px, desc bottom 247 <
    name top 266, name bottom 405 ≤ portrait top 413, cue 708–726
    inside fold, hero 749px. 390×844 same stack, cue 700–718.
- Screenshots: v18-fullwidth-1920-{writing,about,footer}.png,
  v18-fullwidth-1440-{writing,footer}.png,
  v18-mobile-hero-{414,390}.png.

Status: verified locally, push pending (parent).
