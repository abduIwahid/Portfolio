# Session 40 — Test-portfolio hero + dark palette on main (26 Dec 2026)

Wadi approved the preview ("or lga do main portfolio pe"): home hero is now
the test-portfolio composition in main tokens — giant ABDUL solid accent /
WAHID outlined behind the portrait cut-out (orange glow), roles stacked left
(CONTRARIAN accent), intro right with serif-italic accent, starfield dots,
mouse parallax, staggered letter rise, scroll cue, available pill
(components/home-hero.tsx + .home-hero CSS in app/globals.css).
Previous hero copy, CTAs (Explore selected work / Download CV) and socials
kept, centred directly under the hero (.home-hero-after). Dropped: eyebrow
"AI/ML Developer" and the "Make the model. / Question the result." headline
(now the intro's first line).
Header centre already carried the aw favicon logo (LogoMark) on all pages —
no change needed.
Dark theme tokens now the test palette: background #08080a, surface #111114,
surface-alt #17171b, foreground #f3f1ea, muted #807f78 (4.98:1 on bg, AA),
border/border-strong cream alphas, accent #e8641b, accent-text #ff8a3d,
accent-soft/ink + footer vars likewise. Light theme untouched. --ink/--paper
deliberately not remapped: on dark they serve footer band, text-on-accent
and scrim, which want near-black.
Verified: npm run build passes; headless screenshots home dark 1440+390,
projects dark 1440, home light 1440 — overflow 0, page errors 0
(v12-main-*.png in repo root, not for commit). Not pushed — parent pushes.
