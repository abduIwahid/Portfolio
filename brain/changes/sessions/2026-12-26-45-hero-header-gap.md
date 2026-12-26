# Session 45 — Hero/header breathing space (26 Dec 2026)

Wadi: header and landing section too joined — push hero content down.

- `.hh-top` padding-top: clamp(2.5rem,7vh,5rem) → 8rem (test hero-top
  proportion), 7rem on short desktop heights (≤800px), mobile
  2rem → 6.5rem.
- Portrait height min(82svh,100svh-72px) → min(78svh,100svh-11rem);
  name font min(24rem,26vw) → min(22rem,24vw), so head/name block
  also sits lower with clear air under the fixed bar.
- `.home-hero` min-height calc(100svh-72px) → 100svh; scroll cue
  stays bottom-anchored.

Verified: npm run build pass; headless dark measured — 1440×900
header bottom 73, roles/intro top 128 (55px clear), portrait top
198, hero 900, cue bottom 868; 1366×768 roles top 112, portrait
top 176, hero 768; 390×844 header bottom 65, roles top 98, hero
844. Overflow-x 0 all three. Screenshots v17-hero-gap-*.png.
Push pending (parent).
