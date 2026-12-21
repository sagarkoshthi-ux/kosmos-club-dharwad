# Kosmos Club, Dharwad — website and brand

Static bilingual (English / ಕನ್ನಡ) website for Kosmos Club, Court Road, Dharwad (est. 1924), plus brand guidelines at `/brand/`.

- Pages are generated from `src/*.mjs`. Edit there, then run `node src/build.mjs` to rewrite the root `*.html` files.
- Logo files: `assets/logo/` (SVG). Styles: `assets/css/kosmos.css`. Behaviour: `assets/js/kosmos.js`.
- Before launch: set `FORM_ENDPOINT` in `assets/js/kosmos.js`, replace stand-in photos in `assets/img/`, and fill every brass "to confirm" marker.

## Hosting

The site is hosted on Vercel as a static site (no build step). To publish a change: run `node src/build.mjs`, then `vercel deploy --prod` from this folder.
