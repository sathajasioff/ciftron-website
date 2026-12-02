import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { SplitHeading, Reveal, Eyebrow, Icon } from './Motion'

const ease = [0.16, 1, 0.3, 1]

/* Hero used by inner pages: drifting black-and-white tiles behind a big headline */
export function PageHero({ eyebrow, title, sub, tiles, secondary, stats, label }) {
  const reduce = useReducedMotion()
  const fade = (d) => ({ initial: reduce ? false : { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease, delay: d } })
  return (
    <section className="ab-hero" aria-label={label || eyebrow}>
      <div className="ab-hero-bg" aria-hidden="true">
        {tiles.slice(0, 18).map((src, i) => <img key={i} src={src} alt="" decoding="async" />)}
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="container ab-hero-inner">
        <Eyebrow>{eyebrow}</Eyebrow>
        <SplitHeading as="h1" immediate className="ab-title" parts={title} />
        <motion.p className="ab-sub" {...fade(0.5)}>{sub}</motion.p>
        <motion.div className="hero-actions ab-actions" {...fade(0.65)}>
          <a className="btn btn-grad btn-lg" href="#contact">Book a free strategy call <Icon name="arrow" /></a>
          {secondary && <Link className="btn btn-outline btn-lg" to={secondary.to}>{secondary.label}</Link>}
        </motion.div>
        {stats && (
          <motion.dl className="hero-stats page-stats" {...fade(0.8)}>
            {stats.map((s) => (
              <div key={s.label}><dt>{s.label}</dt><dd>{s.figure}</dd></div>
            ))}
          </motion.dl>
        )}
      </div>
    </section>
  )
}

/* Detailed service cards with what's included */
export function ServiceCards({ eyebrow, title, aside, items }) {
  return (
    <section className="svc" aria-label={eyebrow}>
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <SplitHeading className="h2" parts={title} />
          </div>
          {aside && <Reveal as="p" className="section-aside">{aside}</Reveal>}
        </div>
        <div className={`svc-grid svc-${items.length}`}>
          {items.map((x, i) => (
            <Reveal as="article" key={x.title} delay={i * 0.08} className="svc-card">
              <div className="svc-top">
                <span className="core-icon"><Icon name={x.icon} /></span>
                {x.tag && <span className="core-label">{x.tag}</span>}
              </div>
              <h3>{x.title}</h3>
              <p className="svc-text">{x.text}</p>
              <ul className="svc-list">
                {x.includes.map((li) => <li key={li}><span className="tick"><Icon name="check" /></span>{li}</li>)}
              </ul>
              {x.proof && <p className="svc-proof">{x.proof}</p>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Accordion FAQ */
export function Faq({ items, title = ['Straight', { text: 'answers.', accent: true }] }) {
  const [open, setOpen] = useState(0)
  return (
    <section className="faq light" aria-label="Frequently asked questions">
      <div className="container faq-inner">
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <SplitHeading className="h2" parts={title} />
          <Reveal as="p" className="section-aside faq-aside">Something else on your mind? Ask us on the call.</Reveal>
        </div>
        <ul className="faq-list">
          {items.map((f, i) => {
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

/* Light section wrapper for a flow of connected steps */
export function FlowSection({ eyebrow, title, aside, children }) {
  return (
    <section className="engine light" aria-label={eyebrow}>
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <SplitHeading className="h2 engine-title" parts={title} />
          </div>
          {aside && <Reveal as="p" className="section-aside">{aside}</Reveal>}
        </div>
        {children}
      </div>
    </section>
  )
}

/* Links to the other two service pages */
export function OtherServices({ current }) {
  const all = [
    { to: '/marketing', name: 'Marketing', text: 'Meta and Google ads, websites and automation.' },
    { to: '/ai', name: 'AI', text: 'AI products like PlexAi and AI automations.' },
    { to: '/design', name: 'Design', text: 'Brand, creatives and AI storytelling videos.' },
  ].filter((x) => x.to !== current)
  return (
    <section className="other" aria-label="More from Ciftron">
      <div className="container">
        <Eyebrow>Works even better together</Eyebrow>
        <div className="other-grid">
          {all.map((x, i) => (
            <Reveal key={x.to} delay={i * 0.08}>
              <Link to={x.to} className="other-card">
                <span className="other-name">{x.name}</span>
                <span className="other-text">{x.text}</span>
                <span className="other-go" aria-hidden="true"><Icon name="arrow" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
