// All site content lives here so copy and images can be edited in one place.
const I = '/images'

export const BOOKING_URL = 'https://calendar.app.google/nGyRxTWrg6ioAyaf7'
export const EMAIL = 'info@ciftron.com'
export const PHONE = '+94 70 588 8756'
export const PHONE_HREF = 'tel:+94705888756'

export const LOGO_DARK = `${I}/logo-ciftron-dark.png`
export const LOGO_LIGHT = `${I}/logo-ciftron-light.png`

export const NAV = [
  { label: 'Marketing', href: '#marketing' },
  { label: 'AI', href: '#ai' },
  { label: 'Design', href: '#design' },
  { label: 'Results', href: '#results' },
  { label: 'Work', href: '#work' },
]

const n = (p) => ['01', '02', '03', '04', '05', '06', '07', '08'].map((x) => `${I}/${p}-${x}.webp`)
export const ADS = { fmm: n('ad'), batisseur: n('ai'), elev8: n('elev8'), lending: n('pl') }

// Columns of real ad creatives scrolling behind the hero
export const HERO_COLUMNS = [
  [ADS.batisseur[0], ADS.elev8[1], ADS.lending[2], ADS.fmm[0], ADS.batisseur[4], ADS.elev8[5]],
  [ADS.lending[0], ADS.batisseur[2], ADS.elev8[3], ADS.lending[4], ADS.fmm[5], ADS.batisseur[6]],
  [ADS.elev8[0], ADS.fmm[1], ADS.batisseur[1], ADS.elev8[6], ADS.lending[6], ADS.fmm[7]],
  [ADS.batisseur[3], ADS.lending[1], ADS.elev8[2], ADS.batisseur[7], ADS.lending[5], ADS.elev8[4]],
  [ADS.fmm[3], ADS.batisseur[5], ADS.lending[7], ADS.elev8[7], ADS.fmm[6], ADS.lending[3]],
]

export const HERO_STATS = [
  { figure: 'CAD 130K+', label: 'Client revenue' },
  { figure: '11.08×', label: 'Best return on ad spend' },
  { figure: '1,500+', label: 'Event tickets sold' },
  { figure: '5,000+', label: 'Leads generated' },
]

export const TICKER = [
  { amount: '+CAD 66,000', who: 'Bâtisseur Immo', where: 'Montréal · conference' },
  { amount: '11.08× ROAS', who: 'Xperto Équipe Héritage', where: 'Québec · private lending' },
  { amount: '1,500+ tickets', who: 'ELEV8 Event', where: 'Montréal · live event' },
  { amount: '~1,000 sign-ups', who: 'Forward Media Marketing', where: 'Canada · webinar' },
  { amount: '700+ leads', who: 'Bâtisseur Immo', where: 'Montréal · mini-conference' },
  { amount: '8 deals closed', who: 'Xperto Équipe Héritage', where: 'Québec · lending' },
]

export const DISCIPLINES = [
  {
    id: 'marketing',
    label: 'Core · 01',
    name: 'Marketing',
    sub: 'Meta + Google · funnels · follow-up',
    text: 'Ads that reach the right buyers, plus the funnel and follow-up that turn them into booked calls, tickets and sales.',
    services: ['Meta and Google ads', 'Webinar and event funnels', 'Email and SMS follow-up in GoHighLevel'],
    icon: 'chart',
  },
  {
    id: 'ai',
    label: 'Core · 02',
    name: 'AI',
    sub: 'AI video · automation · AI products',
    text: 'Video that ships in days, CRMs that follow up on their own, and AI products your customers pay for, like PlexAi.',
    services: ['AI video production', 'CRM and workflow automation', 'AI agents and custom AI apps'],
    icon: 'spark',
  },
  {
    id: 'design',
    label: 'Core · 03',
    name: 'Design',
    sub: 'Brand · websites · landing pages',
    text: 'Brand identity, websites and sales pages designed around one job: getting the right person to take the next step.',
    services: ['Brand identity', 'Websites and landing pages', 'Ad creative and social content'],
    icon: 'pen',
  },
]

