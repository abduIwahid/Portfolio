# Session 31 — Apna Kiryana renamed everywhere; portfolio links updated (2026-12-05)

**Owner order:** "apna kiryana ke lia har jagha apna kiryana name hi set
kro — like repo name, domain, supabase jahan kahin bhi hain wo fix kr ke
apna kiryana kro do" (20:05 PKT) — the HackSphere Round 2 project is to
carry the Apna Kiryana name everywhere it safely can.

**What was renamed (outside this repo):**
- GitHub repo `abduIwahid/hacksphere-r2` → `abduIwahid/apna-kiryana`
  (same repo ID 1483644493; the old name 301-redirects to the new one).
- Vercel project `hacksphere-r2` → `apna-kiryana`, and the domain
  `apna-kiryana.vercel.app` was added as its production domain. The old
  `hacksphere-r2.vercel.app` remains an assigned domain on the same
  project, so it keeps serving (verified 200 on /, /dashboard, /chat;
  /api/run answers {"ok": true} on both domains).
- Both Vercel projects fed by the repo (apna-kiryana and
  apna-kiryana-wa) still show their git links, and a docs commit pushed
  to the renamed repo (9e3e6f8f) produced fresh READY production
  deployments on both, with deployment metadata naming the repo
  `apna-kiryana` — the links resolve under the new name.
- Supabase project was already named `apna-kiryana`; nothing to change.
- NOT touched: the `apna-kiryana-wa` project's name/domain (the Green
  API webhook URL points at it; the WhatsApp loop is live on it —
  probe POST /api/green returned 200 and the Green status check still
  shows authorized with the unchanged webhook URL).

**Change in this repo:**
- `content/projects.ts`: the Apna Kiryana entry now points at
  repo `https://github.com/abduIwahid/apna-kiryana` and demo
  `https://apna-kiryana.vercel.app`. No other entry references the old
  names (verified by grep across app/, components/, content/, lib/).
- The new demo URL is a fresh mShots target, so the home gallery panel
  captures the renamed site's landing fresh on first request.

**Verification:** local build/test/typecheck (see changelog); after the
push, the live case-study page and the home gallery panel were checked
on abdul-wahid-portfolio.vercel.app.
