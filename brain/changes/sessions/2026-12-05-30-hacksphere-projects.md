# Session 30 — HackSphere projects added; project order set by the owner (2026-12-05)

**Owner order:** "ye wala project or kal wala dono portfolio pe add kr do"
(19:31 PKT) — add both HackSphere '26 projects. Order set by the owner
himself (19:33 PKT): "jo best projects wo sab se agy", with the explicit
sequence Apna Kiryana, Plan Banao, WhyRisk, DigitNet, Relief Planner,
Study Hub, NearSend, Predictly, Customer Churn Prediction, then the rest.
Result update (19:34 PKT): Apna Kiryana placed 10th at Round 2.

**Goal:** add Apna Kiryana (HackSphere '26 Round 2) and Relief Planner
(HackSphere '26 Round 1) as full case-study entries, and apply the
owner's sequence everywhere the portfolio orders projects.

**What was done:**
- `content/projects.ts`: two new entries in the house style of the
  Plan Banao entry (problem, role, highlights, approach, evidence,
  limitations), summaries approved by the owner beforehand. The array
  is reordered to the owner's sequence; all ten pre-existing entries
  verified byte-identical after the move (hash comparison per entry).
- `app/page.tsx`: `HOME_PROJECT_SLUGS` now lists the previous five
  gallery projects plus the two new ones, in the owner's sequence.
  The gallery's default-open panel is positional (first entry), so it
  is now Apna Kiryana — the owner's call, applied consistently.
- `app/projects/page.tsx`: `LEAD_SLUGS` set to the first five of the
  owner's sequence, so /projects renders the full sequence (the rest
  follow in data order).
- Case studies are data-driven (`app/projects/[slug]/page.tsx`), so
  both new pages generate from the entries with no template change.

**Decisions and reasoning:**
- Relief Planner's status line was shortened by dropping "GDG On
  Campus" (kept in its role line): the Zod schema caps `status` at
  100 characters and the full string measured 107. Every fact (event,
  date, 7th of 20+, 88.5/100) is preserved.
- Apna Kiryana's status carries the owner's reported result:
  "Placed 10th." No placement is claimed anywhere else for Round 2.
- No invented figures: every number in the new entries comes from the
  verified record (47/47 engine tests; Rs 1,450 confirmed order;
  Rs 1,870 invoice-v2 edit; Round 1 score breakdown 22/25, 22/25,
  14/15, 15/15, 8/10, 7.5/10).

**Problems hit and fixes:**
- None in the build. The Zod schema limits (summary ≤500, status
  ≤100) were checked against the approved copy before writing;
  Apna Kiryana's summary measures 480.

**Verification:**
- `npm run build` passes: compiled, type/lint checks pass, both new
  routes generated (`/projects/apna-kiryana`, `/projects/relief-planner`
  among the 12 static case-study pages). `npm test` and
  `npm run typecheck` pass.
- Live verification after deploy is recorded in the changelog entry.

**Status:** Done (push + live check in the same run).
Related commit: TBD at write time — the
`feat(projects): add HackSphere projects, owner-priority order (session 30)`
commit created by this session's push; its SHA is confirmed by the
commit file-list read-back in the same run.
