import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from 'motion/react'
import {
  DISCIPLINES, INCLUDED, CASES, ADS, AI_VIDEOS, SITES,
  COURSES, COURSES_BUNDLE, CLIENT_LOGOS, TESTIMONIALS, STEPS, CALL_GETS, PLEXAI, PLEXAI_URL,
  BOOKING_URL, CALENDAR_EMBED, EMAIL, PHONE, PHONE_HREF, NAV, ENGINE, ENGINE_STATS, INDUSTRIES, SNAPSHOT,
} from '../data'
import { SplitHeading, Reveal, Eyebrow, Icon } from './Motion'
import Logo from './Logo'
import { Link } from 'react-router-dom'

const YEAR = new Date().getFullYear()

/* ---------- Live Google Calendar booking ---------- */
function Calendar({ height = 620 }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className="book-card">
      <div className="book-head">
        <Logo />
        <div>
          <p className="book-title">Book your free strategy call</p>
          <p className="book-meta"><span className="live-dot" aria-hidden="true" /> Live calendar · 60 min · free · Google Meet</p>
        </div>
      </div>
      <div className="cal-frame" style={{ height }}>
        {!loaded && <p className="cal-loading">Loading live calendar…</p>}
        <iframe
          src={CALENDAR_EMBED}
          title="Book a call with Ciftron"
          loading="lazy" decoding="async"
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => setLoaded(true)}
        />
      </div>
      <p className="book-foot">
        Calendar not loading? <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Open it in a new tab</a>
      </p>
    </div>
  )
}

/* ---------- Your week (app-style mockup) ---------- */
const WEEK = [
  { t: 'Approve 3 new ad creatives', state: 'open', tools: true },
  { t: 'Launch new Meta ad set', state: 'open' },
  { t: 'Follow up 12 new leads', state: 'drag' },
  { t: 'Weekly strategy call', state: 'done' },
  { t: 'Send email newsletter', state: 'open' },
]

function WeekCard() {
  return (
    <Reveal className="week-stage week-stage--side">
      <div className="week-glow" aria-hidden="true" />
      <div className="week-app" role="img" aria-label="Example weekly checklist: approve creatives, launch ads, follow up leads, strategy call done, send newsletter">
        <div className="week-bar">
          <span className="week-btn" aria-hidden="true">←</span>
          <strong>This week</strong>
          <span className="week-btn" aria-hidden="true">+</span>
        </div>
        <ul>
          {WEEK.map((w) => (
            <li key={w.t} className={`week-row is-${w.state}`}>
              <span className="week-check" />
              <span className="week-text">{w.t}</span>
              {w.tools && <span className="week-tools" aria-hidden="true"><i /><i /></span>}
              <span className="week-grip" aria-hidden="true" />
              {w.state === 'drag' && <span className="week-cursor" aria-hidden="true"><svg viewBox="0 0 16 16" width="16" height="16"><path d="M2 1l12 6-5 1.5L7 14z" fill="#e7fffa" /></svg><b>Ciftron team</b></span>}
            </li>
          ))}
        </ul>
        <p className="week-foot"><span className="week-spin" aria-hidden="true" />Completed 1/5</p>
      </div>
    </Reveal>
  )
}

/* ---------- Services ---------- */
export function Services() {
  return (
    <section className="services" aria-label="What we do">
      <div className="container services-grid">
        <div className="services-main">
          <Eyebrow>What we do</Eyebrow>
          <SplitHeading parts={['Everything you need to grow.', { text: 'One partner.', accent: true }]} className="h2" />
          <Reveal as="p" className="lead">
            Marketing, AI and design from one team, so your ads, your systems and your brand are
            built to work together.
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
                  <li><Link className="core-link" to={`/${d.id}`}>Explore {d.id === 'ai' ? 'AI' : d.name.toLowerCase()} <Icon name="arrow" /></Link></li>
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
          <WeekCard />
        </aside>
      </div>
    </section>
  )
}


