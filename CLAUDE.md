# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running it

Static site with no build step, package manager, linter, or test suite. Open `index.html` directly, use VS Code Live Server (port 5501, set in `.vscode/settings.json`), or `python -m http.server`. Verify changes in a browser at ~1320px and 375px, in both light and dark.

User-facing copy is Korean, in the friendly `~해요` register.

## Architecture

Five pages (`home.html` = landing with popular + MBTI picks, `index.html` = my list, `community.html` = community + crew recruitment, `login.html`, `admin.html`) share one `style.css` and one `app.js`. `mbti.js` (static data, home only) loads before `app.js`. `theme.js` is loaded synchronously in `<head>`; `app.js` at the end of `<body>`.

- **Page dispatch**: `app.js` is a single IIFE that reads `document.body.dataset.page` (`landing` | `home` | `community` | `login` | `admin`) and calls `initLanding` / `initHome` / `initCommunity` + `initCrews` / `initLogin` / `initAdmin`. Note `data-page="home"` is **my list** (`index.html`), not `home.html`. Shared helpers (`modal`, `confirmBox`, `toast`, `dropdown`, `esc`, `load`/`save`) live at the top of the same IIFE.
- **No backend**: all state is `localStorage`: `bn_users`, `bn_session` (just the user id), `bn_goals_<userId>`, `bn_posts3`, `bn_crews2`, `bn_mbti`, `bn_theme`. Logged-out visitors see `SEED_GOALS` read-only; each new account starts from a copy of the seed. Auth is client-side demo only, so permission checks (`isMine`, `needLogin`) are not a security boundary.
- **Rendering**: whole lists are re-rendered with `innerHTML` template strings after every state change (`renderAll`, `renderFeed`, ...), with event delegation on the container. Cards are located afterwards by `data-id`.
- **Theme**: `theme.js` sets `html[data-theme]` (saved choice, else system preference) and injects the toggle button into `.nav__right`. Every dark rule at the end of `style.css` is scoped `:root[data-theme="dark"] …`. Colors are CSS variables; anything hard-coded to white or a light tint needs its own dark override, and blue *text* on dark must use `--blue-ink`, not `--blue`.

## Admin

A built-in `admin` account (not stored in `bn_users`; password only as a SHA-256 hash in the `ADMIN` constant of `app.js`) signs in with session value `'@admin'`, which signup rules can never produce, and `admin` is reserved at signup. `isAdmin()` gates everything: the `관리자` menu link is injected only for the admin, `admin.html` hides its whole `.page` via CSS until `initAdmin` adds `admin-ok`, and non-admins are `location.replace`d to `index.html` before anything renders. Each destructive action re-checks `isAdmin()`. **This is UI gating only**: with no server, anyone can read the source or set `bn_session` in the console, so never treat it as a security boundary or put real secrets behind it.

## Crews

`bn_crews2` holds recruitment posts (`owner`, `members[{u,nick}]`, `max` 2-6, `closed`). `readCrews`/`normCrew` clamp `max`, dedupe members and drop junk. A crew is full when `closed` or `members.length >= max` (`crewFull`). Only the host (`owner`) can close/reopen/delete; joining needs login; one user may have at most 3 open crews. Admin deletion of a user must also remove that user's crews and their membership in others (done in `initAdmin`). Seed crews have no `owner`, so no regular user can edit them.

## Rules that are easy to break

- **Every value interpolated into an `innerHTML` template goes through `esc()`**, including ids, classes and attributes, not just visible text. Stored data is normalized on read by `normGoal` / `normPost` (shape and allowed enum values only; they deliberately do **not** truncate, because the normalized copy gets saved back).
- **Length limits are enforced on the write paths**, not on read: goal title 40 / desc 80, post title 30 / intro 60, list item 40, comment 80. Add the same `.slice()` when adding a new input.
- **Never build a CSS selector from stored or URL data** (ids, `location.hash`). Find the element with `querySelectorAll(...).find(el => el.dataset.id === id)`.
- The login `next` parameter is only honored if it matches `/^[\w.-]+\.html$/`.
- **Touch targets**: interactive elements must be at least 24px tall on desktop and 44px under `@media (pointer: coarse), (max-width: 720px)`. A new clickable class has to be added to that selector list in `style.css`.
- Motion (confetti, progress transitions) must respect `prefers-reduced-motion`; `celebrate()` skips confetti in JS and the CSS block at the end also neutralizes animations.
- Unfinished progress segments are drawn as outlines and finished ones filled, so state never relies on color alone. Keep that when restyling.

## Docs in the repo

`docs/기획서.md` holds the agreed scope and priorities (P0 done; P2 items such as crews, report/auto-hide and rate limiting need a backend and are intentionally out of scope). `reports/` and `research_notes/` hold the research behind it. `README.md` documents the `localStorage` reset commands and keeps a running log of the skill work done on the project.
