// All site content lives here so copy and images can be edited in one place.
const I = '/images'

export const BOOKING_URL = 'https://calendar.app.google/nGyRxTWrg6ioAyaf7'
export const EMAIL = 'info@ciftron.com'
export const PHONE = '+94 70 588 8756'
export const PHONE_HREF = 'tel:+94705888756'

export const LOGO_DARK = `${I}/logo-ciftron-dark.png`
export const LOGO_LIGHT = `${I}/logo-ciftron-light.png`

export const NAV = [
  { label: 'Marketing', href: '/marketing' },
  { label: 'AI', href: '/ai' },
  { label: 'Design', href: '/design' },
  { label: 'Growth Engine', href: '/growth-engine' },
  { label: 'Results', href: '/#results' },
  { label: 'About', href: '/about' },
]

export const CALENDAR_EMBED =
  'https://calendar.google.com/calendar/appointments/schedules/AcZssZ0YoN428WO4LRYqHflIZk8VIio8oHKtRiHlmnOT1ixW_xdeEUcJM4P6Ot3HIdnO37OQA2wNS3CR?gv=true'
export const PLEXAI_URL = 'https://plexai.ca'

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
  { figure: '11.08×', label: 'Return on ad spend' },
  { figure: '3', label: 'Events marketed' },
  { figure: '1', label: 'AI product, PlexAi' },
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
    sub: 'Meta · Google · websites · automation',
    text: 'Ads that reach the right buyers, websites that turn them into leads, and automated follow-up that turns leads into sales.',
    services: ['Meta ads', 'Google ads', 'Websites and landing pages', 'Marketing automation'],
    icon: 'chart',
  },
  {
    id: 'ai',
    label: 'Core · 02',
    name: 'AI',
    sub: 'AI products · AI automations',
    text: 'We build AI products people pay for, like our own PlexAi, and AI automations that answer, qualify and follow up for you.',
    services: ['AI products and SaaS, like PlexAi', 'AI automations and agents', 'AI chat and lead qualification'],
    icon: 'spark',
  },
  {
    id: 'design',
    label: 'Core · 03',
    name: 'Design',
    sub: 'Brand · creatives · AI story videos',
    text: 'Brand identity, ad creatives and AI storytelling videos in English and Québec French, made to stop the scroll.',
    services: ['Brand identity', 'Ad creatives and social content', 'AI storytelling videos'],
    icon: 'pen',
  },
]

export const INCLUDED = [
  { title: 'Weekly reporting', text: 'Spend, leads, cost per lead and sales, every week.' },
  { title: 'One team', text: 'Strategy, ads, design, automation and AI under one roof.' },
  { title: 'Bilingual creative', text: 'English and Québec French ads, pages and emails.' },
  { title: 'CRM setup', text: 'Pipelines, reminders and calendars built for you.' },
]

const L = (x) => `${I}/logo-${x}.webp`

// Results, in the style of work.ciftron.com
export const FEATURED_RESULTS = [
  {
    logo: L('batisseur'),
    cat: 'events',
    meta: 'Client case study · Bâtisseur conference · Oct 4, 2026',
    title: 'From event leads to CAD 66,000 in revenue',
    big: [
      { figure: 'CAD 66,000', label: 'Client-reported revenue' },
      { figure: '4.73×', label: 'Return on ad spend', accent: true },
    ],
    stats: [
      ['507', 'Leads'], ['CAD 27.49', 'Cost per lead'], ['175', 'Event attendees'],
      ['34.52%', 'Lead-to-attendee rate'], ['12', 'Closed sales'], ['CAD 13,939', 'Ad spend'],
    ],
    note: 'Client-supplied results. Show-up rate assumes all 175 attendees came from the 507 leads. ROAS = revenue ÷ ad spend; it does not represent net profit.',
  },
  {
    logo: L('xperto'),
    cat: 'finance',
    meta: 'Track record · Creative lending · Meta advertising',
    title: 'Turning lending leads into closed deals',
    big: [
      { figure: 'CAD 64,000', label: 'Client-reported revenue from 8 deals' },
      { figure: '11.08×', label: 'Return on ad spend', accent: true },
    ],
    stats: [
      ['309', 'Leads'], ['CAD 18.70', 'Cost per lead'], ['8', 'Closed deals'],
      ['2.59%', 'Lead-to-close rate'], ['CAD 722.25', 'Ad spend per close'], ['CAD 5,778', 'Ad spend'],
    ],
    note: 'Based on supplied campaign data and client-reported revenue; assumes all 8 deals came from the same 309-lead cohort. ROAS does not represent net profit.',
  },
]

