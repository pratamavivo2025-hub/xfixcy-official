# Xfixcy — Official Website

Static site: HTML, CSS, vanilla JS. Animation via GSAP 3 + ScrollTrigger, Lenis, and Motion (all from CDN). No build step.

## Structure
- `index.html` — content and sections
- `style.css` — design tokens (`:root`), layout, components
- `script.js` — loader, scroll animation, menu, cursor, magnetic buttons

## Local development
Open `index.html` in a browser, or run `npx serve .` (module scripts work best over http).

## Deploy
1. Create a GitHub repo, upload these files to the root (or `git push`).
2. Vercel → Add New → Project → import the repo.
3. Framework Preset: **Other**. No build command, output directory empty. Deploy.

## Updating content
- Text: edit `index.html`. Contact email is the `mailto:` link in `#contact`.
- Images: replace the Unsplash URLs in `<img src>`; keep `alt` text meaningful.
- Colors/fonts: change variables at the top of `style.css`.
- Q-AI link: the "Explore Q-AI" button in `#projects`.

## Images
All photos are from Pexels (free to use) and are fresh, none shared with the Q-AI site. To swap one, replace its `src` in `index.html`. If an image fails to load, the block falls back to a grid placeholder automatically.
