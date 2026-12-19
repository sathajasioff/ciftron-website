// One place for every page's search and social tags.
// Used at build time (scripts/prerender.mjs writes them into each page's HTML)
// and in the browser (applyMeta keeps them right when people click between pages).
export const SITE = 'https://ciftron.com' // no www: the WordPress site's canonical is the bare domain

export const PAGES = {
  '/': {
    title: 'Ciftron | Marketing, AI and Design',
    description: 'Ciftron builds ads, AI systems and brands for growing businesses. Meta ads, webinar funnels, AI video, automation, websites and landing pages.',
  },
  '/about': {
    title: 'About Ciftron | Marketing, AI and Design team',
    description: 'Meet the Ciftron team: marketers, AI builders and designers helping growing businesses get more leads with ads, automation and strong brands.',
  },
  '/marketing': {
    title: 'Marketing | Meta & Google ads, websites, automation | Ciftron',
    description: 'Meta and Google ads, webinar and lead funnels, websites, landing pages and CRM automation, built and managed by Ciftron to bring you qualified leads.',
  },
  '/ai': {
    title: 'AI products and automations | Ciftron',
    description: 'AI agents, marketing automations and custom AI tools that save your team hours every week and respond to leads 24/7. Built by Ciftron.',
  },
  '/design': {
    title: 'Design | Brand, creatives and AI videos | Ciftron',
    description: 'Brand identity, ad creatives, social content and AI video production for businesses that want to look established and stand out online.',
  },
  '/growth-engine': {
    title: 'Ciftron Growth Engine | Your marketing system, built and coached',
    description: 'The Ciftron Growth Engine: a complete marketing system with ads, funnels, CRM and AI agents, built for your business and coached until it runs.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Ciftron',
    description: 'How Ciftron collects, uses and protects your personal information.',
  },
  '/terms-and-conditions': {
    title: 'Terms and Conditions | Ciftron',
    description: 'The terms that apply when you use ciftron.com and Ciftron services.',
  },
}

export const NOT_FOUND = { title: 'Page not found | Ciftron', description: 'This page has moved or no longer exists.', noindex: true }

export const metaFor = (path) => PAGES[path] || NOT_FOUND

function setTag(selector, attr, value) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement(selector.startsWith('link') ? 'link' : 'meta')
    const [, k, v] = selector.match(/\[(\w+)="([^"]+)"\]/)
    el.setAttribute(k, v)
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

let first = true
export function applyMeta(path) {
  const m = metaFor(path)
  // count page views when people click between pages (the first one is counted by meta-pixel.js)
  if (!first && window.fbq) window.fbq('track', 'PageView')
  first = false
  document.title = m.title
  setTag('meta[name="description"]', 'content', m.description)
  setTag('meta[property="og:title"]', 'content', m.title)
  setTag('meta[property="og:description"]', 'content', m.description)
  if (PAGES[path]) {
    setTag('link[rel="canonical"]', 'href', SITE + path)
    setTag('meta[property="og:url"]', 'content', SITE + path)
  }
}
