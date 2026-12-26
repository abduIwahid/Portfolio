# Session 43 — Working principles test style (26 Dec 2026)

Wadi pic: restyle Working principles like test portfolio.

- Eyebrow "• WORKING PRINCIPLES" (orange dot, tracked uppercase, muted),
  Playfair Display heading "Four rules the studio runs on." (2.25/3/4.5rem
  tiers, test sec-head rules), section on --surface with dashed top rule.
- Numbered columns 01/02/03: dashed hairline top, Playfair orange numbers,
  bold title, muted body, no boxes/cards (stacking cards removed from home;
  principles-stack.tsx now unused). Main principle texts kept verbatim
  (3 principles; heading text is test's per Wadi). Grid 1 col mobile,
  3 cols >=640px, Fibonacci gaps from test (34/55px), Reveal stagger 90ms.
- Light+dark via tokens only.

Verified: build pass; headless dark 1440+390, light 1440 — heading/cols/
idx read from DOM, overflow 0, errors 0. Screenshots v15-principles-*.png.
Push pending (parent).
