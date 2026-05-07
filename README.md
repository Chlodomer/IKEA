# IKEA MARIUS Assembly Manual

An interactive, IKEA-inspired web manual for assembling the MARIUS stool.

The site turns the original four-page instruction PDF into a page-by-page web experience. Navigation is meant to feel like leafing through a printed manual: side arrows, page dots, chapter buttons, and keyboard left/right controls.

## What is included

- `index.html` - the website page
- `styles.css` - the IKEA-inspired visual styling
- `script.js` - the page navigation and content
- `manual-pages/` - manual page images used in the site
- `public/assets/` - cleaned part images used in the parts page

## Run locally

Open `index.html` in a browser, or serve the folder locally:

```bash
python3 -m http.server 4173
```

Then open:

```text
http://127.0.0.1:4173/
```

## Deploy

This repo is configured for GitHub Pages from the `main` branch root.
