# Current State

Portfolio source implementation created on 2026-10-14. Session 03 completed on 2026-10-14 — UI polish, responsive layout, light theme fix, GitHub PFP added, and initial GitHub push.

## Verified
- New Next.js App Router + TypeScript project structure and package manifest exist.
- Responsive home, projects explorer, project case-study routes, writing index/article routes, about, CV, contact, privacy, custom 404, sitemap, and robots source files exist.
- Eight typed project records and two reference-backed technical notes are included; Zod schemas validate project/article content at runtime.
- Theme toggle, keyboard skip link, reduced-motion handling, responsive layouts, and print styles are implemented in source.
- Downloadable two-page CV PDF exists at `public/cv/abdul-wahid-cv.pdf`; reproducible generation script exists at `scripts/generate_cv.py`.
- Contact endpoint uses server-side Zod validation and server-only Resend credentials; UI remains disabled unless required environment variables exist.
- Optional `/api/github` endpoint fetches cached public repository metadata with Zod response validation and a graceful fallback; core content does not depend on it.
- Public claim ledger exists at `brain/claim-ledger.md`.
- `npm test` passed 6/6 on 2026-10-14.
- TypeScript/TSX syntax transpilation passed for 29 files with zero syntax diagnostics.
- Contrast-ratio spot checks passed for primary/muted/accent-ink text pairs (>=5.74:1, WCAG AA).
- **Hero Technical Skills aside panel removed** (session 03).
- **Full `.gitignore` added; `next-env.d.ts` un-tracked** (session 03).
- **Comprehensive responsive CSS** added: edge-to-edge section backgrounds, 4 breakpoints (1280px+, <=1024px, <=900px, <=700px), full mobile collapse (session 03).
- **Default theme fixed to light** — `data-theme="light"` on `<html>`, OS preference no longer overrides (session 03).
- **GitHub PFP added to hero** — animated SVG ring (spinning dashes, counter-rotation, orbiting dot), hover effects, "Available for roles" badge (session 03).
- **All source changes pushed to GitHub** `https://github.com/abduIwahid/Portfolio.git` on `main`. Latest commit: `7eda0b8`.

## Owner-confirmed
- Primary public contact email: `contact@abdulwahid.me`.
- Secondary public contact email: `abdulwahid.connects@gmail.com`.
- Churn project CV metrics (84% accuracy, 71% F1, Logistic Regression selected) approved for use, with evaluation-context caveats.
- Build implementation is authorized.
- LinkedIn-specific claims must be omitted unless independently supported by CV or public GitHub material; the profile link itself may be shown.

## Inferred / proposed
- Owner is using existing `Portfolio` repo at `https://github.com/abduIwahid/Portfolio` (not a new repo).
- `abdulwahid.me` is the intended canonical domain; domain appears linked in Vercel dashboard.
- Resend is the intended optional email provider.

## Unknown / pending
- Vercel build with correct Next.js framework preset: owner was advised to update Framework Preset to Next.js in Vercel dashboard; redeploy not yet confirmed successful by owner.
- Live browser QA of session-03 changes (hero PFP, responsive layout, light theme) not yet verified on production URL.
- Contact provider credentials/sender verification and actual end-to-end email delivery are not configured or verified.
- Domain ownership/DNS access and project license remain unconfirmed in documentation.

## Known limitations / follow-up
- Contact rate limiting is in-memory and best-effort; serverless instances do not share counters.
- Project content is based on public repository descriptions and the owner-provided CV; review each linked repository before using case-study text as formal evidence.
- The Predictly README mentions Gemini Vision alongside local Pillow. Portfolio copy describes local image analysis only.
- CV PDF omits the phone number. Review all dates, credentials, and content before formal job applications.
- GitHub PFP uses `<img>` instead of Next.js `<Image>` to avoid requiring `avatars.githubusercontent.com` in `next.config.ts` remotePatterns. Can be migrated later.

## 2026-11-10 — Ink-bleed theme toggle
- Theme toggle runs a WebGL2 ink-bleed transition (V1 clean style, owner-approved after preview + GIF rounds); fallbacks to instant flip on reduced-motion / no WebGL2. Session: `brain/changes/sessions/2026-11-10-05-ink-bleed-theme-toggle.md`. Visual feel on the owner's phone is the remaining check.

