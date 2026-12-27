# Restyle — state as of 12:11, 27 Dec 2026

## What exists locally (NOT deployed)
- `qudurat/shell.css` (new, ~350 lines): one shared shell for every page.
  Tokens copied from the login's light theme (ground #FBF8F2 / #F1EADC, Saudi green #006C35 / #005228,
  gold #B8873B / #8A6320, card border rgba(0,108,53,.14), radii 14/20/26, shadow 0 24px 60px -20px),
  Cairo type scale, glass topbar + tabbar, cards, buttons (one primary = green gradient; ghost/soft/danger =
  secondary field with gold border; gold = accent only, dark ink on gold), inputs, chips, bars, q-card/opt,
  modal, score hero, tables, plans.
- `qudurat/index.html`: now links `shell.css?v=20261227a` after `styles.css`, and loads Cairo 400-900.
- `login.js` is the SHIPPED file, byte-identical to live (sha1 4351a70c...). Never leave a variant build here.

## Button specificity gotcha (important)
styles.css has `.btn.primary, .btn:not(.ghost):not(.soft):not(.danger) { background: var(--brand) }`
= specificity (0,4,0). Any shell rule for buttons must match or beat it, e.g.
`.btn:not(.ghost):not(.soft):not(.danger):not(.gold)` or `.btn:disabled:not(...)...`.
That rule is why a plain `.pred .btn` override silently lost.

## Verified locally
- audit-shell.js (23 routes x 2 roles, 390px): 0 pageerrors, 0 console errors, student lands on #/,
  teacher on #/teacher, role guards still redirect (teacher: plan/daily-question/referral -> teacher;
  student: upload-question -> home).
- Screenshots: /downloads/s-r3-*.png (r3 = current CSS). Home has exactly one primary (gold in the dark
  hero); pred card CTA secondary; runner's disabled "التالي" is neutral, not pale green.

## Remaining before batch 1 deploy
- Optional polish: chips inside the teacher dashboard action cluster, `.sheet` print sheet border.
- Batch 1 files to deploy together: shell.css (new), index.html (shell link + font weights).
  Batch 2 needs no new files, only the same shell already live.
