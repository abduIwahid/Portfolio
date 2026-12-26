# Session 42 — Hero particles/mouse + statement quote + relocations (26 Dec 2026)

Wadi: hero particles not visible, hero mouse not like test, add test quote
section; featured section stays main design (test redesign cancelled by Wadi
before ship — built then fully reverted, component/CSS/shots removed).

- Particles: density min(900, max(320, area/1300)) (was ~130), radius
  0.8–2.5px, opacity 0.5–0.95 (was 0.15–0.65), 35% orange, glow halo,
  twinkle; cream dots dark / ink dots light.
- Mouse = test values exactly: portrait rotate px*3deg, translate
  px*14px/py*10px instant (fine pointer ≥769px); particles lerp 0.04 toward
  tx=(x/w-.5)*1.6, ty=y/h-.5; name letters NO mouse parallax (test has
  none — removed); scroll scrub per-letter + portrait scale 1+prog*0.12.
- Statement: new components/statement.tsx, Playfair Display (--font-playfair
  in app/layout.tsx), THE PRACTICE eyebrow + orange dot, exact test passage,
  word scrub prog=clamp((vh*0.92-top)/(vh*0.75)), opacity 0.18+wp*0.82,
  translateY (1-wp)*0.5rem, signature — A.W.
- Flow: hero → statement → existing marquee (untouched) → featured gallery
  (main design, five pinned) → ProofStrip stats (98.97%/0.8222/93) →
  Working principles → Writing → stats strip → About block (intro copy +
  Explore/Download CV CTAs + GitHub/LinkedIn/Email, relocated from under
  hero) → closing CTA. All content kept, only relocated.

Verified: build pass; headless dark/light 1440 + dark 390 — portrait
rotate/translate at (200,300) -1.08333deg / -5.05556px -1.66667px and
(1300,700) 1.20833deg / 5.63889px 2.77778px (exact test formula), name
transform empty, ~2503 lit canvas samples, statement 43 words mid-reveal
opacities 1 / 0.609 / 0.18, section order read from DOM, gallery titles
Study Hub, WhyRisk, Apna Kiryana, Plan Banao, DigitNet, overflow 0,
errors 0. Screenshots v14-*.png. Push pending (parent).
