import { useEffect, useRef, useState } from 'react'
import { SplitHeading, Reveal, Eyebrow, Icon } from '../components/Motion'
import { Faq } from '../components/PageParts'
import { Results } from '../components/Sections'
import { BOOKING_URL, FOUNDER } from '../data'
import '../growth-engine.css'

/* ---------------------------------------------------------------
   Fill these in when ready. While empty, the page reads naturally
   without them (no placeholder text is ever shown).
---------------------------------------------------------------- */
const GE = {
  price: '',                 // e.g. 'LKR 45,000' or '$297'
  spots: null,               // e.g. 10
  videoDriveId: '',          // Google Drive file id of the 5–10 min video
  joinUrl: BOOKING_URL,      // swap for a checkout / application link
  callUrl: BOOKING_URL,
}

const ext = { target: '_blank', rel: 'noopener noreferrer' }

function JoinBlock({ label = 'Join Ciftron Growth Engine', founding = true, link = 'Have questions first? Book a discovery call.' }) {
  return (
    <div className="ge-join">
      <a className="btn btn-grad btn-lg" href={GE.joinUrl} {...ext}>{label} <Icon name="arrow" /></a>
      <p className="ge-price">
        {GE.price ? <><strong>{GE.price}/month</strong>{founding && ' · Founding pilot pricing'}</> : 'Founding pilot pricing for early members'}
      </p>
      <a className="ge-textlink" href={GE.callUrl} {...ext}>{link}</a>
    </div>
  )
}

