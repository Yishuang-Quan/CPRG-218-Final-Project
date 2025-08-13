# Pixoul Site (Assignment-Ready)

This repo contains a **minimal two-page static site** that meets the assignment requirements:

- [x] Two pages linked via a navigation menu (`index.html` ↔ `event.html`)
- [x] Responsive hero banners
- [x] Main content with embedded media (image on Home; map iframe on Event)
- [x] Google/free web font equivalent using **local fonts** you provide
- [x] Responsive accordion/collapsing menu (on both pages)
- [x] Responsive footer
- [x] Dynamic/interactive content using `addEventListener` and timers (accordion + countdown)
- [x] Accessibility (semantic landmarks, alt text, ARIA, keyboard)

## Fonts
Place your licensed font files here:

```
/assets/fonts/ChillPixels-Matrix.woff2
/assets/fonts/SourceCodeVariable.woff2
```

You can change file names in `css/styles.css` if needed.

## Event date
Change the countdown date in `event.html`:

```html
<p class="countdown" id="countdown" data-date="2025-09-20T14:00:00-06:00">...</p>
```

## Run locally
Open `index.html` in a browser. For fetch/XHR you’d need a local server, but this starter does not require fetch.

## Deploy
You can push this repo to GitHub and host on:
- GitHub Pages
- Cloudflare Pages
- Netlify
- Vercel
- Fly.io

Make sure your home page is `index.html` at the repo root.

## Git commands (if you already have a repo)
```bash
git init
git add .
git commit -m "Initial commit: Pixoul minimal site"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

## Notes
- Replace `/assets/img/hero.jpg` with your brand image.
- Update map iframe to your exact venue.
