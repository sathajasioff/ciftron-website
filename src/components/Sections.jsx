import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import {
  CLIENT_LOGOS,
  RESULTS,
  DISCIPLINES,
  WORK,
  MORE_PAGES,
  TESTIMONIALS,
  STEPS,
  BOOKING_URL,
  EMAIL,
  PHONE,
  PHONE_HREF,
} from '../data'
import Logo from './Logo'

const YEAR = new Date().getFullYear()

export function LogoBand() {
  const row = [...CLIENT_LOGOS, ...CLIENT_LOGOS]
  return (
    <section className="logo-band" aria-label="Clients we work with">
      <p className="logo-band-title">Trusted by founders in Canada, the US and Sri Lanka</p>
      <div className="marquee">
        <div className="marquee-track">
          {row.map((l, i) => (
            <img key={i} src={l.src} alt={i < CLIENT_LOGOS.length ? l.name : ''} loading="lazy" />
          ))}
        </div>
      </div>
    </section>
  )
}

export function Results() {
  return (
    <section className="results" id="results">
      <div className="container">
        <h2 className="section-title">What the work has done for clients</h2>
        <ul className="results-list">
          {RESULTS.map((r) => (
            <li key={r.client} className="result">
              <span className="result-figure">{r.figure}</span>
              <div className="result-body">
                <p className="result-what">{r.what}</p>
                <p className="result-meta">
                  <strong>{r.client}</strong> {r.detail}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function DisciplinePanel({ d, index, total, progress }) {
  const reduce = useReducedMotion()
  const start = index / total
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - index - 1) * 0.05])
  return (
      <motion.article
        id={d.id}
        className={`panel panel-${d.id}`}
        style={{ scale: reduce ? 1 : scale, top: `calc(96px + ${index * 28}px)` }}
      >
        <div className="panel-text">
          <h2 className="panel-title">{d.name}</h2>
          <p className="panel-long">{d.long}</p>
          <ul className="panel-services">
            {d.services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <a className="btn btn-on-panel" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
            {d.cta}
          </a>
        </div>
        <figure className="panel-media">
          <img src={d.images[0]} alt={`${d.name} work by Ciftron`} loading="lazy" />
          <figcaption>
            <strong>{d.proof.figure}</strong> {d.proof.text}
          </figcaption>
        </figure>
      </motion.article>
  )
}

export function Disciplines() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  return (
    <section className="disciplines" ref={ref} aria-label="What we do">
      <div className="container">
        {DISCIPLINES.map((d, i) => (
          <DisciplinePanel key={d.id} d={d} index={i} total={DISCIPLINES.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  )
}

function BrowserFrame({ item }) {
  return (
    <figure className={`browser tag-${item.tag}`}>
      <div className="browser-bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="browser-view">
        <img src={item.src} alt={`${item.title}, ${item.kind}`} loading="lazy" />
      </div>
      <figcaption>
        <strong>{item.title}</strong>
        <span>{item.kind}</span>
      </figcaption>
    </figure>
  )
}

export function Work() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-35%'])
  return (
    <section className="work" id="work">
      <div className="container">
        <div className="work-head">
          <h2 className="section-title">Recent work</h2>
          <p>Hover a page to scroll through it.</p>
        </div>
        <div className="work-grid">
          {WORK.map((w) => (
            <BrowserFrame key={w.title + w.src} item={w} />
          ))}
        </div>
      </div>
      <div className="pages-strip" ref={ref} aria-hidden="true">
        <motion.div className="pages-track" style={{ x: reduce ? 0 : x }}>
          {MORE_PAGES.map((src) => (
            <img key={src} src={src} alt="" loading="lazy" />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export function Testimonials() {
  return (
    <section className="testimonials" aria-label="What clients say">
      <div className="container">
        {TESTIMONIALS.map((t, i) => (
          <figure key={t.name} className={`quote ${i === 0 ? 'quote-lead' : ''}`}>
            <blockquote>
              <p>{t.quote}</p>
            </blockquote>
            <figcaption>
              <strong>{t.name}</strong>
              <span>{t.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export function Process() {
  return (
    <section className="process" aria-label="How we work">
      <div className="container">
        <h2 className="section-title">How working with us goes</h2>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li key={s.title} className="step">
              <span className="step-n" aria-hidden="true">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <h2 className="contact-title">Tell us what you want to grow.</h2>
        <p className="contact-sub">
          A 30-minute call with our team. We’ll look at what you’re running now and tell you
          honestly whether we can help.
        </p>
        <div className="contact-actions">
          <a className="btn btn-teal btn-lg" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
            Book a free strategy call
          </a>
          <a className="contact-line" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a className="contact-line" href={PHONE_HREF}>{PHONE}</a>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Logo light />
          <p>Marketing, AI and design for growing businesses. Based in Jaffna, Sri Lanka.</p>
        </div>
        <nav aria-label="Footer" className="footer-cols">
          <div>
            <h3>What we do</h3>
            <a href="#marketing">Marketing</a>
            <a href="#ai">AI</a>
            <a href="#design">Design</a>
          </div>
          <div>
            <h3>Company</h3>
            <a href="#work">Work</a>
            <a href="#results">Results</a>
            <a href="#contact">Contact</a>
          </div>
          <div>
            <h3>Get in touch</h3>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={PHONE_HREF}>{PHONE}</a>
            <span>Jaffna, Sri Lanka</span>
          </div>
        </nav>
      </div>
      <div className="container footer-base">
        <span>© {YEAR} Ciftron. All rights reserved.</span>
        <span>Results shown are client-reported and vary by business.</span>
      </div>
    </footer>
  )
}
