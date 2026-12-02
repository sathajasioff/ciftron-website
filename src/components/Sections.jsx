import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import {
  DISCIPLINES, INCLUDED, FUNNEL, CASES, ADS, SITES, LANDING_PAGES, CLIENT_LOGOS,
  TESTIMONIALS, STEPS, CALL_GETS, BOOKING_URL, EMAIL, PHONE, PHONE_HREF, NAV,
} from '../data'
import { SplitHeading, Reveal, Eyebrow, Icon } from './Motion'
import Logo from './Logo'

const YEAR = new Date().getFullYear()

function BookCard({ compact = false }) {
  return (
    <div className={`book-card ${compact ? 'is-compact' : ''}`}>
      <div className="book-head">
        <Logo />
        <div>
          <p className="book-title">Book your free strategy call</p>
          <p className="book-meta"><span className="live-dot" aria-hidden="true" /> Live calendar · 30 min · free</p>
        </div>
      </div>
      <ul className="book-list">
        {CALL_GETS.map((g) => (
          <li key={g.title}>
            <span className="tick"><Icon name="check" /></span>
            <span><strong>{g.title}.</strong> {g.text}</span>
          </li>
        ))}
      </ul>
      <a className="btn btn-grad btn-block" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
        Pick a time <Icon name="arrow" />
      </a>
      <p className="book-foot">Or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
    </div>
  )
}

