# Kriddox single-page website

A static page for Kriddox in the same "Broadcast Arena" look as the GHMS public site ([decision](../docs/USE_CASES.md#11-decisions-made)): games, prices, booking options (coming soon), terms and conditions, and the location map.

Plain HTML + CSS: **no JavaScript, no build step, no server code**. It works on any hosting, including shared hosting (LiteSpeed, Apache, cPanel), a static host or a CDN. It is not connected to the GHMS booking system yet.

```
kriddox-site/
  index.html        the page
  styles.css        the look (colours: the design tokens with Kriddox's primary #748cd2)
  favicon.ico       tab/search icon fallback (16, 32, 48 px); must stay at the site root
  robots.txt, sitemap.xml   for search engines (update <lastmod> in sitemap.xml after content changes)
  assets/
    logo-76.png, logo-152.png   header logo (76 px, the size chosen in Brand; 152 px for sharp screens)
    logo-original.png           the uploaded logo (transparent; source for the images below)
    logo-square.png             1080 × 1080 full logo on the dark background (structured-data logo; Google result thumbnail)
    og-image.png                1200 × 630 link-preview image; the logo sits inside the centre square so square crops keep all of it
    favicon-48/96/192.png, apple-touch-icon.png   the "KD" mark on the dark background
    games/*.svg                  placeholder covers (see below)
```

## Publish
Upload the whole folder's contents (`index.html`, `styles.css`, `favicon.ico`, `robots.txt`, `sitemap.xml`, `assets/`) to your site's web root (for cPanel: `public_html/`). Open the domain: done.

Preview locally: open `index.html` in a browser, or run `python3 -m http.server 8000` in this folder and open http://localhost:8000.

## Game artwork
Each game card shows a themed placeholder until its image is added. To add or remove a game: copy or delete its `<li class="game">` line in `index.html` (and its `.cover-…` line in `styles.css`). To use real artwork, put a JPEG with the same name in `assets/games/` (exactly these names, `.jpg`); it replaces the placeholder automatically, no code change:

| Game | File |
|---|---|
| GTA VI | `assets/games/gta6.jpg` |
| EA SPORTS FC (e.g. your FC wallpaper) | `assets/games/fc.jpg` |
| Tekken 8 | `assets/games/tekken8.jpg` |
| Forza Horizon | `assets/games/forza.jpg` |

The last card, "And many more" (`assets/games/more.svg`), is a brand-coloured tile, not a game.

Cards are square: square images work best, at least 600 × 600 px so they stay sharp. Only use artwork you are allowed to use (official press kits or your own photos).

## Content sources
- **Prices and terms:** `Gaming_Pricing.docx`, the "Rs. 300 per hour (2 people)" table (1 person Rs. 200 per hour). Its heading line in the document says 1 person Rs. 180 and extra 30 minutes Rs. 90; the table (Rs. 200, + Rs. 100) is used here.
- **Map:** https://maps.app.goo.gl/XE9mH6G3C2X2XxjT8 → 27.715633, 85.346683 (keyless Google Maps embed, same as the GHMS public site).
- **Phone:** 986-0001690 (Visit section "Call" button, and `telephone` in the structured data; shown in one place only). 
- **Opening hours:** every day 09:00–20:00, from the Google Business Profile (the facts strip under the hero, the Visit section, and `openingHoursSpecification` in the structured data). If the hours change, update all three and the Business Profile together.
- **Instagram:** https://www.instagram.com/kriddox_gaming (highlighted "Follow" button in the footer, and `sameAs` in the structured data). Add other social profiles to `sameAs` too.
- A street address is not set yet; add it in the "Visit" section and the structured data.
- The footer year is written in the page (`© 2026`); update it each year.
