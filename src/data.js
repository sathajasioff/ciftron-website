// All site content lives here so copy and images can be edited in one place.
const W = '/images'

export const BOOKING_URL = 'https://calendar.app.google/nGyRxTWrg6ioAyaf7'
export const EMAIL = 'info@ciftron.com'
export const PHONE = '+94 70 588 8756'
export const PHONE_HREF = 'tel:+94705888756'

export const LOGO_DARK = '/images/logo-ciftron-dark.png'
export const LOGO_LIGHT = '/images/logo-ciftron-light.png'

export const NAV = [
  { label: 'Marketing', href: '#marketing' },
  { label: 'AI', href: '#ai' },
  { label: 'Design', href: '#design' },
  { label: 'Work', href: '#work' },
  { label: 'Results', href: '#results' },
]

export const DISCIPLINES = [
  {
    id: 'marketing',
    name: 'Marketing',
    color: 'var(--teal)',
    short: 'Meta and Google ads, webinar funnels and the follow-up that turns leads into sales.',
    images: [`${W}/ad-01.webp`, `${W}/fmm-funnel-1.webp`, `${W}/lp-09.webp`],
    long: 'We plan, run and report on paid campaigns, then build the funnel and follow-up behind them so every lead gets a call, an email and a reason to buy.',
    services: [
      'Meta and Google ads',
      'Webinar and event funnels',
      'Lead generation systems',
      'Social media management',
      'Email and SMS follow-up in GoHighLevel',
    ],
    proof: { figure: '1,500+', text: 'tickets sold for ELEV8 2025' },
    cta: 'Book a marketing call',
  },
  {
    id: 'ai',
    name: 'AI',
    color: 'var(--navy)',
    short: 'AI video, automated CRMs and custom AI products like PlexAi.',
    images: [`${W}/plexai-deep-analysis.webp`, `${W}/plexai-ai-verdict.webp`, `${W}/plexai-smart-search.webp`],
    long: 'We use AI where it saves you time or makes you money: video that ships in days, CRMs that follow up on their own, and products your customers pay for.',
    services: [
      'AI video production',
      'AI marketing systems',
      'CRM and workflow automation',
      'AI agents and chat assistants',
      'Custom AI SaaS builds',
    ],
    proof: { figure: 'PlexAi', text: 'an AI real estate analysis app we designed and built' },
    cta: 'Book an AI call',
  },
  {
    id: 'design',
    name: 'Design',
    color: 'var(--mint)',
    short: 'Brands, websites and landing pages built to convert.',
    images: [`${W}/serujan-site.webp`, `${W}/site-xperto-achat.webp`, `${W}/lp-01.webp`],
    long: 'Brand identity, websites and sales pages designed around one job: getting the right person to take the next step.',
    services: [
      'Brand identity',
      'Websites',
      'Landing and sales pages',
      'UI and UX for apps',
      'Social content and ad creative',
    ],
    proof: { figure: '11+', text: 'landing pages shipped for real estate, finance and events' },
    cta: 'Book a design call',
  },
]

export const CLIENT_LOGOS = [
  { name: 'ELEV8 Event', src: `${W}/logo-elev8.webp` },
  { name: 'Forward Media Marketing', src: `${W}/logo-forward-media.webp` },
  { name: 'Xperto Équipe Héritage', src: `${W}/logo-xperto.webp` },
  { name: 'DeFi Capital Raising', src: `${W}/logo-defi.webp` },
  { name: 'Les Architectes Hypothécaires', src: `${W}/logo-architectes.webp` },
  { name: 'Bâtisseur', src: `${W}/logo-batisseur.webp` },
  { name: 'Client', src: `${W}/logo-lion.webp` },
]

export const RESULTS = [
  { figure: 'CAD 66,000', what: 'in revenue from one conference, at 4.73× return on ad spend', client: 'Bâtisseur Immo', detail: '507 leads at CAD 27.49 each, 175 attendees, 12 sales' },
  { figure: '11.08×', what: 'return on ad spend, with 8 private lending deals closed', client: 'Xperto Équipe Héritage', detail: 'CAD 64,000 revenue from CAD 5,778 in ads' },
  { figure: '1,500+', what: 'tickets sold, from more than 4,000 leads', client: 'ELEV8 Event 2025', detail: '4.7× reported return on ad spend' },
  { figure: '~1,000', what: 'webinar registrations at CAD 15 each', client: 'Forward Media Marketing', detail: '80 to 100 front-end buyers' },
]

export const WORK = [
  { title: 'PlexAi', kind: 'AI SaaS product and marketing site', src: `${W}/plexai-landing.webp`, tag: 'ai' },
  { title: 'Serujan.com', kind: 'Personal brand website', src: `${W}/serujan-site.webp`, tag: 'design' },
  { title: 'Forward Media Marketing', kind: 'Webinar funnel in GoHighLevel', src: `${W}/fmm-funnel-2.webp`, tag: 'marketing' },
  { title: 'Xperto', kind: 'Video sales page for Québec mortgages', src: `${W}/site-xperto-dettes.webp`, tag: 'marketing' },
  { title: 'Real estate event', kind: 'Landing page', src: `${W}/lp-03.webp`, tag: 'design' },
  { title: 'Finance offer', kind: 'Landing page', src: `${W}/lp-05.webp`, tag: 'design' },
]

export const MORE_PAGES = ['lp-02', 'lp-04', 'lp-06', 'lp-07', 'lp-08', 'lp-10', 'lp-11'].map((n) => `${W}/${n}.webp`)

export const TESTIMONIALS = [
  {
    quote: 'Ciftron didn’t just market Elev8, they sold it out. Their social and paid strategy had us trending before doors even opened, and ticket sales blew past projections in the final week.',
    name: 'Serujan K.',
    role: 'Founder, ELEV8 Event',
  },
  {
    quote: 'This is perfect, let’s get it transferred over. Great work guys!',
    name: 'Lucas Jensen',
    role: 'CEO, Forward Media Marketing',
  },
]

export const STEPS = [
  { title: 'Discovery call', text: 'We look at your numbers, your offer and where leads are slipping away, then tell you what we would fix first.' },
  { title: 'Build', text: 'We set up the ads, funnel, automations and creative. Most launches go live within a few weeks.' },
  { title: 'Scale', text: 'You get weekly reports. We test new angles and move budget toward whatever is bringing in sales.' },
]
