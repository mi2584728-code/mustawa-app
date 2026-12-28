# ملقن-composition login + shared shell stylesheet — APPROVED AND LIVE

**Status: approved by Mohamed on 28 Dec 2026, 21:36 (Africa/Cairo); deployed 21:37; the استدلال tile changed to the drill on his word at 23:24 and redeployed 23:25. Verified live 23:27.**
Site: https://mi2584728-code.github.io/mustawa-app/ — cache token `?v=20261228c`.
`main` is the deployed branch. This branch mirrors `main` for `index.html`, `login.js` and `shell.css`.

Updated 2026-12-28, 23:28 (Africa/Cairo).

---

## What is live right now (main)

| file | sha1 | bytes |
|---|---|---|
| index.html | `7c01b7f17aab71a1d6de165d7f7a44889a58fc73` | 6895 |
| login.js | `f20bccc1d934cddd6c89dc50361bfc7b87a31199` | 83365 |
| shell.css | `c49bafee7dfec4088eff410908e3b39b17f46513` | 17210 |
| app.js (unchanged) | `25ce1671d69372713e0926a92f907794c7bb4fcc` | 52145 |
| landing.js (unchanged) | `53f1293a90a352a99752ff5b2cb0abe72f1856fb` | 32085 |
| views.js (unchanged) | `544c299d777bc66a1d88fec5519065eafd3067a0` | 149548 |
| styles.css (unchanged) | `5dfb233e8b65d75dd1ae7ffe86164b2d54ca88ce` | 86669 |

Two deploys on `main`:

- `2bb08a3` (28 Dec 21:37) — the new login + `shell.css`, token `20261228b`.
- `ab72cea` (28 Dec 23:25) — the استدلال tile fix, token `20261228c`.

## What the login is

Built on ملقن's composition: dark green hero first (رسوخ wordmark + "اعرف وين ينقصك قبل يوم الاختبار" + the three tiles لفظي / كمي / استدلال), then the unchanged form card — role tabs, demo buttons, password meter, sign-in, Nafath demo modal. Sound and theme buttons sit inside the hero; the verse bar is at the end of the page.

**All three tiles now behave the same way: each one signs in the demo student and opens the drill screen on a real skill.**

| tile | goes to |
|---|---|
| لفظي | drill on «التناظر اللفظي» |
| كمي | drill on «الحساب» |
| استدلال | drill on «تحليل البيانات» |

The routing lives in one place: `AREA_TARGETS` near the end of `login.js` (`startArea`).

**Decision on record (28 Dec 23:24):** Mohamed said the placement test for one of three skills looked like a mistake on a landing page, so استدلال now behaves like the other two. `تحليل البيانات` was picked because it is the only existing skill that matches the tile's own note «التحليل والاستنتاج». If he ever wants a real استدلال section, that means new question content — do not invent it.

## Verified on live (28 Dec, headless Chrome at 390x844, fresh profile)

- 0 page errors, 0 console errors on the login page, on all three tile routes, and across 29 routes (student + teacher).
- No horizontal overflow at 390. Light and dark both render on the login; the theme toggle works and persists.
- The three tiles land on `#/drill` with real questions: التناظر اللفظي، الحساب، تحليل البيانات.
- Both demo accounts sign in and land right: `student@rusookh.sa` → `#/`, `teacher@rusookh.sa` → `#/teacher`.
- Route guard holds: as teacher, `#/` and `#/mistakes` push to `#/teacher` (also after a hard reload); `#/upload-question` is allowed for teacher. As student, `#/upload-question` pushes to `#/`.
- `shell.css` applies on inner pages too (`--brand #006C35`, 14px card radius, Cairo), not only the login. The header monogram tile is gone — رسوخ alone as the mark.
- Files were confirmed three ways each deploy: the repo on `main` read through the API, the live bytes fetched with a cache-buster, and the rendered pages.

Known and accepted: the app's dark theme covers the login page; inner screens (drill, dashboards) stay light. Pre-existing, not part of this work.

## Deploy recipe (next time)

There is no local git credential; deploys go through the GitHub web UI in the cloud browser on a signed-in config.

1. Build the file set. Bump every `?v=` in `index.html` to a fresh token.
2. `github.com/mi2584728-code/mustawa-app/upload/main` — upload the changed files (the upload page appends each one, so several files land in one commit), set the commit summary, keep "Commit directly to the main branch", commit. `.../upload/<branch>` works the same way for a branch with slashes.
3. Pages takes 1–5 minutes. Verify by hash, not by eye alone: `curl` the file with a `?cb=<random>` cache-buster and compare sha1 to the local copy. `tools github get-file-content` reads the repo copy directly — strip the trailing newline `jq -r` adds before hashing.
4. Check the live pages: login at `#/enter` at 390 light and dark, all three tiles, both demo accounts, the route guard. Watch for a leftover demo session in localStorage: `startArea` signs in a student, so clear it before judging what the login page looks like.

**Do not rebuild `login.js` from `build/render_mlqn.py` for a deploy.** The script's output is 2 bytes longer than the shipped file: the shipped file ends the HTML string with `  ";` where the script emits `  \n";`. Functionally identical, different hash. Edit and ship the repo file.

## Rollback

- Undo the استدلال fix only: restore `login.js` and `index.html` from `2bb08a3`, bump the token.
- Undo the whole login deploy: restore `index.html` and `login.js` from `7c1a714` (the last pre-deploy `main` tip, 27 Dec 13:04) and delete `shell.css`, then bump the token.

The git history keeps those bytes, so no local copies are needed.

## Files on this branch

| path | what it is |
|---|---|
| `login.js` | The live login. Single file: `const CSS`, `const HTML`, then `login-core.js`, then a small tail (`PLATFORM_NAME`, `applyBrand()`, `AREA_TARGETS`, `startArea()`). |
| `shell.css` | The shared restyle, live now on every page (~17 KB). |
| `index.html` | Live index: `shell.css` + Cairo 400–900 + `login.js`, favicon letter ر, no monogram tile, all tokens `20261228c`. |
| `RESTYLE-NOTES.md` | How `shell.css` was built, tokens, and the button-specificity trap in `styles.css` that silently kills overrides. Its "login.js is byte-identical to live, sha1 4351a70c" line is stale — that was before the login deploy. |
| `build/render_mlqn.py` | Builds `login.js` from the three sources below. Expects them at `/workspace/...`; adjust the paths if you move them. See the rebuild warning above. |
| `build/ref.body.final.html` | Login page markup (the client's reference page, renamed to رسوخ). |
| `build/ref.css.scoped.final.css` | Login page CSS, all rules scoped under `.qlogin`. |
| `build/login-core.js` | Login behaviour: theme, sound, tabs, demo accounts, readiness meter, Nafath modal, verse rotation. |
| `build/audit-shell.js` | Route audit: 23 routes × 2 roles at 390 — page errors, where each role lands, guards. Needs `puppeteer-core` installed and `/usr/bin/google-chrome`. |

## Still a demo

Front-end only: localStorage, permissions only in the UI, class report encoded in the URL. The real Supabase schema is designed and applied; the migration has not started. Nafath is a modal, not an integration.
