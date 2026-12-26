# Session 37 — Mobile alignment fixes (2026-12-26)

**Owner reports (phone screenshots):** /projects panels were not the
same size or aligned — shot, name, summary, tags and links sat at
different heights per project. About (and Home) hero on phones: the
portrait was so large the headline looked small beside it, with dead
space left of the portrait.

**Fixes (CSS only, `app/globals.css`):**
- /projects panels: summary is now a fixed-height clamped block
  (6 lines desktop, 7 phone), name and tag row have fixed minimum
  heights, the shot cannot flex — every panel's elements align.
- Phone hero (<=640px): About headline up (8.9cqw / serif 8.2cqw),
  portrait down to clamp(98px, 27vw, 124px), reserved band trimmed
  (About 152px -> 104px, Home 76px -> 58px). Desktop untouched.
