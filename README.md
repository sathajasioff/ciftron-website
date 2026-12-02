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
