# Changelog

- 2026-12-26 (session 53): CV footnote centred/readable (15px, 80% foreground, 76px above footer), print still hides it.
- 2026-12-26 (session 52): inner page headings centred + wider (1180px block, 108px h1 @1440, 840px intro), CV sheet gutter-to-gutter on screen, print unchanged.
- 2026-12-26 (session 49): statement exact test proportions (inner 960px @1440, 36px/1.25, 4 lines, padding 120px).
- 2026-12-26 (session 48): self-hosted project screenshots in public/shots (mShots removed), WhyRisk three-model summary, statement exact test layout (centred narrow column, left-aligned text).

Project initialized. No code yet.

## 2026-10-14 — Documentation scaffold
- Change: Created project requirements, architecture, design system, service plan, security, workflow, testing, deployment, and prompt templates → Reason: establish a resumable project brain before application code → Affected Area: documentation → Impact: provides implementation contract and acceptance criteria → Evidence: files in `/brain/` and root docs → Status: Verified (documentation exists; application code does not).

## 2026-10-14 — Initial portfolio implementation

- **Change:** Implemented a fresh Next.js App Router portfolio with typed local project/article/profile content, project search and filters, detailed case studies, writing pages, about/CV/contact/privacy routes, theme toggle, responsive design, SEO routes, a print-ready CV and PDF, and a server-side optional contact endpoint.
- **Reason:** Owner authorized implementation and confirmed `contact@abdulwahid.me` as primary contact, `abdulwahid.connects@gmail.com` as secondary contact, and the churn metrics in the CV.
- **Affected Area:** `app/`, `components/`, `content/`, `lib/` (reserved), `public/`, tests, root config/docs, `/brain`.
- **Impact:** Source package and downloadable archive are prepared. Contact form stays disabled without verified provider credentials. No remote repository or deployment is claimed.
- **Evidence:** `npm test` passed 6/6; TypeScript/TSX syntax transpilation passed for 29 files. `npm install` timed out because package-registry access was unavailable; Next build, dependency-backed typecheck/lint, browser tests, and deployment smoke tests remain unverified.
- **Status:** Partial — implementation commit `4aa093e` and static checks complete; dependency install, production build, browser QA, and deployment blocked/pending.

## 2026-10-14 — Session 03: UI polish, responsive layout, light theme default, GitHub PFP

- **Change:** Removed hero Technical Skills aside panel → **Reason:** owner requested removal → **Affected Area:** `app/page.tsx`, `app/globals.css` → **Impact:** hero is now single-focus headline + CTA column → **Evidence:** committed `e5c0c0d` → **Status:** Verified.
- **Change:** Replaced bare `.gitignore` with full Next.js + Python + editor-agnostic ignore ruleset; un-tracked `next-env.d.ts` → **Reason:** prevent secrets, build artefacts, and editor noise from being pushed → **Affected Area:** `.gitignore` → **Evidence:** committed `e5c0c0d` → **Status:** Verified.
- **Change:** Pushed all committed changes to `https://github.com/abduIwahid/Portfolio.git` on `main` → **Reason:** owner requested GitHub push before Vercel deployment → **Evidence:** push confirmed to `e5c0c0d` → **Status:** Verified. Vercel deployment pending correct framework preset.
- **Change:** Added comprehensive responsive CSS: `overflow-x: hidden` on `html`/`body`, `width: 100%` on layout blocks, new `≤1024px` tablet breakpoint, improved `≤900px` and `≤700px` breakpoints → **Reason:** layout broke when zoomed out; sections lacked full-width backgrounds → **Affected Area:** `app/globals.css` → **Evidence:** committed `0d7b3b2` → **Status:** Verified (pushed; live QA pending).
- **Change:** Fixed default theme to always be light: removed OS `prefers-color-scheme` from toggle, added `data-theme="light"` to `<html>`, set `colorScheme: 'light'` → **Reason:** owner requested light as the default regardless of OS dark mode → **Affected Area:** `components/theme-toggle.tsx`, `app/layout.tsx` → **Evidence:** committed `43cb37a` → **Status:** Verified (pushed; live QA pending).
- **Change:** Added "Available for roles" badge with pulsing green dot to hero PFP on home and about pages → **Reason:** badge CSS was implemented in session 03 but the JSX element was never added → **Affected Area:** `app/page.tsx`, `app/about/page.tsx` → **Evidence:** browser QA screenshots confirmed badge visible on desktop and mobile → **Status:** Verified (local dev).
- **Change:** Fixed about page hero layout — removed excess padding from `.about-hero-row` and converted `.about-pfp-wrap` to flex-column (matching hero pattern) → **Reason:** double padding caused too much whitespace; fixed layout needed for badge below PFP → **Affected Area:** `app/globals.css` → **Status:** Verified (local dev).
- **Change:** Fixed CV PDF test path — copied `public/cv/CV.pdf` to `public/cv/abdul-wahid-cv.pdf` → **Reason:** test expected `public/cv/abdul-wahid-cv.pdf` matching the claim ledger; file was only at wrong path → **Affected Area:** `public/cv/` → **Status:** Verified (file exists; npm test pending final confirmation).

