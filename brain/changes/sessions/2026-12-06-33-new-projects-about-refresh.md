# Session 33 — New projects (Evently, TableTap, Face Attendance), About refresh, stale-link fixes (2026-12-06)

**Owner order:** "portfolio pe new projects add kro, about section bhi
update kro, or kuch new updation chaye to kr do analyze kr ke"
(21:57 PKT).

**New projects** — inserted into `content/projects.ts` directly after
the frozen home-gallery five (HOME_PROJECT_SLUGS untouched), ahead of
Study Hub; the recorded order of the existing twelve is unchanged.
All three carry `featured: false`, so no other surface changes.

- **Evently** (Applied AI) — the event photo-finder product, live at
  evently-abdu1wahid.vercel.app. Demo linked; the mShots panel
  captures from that canonical URL. The GitHub repo is private, so no
  repo link is published (a public link would 404 for visitors); the
  limitation is stated in the entry itself.
- **TableTap** (Web Engineering) — QR restaurant ordering. Phase 1
  (owner side) is built and verified locally but not deployed, so the
  entry has no demo and renders the designed cover, the house pattern
  for demo-less projects; the status line says so plainly. Repo is
  private, so no repo link either.
- **Face Attendance** (Applied AI) — was missing from the portfolio
  entirely. Live demo + public repo linked. The status and
  limitations state honestly that the demo database (Supabase free
  tier) is currently paused for inactivity, so sign-in and writes are
  unavailable until restored; the site itself loads.

**About refresh** (`content/profile.ts`, rendered by /about and /cv):
- Summary now names the current product work (Evently, TableTap).
- Community list gains the COMBITS HackSphere '26 entry at the top:
  Team Lead, Team AXIONS — 7th of 20+ teams in Round 1 (88.5/100),
  10th in Round 2, December 2026.
- Skills: PostgreSQL added to Databases; Groq added to AI Tools.
- The stats strip on home and /about now reads "15" projects
  documented here (was "8+").

**Analyze fixes** (found by walking the live site and checking every
project demo/repo URL):
- **Customer Churn Prediction demo was dead** — churnex.vercel.app
  returns 404 and the suffixed deployment sits behind a Vercel login
  wall, so the `demo` field is removed (designed cover instead) and a
  limitation line records that the hosted demo is offline.
- **Study Hub coverage was stale** — "four courses" corrected to six
  courses and 87 files (the full FA24-BAI fifth-semester set).
- **public/llms.txt was stale** — the flagship bullet still said
  "MediSight AI"; it now says WhyRisk with its live link, and Apna
  Kiryana and Evently bullets were added.

**Untouched by design:** home gallery top five and its order, the /cv
page's `CV_PROJECT_SLUGS`, `public/CV.pdf`, all design/CSS, and every
previously rejected treatment (no ink-bleed, no Anton/serif swaps, no
default-zoom, no sticky scroll flows, no idle-spread).

**Verification:** the edited `projects.ts` was parsed and audited
field-by-field against the Zod schema caps (15 projects, zero
violations); every linked URL was curl-checked before shipping. After
the push: commit file list verified via the API, Vercel deployment
polled to the new commit, then the live home, /projects (three new
entries render with images/links), the three new case-study pages,
/about (refreshed facts), /cv (top five unchanged) and neighbours
re-checked.
