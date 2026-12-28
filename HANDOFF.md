# ملقن-composition login + shared shell stylesheet — APPROVED AND LIVE

**Status: approved by Mohamed on 28 Dec 2026, 21:36 (Africa/Cairo), deployed 21:37, verified live 21:41.**
Site: https://mi2584728-code.github.io/mustawa-app/ — cache token `?v=20261228b`.
`main` is the deployed branch. This branch now mirrors `main` for `index.html`, `login.js` and `shell.css`.

Updated 2026-12-28, 21:43 (Africa/Cairo). The previous version of this file said "not approved, not deployed" — that is no longer true.

---

## What is live right now (main)

| file | sha1 | bytes |
|---|---|---|
| index.html | `5b05cf2a1e30aab4a93abc7d8e7a62606137de5b` | 6895 |
| login.js | `a1a90808b007655203c8032bc7d1ec03d55b1a0d` | 83348 |
| shell.css | `c49bafee7dfec4088eff410908e3b39b17f46513` | 17210 |
| app.js (unchanged) | `25ce1671d69372713e0926a92f907794c7bb4fcc` | 52145 |
| landing.js (unchanged) | `53f1293a90a352a99752ff5b2cb0abe72f1856fb` | 32085 |
| views.js (unchanged) | `544c299d777bc66a1d88fec5519065eafd3067a0` | 149548 |
| styles.css (unchanged) | `5dfb233e8b65d75dd1ae7ffe86164b2d54ca88ce` | 86669 |

The deploy was one commit to `main`: `index.html`, `login.js`, `shell.css` together, every `?v=` in `index.html` set to `20261228b`. Pages published in about 45 s.

## What the login is

Built on ملقن's composition: dark green hero first (رسوخ wordmark + "اعرف وين ينقصك قبل يوم الاختبار" + the three tiles لفظي / كمي / استدلال), then the unchanged form card — role tabs, demo buttons, password meter, sign-in, Nafath demo modal. Sound and theme buttons sit inside the hero; the verse bar is at the end of the page.

- لفظي → `#/drill`, كمي → `#/drill`, استدلال → `#/placement`.

## Verified on live (28 Dec, headless Chrome at 390x844, fresh profile)

- 0 page errors, 0 console errors across 29 routes (student + teacher) and on the login page itself.
- No horizontal overflow at 390. Light and dark both render; the theme toggle works and persists.
- Both demo accounts sign in and land right: `student@rusookh.sa` → `#/`, `teacher@rusookh.sa` → `#/teacher`.
- Route guard holds: as teacher, `#/`, `#/home`, `#/mistakes`, `#/placement` all push to `#/teacher` (also after a hard reload); `#/upload-question` is allowed for teacher. As student, `#/upload-question` pushes to `#/`.
- `shell.css` applies on inner pages too (`--brand #006C35`, 14px card radius, Cairo), not only the login. The header monogram tile is gone — رسوخ alone as the mark.
- Files were confirmed three ways: the repo on `main` read through the API, the live bytes fetched with a cache-buster, and the rendered pages.

## Still open (one product decision, his)

The data splits two ways (لفظي، كمي) with eight skills. There is no استدلال section, so that tile opens the placement test. Either it becomes real question content or the tile is renamed. **Do not invent content and do not rename it without his word.**

## Deploy recipe (next time)

There is no local git credential; deploys go through the GitHub web UI in the cloud browser on a signed-in config.

1. Build the file set. Bump the `?v=` token in `index.html` (all refs) to a fresh value.
2. `github.com/mi2584728-code/mustawa-app/upload/main` — upload the changed files, set the commit summary, keep "Commit directly to the main branch", commit. (One file at a time through the file editor also works.)
3. Pages takes 2–5 minutes. Verify by hash, not by eye alone: `curl` the file with a `?cb=<random>` cache-buster and compare sha1 to the local copy. `tools github get-file-content` reads the repo copy directly (strip the trailing newline `jq -r` adds before hashing).
4. Check the live pages afterwards: login at `#/enter` at 390 light and dark, both demo accounts, the route guard.

**Do not rebuild `login.js` from `build/render_mlqn.py` for a deploy.** The script's output is 2 bytes longer than the shipped file: the shipped file ends the HTML string with `  ";` where the script emits `  \n";`. Functionally identical, different hash. Ship `login.js` as it stands in the repo.

## Rollback

Restore `index.html` and `login.js` from commit `7c1a714` (the last pre-deploy `main` tip, 27 Dec 13:04) and delete `shell.css`, then bump the token. The git history keeps those bytes, so no local copies are needed.

## Files on this branch

| path | what it is |
|---|---|
| `login.js` | The live login. Single file: `const CSS`, `const HTML`, then `login-core.js`, then a small tail (`PLATFORM_NAME`, `applyBrand()`, `startArea()`). |
| `shell.css` | The shared restyle, live now on every page (~17 KB). |
| `index.html` | Live index: `shell.css` + Cairo 400–900 + `login.js`, favicon letter ر, no monogram tile, all tokens `20261228b`. |
| `RESTYLE-NOTES.md` | How `shell.css` was built, tokens, and the button-specificity trap in `styles.css` that silently kills overrides. Its "login.js is byte-identical to live, sha1 4351a70c" line is stale — that was before the login deploy. |
| `build/render_mlqn.py` | Builds `login.js` from the three sources below. Expects them at `/workspace/...`; adjust the paths if you move them. See the rebuild warning above. |
| `build/ref.body.final.html` | Login page markup (the client's reference page, renamed to رسوخ). |
| `build/ref.css.scoped.final.css` | Login page CSS, all rules scoped under `.qlogin`. |
| `build/login-core.js` | Login behaviour: theme, sound, tabs, demo accounts, readiness meter, Nafath modal, verse rotation. |
| `build/audit-shell.js` | Route audit: 23 routes × 2 roles at 390 — page errors, where each role lands, guards. Needs `puppeteer-core` installed and `/usr/bin/google-chrome`. |

## Still a demo

Front-end only: localStorage, permissions only in the UI, class report encoded in the URL. The real Supabase schema is designed and applied; the migration has not started. Nafath is a modal, not an integration.
