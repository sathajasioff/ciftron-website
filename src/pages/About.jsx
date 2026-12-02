import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { FOUNDER, WHY_US, MILESTONES, FIT, FAQ, HERO_COLUMNS, PLEXAI_URL, INDUSTRIES } from '../data'
import { SplitHeading, Reveal, Eyebrow, Icon } from '../components/Motion'
import { Steps, FinalCta, BrandsGrid } from '../components/Sections'

const ease = [0.16, 1, 0.3, 1]

function AboutHero() {
  const reduce = useReducedMotion()
  const tiles = HERO_COLUMNS.flat().slice(0, 18)
  return (
    <section className="ab-hero" aria-label="About Ciftron">
      <div className="ab-hero-bg" aria-hidden="true">
        {tiles.map((src, i) => <img key={i} src={src} alt="" decoding="async" />)}
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="container ab-hero-inner">
        <Eyebrow>About Ciftron</Eyebrow>
        <SplitHeading as="h1" immediate className="ab-title" parts={[{ text: 'We build growth systems.', br: true }, { text: 'Not just campaigns.', accent: true }]} />
        <motion.p className="ab-sub" initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.5 }}>
          Ciftron is a marketing, AI and design team based in Jaffna, Sri Lanka. We help event
          brands, real estate and mortgage businesses, contractors and personal brands in Canada
          and beyond turn attention into customers, in English and Québec French.
        </motion.p>
        <motion.div className="hero-actions ab-actions" initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.65 }}>
          <a className="btn btn-grad btn-lg" href="#contact">Book a free strategy call <Icon name="arrow" /></a>
          <Link className="btn btn-outline btn-lg" to="/#results">See client results</Link>
        </motion.div>
      </div>
    </section>
  )
}

function Founder() {
  const [hasPhoto, setHasPhoto] = useState(true)
  return (
    <section className="founder" aria-label="Meet the founder">
      <div className="container">
        <Reveal className="founder-card">
          <div className="founder-media">
            {hasPhoto ? (
              <img src={FOUNDER.photo} alt={FOUNDER.name} onError={() => setHasPhoto(false)} />
            ) : (
              <div className="founder-fallback" aria-hidden="true">
                <img src="/images/logo-ciftron-light.png" alt="" width="548" height="318" />
                <span>JU</span>
              </div>
            )}
            <span className="founder-tag">{FOUNDER.role}</span>
          </div>
          <div className="founder-text">
            <Eyebrow>Meet the founder</Eyebrow>
            <h2 className="h2">{FOUNDER.name}</h2>
            {FOUNDER.bio.map((p) => <p key={p.slice(0, 20)} className="founder-bio">{p}</p>)}
            <dl className="founder-stats">
              {FOUNDER.stats.map((s) => (
                <div key={s.label}><dt>{s.label}</dt><dd>{s.figure}</dd></div>
              ))}
            </dl>
            <div className="founder-actions">
              <a className="btn btn-grad" href="#contact">Talk to our team <Icon name="arrow" /></a>
              <a className="btn btn-outline" href={PLEXAI_URL} target="_blank" rel="noopener noreferrer">See PlexAi</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function WhyUs() {
  return (
    <section className="why" aria-label="Why Ciftron">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>Why businesses choose Ciftron</Eyebrow>
            <SplitHeading className="h2" parts={['A growth partner,', { text: 'not another agency.', accent: true }]} />
          </div>
          <Reveal as="p" className="section-aside">
            We stay with you after launch. The people who plan your campaign are the ones who build
            it, report on it and improve it.
          </Reveal>
        </div>
        <div className="why-grid">
          {WHY_US.map((w, i) => (
            <Reveal as="article" key={w.title} delay={i * 0.08} className="why-card">
              <span className="core-icon"><Icon name={w.icon} /></span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Journey() {
  return (
    <section className="journey light" aria-label="Our journey">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>Our journey so far</Eyebrow>
            <SplitHeading className="h2" parts={['Built one result', { text: 'at a time.', accent: true }]} />
          </div>
          <Reveal as="p" className="section-aside">Real campaigns, real dates. Here is how the work has grown.</Reveal>
        </div>
        <ol className="timeline">
          {MILESTONES.map((m, i) => (
            <Reveal as="li" key={m.title} delay={i * 0.06} className={`tl-item ${i === MILESTONES.length - 1 ? 'is-now' : ''}`}>
              <span className="tl-dot" aria-hidden="true" />
              <span className="tl-when">{m.when}</span>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Fit() {
  return (
    <section className="fit" aria-label="Is Ciftron a fit?">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>Is this a fit?</Eyebrow>
            <SplitHeading className="h2" parts={['We say no', { text: 'on purpose.', accent: true }]} />
          </div>
          <Reveal as="p" className="section-aside">
            We only do well when you do, so we take on clients we are confident we can grow.
          </Reveal>
        </div>
        <div className="fit-grid">
          <Reveal className="fit-col fit-yes">
            <h3>A great fit if</h3>
            <ul>{FIT.yes.map((x) => <li key={x}><span className="tick"><Icon name="check" /></span>{x}</li>)}</ul>
          </Reveal>
          <Reveal className="fit-col fit-no" delay={0.1}>
            <h3>Probably not a fit if</h3>
            <ul>{FIT.no.map((x) => <li key={x}><span className="cross" aria-hidden="true">×</span>{x}</li>)}</ul>
          </Reveal>
        </div>
        <Reveal className="fit-industries">
          <p>Industries we know best</p>
          <ul>{INDUSTRIES.map((x) => <li key={x.name}>{x.name}</li>)}</ul>
        </Reveal>
      </div>
    </section>
  )
}

function Team() {
  return (
    <section className="team" aria-label="Our team">
      <div className="container team-inner">
        <div>
          <Eyebrow>The team behind your growth</Eyebrow>
          <SplitHeading className="h2" parts={['Strategists, designers', { text: 'and builders.', accent: true }]} />
          <Reveal as="p" className="lead">
            Media buyers, designers, video editors, developers and automation builders working
            from Jaffna, Sri Lanka, on Canadian and North American time. One focus: the sales your
            marketing brings in.
          </Reveal>
          <Reveal className="team-roles">
            {['Strategy', 'Meta & Google ads', 'Design & video', 'Web development', 'Automation', 'AI products'].map((r) => <span key={r}>{r}</span>)}
          </Reveal>
          <Reveal><a className="btn btn-grad" href="#contact">Meet us on a call <Icon name="arrow" /></a></Reveal>
        </div>
        <div className="team-brands">
          <p className="brands-label">Brands we’ve worked with</p>
          <BrandsGrid />
        </div>
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="faq light" aria-label="Frequently asked questions">
      <div className="container faq-inner">
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <SplitHeading className="h2" parts={['Straight', { text: 'answers.', accent: true }]} />
          <Reveal as="p" className="section-aside faq-aside">Something else on your mind? Ask us on the call.</Reveal>
        </div>
        <ul className="faq-list">
          {FAQ.map((f, i) => {
            const isOpen = open === i
            return (
              <Reveal as="li" key={f.q} delay={i * 0.04} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <button aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                  <span>{f.q}</span>
                  <span className="faq-plus" aria-hidden="true" />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div id={`faq-${i}`} className="faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease }}>
                      <p>{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <AboutHero />
      <Founder />
      <WhyUs />
      <Journey />
      <Fit />
      <Team />
      <Steps />
      <Faq />
      <FinalCta />
    </>
  )
}