export const INCLUDED = [
  { title: 'Weekly reporting', text: 'Spend, leads, cost per lead and sales, every week.' },
  { title: 'One team', text: 'Strategy, ads, design, automation and AI under one roof.' },
  { title: 'Bilingual creative', text: 'English and Québec French ads, pages and emails.' },
  { title: 'GoHighLevel setup', text: 'Pipelines, automations and calendars built for you.' },
]

// One real funnel: Bâtisseur conference, Oct 2026
export const FUNNEL = [
  { step: 'Leads', figure: '507', note: 'at CAD 27.49 each' },
  { step: 'Attendees', figure: '175', note: '34.5% of leads showed up' },
  { step: 'Sales', figure: '12', note: 'closed at the event' },
  { step: 'Revenue', figure: 'CAD 66K', note: '4.73× return on ad spend', hot: true },
]

export const CASES = [
  {
    big: true,
    from: 'CAD 13.9K',
    to: 'CAD 66K',
    text: 'Ad spend turned into revenue for one real estate conference: 507 leads, 175 attendees, 12 sales.',
    client: 'Bâtisseur Immo',
    place: 'Real estate education · Montréal',
    img: ADS.batisseur[5],
  },
  { figure: '11.08×', text: 'Return on ad spend. CAD 5,778 in ads brought CAD 64,000 from 8 private lending deals.', client: 'Xperto Équipe Héritage', place: 'Private lending · Québec', img: ADS.lending[3] },
  { figure: '1,500+', text: 'Tickets sold from 4,000+ leads, at a reported 4.7× return.', client: 'Serujan K.', place: 'ELEV8 Event 2025', img: ADS.elev8[4] },
  { figure: '~1,000', text: 'Webinar registrations at CAD 15 each, with 80 to 100 front-end buyers.', client: 'Lucas Jensen', place: 'Forward Media Marketing', img: ADS.fmm[0] },
  { figure: '<$20', text: 'Cost per lead across 700+ leads for a mini-conference.', client: 'Bâtisseur Immo', place: 'Feb 2026 campaign', img: ADS.batisseur[2] },
]

export const SITES = [
  { title: 'PlexAi', kind: 'AI SaaS product and marketing site', src: `${I}/plexai-landing.webp`, badge: 'AI build' },
  { title: 'Serujan.com', kind: 'Personal brand website', src: `${I}/serujan-site.webp`, badge: 'Website' },
  { title: 'Forward Media Marketing', kind: 'Webinar funnel in GoHighLevel', src: `${I}/fmm-funnel-2.webp`, badge: 'Funnel' },
  { title: 'Xperto', kind: 'Video sales page for Québec mortgages', src: `${I}/site-xperto-dettes.webp`, badge: 'Sales page' },
]

export const LANDING_PAGES = ['lp-01', 'lp-02', 'lp-03', 'lp-04', 'lp-05', 'lp-06', 'lp-07', 'lp-08', 'lp-09', 'lp-10', 'lp-11'].map((x) => `${I}/${x}.webp`)

export const CLIENT_LOGOS = [
  { name: 'ELEV8 Event', src: `${I}/logo-elev8.webp` },
  { name: 'Forward Media Marketing', src: `${I}/logo-forward-media.webp` },
  { name: 'Xperto Équipe Héritage', src: `${I}/logo-xperto.webp` },
  { name: 'DeFi Capital Raising', src: `${I}/logo-defi.webp` },
  { name: 'Les Architectes Hypothécaires', src: `${I}/logo-architectes.webp` },
  { name: 'Bâtisseur', src: `${I}/logo-batisseur.webp` },
  { name: 'Client', src: `${I}/logo-lion.webp` },
]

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
  { title: 'Book a call', text: 'We look at your numbers, your offer and where leads are slipping away, then tell you what we would fix first.' },
  { title: 'We launch', text: 'Ads, funnel, automations and creative, built and live within a few weeks.' },
  { title: 'We scale', text: 'Weekly reports. We test new angles and move budget toward whatever brings in sales.' },
]

export const CALL_GETS = [
  { title: 'Ads and funnel review', text: 'Where your ads, pages and follow-up are losing leads.' },
  { title: 'Realistic numbers', text: 'Cost per lead and sales you can expect in your market.' },
  { title: 'A 90-day plan', text: 'What we would build first, whether you hire us or not.' },
]
