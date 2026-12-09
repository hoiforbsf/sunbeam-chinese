# 小光芒心靈見證 — www.sunbeamspirit.com

Static site built with Astro, search by Pagefind, deployed to GitHub Pages by `.github/workflows/deploy.yml`.
Day-to-day work: see `CLAUDE.md` (for Claude) and `docs/OWNER-GUIDE.md` (for the owner).

## Commands (Windows PowerShell or any shell)

| Command | What it does |
|---|---|
| `npm ci` | Install the exact tool versions from `package-lock.json`. |
| `npm run new-post` / `add-sermon` / `add-photos` / `remove-item` | Add or remove content (options: see the top of each file in `scripts/`, or `CLAUDE.md`). |
| `npm run check` | Build + validator (what GitHub runs before deploying). |
| `npm run upload-audio` | Upload audio that is not on R2 yet (`-- --dry-run` sends nothing). Keys in `..\.env`, never in the repo. |
| `npm run publish` / `undo-last-publish` | Summary + check; commit and push only with `-- --confirmed` after the owner says so. Undo = new revert commit. |
| `npm run prepare-content -- --overwrite` | One-time import: rebuild `src/content/items`, `src/data`, `public/old-links.json`, `public/media` from `..\work\export\chi` and `..\work\media\chi`. Erases later additions; refuses without `--overwrite`. |
| `npm run preview` (= `npm run dev`) | Local preview at http://localhost:4321; audio is served from `..\work\media\chi`. |
| `npm run build` | Build `dist/` and the search index. |
| `npm run validate` | Check `dist/` (links, media, counts, leftovers, secrets, size). Writes `reports/validate.json`. |

## Where things are

- `site.config.mjs` — site address, audio base URL (Cloudflare R2), contact email, page size.
- `src/content/items/<id>.json` — one file per article/page/sermon/gallery; `body` is clean HTML. Schema: `src/content.config.ts` (missing fields fail the build).
- `src/pages/[...path].astro` — every item at its old WordPress path; `src/components/ItemView.astro` renders it.
- Listings: `blog/`, `sermons/`, `gallery/`, `category|tag|sermons-*|gallery-category/[term]/`.
- `public/old-links.json` — old `?p=`, `?page_id=`, `?sermons=`, `?gallery=`, `?attachment_id=` links; the home page script redirects only to entries in this map.
- `public/media/` — images (WebP), PDFs, QR code. Audio is NOT in the repo (R2, key `audio/...`).
- `public/site.css` — design B 晨光 (see `..\DESIGN.md`).

## Rules

Never change the authors' words (no rewriting, no Simplified/Traditional conversion). No secrets in this repo.
For testing on `<user>.github.io/<repo>/`, set the repository variable `BASE_PATH` to `/<repo>/`; remove it for the real domain.
