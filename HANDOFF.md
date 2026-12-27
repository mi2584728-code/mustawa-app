# WIP: ملقن-composition login + shared shell stylesheet (not approved, not deployed)

This branch holds work that is **built and verified locally but deliberately not live**.
`main` is the deployed branch. Nothing here may go live until Mohamed approves the login design.

Created 2026-12-27, 23:20 (Africa/Cairo).

---

## What is live right now (main)

Site: https://mi2584728-code.github.io/mustawa-app/
Cache token on the deployed index: `?v=20261227s`

Live file sha1 (verified in the browser against the served bytes, 27 Dec 13:11):

| file | sha1 | bytes |
|---|---|---|
| index.html | `2a94dcaaa26f7eac9442359ee85507f2a5ca3fd1` | 6870 |
| login.js | `1f2cf7b8ace4e285205a51b7e06b141c57d36aec` | 84894 |
| landing.js | `53f1293a90a352a99752ff5b2cb0abe72f1856fb` | 32085 |
| views.js | `544c299d777bc66a1d88fec5519065eafd3067a0` | 149548 |
| app.js | `25ce1671d69372713e0926a92f907794c7bb4fcc` | 52145 |

Live = the old login design, carrying the new name **رسوخ** (renamed 27 Dec, rename-only deploy).

---

## Files on this branch

| path | what it is | sha1 |
|---|---|---|
| `login.js` | The new login, built on ملقن's composition: dark green hero first (wordmark رسوخ + promise headline + three tiles لفظي/كمي/استدلال), then the unchanged form. 83,348 bytes. | `a1a90808b007655203c8032bc7d1ec03d55b1a0d` |
| `shell.css` | The shared restyle stylesheet (~17 KB): design tokens taken from the login light theme, Cairo type scale, button ladder, inputs, chips, cards, q-card/opt, modal. Never deployed. | `c49bafee7dfec4088eff410908e3b39b17f46513` |
| `index.html` | Deployed index + the two links the restyle needs (`shell.css?v=20261228a`, Cairo 400–900) + `login.js?v=20261228a` + favicon letter ر instead of م + the logo monogram tile removed (Mohamed's instruction: رسوخ alone as the mark). | `ac969a035676bc918a31f2fe99a1b5c51a347224` |
| `build/render_mlqn.py` | Builds `login.js` from the three sources below. Run: `python3 build/render_mlqn.py` (expects the sources at the paths it names — adjust the paths if you move them). | |
| `build/ref.body.final.html` | Login page markup (the client's reference page, renamed to رسوخ). | |
| `build/ref.css.scoped.final.css` | Login page CSS, all rules scoped under `.qlogin`. | |
| `build/login-core.js` | Login behaviour: theme, sound, tabs, demo accounts, readiness meter, Nafath modal, verse rotation. | |

`login.js` is a single file: `const CSS = "..."; const HTML = "...";` followed by `login-core.js` and a small tail that holds `PLATFORM_NAME`, `applyBrand()` and `startArea()`. Rebuild with the script, never by hand.

---

## What is verified

- No page errors at 390 or 1440, light and dark.
- Both demo accounts sign in and land where they always do: student `#/`, teacher `#/teacher`. Route guard holds (teacher is pushed back from `#/`).
- The three tiles open real screens: لفظي → drill on «التناظر اللفظي», كمي → drill on «الحساب», استدلال → the placement test (`#/placement`).
- Form untouched: tabs, demo buttons, password meter, sign-in, Nafez demo modal, theme toggle. Sound/theme buttons moved inside the hero (they used to overflow at 390). Verse bar moved to the end of the page (it used to sit fixed over the sign-in button).
- Screenshots (390 light, 390 dark, 1440 light) were sent to Mohamed on 27 Dec.

## What is left

1. **Approval.** Mohamed has not approved this login. He rejected a flat-vector figure, a still render, and an animated study scene before choosing ملقن's composition, so do not ship a redesign of it without him seeing it.
2. **One open product question for him:** the app's data splits into two sections (لفظي، كمي) and 8 skills. There is no «استدلال» section, so that tile currently opens the placement test. Either add استدلال as a real section (new question content) or rename the tile.
3. **`shell.css` has never been deployed.** It is linked only from this branch's `index.html`. If it ships, check all routes (the earlier local run: 23 routes × 2 roles, 0 page errors, student lands `#/`, teacher `#/teacher`).
4. **The login is still a demo:** localStorage, not a server; Nafath is a modal, not a real integration.

## Deploy recipe (when it is approved)

GitHub Pages builds from `main` / root. There is no local git credential; deploys are done in the GitHub web editor:
`/edit/main/<file>` → set the CodeMirror doc via `execute-js` → confirm the commit. Bump the `?v=` tokens in `index.html` on every deploy. Pages takes 2–5 minutes to publish; verify by fetching the file with a cache-buster and comparing sha1 to the local copy.
