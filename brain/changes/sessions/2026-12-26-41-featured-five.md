# Session 41 — Featured five pinned order (26 Dec 2026)

Wadi set the home featured projects to exactly five, in order:
1. Study Hub (pinned first, always), 2. WhyRisk, 3. Apna Kiryana,
4. Plan Banao, 5. DigitNet.
HOME_PROJECT_SLUGS in app/page.tsx reordered (was Apna Kiryana, Plan Banao,
WhyRisk, DigitNet, Relief Planner); featured flags in content/projects.ts
aligned to the same five (Relief Planner/Predictly/Customer Churn → false;
affects sitemap priority only). Gallery numbering is index-derived, so
01–05 match automatically. Verified: build pass; headless dark 1440+390
order read from DOM = Study Hub, WhyRisk, Apna Kiryana, Plan Banao,
DigitNet; overflow 0, errors 0. Screenshots v13-featured-dark-*.png
(mShots images blocked in sandbox, layout/order verified). Push pending (parent).
