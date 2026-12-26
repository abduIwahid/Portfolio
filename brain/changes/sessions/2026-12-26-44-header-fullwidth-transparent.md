# Session 44 — Header corners + transparent + full-screen layout (26 Dec 2026)

Wadi orders: nav full left corner, toggle + Hire me full right, favicon
logo centre; test header exact design; full-screen layout like test.

- Header bar dropped `.container` cap: full viewport width, edge padding
  clamp(20px,2.8vw,40px) (16px ≤480), grid 1fr auto 1fr so aw mark is
  exactly centred at every width. Measured: 1440 nav left 40, brand cx
  720, hire right 1400; 1920 nav 40 / cx 960 / hire 1880; 390 menu 16,
  brand cx 195, hire right 374; 1024 brand cx 512. Overflow 0.
- Test header design copied: fixed, transparent at top (hero particles
  run behind), is-scrolled past 40px = background 55% + blur(14px) +
  hairline, 450ms ease transitions; nav 13px/500 uppercase ls .18em,
  gap 2.5rem, colour foreground 75%, hover/active full + accent
  underline sweep (1px, bottom -.25rem, 400ms cubic-bezier(.16,1,.3,1));
  logo mark 1.9rem, hover accent 300ms; 44px targets. Tokens only, so
  light = transparent over light hero, frosted light on scroll
  (measured bg srgb .969/.969/.961 @.55 + blur14; dark 8,8,10 @.55).
  Smart-hide on scroll-down kept. Inner pages: main padding-top 72/64;
  home hero full-viewport behind bar.
- Full-screen layout: --content 1200/1300/1400px caps → test 120rem;
  container gutter clamp(32px,5.6vw,80px) total (40px sides desktop).
  Measured container 1360 @1440, 1840 @1920, left edge 40 both.
  Readability caps on text blocks unchanged.
- Gallery fix exposed at wide widths: collapsed panels leaked content/
  alt text; now hidden, vertical name label added (design intent),
  shot alt transparent.

Verified: npm run build pass; headless dark/light top+scrolled 1440,
projects page, 390 + menu open (6 links), 1024, 1920 — overflow 0,
page errors 0. Screenshots v16-*.png. Push pending (parent).