// Case studies shown in the Results section (figures are campaign data and client-reported outcomes)
export const CASES = [
  {
    logo: L('elev8'), brand: 'ELEV8 Event', when: 'Montréal · 2025 · Partner since Dec 2024',
    title: 'Turning event interest into ticket sales', line: '1,500+ tickets sold for a Montréal event.',
    goal: 'Sell tickets for a three-day real estate, sales and marketing event in Montréal.',
    did: 'Landing pages, marketing automation and Meta ads, in English and French.',
    hero: ['1,500+', 'Tickets sold'], stats: [['4,000+', 'Leads'], ['4.7×', 'ROAS']],
    shots: [ADS.elev8[1], ADS.elev8[4], ADS.elev8[3]],
  },
  {
    logo: L('xperto'), brand: 'Xperto', when: 'Québec · Private lending',
    title: 'Turning lending leads into closed deals', line: 'CAD 64,000 in revenue from 8 closed deals.',
    goal: 'Generate qualified private lending leads for Québec homeowners.',
    did: 'French Meta ad creatives, lead forms and follow-up.',
    hero: ['CAD 64,000', 'Client-reported revenue'], stats: [['309', 'Leads'], ['11.08×', 'ROAS']],
    shots: [ADS.lending[0], ADS.lending[2], ADS.lending[4]],
  },
  {
    logo: L('batisseur'), brand: 'Bâtisseur', when: 'Québec mini-conference · Feb 2026',
    title: 'Filling seats for a Québec conference', line: '700+ leads to fill a Québec conference.',
    goal: 'Fill the room for a Québec real estate mini-conference.',
    did: 'Meta lead generation campaigns, with $14.3K+ in ad spend managed.',
    hero: ['700+', 'Leads'], stats: [['<$20', 'Cost per lead'], ['150K+', 'Impressions']],
    shots: [ADS.batisseur[0], ADS.batisseur[2], ADS.batisseur[7]],
  },
  {
    logo: L('batisseur'), brand: 'Bâtisseur', when: 'Conference campaign · Jun 9 – Jul 8, 2026',
    title: 'Building interest with Meta lead forms', line: '225 leads from Meta lead forms.',
    goal: 'Build a list of interested attendees months before the event.',
    did: 'Meta instant lead forms, reaching 56,808 people on a $4,341 budget.',
    hero: ['225', 'Leads'], stats: [['$19.29', 'Cost per lead'], ['161,389', 'Impressions']],
    shots: [ADS.batisseur[3], ADS.batisseur[1], ADS.batisseur[4]],
  },
  {
    logo: L('batisseur'), brand: 'Bâtisseur', when: 'Investment calculator campaign',
    title: 'Turning a calculator into a lead engine', line: '88 leads from an investment calculator.',
    goal: 'Turn a real estate investment calculator into leads and booked appointments.',
    did: 'Meta ads driving to the calculator: $2,083 spend, 58,791 impressions.',
    hero: ['88', 'Leads'], stats: [['$23.67', 'Cost per lead'], ['5', 'Appointments']],
    shots: [ADS.batisseur[6], ADS.batisseur[5], ADS.batisseur[7]],
  },
]


