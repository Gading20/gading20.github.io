# AGENTS.md

Static, single-page personal portfolio site for "Gading Ilhams". No build tooling, no framework, no package.json, no tests.

## Project layout

- `index.html` — entire site (header, about, services, projects, contact, footer) in one file. Section links are anchor IDs: `#home`, `#about`, `#services`, `#projects`, `#contact`.
- `assets/css/style.css` — all styling; dark "code/terminal" theme with color palette + fonts in `:root` CSS variables. Fonts (Space Grotesk, Inter, JetBrains Mono) come from a Google Fonts `<link>` in `index.html`.
- `assets/js/main.js` — nav hamburger, scroll shadow, typing effect, scroll-reveal, active-link highlighting, screenshot lightbox (click a project screenshot to enlarge, click / Esc to close).
- `assets/js/i18n.js` — EN/ID language toggle (segmented `EN | ID` button in the header, `.nav-lang`). Holds the translation dictionaries and swaps text matched by `data-i18n="key"` attributes in `index.html` (`data-i18n-ph` = placeholder). Also updates `<html lang>`, `<title>`, the meta description, and restarts the Typed effect with translated strings. Choice saved in `localStorage` (`lang`); default is browser language, falling back to English.
- `assets/images/` — `2.png` (avatar), `favicon.png`.
- `ruang kosong/` — screenshots of the "Ruang Kosong" Coffee ERP & POS project, shown in the featured block of `#projects`.

## Gotchas

- No dev server, lint, or test commands. Verify changes by opening `index.html` in a browser or serving the dir statically (e.g. `python3 -m http.server`), then hard-refreshing.
- Git identity is unset (no repo-local `user.name`/`user.email`) — plain `git commit` fails with "Author identity unknown". Pass `-c user.name=… -c user.email=…` or set repo-local config first.
- Folder name `ruang kosong` contains a space — reference images URL-encoded (`ruang%20kosong/login.png`), or the path breaks.
- `main.js` relies on CDN globals `Typed` and `ScrollReveal` injected via `<script>` tags in `index.html` (typed.js and scrollreveal must load **before** `main.js`). Don't convert these to npm imports.
- Icons come from the Unicons CDN stylesheet (`uil uil-*` classes) in `index.html`'s `<head>`.
- Content is in English by default with an EN/ID toggle. English text in `index.html` is the source of truth; Indonesian lives only in `assets/js/i18n.js`. New copy needs a `data-i18n` key plus entries in **both** `en` and `id` dicts (a missing key silently leaves that node in English). The only Indonesian outside dictionaries: the meta description default (`lulusan D4 Universitas Harkat Negeri` in `index.html`) and "Universitas Harkat Negeri" in body copy.
- "Download CV" buttons link (with `download` attr) to `cv/GADINGILHAMSAPUTRA.pdf`; update that path if the CV file is replaced. Contact form inputs don't submit anywhere.
- Avoid changing the `:root` palette variables unless intentional — colors are reused throughout `style.css`.
