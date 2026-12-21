# Kosmos Club, Dharwad — website and brand

Static bilingual (English / ಕನ್ನಡ) website for Kosmos Club, Court Road, Dharwad (est. 1924), plus brand guidelines at `/brand/`.

- Pages are generated from `src/*.mjs`. Edit there, then run `node src/build.mjs` to rewrite the root `*.html` files.
- Logo files: `assets/logo/` (SVG). Styles: `assets/css/kosmos.css`. Behaviour: `assets/js/kosmos.js`.
- Before launch: set `FORM_ENDPOINT` in `assets/js/kosmos.js`, replace stand-in photos in `assets/img/`, and fill every brass "to confirm" marker.

## Hosting

The site is hosted on Vercel as a static site (no build step). To publish a change: run `node src/build.mjs`, then `vercel deploy --prod` from this folder.

## Enquiry form

The forms post to `/api/enquiry` (`api/enquiry.js`, a Vercel Function), which emails each enquiry to the club office through Resend. It needs two environment variables in Vercel (Production):

- `RESEND_API_KEY`: an API key from resend.com
- `ENQUIRY_TO`: the inbox that receives enquiries (comma-separate several)
- optional `ENQUIRY_FROM`: a sender on a domain verified in Resend. Without it, Resend's test sender is used, which only delivers to the email address the Resend account was opened with.

Until both are set, the function answers 503 and the form asks visitors to call the club instead. After adding them, redeploy with `vercel deploy --prod`.
