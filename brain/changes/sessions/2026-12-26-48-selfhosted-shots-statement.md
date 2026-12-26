# Session 48 — Self-hosted project shots + statement exact test layout (2026-12-26)

- Project pics: mShots dependency removed. Fresh thum.io captures
  (width/1440/crop/1080/wait/10, last GIF frame) for 9 live demos;
  WhyRisk + Apna Kiryana reused from test-portfolio shots; GitHub repo
  page captures for Customer Churn, Freelance Marketplace DB, Inventory
  Management (no live demo); TableTap (no demo/repo) designed title
  card. All 15 in `public/shots/<slug>.jpg`, visually verified
  (contact sheet), none error/blank/loading.
- `components/project-shot.tsx`: `shotUrl(slug)` -> `/shots/<slug>.jpg`;
  gallery + hscroll use it (no-demo panels now show shot linking to
  repo/case); case pages show the shot in hero.
- WhyRisk summary updated to three-model copy (diabetes/heart/kidney).
- Statement: exact test layout — narrow column centred (820px, ~57%
  @1440), text LEFT inside, eyebrow/signature left, Playfair 36px/1.25
  (test 3rem at 75%-scaled root).
- Verified: build pass, headless dark 1440 — statement inner 820px
  left 310, align left, 36px/45px; gallery 5 shots, hscroll 15 shots,
  page errors 0. Screenshots v20-*.png.