## 2026-11-10 — Ink-bleed theme toggle (V1)
- **Change:** Theme toggle now runs a WebGL2 ink-bleed transition (blot spreads from the click point in the old theme's background colour, theme flips under full cover, blot dissolves onto the new theme) → **Reason:** owner found the ink-bleed-theme-changer concept, previewed it on his own design, picked the V1 clean style and asked to apply it → **Affected Area:** `components/theme-toggle.tsx`, `app/globals.css` → **Impact:** theme switching becomes a signature moment; no new dependencies; reduced-motion / no-WebGL2 fall back to the previous instant flip → **Evidence:** local `npm run build` + typecheck pass; commit file list verified via GitHub API; live bundle contains the ink shader → **Status:** Verified (build + deploy); visual feel pending owner's phone check.

- **Change (fix, same day):** Replaced the ink toggle's WebGL2 canvas renderer with a flat DOM overlay (solid fill + animated clip-path polygon, fade reveal) → **Reason:** owner's iPhone screen recording showed the WebGL version stuttering/tearing mid-transition → **Affected Area:** `components/theme-toggle.tsx`, `app/globals.css` → **Impact:** same V1 look, no per-frame canvas repaints, smooth on weak hardware → **Status:** Verified (build gates); owner's phone re-check pending.

- **Change:** Working principles heading restyled to the hero's two-line font pattern (Anton caps + faded Instrument Serif italic line), scoped via `.principles-title` → **Reason:** owner asked for the section's fonts changed to the portfolio's own, previewed three aligned options as images, and picked Option 1 → **Affected Area:** `app/page.tsx`, `app/globals.css` → **Impact:** section now matches the hero type system; the phone-width hyphen break of "impressive-looking." is gone → **Status:** Verified (build gates + live check); owner's phone feel-check pending.

- **Change:** Working principles title scaled down and Anton letters given breathing room (letter-spacing .035em; sizes 44px→40px cap, serif ratio kept) → **Reason:** owner found the live heading too big with squeezed letters → **Affected Area:** `app/globals.css` → **Impact:** calmer section-scale title, same hero pattern and alignment → **Status:** Verified (build gates + live check); owner's phone feel-check pending.

- **Change:** FULL REVERT of the evening's two experiments — theme toggle back to the pre-ink instant flip (both ink renderers + `.ink-bleed-overlay` CSS removed) and Working Principles heading back to the original Archivo `<h2>` (`.principles-title` removed) → **Reason:** owner: "toggle wala sab purany pe hi le jao, ye acha nahi lag rha"; the Anton title had already drawn "too big / squeezed" → **Affected Area:** `components/theme-toggle.tsx`, `app/globals.css`, `app/page.tsx` → **Impact:** site returns to its pre-2026-11-10-evening behaviour; the session-07 size fix was superseded before shipping → **Status:** Verified (build gates + live check).

- **Change:** Performance pass — idle-stop rAF loops (pointer glow x2, custom cursor), back-to-top polling loop replaced with a scroll listener, pointer-glow layers removed on touch devices → **Reason:** owner reported lag/stalling animations on his iPhone 8 Plus and approved the fix → **Affected Area:** `components/pointer-glow.tsx`, `components/custom-cursor.tsx`, `components/back-to-top.tsx`, `app/globals.css` → **Impact:** idle JS cost near zero; scroll frames on phones no longer repaint two giant gradient layers; no visible behaviour change on desktop → **Status:** Verified (build gates + live check); owner's phone smoothness check pending.

- **Change:** Scroll-effects round — project cards settle out of a slight 3D tilt as their reveal fires (plus a gentle scale(1.012) zoom on fine-pointer hover), and both hero headlines rise line-by-line out of masks with a .16s stagger → **Reason:** owner approved Muse's recommendation from the 10-effect preview set (reel #279) with "sai hai kro" → **Affected Area:** `app/globals.css`, `app/page.tsx`, `app/about/page.tsx` → **Impact:** premium depth on Selected Work cards and a calmer hero entrance; transform-only, one-shot, no scroll-linked drivers, reduced-motion/print disable both → **Evidence:** production build passes, rules present in compiled CSS, CDP width matrix 320–1920 overflow-free, mid-animation transform samples show the stagger, cards settle to identity transform → **Status:** Verified locally; live check + owner's phone feel-check pending. Session: `brain/changes/sessions/2026-11-21-01-scroll-effects-round.md`.

## 2026-11-21 — MTM Hackathon '26 project + About entry
- **Change:** New featured project entry "AXIONS Planner" in `content/projects.ts` (after WhyRisk) with a full case-study page, and a new first Community entry on About in `content/profile.ts` ("Team Lead & Presenter, Team AXIONS — MTM Hackathon '26 · GDG On Campus CUI Wah — November 2026") carrying the owner's Drive certificate link as its proof → **Reason:** owner asked to add the hackathon project to the project section and the participation to About, in the same format as existing entries; copy previewed as an in-chat image and approved → **Affected Area:** `content/projects.ts`, `content/profile.ts` → **Impact:** home Selected Work grid grows to 5 featured projects; /projects gains the AXIONS case study; About timeline leads with the Nov 2026 hackathon; the judging-pack 5/6 venue result is disclosed in the project's limitations → **Evidence:** production build + zod schema parse pass; local page checks; live check after deploy → **Status:** Shipped; owner's phone check pending. Session: `brain/changes/sessions/2026-11-21-02-mtm-project-and-about.md`.

## 2026-11-21 — CV.pdf replaced; /cv page mirrored
- **Change:** `public/CV.pdf` replaced with the owner's updated CV (AXIONS Planner in, Predictly out, MTM V2 Team Lead activity added); `app/cv/page.tsx` project list now mirrors the PDF (WhyRisk → AXIONS → Churn → Study Hub) and its Activities list gains the Team AXIONS (V2) entry with the Drive certificate proof, with the May 2026 entry labelled (V1) → **Reason:** owner updated the PDF himself from the supplied details and handed it over; the CV section update was sequenced to follow his PDF → **Affected Area:** `public/CV.pdf`, `app/cv/page.tsx` → **Impact:** the site's downloadable CV and the readable /cv page now match the owner's current PDF and the V1/V2 convention → **Evidence:** PDF inspected pre-deploy (2 pages, AXIONS present, Predictly absent); production build passes; live /CV.pdf byte-compared after deploy → **Status:** Shipped. Session: `brain/changes/sessions/2026-11-21-03-cv-pdf-and-page.md`.

## 2026-11-21 — PlanKaro rename

Change → Reason → Affected Area → Impact → Evidence → Status: AXIONS Planner renamed to PlanKaro (product name chosen by Wadi) → repo + demo links updated to plankaro / plankaro-planner.vercel.app → content/projects.ts, app/page.tsx, app/cv/page.tsx → project page moves to /projects/plankaro → build + live verification → shipped.

## 2026-11-21 — PlanKaro renamed to PlanBanao

Project entry, slugs and links updated across home, /projects and /cv (demo: planbanao.vercel.app, repo: abduIwahid/planbanao). Team AXIONS credit unchanged.

## 2026-11-21 — Live preview removed from project pages

The embedded live-preview block was removed from every project case study at Wadi's order; component and its CSS deleted.

## 2026-11-21 — Case hero actions aligned + Visit pill CSS restored

All projects left, GitHub/live icon buttons right, "View source" text removed; visit-pill base CSS restored after the preview-removal round clipped it.

## 2026-11-22 — Case hero actions centred

The case-study hero actions row ("All projects" + GitHub/Visit icon buttons) is now centred as one group on every project page, per Wadi's screenshot order; previously split left/right via space-between.

## 2026-11-22 — Project card header CSS restored

The home project cards' header rules (.project-card-top, .project-card-name, .project-card-top-actions, .project-github-btn) were missing from globals.css, stacking the title, GitHub glyph and arrow on separate lines; the rules are restored, mirroring the arrow button's styling.

## 2026-11-22 — Churnex removed from home

Home Selected work now shows 4 projects (WhyRisk, Plan Banao, Study Hub, NearSend); Churnex (Customer Churn Prediction) removed from the home list at Wadi's order. Its case study and /projects entry remain.

## 2026-11-22 — Home gallery + /projects horizontal scroll; Plan Banao first

Home Selected work is now the expanding-panel gallery and /projects is the scroll-driven horizontal showcase (both built to Wadi's approved previews, same morning). Project order leads with Plan Banao, then WhyRisk, on both pages. The /projects search/filter explorer is replaced; its hero line about search was removed to match.

## 2026-11-22 — Gallery hover behaviour fix

Expansion slowed (.55s → .9s) and the gallery now follows the pointer strictly: cursor leaves the strip → active panel collapses and its details fade out; cursor returns → details fade back in. Owner's live feedback, same morning.

## 2026-11-22 — /projects order: Study Hub third

Showcase order is now Plan Banao → WhyRisk → Study Hub → the rest in data order, on the owner's instruction (Study Hub was last).

## 2026-11-22 — Gallery idle spread + legibility fix

When the pointer leaves, the four panels now spread into equal columns filling the row (was: slim strips clustered left). Text over light screenshots fixed: stronger scrim + bottom band, summary clamped to 4 lines. From the owner's laptop photos.

## 2026-11-22 — Rollback: gallery + horizontal scroll reverted

Owner rejected both new designs after live use. Home grid and /projects explorer (stacking cards) restored exactly as before the round; Plan Banao-first order kept. Gallery/hscroll components and CSS removed.

## 2026-11-22 — Correction: restored to one commit back

The full rollback (session 09) overshot the owner's instruction — he meant one commit back. Code restored byte-for-byte from 63d6a0d4: gallery + horizontal scroll live again, without session 08's idle-spread/legibility round.

## 2026-11-22 — Gallery: sticky open project, labels removed

One project is always open (Plan Banao by default); the pointer leaving no longer closes anything; clicking the open panel opens its case study; vertical strip labels removed; text band strengthened for legibility. Owner's spec + photo.

## 2026-11-22 — Explore link moved under the gallery

"Explore all projects" is now a centred pill button below the home gallery instead of a small link in the section heading. Owner's annotated photo.

## 2026-11-22 — Gallery touch tap fix

First tap on a project now expands it on touch screens (was: synthetic mouseenter made the tap count as a second click and jumped straight to the case study). Verified with touch emulation.

## 2026-11-22 — Footer wordmark replays per page

The footer name animation now replays on every page load, refresh and route change (was: once per visit, because the footer never remounts). Owner's request; nothing else changed.
- 2026-11-22 (15): Hero composition rebuilt to the approved preview layout on Home + About: left-aligned, sentence case, solid muted serif line, portrait right with the badge on its shoulder; cursor background decision parked. `feat(hero): apply preview composition to home and about heroes (session 15)`
- 2026-11-22 (16): Cursor physics rebuilt SmoothFollower-style: position/heading/scale are pure lerps (0.20 / 0.12 / 0.22), springs removed — zero overshoot verified by CDP; arrow look and heading-freeze rule kept. `feat(cursor): smooth lerp follow, remove spring bounce (session 16)`
- 2026-11-22 (17): "Available for Opportunities" hero badge removed from Home and About at the owner's order; its session-15 CSS rules removed with it. `chore(hero): remove availability badge from home and about (session 17)`
- 2026-11-22 (18): About Experience rebuilt as the UI Layouts portfolio-experience ledger (Anton company, metric rails, metadata grid, stack chips) in house tokens; content verbatim from profile data. `feat(about): experience ledger from UI Layouts block (session 18)`
- 2026-11-22 (19): Ledger treatment extended to About Education (full 3-column), Credentials and Community (slim 2-column) at the owner's order. `feat(about): ledger for education, credentials, community (session 19)`
- 2026-11-22 (20): Pointer-follow orange glow (global + hero layers) removed entirely at the owner's order; component deleted. `chore(site): remove pointer-follow glow layers (session 20)`
- 2026-11-22 (21): Working principles: scroll-text (word blur reveal) on the heading + intro; the stacking-cards system removed at the owner's order, cards now a static list. `feat(home): scroll-text principles, remove stacking (session 21)`
- 2026-11-22 (22): Correction to (21): the directional animation sits on the three principle cards (left / right / left slide-in); heading text effect removed. `feat(home): principle cards slide left/right/left (session 22)`
- 2026-11-22 (23): Principles are now bare text points (cards removed); each point's text slides in word-by-word from alternating sides per the supplied scroll-text code. `feat(home): principle text points slide left/right/left (session 23)`
- 2026-11-22 (24): Working principles stacking restored at the owner's order (sessions 21-23 text experiments fully reverted). `revert(home): restore principles stacking (session 24)`
- 2026-11-22 (26): WhyRisk demo URL now points at /welcome — the root URL's mShots capture stayed stale after the redesign (the root 308-redirects to /welcome; mShots keys its cache on the exact URL), while the /welcome capture is fresh. Same destination, current screenshot. `fix(projects): point WhyRisk demo at /welcome for a fresh capture (session 26)`
- 2026-11-22 (27): Default zoom set to the owner's spec — 90% on PC/laptop (≥1025px) and 75% on mobile/tablet (≤1024px) via CSS zoom on html, appended to globals.css. `feat(site): default zoom 90% desktop, 75% mobile/tablet (session 27)`
- 2026-11-22 (28): Default-zoom change (session 27) rolled back at the owner's order — one commit back; the site renders at 100% default scale again. Sessions 25–26 (mShots fixes) untouched. `revert(site): roll back default zoom (session 28)`

## 2026-11-24 — Lock file synced with package.json (session 29)
- **Change:** Regenerated `package-lock.json` via `npm install` so it matches `package.json` — the `node_modules/lenis` entry (1.3.28, satisfies ^1.3.27) and two omitted `@img/sharp-wasm32` entries were added; no existing version changed and `package.json` is byte-identical → **Reason:** the committed lock file had no lenis entry at all, so `npm ci` on a clean checkout failed with npm's lock-sync error (found by the daily GitHub upkeep pass) → **Affected Area:** `package-lock.json` only; no site code → **Impact:** clean installs work again; the push triggers a Vercel redeploy with no code change → **Evidence:** `npm ci --dry-run` completes with no sync complaint; `npm run build` passes (compiled, types/lint checked, 26/26 static pages); push verified by blob-SHA read-back via the GitHub API → **Status:** Verified.

## 2026-12-05 — HackSphere projects added; owner-priority order (session 30)
- **Change:** Added full case-study entries for Apna Kiryana (HackSphere '26 Round 2, placed 10th) and Relief Planner (HackSphere '26 Round 1, 7th of 20+, 88.5/100), and reordered all project listings to the owner's sequence (Apna Kiryana, Plan Banao, WhyRisk, DigitNet, Relief Planner, Study Hub, NearSend, Predictly, Customer Churn Prediction, then the rest) across `content/projects.ts`, the home gallery slug list, and the /projects lead slugs → **Reason:** owner order (19:31–19:34 PKT) to add both hackathon projects with the best projects first → **Affected Area:** `content/projects.ts`, `app/page.tsx`, `app/projects/page.tsx` → **Impact:** home gallery default-open panel is now Apna Kiryana (positional mechanism, owner's sequence); both new case-study pages generated from data → **Evidence:** local `npm run build` + `npm test` + typecheck pass; all ten pre-existing entries byte-identical after reorder (per-entry hash check); live pages checked after deploy (see session file) → **Status:** Verified.

## 2026-12-05 — /cv page shows the top five projects (session 32)
- **Change:** `CV_PROJECT_SLUGS` in `app/cv/page.tsx` now lists the top five of the owner's project sequence — Apna Kiryana, Plan Banao, WhyRisk, DigitNet, Relief Planner — replacing WhyRisk, DigitNet, Plan Banao, Customer Churn Prediction, Study Hub → **Reason:** owner order (21:42 PKT); the web CV page has room for five even though the exported PDF keeps three for space → **Affected Area:** `app/cv/page.tsx` only; rendering format, `content/projects.ts`, all other pages and `public/CV.pdf` untouched → **Impact:** the /cv Projects section shows the five lead projects in the owner's order → **Evidence:** local `npm run build` + `npm test` + typecheck pass; live /cv page fetched after deploy and its five project names verified in order → **Status:** Verified.

## 2026-12-05 — Apna Kiryana renamed everywhere; portfolio links updated (session 31)
- **Change:** The Apna Kiryana entry in `content/projects.ts` now links to repo `https://github.com/abduIwahid/apna-kiryana` and demo `https://apna-kiryana.vercel.app` → **Reason:** owner order (20:05 PKT) to carry the Apna Kiryana name everywhere; the GitHub repo and the Vercel project/domain were renamed first (old GitHub name redirects; old vercel.app domain remains an alias on the renamed project) → **Affected Area:** `content/projects.ts` only; no other entry referenced the old names → **Impact:** the case study's Live/GitHub links land on the renamed destinations; the gallery panel re-captures from the fresh demo URL → **Evidence:** local `npm run build` + `npm test` + typecheck pass; live case-study page and gallery panel checked after deploy (see session file) → **Status:** Verified.

## 2026-12-06 — New projects, About refresh, stale-link fixes (session 33)
- **Change:** Three projects added to `content/projects.ts` after the frozen gallery five — Evently (live, demo linked; private repo, so no repo link), TableTap (Phase 1 built, not deployed; designed cover, no demo), Face Attendance (was missing; live demo + public repo, with the paused demo database stated honestly in status/limitations) → **Reason:** owner order (21:57 PKT) → **Affected Area:** `content/projects.ts` → **Impact:** /projects and the sitemap now carry 15 case studies; home gallery and /cv top five untouched → **Evidence:** edited data parsed + audited against the Zod caps (zero violations); all linked URLs curl-checked 200 before shipping; live pages re-verified after deploy (see session file) → **Status:** Verified.
- **Change:** About refresh in `content/profile.ts` — summary names Evently + TableTap; Community gains the COMBITS HackSphere '26 result (R1 7th, 88.5/100; R2 10th); skills gain PostgreSQL + Groq; stats strip reads 15 projects on home and /about → **Reason:** owner order; facts from the standing records → **Affected Area:** `content/profile.ts`, `app/page.tsx`, `app/about/page.tsx` → **Status:** Verified live.
- **Change:** Stale-content fixes — Customer Churn Prediction's dead demo link removed (churnex.vercel.app 404; suffixed deployment is login-walled) with an honest limitation line; Study Hub coverage corrected to 6 courses · 87 files; `public/llms.txt` flagship renamed MediSight AI → WhyRisk and Apna Kiryana + Evently bullets added → **Reason:** analyze pass over the live site → **Status:** Verified live.

## 2026-12-06 — Status tags for not-completely-live projects (session 34)
- **Change:** New optional `tag` field on the Project type + strict Zod schema, set on three entries — Evently "In Progress" (indexing worker unbuilt, guest matching not open), TableTap "In Progress" (Phase 1 built, not deployed), Face Attendance "Demo Paused" (site loads, demo database paused) — rendered as a badge in the existing `.article-status` chip treatment on /projects stack cards, home gallery panels, and case-study meta rows → **Reason:** owner order (22:11 PKT) that every project which is not completely live must say so visibly; the other twelve were audited (all demo/repo URLs curl-checked 200) and are either fully live or completed work with no demo by design, so they carry no tag → **Affected Area:** `content/projects.ts`, `lib/validation/content.ts`, `components/project-stack.tsx`, `components/project-gallery.tsx`, `app/projects/[slug]/page.tsx` → **Evidence:** edited data parsed against the strict schema locally (15 projects, exactly 3 tags, zero violations); live pages re-verified after deploy (see session file) → **Status:** Verified.

## 2026-12-26 — CV updated with Cloud DevFest 2026 (session 35)
- **Change:** `public/CV.pdf` replaced with the owner's updated CV — "Participant — Cloud DevFest 2026" (December 2026, Google Developer Group Cloud · Islamabad, Pakistan) now heads Extracurricular Activities, same format, no extra detail line → **Reason:** owner order → **Affected Area:** `public/CV.pdf` → **Evidence:** both PDF pages rendered and visually checked before shipping; links clickable → **Status:** Verified.
- **Change:** /cv page Activities synced to the PDF (DevFest first, HackSphere '26 added, organization wording matched) and the same DevFest entry added to About Community via `content/profile.ts` → **Affected Area:** `app/cv/page.tsx`, `content/profile.ts` → **Status:** Verified live after deploy (see session file).

## 2026-12-26 — CV page projects reordered (session 36)
- **Change:** `CV_PROJECT_SLUGS` in `app/cv/page.tsx` is now WhyRisk, Apna Kiryana, Study Hub, Plan Banao (owner-chosen order); DigitNet and Relief Planner removed from the /cv list only → **Reason:** owner order → **Affected Area:** `app/cv/page.tsx` → **Status:** Verified live after deploy (see session file).

## 2026-12-26 — Mobile alignment fixes (session 37)
- **Change:** /projects panels align element-for-element (fixed-height clamped summary, fixed name/tag rows, non-flexing shot); phone hero rebalanced — About headline larger, portrait smaller, dead band trimmed → **Reason:** owner phone screenshots → **Affected Area:** `app/globals.css` → **Status:** Verified live after deploy (see session file).

## 2026-12-26 — Principles cards flattened (session 38)
- **Change:** Working principles cards no longer float — shadow, gradient, scale-down and dimming removed; sticky stacking with peek strips kept → **Reason:** owner order → **Affected Area:** `app/globals.css`, `components/principles-stack.tsx` → **Status:** Verified live after deploy (see session file).

- 2026-12-26 (39): new outlined portrait on home/about (transparent); principles cards hug content.

## 2026-12-26 — Test hero + dark palette (session 40)
- **Change:** Home hero replaced with test-portfolio composition (giant ABDUL/WAHID behind portrait, roles left, intro right, starfield + parallax); dark theme tokens now test palette (#08080a/#f3f1ea/#e8641b); header centre already aw logo → **Reason:** owner-approved preview → **Affected Area:** `components/home-hero.tsx`, `app/page.tsx`, `app/globals.css` → **Status:** Build + headless screenshots verified locally; push pending (parent).

## 2026-12-26 — Featured five pinned order (session 41)
- **Change:** Home featured = Study Hub (pinned 1st), WhyRisk, Apna Kiryana, Plan Banao, DigitNet; featured flags aligned → **Reason:** owner order → **Affected Area:** `app/page.tsx`, `content/projects.ts` → **Status:** Build + headless verified locally; push pending (parent).

## 2026-12-26 — Hero particles/mouse + statement quote + relocations (session 42)
- **Change:** Hero starfield clearly visible both themes (900-cap density, opacity 0.5–0.95, 35% orange); hero mouse = test values exactly (portrait rotate px*3deg, translate px*14/py*10 instant, particles lerp 0.04, name no mouse parallax); THE PRACTICE Playfair statement with word scrub after hero, marquee untouched after it; featured gallery stays main design (test redesign cancelled by owner, reverted); ProofStrip stats after featured, before Working principles; intro/CTAs/socials relocated to About block above closing CTA → **Reason:** owner orders → **Affected Area:** `components/home-hero.tsx`, `components/statement.tsx`, `app/page.tsx`, `app/layout.tsx`, `app/globals.css` → **Status:** Build + headless verified locally; push pending (parent).

## 2026-12-26 — Session 43: Working principles test style

- **Change:** Working principles restyled like test portfolio (Playfair "Four rules the studio runs on.", numbered dashed columns, no cards) → **Reason:** owner pic/order → **Affected Area:** `app/page.tsx`, `app/globals.css` → **Evidence:** build pass, headless dark 1440+390/light 1440 screenshots v15-principles-*.png, overflow 0 → **Status:** Verified locally, push pending.

## 2026-12-26 — Session 44: Header corners/transparent + full-screen layout

- **Change:** Header full viewport width (nav left corner, aw mark exact centre via 1fr auto 1fr, toggle+Hire me right corner), test header design exact (transparent→frosted blur past 40px, uppercase letterspaced nav, accent underline sweep), layout full-screen like test (--content 120rem, 40px gutters; container 1360@1440, 1840@1920), gallery collapsed-panel content leak fixed + vertical labels → **Reason:** owner orders → **Affected Area:** `components/site-header.tsx`, `components/project-gallery.tsx`, `app/globals.css` → **Evidence:** build pass, headless measured/screenshots v16-*.png, overflow 0 → **Status:** Verified locally, push pending.

## 2026-12-26 — Session 45: Hero/header breathing space

- **Change:** Hero content pushed down from fixed header (hh-top padding-top 8rem test proportion, 7rem short heights, mobile 6.5rem; portrait 78svh cap, name 24vw cap; hero full 100svh) → **Reason:** owner order (header/landing too joined) → **Affected Area:** `app/globals.css` → **Evidence:** build pass, headless dark 1440×900/1366×768/390×844 measured gaps, overflow 0, screenshots v17-hero-gap-*.png → **Status:** Verified locally, push pending.

## 2026-12-26 — Session 46: Full-width sweep + mobile hero stack

- **Change:** Test gutter system site-wide (--gutter clamp(16px,2.1vw,48px), container uncapped, statement/principles inner caps removed, headings/closing CTA/about left-aligned, writing rows + stats + footer gutter-to-gutter, wordmark cap raised); inner-page headings left-aligned; mobile header compact (40px controls) and hero flow stack roles→intro→name→portrait→cue with no overlap → **Reason:** owner zoom-out comparison + iPhone 8+ screenshot → **Affected Area:** `app/globals.css` → **Evidence:** build pass, headless measured 1920 (40–1880 all sections), 1440 dark+light (30–1410), 2560 (48–2512), inner pages 40–1880, mobile 414×736/390×844 no-overlap measured, screenshots v18-*.png, overflow 0, page errors 0 → **Status:** Verified locally, push pending.

## 2026-12-26 — Session 47: Statement centred + Three rules + home About removed + About landing editorial

- **Change:** Quote centred (3 lines @1440); principles heading "Three rules the studio runs on."; home About block removed (content already on /about); About landing editorial layout with portrait column + facts row → **Reason:** owner orders → **Affected Area:** `app/globals.css`, `app/page.tsx`, `app/about/page.tsx` → **Evidence:** build pass, headless dark 1440+414 measured, overflow 0, page errors 0, screenshots v19-*.png → **Status:** Verified locally, push pending.

## 2026-12-26 — Session 50: About landing V4 dossier

- **Change:** About landing replaced with Wadi's picked V4 dossier preview — mono file bar, dashed portrait frame "SUBJECT AW—024", numbered fact rows 01–04, mono buttons/socials; rest of About page intact → **Reason:** owner picked design 4 of 4 previews → **Affected Area:** `app/about/page.tsx`, `app/globals.css` → **Evidence:** build pass, headless dark 1440+414 + light 1440, overflow 0, page errors 0, screenshots v22-*.png → **Status:** Verified locally, push pending.

## 2026-12-26 — Session 51: 404 centred + About V4 fill

- **Change:** 404 content centred (scoped `.nf-hero` rules, footer untouched); About V4 heading fills copy column, summary two-column full measure, portrait stretches to copy height → **Reason:** owner orders (404 details centre; circled About area empty right) → **Affected Area:** `app/globals.css` → **Evidence:** build pass, headless dark 1440+414 centres exact, overflow 0, page errors 0, screenshots v23-*.png → **Status:** Verified locally, push pending.
