import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { DISCIPLINES, BOOKING_URL } from '../data'

const ease = [0.22, 1, 0.36, 1]

export default function Hero() {
  const [active, setActive] = useState('marketing')
  const reduce = useReducedMotion()

  return (
    <section className="hero" id="top">
      <div className="container">
        <motion.p
          className="hero-intro"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
        >
          Ciftron builds the ads, the systems and the brand. Our clients have sold out events,
          filled webinars and closed lending deals with them.
        </motion.p>

        <div className="hero-rows" role="list">
          {DISCIPLINES.map((d, i) => {
            const isOpen = active === d.id
            return (
              <motion.div
                role="listitem"
                key={d.id}
                className={`hero-row ${isOpen ? 'is-open' : ''}`}
                style={{ '--c': d.color }}
                initial={reduce ? false : { opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease, delay: 0.15 + i * 0.12 }}
                onMouseEnter={() => setActive(d.id)}
              >
                <button
                  className="hero-word"
                  aria-expanded={isOpen}
                  aria-controls={`hero-panel-${d.id}`}
                  onClick={() => setActive(d.id)}
                  onFocus={() => setActive(d.id)}
                >
                  <span className="hero-dot" aria-hidden="true" />
                  {d.name}
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`hero-panel-${d.id}`}
                      className="hero-panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.55, ease }}
                    >
                      <div className="hero-panel-inner">
                        <div className="hero-panel-text">
                          <p>{d.short}</p>
                          <a href={`#${d.id}`} className="text-link">
                            How we do {d.name === 'AI' ? 'AI' : d.name.toLowerCase()}
                          </a>
                        </div>
                        <div className="hero-shots">
                          {d.images.map((src, j) => (
                            <motion.img
                              key={src}
                              src={src}
                              alt=""
                              loading={i === 0 ? 'eager' : 'lazy'}
                              initial={reduce ? false : { y: 40, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              transition={{ duration: 0.6, ease, delay: 0.08 * j }}
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          className="hero-actions"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <a className="btn btn-black" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
            Book a free strategy call
          </a>
          <a className="btn btn-ghost" href="#work">
            See our work
          </a>
        </motion.div>
      </div>
    </section>
  )
}