// AI videos hosted on Google Drive (thumbnail shown, player loads on click)
export const AI_VIDEOS = [
  { id: '14N4cuiw0yfi6XbcH3QUtk40yk_rKDfzs', tag: 'Private lending', title: 'AI video ad' },
  { id: '1PGl35v4JzoYZ6V7eGnTfUYF-VL2UYVXw', tag: 'Private lending', title: 'Video ad' },
  { id: '1xaoWRei2V3mu-BAhxaD9QchF6hFMbOKR', tag: 'B-lending', title: 'AI reel' },
  { id: '1e-wYaFT3723QmTSAz3bg9D3_GGgenQJn', tag: 'B-lending', title: 'AI reel 2' },
  { id: '1Ngyt-lJ1Y_CeDX4YecAOkKxX9fOV343n', tag: 'Bâtisseur', title: 'AI story video' },
]

export const PLEXAI = {
  shot: `${I}/plexai-smart-search.webp`,
  tags: ['Product design', 'Web app development', 'AI features', 'Marketing site'],
  features: [
    { kicker: 'Smart search', title: 'Describe a property, find it', text: 'Search Québec listings in plain language instead of filters.', img: `${I}/plexai-search-results.webp` },
    { kicker: 'Deep analysis', title: 'Underwrite a deal without the spreadsheet', text: 'Financing, revenue, expenses, valuation and projections in one view, with cash flow always visible.', img: `${I}/plexai-deep-analysis.webp` },
    { kicker: 'Investment strategy', title: 'BRRRR, step by step', text: 'Buy, rehab, rent, refinance and repeat, with capital recovery made explicit.', img: `${I}/plexai-brrrr.webp` },
    { kicker: 'AI verdict', title: 'A verdict next to the numbers', text: 'What’s working, what to watch and the next move, in plain language.', img: `${I}/plexai-ai-verdict.webp` },
  ],
}

export const SITES = [
  { title: 'Serujan', kind: 'Personal brand site for a founder and podcast host', src: `${I}/serujan-site.webp`, badge: 'Personal brand' },
  { title: 'Xperto', kind: 'Video sales page for Québec mortgages', src: `${I}/site-xperto-dettes.webp`, badge: 'Sales page' },
]

export const COURSES_BUNDLE = {
  title: 'The Ciftron Growth Kit',
  text: 'Training, templates and SOPs from the systems we run for clients every day: ad creative, Meta ads, AI video and funnels that book calls.',
}

export const COURSES = [
  { title: 'Ad Creative', accent: 'Studio', sub: 'Hooks, angles and statics that sell', art: 'creative', img: `${I}/course-creative.webp` },
  { title: 'Meta Ads', accent: 'Playbook', sub: 'Launch, test and scale with less waste', art: 'meta', img: `${I}/course-meta.webp` },
  { title: 'AI Video', accent: 'Lab', sub: 'Produce ad videos without a film crew', art: 'video', img: `${I}/course-video.webp` },
  { title: 'Funnel', accent: 'Blueprint', sub: 'Pages and follow-up that turn clicks into calls', art: 'funnel', img: `${I}/course-funnel.webp` },
]

export const LANDING_PAGES = ['lp-01', 'lp-02', 'lp-03', 'lp-04', 'lp-05', 'lp-06', 'lp-07', 'lp-08', 'lp-09', 'lp-10', 'lp-11'].map((x) => `${I}/${x}.webp`)

