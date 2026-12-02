import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { HERO_COLUMNS, HERO_STATS, TICKER, BOOKING_URL } from '../data'
import { SplitHeading, Icon } from './Motion'

const ease = [0.16, 1, 0.3, 1]

export function Hero() {
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 900], [0, 180])
  const fade = (d) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease, delay: d },
  })

  return (
    <section className="hero" id="top">
      <motion.div className="hero-bg" aria-hidden="true" style={{ y: reduce ? 0 : bgY }}>
        {HERO_COLUMNS.map((col, i) => (
          <div className={`hero-col ${i % 2 ? 'is-down' : ''}`} key={i} style={{ '--dur': `${48 + i * 6}s` }}>
            {[...col, ...col].map((src, j) => (
              <img key={j} src={src} alt="" loading={j < 3 ? 'eager' : 'lazy'} />
            ))}
          </div>
        ))}
      </motion.div>
      <div className="hero-shade" aria-hidden="true" />

      <div className="container hero-inner">
        <motion.p className="hero-badge" {...fade(0)}>
          <span className="stars" aria-hidden="true">★★★★★</span>
          <span><strong>CAD 130K+</strong> client revenue</span>
          <span className="sep" aria-hidden="true" />
          <span><strong>11.08×</strong> best ROAS</span>
        </motion.p>

        <SplitHeading
          as="h1"
          immediate
          className="hero-title"
          parts={[{ text: 'Marketing, AI & Design', accent: true, br: true }, 'that fills your calendar.']}
        />

        <motion.p className="hero-sub" {...fade(0.55)}>
          Ads, funnels, automation and creative built to bring in leads and close sales, with every
          dollar tracked from first click to signed deal.
        </motion.p>

        <motion.div className="hero-actions" {...fade(0.7)}>
          <a className="btn btn-grad btn-lg" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
            Book my free strategy call <Icon name="arrow" />
          </a>
          <a className="btn btn-outline btn-lg" href="#results">
            See client results
          </a>
        </motion.div>

        <motion.dl className="hero-stats" {...fade(0.85)}>
          {HERO_STATS.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.figure}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}

export function Ticker() {
  const items = [...TICKER, ...TICKER]
  return (
    <section className="ticker" aria-label="Recent client results">
      <p className="ticker-label">
        <span className="live-dot" aria-hidden="true" /> Client wins
      </p>
      <div className="ticker-viewport">
        <ul className="ticker-track">
          {items.map((t, i) => (
            <li key={i} aria-hidden={i >= TICKER.length}>
              <span className="ticker-amount">{t.amount}</span>
              <span className="ticker-who">{t.who}</span>
              <span className="ticker-where">{t.where}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