- Ink toggle renderer v2 (2026-11-10 evening): WebGL canvas replaced by a flat DOM overlay after the owner's recording showed tearing on his iPhone; same V1 look. Owner's phone re-check pending.
- Working principles title (2026-11-10): Option 1 fonts live — Anton line + faded serif line, scoped to that heading only; other section headings still Archivo by the owner's pick.
- Working principles title size fix (2026-11-10): Anton line 40px cap + .035em letter-spacing after owner feedback (too big / squeezed); serif line scaled in ratio.
- REVERTED (2026-11-10, owner's order): ink-bleed toggle AND Anton principles title both removed same night they shipped; toggle is the plain instant flip again, principles heading is the original Archivo. Do not re-propose either.
- Performance pass (2026-11-10): rAF loops idle-stop; back-to-top is scroll-listener driven; glow layers display:none on coarse pointers. Lag fix shipped on owner's approval; his phone feel-check is the verdict.

## 2026-11-21 — Scroll effects round
- 3D card zoom on project cards (reveal-driven settle + fine-pointer hover zoom) and line-by-line masked rise on both hero headlines shipped on the owner's approval of the #279 preview set. Transform-only, one-shot; /projects stacking cards deliberately untouched. Effect #10 (count-up demo) not shipped — the stats strip holds text values, not countable metrics. Session: `brain/changes/sessions/2026-11-21-01-scroll-effects-round.md`. Owner's phone feel-check pending.

## 2026-11-21 — MTM Hackathon '26 added
- AXIONS Planner is a featured project (after WhyRisk) with a full case-study page at /projects/axions-planner; About's Community timeline leads with the Team AXIONS entry (Nov 2026) and its Drive certificate proof link. The certificate also lives in the owner's Certificates repo (mtm-hackathon-26/). The /cv page still awaits the owner's updated CV.pdf — he is updating the PDF himself first; the CV section update follows on his handover. Session: `brain/changes/sessions/2026-11-21-02-mtm-project-and-about.md`.
- CV round completed (2026-11-21): the owner's updated CV.pdf is live (AXIONS in, Predictly out) and the /cv page mirrors it — project order WhyRisk → AXIONS → Churn → Study Hub, Activities led by the Team AXIONS (V2) entry with its Drive proof; May 2026 entry labelled (V1). Session: `brain/changes/sessions/2026-11-21-03-cv-pdf-and-page.md`.

- 2026-11-21: AXIONS Planner is now **PlanKaro** (repo github.com/abduIwahid/plankaro, demo plankaro-planner.vercel.app; old domain kept as alias). Team AXIONS remains the team credit.

- 2026-11-21: MTM V2 project renamed PlanKaro → PlanBanao (site planbanao.vercel.app, repo abduIwahid/planbanao); portfolio slugs/links updated.

- 2026-11-21 (later): display name set to "Plan Banao" everywhere; slug/URLs stay planbanao.

- 2026-11-21: Live preview embed removed from all project case-study pages (component + CSS deleted).

- 2026-11-21: Case-study hero actions aligned (back left, GitHub + live icons right); visit-pill CSS restored.

## 2026-11-22 — Home gallery + /projects horizontal scroll
- Home "Selected work" is now the expanding-panel gallery (components/project-gallery.tsx): Plan Banao first and active by default, then WhyRisk, Study Hub, NearSend. The card grid no longer renders on home; its CSS remains in globals.css, unused.
- /projects is now the scroll-driven horizontal showcase (components/project-hscroll.tsx), nine panels in the same lead order (Plan Banao, WhyRisk, then the rest in data order); reduced-motion visitors get a static stack. ProjectExplorer + ProjectStack are no longer rendered anywhere (files kept for a possible return); the /projects search/filter is gone and the hero no longer mentions search.
- Both designs were approved by the owner from in-chat GIF previews the same morning; local production build passes and local renders verified layout/interaction at 1280 + 414. Screenshot paint uses the same mshots URLs as before (verified 200 image/jpeg); the owner's phone check is the final visual verdict.
- 2026-11-22 (later): gallery behaviour refined on owner's live feedback — expansion slowed to .9s and details show only while the pointer is over the gallery (leave = collapse + fade out). Session: `brain/changes/sessions/2026-11-22-06-gallery-hover-behaviour.md`.
- 2026-11-22 (later): /projects showcase order — Study Hub moved from last to third (Plan Banao → WhyRisk → Study Hub → rest). Session: `brain/changes/sessions/2026-11-22-07-projects-order-study-hub-third.md`.
- 2026-11-22 (later): gallery idle state spreads into four equal columns; text-over-screenshot legibility fixed (scrim .42, strong bottom band, 4-line clamp). Session: `brain/changes/sessions/2026-11-22-08-gallery-idle-and-legibility.md`.
- 2026-11-22 (later): REVERTED — the expanding gallery (home) and horizontal scroll (/projects) were rejected by the owner after live use and fully rolled back the same morning (session 2026-11-22-09). Home shows the card grid again, /projects the explorer + stacking cards; Plan Banao-first order kept on home. Do not re-propose either design.
- 2026-11-22 (correction): session 09's full rollback overshot — the owner meant ONE commit back. Restored to the 63d6a0d4 state: gallery + horizontal scroll live (sessions 04–07), session 08's idle/legibility round undone. Session: `brain/changes/sessions/2026-11-22-10-restore-one-commit-back.md`.
- 2026-11-22 (later): gallery interaction finalised on owner's spec — sticky active panel (never all-closed), Plan Banao open by default, click-open case study, vertical labels removed, stronger text band. Session: `brain/changes/sessions/2026-11-22-11-gallery-sticky-open.md`.
- 2026-11-22 (later): "Explore all projects" moved from the Selected work heading to a centred pill button under the home gallery. Session: `brain/changes/sessions/2026-11-22-12-explore-link-bottom.md`.
- 2026-11-22 (later): gallery touch behaviour fixed — first tap expands, second tap opens the case study (pointerdown-state tracking). Session: `brain/changes/sessions/2026-11-22-13-gallery-touch-tap-fix.md`.
- 2026-11-22 (later): footer wordmark animation replays on every page/refresh (route-change + bfcache reset in footer-wordmark.tsx). Session: `brain/changes/sessions/2026-11-22-14-wordmark-replay.md`.
- 2026-11-22 (later): Hero composition rebuilt to the approved preview layout on Home + About: left-aligned eyebrow/headline/copy, sentence-case lines, serif line as a solid muted tone, portrait at the right with the badge on its top-left shoulder. Session: `brain/changes/sessions/2026-11-22-15-hero-preview-composition.md`.
- 2026-11-22 (later): Cursor physics are now SmoothFollower-style lerps (position 0.20, heading 0.12, scale 0.22); all springs removed, zero overshoot CDP-verified; arrow look and the heading-freeze owner rule kept. Session: `brain/changes/sessions/2026-11-22-16-cursor-smooth-lerp.md`.
- 2026-11-22 (later): The "Available for Opportunities" hero badge is removed from Home and About. Session: `brain/changes/sessions/2026-11-22-17-remove-availability-badge.md`.
- 2026-11-22 (later): About Experience is now a three-column ledger (identity + metrics / metadata + stack / contributions) adapted from the UI Layouts portfolio-experience block. Session: `brain/changes/sessions/2026-11-22-18-experience-ledger.md`.
- 2026-11-22 (later): Education, Credentials and Community on About now use the same ledger system as Experience (slim two-column variant where no contribution text exists). Session: `brain/changes/sessions/2026-11-22-19-ledger-education-credentials-community.md`.
- 2026-11-22 (later): The cursor-follow orange glow no longer exists anywhere on the site (component deleted in session 20).
- 2026-11-22 (later): Home Working principles no longer stacks: static cards, with a word-by-word blur reveal on the section heading and intro. Session: `brain/changes/sessions/2026-11-22-21-scroll-text-principles.md`.
- 2026-11-22 (later): Home Working principles cards slide in from alternating sides (left, right, left) on scroll; heading is plain again. Session: `brain/changes/sessions/2026-11-22-22-principle-cards-slide-directions.md`.
- 2026-11-22 (later): Home Working principles = three bare text points, no cards; their text slides in from left / right / left on scroll. Session: `brain/changes/sessions/2026-11-22-23-principle-text-points-slide.md`.
- 2026-11-22 (later): Home Working principles = the original stacking cards again (owner rejected the text-point experiments). Session: `brain/changes/sessions/2026-11-22-24-principles-stacking-restored.md`.
- 2026-11-22 (later): The WhyRisk panel capture is the current template-system landing (demo URL = /welcome; the root URL's mShots capture was stale). Session: `brain/changes/sessions/2026-11-22-26-whyrisk-demo-welcome.md`.
- 2026-11-22 (later): The site renders at a default 90% zoom on PC/laptop and 75% on mobile/tablet (CSS zoom on html in globals.css). Session: `brain/changes/sessions/2026-11-22-27-default-zoom.md`.
- 2026-11-22 (later): The session-27 default zoom is rolled back at the owner's order (session 28); the site renders at 100% default scale on all devices again. Session: `brain/changes/sessions/2026-11-22-28-rollback-zoom.md`.

## 2026-11-24 — Lock file synced with package.json (session 29)
- `package-lock.json` is back in sync with `package.json`: the missing `lenis` entry (^1.3.27 → locked 1.3.28) is restored, so `npm ci` works from a clean checkout again. `package.json` unchanged; no site code touched. Local `npm run build` passes (26/26 pages). Session: `brain/changes/sessions/2026-11-24-29-lockfile-sync.md`.

## 2026-12-05 — HackSphere projects added; owner-priority order (session 30)
- Portfolio now lists 12 projects. New: Apna Kiryana (HackSphere '26 Round 2 — WhatsApp ordering for a kiryana store; owner-reported result: placed 10th) and Relief Planner (HackSphere '26 Round 1 — 7th of 20+ teams, 88.5/100), both as full data-driven case studies. Order everywhere follows the owner's sequence: Apna Kiryana, Plan Banao, WhyRisk, DigitNet, Relief Planner, Study Hub, NearSend, Predictly, Customer Churn Prediction, Smart Doctor Connect, Freelance Marketplace Database, Inventory Management System. The home gallery shows the top five of that sequence (its fixed-width panel math is built for five; a seven-panel build measured 140px of last-panel overflow at 1440px) and its default-open panel is now Apna Kiryana. Session: `brain/changes/sessions/2026-12-05-30-hacksphere-projects.md`.

## 2026-12-05 — /cv page shows the top five projects (session 32)
- The /cv page's Projects section now shows the top five of the owner's sequence — Apna Kiryana, Plan Banao, WhyRisk, DigitNet, Relief Planner — via `CV_PROJECT_SLUGS` in `app/cv/page.tsx`, in the page's existing format. Customer Churn Prediction and Study Hub no longer appear on /cv (their case studies are unchanged). The downloadable `public/CV.pdf` still carries three projects; the PDF's space limit is why it has fewer, per the owner. Session: `brain/changes/sessions/2026-12-05-32-cv-top-five.md`.

## 2026-12-05 — Apna Kiryana renamed everywhere (session 31)
- The HackSphere Round 2 project now carries the Apna Kiryana name on every surface that could be renamed safely: GitHub repo `abduIwahid/apna-kiryana` (renamed from hacksphere-r2; old name redirects), Vercel project `apna-kiryana` with production domain `apna-kiryana.vercel.app` (the old hacksphere-r2.vercel.app remains an alias on the same project), Supabase project was already named apna-kiryana. The webhook project `apna-kiryana-wa` was deliberately not renamed — the Green API webhook URL points at it and the WhatsApp loop is live. The portfolio's Apna Kiryana entry links to the new repo and demo URLs. Session: `brain/changes/sessions/2026-12-05-31-apna-kiryana-rename.md`.

## 2026-12-06 — New projects + About refresh (session 33)
- The portfolio now documents 15 projects. Evently, TableTap and Face Attendance were added to `content/projects.ts` directly after the frozen home-gallery five; the home gallery (`HOME_PROJECT_SLUGS`) and the /cv top five (`CV_PROJECT_SLUGS`) are unchanged, and `public/CV.pdf` is untouched. Evently links its live demo only (repo private); TableTap has no demo yet (Phase 1 built, undeployed) and renders the designed cover; Face Attendance links its live demo and public repo, with the paused free-tier demo database disclosed in its status/limitations. About content was refreshed (current products, HackSphere '26 results, PostgreSQL + Groq skills, 15-project stats strip). The dead Churn demo link was removed, Study Hub coverage corrected to 6 courses · 87 files, and llms.txt updated (WhyRisk rename + new bullets). Session: `brain/changes/sessions/2026-12-06-33-new-projects-about-refresh.md`.

## 2026-12-06 — Status tags (session 34)
- Projects that are not completely live now carry a visible tag from a new optional `tag` field in `content/projects.ts` (validated by the strict Zod schema): Evently and TableTap read "In Progress", Face Attendance reads "Demo Paused". The badge uses the existing `.article-status` chip treatment and shows on /projects stack cards, home gallery panels, and case-study meta rows. The other twelve projects were audited (every demo and repo URL returns 200) and carry no tag: nine are fully live; Customer Churn Prediction, Freelance Marketplace Database and Inventory Management System are completed work with no demo by design. Session: `brain/changes/sessions/2026-12-06-34-status-tags.md`.

## 2026-12-26 — CV updated with Cloud DevFest 2026 (session 35)
- The downloadable CV and the /cv page both carry Cloud DevFest 2026 (Participant, December 2026, Google Developer Group Cloud · Islamabad, Pakistan) at the top of the activities list; /cv Activities now matches the PDF's Extracurricular Activities including COMBITS HackSphere '26, and About Community shows the same DevFest entry. Session: `brain/changes/sessions/2026-12-26-35-cv-devfest.md`.

## 2026-12-26 — CV page projects reordered (session 36)
- The /cv Projects section lists WhyRisk, Apna Kiryana, Study Hub and Plan Banao in that order; the owner has not yet picked a fifth. DigitNet and Relief Planner remain on /projects. Session: `brain/changes/sessions/2026-12-26-36-cv-projects.md`.

## 2026-12-26 — Mobile alignment fixes (session 37)
- /projects panels now align across all 15 projects; the phone hero (Home + About) has a larger headline and smaller portrait with the dead space removed. Session: `brain/changes/sessions/2026-12-26-37-mobile-alignment.md`.

## 2026-12-26 — Principles cards flattened (session 38)
- The three Working principles cards stack flat on scroll (sticky shells, peek strips) with no shadow/gradient/scale/dim depth effects. Session: `brain/changes/sessions/2026-12-26-38-principles-flat.md`.
