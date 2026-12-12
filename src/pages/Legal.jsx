import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/Motion'
import { EMAIL, PHONE, PHONE_HREF } from '../data'
import privacy from '../legal/privacy.json'
import terms from '../legal/terms.json'

const DOCS = {
  privacy: { title: 'Privacy Policy', updated: 'Last updated: 8 November 2026', items: privacy, other: { to: '/terms-and-conditions', label: 'Terms and Conditions' } },
  terms: { title: 'Terms and Conditions', updated: 'Applies to www.ciftron.com', items: terms, other: { to: '/privacy-policy', label: 'Privacy Policy' } },
}

// Turn plain text into text with email and Privacy Policy links
function Rich({ text }) {
  const self = typeof window !== 'undefined' && window.location.pathname.startsWith('/privacy')
  const parts = text.split(/(info@ciftron\.com|Privacy Policy(?=[\s.]|$))/g)
  return parts.map((p, i) => {
    if (p === 'info@ciftron.com') return <a key={i} href={`mailto:${EMAIL}`}>{p}</a>
    if (p === 'Privacy Policy' && !self) return <Link key={i} to="/privacy-policy">{p}</Link>
    return p
  })
}

// "Program: text" style lead-ins become bold labels
function Para({ text }) {
  const m = text.match(/^([A-Z][A-Za-z ,'’-]{2,40}?[.:]) (.+)$/)
  if (m && !/[,]/.test(m[1].slice(0, -1).split(' ').slice(-1)[0]) && m[1].split(' ').length <= 6) {
    return <p><strong>{m[1]}</strong> <Rich text={m[2]} /></p>
  }
  return <p><Rich text={text} /></p>
}

function build(items) {
  const intro = []
  const sections = []
  let cur = null
  let list = null
  const flush = () => { list = null }
  items.forEach(([t, x]) => {
    if (t === 'h2') {
      const m = x.match(/^(\d+(?:A(?=[A-Z]))?)(.*)$/)
      cur = { num: m[1], title: m[2].trim(), id: `s-${m[1].toLowerCase()}`, blocks: [] }
      sections.push(cur); flush(); return
    }
    const target = cur ? cur.blocks : intro
    if (t === 'li') {
      if (!list) { list = { type: 'ul', items: [] }; target.push(list) }
      list.items.push(x); return
    }
    flush()
    target.push({ type: t, text: x })
  })
  return { intro, sections }
}

function Blocks({ blocks }) {
  return blocks.map((b, i) => {
    if (b.type === 'ul') return <ul key={i}>{b.items.map((x) => <li key={x}><Rich text={x} /></li>)}</ul>
    if (b.type === 'contact') return (
      <address key={i} className="lg-contact">
        <strong>Ciftron (Private) Limited</strong>
        <span>Jaffna, Sri Lanka</span>
        <span>Website: <a href="https://ciftron.com">www.ciftron.com</a></span>
        <span>Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></span>
        <span>Telephone: <a href={PHONE_HREF}>{PHONE}</a></span>
      </address>
    )
    return <Para key={i} text={b.text} />
  })
}

export default function Legal({ doc }) {
  const d = DOCS[doc]
  const { intro, sections } = build(d.items)
  const [active, setActive] = useState(sections[0]?.id)
  const wide = typeof window === 'undefined' || window.matchMedia('(min-width: 901px)').matches
  const [, setTocOpen] = useState(wide)
  useEffect(() => {
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-20% 0px -70% 0px' })
    sections.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [doc])
  const go = (e, id) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (!el) return
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -100 })
    else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    history.replaceState(null, '', `#${id}`)
  }
  return (
    <div className="lg">
      <header className="lg-hero">
        <div className="container">
          <Reveal as="p" className="track-pill">Legal</Reveal>
          <Reveal as="h1" className="lg-title">{d.title}</Reveal>
          <Reveal as="p" className="lg-meta">Ciftron (Private) Limited <span aria-hidden="true">·</span> {d.updated}</Reveal>
        </div>
      </header>
      <div className="container lg-grid">
        <aside className="lg-toc" aria-label="On this page">
          <details open={wide} onToggle={(e) => setTocOpen(e.currentTarget.open)}>
          <summary>On this page <em>{sections.length} sections</em></summary>
          <ol>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className={active === s.id ? 'is-on' : ''} onClick={(e) => go(e, s.id)}>
                  <span>{s.num}</span>{s.title}
                </a>
              </li>
            ))}
          </ol>
          </details>
          <Link className="lg-other" to={d.other.to}>Read our {d.other.label} →</Link>
        </aside>
        <article className="lg-body">
          {intro.length > 0 && <div className="lg-intro"><Blocks blocks={intro} /></div>}
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="lg-sec">
              <h2><span>{s.num}</span>{s.title}</h2>
              <Blocks blocks={s.blocks} />
            </section>
          ))}
          <p className="lg-foot">© 2026 Ciftron (Private) Limited. All Rights Reserved.</p>
        </article>
      </div>
    </div>
  )
}
