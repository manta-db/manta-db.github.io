# manta-db.github.io

The website of [Manta](https://github.com/manta-db/manta), the native database workspace where coding agents work on your data and every write waits for you.

Live at **<https://manta-db.github.io>**, in English and Vietnamese.

| Page | Path | Source |
|---|---|---|
| Home | `/`, `/vi/` | `src/components/Landing.astro` |
| Features | `/features/` | `src/components/FeaturesPage.astro`, copy in `src/i18n/features.ts` |
| Databases | `/databases/` | `src/components/DatabasesPage.astro`, list in `src/i18n/databases.ts` |
| Docs | `/docs/…` | `src/content/docs/` (Starlight) |
| Blog | `/blog/` | `src/content/blog/{en,vi}/` |
| Changelog | `/changelog/` | `src/content/changelog/{en,vi}/` |

## Develop

Needs Node 22+ and pnpm (the version is pinned in `package.json`).

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static site in dist/
pnpm preview    # serve dist/
```

`astro.config.mjs` reads two optional variables: `SITE_URL` (default `https://manta-db.github.io`) and `BASE_PATH` (default `/`). The deploy workflow sets both from GitHub Pages, so the same build also works from a project repository under a sub-path.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`: install, build, then publish `dist/` to GitHub Pages. Pages is set to deploy from GitHub Actions. The workflow can also be started by hand from the Actions tab.

## Write content

**A changelog entry**: add `src/content/changelog/en/YYYY-MM-DD.md`, and the same file under `vi/` for the Vietnamese page.

```md
---
title: What this release is about
date: 2026-12-11
version: 0.1.0
---

### Added

- …
```

**A blog post**: add `src/content/blog/en/<slug>.md` (and `vi/<slug>.md`). Front matter: `title`, `description`, `date`, and optionally `author` (default `Manta maintainers`).

**Docs**: Markdown pages in `src/content/docs/docs/` (English) and `src/content/docs/vi/docs/` (Vietnamese). The sidebar order comes from `sidebar.order` in each page's front matter.

**Page copy**: the home, features and databases pages keep their words in `src/i18n/`, one object per language. A Vietnamese entry falls back to the English one wherever it spreads `...en`.

**Databases on the roadmap**: edit `soon` in `src/i18n/databases.ts`. When an engine ships, move it to `supported`.

## The app windows

The product shots are not screenshots: they are HTML replicas of the Manta window, in `src/components/mock/`, styled by `public/css/manta-mock.css` with the app's own theme tokens and labels. `public/js/manta-live.js` plays a short scripted story in each one (typing, the approval card, the pointer, diagrams drawn step by step). A window rests on its finished picture under reduced motion and on phones.

## Look and checks

The page system (tokens, layout, motion, the pause button of looping visuals) comes from the taste-skill kit, copied as plain files into `public/assets/`. Its checker can be run against a build:

```bash
node <taste-skill>/scripts/gate.mjs --start dist/index.html --root dist --kind software \
  --category "database workspace for coding agents" --primary "Download Manta"
node <taste-skill>/scripts/gate.mjs dist/index.html --root dist
```

Findings judged false are waived, with a reason, in `.taste-skill/waivers.json` (kept out of Git).

## Third-party material

- `public/assets/`: the taste-skill kit, MIT licence, see `public/assets/LICENSE`.
- `public/brand/`: engine and agent logos from Simple Icons (CC0 1.0) and LobeHub icons (MIT), see `public/brand/NOTICE.md`.
- `public/db/`: logos of databases on the roadmap from SVG Logos and Simple Icons (CC0 1.0), listed in `public/db/icons-credits.json`.
- `public/fonts/`: Geist, SIL Open Font License 1.1, see `public/fonts/Geist-OFL.txt`.

Product names and logos are trademarks of their owners. Manta is not affiliated with, sponsored by or endorsed by any of them.
