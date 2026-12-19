import { useState } from 'react'
import { FOUNDER, WHY_US, FIT, INDUSTRIES, PLEXAI_URL, BOOKING_URL } from '../data'
import { SplitHeading, Reveal, Eyebrow, Icon } from '../components/Motion'
import { FinalCta, BrandsGrid } from '../components/Sections'

function AboutHero() {
  return (
    <section className="about-hero" aria-label="About Ciftron">
      <div className="container">
        <Reveal className="about-hero-inner">
          <Eyebrow>About Ciftron</Eyebrow>
          <SplitHeading
            as="h1"
            immediate
            className="h1"
            parts={[
              { text: 'We build growth systems.' },
              { text: 'Not just campaigns.', accent: true },
            ]}
          />
          <p className="about-hero-sub">
            Ciftron is a marketing, AI and design team based in Jaffna, Sri Lanka. We help
            event brands, real estate and mortgage businesses, contractors and personal brands
            in Canada and beyond turn attention into customers — in English and Québec French.
          </p>
        </Reveal>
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
              <a className="btn btn-grad" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Book a call <Icon name="arrow" />
              </a>
              <a className="btn btn-outline" href={PLEXAI_URL} target="_blank" rel="noopener noreferrer">
                See PlexAi
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Values() {
  return (
    <section className="why" aria-label="Why Ciftron">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>Why businesses choose Ciftron</Eyebrow>
            <SplitHeading className="h2" parts={['A growth partner,', { text: 'not another agency.', accent: true }]} />
          </div>
          <Reveal as="p" className="section-aside">
            We stay with you after launch. The people who plan your campaign are the ones
            who build it, report on it and improve it.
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

function AboutBrands() {
  return (
    <section className="about-brands" aria-label="Brands we've worked with">
      <div className="container">
        <Reveal>
          <p className="brands-label">Brands we've worked with</p>
          <BrandsGrid />
        </Reveal>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <AboutHero />
      <Founder />
      <Values />
      <Fit />
      <AboutBrands />
      <FinalCta />
    </>
  )
}
