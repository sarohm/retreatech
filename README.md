# Building Entities — retreatech.com

Static Astro site, English at `/`, Hebrew at `/he/`.

- All copy: `src/content/en.ts` and `src/content/he.ts` (same shape; change both).
- Settings: `src/data/site.json` — contact email, form endpoint (e.g. Formspree), newsletter endpoint.
- Pages: `src/pages/[...lang]/` (each page builds once per language).
- Source of the copy: the "Building Entities" Claude Doc (Brief / English / עברית tabs).

`npm run dev` · `npm run build` (output in `dist/`). Deploys to GitHub Pages from `main` via `.github/workflows/deploy.yml`.

## Visual effects (optional layer)

`src/components/Effects.astro` adds: an ASCII field behind the hero (lights up around the cursor and ripples when the entity speaks), a cursor spotlight on grid cells, scroll reveal, magnetic primary buttons and a frosted header. Motion is skipped for `prefers-reduced-motion`; mouse effects are skipped on touch screens.

To turn all of it off: set `"effects": false` in `src/data/site.json` and push.
The version before the effects is also tagged in git as `before-effects`.