export function Services() {
  return (
    <section className="services" aria-labelledby="services-title">
      <div className="container services-grid">
        <div className="services-main">
          <Eyebrow>What we do</Eyebrow>
          <SplitHeading parts={['Everything you need to grow.', { text: 'One partner.', accent: true }]} className="h2" />
          <Reveal as="p" className="lead">
            Three things we do every day for clients in Canada, the US and Sri Lanka, plus the
            reporting and setup that make them work together.
          </Reveal>

          <div className="core-list">
            {DISCIPLINES.map((d, i) => (
              <Reveal as="article" key={d.id} id={d.id} className={`core core-${d.id}`} delay={i * 0.05}>
                <div className="core-left">
                  <div className="core-top">
                    <span className="core-icon"><Icon name={d.icon} /></span>
                    <span className="core-label">{d.label}</span>
                  </div>
                  <h3>{d.name}</h3>
                  <p className="core-sub">{d.sub}</p>
                  <p className="core-text">{d.text}</p>
                </div>
                <ul className="core-right">
                  {d.services.map((s) => (
                    <li key={s}><span className="tick"><Icon name="check" /></span>{s}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal className="included">
            <p className="included-head"><span className="eyebrow-inline">Also included</span> With every project</p>
            <div className="included-grid">
              {INCLUDED.map((x) => (
                <div key={x.title} className="included-item">
                  <h4>{x.title}</h4>
                  <p>{x.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <aside className="services-aside">
          <BookCard />
        </aside>
      </div>
    </section>
  )
}

export function Funnel() {
  return (
    <section className="funnel light" id="results" aria-labelledby="funnel-title">
      <div className="container">
        <Eyebrow>One campaign, start to finish</Eyebrow>
        <SplitHeading
          className="h2 funnel-title"
          parts={['For one conference, our ads turned', { text: 'CAD 13.9K into CAD 66K.', accent: true }]}
        />
        <ol className="funnel-row">
          {FUNNEL.map((f, i) => (
            <Reveal as="li" key={f.step} delay={i * 0.1} className={`funnel-card ${f.hot ? 'is-hot' : ''}`}>
              <span className="funnel-step">{f.step}</span>
              <span className="funnel-figure">{f.figure}</span>
              <span className="funnel-note">{f.note}</span>
              {i < FUNNEL.length - 1 && <span className="funnel-arrow" aria-hidden="true"><Icon name="arrow" /></span>}
            </Reveal>
          ))}
        </ol>
        <Reveal className="want-in">
          <div>
            <p className="want-title">Want numbers like these?</p>
            <p>Book a call and we can have your first campaign live within a few weeks.</p>
          </div>
          <a className="btn btn-grad" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
            Book my call <Icon name="arrow" />
          </a>
        </Reveal>
        <p className="funnel-source">Bâtisseur Immo conference, Montréal, October 2026. CAD 13,939 in Meta ad spend.</p>
      </div>
    </section>
  )
}

export function Cases() {
  return (
    <section className="cases" aria-labelledby="cases-title">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>Client results</Eyebrow>
            <SplitHeading className="h2" parts={['Real clients.', { text: 'Real numbers.', accent: true }]} />
          </div>
          <Reveal as="p" className="section-aside">
            Every figure here comes from a campaign we ran: ad spend, leads and sales as reported by
            the client. No made-up case studies.
          </Reveal>
        </div>
        <div className="cases-grid">
          {CASES.map((c, i) => (
            <Reveal key={i} delay={i * 0.06} className={`case ${c.big ? 'case-big' : ''}`}>
              <img src={c.img} alt="" loading="lazy" />
              <span className="case-tag">Client story</span>
              <div className="case-body">
                {c.big ? (
                  <p className="case-figure">
                    <span className="case-from">{c.from}</span>
                    <span className="case-arrow" aria-label="to"><Icon name="arrow" /></span>
                    <span>{c.to}</span>
                  </p>
                ) : (
                  <p className="case-figure">{c.figure}</p>
                )}
                <p className="case-text">{c.text}</p>
                <p className="case-client"><strong>{c.client}</strong> {c.place}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function AdsWall() {
  const rowA = [...ADS.batisseur, ...ADS.fmm]
  const rowB = [...ADS.elev8, ...ADS.lending]
  return (
    <section className="ads" aria-labelledby="ads-title">
      <div className="container section-head">
        <div>
          <Eyebrow>Ad creative</Eyebrow>
          <SplitHeading className="h2" parts={['The ads behind', { text: 'the results.', accent: true }]} />
        </div>
        <Reveal as="p" className="section-aside">
          English and Québec French creative we wrote, designed and ran for real estate, lending,
          events and education brands. Hover to pause.
        </Reveal>
      </div>
      {[rowA, rowB].map((row, r) => (
        <div className="ads-row" key={r}>
          <div className={`ads-track ${r ? 'is-reverse' : ''}`}>
            {[...row, ...row].map((src, i) => (
              <img key={i} src={src} alt={i < row.length ? 'Ad creative by Ciftron' : ''} loading="lazy" />
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}

export function Sites() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['4%', '-38%'])
  return (
    <section className="sites" id="work" aria-labelledby="sites-title">
      <div className="container section-head">
        <div>
          <Eyebrow>Websites and funnels</Eyebrow>
          <SplitHeading className="h2" parts={['Pages built to', { text: 'convert.', accent: true }]} />
        </div>
        <Reveal as="p" className="section-aside">Hover any browser to scroll the full page.</Reveal>
      </div>
      <div className="container sites-grid">
        {SITES.map((s, i) => (
          <Reveal as="figure" key={s.title} delay={i * 0.06} className="browser">
            <div className="browser-bar" aria-hidden="true"><i /><i /><i /><span>{s.title.toLowerCase().replace(/\s+/g, '')}</span></div>
            <div className="browser-view" tabIndex={0}>
              <img src={s.src} alt={`${s.title}, ${s.kind}`} loading="lazy" />
            </div>
            <figcaption>
              <div><strong>{s.title}</strong><span>{s.kind}</span></div>
              <em>{s.badge}</em>
            </figcaption>
          </Reveal>
        ))}
      </div>
      <div className="lp-strip" ref={ref} aria-hidden="true">
        <motion.div className="lp-track" style={{ x: reduce ? 0 : x }}>
          {LANDING_PAGES.map((src) => <img key={src} src={src} alt="" loading="lazy" />)}
        </motion.div>
      </div>
    </section>
  )
}

export function Testimonials() {
  return (
    <section className="testimonials light" aria-labelledby="t-title">
      <div className="container">
        <Eyebrow>In their words</Eyebrow>
        <SplitHeading className="h2" parts={['Founders who', { text: 'grew with us.', accent: true }]} />
        <div className="t-grid">
          {TESTIMONIALS.map((t, i) => (
            <Reveal as="figure" key={t.name} delay={i * 0.08} className={`t-card ${i === 0 ? 't-lead' : ''}`}>
              <span className="t-mark" aria-hidden="true">“</span>
              <blockquote><p>{t.quote}</p></blockquote>
              <figcaption>
                <div><strong>{t.name}</strong><span>{t.role}</span></div>
                <span className="t-stars" aria-label="5 stars">★★★★★</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
        <div className="logo-marquee" aria-label="Clients">
          <div className="logo-track">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((l, i) => (
              <img key={i} src={l.src} alt={i < CLIENT_LOGOS.length ? l.name : ''} loading="lazy" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Steps() {
  return (
    <section className="steps-sec light" aria-labelledby="steps-title">
      <div className="container">
        <Eyebrow>How it works</Eyebrow>
        <SplitHeading className="h2" parts={['Three steps to', { text: 'more sales.', accent: true }]} />
        <ol className="steps">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.1} className="step">
              <span className="step-n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function FinalCta() {
  return (
    <section className="final" id="contact" aria-labelledby="final-title">
      <div className="final-glow" aria-hidden="true" />
      <div className="container">
        <div className="final-head">
          <img src="/images/logo-ciftron-light.png" alt="" className="final-mark" width="548" height="318" />
          <Eyebrow>Your business · your growth</Eyebrow>
          <SplitHeading className="h2 final-title" parts={['Ready to be our next', { text: 'success story?', accent: true }]} />
        </div>
        <div className="final-grid">
          <Reveal className="final-list">
            <p className="final-pill">Free · 30 minutes · no pressure</p>
            <h3>Here’s what you walk away with</h3>
            <ul>
              {CALL_GETS.map((g, i) => (
                <li key={g.title}>
                  <span className="core-icon"><Icon name={['chart', 'spark', 'pen'][i]} /></span>
                  <div><strong>{g.title}</strong><p>{g.text}</p></div>
                </li>
              ))}
            </ul>
            <p className="final-contact">
              Prefer to talk now? <a href={PHONE_HREF}>{PHONE}</a> · <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
          </Reveal>
          <Reveal delay={0.1}><BookCard compact /></Reveal>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <a className="footer-big" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
          Let’s grow <Icon name="arrow" />
        </a>
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo light />
            <p>Marketing, AI and design for growing businesses. Ads, funnels, automation and creative built to close sales. Based in Jaffna, Sri Lanka.</p>
          </div>
          <div>
            <h4>Explore</h4>
            {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          </div>
          <div>
            <h4>Get in touch</h4>
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book a call</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={PHONE_HREF}>{PHONE}</a>
            <span>Jaffna, Sri Lanka</span>
          </div>
        </div>
        <p className="footer-note">Results shown are from specific Ciftron clients and are not a guarantee of your results. Outcomes vary with market, offer, ad spend and follow-up.</p>
        <div className="footer-base">
          <span>© {YEAR} Ciftron. All rights reserved.</span>
          <span>Marketing · AI · Design</span>
        </div>
      </div>
    </footer>
  )
}
