# Solène — concept landing page

A one-page conversion sample with a clean, feminine, elevated aesthetic. Built as a white-label piece for designers and funnel builders to show clients.

**Live:** https://brookeguiton-sample.ndik.workers.dev

**Lightweight on purpose:** plain HTML, CSS and a little vanilla JS. No build step, no dependencies — a team can edit copy and prices directly in `index.html`.

## Sections

- Announcement bar, sticky nav, hero with offer CTA and social proof
- Press strip, three benefit blocks
- "The Ritual" three-step product story
- Ingredient list ("inside / never inside")
- Results with study stats and testimonials
- Offer box with price anchor, free shipping, guarantee and payment marks
- FAQ accordion, email capture, footer with sample disclaimer

## Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

Or just open `index.html` in a browser.

## Demo behaviour

- "Start your ritual" shows a sample-only notice — checkout is not connected.
- The email form validates input and shows a success message; nothing is stored or sent.
- All links are in-page anchors. No analytics, cookies or external requests except Google Fonts.

## Files

```
index.html   markup and copy
styles.css   all styling and responsive rules
script.js    sticky header, scroll reveals, FAQ, form validation
img/         photography
```

## Deploy

The live copy is a Cloudflare Worker serving the repo as static assets.

```bash
npx wrangler deploy
```

## Notes

- Solène is a fictional brand. The page is a design sample, not a live store.
- Photography from [Unsplash](https://unsplash.com/license) (free for commercial use, no attribution required).
  - Hero: https://images.unsplash.com/photo-1793100123538-396050d9f5c1
  - Ritual: https://images.unsplash.com/photo-1573461160327-b450ce3d8e7f
  - Texture: https://images.unsplash.com/photo-1585945037805-5fd82c2e60b1
- Body copy uses illustrative study figures; replace them with real claims and substantiation before any commercial use.