/* 1. Hero */
function GeHero() {
  const [play, setPlay] = useState(false)
  return (
    <section className="ge-hero" aria-label="Ciftron Growth Engine">
      <div className="container ge-hero-grid">
        <div>
          <Reveal className="ge-pill"><span className="live-dot" aria-hidden="true" />Ciftron Growth Engine: Founding Pilot now open</Reveal>
          <SplitHeading as="h1" immediate className="ge-h1" parts={['Get your own marketing system, built and coached by Ciftron.']} />
          <Reveal as="p" className="ge-not" delay={0.25}>Not just another agency.</Reveal>
          <Reveal as="p" className="ge-sub" delay={0.3}>
            Your AI agents, funnels, follow-up and ads, all built on the method we use for our clients, with a Ciftron strategist reviewing your progress every week.
          </Reveal>
          <Reveal delay={0.35}><JoinBlock /></Reveal>
        </div>
        <Reveal className="ge-video" delay={0.2}>
          <div className="ge-video-bar" aria-hidden="true"><i /><i /><i /><span>growth-engine / intro</span></div>
          <div className="ge-video-frame">
            {GE.videoDriveId && play ? (
              <iframe src={`https://drive.google.com/file/d/${GE.videoDriveId}/preview`} title="Ciftron Growth Engine intro video" allow="autoplay; fullscreen" allowFullScreen />
            ) : (
              <button type="button" className="ge-video-poster" onClick={() => GE.videoDriveId && setPlay(true)} disabled={!GE.videoDriveId} aria-label={GE.videoDriveId ? 'Play the intro video' : 'Intro video coming soon'}>
                <img src={FOUNDER.photo} alt="" />
                <span className="ge-play" aria-hidden="true"><Icon name="play" /></span>
                <span className="ge-video-cap">
                  <strong>Jasinthan explains the system</strong>
                  <span>{GE.videoDriveId ? 'The problem, the system and the offer' : 'Intro video coming soon'}</span>
                </span>
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* 2–3. Is this for you + invitation */
const WHO = ['realtor', 'mortgage broker', 'contractor', 'clinic owner', 'event host', 'coach']

function ForYou() {
  return (
    <section className="ge-foryou light" aria-label="Is this for you?">
      <div className="container ge-foryou-grid">
        <SplitHeading className="h2" parts={['Is Ciftron Growth Engine', { text: 'for you?', accent: true }]} />
        <div className="ge-foryou-body">
          <Reveal as="p">You run a business that sells a real service or a high-value product. Maybe you’re a…</Reveal>
          <Reveal as="ul" className="ge-who">{WHO.map((w) => <li key={w}>{w}</li>)}</Reveal>
          <Reveal as="p">You’ve tried marketing. You’ve boosted posts, hired a freelancer, maybe run a few ads. Some leads came in. Most went nowhere. And every month it feels like you’re starting from zero again.</Reveal>
          <Reveal as="p" className="ge-strong">You don’t need more tools. You need someone to show you the system, help you build it, and check your work until it runs.</Reveal>
        </div>
      </div>
      <Reveal className="container ge-invite">
        <p>If that sounds like you, keep reading. <span className="grad-deep">This was built for you.</span></p>
      </Reveal>
    </section>
  )
}

/* 4. Founder letter */
const PIECES = [
  'A Facebook page that posts when someone remembers',
  'Ads that were boosted, not built',
  'A website with no clear next step',
  'Leads sitting in a spreadsheet or a WhatsApp chat',
  'No follow-up after the first message',
]

function Letter() {
  return (
    <section className="ge-letter light" aria-label="A note from Jasinthan">
      <div className="container ge-letter-grid">
        <aside className="ge-letter-side">
          <Reveal className="ge-author">
            <img src={FOUNDER.photo} alt={FOUNDER.name} loading="lazy" />
            <div><strong>Jasinthan Ukaananthan</strong><span>Founder, Ciftron</span></div>
          </Reveal>
        </aside>
        <article className="ge-paper">
          <Eyebrow>A note from Jasinthan</Eyebrow>
          <p className="ge-hi">Hi, I’m Jasinthan, founder of Ciftron.</p>
          <p>My team and I build marketing systems for businesses: Meta ads, webinar funnels, landing pages, email and WhatsApp follow-up, and CRM automations. We’ve built 5+ webinar systems, from capital raising to low-ticket offers, plus lead generation funnels for real estate, mortgage, contractor and event businesses.</p>
          <p>Every time we start with a new client, I see the same thing. The business is good. The owner works hard. But their marketing is a collection of random pieces:</p>
          <ul className="ge-pieces">
            {PIECES.map((p, i) => <li key={p} style={{ '--r': `${[-1.5, 1, -0.5, 1.5, -1][i]}deg` }}>{p}</li>)}
          </ul>
          <h3 className="ge-pull">The problem isn’t effort. It’s the missing system.</h3>
          <p>When we fix this for clients, the change doesn’t come from one clever ad. It comes from connecting the pieces: knowing exactly who the buyer is, giving them an offer worth responding to, catching them in a funnel, and following up until they book.</p>
          <h3 className="ge-pull">Most owners can’t afford to have an agency do all of it forever.</h3>
          <p>And honestly, they shouldn’t have to. So I asked a different question: what if I gave business owners the same system my team uses, plus the AI tools to run it, plus my eyes on it every week?</p>
          <p className="ge-sign">That’s Ciftron Growth Engine.</p>
        </article>
      </div>
    </section>
  )
}

/* 5. Big idea */
const LAYERS = [
  { k: 'Ciftron strategist', t: 'keeps you accountable' },
  { k: 'Ciftron Growth Method', t: 'keeps it on track' },
  { k: 'Your AI agents', t: 'do the heavy lifting' },
]

function BigIdea() {
  return (
    <section className="ge-idea" aria-label="AI made content cheap. Systems are still rare.">
      <div className="container ge-idea-grid">
        <div>
          <h2 className="ge-idea-h">
            <Reveal as="span" className="ge-cheap">AI made content cheap.</Reveal>
            <Reveal as="span" className="grad-text" delay={0.15}>Systems are still rare.</Reveal>
          </h2>
          <Reveal as="p" className="ge-idea-p">Anyone can ask ChatGPT for ten ad ideas. That’s why so many ads now look the same.</Reveal>
          <Reveal as="p" className="ge-idea-p">What AI can’t give you on its own is context: who your buyers really are, what objections stop them, which offers have worked in your industry, and what to do when an ad stops performing.</Reveal>
          <Reveal as="p" className="ge-idea-p">That context is what we’ve built up through our client work. We’ve turned it into a library of real campaigns, call notes, SOPs and templates, and connected it to AI agents that know your business.</Reveal>
        </div>
        <Reveal className="ge-stack" delay={0.1} aria-label="The AI does the heavy lifting. The method keeps it on track. We keep you accountable.">
          {LAYERS.map((l, i) => (
            <div key={l.k} className="ge-layer" style={{ '--i': i }}>
              <strong>{l.k}</strong><span>{l.t}</span>
            </div>
          ))}
          <p className="ge-stack-foot">The result is marketing that builds over time, instead of starting from scratch every month.</p>
        </Reveal>
      </div>
    </section>
  )
}

/* 6–7. Offer */
const METHOD = ['Research', 'Offer', 'Creative', 'Funnel', 'Follow-up', 'Optimise']

function Offer() {
  return (
    <section className="ge-offer" aria-label="What you get">
      <div className="container">
        <div className="ge-offer-head">
          <SplitHeading className="h2" parts={['What would change if you had a marketing team, a playbook and a strategist', { text: 'for one monthly fee?', accent: true }]} />
          <Reveal as="p" className="section-aside">Here’s everything inside Ciftron Growth Engine.</Reveal>
        </div>

        <div className="ge-bento">
          <Reveal as="article" className="ge-box ge-box--agents">
            <div className="ge-box-text">
              <h3>Your Growth Engine AI agents</h3>
              <p>Specialist agents for research, offers, hooks and scripts, ad copy, and email and WhatsApp follow-up. Each one reads your brand profile, your offer and your audience, and draws on Ciftron’s library of real campaigns before it answers. Every idea you approve is saved to your concepts board, from idea to live ad.</p>
            </div>
            <img className="ge-box-img" src="/images/ge-agents.webp" alt="" loading="lazy" decoding="async" />
          </Reveal>

          <Reveal as="article" className="ge-box ge-box--call" delay={0.05}>
            <img className="ge-box-img" src="/images/ge-call.webp" alt="" loading="lazy" decoding="async" />
            <h3>A weekly call with a Ciftron strategist</h3>
            <p>Every week we review your numbers, your ads and your funnel together. You’ll leave each call knowing exactly what to fix, what to test and what to scale.</p>
            <ul className="ge-agenda" aria-label="Each call">
              {['Fix', 'Test', 'Scale'].map((x) => <li key={x}><span className="tick"><Icon name="check" /></span>{x}</li>)}
            </ul>
            <p className="ge-plus">Plus group strategy calls and live “Growth Makeover” audits of real ad accounts and funnels.</p>
          </Reveal>

          <Reveal as="article" className="ge-box ge-box--method">
            <img className="ge-box-img" src="/images/ge-method.webp" alt="" loading="lazy" decoding="async" />
            <h3>The Ciftron Growth Method, SOPs and templates</h3>
            <p>Our six-step method with the same SOPs, templates and checklists our own team uses for clients.</p>
            <ol className="ge-method">{METHOD.map((m) => <li key={m}>{m}</li>)}</ol>
          </Reveal>

          <Reveal as="article" className="ge-box ge-box--setup" delay={0.05}>
            <img className="ge-box-img" src="/images/ge-setup.webp" alt="" loading="lazy" decoding="async" />
            <h3>Done-for-you setup</h3>
            <p>We set up your CRM, funnel and follow-up automations from our tested templates, so you start with a working system, not a blank page.</p>
            <ul className="ge-setup">{['CRM', 'Funnel', 'Follow-up automations'].map((x) => <li key={x}><span className="tick"><Icon name="check" /></span>{x}</li>)}</ul>
          </Reveal>

          <Reveal as="article" className="ge-box ge-box--slack" delay={0.1}>
            <img className="ge-box-img" src="/images/ge-slack.webp" alt="" loading="lazy" decoding="async" />
            <h3>A private Slack channel</h3>
            <p>Your own Slack channel with our team. Send questions, screenshots or quick screen recordings between calls, and get answers without waiting for the next call.</p>
          </Reveal>
        </div>

        <Reveal className="ge-cta-row">
          <JoinBlock founding={false} link="Or book a discovery call first." />
        </Reveal>
      </div>
    </section>
  )
}

/* 9. Where the method comes from */
const ORIGINS = [
  { t: 'Webinar systems', d: '5+ webinar funnels built, including capital raising, AI and low-ticket offers.' },
  { t: 'Lead generation', d: 'Meta ad campaigns and funnels for real estate, mortgage and private lending offers, in English and French.' },
  { t: 'Automation', d: 'CRMs, email and WhatsApp sequences, and follow-up workflows that keep leads moving.' },
]

function Origins() {
  return (
    <section className="ge-origins light" aria-label="Built from real client work">
      <div className="container">
        <div className="section-head">
          <SplitHeading className="h2" parts={['Built from real client work,', { text: 'not theory.', accent: true }]} />
          <Reveal as="p" className="section-aside">Ciftron Growth Engine isn’t something we invented for this page. It’s the process we use every day.</Reveal>
        </div>
        <div className="ge-origin-grid">
          {ORIGINS.map((o, i) => (
            <Reveal as="article" key={o.t} delay={i * 0.06} className="ge-origin">
              <h3>{o.t}</h3><p>{o.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* 10. Industries */
const MARKETS = [
  { t: 'Real estate and property', d: 'Realtors, real estate trainers, developers, investors' },
  { t: 'Finance', d: 'Mortgage brokers, private lenders' },
  { t: 'Home services', d: 'Contractors, roofers, painters, landscapers, plumbers' },
  { t: 'Events and education', d: 'Event hosts, coaches, course creators, webinars' },
  { t: 'Local services', d: 'Clinics, med spas, salons, tuition classes' },
  { t: 'Personal brands', d: 'Founders and experts building an audience' },
]

function Markets() {
  return (
    <section className="ge-markets" aria-label="Who it is built for">
      <div className="container">
        <SplitHeading className="h2" parts={['Ciftron Growth Engine is', { text: 'built for businesses like:', accent: true }]} />
        <ul className="ge-market-grid">
          {MARKETS.map((m, i) => (
            <Reveal as="li" key={m.t} delay={i * 0.04}><strong>{m.t}</strong><span>{m.d}</span></Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* 11b. Behind the scenes */
const BTS = [
  { src: '/images/bts-speaker-feedback.webp', w: 945, h: 1370, cap: 'Client feedback on an event speaker creative', col: 0 },
  { src: '/images/bts-slack-approval.webp', w: 1170, h: 540, cap: 'A funnel signed off by the client in Slack', col: 0 },
  { src: '/images/bts-slide-deck.webp', w: 1200, h: 676, cap: 'Building a client\'s webinar slide deck', col: 0 },
  { src: '/images/bts-client-message.webp', w: 820, h: 370, cap: 'A client after their project wrapped', col: 0 },
  { src: '/images/bts-team-call.webp', w: 1200, h: 650, cap: 'Weekly call with the team and a client', col: 1 },
  { src: '/images/bts-creative-review.webp', w: 1055, h: 840, cap: 'Reviewing an AI video ad concept with a client', col: 1 },
  { src: '/images/bts-onboarding-call.webp', w: 1200, h: 1010, cap: 'Live onboarding call: setting up a client\'s channels', col: 1 },
  { src: '/images/bts-event-review.webp', w: 1200, h: 443, cap: 'Walking a client through event creatives and follow-up emails', col: 1 },
  { src: '/images/bts-slack-feedback.webp', w: 1170, h: 1583, cap: 'Client feedback in a shared Slack channel', col: 2 },
  { src: '/images/bts-challenge-funnel.webp', w: 1197, h: 552, cap: 'A 3-day challenge funnel we built, in preview', col: 2 },
  { src: '/images/bts-calendar.webp', w: 1200, h: 700, cap: 'A planned week: standups, client work and focus time', col: 2 },
  { src: '/images/bts-meta.webp', w: 1200, h: 435, cap: 'Live Meta Ads Manager reporting', col: 2 },
]

function BehindScenes() {
  const [open, setOpen] = useState(null)
  useEffect(() => {
    if (open === null) return
    const onKey = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  return (
    <section className="ge-bts" aria-label="Behind the scenes">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>Behind the scenes</Eyebrow>
            <SplitHeading className="h2" parts={['This is how we work', { text: 'with clients, every week.', accent: true }]} />
          </div>
          <Reveal as="p" className="section-aside">Real calls, messages and dashboards. Names, team faces and private details are hidden.</Reveal>
        </div>
        <div className="ge-bts-grid">
          {[0, 1, 2].map((c) => (
            <div key={c} className="ge-bts-col">
              {BTS.map((b, i) => b.col !== c ? null : (
                <Reveal as="figure" key={b.src} delay={c * 0.06} className="ge-shot">
                  <button type="button" onClick={() => setOpen(i)} aria-label={`Enlarge: ${b.cap}`}>
                    <img src={b.src} alt={b.cap} width={b.w} height={b.h} loading="lazy" decoding="async" />
                  </button>
                  <figcaption>{b.cap}</figcaption>
                </Reveal>
              ))}
            </div>
          ))}
        </div>
      </div>
      {open !== null && (
        <div className="ge-lightbox" role="dialog" aria-modal="true" aria-label={BTS[open].cap} onClick={() => setOpen(null)}>
          <img src={BTS[open].src} alt={BTS[open].cap} />
          <p>{BTS[open].cap}</p>
          <button type="button" className="ge-lightbox-x" aria-label="Close" onClick={() => setOpen(null)}>×</button>
        </div>
      )}
    </section>
  )
}

/* 12. Founding spots */
const PERKS = [
  'Pilot pricing locked for as long as you stay',
  'A weekly call with me or my team',
  'Done-for-you CRM, funnel and follow-up setup',
  'Your Growth Engine AI agents and the Ciftron Growth Method',
  'A private Slack channel with our team',
]

function Founding() {
  return (
    <section className="ge-founding" id="contact" aria-label="Founding pilot spots">
      <div className="container">
        <Reveal className="ge-found-card">
          <div className="ge-found-pitch">
            <p className="ge-found-status"><span className="live-dot" aria-hidden="true" />Founding pilot · now open</p>
            <SplitHeading className="h2" parts={['Founding pilot spots', { text: 'are limited.', accent: true }]} />
            <p>Every client gets a weekly call with me or my team, so we can only take {GE.spots ? <strong>{GE.spots} founding members</strong> : 'a small number of founding members'} right now.</p>
            <p>Founding members keep pilot pricing for as long as they stay. When the pilot closes, the price goes up for new members.</p>
            <p className="ge-found-sign">Jasinthan, founder of Ciftron</p>
          </div>
          <div className="ge-found-offer">
            {GE.spots ? <p className="ge-spots"><span>{GE.spots}</span>founding spots</p> : null}
            <p className="ge-found-offer-title">What founding members get</p>
            <ul className="ge-perks">
              {PERKS.map((p) => <li key={p}><span className="tick"><Icon name="check" /></span>{p}</li>)}
            </ul>
            {GE.price ? <p className="ge-found-price"><strong>{GE.price}</strong>/month · founding price</p> : null}
            <a className="btn btn-grad btn-lg btn-block" href={GE.joinUrl} {...ext}>Claim a founding spot <Icon name="arrow" /></a>
            <a className="ge-textlink" href={GE.callUrl} {...ext}>Not sure yet? Book a discovery call</a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* 13. FAQ */
const FAQ = [
  { q: 'Is this a course?', a: 'No. There’s training inside, but the core is your AI agents, a done-for-you setup, and a weekly call where we review your real numbers together.' },
  { q: 'What does the weekly call cover?', a: 'Your ads, funnel, leads and follow-up. We look at what’s working, what’s not, and agree on next week’s actions.' },
  { q: 'Do I need marketing experience?', a: 'No. The method takes you step by step, and we check your work.' },
  { q: 'Does the AI post or run ads without me?', a: 'No. Every ad, email and page is reviewed and approved before it goes live.' },
  { q: 'Is ad spend included?', a: 'No. Your ad budget is paid directly to Meta from your own ad account.' },
  { q: 'What if my industry isn’t listed?', a: 'If you sell a service or a high-value product and can take on more customers, book a discovery call and we’ll tell you honestly whether it fits.' },
]

/* Sticky join bar once the hero is out of view */
function StickyJoin({ watch }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const el = watch.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [watch])
  return (
    <div className={`ge-sticky ${show ? 'is-on' : ''}`} aria-hidden={!show}>
      <span>Ciftron Growth Engine{GE.price ? ` · ${GE.price}/month` : ' · Founding pilot'}</span>
      <a className="btn btn-grad btn-sm" href={GE.joinUrl} {...ext} tabIndex={show ? 0 : -1}>Join now <Icon name="arrow" /></a>
    </div>
  )
}

export default function GrowthEnginePage() {
  const heroRef = useRef(null)
  return (
    <div className="ge">
      <div ref={heroRef}><GeHero /></div>
      <ForYou />
      <Letter />
      <BigIdea />
      <Offer />
      <Origins />
      <Markets />
      <Results />
      <BehindScenes />
      <Founding />
      <Faq items={FAQ} />
      <section className="ge-final" aria-label="Join">
        <div className="container"><JoinBlock link="Book a discovery call" /></div>
      </section>
      <p className="container ge-disclaimer">
        This site is not part of Meta, Google or TikTok and is not endorsed by them in any way. Results vary from business to business and are not guaranteed.
      </p>
      <StickyJoin watch={heroRef} />
    </div>
  )
}
