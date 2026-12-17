# Firstrate – Astro + Sanity

Built from the approved prototype (NO/EN). Markup, CSS and motion JS are the prototype's, verified element-by-element (`npm run verify`).

## Run
```
npm install
npm run dev          # http://localhost:4321  (NO at /, EN at /en/)
npm run build        # static site in dist/
npm run verify       # compares dist/ with scripts/prototype/*.html
```
Without Sanity credentials the site reads `src/data/seed.json` (content extracted from the prototype, same shape as the Sanity documents).

## Connect Sanity
1. Create a project at sanity.io/manage, copy the project ID into `.env` (see `.env.example`) as `SANITY_PROJECT_ID` and `SANITY_STUDIO_PROJECT_ID`.
2. Create an Editor token → `SANITY_WRITE_TOKEN`, then `npm run seed:import` (uploads images and all content).
3. `npm run studio` → http://localhost:3333 to edit. The site now reads Sanity (`SANITY_PROJECT_ID` set); rebuild/redeploy on publish (webhook).

## Structure
- `studio/` Sanity Studio and schemas (all text is Norwegian/English side by side)
- `src/components/*.astro` one template per page type; `src/layouts/Base.astro` header, menu, footer, cookie banner, SEO tags
- `public/assets` prototype CSS, JS and images
- Redirects from current firstrate.no URLs: `astro.config.mjs`