export const CLIENT_LOGOS = [
  { name: 'ELEV8 Event', src: '/images/brand-elev8.png', h: 30 },
  { name: 'Xperto Équipe Héritage', src: '/images/brand-xperto.png', h: 38 },
  { name: 'PlexAi', src: '/images/brand-plexai.png', h: 30, word: 'PlexAi' },
  { name: 'DeFi Capital Raising', src: '/images/brand-defi.png', h: 26 },
  { name: 'Bâtisseur', src: '/images/brand-batisseur.png', h: 30 },
  { name: 'Les Architectes Hypothécaires', src: '/images/brand-architectes.png', h: 26 },
  { name: 'Forward Media Marketing', src: '/images/brand-forward-media.png', h: 30 },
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

// Ciftron Growth Engine: four connected stages
export const ENGINE = [
  { stage: 'Attract', icon: 'target', kicker: '01 · Get attention', title: 'Reach the right people', text: 'Meta and Google campaigns with creative that makes your offer clear, tested until it brings in qualified traffic.', tags: ['Meta & Google ads', 'Audience strategy', 'AI video creative'] },
  { stage: 'Convert', icon: 'cursor', kicker: '02 · Make it easy', title: 'Give every click a next step', text: 'Fast, mobile-first pages that match the ad, answer objections and make enquiring simple.', tags: ['Landing pages', 'Websites', 'Conversion tracking'] },
  { stage: 'Nurture', icon: 'loop', kicker: '03 · Keep it moving', title: 'Follow up without forgetting', text: 'New leads go straight into your CRM with email, SMS and reminders, so no enquiry goes cold.', tags: ['CRM setup', 'Email & SMS', 'AI automations'] },
  { stage: 'Improve', icon: 'chart', kicker: '04 · Learn and scale', title: 'Grow what actually works', text: 'Ad results and sales feedback in one view, so budget moves to the messages that close.', tags: ['Weekly reporting', 'Creative testing', 'Sales feedback'], hot: true },
]

export const ENGINE_STATS = [
  { figure: '5,000+', label: 'Leads generated for clients' },
  { figure: '1,500+', label: 'Event tickets sold', accent: true },
  { figure: '8', label: 'Lending deals closed' },
  { figure: '34.5%', label: 'Event show-up rate' },
]

export const INDUSTRIES = [
  { name: 'Events', text: 'Ticket sales, webinar registrations and full rooms, from first ad to doors opening.', proof: '1,500+ tickets sold for ELEV8', visual: 'events', img: `${I}/ind-events.webp`, tags: ['Conferences', 'Webinars', 'Live events'] },
  { name: 'Real estate & mortgage brokers', text: 'Bilingual Québec campaigns that turn homeowners and investors into booked calls and closed deals.', proof: '11.08× return on private lending ads', visual: 'realestate', img: `${I}/ind-realestate.webp`, tags: ['Brokers', 'Private lending', 'Real estate education'] },
  { name: 'Contractor business owners', text: 'Ads, quote funnels and follow-up for trades that want a steady flow of booked estimates.', proof: '~1,000 sign-ups for a contractor marketing webinar', visual: 'contractor', img: `${I}/ind-contractor.webp`, tags: ['Painting', 'Home services', 'Trades'] },
  { name: 'Personal branding', text: 'Websites, content and creative that make founders and experts the obvious choice in their market.', proof: 'Serujan.com, a founder and speaker brand', visual: 'personal', img: `${I}/ind-personal.webp`, tags: ['Founders', 'Speakers', 'Coaches'] },
]

export const SNAPSHOT = [
  { name: 'Bâtisseur', figure: 'CAD 66,000', label: 'from one real estate conference', img: `${I}/ai-01.webp`, chips: ['507 leads', '4.73× ROAS'] },
  { name: 'Xperto', figure: '11.08×', label: 'return on private lending ads', img: `${I}/pl-01.webp`, chips: ['309 leads', '8 deals closed'] },
  { name: 'ELEV8 Event', figure: '1,500+', label: 'tickets sold for ELEV8 2025', img: `${I}/elev8-05.webp`, chips: ['4,000+ leads', '4.7× ROAS'] },
  { name: 'PlexAi', figure: 'PlexAi', label: 'our own AI product, live in Québec', img: `${I}/plexai-landing.webp`, chips: ['Product design', 'AI web app'], top: true },
]

/* ---------------- About page ---------------- */
export const FOUNDER = {
  name: 'Jasinthan Ukaananthan',
  role: 'Founder, Ciftron',
  photo: `${I}/founder.jpg`,
  bio: [
    'Jasinthan started Ciftron to give growing businesses one team for everything between the ad and the sale. He has built more than five webinar systems, from capital raising to AI and low-ticket offers, and runs the Meta ad accounts behind them.',
    'Today he leads a team in Jaffna, Sri Lanka, that plans the campaigns, designs the creative, builds the funnels and automations, and ships AI products like PlexAi for clients in Canada and beyond.',
  ],
  stats: [
    { figure: '5+', label: 'Webinar systems built' },
    { figure: 'CAD 130K+', label: 'Client revenue' },
    { figure: '1', label: 'AI product, PlexAi' },
  ],
}

export const WHY_US = [
  { icon: 'spark', title: 'One team, no hand-offs', text: 'Strategy, ads, design, automation and AI under one roof, so nothing gets lost between agencies.' },
  { icon: 'chart', title: 'Numbers you can check', text: 'Weekly reports on spend, leads, cost per lead and sales. We talk about revenue, not likes.' },
  { icon: 'pen', title: 'English and Québec French', text: 'Ads, pages and emails written for the market you sell in, not translated as an afterthought.' },
  { icon: 'target', title: 'We build what we sell', text: 'PlexAi is our own AI product. We use the same skills on your systems that we use on ours.' },
]

// Real dated milestones from client work
export const MILESTONES = [
  { when: 'Dec 2024', title: 'ELEV8 partnership begins', text: 'Landing pages, automation and Meta ads for a Montréal sales and real estate event.' },
  { when: '2025', title: '1,500+ tickets sold for ELEV8', text: 'More than 4,000 leads and a reported 4.7× return on ad spend.' },
  { when: 'Feb 2026', title: '700+ leads for Bâtisseur', text: 'A Québec real estate mini-conference filled at under $20 per lead.' },
  { when: 'Apr 2026', title: 'Forward Media webinar funnel', text: 'About 1,000 registrations at CAD 15 each for a contractor marketing agency.' },
  { when: 'Oct 2026', title: 'CAD 66,000 from one conference', text: 'Bâtisseur conference: 507 leads, 175 attendees, 12 sales, 4.73× return.' },
  { when: 'Now', title: 'PlexAi live in Québec', text: 'Our own AI product for real estate investors, designed, built and marketed in-house.' },
]

export const FIT = {
  yes: [
    'You have an offer that already sells and want more of the right people seeing it',
    'You run events, real estate, mortgage, contracting or a personal brand',
    'You want ads, pages and follow-up working as one system',
    'You will share sales numbers so we can optimise for revenue, not clicks',
  ],
  no: [
    'You want the cheapest leads possible, whatever their quality',
    'There is no one on your side to call leads back',
    'You need results in days with no budget to test',
  ],
}

export const FAQ = [
  { q: 'Can we start with just one service?', a: 'Yes. Many clients start with ads, a landing page or automation, then add the rest once it is working. We will tell you which piece would move the needle first.' },
  { q: 'What is the Ciftron Growth Engine?', a: 'It is how we connect the four parts of growth: attracting the right people, converting them on a clear page, following up automatically, and improving based on real sales data.' },
  { q: 'Can you work with our current website or CRM?', a: 'Usually, yes. We review what you have on the first call and only rebuild what is holding you back.' },
  { q: 'How much does it cost?', a: 'It depends on scope and ad budget. After a free strategy call we send a clear proposal with a fixed monthly fee and no hidden costs.' },
  { q: 'How quickly can we launch?', a: 'Most campaigns go live within a few weeks of the strategy call, once creative, pages and tracking are approved.' },
  { q: 'Do you guarantee results?', a: 'No honest agency can guarantee results, because they depend on your offer, market and follow-up. We do guarantee clear reporting and fast changes when something is not working.' },
  { q: 'Do you work in French?', a: 'Yes. We write and run campaigns in English and Québec French.' },
]

/* ---------------- Service pages ---------------- */
export const MARKETING_PAGE = {
  hero: {
    eyebrow: 'Marketing',
    title: [{ text: 'Marketing that fills seats,', br: true }, { text: 'calendars and pipelines.', accent: true }],
    sub: 'Meta and Google ads, websites and automated follow-up, built as one system and measured in leads, bookings and sales, not likes.',
    tiles: [...n('ai'), ...n('pl'), ...n('elev8')],
    stats: [
      { figure: 'CAD 130K+', label: 'Client revenue' },
      { figure: '11.08×', label: 'Best return on ad spend' },
      { figure: '5,000+', label: 'Leads generated' },
      { figure: '1,500+', label: 'Event tickets sold' },
    ],
  },
  services: [
    { icon: 'target', tag: 'Meta', title: 'Meta ads', text: 'Facebook and Instagram campaigns that put your offer in front of the people most likely to buy.', includes: ['Audience and offer strategy', 'Ad copy and creative testing', 'Lead forms that filter out tire-kickers', 'Retargeting and ticket-sales campaigns'], proof: '11.08× return on private lending ads' },
    { icon: 'chart', tag: 'Google', title: 'Google ads', text: 'Show up when people are already searching for what you do, the highest-intent traffic there is.', includes: ['Search and local campaigns', 'Keyword and location targeting', 'Call and form tracking', 'Budget moved to what converts'] },
    { icon: 'cursor', tag: 'Web', title: 'Websites and landing pages', text: 'Fast, mobile-first pages that match the ad, answer objections and make enquiring simple.', includes: ['Event and webinar registration pages', 'Video sales pages', 'Multi-step lead forms', 'Conversion tracking'], proof: '507 leads for one conference page' },
    { icon: 'loop', tag: 'CRM', title: 'Marketing automation', text: 'Every lead lands in your CRM and gets followed up on time, without anyone having to remember.', includes: ['CRM pipelines and lead routing', 'Email and SMS follow-up', 'Reminders that lift show-up rates', 'Booked-call notifications'], proof: '34.5% of leads showed up to a live event' },
  ],
  faq: [
    { q: 'What ad budget do I need?', a: 'It depends on your market and goal. On the strategy call we look at your offer and numbers and recommend a starting budget we believe can produce a clear result.' },
    { q: 'Do you make the ad creative too?', a: 'Yes. Copy, images and AI videos are made in-house by our design team, in English and Québec French.' },
    { q: 'Can you work with my existing website and CRM?', a: 'Usually, yes. We only rebuild what is holding your results back.' },
    { q: 'How do I know it is working?', a: 'You get weekly reports on spend, leads, cost per lead and sales, and we review them with you.' },
    { q: 'How fast can we launch?', a: 'Most campaigns go live within a few weeks of the strategy call, once creative, pages and tracking are approved.' },
  ],
}

export const AI_PAGE = {
  hero: {
    eyebrow: 'AI',
    title: [{ text: 'AI that works for your business.', br: true }, { text: 'Not just a buzzword.', accent: true }],
    sub: 'We build AI products people pay for, like our own PlexAi, and AI automations that answer, qualify and follow up with your leads around the clock.',
    tiles: [`${I}/plexai-landing.webp`, `${I}/plexai-smart-search.webp`, `${I}/plexai-deep-analysis.webp`, `${I}/plexai-brrrr.webp`, `${I}/plexai-ai-verdict.webp`, `${I}/plexai-search-results.webp`, ...n('ai').slice(0, 6), `${I}/plexai-landing.webp`, `${I}/plexai-deep-analysis.webp`, `${I}/plexai-ai-verdict.webp`, `${I}/plexai-smart-search.webp`, `${I}/plexai-brrrr.webp`, `${I}/plexai-search-results.webp`],
    stats: [
      { figure: '1', label: 'AI product live, PlexAi' },
      { figure: '24/7', label: 'AI lead follow-up' },
      { figure: 'EN + FR', label: 'Bilingual AI experiences' },
      { figure: '4', label: 'Core PlexAi features' },
    ],
  },
  services: [
    { icon: 'spark', tag: 'Build', title: 'AI products and SaaS', text: 'From idea to a working product people sign up for, the same way we built PlexAi.', includes: ['Product strategy and user flows', 'UI and UX design', 'Web app development', 'AI features and a marketing site'], proof: 'PlexAi, live in Québec' },
    { icon: 'loop', tag: 'Automate', title: 'AI automations and agents', text: 'AI that takes the repetitive work off your team: qualifying leads, updating the CRM and following up.', includes: ['Lead qualification and scoring', 'CRM updates and routing', 'AI follow-up by email and SMS', 'Reports that write themselves'] },
    { icon: 'cursor', tag: 'Chat', title: 'AI chat and lead capture', text: 'An assistant on your site and social inboxes that answers questions and books calls, day or night.', includes: ['Trained on your offer and FAQs', 'Website and Messenger chat', 'Books calls into your calendar', 'Hands off to a person when needed'] },
  ],
  flow: [
    { stage: 'Capture', icon: 'target', kicker: '01 · New lead', title: 'Someone enquires', text: 'A form, ad or chat message comes in at any hour.' },
    { stage: 'Qualify', icon: 'spark', kicker: '02 · AI asks', title: 'AI asks the right questions', text: 'Budget, timing and needs, in English or French, in seconds.' },
    { stage: 'Book', icon: 'cursor', kicker: '03 · Calendar', title: 'Good fits book a call', text: 'Qualified leads pick a time straight into your calendar.' },
    { stage: 'Follow up', icon: 'loop', kicker: '04 · Always on', title: 'Nobody goes cold', text: 'Reminders and follow-ups go out until they show up or say no.', hot: true },
  ],
  faq: [
    { q: 'Do I need to be technical to use AI automations?', a: 'No. We set everything up, connect it to the tools you already use and show your team how it works.' },
    { q: 'Will the AI say the wrong thing to my customers?', a: 'We train it on your offer and FAQs, set clear limits, and hand conversations to a person when a question is outside what it should answer.' },
    { q: 'Can you build an AI product like PlexAi for us?', a: 'Yes. We take products from idea to launch: strategy, design, development, AI features and the marketing site.' },
    { q: 'Does it work in French?', a: 'Yes. We build AI experiences in English and Québec French.' },
  ],
}

export const DESIGN_PAGE = {
  hero: {
    eyebrow: 'Design',
    title: [{ text: 'Design that makes people', br: true }, { text: 'stop, trust and act.', accent: true }],
    sub: 'Brand identity, ad creatives and AI storytelling videos in English and Québec French, made for the feed and built to sell.',
    tiles: [...n('elev8'), ...n('ad'), ...n('pl')],
    stats: [
      { figure: '11+', label: 'Landing pages shipped' },
      { figure: '5', label: 'AI story videos in our reel' },
      { figure: 'EN + FR', label: 'Bilingual creative' },
      { figure: '4', label: 'Industries we design for' },
    ],
  },
  services: [
    { icon: 'pen', tag: 'Brand', title: 'Brand identity', text: 'A look and voice that makes you recognisable and trusted before anyone reads a word.', includes: ['Logo and visual identity', 'Colours, type and brand guide', 'Social and ad templates', 'Personal brand design'] },
    { icon: 'target', tag: 'Creative', title: 'Ad creatives and social content', text: 'Scroll-stopping ads and posts in English and Québec French, made to test fast on Meta.', includes: ['Static and carousel ads', 'Event and webinar campaigns', 'Monthly social content', 'Creative testing variations'], proof: '1,500+ ELEV8 tickets sold with our creative' },
    { icon: 'play', tag: 'Video', title: 'AI storytelling videos', text: 'Short videos with a hook, a story and a next step, produced with AI so you can test more angles.', includes: ['Scripts and hooks', 'AI-produced visuals and voice', 'Ad-ready edits for every format', 'Reels for organic and paid'] },
    { icon: 'cursor', tag: 'Web', title: 'Websites and landing pages', text: 'Clean, fast pages where the design guides people to one clear action.', includes: ['Business and personal brand sites', 'Landing and sales pages', 'Mobile-first layouts', 'UI design for apps'], proof: 'Serujan.com, PlexAi and Xperto' },
  ],
  faq: [
    { q: 'What are AI storytelling videos?', a: 'Short videos built around a hook, a story and a call to action, produced with AI tools for visuals and voice, then edited by our team for ads and reels.' },
    { q: 'Can you design in French?', a: 'Yes. We create in English and Québec French, written for the market rather than translated word for word.' },
    { q: 'How many ad variations do you make?', a: 'Enough to test properly. We agree the number per campaign so there are always fresh angles to compare.' },
    { q: 'Do you only design, or also run the ads?', a: 'Both. Our marketing team runs the campaigns, so the design is shaped by what actually converts.' },
  ],
}