/* ---------- Flow of connected cards (used by Growth Engine and service pages) ---------- */
export function FlowRow({ steps }) {
  return (
    <ol className="engine-row">
      {steps.map((e, i) => (
        <Reveal as="li" key={e.stage} delay={i * 0.12} className={`engine-card ${e.hot ? 'is-hot' : ''}`}>
          <div className="engine-top">
            <span className="engine-icon"><Icon name={e.icon} /></span>
            <span className="engine-kicker">{e.kicker}</span>
          </div>
          <span className="engine-stage">{e.stage}</span>
          <h3>{e.title}</h3>
          <p>{e.text}</p>
          {e.tags && <ul className="engine-tags">{e.tags.map((t) => <li key={t}>{t}</li>)}</ul>}
          {i < steps.length - 1 && (
            <span className="link" aria-hidden="true" style={{ '--d': `${i * 0.9}s` }}>
              <span className="link-beam" />
              <span className="link-node">
                <svg viewBox="0 0 12 12"><path d="M4.5 2.5 8 6l-3.5 3.5" /></svg>
              </span>
            </span>
          )}
        </Reveal>
      ))}
    </ol>
  )
}

/* ---------- Ciftron Growth Engine ---------- */
export function GrowthEngine() {
  const [attract, convert, nurture, improve] = ENGINE
  return (
    <section className="engine" id="engine" aria-label="The Ciftron Growth Engine">
      <div className="container">
        <div className="eg-head">
          <div>
            <Reveal as="p" className="track-pill">The Ciftron Growth Engine</Reveal>
            <SplitHeading className="h2" parts={['Four moving parts.', { text: 'One connected system.', accent: true }]} />
          </div>
          <Reveal className="eg-aside">
            <p>Ads, pages and follow-up that talk to each other, so more of the attention you pay for turns into customers.</p>
            <a className="btn btn-grad" href="#contact">Map my growth engine <Icon name="arrow" /></a>
          </Reveal>
        </div>

        <div className="eg-bento">
          <Reveal as="article" className="eg-tile eg-attract">
            <p className="eg-text"><strong>{attract.stage}.</strong> {attract.text}</p>
            <div className="eg-mock eg-ads" aria-hidden="true">
              {[ADS.batisseur[0], ADS.elev8[4], ADS.lending[0]].map((src) => <img key={src} src={src} alt="" loading="lazy" />)}
              <span className="eg-chip">Meta · Google</span>
            </div>
          </Reveal>

          <Reveal as="article" className="eg-tile eg-convert" delay={0.05}>
            <p className="eg-text"><strong>{convert.stage}.</strong> {convert.text}</p>
            <div className="eg-mock eg-window" aria-hidden="true">
              <div className="eg-wbar"><span>Landing page</span><i /><i /><i /></div>
              <div className="eg-search"><span className="eg-spin" />Checking the page…</div>
              <p className="eg-sub">Conversion checklist</p>
              <ul className="eg-toggles">
                {[['Matches the ad', 1], ['Mobile-first', 1], ['Answers objections', 1], ['Short form', 1], ['Conversion tracking', 0], ['Thank-you page', 0]].map(([t, on]) => (
                  <li key={t}>{t}<span className={on ? 'is-on' : ''} /></li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal as="article" className="eg-tile eg-nurture" delay={0.1}>
            <p className="eg-text"><strong>{nurture.stage}.</strong> {nurture.text}</p>
            <div className="eg-mock eg-steps" aria-hidden="true">
              {[['New lead', 'done'], ['Add to CRM', 'done'], ['Email + SMS', 'run']].map(([t, st]) => (
                <div key={t} className={`eg-step is-${st}`}><span className="eg-sico" />{t}<b /></div>
              ))}
            </div>
          </Reveal>

          <Reveal as="article" className="eg-tile eg-improve">
            <p className="eg-text"><strong>{improve.stage}.</strong> {improve.text}</p>
            <div className="eg-mock eg-chart" aria-hidden="true">
              <div className="eg-ctop"><span>Leads · Jun 9 – Jul 8</span><strong>225</strong></div>
              <svg viewBox="0 0 300 80" preserveAspectRatio="none"><path className="eg-area" d="M0 70 L30 60 L60 64 L95 44 L130 50 L165 30 L200 36 L235 18 L270 22 L300 8 L300 80 L0 80Z" /><path className="eg-line" d="M0 70 L30 60 L60 64 L95 44 L130 50 L165 30 L200 36 L235 18 L270 22 L300 8" /></svg>
              <ul className="eg-bars">{[['Ad set A', 86], ['Ad set B', 58], ['Ad set C', 34]].map(([t, w]) => <li key={t}><span>{t}</span><i style={{ width: `${w}%` }} /></li>)}</ul>
            </div>
          </Reveal>

          <Reveal as="article" className="eg-tile eg-stats" delay={0.1}>
            <dl>
              {ENGINE_STATS.map((x) => (
                <div key={x.label}><dd className={x.accent ? 'grad-text' : ''}>{x.figure}</dd><dt>{x.label}</dt></div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------- Industries ---------- */
export function Industries() {
  return (
    <section className="industries" id="industries" aria-label="Industries we serve">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>Industries we serve</Eyebrow>
            <SplitHeading className="h2" parts={['Built for businesses that', { text: 'sell trust.', accent: true }]} />
          </div>
          <Reveal as="p" className="section-aside">
            We go deep in a few markets, so we already know the buyers, the objections and the
            offers that work.
          </Reveal>
        </div>
        <div className="ind-grid">
          {INDUSTRIES.map((x, i) => (
            <Reveal as="article" key={x.name} delay={i * 0.08} className="ind">
              <div className={x.img ? 'ind-img' : `ind-img ind-visual ind-visual--${x.visual}`} aria-hidden="true">
                {x.img
                  ? <img src={x.img} alt="" loading="lazy" decoding="async" />
                  : <div className="ind-visual-art" />}
                <ul className="ind-tags">{x.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
              <div className="ind-body">
                <h3>{x.name}</h3>
                <p>{x.text}</p>
              </div>
              <p className="ind-proof"><span className="tick"><Icon name="check" /></span>{x.proof}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- PlexAi ---------- */
export function PlexAi() {
  const feats = [PLEXAI.features[0], PLEXAI.features[1], PLEXAI.features[3]]
  return (
    <section className="plexai" id="plexai" aria-label="PlexAi, our AI product">
      <div className="container">
        <div className="eg-head">
          <div>
            <Reveal as="p" className="track-pill">Our AI product</Reveal>
            <SplitHeading className="h2" parts={['PlexAi: Québec real estate,', { text: 'analysed by AI.', accent: true }]} />
          </div>
          <Reveal className="eg-aside">
            <p>A bilingual SaaS for property investors, designed, built and marketed by us. We can build the same for you.</p>
            <div className="plexai-actions">
              <a className="btn btn-grad" href={PLEXAI_URL} target="_blank" rel="noopener noreferrer">Visit plexai.ca <Icon name="arrow" /></a>
              <a className="btn btn-outline" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Build an AI product with us</a>
            </div>
          </Reveal>
        </div>
        <div className="px-cards">
          {feats.map((f, i) => (
            <Reveal as="article" key={f.title} delay={i * 0.06} className="px-card">
              <span className="px-tab">{f.kicker}</span>
              <div className="px-shot"><img src={f.img} alt={`PlexAi ${f.kicker.toLowerCase()} screen`} loading="lazy" decoding="async" /></div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Results (work.ciftron.com style) ---------- */
/* ---------- Design studio (list + live panel) ---------- */
const STUDIO = [
  { k: 'brand', title: 'Brand identity', text: 'Logos, colours and type that make you look as good as the service you deliver.' },
  { k: 'ads', title: 'Ad creatives', text: 'Scroll-stopping statics in every format, in English and Québec French.' },
  { k: 'video', title: 'AI story videos', text: 'Cinematic ad videos made with AI, without a film crew or studio days.' },
]
const SWATCHES = ['#2ee6c9', '#0f9d8f', '#0a7a70', '#0d151c', '#eef4f4', '#f5c451', '#e8665a', '#7c8cff']

function StudioPanel({ k }) {
  if (k === 'brand') return (
    <div className="st-card">
      <div className="st-tools" aria-hidden="true">
        <span className="st-tool is-on">Aa</span><span className="st-tool">◐</span><span className="st-tool">▢</span><span className="st-tool">◇</span><span className="st-tool">✦</span><span className="st-tool">⌘</span>
      </div>
      <div className="st-swatches">{SWATCHES.map((c, i) => <i key={c} style={{ background: c }} className={i === 0 ? 'is-on' : ''} />)}</div>
    </div>
  )
  if (k === 'ads') return (
    <div className="st-card">
      <div className="st-ads">{[ADS.batisseur[0], ADS.elev8[4], ADS.lending[0], ADS.batisseur[6]].map((src) => <img key={src} src={src} alt="" />)}</div>
      <div className="st-formats"><span className="is-on">4:5 Feed</span><span>1:1</span><span>9:16 Story</span><span>FR · EN</span></div>
    </div>
  )
  return (
    <div className="st-card">
      <div className="st-models"><span className="is-on">Seedance</span><span>Higgsfield</span><span>Kling</span><em>8s · 1080p</em></div>
      <p className="st-prompt">Cinematic shot of a packed Montréal real estate conference, speaker walks on stage, warm light, slow push-in<i /></p>
      <div className="st-frames">
        {AI_VIDEOS.slice(0, 3).map((v) => (
          <span key={v.id} className="st-frame"><img src={`https://drive.google.com/thumbnail?id=${v.id}&sz=w400`} alt="" referrerPolicy="no-referrer" onError={(e) => { e.currentTarget.style.display = 'none' }} /></span>
        ))}
      </div>
      <div className="st-render"><span><b style={{ width: '72%' }} /></span>Rendering 72%</div>
    </div>
  )
}

export function DesignStudio() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (paused || reduce) return
    const t = setInterval(() => setActive((i) => (i + 1) % STUDIO.length), 4000)
    return () => clearInterval(t)
  }, [paused, reduce])
  const cur = STUDIO[active]
  return (
    <section className="studio" aria-label="Design">
      <div className="container rs-head">
        <Reveal as="p" className="track-pill">Design</Reveal>
        <Reveal as="h2" className="rs-title">Design that makes people <em>stop.</em></Reveal>
      </div>
      <div className="container studio-grid">
        <ul className="studio-list" onMouseLeave={() => setPaused(false)}>
          {STUDIO.map((x, i) => (
            <li key={x.k}>
              <button type="button" className={`studio-item ${i === active ? 'is-active' : ''}`} aria-pressed={i === active}
                onMouseEnter={() => { setPaused(true); setActive(i) }} onFocus={() => { setPaused(true); setActive(i) }} onClick={() => { setPaused(true); setActive(i) }}>
                <strong>{x.title}</strong>
                <span>{x.text}</span>
              </button>
            </li>
          ))}
          <li><Link className="core-link studio-more" to="/design">Explore design <Icon name="arrow" /></Link></li>
        </ul>
        <div className="studio-panel" aria-hidden="true">
          <div className="studio-glow" />
          <div className="st-base">
            <div className="st-search"><span>⌕</span> Search assets…<b>+</b></div>
            <div className="st-row"><span className="st-ico" />Brand kit<b>12</b></div>
            <div className="st-row"><span className="st-ico" />Campaign assets<b>48</b></div>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={cur.k} className="st-float" initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
              <StudioPanel k={cur.k} />
              <div className="st-task"><span className="st-dot"><Icon name="check" /></span>{cur.k === 'brand' ? 'Brand kit approved' : cur.k === 'ads' ? '8 new ad creatives ready for review' : 'AI story video sent for review'}</div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

/* ---------- AI agents (workflow diagram) ---------- */
const FLOWS = [
  {
    k: 'auto', tab: 'Marketing automation', agent: 'Follow-up agent', doing: 'Drafting a personalised reply in French',
    skills: ['Reason', 'CRM', 'Memory', 'Human approval'],
    ins: [['Meta lead form', 'New lead · Québec'], ['Website form', 'Calculator request'], ['Instagram DM', '+3 conversations']],
    outs: [['Update CRM', 'Pipeline · new lead'], ['Book a call', 'Calendar · Thu'], ['Notify team', 'Slack · #leads']],
    log: 'Reply sent · call booked for Thursday',
  },
  {
    k: 'design', tab: 'Design models', agent: 'Creative agent', doing: 'Generating 12 ad variations from your brand kit',
    skills: ['Brand kit', 'Image models', 'Seedance video', 'Human approval'],
    ins: [['Brand kit', 'Logo · colours · fonts'], ['Offer brief', 'Free conference · Oct 4'], ['Past winners', 'Top ads by cost per lead']],
    outs: [['Static ads', '4:5 · 1:1 · 9:16'], ['AI story video', 'Seedance · 8s clip'], ['Review board', 'Sent for approval']],
    log: '12 variations ready · EN and FR',
  },
  {
    k: 'meta', tab: 'Meta ads', agent: 'Ads agent', doing: 'Pausing 2 ads above target cost per lead',
    skills: ['Ads Manager', 'Lead quality', 'Budget rules', 'Human approval'],
    ins: [['Ads Manager', 'Yesterday’s results'], ['CRM', 'Lead quality scores'], ['Creative library', 'New variations']],
    outs: [['Shift budget', 'To the best ad set'], ['Launch test', '3 new hooks'], ['Weekly report', 'Monday · 9:00']],
    log: 'Budget moved to winning ad set',
  },
]

const FLOW_ICONS = {
  in: <path d="M4 6h16v12H4z M4 7l8 6 8-6" />,
  agent: <><path d="M8 7v10M12 4v16M16 7v10" /></>,
  out: <path d="M5 12h14M13 6l6 6-6 6" />,
}

export function AiAgents() {
  const [tab, setTab] = useState(0)
  const [hot, setHot] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setHot((h) => (h + 1) % 3), 2200)
    return () => clearInterval(t)
  }, [reduce])
  const f = FLOWS[tab]
  const ys = [30, 130, 230]
  return (
    <section className="agents" aria-label="How we use AI agents">
      <div className="container rs-head">
        <Reveal as="p" className="track-pill">AI</Reveal>
        <Reveal as="h2" className="rs-title">AI agents that do the <em>busy work.</em></Reveal>
        <Reveal as="p" className="rs-sub">We build agents that follow up leads, produce creatives and manage Meta ads. Your team approves, the agents do the rest.</Reveal>
      </div>
      <div className="container">
        <div className="ag-tabs" role="tablist" aria-label="Agent workflows">
          {FLOWS.map((x, i) => (
            <button key={x.k} role="tab" aria-selected={i === tab} className={`ag-tab ${i === tab ? 'is-on' : ''}`} onClick={() => setTab(i)}>{x.tab}</button>
          ))}
        </div>
        <Reveal className="ag-board">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={f.k} className="ag-canvas" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <svg className="ag-lines" viewBox="0 0 1000 260" preserveAspectRatio="none" aria-hidden="true">
                {ys.map((y, i) => <path key={'i' + i} className={i === hot ? 'is-hot' : ''} d={`M240 ${y} C290 ${y} 290 130 340 130`} />)}
                {ys.map((y, i) => <path key={'o' + i} className={i === (hot + 1) % 3 ? 'is-hot' : ''} d={`M660 130 C710 130 710 ${y} 760 ${y}`} />)}
              </svg>
              <ul className="ag-col ag-in">
                {f.ins.map(([t, d], i) => (
                  <li key={t} className={`ag-node ${i === hot ? 'is-hot' : ''}`}>
                    <span className="ag-ico"><svg viewBox="0 0 24 24">{FLOW_ICONS.in}</svg></span>
                    <span><strong>{t}</strong><em>{d}</em></span>
                  </li>
                ))}
              </ul>
              <div className="ag-agent">
                <div className="ag-agent-top">
                  <span className="ag-logo"><svg viewBox="0 0 24 24">{FLOW_ICONS.agent}</svg></span>
                  <strong>{f.agent}</strong>
                  <span className="ag-run"><i />Running</span>
                </div>
                <p className="ag-doing">→ {f.doing}<b className="ag-caret" /></p>
                <span className="ag-progress"><i /></span>
                <ul className="ag-skills">{f.skills.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              <ul className="ag-col ag-out">
                {f.outs.map(([t, d], i) => (
                  <li key={t} className={`ag-node ${i === (hot + 1) % 3 ? 'is-hot' : ''}`}>
                    <span className="ag-ico"><svg viewBox="0 0 24 24">{FLOW_ICONS.out}</svg></span>
                    <span><strong>{t}</strong><em>{d}</em></span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
          <div className="ag-status">
            <span><i className="live-dot" />{f.log}</span>
            <span className="ag-meta">Human approval <b>On</b><span>Languages <b>EN · FR</b></span><span>Runs <b>24/7</b></span></span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Results() {
  const loop = [...CASES, ...CASES]
  return (
    <section className="results" id="results" aria-label="Client case studies">
      <div className="container rs-head">
        <Reveal as="p" className="track-pill">Case studies</Reveal>
        <Reveal as="h2" className="rs-title">Results speak for <em>themselves.</em></Reveal>
        <Reveal as="p" className="rs-sub">We’ve worked across events, real estate and finance, and achieved real results with some incredible people and brands.</Reveal>
      </div>
      <div className="rs-window">
        <ul className="rs-track">
          {loop.map((c, i) => (
            <li key={i} className="rs-card" aria-hidden={i >= CASES.length}>
              <img src={c.shots[0]} alt="" loading="lazy" decoding="async" />
              <div className="rs-body">
                <h3>{c.brand}</h3>
                <p>{c.line}</p>
                <ul>{c.stats.map(([v, l]) => <li key={l}>{v} {l}</li>)}</ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="container">
        <Reveal className="want-in">
          <div>
            <p className="want-title">Want numbers like these?</p>
            <p>Book a call and we can have your first campaign live within a few weeks.</p>
          </div>
          <a className="btn btn-grad" href="#contact">Book my call <Icon name="arrow" /></a>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Brands (white logo marquee) ---------- */
export function BrandsGrid() {
  const loop = [...CLIENT_LOGOS, ...CLIENT_LOGOS]
  return (
    <div className="logo-window">
      <ul className="logo-track">
        {loop.map((l, i) => (
          <li key={i} aria-hidden={i >= CLIENT_LOGOS.length}>
            <img src={l.src} alt={i < CLIENT_LOGOS.length ? l.name : ''} style={{ height: l.h }} loading="lazy" decoding="async" />
            {l.word && <span>{l.word}</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ---------- Ads, AI videos and brands ---------- */
function VideoCard({ v }) {
  const [playing, setPlaying] = useState(false)
  return (
    <div className={`vid ${playing ? 'is-playing' : ''}`}>
      {playing ? (
        <iframe src={`https://drive.google.com/file/d/${v.id}/preview`} title={`${v.tag}, ${v.title}`} allow="autoplay; fullscreen" allowFullScreen />
      ) : (
        <button onClick={() => setPlaying(true)} aria-label={`Play ${v.tag} ${v.title}`}>
          <img src={`https://drive.google.com/thumbnail?id=${v.id}&sz=w600`} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" />
          <span className="vid-play"><Icon name="play" /></span>
          <span className="vid-text"><em>{v.tag}</em><strong>{v.title}</strong></span>
        </button>
      )}
    </div>
  )
}

export function AdsWall({
  videos = true,
  brands = true,
  eyebrow = 'Ad creative · AI video',
  title = ['The ads behind', { text: 'the results.', accent: true }],
  aside = 'English and Québec French creative and AI storytelling videos we wrote, designed and ran for real estate, lending, events and education brands.',
}) {
  const rowA = [...ADS.batisseur, ...ADS.fmm]
  const rowB = [...ADS.elev8, ...ADS.lending]
  return (
    <section className="ads" id="creative" aria-label="Ad creative and AI videos">
      <div className="container section-head">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <SplitHeading className="h2" parts={title} />
        </div>
        <Reveal as="p" className="section-aside">{aside}</Reveal>
      </div>

      {videos && <div className="container">
        <div className="vid-head">
          <p className="vid-label">AI storytelling videos</p>
          <p className="vid-hint">Tap a video to play</p>
        </div>
        <div className="vid-row">
          {AI_VIDEOS.map((v, i) => <Reveal key={v.id} delay={i * 0.07}><VideoCard v={v} /></Reveal>)}
        </div>
      </div>}

      {[rowA, rowB].map((row, r) => (
        <Reveal className="ads-row" key={r} delay={r * 0.1}>
          <div className={`ads-track ${r ? 'is-reverse' : ''}`}>
            {[...row, ...row].map((src, i) => (
              <img key={i} src={src} alt={i < row.length ? 'Ad creative by Ciftron' : ''} loading="lazy" decoding="async" />
            ))}
          </div>
        </Reveal>
      ))}

      {brands && (
        <div className="container brands">
          <p className="brands-label">Brands we’ve worked with</p>
          <BrandsGrid />
        </div>
      )}
    </section>
  )
}

/* ---------- Websites ---------- */
export function Sites() {
  return (
    <section className="sites" id="work" aria-label="Websites and funnels">
      <div className="container section-head">
        <div>
          <Eyebrow>Websites and funnels</Eyebrow>
          <SplitHeading className="h2" parts={['Pages built to', { text: 'convert.', accent: true }]} />
        </div>
        <Reveal as="p" className="section-aside">Every page is built to turn visitors into booked calls.</Reveal>
      </div>
      <div className="container sites-grid">
        {SITES.map((s, i) => (
          <Reveal as="figure" key={s.title} delay={i * 0.06} className="browser">
            <div className="browser-bar" aria-hidden="true"><i /><i /><i /><span>{s.title.toLowerCase().replace(/\s+/g, '')}</span></div>
            <div className="browser-view" tabIndex={0}>
              <img src={s.src} alt={`${s.title}, ${s.kind}`} loading="lazy" decoding="async" />
            </div>
            <figcaption>
              <div><strong>{s.title}</strong><span>{s.kind}</span></div>
              <em>{s.badge}</em>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ---------- Academy (coming soon) ---------- */
export function Academy() {
  const [active, setActive] = useState(0)
  const waitlist = `mailto:${EMAIL}?subject=${encodeURIComponent('Ciftron Academy waitlist')}`
  const current = COURSES[active]
  return (
    <section className="academy" aria-label="Ciftron Academy courses, coming soon">
      <div className="container">
        <Reveal className="ac-panel">
          <div className="ac-lead">
            <Eyebrow>Ciftron Academy</Eyebrow>
            <SplitHeading className="h2" parts={['Growth systems for', { text: 'the AI era.', accent: true }]} />
            <p className="ac-intro">
              AI changed how ads are made, tested and scaled. We are turning the systems our team runs on client accounts into short, practical courses, from AI video to funnels that book calls.
            </p>
            <div className="ac-status"><span className="ac-dot" aria-hidden="true" />{COURSES_BUNDLE.title}: launching soon</div>
            <a className="btn btn-grad btn-lg" href={waitlist}>Join the waitlist</a>
          </div>
          <div className="ac-side">
            <div className="ac-cover">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.img
                  key={current.img}
                  src={current.img}
                  alt={`${current.title} ${current.accent} course cover`}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  decoding="async"
                />
              </AnimatePresence>
              <em className="ac-cover-badge">Coming soon</em>
            </div>
            <ul className="ac-list">
              {COURSES.map((c, i) => (
                <li key={c.title}>
                  <button
                    type="button"
                    className={`ac-row ${i === active ? 'is-active' : ''}`}
                    aria-pressed={i === active}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                  >
                    <img className="ac-thumb" src={c.img} alt="" loading="lazy" decoding="async" />
                    <span className="ac-copy">
                      <strong>{c.title} {c.accent}</strong>
                      <span>{c.sub}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Testimonials ---------- */
export function Testimonials() {
  return (
    <section className="testimonials light" aria-label="What clients say">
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
      </div>
    </section>
  )
}

export function Steps() {
  return (
    <section className="steps-sec light" aria-label="How it works">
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

/* ---------- Final CTA with calendar ---------- */
export function FinalCta() {
  return (
    <section className="final" id="contact" aria-label="Book a call">
      <div className="final-glow" aria-hidden="true" />
      <div className="container">
        <div className="final-head">
          <img src="/images/logo-ciftron-light.png" alt="" className="final-mark" width="548" height="318" />
          <Eyebrow>Your business · your growth</Eyebrow>
          <SplitHeading className="h2 final-title" parts={['Ready to be our next', { text: 'success story?', accent: true }]} />
        </div>
        <div className="final-grid">
          <Reveal className="final-list">
            <p className="final-pill">Free · 60 minutes · no pressure</p>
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
          <Reveal delay={0.1}><Calendar height={680} /></Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------- Footer ---------- */
export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <a className="footer-big" href="#contact">
          Let’s build <Icon name="arrow" />
        </a>
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo light />
            <p>Marketing, AI and design for growing businesses. Ads, websites, automation, AI products and creative, from one team. Based in Jaffna, Sri Lanka.</p>
          </div>
          <div>
            <h4>Explore</h4>
            {NAV.map((n) => <Link key={n.href} to={n.href}>{n.label}</Link>)}
          </div>
          <div>
            <h4>Get in touch</h4>
            <a href="#contact">Book a call</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={PHONE_HREF}>{PHONE}</a>
            <a href={PLEXAI_URL} target="_blank" rel="noopener noreferrer">plexai.ca</a>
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
