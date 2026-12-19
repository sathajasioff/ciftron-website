# Ciftron website

React + Vite site for ciftron.com. Smooth scrolling with Lenis, animations with Motion.

## Run locally
```
npm install
npm run dev
```

## Deploy
Import this repo in Vercel. It detects Vite on its own (build `npm run build`, output `dist`).
Security headers (CSP, HSTS, frame blocking) live in `vercel.json`.

## Editing content
- Copy, results, testimonials, work items: `src/data.js`
- Brand colours: top of `src/index.css`
- Images: `public/images`

## SEO and the WordPress move
- `npm run build` pre-renders every page to real HTML (`scripts/prerender.mjs`) with its own title, description, canonical and Open Graph tags, and writes `sitemap.xml`, `robots.txt` and `404.html`.
- Page titles and descriptions: `src/seo.js`. Add a new page there **and** as a `<Route>` in `src/App.jsx`.
- Old WordPress URLs are 301-redirected to the new pages in `vercel.json` (`redirects`). Unknown URLs return a real 404.
- Robots.txt blocks Vercel preview deployments and allows production.
- The Meta pixel from the WordPress site lives in `public/meta-pixel.js`.
