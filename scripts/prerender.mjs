// Runs after `vite build`: writes a real HTML file for every page, plus 404.html, sitemap.xml and robots.txt.
// Google, LinkedIn, Facebook and WhatsApp previews then see each page's own text and tags without running JavaScript.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const { render } = await import(pathToFileURL(path.resolve('dist-server/entry-server.js')).href)
const { PAGES, SITE, NOT_FOUND } = await import(pathToFileURL(path.resolve('src/seo.js')).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function head(route, m) {
  const tags = [`<title>${esc(m.title)}</title>`, `<meta name="description" content="${esc(m.description)}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`, `<meta property="og:description" content="${esc(m.description)}" />`]
  if (m.noindex) tags.push('<meta name="robots" content="noindex" />')
  else tags.push(`<link rel="canonical" href="${SITE}${route}" />`, `<meta property="og:url" content="${SITE}${route}" />`,
    '<meta name="robots" content="index, follow, max-image-preview:large" />')
  return tags.join('\n    ')
}

function write(route, file, m) {
  const html = template.replace('<!--seo-head-->', head(route, m)).replace('<!--app-html-->', render(route))
  const out = path.join(dist, file)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, html)
}

for (const route of Object.keys(PAGES)) write(route, route === '/' ? 'index.html' : `${route.slice(1)}.html`, PAGES[route])
write('/this-page-does-not-exist', '404.html', NOT_FOUND)

const today = new Date().toISOString().slice(0, 10)
fs.writeFileSync(path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  Object.keys(PAGES).map((r) => `  <url><loc>${SITE}${r}</loc><lastmod>${today}</lastmod></url>`).join('\n') + '\n</urlset>\n')

// Vercel preview deployments are blocked from Google; production is open
const prod = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production'
fs.writeFileSync(path.join(dist, 'robots.txt'), prod
  ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`
  : 'User-agent: *\nDisallow: /\n')

fs.rmSync(path.resolve('dist-server'), { recursive: true, force: true })
console.log(`Pre-rendered ${Object.keys(PAGES).length} pages + 404.html, sitemap.xml, robots.txt`)
