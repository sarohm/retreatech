# Building Entities — retreatech.com

Static Astro site, English at `/`, Hebrew at `/he/`.

- All copy: `src/content/en.ts` and `src/content/he.ts` (same shape; change both).
- Settings: `src/data/site.json` — contact email, form endpoint (e.g. Formspree), newsletter endpoint.
- Pages: `src/pages/[...lang]/` (each page builds once per language).
- Source of the copy: the "Building Entities" Claude Doc (Brief / English / עברית tabs).

`npm run dev` · `npm run build` (output in `dist/`). Deploys to GitHub Pages from `main` via `.github/workflows/deploy.yml`.
