# Kriddox single-page website

A static page for Kriddox, the PS5 game zone in Chabahil, Kathmandu: hours and prices, the games, a "walk in, booking coming soon" band, questions, house rules and the map. It is published at https://www.kriddox.com (GitHub Pages, custom domain in `CNAME`).

Plain HTML and CSS with **one small script** (`assets/ps5/ps5.js`, loaded after the page, draws the 3D PS5 in the hero; the page works without it). No build step, no server code, no connection to the GHMS booking system yet.

```
index.html          the page (also holds the search data: title, description, JSON-LD)
styles.css          the whole look: tokens at the top, then the sections
robots.txt, sitemap.xml, llms.txt   for search engines and AI answer engines (update <lastmod> in sitemap.xml after content changes)
favicon.ico         must stay at the site root
CNAME               the custom domain for GitHub Pages: keep it
assets/
  logo-header.png   header and footer logo, cropped to its visible edges
  logo-square.png, og-image.png   structured-data logo and link-preview image
  favicon-48/96/192.png, apple-touch-icon.png
  games/            cover art for the game list
  ps5/              ps5.glb (the 3D model) and ps5.js (the built script)
```

## Design
A warm neighbourhood arcade at night (the Hallmark "Arcade" theme, sodium colourway): dark aubergine ground, an amber lead colour with a blue answer (the blue of the logo), Bungee for the headline and the one statement, Chivo for everything read, including the three big numbers. Hard offset shadows on buttons and a scanline texture on the game covers are the theme's declared material; the hero PS5 stands directly on the page ground with no box. Colours, fonts and sizes are tokens at the top of `styles.css`.

Rules it follows: no eyebrow labels or section numbers, labels in the body face, one filled button per page, 44 px or taller touch targets, a clearly visible focus ring, reduced motion respected, and every section readable with scripts off. Fonts come from Google Fonts (allowed by the page's security policy).

The page has no photographs of the lounge yet. When you have them, add one beside the hero and one in the visit section, and replace `assets/og-image.png` (now the logo) with a 1200 x 630 photo.

## Keeping the page true
When prices, hours, games or the phone number change, update all of: the visible text, the JSON-LD in `index.html`, the questions (their text is repeated in the JSON-LD), `llms.txt`, and the `lastmod` in `sitemap.xml`.

Search checklist for the owner: claim and verify the Google Business Profile (category "Video game arcade", same name, address, phone and hours as the page, real photos), ask every customer for a Google review, keep the same name, address and phone on Instagram, Bing Places and Apple Maps, and verify the domain in Google Search Console and Bing Webmaster Tools, submit `sitemap.xml` and request indexing of `/`.

## 3D PS5 in the hero
The hero shows a real PS5 model that sways gently (about 17 degrees either side of a near-front pose) and floats: `assets/ps5/ps5.glb` ("PS5" by rtql8d, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), from [Sketchfab](https://sketchfab.com/3d-models/ps5-d788de3735964151a3e24fd59c0f1956), 12.6k triangles, 502 kB). **The credit in the page footer is required by the licence: keep it.**

`assets/ps5/ps5.js` is a built file (Three.js with its glTF loader, 161 KB gzipped) made from `tools/ps5-3d/` in the GHMS repo (`npm install && npm run build`, then copy `dist-embed/ps5.js` here). It runs after the page has loaded, so it does not delay the first paint or search ranking; the animation pauses while the hero is off-screen or the tab is hidden.

There is **no placeholder or fallback image**: the hero's `.ps5` area stays empty until the model has loaded, then the canvas fades in. Visitors with reduced motion see one still frame; visitors with data saver on, or without WebGL, see no PS5 (the model is not downloaded for data saver). On screens 1024 px and wider the canvas covers the whole hero and the console is placed over the `.ps5` area, so it can never be clipped; on small screens the canvas fills the `.ps5` area under the text.

Settings in `tools/ps5-3d/src/embed.ts`: `POSE` and `SWAY` (angle range), `HEIGHT` (size), `FILL_HERO` and `FILL_BOX` (share of the canvas height the console fills), `SLIM` (width squeeze, 55%, because the file is wider than the real console). The page's security policy allows scripts and fetches from this site only.
